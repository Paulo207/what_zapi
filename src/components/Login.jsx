import React, { useEffect } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from "jwt-decode";
import './Login.css';

const Login = () => {
    const navigate = useNavigate();

    const handleSuccess = async (credentialResponse) => {
        try {
            console.log("Google Login Success:", credentialResponse);
            const { credential } = credentialResponse;

            // Send to backend for verification and session creation
            const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
            const response = await fetch(`${apiUrl}/auth/google`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ token: credential })
            });

            const data = await response.json();

            if (data.token) {
                localStorage.setItem('authToken', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                navigate('/');
            } else {
                console.error("Login failed:", data.error);
                alert("Login failed. Please try again.");
            }
        } catch (error) {
            console.error("Error during login:", error);
            alert("An unexpected error occurred.");
        }
    };

    const handleError = () => {
        console.error("Google Login Failed. Check if the origin is added to the Google Cloud Console Authorized JavaScript Origins.");
        alert("Falha no login com Google. Verifique se a origem (domínio) está autorizada no console do Google ou tente limpar os cookies.");
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-logo">
                    <h1>What-Zapi</h1>
                    <span className="beta-tag">Beta</span>
                </div>
                <h2>Bem-vindo de volta!</h2>
                <p>Faça login para gerenciar suas instâncias do WhatsApp.</p>

                <div className="google-login-wrapper">
                    <GoogleLogin
                        onSuccess={handleSuccess}
                        onError={handleError}
                        theme="filled_blue"
                        size="large"
                        width="300"
                    />
                </div>
            </div>
        </div>
    );
};

export default Login;
