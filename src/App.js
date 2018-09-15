import React, { useEffect, useState } from 'react';
import { BrowserRouter as router, Routes, Route, Router } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import NavBar from './components/common/NavBar';
import Landing from './pages/Landing';
import Home from './pages/Home';
import Library from './pages/Library';
import Reviews from './pages/Reviews';
import Stats from './pages/Stats';
import './styles/cyberpunk.css';

//Placeholder components para las otras paginas//
//const  Library = () => <div style={{ padding: '2rem', textAlign: 'center' }}> 🃏 Biblioteca - Próximamente</div>;
//const  Reviews = () => <div style={{ padding: '2rem', textAlign: 'center' }}> 🌟 Reseñas - Próximamente</div>;
//const  Stats = () => <div style={{ padding: '2rem', textAlign: 'center' }}> ♠️ Estadísticas - Próximamente</div>;

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  //Simulamos verificacion de aut//
  useEffect(() => {
    setIsAuthenticated(false);
  }, []);

  return (
    <ThemeProvider>
      <AuthProvider>
      <Router>
        <div className="App">
          <NavBar />
          <Routes>
            <Route path='/' element={isAuthenticated ? <Home /> : <Landing />} />
            <Route path='/library' element={ isAuthenticated ? <Library /> : <Landing />} />
            <Route path='/reviews' element={isAuthenticated ? <Reviews /> : <Landing />} />
            <Route path='/stats' element={isAuthenticated ? <Stats /> : <Landing />} />
          </Routes>
        </div>
      </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
