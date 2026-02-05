import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, RefreshCw, Copy, Lock } from 'lucide-react';
import io from 'socket.io-client';
import './InstanceSettings.css';

const InstanceSettings = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const socketRef = useRef();

    const [settings, setSettings] = useState({
        name: '',
        token: '',
        webhooks: {
            onSend: '',
            onDisconnect: '',
            onReceive: '',
            presence: '',
            status: '',
            onConnect: ''
        },
        whatsapp: {
            rejectCalls: false,
            readMessages: true,
            readStatus: true
        },
        general: {
            disableQueue: false
        }
    });

    useEffect(() => {
        socketRef.current = io('http://localhost:3001');

        socketRef.current.on('connect', () => {
            console.log("Connected to fetch settings");
            socketRef.current.emit('get_instance_settings', { instanceId: id });
        });

        socketRef.current.on('instance_settings', (data) => {
            console.log("Settings received:", data);
            setSettings(prev => ({
                ...prev,
                name: data.name || prev.name,
                token: data.token || 'Not generated',
                webhooks: { ...prev.webhooks, ...data.webhooks },
                whatsapp: { ...prev.whatsapp, ...data.settings?.whatsapp },
                general: { ...prev.general, ...data.settings?.general }
            }));
        });

        socketRef.current.on('settings_updated', () => {
            alert('Settings saved successfully!');
            navigate('/instances');
        });

        socketRef.current.on('token_generated', ({ token }) => {
            setSettings(prev => ({ ...prev, token }));
            alert('New token generated successfully!');
        });

        return () => {
            if (socketRef.current) socketRef.current.disconnect();
        };
    }, [id, navigate]);

    const handleWebhookChange = (key, value) => {
        setSettings(prev => ({
            ...prev,
            webhooks: { ...prev.webhooks, [key]: value }
        }));
    };

    const handleToggle = (section, key) => {
        setSettings(prev => ({
            ...prev,
            [section]: { ...prev[section], [key]: !prev[section][key] }
        }));
    };

    const handleGenerateToken = () => {
        if (socketRef.current) {
            socketRef.current.emit('generate_token', { instanceId: id });
        }
    };

    const handleSave = () => {
        console.log('Saving settings:', settings);
        if (socketRef.current) {
            socketRef.current.emit('update_instance_settings', {
                instanceId: id,
                updates: {
                    name: settings.name,
                    webhooks: settings.webhooks,
                    settings: {
                        whatsapp: settings.whatsapp,
                        general: settings.general
                    }
                }
            });
        }
    };

    return (
        <div className="settings-container">
            <div className="settings-header">
                <div className="header-left">
                    <button className="back-btn" onClick={() => navigate('/instances')}>
                        <ArrowLeft size={20} />
                    </button>
                    <h2>Configurações da Instância</h2>
                </div>
            </div>

            <div className="settings-content">
                {/* Instance Info Section */}
                <div className="settings-card">
                    <div className="card-header">
                        <h3>Informações da Instância</h3>
                    </div>
                    <div className="card-body">
                        <div className="form-row-three">
                            <div className="form-group">
                                <label>Nome da instância</label>
                                <input
                                    type="text"
                                    value={settings.name}
                                    onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label>ID da instância</label>
                                <div className="input-with-icon">
                                    <Lock size={16} className="input-icon" />
                                    <input type="text" value={id || 'instancia_123456'} disabled className="bg-gray" />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Token de integração</label>
                                <div className="input-group">
                                    <input type="text" value={settings.token} disabled className="bg-gray" />
                                    <button className="icon-btn" title="Copiar"><Copy size={16} /></button>
                                    <button className="action-btn-small" onClick={handleGenerateToken}>
                                        <RefreshCw size={14} /> Gerar novo token
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Webhooks Section */}
                <div className="settings-card">
                    <div className="card-header">
                        <h3>Configurar webhooks</h3>
                        <p className="card-subtitle">Configurar webhooks para sua instância permite receber os eventos dela.</p>
                    </div>
                    <div className="card-body">
                        <div className="form-grid-two">
                            <div className="form-group">
                                <label>Ao enviar</label>
                                <input
                                    type="text"
                                    placeholder="Ao enviar"
                                    value={settings.webhooks.onSend}
                                    onChange={(e) => handleWebhookChange('onSend', e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label>Presença do chat</label>
                                <input
                                    type="text"
                                    placeholder="Presença do chat"
                                    value={settings.webhooks.presence}
                                    onChange={(e) => handleWebhookChange('presence', e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label>Ao desconectar</label>
                                <input
                                    type="text"
                                    placeholder="Ao desconectar"
                                    value={settings.webhooks.onDisconnect}
                                    onChange={(e) => handleWebhookChange('onDisconnect', e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label>Receber status da mensagem</label>
                                <input
                                    type="text"
                                    placeholder="Receber status da mensagem"
                                    value={settings.webhooks.status}
                                    onChange={(e) => handleWebhookChange('status', e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label>Ao receber</label>
                                <input
                                    type="text"
                                    placeholder="Ao receber"
                                    value={settings.webhooks.onReceive}
                                    onChange={(e) => handleWebhookChange('onReceive', e.target.value)}
                                />
                            </div>
                            <div className="form-group">
                                <label>Ao conectar</label>
                                <input
                                    type="text"
                                    placeholder="Ao conectar"
                                    value={settings.webhooks.onConnect}
                                    onChange={(e) => handleWebhookChange('onConnect', e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="toggle-row">
                            {/* Placeholder for checkbox from screenshot "Notificar as enviadas por mim também" if needed, 
                                 using a simple text for now as it wasn't strictly in my parsed list but is in the visual grid usually */}
                        </div>
                    </div>
                </div>

                {/* WhatsApp Settings */}
                <div className="settings-card">
                    <div className="card-header">
                        <h3>Configurações do whatsapp</h3>
                    </div>
                    <div className="card-body">
                        <div className="toggle-list">
                            <label className="toggle-item">
                                <div className="toggle-switch">
                                    <input
                                        type="checkbox"
                                        checked={settings.whatsapp.rejectCalls}
                                        onChange={() => handleToggle('whatsapp', 'rejectCalls')}
                                    />
                                    <span className="slider round"></span>
                                </div>
                                <span className="toggle-label">Rejeitar chamadas automático</span>
                            </label>

                            <label className="toggle-item">
                                <div className="toggle-switch">
                                    <input
                                        type="checkbox"
                                        checked={settings.whatsapp.readMessages}
                                        onChange={() => handleToggle('whatsapp', 'readMessages')}
                                    />
                                    <span className="slider round"></span>
                                </div>
                                <span className="toggle-label">Ler mensagens automático</span>
                            </label>

                            <label className="toggle-item">
                                <div className="toggle-switch">
                                    <input
                                        type="checkbox"
                                        checked={settings.whatsapp.readStatus}
                                        onChange={() => handleToggle('whatsapp', 'readStatus')}
                                    />
                                    <span className="slider round"></span>
                                </div>
                                <span className="toggle-label">Ler status automaticamente</span>
                            </label>
                        </div>
                    </div>
                </div>

                {/* General Settings */}
                <div className="settings-card">
                    <div className="card-header">
                        <h3>Configurações gerais</h3>
                    </div>
                    <div className="card-body">
                        <label className="toggle-item">
                            <div className="toggle-switch">
                                <input
                                    type="checkbox"
                                    checked={settings.general.disableQueue}
                                    onChange={() => handleToggle('general', 'disableQueue')}
                                />
                                <span className="slider round"></span>
                            </div>
                            <span className="toggle-label">Desabilitar enfileiramento quando whatsapp estiver desconectado</span>
                        </label>
                    </div>
                </div>
            </div>

            <div className="settings-footer">
                <button className="cancel-btn" onClick={() => navigate('/instances')}>Cancelar</button>
                <button className="save-btn" onClick={handleSave}>Salvar</button>
            </div>
        </div>
    );
};

export default InstanceSettings;
