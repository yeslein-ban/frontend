import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import AuthModal from '../components/auth/AuthModal';

import logoCyberpunk from '../assets/img/logos/logo_cbpk.png';
import logoPinkGamer from '../assets/img/logos/logo_pinkg.png';
import logoDarkRed from '../assets/img/logos/logo-bloody.png';

import pjCyberpunk from '../assets/img/pj/pj-cbpk.png';
import pjPinkGamer from '../assets/img/pj/pj-pinkg.png';
import pjDarkRed from '../assets/img/pj/pj_bloody.png';

import silksong from '../assets/img/img_land/silksong.webp';
import genshin from '../assets/img/img_land/genshin.png';
import f125 from '../assets/img/img_land/f125.jpg';

//Página para no logueados//

const Landing = () => {
    const { login } = useAuth();
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [loginData, setLoginData] = useState({ email: '', password: '' });
    const [registerData, setRegisterData] = useState({
        username: '',
        email: '',
        password: ''
    });
    const { theme, themeColors, changeTheme, availableThemes} = useTheme();
    const tc = themeColors || {};
    
    const getLogoForTheme = () => {
        switch (theme) {
            case 'cyberpunk': return logoCyberpunk;
            case 'pinkGamer': return logoPinkGamer;
            case 'darkRed': return  logoDarkRed;
            default: return logoCyberpunk;
        }
    };

    const getCharacterForTheme = () => {
        switch (theme) {
            case 'cyberpunk': return pjCyberpunk;
            case 'pinkGamer': return pjPinkGamer;
            case 'darkRed': return pjDarkRed;
            default: return pjCyberpunk;
        }
    };

    const themeKeys = availableThemes ? Object.keys(availableThemes) : ['Cyberpunk'];
        const games = [
        { name: 'Hollow Knight: Silksong', rating: 4.8, image: silksong },
        { name: 'F1 25', rating: 4.5, image: f125 },
        { name: 'Genshin Impact', rating: 4.2, image: genshin }
    ];


    
    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify(loginData)
            });

            const data = await response.json();
            if (response.ok) {
                login(data.user); //Usamos la funcion login del contexto
            } else {
                alert(data.error || 'Error al iniciar sesión');
            }
        } catch (error) {
            console.error('Login Error:', error);
            alert('Error de Conexión');
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(registerData)
            });

            const data = await response.json();

            if (response.ok) {
                alert('¡Cuenta creada! Ahora inicia sesión.');
                setShowLogin(true);
                setRegisterData({ username: '', email: '', password: '' });
            } else {
                alert(data.error || 'Error al crear la cuenta');
            }
        } catch (error) {
            console.error('Register Error:', error);
            alert('Error de Conexión');
        }
    };

    const handleThemeChange = (e) => {
        const newTheme = e.target.value;
        if (changeTheme) changeTheme(newTheme);
    };

    
    return (
        <div style={{
            background: tc.background,
            color: tc.text,
            minHeight: '100vh'
        }}>

            <header style={{
                position: 'sticky',
                top: 0,
                zIndex: 1000,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1rem 2rem',
                background: `${tc.primary || '#000'}cc`,
                borderBottom: `1px solid ${tc.surface || 'transparent'}`,
                backdropFilter: 'blur(6px)'
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    cursor: 'pointer'
                }}
                onClick={() => window.location.href = '/'}>
                    <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '8px',
                        overflow: 'hidden'
                    }}>
                        <img src={getLogoForTheme()} alt="logo" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                    </div>
                     <span style={{
                        color: tc.secondary,
                        fontWeight: 700,
                        fontSize: '1.05rem',
                        fontFamily: availableThemes && availableThemes[theme] ? availableThemes[theme].typography.title : undefined
                    }}>MagicStaxx</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <label htmlFor="theme-select" style={{ color: tc.text, fontSize: '0.9rem', fontFamily: "Zekton" }}>
                        Mode</label>
                        <select
                        id="theme-select"
                        value={theme}
                        onChange={handleThemeChange}
                        style={{
                            background: tc.surface,
                            color: tc.text,
                            border: `1px solid ${tc.primary}`,
                            padding: '6px 10px',
                            borderRadius: '6px'
                        }}
                    >
                        {themeKeys.map((t) => (
                            <option key={t} value={t}>
                                {t}
                            </option>
                            ))}
                    </select>
                </div>
            </header>

            {/*Hero Section*/}
            <main>
            <section className="hero-section" style={{
                background: `linear-gradient(135deg, ${themeColors.primary}, ${themeColors.secondary})`,
                padding: '3rem 2rem',
                borderBottom: `1px solid ${themeColors.primary}`,
                minHeight: '70vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 24
            }}>

                <div className="hero-text" style={{
                    flex: 1,
                    maxWidth: 640
                }}>

                    <h1 style={{
                    fontSize: '3rem',
                    marginBottom: '1rem',
                    margin: 0,
                    color: tc.text,
                    WebkitBackgroundClip: 'text',
                    fontFamily: "hybrid"
                }}>
                    Lleva tu experiencia Gaming al siguiente nivel
                </h1>

                <p style={{
                    fontSize: '1.1rem',
                    marginTop: 12,
                    color: tc.text,
                    margin: '0 auto',
                    fontFamily: "Zekton",
                }}>
                    Tu biblioteca personal de videojuegos nunca habia sido tan épica.
                    <br />
                    Descubrirás junto con Staxx la magia que se encuentra tras los mejores mundos virtuales del futuro o del pasado. 
                    Revela todo tu potencial como gamer.
                </p>

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 12 }}>
                    <button
                    onClick={() => setShowAuthModal(true)}
                    style={{
                        background: tc.primary,
                        color: tc.surface,
                        border: 'none',
                        padding: '12px 20px',
                        borderRadius: '8px',
                        fontSize: '1.1rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        fontFamily: "Zekton"
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = themeColors.secondary;
                        e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = themeColors.primary;
                        e.currentTarget.style.transform = 'translateY(0)';
                    }}>
                        Crea tu cuenta ya
                    </button>


                    <button style={{
                        background: 'transparent',
                        color: tc.text,
                        border: `1px solid ${tc.primary}`,
                        padding: '12px 20px',
                        borderRadius: '8px',
                        fontSize: '1.1rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        fontFamily: "Zekton"
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = themeColors.primary;
                        e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.transform = 'translateY(0)';
                    }}>
                        Ver Demo
                    </button>
                </div>
                </div>

                <div className='hero-character' style={{
                    flex: 1,
                    display: 'flex',
                    justifyContent: 'center',
                    minWidth: 280
                }}>
                    <img
                    src={getCharacterForTheme()}
                    alt="Personaje mago insignia de GameStaxx"
                    style={{
                        maxWidth: 360,
                        width: '100%',
                        height: 'auto',
                        filter: `drop-shadow(0 0 20px ${themeColors.neon}40)
                        drop-shadow(0 0 40px ${themeColors.neon}20)`,
                        transition: 'all 0.5s ease',
                        animation: 'float 6s ease-in-out infinite'
                    }}
                    />
                </div>

            </section>


            {/*Features Section*/}
            <section style={{ padding: '3rem 2rem' , maxWidth: '1200px', margin: '0 auto' }}>
                <h2 style={{
                    textAlign: 'center',
                    fontSize: '2rem',
                    color: tc.accent,
                    fontFamily: availableThemes && availableThemes[theme] ? availableThemes[theme].typography.title : undefined
                }}>
                    ¿Por qué elegir MagicStaxX?
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: 16,
                    marginTop: 20
                }}>
                    <div style={{
                    background: tc.surface,
                    padding: 16,
                    borderRadius: 8,
                    border: `1px solid ${tc.primary}`,
                    textAlign: 'center'
                }}>
                    <div style={{fontSize: 36}}>🃏</div>
                    <h3 style={{ color: tc.neon, fontFamily: "hybrid"}}>Tu Biblioteca Personal</h3>
                    
                    <p style={{ fontFamily: "Zekton", color: tc.accent }}>
                        Organiza todos tus juegos en un solo lugar.
                        Nunca olvides qué has jugado o qué quieres jugar después.
                        Comparte en la mejor comunidad sin suscripciones ni membresías.
                    </p>
                    </div>

                <div style={{
                    background: tc.surface,
                    padding: 16,
                    borderRadius: 8,
                    border: `1px solid ${tc.primary}`,
                    textAlign: 'center'
                }}>
                    <div style={{ fontSize: 36 }}>🌟</div>
                    <h3 style={{ color: tc.neon, fontFamily: "hybrid"}}>Reseñas y Ratings</h3>
                    <p style={{ fontFamily: "Zekton", color: tc.text }}>
                        Comparte tus opiniones, descubre qué piensa la comunidad y encuentra tus próximos juegos favoritos.
                        ¡Unete a la Tierra de las Maravillas!
                    </p>
                </div>

                <div style={{
                    background: tc.surface,
                    padding: 16,
                    borderRadius: 8,
                    border: `1px solid ${tc.primary}`,
                    textAlign: 'center'
                }}>
                <div style={{ fontSize: 36 }}>♠️</div>
                    <h3 style={{ color: tc.neon, fontFamily: "hybrid"}}>Stats detalladas y actualizadas</h3>
                    <p style={{ fontFamily: "Zekton", color: tc.accent }}>
                        Analiza tus hábitos de gaming, horas jugadas, géneros favoritos y mucho más.
                    </p>
                </div>
                </div>
            </section>
             
             
            {/*Vista previa de juegos trending*/}
             <section style={{
                padding: '2.5rem 2rem',
                background: tc.accent
             }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <h2 style={{
                    textAlign: 'center',
                    fontSize: '2.5rem',
                    color: tc.background
                }}>
                    Juegos Trending en MagicStaxX
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: 16,
                    marginTop: 18
                }}>
                    {games.map((g, i) => (
                        <div key={i} style={{
                            background: tc.background,
                            padding: 12,
                            borderRadius: 8,
                            textAlign: 'center',
                            border: `1px solid ${tc.primary}`,
                            transition: 'all 0.3s ease'
                        }}
                        
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-5px)';
                            e.currentTarget.style.borderColor = tc.secondary;
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.borderColor = tc.primary;
                        }}>

                                <img src={g.image} alt={g.name} style={{ width: '100%', maxHeightx: 140, height: 'auto', borderRadius: 6, objectFit: 'cover'}} />
                                <h4 style={{ marginTop: 10, color: tc.text }}>{g.name}</h4>
                                    <div style={{ color: tc.neon }}>♦️ {g.rating}/5</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>


