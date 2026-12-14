// APP: define qué página se muestra según la ruta, y pone la barra arriba y el footer abajo.
import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useApp } from "./context/AppContext.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Inicio from "./pages/Inicio.jsx";
import Login from "./pages/Login.jsx";
import Inventario from "./pages/Inventario.jsx";
import PerfilGato from "./pages/PerfilGato.jsx";
import MiPerfil from "./pages/MiPerfil.jsx";

// Protege páginas: si no hay sesión, te manda al login
function Privada({ children }) {
  const { usuario } = useApp();
  return usuario ? children : <Navigate to="/login" replace />;
}

// Al cambiar de página, sube al principio (importante en páginas largas)
function SubirAlInicio() {
  const { pathname } = useLocation();
  // Ojo: las llaves { } son importantes, así el efecto no devuelve nada (si devuelve algo, React se rompe)
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  const { aviso, cerrarAviso } = useApp();

  return (
    <div className="app-shell">
      <SubirAlInicio />
      <Navbar />
      <div className="contenido">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/login" element={<Login />} />
          <Route path="/inventario" element={<Privada><Inventario /></Privada>} />
          <Route path="/gato/:id" element={<Privada><PerfilGato /></Privada>} />
          <Route path="/mi-perfil" element={<Privada><MiPerfil /></Privada>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />

      {/* Aviso corto (errores del servidor, sesión vencida...) */}
      {aviso && (
        <div className="aviso" role="status">
          <span>{aviso}</span>
          <button onClick={cerrarAviso} aria-label="Cerrar aviso">✕</button>
        </div>
      )}
    </div>
  );
}