import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const Home = () => {
    const { user } = useAuth();
    const [games, setGames] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoadingt] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newGame, setNewGame] = useState({
        name: '',
        genre: '',
        platform: '',
        developer: '',
        releaseDate: ''
    });
    useEffect(() => {
        loadGames();
    }, []);

    const loadGames = async () => {
        try {
            setError('');
            const gamesData = await getGames();
            setGames(gamesData);
        } catch (error) {
            setError('Error al cargar los juegos.' + error.message);
            console.error('Error loading games:', error);
        } finally {
            setLoadingt(false);
        }
    };

    const handleSearch = async () => {
        try {
            setError('');
            await addToLibrary({ gameId, status: 'pendiente' });
            alert('¡Juego agregado a tu biblioteca!');
        } catch (error) {
            setError('Error al agregar el juego: ' + error.message);
            console.error('Error adding game to library:', error);
        }
    };

    const handleAddGame = async (e) => {
        e.preventDefault();
        try {
            setError('');
            await addGame({
                ...newGame,
                addedBy: user._id
            });

            setShowAddForm(false);
            setNewGame({
                name: '',
                genre: '',
                platform: '',
                developer: '',
                releaseDate: ''
            });
            await loadGames(); //Recargar5 la lista
            alert('¡Juego agregado exitosamente!');
        } catch (error) {
            setError('Error al agregar juego: ' + error.message);
            console.error('Error adding game:', error);
        }
    };
    
    const { themeColors } = useTheme();

    return (
        <div
        className="home-page"
        style={{
            background: themeColors.background,
            color: themeColors.text,
            minHeight: '100vh',
            padding: '2rem'
        }}
        >
            <div className="hero-section" style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{
                    fontSize: '3rem',
                    fontFamily: 'hybrid',
                    marginBottom: '1rem',
                    background: `linear-gradient(45deg, ${themeColors.accent}, ${themeColors.neon})`,
                    WebkitBackgroundClip:'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    
                </h1>

                <p style={{ fontSize: '1.2rem', opacity: 0.8, fontFamily: 'Zekton' }}>
                    Tu biblioteca personal de videojuegos nunca habia sido tan épica.
                    Descubrirás junto con Staxx la magia que se encuentra tras los mejores mundos virtuales del futuro o del pasado. 
                    Revela todo tu potencial como gamer.</p>
            </div>

            <div className="quick-stats" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem',
                marginBottom: '3rem'
            }}>

                <div style={{
                    background: themeColors.primary,
                    padding: '1.5rem',
                    borderRadius: '10px',
                    textAlign: 'center'
                }}>

                    <h3 style={{ fontsize: '2rem', marginBottom: '0.5rem' }}>0</h3>
                    <p> Juegos en Biblioteca</p>
                </div>

                <div style={{
                    background: themeColors.secondary,
                    padding: '1.5rem',
                    borderRadius: '10px',
                    textalign: 'center'
                }}>
                    <h3 style={{ fontsize: '2rem', marginBottom: '0.5rem'}}>0h</h3>
                    <p>Horas jugadas</p>
                </div>

                <div style={{
                    background: themeColors.accent,
                    padding: '1.5rem',
                    borderRadius: '10px',
                    textalign: 'center',
                    color: themeColors.background
                }}>

                    <h3 style={{ fontsize: '2rem', marginBottom: '0.5rem' }}> estrella 0.0</h3>
                    <p style={{ color: themeColors.textSecondary }}>Rating promedio</p>
                                </div>
            </div>

            <div className="quick-actions" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.5rem'
            }}>
                <div style={{
                    background: themeColors.surface,
                    border: `1px solid ${themeColors.primary}`,
                    borderRadius: '10px',
                    padding: '2rem',
                    textalign: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-5px)';
                    e.target.style.background = themeColors.surfaceLight;
                    e.target.style.boxShadow = `0 10px 25px ${themeColors.primary}40`;
                }}
                onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.background = themeColors.surface;
                    e.target.style.boxShadow = 'none';
                }}
                >
                    <h3 style={{ color: themeColors.accent, marginBottom: '1rem'}}> + Agregar Primer Juego</h3>
                    <p style={{color: themeColors.accent, marginBottom: '1rem'}}>Comienza a construir tu Biblioteca Mágica</p>
                </div>

                <div style={{
                    background: themeColors.surface,
                    border: `1px solid ${themeColors.secondary}`,
                    borderRadius: '10px',
                    padding: '2rem',
                    textalign: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.3 ease'
                }}
                onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-5px)';
                    e.target.style.background = themeColors.surfaceLight;
                    e.target.style.boxShadow = `0 10px 25px ${themeColors.secondary}40`;
                }}
                onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.background = themeColors.surface;
                    e.target.style.boxShadow = 'none';
                }}
                >
                    <h3 style={{ color: themeColors.accent, marginBottom: '1rem'}}> emoji Ver stats</h3>
                    <p style={{color: themeColors.textSecondary}}>¡Analiza tu camino gamer!</p>
                </div>
            </div>
        </div>
    );
};

export default Home;