import React, { useState } from 'react';
import { X } from 'lucide-react';
import './BetaSettingsModal.css';

const BetaSettingsModal = ({ isOpen, onClose }) => {
    const [buttonMessages, setButtonMessages] = useState(false);
    const [mobileInstances, setMobileInstances] = useState(false);

    if (!isOpen) return null;

    const handleSave = () => {
        // Here you would save to backend/localStorage
        console.log("Saving Beta Settings:", { buttonMessages, mobileInstances });
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>Configurações Beta</h2>
                    <button className="close-btn" onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                <div className="modal-body">
                    <div className="setting-row">
                        <div className="setting-info">
                            <h3>Mensagens de Botões</h3>
                            <p>Ao ativar você concorda com os Termos de uso dos botões.</p>
                        </div>
                        <label className="toggle-switch">
                            <input
                                type="checkbox"
                                checked={buttonMessages}
                                onChange={(e) => setButtonMessages(e.target.checked)}
                            />
                            <span className="slider round"></span>
                        </label>
                    </div>

                    <div className="setting-row">
                        <div className="setting-info">
                            <h3>Instâncias Mobile</h3>
                            <p>Converta um whatsapp sem precisar de um celular.</p>
                        </div>
                        <label className="toggle-switch">
                            <input
                                type="checkbox"
                                checked={mobileInstances}
                                onChange={(e) => setMobileInstances(e.target.checked)}
                            />
                            <span className="slider round"></span>
                        </label>
                    </div>
                </div>

                <div className="modal-footer">
                    <button className="save-btn-green" onClick={handleSave}>Salvar</button>
                </div>
            </div>
        </div>
    );
};

export default BetaSettingsModal;
