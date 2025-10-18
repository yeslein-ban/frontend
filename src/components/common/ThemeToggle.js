import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import './ThemeToggle.css';

const ThemeToggle =() => {
    const { theme, themeColors, changeTheme, availableThemes } = useTheme();
    const [isOpen, setIsOpen] = useState(false);

    return 
}