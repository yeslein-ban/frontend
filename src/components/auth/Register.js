import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

Register =({ onSwitchToLogin }) => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [error , setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [selectedGenres, setSelectedGenres] = useState([]);

    const { register } = useAuth();
    const { themeColors } = useTheme();

    const popularGenres = [
        'RPG', 'Acción', 'Aventura', 'FPS', 'Estrategia',
        'Deportes', 'Automovilismo', 'Racing', 'Puzzle',
        'Terror', 'Indie', 'Simulación', 'Fantasía', 'Plataformas'
    ];

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleGenreToggle = (genre) => {
        setSelectedGenres(prev => 
            prev.includes(genre)
                ? prev.filter(g => g !== genre)
                : [...prev, genre]
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Las contraseñas no coinciden.');
            return;
        }

        if (formData.password.length < 6) {
            setError('La contraseña debe tener al menos 6 caracteres.');
            return;
        }

        setLoading(true);

        try {
            await register({
                ...formData,
                profile: {
                favoriteGenres: selectedGenres }
            });
        } catch (err) {
            setError(err.toString());
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            background: `linear-gradient(135deg, ${themeColors.surface}dd, ${themeColors.accent}dd)`,
            backdropFilter: 'blur(20px)',
            padding: '2.5rem',
            border: `1px solid ${themeColors.primary}40`,
            borderRadius: '15px',
            maxWidth: '500px',
            margin: '2rem auto',
            boxShadow: `0 25px 50px ${themeColors.neon}15
            inset 0 1px 0 ${themeColors.accent}20`,
            position: 'relative',
            overflow: 'hidden'
        }}>

            {/*Efectos de fondo decorativos*/}
            <div style={{
                position: 'absolute',
                top: '-50%',
                left: '-50%',
                width: '200%',
                height: '200%',
                background: `radial-gradient(circle, ${themeColors.primary}10 1px, transparent 1px)`,
                backgroundSize: '50px 50px',
                animation: 'float 20s infinite linear',
                pointerEvents: 'none'
            }}>
                <div style={{
                    position: 'absolute',
                    top: '-50%',
                    left: '-50%',
                    width: '200%',
                    height: '200%',
                    background: `radial-gradient(circle, ${themeColors.primary}10 1px, transparent 1px)`,
                    backgroundSize: '50px 50px',
                    animation: 'float 20s infinite linear',
                    pointerEvents: 'none'
                }}></div>
                <div style={{
                    position: 'relative',
                    zIndex: 2
                }}>
                    <div style={{
                        textAlign: 'center',
                        marginBottom: '2rem'
                    }}>
                        <div style={{
                            width: '80px',
                            height: '80px',
                            margin: '0 auto 1rem',
                            borderRadius: '50%',
                            background: `linear-gradient(45deg, ${themeColors.primary}, ${themeColors.secondary})`,
                            boxShadow: `0 10px 30px ${themeColors.primary}40`,
                            fontSize: '2rem',
                            justifyContent: 'center',
                            alignItems: 'center',
                            display: 'flex'
                        }}>
                            ♠️
                        </div>
                        <h2 style={{
                            color: themeColors.text,
                            fontSize: '2rem',
                            marginBottom: '0.5rem',
                            fontWeight: '700',
                            background: `linear-gradient(45deg, ${themeColors.accent}, ${themeColors.neon})`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>Unete a la Comunidad</h2>
                        <p style={{
                            color: themeColors.text,
                            fontSize: '1rem'
                        }}>
                            Comienza tu Aventura Gaming
                        </p>
                    </div>

                    {error && (
                        <div style={{
                            background: `linear-gradient(45deg, ${themeColors.error}, ${themeColors.error}80)`,
                            color: themeColors.text,
                            padding: '1rem',
                            borderRadius: '12px',
                            marginBottom: '1.5rem',
                            textAlign: 'center',
                            border: `1px solid ${themeColors.error}`,
                            boxShadow: `0 5px 15px ${themeColors.error}30`
                        }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div style={{
                            display: 'grid',
                            gap: '1.5rem',
                            marginBottom: '1.5rem'
                        }}>
                            {/*Username*/}
                            <div style={{
                                position: 'relative'
                            }}>
                                <input
                                type="text"
                                name="username"
                                placeholder=" "
                                value={formData.username}
                                onChange={handleChange}
                                required
                                disabled={loading}
                                style={{
                                    width: '100%',
                                    padding: '1rem 1rem 1rem 3rem',
                                    background: `${themeColors.background}cc`,
                                    border: `2px solid ${themeColors.primary}40`,
                                    borderRadius: '12px',
                                    color: themeColors.text,
                                    fontSize: '1rem',
                                    transition: 'all 0.3s ease',
                                    backdropFilter: 'blur(10px)'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = themeColors.accent;
                                    e.target.style.boxShadow = `0 0 3px ${themeColors.accent}20`;
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = `${themeColors.primary}40`;
                                    e.target.style.boxShadow = 'none';  
                                }}
                                />
                                <span style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '1rem',
                                    transform: 'translateY(-50%)',
                                    color: themeColors.accent,
                                    fontSize: '1.2rem'
                                }}>
                                    👤
                                </span>
                                <label style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '3rem',
                                    transform: 'translateY(-50%)',
                                    color: themeColors.text,
                                    pointerEvents: 'none',
                                    ...(formData.username && {
                                        top: '0',
                                        left: '1rem',
                                        fontSize: '0.8rem',
                                        color: themeColors.accent,
                                        background: themeColors.background,
                                        padding: '0 0.5rem'
                                    })
                                }}>
                                    Nombre de usuario
                                </label>
                            </div>

                            {/*Email*/}
                            <div style={{
                                position: 'relative'
                            }}>
                                <input
                                type="email"
                                name="email"
                                placeholder=" "
                                value={formData.email}
                                onChange={handleChange}
                                required
                                disabled={loading}
                                style={{
                                    width: '100%',
                                    padding: '1rem 1rem 1rem 3rem',
                                    background: `${themeColors.background}cc`,
                                    border: `2px solid ${themeColors.primary}40`,
                                    borderRadius: '12px',
                                    color: themeColors.text,
                                    fontSize: '1rem',
                                    transition: 'all 0.3s ease',
                                    backdropFilter: 'blur(10px)'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = themeColors.accent;
                                    e.target.style.boxShadow = `0 0 3px ${themeColors.accent}20`;
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = `${themeColors.primary}40`;
                                    e.target.style.boxShadow = 'none';
                                }}
                                />
                                <span style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '1rem',
                                    transform: 'translateY(-50%)',
                                    color: themeColors.accent,
                                    fontSize: '1.2rem'
                                }}>
                                    📧
                                </span>
                                <label style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '3rem',
                                    transform: 'translateY(-50%)',
                                    color: themeColors.text,
                                    pointerEvents: 'none',
                                    ...(formData.email && {
                                        top: '0',
                                        left: '1rem',
                                        fontSize: '0.8rem',
                                        color: themeColors.accent,
                                        background: themeColors.background,
                                        padding: '0 0.5rem'
                                    })
                                }}>
                                    Email
                                </label>
                                </div>
                                
                                {/*Password*/}
                                <div style={{
                                    position: 'relative'
                                }}>
                                    <input
                                    type="password"
                                    name="password"
                                    placeholder=" "
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    disabled={loading}
                                    style={{
                                        width: '100%',
                                        padding: '1rem 1rem 1rem 3rem',
                                        background: `${themeColors.background}cc`,
                                    border: `2px solid ${themeColors.primary}40`,
                                    borderRadius: '12px',
                                    color: themeColors.text,
                                    fontSize: '1rem',
                                    transition: 'all 0.3s ease',
                                    backdropFilter: 'blur(10px)'
                                    }}
                                    onFocus={(e) => {
                                    e.target.style.borderColor = themeColors.accent;
                                    e.target.style.boxShadow = `0 0 3px ${themeColors.accent}20`;
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = `${themeColors.primary}40`;
                                    e.target.style.boxShadow = 'none';
                                }}
                                    />
                                
                                <span style={{
                                    position: 'absolute',
                                    left: '1rem',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: themeColors.accent,
                                    fontSize: '1.2rem'
                                }}>
                                    🃏
                                </span>
                                <label style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '3rem',
                                    transform: 'translateY(-50%)',
                                    color: themeColors.text,
                                    pointerEvents: 'none',
                                    transition: 'all 0.3s ease',
                                    ...(formData.password && {
                                        top: '0',
                                        left: '1rem',
                                        fontSize: '0.8rem',
                                        color: themeColors.accent,
                                        background: themeColors.background,
                                        padding: '0 0.5rem'
                                    })
                                }}>
                                    Contraseña
                                </label>
                                </div>

                                {/*Confirm password */}
                                <div style={{
                                position: 'relative'
                            }}>
                                <input
                                type="password"
                                name="confirmPassword"
                                placeholder=" "
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                disabled={loading}
                                style={{
                                    width: '100%',
                                    padding: '1rem 1rem 1rem 3rem',
                                    background: `${themeColors.background}cc`,
                                    border: `2px solid ${themeColors.primary}40`,
                                    borderRadius: '12px',
                                    color: themeColors.text,
                                    fontSize: '1rem',
                                    transition: 'all 0.3s ease',
                                    backdropFilter: 'blur(10px)'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = themeColors.accent;
                                    e.target.style.boxShadow = `0 0 3px ${themeColors.accent}20`;
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = `${themeColors.primary}40`;
                                    e.target.style.boxShadow = 'none';
                                }}
                                />
                                <span style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '1rem',
                                    transform: 'translateY(-50%)',
                                    color: themeColors.accent,
                                    fontSize: '1.2rem'
                                }}>
                                    🌟
                                </span>
                                <label style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '3rem',
                                    transform: 'translateY(-50%)',
                                    color: themeColors.text,
                                    pointerEvents: 'none',
                                    ...(formData.confirmPassword && {
                                        top: '0',
                                        left: '1rem',
                                        fontSize: '0.8rem',
                                        color: themeColors.accent,
                                        background: themeColors.background,
                                        padding: '0 0.5rem'
                                    })
                                }}>
                                    Confirmar contraseña
                                </label>
                                </div>
                                </div>

                                {/*Géneros Favoritos */}
                                <div style={{
                                    position: 'relative'
                                }}>
                                    <h4 style={{
                                    color: themeColors.text,
                                    fontSize: '1.1rem',
                                    marginBottom: '1rem'
                                    }}>
                                        Tus Géneros Favoritos (opcional)
                                    </h4>
                                <div style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    gap: '0.5rem'
                                }}>
                                    {popularGenres.map(genre => (
                                        <button
                                        key={genre}
                                        type="button"
                                        onClick={() => handleGenreToggle(genre)}
                                        style={{
                                            background: selectedGenres.includes(genre)
                                            ? `linear-gradient(45deg, ${themeColors.primary}, ${themeColors.secondary})`
                                            : `${themeColors.background}cc`,
                                            color: selectedGenres.includes(genre) ? themeColors.text : themeColors.text,
                                            border: `2px solid ${selectedGenres.includes(genre) ? themeColors.accent : themeColors.primary}40`,
                                            padding: '0.5rem 1rem',
                                            borderRadius: '20px',
                                            cursor: 'pointer',
                                            fontSize: '0.9rem',
                                            transition: 'all 0.3s ease',
                                            backdropFilter: 'blur(10px)'
                                        }}
                                         onMouseEnter={(e) => {
                                            if (!selectedGenres.includes(genre)) {
                                    e.target.style.background = themeColors.primary;
                                    e.target.style.color = themeColors.text;}
                                }}
                                onMouseLeave={(e) => {
                                    if (!selectedGenres.includes(genre)) {
                                    e.target.style.background = `${themeColors.background}cc`;
                                    e.target.style.color = themeColors.text;  }
                                }}>
                                    {genre}
                                </button>
                                    ))}
                                </div>
                                </div>

                                <button 
                                type="submit"
                                disabled={loading}
                                style={{
                                    width: '100%',
                                    padding: '1rem',
                                    background: loading
                                            ? themeColors.text
                                            : `linear-gradient(45deg, ${themeColors.primary}, ${themeColors.secondary}, ${themeColors.accent})`,
                                            backgroundSize: '200% 200%',
                                            color: themeColors.text,
                                            border: 'none',
                                            transition: 'all 0.3s ease',
                                            borderRadius: '12px',
                                            cursor: loading ? 'not allowed': 'pointer',
                                            fontSize: '1.1rem',
                                            opacity: loading ? 0.7 : 1,
                                            animation: loading ? 'none' : 'gradientShift 3s ease infinite',
                                            boxShadow: loading
                                            ? 'none'
                                            : `0 10px 30px ${themeColors.primary}40`
                                        }}
                                         onMouseEnter={(e) => {
                                            if (!loading) {
                                    e.target.style.transform = `translateY(-2px)`;
                                    e.target.style.boxShadow = `0 15px 40px ${themeColors.primary}60`;}
                                }}
                                onMouseLeave={(e) => {
                                    if (!loading) {
                                    e.target.style.transform = `translateY(-2px)`;
                                    e.target.style.boxShadow = `0 10px 30px ${themeColors.primary}40`;  }
                                }}>
                                    {loading ? (
                                        <>
                                        Creando cuenta...
                                        </>
                                    ) : (
                                        'Comenzar Aventura'
                                    )}
                                </button>
                                </form>

                                <p style={{
                                    textAlign: 'center',
                                    marginTop: '1.5rem',
                                    color: themeColors.text
                                }}>
                                    ¿Ya tienes cuenta?{' '}
                                    <button
                                    onClick={onSwitchToLogin}
                                    disabled={loading}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        color: themeColors.accent,
                                        cursor: 'pointer',
                                        textDecoration: 'underline',
                                        fontSize: '1rem'
                                    }}>
                                        Inicia sesión aquí
                                    </button>
                                    </p>
                                </div>
                </div>
                </div>
    )
}

export default Register;