// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Profile from './pages/Profile';

function App() {
  return (
    <Router>
      <Routes>
        {/* Ruta para el Home (Pantalla de bienvenida) */}
        <Route path="/" element={<Home />} />

        {/* Ruta para el Perfil de usuario */}
        <Route path="/perfil" element={<Profile />} />
      </Routes>
    </Router>
  );
}

export default App;