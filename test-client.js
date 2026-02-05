import io from 'socket.io-client';

const socket = io('http://localhost:3001');

console.log('Connecting to server...');

socket.on('connect', () => {
    console.log('Connected to server!');

    // Create a random test instance ID
    const testId = 'test_' + Date.now();

    console.log(`Requesting session start for instance: ${testId}`);
    socket.emit('start_session', { instanceId: testId });
});

socket.on('qr_code', ({ instanceId, qrCode }) => {
    console.log('SUCCESS: QR Code received!');
    console.log(`Instance ID: ${instanceId}`);
    console.log(`QR Length: ${qrCode.length}`);
    process.exit(0);
});

socket.on('connection_status', (data) => {
    console.log('Connection status update:', data);
});

// Timeout after 30 seconds
setTimeout(() => {
    console.log('Timeout waiting for QR code.');
    process.exit(1);
}, 30000);
