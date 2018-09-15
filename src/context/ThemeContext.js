import React, { createContext, useContext, useState } from 'react';
import { themes } from '../styles/themes';

const ThemeContext = createContext();

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

export const ThemeProvider = ({ children }) => {
    const [currentTheme, setCurrentTheme] = useState('cyberpunk');

    const changeTheme = (themeName) => {
        setCurrentTheme(themeName);
        //Guardar en localstorage para persistencia//
        localStorage.setItem('gameTracker-theme', themeName);
    };

    //Se carga el tema ya guardado para iniciar//
    React.useEffect(() => {
        const savedTheme = localStorage.getItem('gameTracker-theme');
        if (savedTheme && themes[savedTheme]) {
            setCurrentTheme(savedTheme);
        }
    }, []);

    const value = {
        theme: currentTheme,
        themeColors: themes[currentTheme].colors,
        changeTheme,
        availableThemes: themes
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
};