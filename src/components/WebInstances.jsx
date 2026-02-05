import React, { useState, useEffect, useRef } from 'react';
import { Plus, Smartphone, Trash2, RefreshCw, QrCode, X, Settings } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Link } from 'react-router-dom';
import io from 'socket.io-client';
import './WebInstances.css';

const WebInstances = () => {
    const [instances, setInstances] = useState([
        { id: 1, name: 'Instância Principal', status: 'disconnected', phone: '' }
    ]);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showQrModal, setShowQrModal] = useState(false);
    const [selectedInstance, setSelectedInstance] = useState(null);
    const [newInstanceName, setNewInstanceName] = useState('');
    const [qrCodeData, setQrCodeData] = useState('');

    // Referência para o socket
    const socketRef = useRef();

    // Ref para manter o valor atual de selectedInstance acessível dentro dos listeners do socket
    const selectedInstanceRef = useRef(selectedInstance);

    useEffect(() => {
        selectedInstanceRef.current = selectedInstance;
    }, [selectedInstance]);

    useEffect(() => {
        // Conectar ao backend
        socketRef.current = io('http://localhost:3001');

        socketRef.current.on('connect', () => {
            console.log("Conectado ao servidor backend. Socket ID:", socketRef.current.id);
            // Solicita a lista de instâncias salvas
            socketRef.current.emit('list_instances');
        });

        socketRef.current.on('instances_list', (list) => {
            console.log("Lista de instâncias recebida:", list);
            setInstances(list);
        });

        socketRef.current.on('instance_created', (newInstance) => {
            setInstances(prev => [...prev, newInstance]);
            setShowCreateModal(false);
            setNewInstanceName('');
        });

        socketRef.current.on('instance_deleted', ({ id }) => {
            setInstances(prev => prev.filter(inst => inst.id !== id));
        });

        socketRef.current.on('qr_code', ({ instanceId, qrCode }) => {
            console.log("QR Code received event:", { instanceId, qrCode });
            console.log("Current selected instance ref:", selectedInstanceRef.current);

            // Check if matches (using loose equality for string/number match)
            if (selectedInstanceRef.current && selectedInstanceRef.current.id == instanceId) {
                console.log("Matched instance! Setting QR code.");
                setQrCodeData(qrCode);
                setShowQrModal(true);
            } else {
                console.warn("QR Code ignored. Mismatch:", {
                    refId: selectedInstanceRef.current?.id,
                    eventId: instanceId
                });
            }
        });

        socketRef.current.on('connection_status', ({ instanceId, status, phone, user }) => {
            console.log("Status atualizado:", instanceId, status);

            setInstances(prevInstances => prevInstances.map(inst => {
                if (inst.id === instanceId) {
                    return {
                        ...inst,
                        status: status,
                        phone: phone || inst.phone
                    };
                }
                return inst;
            }));

            if (status === 'connected' || status === 'open') {
                setShowQrModal(false);
            }
        });

        return () => {
            if (socketRef.current) socketRef.current.disconnect();
        };
    }, []); // Dependências vazias para conectar apenas uma vez na montagem

    const handleCreateInstance = () => {
        if (!newInstanceName) return;
        // Envia solicitação para criar no backend
        if (socketRef.current) {
            socketRef.current.emit('create_instance', { name: newInstanceName });
        }
    };

    const handleDelete = (id) => {
        if (socketRef.current) {
            socketRef.current.emit('delete_instance', { instanceId: id });
        }
        // Otimistic update (opcional, ou espera o evento de volta)
        setInstances(instances.filter(inst => inst.id !== id));
    };

    const handleConnect = (instance) => {
        console.log("Iniciando conexão para instância:", instance);
        setSelectedInstance(instance);
        selectedInstanceRef.current = instance; // Immediate update to prevent race conditions

        setQrCodeData(''); // Limpa QR anterior
        setShowQrModal(true);

        // Solicita início da sessão ao backend
        if (socketRef.current) {
            socketRef.current.emit('start_session', { instanceId: instance.id });
        }
    };

    return (
        <div className="instances-content">
            <div className="page-header">
                <h2 className="page-title">Instâncias Web</h2>
                <p className="page-subtitle">Gerencie suas conexões com o WhatsApp</p>
            </div>

            <div className="instances-actions">
                <button className="create-btn" onClick={() => setShowCreateModal(true)}>
                    <Plus size={20} />
                    Nova Instância
                </button>
            </div>

            <div className="instances-grid">
                {instances.map((instance) => (
                    <div key={instance.id} className="instance-card">
                        <div className="instance-header">
                            <div className="instance-icon">
                                <Smartphone size={24} color={instance.status === 'connected' ? '#10b981' : '#ef4444'} />
                            </div>
                            <div className={`status-badge ${instance.status}`}>
                                {instance.status === 'connected' ? 'Conectado' : 'Desconectado'}
                            </div>
                        </div>

                        <h3 className="instance-name">{instance.name}</h3>
                        <p className="instance-phone">{instance.phone || 'Aguardando conexão...'}</p>

                        <div className="instance-footer">
                            {instance.status === 'disconnected' || instance.status === 'logged_out' ? (
                                <button className="action-btn connect-btn" onClick={() => handleConnect(instance)}>
                                    <QrCode size={18} />
                                    <span>Conectar</span>
                                </button>
                            ) : (
                                <button className="action-btn restart-btn" onClick={() => handleConnect(instance)}>
                                    <RefreshCw size={18} />
                                    <span>Reconectar</span>
                                </button>
                            )}

                            <button
                                className="action-btn delete-btn"
                                onClick={() => handleDelete(instance.id)}
                            >
                                <Trash2 size={18} />
                            </button>

                            <Link to={`/instances/${instance.id}/settings`} className="action-btn settings-btn" style={{ padding: '8px', border: '1px solid #e2e8f0', borderRadius: '6px', color: '#64748b', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Settings size={18} />
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            {/* Create Instance Modal */}
            {showCreateModal && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h3>Nova Instância</h3>
                        <div className="modal-body">
                            <label>Nome da instância</label>
                            <input
                                type="text"
                                placeholder="Ex: Atendimento 01"
                                value={newInstanceName}
                                onChange={(e) => setNewInstanceName(e.target.value)}
                            />
                        </div>
                        <div className="modal-footer">
                            <button className="cancel-btn" onClick={() => setShowCreateModal(false)}>Cancelar</button>
                            <button className="confirm-btn" onClick={handleCreateInstance}>Criar</button>
                        </div>
                    </div>
                </div>
            )}

            {/* QR Code Modal */}
            {showQrModal && (
                <div className="modal-overlay">
                    <div className="modal qr-modal">
                        <div className="modal-header">
                            <h3>Conectar WhatsApp</h3>
                            <button className="close-btn" onClick={() => setShowQrModal(false)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="modal-body qr-body">
                            <p className="qr-instructions">Abra o WhatsApp no seu celular, vá em <strong>Aparelhos conectados</strong> e aponte a câmera para o código.</p>

                            <div className="qr-wrapper">
                                {qrCodeData ? (
                                    <QRCodeSVG value={qrCodeData} size={256} />
                                ) : (
                                    <div className="qr-placeholder" style={{ width: 256, height: 256, background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        Carregando QR Code...
                                    </div>
                                )}
                            </div>

                            <div className="qr-status">
                                {!qrCodeData && <div className="loader-spinner"></div>}
                                <span>{qrCodeData ? 'Aguardando leitura...' : 'Iniciando sessão com WhatsApp...'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WebInstances;
