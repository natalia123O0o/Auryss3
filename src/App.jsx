import { Routes, Route, Link } from 'react-router-dom';
import Index from './pages/Index';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Admin from './pages/Admin';
import RecuperarContrasena from './pages/RecuperarContrasena.jsx';
import AfrontamientoEmociones from './pages/AfrontamientoEmociones';
import './App.css';

export default function App() {
  return (
    <div>
      <nav>
        <Link to="/">Inicio</Link> | 
        <Link to="/login">Login</Link> | 
        <Link to="/register">Registro</Link> | 
        <Link to="/admin">Admin</Link> | 
        <Link to="/recuperar">Recuperar Contraseña</Link> | 
        <Link to="/afrontamiento">Afrontamiento Emociones</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/recuperar" element={<RecuperarContrasena />} />
        <Route path="/afrontamiento" element={<AfrontamientoEmociones />} />
      </Routes>
    </div>
  );
}