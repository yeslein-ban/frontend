import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import Login from './Login';
import Register from './Register';

const AuthModal = ({ isOpen, onClose }) => {
    const [isLogin, setIsLogin] = useState(true);
    const { themeColors } = useTheme();

    if (!isOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(5px)'
        }} 
        onClick={onClose}>
            <div style={{
                backgroundColor: themeColors.surface,
                borderRadius: '15px',
                boxShadow: `0 20px 40px ${themeColors.neon}30`,
                width: '90%',
                maxWidth: '450px',
                maxHeight: '90vh',
                overflow: 'auto',
                border: `3px solid ${themeColors.primary}`,
                position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}>
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        background: 'none',
                        border: 'none',
                        color: themeColors.text,
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                        padding: '0.5rem',
                        borderRadius: '50%',
                        width: '40px',
                        height: '40px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center'
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.background = themeColors.error;
                        e.target.style.color = themeColors.text;
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.background = 'none';
                        e.target.style.color = themeColors.text;
                    }}>
                x
                </button>

                {/*Contenido del modal*/}
            <div style={{
                padding: '2rem'
            }}>
            {isLogin ? (
                <Login onSwitchToRegister={() => setIsLogin(false)} />
            ) : (
                <Register onSwitchToLogin={() => setIsLogin(true)} />
            )}
        </div>
            </div>
        </div>
    );
};

export default AuthModal;