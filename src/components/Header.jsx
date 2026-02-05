import React from 'react';
import { Bell, User } from 'lucide-react';
import './Header.css';

const Header = () => {
    return (
        <header className="header">
            <div className="header-left">
                {/* Placeholder for breadcrumb if needed */}
            </div>
            <div className="header-right">
                <button className="icon-btn">
                    <Bell className="icon" size={20} />
                </button>
                <div className="user-profile">
                    <div className="user-info">
                        <span className="user-name">Paulo</span>
                        <span className="user-role">Afiliado</span>
                    </div>
                    <div className="avatar">P</div>
                </div>
            </div>
        </header>
    );
};

export default Header;
