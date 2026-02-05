import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Smartphone,
    User,
    Shield,
    Beaker,
    MessageCircle,
    Github,
    BookOpen,
    FileJson
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ onOpenBetaSettings }) => {
    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <h1 className="logo"><span className="logo-z">What</span>-Zapi</h1>
            </div>

            <div className="sidebar-menu">
                <div className="menu-group">
                    <span className="menu-label">MENU PRINCIPAL</span>
                    <NavLink to="/" className={({ isActive }) => `menu-item ${isActive ? 'active' : ''}`}>
                        <LayoutDashboard className="icon" />
                        <span>Dashboard</span>
                    </NavLink>
                    <NavLink to="/instances" className={({ isActive }) => `menu-item ${isActive ? 'active' : ''}`}>
                        <Smartphone className="icon" />
                        <span>Instâncias Web</span>
                    </NavLink>
                    <NavLink to="/account" className={({ isActive }) => `menu-item ${isActive ? 'active' : ''}`}>
                        <User className="icon" />
                        <span>Dados da conta</span>
                    </NavLink>
                    <a href="#" className="menu-item">
                        <Shield className="icon" />
                        <span>Segurança</span>
                    </a>
                    <a href="#" className="menu-item" onClick={(e) => { e.preventDefault(); onOpenBetaSettings(); }}>
                        <Beaker className="icon" />
                        <span>Configurações Beta</span>
                    </a>
                </div>

                <div className="menu-group">
                    <span className="menu-label">AJUDA</span>
                    <a href="#" className="menu-item">
                        <MessageCircle className="icon" />
                        <span>Whatsapp</span>
                    </a>
                    <a href="#" className="menu-item">
                        <Github className="icon" />
                        <span>Github</span>
                    </a>
                    <a href="#" className="menu-item">
                        <BookOpen className="icon" />
                        <span>Documentação</span>
                    </a>
                    <a href="#" className="menu-item">
                        <FileJson className="icon" />
                        <span>Postman Collection</span>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
