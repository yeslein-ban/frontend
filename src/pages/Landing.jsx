import React from 'react';
import { useTheme } from '../context/ThemeContext';

//Página para no logueados//

const Landing = () => {
    const { themeColors } = useTheme();

    return (
        <div style={{
            background: themeColors.background,
            color: themeColors.text,
            minHeight: '100vh'
        }}>

            {/*Hero Section*/}
            <section style={{
                background: `linear-gradient(135deg, ${themeColors.primary}20, ${themeColors.background})`,
                padding: '4rem 2rem',
                textAlign: 'center',
                borderBottom: `1px solid ${themeColors.primary}`
            }}>

                <h1 style={{
                    fontSize: '3.5rem',
                    marginBottom: '1rem',
                    background: `linear-gradient(45deg, ${themeColors.accent}, ${themeColors.neon})`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontFamily: '"hybrid", "Zekton"'
                }}>
                    Lleva tu experiencia Gaming al siguiente nivel
                </h1>

                <p style={{
                    fontSize: '1.3rem',
                    marginBottom: '2rem',
                    color: themeColors.text,
                    maxWidth: '0 auto 2rem'
                }}>
                    Tu biblioteca personal de videojuegos nunca habia sido tan épica.
                    Descubrirás junto con Staxx la magia que se encuentra tras los mejores mundos virtuales del futuro o del pasado. 
                    Revela todo tu potencial como gamer.
                </p>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button style={{
                        background: themeColors.primary,
                    color: themeColors.text,
                    border: `2px solid ${themeColors.secondary}`,
                    padding: '12px 30px',
                    borderRadius: '8px',
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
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
                    transition: 'all 0.3s ease'
                }}>
                    Ver Demo
                </button>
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
</div>

);
};

 export default Landing;