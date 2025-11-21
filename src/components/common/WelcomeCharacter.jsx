import React, { useEffect, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';

import pjCyberpunk from '../assets/img/pj/pj-cbpk.png';
import pjPinkGamer from '../assets/img/pj/pj-pinkg.png';
import pjDarkRed from '../assets/img/pj/pj_bloody.png';

const WelcomeCharacter = () => {
    const { theme, themeColors } = useTheme();
    const [currentPhrase, setCurrentPhrase] = useState('');
    const [showSpeech, setShowSpeech] = useState(false);

    const phrases = [
        "¡Hey, bienvenido de vuelta! ¿Listo para trackear tus nuevas aventuras?",
        "¡Staxx te extrañaba! ¿Qué jugarás hoy?",
        "¡Las estadisticas no mienten! Sigues siendo un gamer épico.",
        "¡Nuevos logros te esperan! ¿Listo para desbloquearlos?",
        "¡Tu coleción crece! Pronto serás leyenda en MagicStaxx",
        "¡Las reseñas de la comunidad te esperan! Comparte tu sabiduría.",
        "Horas de diversión registradas y contando. ¡Sigue así!",
        "¡Los juegos te saludan! ¿Ya viste los más populares?",
        "Tu dedicación al gaming es inspiradora. ¡Sigue así!",
        "¡Cada partida cuenta! ¿Listo para la próxima?",
        "¡Cada juego cuenta una historia! Sigue escribiendo la tuya",
        "¡Eres parte de una comunidad épica! Gracias por ser un Staxxer"
    ];

    {/*Funcion utilizada para obtener frases aleatorias*/}
    const getRandomPhrase = () => {
        const randomIndex = Math.floor(Math.random() * phrases.length);
        return phrases[randomIndex];
    };

    {/*Pj segun tema*/}
    const getCharacterForTheme = () => {
        switch (theme) {
            case 'cyberpunk':
                return pjCyberpunk;
            case 'pinkGamer':
                return pjPinkGamer;
            case 'darkRed':
                return pjDarkRed;
            default:
                return pjCyberpunk;
        }
    };

    {/*Al subir el componente, mostrar frase aleatoria*/}
    useEffect(() => {
        setCurrentPhrase(getRandomPhrase());
        setShowSpeech(true);

        const timer = setTimeout(() => {
            setShowSpeech(false);
        }, 8000); {/*Ocultar despues de 8 segundos*/}

        return () => clearTimeout(timer);
    }, []);

    {/*Funcion para cambiar frase al hacer click*/}
    const handleCharacterClick = () => {
        setCurrentPhrase(getRandomPhrase());
        setShowSpeech(true);

        setTimeout(() => {
            setShowSpeech(false);
        }, 8000);
    };

    return (
        <div style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            margin: '2rem 0'
        }}>
            {showSpeech && (
                <div style={{
                    position: 'relative',
                    background: themeColors.surface,
                    border: `2px solid ${themeColors.primary}`,
                    borderRadius: '20px',
                    padding: '1rem 1.5rem',
                    marginBottom: '1rem',
                    maxWidth: '300px',
                    boxShadow: `0 5px 20px ${themeColors.neon}30`,
                    animation: 'fadeIn 0.5s ease-in-out'
                }}>
                    <p style={{
                        margin: 0,
                        color: themeColors.text,
                        fontSize: '0.9rem',
                        lineHeight: '1.4',
                        textAlign: 'center'
                        }}>
                            {currentPhrase}
                    </p>

                    <div style={{
                        position: 'absolute',
                        bottom: '-10px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '0',
                        height: '0',
                        borderLeft: '10px solid transparent',
                        borderRight: '10px solid transparent',
                        borderTop: `10px solid ${themeColors.surface}`
                    }}></div>
                    <div style={{
                        position: 'absolute',
                        bottom: '-12px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '0',
                        height: '0',
                        borderLeft: '12px solid transparent',
                        borderRight: '12px solid transparent',
                        borderTop: `12px solid ${themeColors.primary}`
                    }}></div>
                </div>
            )}

            <div onClick={handleCharacterClick}
            style={{
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${themeColors.primary}, ${themeColors.secondary})`,
                border: `3px solid ${themeColors.neon}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                overflow: 'hidden',
                boxShadow: `0 0 20px ${themeColors.neon}40`,
                transition: 'all 0.3s ease',
                position: 'relative'
            }}
            onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.1)';
                e.target.style.boxShadow = `0 0 30px ${themeColors.neon}60`;
            }}
            onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = `0 0 20px ${themeColors.neon}40`;
            }}
            >
                <img
                src={getCharacterForTheme()}
                alt="Tu personaje de Bienvenida"
                style={{
                    width: '90%',
                    height: '90%',
                    objectFit: 'contain',
                    filter: `drop-shadow(0 0 10px ${themeColors.neon}30)`
                }}
                />

                {/*Efecto de pulso sutil*/}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    left: 0,
                    right: 0,
                    borderRadius: '50%',
                    animation: 'pulse 2s infinite',
                    pointerEvents: 'none',
                    border: `2px solid ${themeColors.accent}`,
                }}></div>
            </div>

             <p style={{
                marginTop: '0.5rem',
                color: themeColors.text,
                fontSize: '0.8rem',
                textAlign: 'center'
             }}> ¡Haz click para más frases!
             </p>

             <style>
                {`
                @keyframes fadeIn {
                from {opacity: 0; transform: translateY(-10px); }
                to { opacity: 1; transform: translateY(0); }
                }
                @keyframes pulse {
                0% { transform: scale(1); opacity: 1; }
                50% { transform: scale(1.05); opacity: 0.7; }
                100% { transform: scale(1); opacity: 1; }
                }
                `}
             </style>
        </div>
    );
};

export default WelcomeCharacter;