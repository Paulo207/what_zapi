import React, { useState, useEffect } from 'react';
import { Check, MessageSquare, AlertTriangle, ExternalLink } from 'lucide-react';
import './AccountData.css';

const AccountData = () => {
    const [activeTab, setActiveTab] = useState('account'); // 'account' or 'profile'
    const [userData, setUserData] = useState({
        name: '',
        email: '',
        phone: '',
        billingName: '',
        whatsapp: '',
        cpfCnpj: '',
        isForeign: false,
        zipCode: '',
        street: '',
        number: '',
        district: '',
        complement: ''
    });

    const [profileData, setProfileData] = useState({
        mainClients: '',
        segment: 'Varejo',
        companySize: 'Autônomo/Freelancer',
        usageGoal: 'Automação',
        features: {
            sendMessages: true,
            chatbots: false,
            media: true,
            contacts: true,
            webhooks: false,
            groups: false,
            statusStories: false,
            reports: false
        },
        mainActivities: '',
        messageTypes: {
            text: true,
            documents: false,
            video: false,
            contact: false,
            image: true,
            audio: false,
            location: false,
            link: true
        },
        clientSegments: 'varejo',
        clientNeeds: 'Qualquer coisa'
    });

    useEffect(() => {
        // Load initial data from localStorage if available (simulating DB fetch)
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const parsed = JSON.parse(storedUser);
            setUserData(prev => ({
                ...prev,
                name: parsed.name || '',
                email: parsed.email || '',
                billingName: parsed.name || ''
            }));
        }
    }, []);

    const handleUserChange = (e) => {
        const { name, value, type, checked } = e.target;
        setUserData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleProfileChange = (e) => {
        const { name, value } = e.target;
        setProfileData(prev => ({ ...prev, [name]: value }));
    };

    const handleFeatureChange = (key) => {
        setProfileData(prev => ({
            ...prev,
            features: { ...prev.features, [key]: !prev.features[key] }
        }));
    };

    const handleMessageTypeChange = (key) => {
        setProfileData(prev => ({
            ...prev,
            messageTypes: { ...prev.messageTypes, [key]: !prev.messageTypes[key] }
        }));
    };

    return (
        <div className="account-page">
            <header className="page-header">
                <div>
                    <h1>Minha conta</h1>
                    <p>Dados gerais da conta</p>
                </div>

                <div className="header-alert">
                    <AlertTriangle size={16} />
                    <div className="alert-content">
                        <strong>Ative a autenticação de dois fatores.</strong>
                        <span>Recomendamos ativar a autenticação em duas etapas para maior segurança.</span>
                    </div>
                    <button className="enable-2fa-btn">Habilitar <ExternalLink size={12} /></button>
                </div>
            </header>

            <div className="tabs-container">
                <button
                    className={`tab-btn ${activeTab === 'account' ? 'active' : ''}`}
                    onClick={() => setActiveTab('account')}
                >
                    Dados da conta
                </button>
                <button
                    className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
                    onClick={() => setActiveTab('profile')}
                >
                    Perfil
                </button>
            </div>

            <div className="tab-content">
                {activeTab === 'account' && (
                    <div className="form-section fade-in">
                        <section>
                            <h3>Dados da conta</h3>
                            <div className="row-2">
                                <div className="input-group">
                                    <label>Nome completo</label>
                                    <input type="text" name="name" value={userData.name} onChange={handleUserChange} className="input-field" disabled />
                                </div>
                                <div className="input-group">
                                    <label>E-mail <Check size={14} className="verified-icon" /></label>
                                    <input type="email" name="email" value={userData.email} className="input-field" disabled />
                                </div>
                            </div>
                        </section>

                        <section>
                            <h3>Dados de faturamento</h3>
                            <div className="row-2">
                                <div className="input-group">
                                    <label>Nome completo</label>
                                    <input type="text" name="billingName" value={userData.billingName} onChange={handleUserChange} className="input-field" />
                                </div>
                                <div className="input-group">
                                    <label>WhatsApp</label>
                                    <div className="phone-input">
                                        <span className="country-code">🇧🇷 +55</span>
                                        <input type="text" name="whatsapp" value={userData.whatsapp} onChange={handleUserChange} placeholder="62 95473 666" className="input-field" />
                                    </div>
                                </div>
                            </div>
                            <div className="row-2 align-end">
                                <div className="input-group">
                                    <label>CPF/CNPJ</label>
                                    <input type="text" name="cpfCnpj" value={userData.cpfCnpj} onChange={handleUserChange} placeholder="019.119.041-16" className="input-field" />
                                </div>
                                <div className="input-group toggle-group">
                                    <label>Estrangeiro?</label>
                                    <label className="toggle-switch-sm">
                                        <input type="checkbox" name="isForeign" checked={userData.isForeign} onChange={handleUserChange} />
                                        <span className="slider round"></span>
                                    </label>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h3>Endereço</h3>
                            <div className="row-2">
                                <div className="input-group">
                                    <label>CEP</label>
                                    <input type="text" name="zipCode" value={userData.zipCode} onChange={handleUserChange} placeholder="75250-157" className="input-field" />
                                </div>
                                <div className="input-group grow-2">
                                    <label>Logradouro</label>
                                    <input type="text" name="street" value={userData.street} onChange={handleUserChange} placeholder="Avenida Doutor José Carneiro" className="input-field" />
                                </div>
                                <div className="input-group">
                                    <label>Número</label>
                                    <input type="text" name="number" value={userData.number} onChange={handleUserChange} placeholder="sn" className="input-field" />
                                </div>
                            </div>
                            <div className="row-2">
                                <div className="input-group">
                                    <label>Bairro</label>
                                    <input type="text" name="district" value={userData.district} onChange={handleUserChange} placeholder="Residencial Jardim Canedo" className="input-field" />
                                </div>
                                <div className="input-group">
                                    <label>Complemento</label>
                                    <input type="text" name="complement" value={userData.complement} onChange={handleUserChange} placeholder="Complemento" className="input-field" />
                                </div>
                            </div>
                        </section>
                    </div>
                )}

                {activeTab === 'profile' && (
                    <div className="form-section fade-in">
                        <section>
                            <h3>Perfil da Empresa</h3>
                            <div className="input-group">
                                <label>Principais Clientes Atendidos</label>
                                <textarea name="mainClients" value={profileData.mainClients} onChange={handleProfileChange} className="input-field" rows="3" placeholder="pessoas comuns"></textarea>
                            </div>
                            <div className="row-2">
                                <div className="input-group">
                                    <label>Segmento de Atuação</label>
                                    <select name="segment" value={profileData.segment} onChange={handleProfileChange} className="input-field">
                                        <option>Varejo</option>
                                        <option>Tecnologia</option>
                                        <option>Serviços</option>
                                    </select>
                                </div>
                                <div className="input-group">
                                    <label>Tamanho da Empresa</label>
                                    <select name="companySize" value={profileData.companySize} onChange={handleProfileChange} className="input-field">
                                        <option>Autônomo/Freelancer</option>
                                        <option>1-10 funcionários</option>
                                        <option>11-50 funcionários</option>
                                    </select>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h3>Uso da Z-API</h3>
                            <div className="input-group">
                                <label>Objetivo de Uso da Z-API</label>
                                <input type="text" name="usageGoal" value={profileData.usageGoal} onChange={handleProfileChange} className="input-field" />
                            </div>
                        </section>

                        <section>
                            <h3>Funcionalidades mais utilizadas</h3>
                            <div className="checkbox-grid">
                                {Object.entries(profileData.features).map(([key, value]) => (
                                    <label key={key} className="checkbox-label">
                                        <input type="checkbox" checked={value} onChange={() => handleFeatureChange(key)} />
                                        <span className="checkbox-custom"></span>
                                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                                    </label>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h3>Tipos de Mensagens Enviadas</h3>
                            <div className="checkbox-grid">
                                {Object.entries(profileData.messageTypes).map(([key, value]) => (
                                    <label key={key} className="checkbox-label">
                                        <input type="checkbox" checked={value} onChange={() => handleMessageTypeChange(key)} />
                                        <span className="checkbox-custom"></span>
                                        {key.charAt(0).toUpperCase() + key.slice(1)}
                                    </label>
                                ))}
                            </div>
                        </section>

                        <section>
                            <h3>Perfil dos Clientes</h3>
                            <div className="input-group">
                                <label>Segmentos de Clientes</label>
                                <input type="text" name="clientSegments" value={profileData.clientSegments} onChange={handleProfileChange} className="input-field" />
                            </div>
                            <div className="input-group">
                                <label>Necessidades dos Clientes</label>
                                <textarea name="clientNeeds" value={profileData.clientNeeds} onChange={handleProfileChange} className="input-field" rows="3"></textarea>
                            </div>
                        </section>
                    </div>
                )}
            </div>

            <div className="form-actions">
                <button className="delete-account-btn">
                    Excluir conta
                </button>
                <div className="right-actions">
                    <button className="cancel-btn">Cancelar</button>
                    <button className="save-btn-green flex-btn">
                        Salvar <MessageSquare size={16} style={{ marginLeft: 8 }} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AccountData;