{/*Call to Action final*/}
<section style={{ padding: '3rem 2rem', textAlign: 'center' }}>
    <h2 style={{
        fontSize: '2.4rem',
        marginBottom: 8,
        color: tc.text,
        fontFamily: availableThemes && availableThemes[theme] ? availableThemes[theme].typography.title : undefined
    }}>
        ¿Listo para comenzar una nueva aventura?
    </h2>
    <p style={{
        fontSize: '1.2rem',
        color: tc.accent,
        fontFamily: "Zekton"
    }}>
        Únete a miles de gamers que ya están disfrutando de MagicStaxX
    </p>
    <button style={{
        background: `linear-gradient(45deg, ${tc.primary}, ${tc.secondary})`,
        color: tc.surface,
        marginTop: 16,
        border: 'none',
        padding: '12px 28px',
        borderRadius: '8px',
        fontSize: '1rem',
        fontFamily: "hybrid",
        cursor: 'pointer',
        transition: 'all 0.3s ease'
    }}
    
    onMouseEnter={(e) => {
        e.target.style.transform = 'scale(1.05)';
        e.target.style.boxShadow = `0 10px 25px ${tc.primary}40`;
    }}
    onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = 'none';
    }}>
        Registrate Gratis
    </button>
</section>
</main>

<style>
    {showAuthModal && (
        <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        />
    )}
    {`
    @keyframes float {
    0% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
    100% { transform: translateY(0px); }
    }
    
    @media (max-width: 768px) {
    .hero-section {
    flex-direction: column;
    text-align: center;
    padding: 2rem 1rem;
    }
    .hero-character {
    max-width: 250px !important;
    margin-top: 2rem;
    }
    }
    `}
</style>
</div>
);
};

 export default Landing;