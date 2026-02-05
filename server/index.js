import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import makeWASocket, { useMultiFileAuthState, DisconnectReason } from '@whiskeysockets/baileys';
import fs from 'fs';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import { randomBytes } from 'crypto';
import { OAuth2Client } from 'google-auth-library';
import jwt from 'jsonwebtoken';

import 'dotenv/config';

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID || '996289642281-2hout4r9gpespforrnp31ulb0kl8udh4.apps.googleusercontent.com';
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_super_secret_key'; // In prod, use ENV variable
const client = new OAuth2Client(CLIENT_ID);


const prisma = new PrismaClient();
const app = express();
app.use(cors());
app.use(express.json()); // Enable JSON body parsing for auth endpoint

const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

const sessions = new Map();

app.post('/auth/google', async (req, res) => {
    try {
        const { token } = req.body;
        const ticket = await client.verifyIdToken({
            idToken: token,
            audience: CLIENT_ID,
        });
        const payload = ticket.getPayload();
        const { email, name, sub } = payload;

        // Upsert user
        let user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            user = await prisma.user.create({
                data: {
                    email,
                    name,
                    password: sub // Using Google sub as dummy password for now
                }
            });
        }

        // Generate JWT
        const sessionToken = jwt.sign(
            { userId: user.id, email: user.email },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({ token: sessionToken, user: { email, name } });
    } catch (e) {
        console.error("Auth error:", e);
        res.status(401).json({ error: 'Authentication failed' });
    }
});

async function startWhatsAppSession(id, socket) {
    try {
        console.log(`[${id}] Starting WhatsApp session...`);
        const { state, saveCreds } = await useMultiFileAuthState(`auth_info_baileys_${id}`);
        console.log(`[${id}] Auth state loaded.`);

        const sock = makeWASocket({
            auth: state,
            printQRInTerminal: true,
            browser: ["Z-Api Clone", "Chrome", "1.0.0"],
            syncFullHistory: false
        });

        sessions.set(id, sock);

        sock.ev.on('creds.update', saveCreds);

        sock.ev.on('connection.update', async (update) => {
            const { connection, lastDisconnect, qr } = update;
            console.log(`[${id}] Connection update:`, { connection, hasQr: !!qr });

            if (qr) {
                console.log(`[${id}] Emitting QR code to client.`);
                socket.emit('qr_code', { instanceId: id, qrCode: qr });
                // Update DB with QR code? Optional, but good for debugging
            }

            if (connection === 'close') {
                const shouldReconnect = (lastDisconnect?.error)?.output?.statusCode !== DisconnectReason.loggedOut;

                const status = shouldReconnect ? 'disconnected' : 'logged_out';
                socket.emit('connection_status', { instanceId: id, status });



                try {
                    await prisma.instance.update({
                        where: { id: id },
                        data: { status: status }
                    });
                } catch (dbErr) {
                    console.error(`[${id}] Failed to update status in DB:`, dbErr.message);
                }

                if (shouldReconnect) {
                    startWhatsAppSession(id, socket);
                } else {
                    console.log("Logged out. Cleaning session.");
                    // Optional: delete auth folder
                }
            } else if (connection === 'open') {
                const userJid = sock.user.id;
                const phone = userJid.split(':')[0];

                socket.emit('connection_status', {
                    instanceId: id,
                    status: 'connected',
                    phone: phone,
                    user: sock.user
                });

                try {
                    await prisma.instance.update({
                        where: { id: id },
                        data: {
                            status: 'connected',
                            phone: phone
                        }
                    });
                } catch (dbErr) {
                    console.error(`[${id}] Failed to update connected status in DB:`, dbErr.message);
                }
            }
        });

    } catch (err) {
        console.error("Error starting session:", err);
    }
}

io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    socket.on('list_instances', async () => {
        try {
            const instances = await prisma.instance.findMany({
                orderBy: { createdAt: 'desc' }
            });
            socket.emit('instances_list', instances);
        } catch (e) {
            console.error("Error listing instances:", e);
        }
    });

    socket.on('create_instance', async ({ name }) => {
        try {
            const id = Date.now().toString(); // Simple ID
            const newInstance = await prisma.instance.create({
                data: {
                    id,
                    name,
                    status: 'disconnected'
                }
            });
            io.emit('instance_created', newInstance);
        } catch (e) {
            console.error("Error creating instance:", e);
        }
    });

    socket.on('delete_instance', async ({ instanceId }) => {
        try {
            // Close session if active
            const sock = sessions.get(instanceId);
            if (sock) {
                sock.end(undefined);
                sessions.delete(instanceId);
            }

            await prisma.instance.delete({
                where: { id: instanceId }
            });

            io.emit('instance_deleted', { id: instanceId });
        } catch (e) {
            console.error("Error deleting instance:", e);
        }
    });

    socket.on('start_session', ({ instanceId }) => {
        console.log(`Received start_session for ${instanceId}`);
        startWhatsAppSession(instanceId, socket);
    });

    socket.on('stop_session', ({ instanceId }) => {
        const sock = sessions.get(instanceId);
        if (sock) {
            sock.end(undefined);
            sessions.delete(instanceId);
        }
    });

    socket.on('get_instance_settings', async ({ instanceId }) => {
        try {
            const instance = await prisma.instance.findUnique({
                where: { id: instanceId }
            });
            if (instance) {
                socket.emit('instance_settings', {
                    name: instance.name,
                    token: instance.token,
                    webhooks: instance.webhooks || {},
                    settings: instance.settings || {}
                });
            }
        } catch (e) {
            console.error("Error fetching settings:", e);
        }
    });

    socket.on('update_instance_settings', async ({ instanceId, updates }) => {
        try {
            const { name, webhooks, settings } = updates;
            await prisma.instance.update({
                where: { id: instanceId },
                data: {
                    name,
                    webhooks,
                    settings
                }
            });
            // Re-emit to confirm update
            const updated = await prisma.instance.findUnique({ where: { id: instanceId } });
            socket.emit('settings_updated', { Success: true });
        } catch (e) {
            console.error("Error updating settings:", e);
            socket.emit('settings_update_error', { error: e.message });
        }
    });

    socket.on('generate_token', async ({ instanceId }) => {
        try {
            const token = randomBytes(16).toString('hex');
            await prisma.instance.update({
                where: { id: instanceId },
                data: { token }
            });
            socket.emit('token_generated', { token });
        } catch (e) {
            console.error("Error generating token:", e);
        }
    });
});

const PORT = 3001;
httpServer.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});
