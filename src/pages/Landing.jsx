import React from 'react';
import { useTheme } from '../context/ThemeContext';

import pjCyberpunk from '../assets/img/pj/pj-cbpk.png';
import pjPinkGamer from '../assets/img/pj/pj-pinkg.png';
import pjDarkRed from '../assets/img/pj/pj_bloody.png';

//Página para no logueados//

const Landing = () => {
    const { login } = useAuth();
    const [showLogin, setShowLogin] = useState(false);
    const [loginData, setLoginData] = useState({ email: '', password: '' });
    const [registerData, setRegisterData] = useState({
        username: '',
        email: '',
        password: ''
    });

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
    
    const { themeColors } = useTheme();
    const getCharacterForTheme = () => {
        switch(theme) {
            case 'cyberpunk': return pjCyberpunk;
            case 'pinkGamer': return pjPinkGamer;
            case 'darkRed': return pjDarkRed;
        }
    };

    return (
        <div style={{
            background: themeColors.background,
            color: themeColors.text,
            minHeight: '100vh'
        }}>

            {/*Hero Section*/}
            <section className="hero-section" style={{
                background: `linear-gradient(135deg, ${themeColors.primary}20, ${themeColors.background})`,
                padding: '4rem 2rem',
                borderBottom: `1px solid ${themeColors.primary}`,
                minHeight: '70vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '3rem'
            }}>

                <div className="hero-text" style={{
                    flex: 1,
                    maxWidth: '600px'
                }}>

                    <h1 style={{
                    fontSize: '3.5rem',
                    marginBottom: '1rem',
                    background: `linear-gradient(45deg, ${themeColors.accent}, ${themeColors.neon})`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontFamily: "hybrid"
                }}>
                    Lleva tu experiencia Gaming al siguiente nivel
                </h1>

                <p style={{
                    fontSize: '1.3rem',
                    marginBottom: '2rem',
                    color: themeColors.text,
                    maxWidth: '0 auto 2rem',
                    fontFamily: "Zekton",
                    lineHeight: '1.6'
                }}>
                    Tu biblioteca personal de videojuegos nunca habia sido tan épica.
                    Descubrirás junto con Staxx la magia que se encuentra tras los mejores mundos virtuales del futuro o del pasado. 
                    Revela todo tu potencial como gamer.
                </p>

                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <button style={{
                        background: themeColors.primary,
                        color: themeColors.text,
                        border: `2px solid ${themeColors.secondary}`,
                        padding: '12px 30px',
                        borderRadius: '8px',
                        fontSize: '1.1rem',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        fontFamily: "hybrid"
                    }}
                    onMouseEnter={(e) => {
                    e.target.style.background = themeColors.secondary;
                    e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                    e.target.style.background = themeColors.primary;
                    e.target.style.transform = 'translateY(0)';
                }}>
                        Crea tu cuenta ya
                    </button>


                    <button style={{
                        background: 'transparent',
                        color: themeColors.text,
                        border: `2px solid ${themeColors.primary}`,
                        padding: '12px 30px',
                        borderRadius: '8px',
                        fontSize: '1.1rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        fontFamily: "Zekton"
                    }}
                    onMouseEnter={(e) => {
                    e.target.style.background = themeColors.primary;
                    e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.transform = 'translateY(0)';
                }}>
                        Ver Demo
                    </button>
                </div>
                </div>

                <div className='hero-character' style={{
                    flex: 1,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>
                    <img
                    src={getCharacterForTheme()}
                    alt="Personaje mago insignia de GameStaxx"
                    style={{
                        maxWidth: '400px',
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
            <section style={{ padding: '4rem 2rem' , maxWidth: '1200px', margin: '0 auto' }}>
                <h2 style={{
                    textAlign: 'center',
                    fontSize: '2.5rem',
                    marginBottom: '3rem',
                    color: themeColors.accent
                }}>
                    ¿Por qué elegir MagicStaxX?
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px,1fr))',
                    gap: '2rem'
                }}>
                    <div style={{
                    background: themeColors.surface,
                    padding: '2rem',
                    borderRadius: '10px',
                    border: `1px solid ${themeColors.primary}`,
                    textAlign: 'center'
                }}>
                    <div style={{fontSize: '3rem', marginBottom: '1rem' }}>🃏</div>
                    <h3 style={{ color: themeColors.neon, marginBottom: '1rem' }}>Tu Biblioteca Personal</h3>
                    
                    <p style={{ color: themeColors.accent }}>
                        Organiza todos tus juegos en un solo lugar.
                        Nunca olvides qué has jugado o qué quieres jugar después.
                        Comparte en la mejor comunidad sin suscripciones ni membresías.
                    </p>
                    </div>

                <div style={{
                    background: themeColors.surface,
                    padding: '2rem',
                    borderRadius: '10px',
                    border: `1px solid ${themeColors.primary}`,
                    textAlign: 'center'
                }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌟</div>
                    <h3 style={{ color: themeColors.neon, marginBottom: '1rem'}}>Reseñas y Ratings</h3>
                    <p style={{ color: themeColors.text }}>
                        Comparte tus opiniones, descubre qué piensa la comunidad y encuentra tus próximos juegos favoritos.
                        ¡Unete a la Tierra de las Maravillas!
                    </p>
                </div>

                <div style={{
                    background: themeColors.surface,
                    padding: '2rem',
                    borderRadius: '10px',
                    border: `1px solid ${themeColors.primary}`,
                    textAlign: 'center'
                }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>♠️</div>
                    <h3 style={{ color: themeColors.neon, marginBottom: '1rem'}}>Stats detalladas y actualizadas</h3>
                    <p style={{ color: themeColors.accent }}>
                        Analiza tus hábitos de gaming, horas jugadas, géneros favoritos y mucho más.
                    </p>
                </div>
                </div>
            </section>
             
             
            {/*Vista previa de juegos trending*/}
             <section style={{
                padding: '4rem 2rem',
                background: themeColors.accent,
                borderTop: `1px solid ${themeColors.primary}`,
                borderBottom: `1px solid ${themeColors.primary}`
             }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <h2 style={{
                    textAlign: 'center',
                    fontSize: '2.5rem',
                    marginBottom: '3rem',
                    color: themeColors.accent
                }}>
                    Juegos Trending en MagicStaxX
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '1.5rem'
                }}>
                    {[
                        { /*name: , rating: , image: */}
                    ].map((game, index) => (
                        <div key={index} style={{
                            background: themeColors.background,
                            padding: '1.5rem',
                            borderRadius: '8px',
                            textAlign: 'center',
                            border: `1px solid ${themeColors.primary}`,
                            transition: 'all 0.3s ease'
                        }}
                        
                        onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-5px)';
                            e.target.style.borderColor = themeColors.secondary;
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.borderColor = themeColors.primary;
                        }}>

                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{game.image}</div>
                            <h4 style={{ marginBottom: '0.5rem', color: themeColors.text }}>{game.name}</h4>
                            <div style={{ color: themeColors.neon }}>♦️ {game.rating}/5</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>


{/*Call to Action final*/}
<section style={{ padding: '4rem 2rem', textAlign: 'center' }}>
    <h2 style={{
        fontSize: '2.5rem',
        marginBottom: '1rem',
        color: themeColors.text
    }}>
        ¿Listo para comenzar una nueva aventura?
    </h2>
    <p style={{
        fontSize: '1.2rem',
        marginBottom: '2rem',
        color: themeColors.accent
    }}>
        Únete a miles de gamers que ya están disfrutando de MagicStaxX
    </p>
    <button style={{
        background: `linear-gradient(45deg, ${themeColors.primary}, ${themeColors.secondary})`,
        color: themeColors.surface,
        border: 'none',
        padding: '15px 40px',
        borderRadius: '8px',
        fontSize: '1.2rem',
        fontWeight: 'bold',
        cursor: 'pointer',
        transition: 'all 0.3s ease'
    }}
    
    onMouseEnter={(e) => {
        e.target.style.transform = 'scale(1.05)';
        e.target.style.boxShadow = `0 10px 25px ${themeColors.primary}40`;
    }}
    onMouseLeave={(e) => {
    e.target.style.transform = 'scale(1)';
    e.target.style.borderColor = 'none';
    }}>
        Registrate Gratis
    </button>
</section>

<style>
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