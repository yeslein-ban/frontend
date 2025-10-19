import React from 'react';
import { BrowserRouter as router, Routes, Route, Router } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import NavBar from './context/ThemeContext';
import Home from './pages/Home';
import './styles/cyberpunk.css';

//Placeholder components para las otras paginas//
const  Library = () => <div style={{ padding: '2rem', textAlign: 'center' }}>Biblioteca - Próximamente</div>;
const  Reviews = () => <div style={{ padding: '2rem', textAlign: 'center' }}>Reseñas - Próximamente</div>;
const  Stats = () => <div style={{ padding: '2rem', textAlign: 'center' }}>Estadísticas - Próximamente</div>;

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="App">
          <NavBar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/library' element={<Library />} />
            <Route path='/reviews' element={<Reviews />} />
            <Route path='/stats' element={<Stats />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
