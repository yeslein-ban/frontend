import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import './NavBar.css';

const NavBar = () => {
    const { themeColors } = useTheme();

    return (
        <nav
        className="navbar"
        style={{
            background: themeColors.background,
            borderBottom: `2px solid ${themeColors.primary}`
        }}
        >

        <div className="nav-brand">
            <img clasName="logo" src="../../assets/img/logo.png" alt="Sombrero de mago con engranaje y cartas en la copa, con las letras M y S" style={{ color: themeColors.neon}}/>
            <h1 style={{color: themeColors.secondary,  font:'Tr2n'}}><a href="/">MagicStaxx</a></h1>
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