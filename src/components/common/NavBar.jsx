import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import ThemeToggle from './ThemeToggle';
import logoCyberpunk from '../../assets/img/logos/logo_cbpk.png';
import logoPinkGamer from '../../assets/img/logos/logo_pinkg.png';
import logoDarkRed from '../../assets/img/logos/logo-bloody.png';

import './NavBar.css';
import { useLocation } from 'react-router-dom';

const NavBar = () => {
    const { user, logout } = useAuth();
    const { themeColors } = useTheme();

    const getLogoForTheme = () => {
        switch(theme) {
            case 'cyberpunk': return logoCyberpunk;
            case 'pinkGamer': return logoPinkGamer;
            case 'darkRed': return logoDarkRed;
            default: return logoCyberpunk;
        }
    };

    return (
        <nav
        className="navbar"
        style={{
            background: themeColors.background,
            borderBottom: `2px solid ${themeColors.primary}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 2rem',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            backdropFilter: 'blur(10px)'
        }}
        >

        <div className="nav-brand" style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
            <img
            className="logo"
            src={getLogoForTheme()}
            alt="Sombrero de mago con engranaje y cartas en la copa, con las letras M y S"
            style={{
                height: '40px',
                width: 'auto',
                filter: `drop-shadow(0 0 10px ${themeColors.neon})
                drop-shadow(0 0 20px ${themeColors.neon})`,
                transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                    e.target.style.transform = 'scale(1.1)';
                    e.target.style.filter = `drop-shadow(0 0 15px ${themeColors.neon})
                    drop-shadow(0 0 30px ${themeColors.neon})`;
                }}
                onMouseLeave={(e) => {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.filter = `drop-shadow(0 0 10px ${themeColors.neon})
                    drop-shadow(0 0 20px ${themeColors.neon})`;
                }}
                />


            <h1 style={{
                color: themeColors.secondary,
                fontFamily: themes[theme].typography.title,
                fontSize: '1.5rem',
                margin: 0,
                fontWeight: themes[theme].typography.titleWeight,
                letterSpacing: themes[theme].typography.titleSpacing
                }}><a href="/">MagicStaxx</a></h1>
            </div>
        
        <div className="nav-links">
            <a href="/library" style={{ color: themeColors.text }}>Biblioteca</a>
            <a href="/reviews" style={{ color: themeColors.text }}>Reseñas</a>
            <a href="/stats" style={{ color: themeColors.text }}>Estadisticas</a>
        </div>

        <div className="nav-actions">
            <button
            className="add-game-btn"
            style={{
                background: themeColors.primary,
                color: themeColors.text,
                border: `1px solid ${themeColors.secondary}`
            }}
            >
                + Agregar Juego
                </button>
            </div>
        </nav>
    );
};

export default NavBar;