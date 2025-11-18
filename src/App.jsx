import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import NavBar from './components/common/NavBar';
import Landing from './pages/Landing';
import Home from './pages/Home';
import Library from './pages/Library';
import Reviews from './pages/Reviews';
import Stats from './pages/Stats';
import './styles/cyberpunk.css';
import './App.css';
import './styles/fonts.css';

//Placeholder components para las otras paginas//
//const  Library = () => <div style={{ padding: '2rem', textAlign: 'center' }}> 🃏 Biblioteca - Próximamente</div>;
//const  Reviews = () => <div style={{ padding: '2rem', textAlign: 'center' }}> 🌟 Reseñas - Próximamente</div>;
//const  Stats = () => <div style={{ padding: '2rem', textAlign: 'center' }}> ♠️ Estadísticas - Próximamente</div>;

const AppContent = () => {
  const { isAuthenticated, user, loading } = useAuth();
  //Simulamos verificacion de aut//

  if (loading) {
    return (
      <div className="loading-container">
        <div className="cyber-loading">
          Cargando MagicStaxx...
        </div>
      </div>
    );
  }

  return (
      <Router basename={process.env.PUBLIC_URL || '/'}>
        <div className="App">
          {isAuthenticated && <NavBar />}
          <main className={`main-content ${isAuthenticated ? 'authenticated' : 'landing'}`}>
          <Routes>
            <Route path='/' element={isAuthenticated ? <Navigate to="/home" /> : <Landing />} />
            <Route path='/home' element={isAuthenticated ? <Home /> : <Navigate to="/" />} />
            <Route path='/library' element={ isAuthenticated ? <Library /> : <Navigate to="/" />} />
            <Route path='/reviews' element={isAuthenticated ? <Reviews /> : <Navigate to="/" />} />
            <Route path='/stats' element={isAuthenticated ? <Stats /> : <Navigate to="/" />} />
            <Route path='*' element={<Navigate to="/" />} />
          </Routes>
          </main>
        </div>
      </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
