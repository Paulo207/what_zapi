import React, { useState } from 'react';
import {
    Server,
    CheckCircle2,
    PowerOff,
    Send,
    Download,
    Database,
    MessageSquare,
    MousePointer2,
    Link as LinkIcon,
    List,
    FileText,
    Music,
    Video,
    Contact,
    Image,
    MapPin
} from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
    const [period, setPeriod] = useState('Este mês');
    const [messageType, setMessageType] = useState('Enviadas');

    return (
        <div className="dashboard-content">
            <div className="page-header">
                <h2 className="page-title">Dashboard</h2>
                <p className="page-subtitle">
                    Veja os principais indicadores
                    <br />
                    <span className="last-update">Última atualização 05/02/2026 08:45:33</span>
                </p>
            </div>

            <div className="alert-banner">
                <div className="alert-content">
                    <strong>Ative a autenticação de dois fatores.</strong>
                    <p>Recomendamos ativar a autenticação em duas etapas para maior segurança.</p>
                </div>
                <button className="alert-action">Habilitar</button>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon-wrapper blue">
                        <Server className="stat-icon" />
                    </div>
                    <div className="stat-info">
                        <h3>Total de instâncias web</h3>
                        <span className="stat-value">0</span>
                        <span className="stat-desc">Total de instâncias web cadastradas</span>
                    </div>
                    <div className="stat-action">↗</div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon-wrapper green">
                        <CheckCircle2 className="stat-icon" />
                    </div>
                    <div className="stat-info">
                        <h3>Instâncias web conectadas</h3>
                        <span className="stat-value">0</span>
                        <span className="stat-desc">Total de instâncias web conectadas</span>
                    </div>
                    <div className="stat-action">↗</div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon-wrapper red">
                        <PowerOff className="stat-icon" />
                    </div>
                    <div className="stat-info">
                        <h3>Instâncias web desconectadas</h3>
                        <span className="stat-value">0</span>
                        <span className="stat-desc">Total de instâncias web desconectadas</span>
                    </div>
                    <div className="stat-action">↗</div>
                </div>
            </div>

            <div className="controls-row">
                <div className="instance-selector">
                    <label>Instância web</label>
                    <select className="select-input">
                        <option>Todos</option>
                    </select>
                </div>

                <div className="period-selector">
                    <span className="period-label">Período</span>
                    <div className="period-buttons">
                        {['Este mês', 'Mês passado', 'Ontem', 'Hoje'].map((p) => (
                            <button
                                key={p}
                                className={`period-btn ${period === p ? 'active' : ''}`}
                                onClick={() => setPeriod(p)}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="main-stats-split">
                <div className="chart-section">
                    <div className="main-stat-cards">
                        <div className="main-card green-card">
                            <div className="main-card-icon"><Send size={24} /></div>
                            <div className="main-card-info">
                                <span>Total enviado</span>
                                <h3>0</h3>
                            </div>
                        </div>
                        <div className="main-card orange-card">
                            <div className="main-card-icon"><Download size={24} /></div>
                            <div className="main-card-info">
                                <span>Total recebido</span>
                                <h3>0</h3>
                            </div>
                        </div>
                    </div>

                    <div className="chart-placeholder">
                        <h4>Total recebido/enviado no de mês</h4>
                        <div className="empty-chart">
                            {/* Chart would go here */}
                            <p style={{ color: '#9ca3af', textAlign: 'center', marginTop: '40px' }}>Gráfico não disponível para período selecionado</p>
                        </div>
                    </div>
                </div>

                <div className="messages-list">
                    <div className="list-header">
                        <h4>Mensagens {messageType}</h4>
                        <div className="toggle-group">
                            <button
                                className={`toggle-btn ${messageType === 'Enviadas' ? 'active' : ''}`}
                                onClick={() => setMessageType('Enviadas')}
                            >
                                Enviadas
                            </button>
                            <button
                                className={`toggle-btn ${messageType === 'Recebidas' ? 'active' : ''}`}
                                onClick={() => setMessageType('Recebidas')}
                            >
                                Recebidas
                            </button>
                        </div>
                    </div>

                    <div className="message-types">
                        {[
                            { name: 'Textos', count: 0 },
                            { name: 'Botões', count: 0 },
                            { name: 'Links', count: 0 },
                            { name: 'Opções', count: 0 },
                            { name: 'Documentos', count: 0 },
                            { name: 'Áudios', count: 0 },
                            { name: 'Vídeos', count: 0 },
                            { name: 'Contatos', count: 0 },
                            { name: 'Imagens', count: 0 },
                            { name: 'Localizações', count: 0 }
                        ].map((type) => (
                            <div className="type-row" key={type.name}>
                                <span className="type-name">{type.name}</span>
                                <span className="type-count">{type.count}</span>
                            </div>
                        ))}
                    </div>

                    <button className="fab-chat">
                        <MessageSquare color="white" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
