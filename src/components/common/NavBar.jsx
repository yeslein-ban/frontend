import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import ThemeToggle from './ThemeToggle';
import logoCyberpunk from '../../assets/img/logo_cbpk.png';
import logoPinkGamer from '../../assets/img/logo_pinkg.png';
import logoDarkRed from '../../assets/img/logo-bloody.png';

import './NavBar.css';

const NavBar = () => {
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

        <div className="nav-brand">
            <img clasName="logo" src="../../assets/img/logo.png" alt="Sombrero de mago con engranaje y cartas en la copa, con las letras M y S" style={{ color: themeColors.neon}}/>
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

export default NavBar ;