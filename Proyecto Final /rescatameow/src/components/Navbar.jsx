// BARRA SUPERIOR: logo y enlaces. Cambia según haya o no sesión iniciada.
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import Logo from "./Logo.jsx";

export default function Navbar() {
  const { usuario, favoritos, cerrarSesion } = useApp();
  const irA = useNavigate();
  const salir = () => { cerrarSesion(); irA("/"); };

  return (
    <nav className="navbar navbar-meow sticky-top py-2">
      <div className="container justify-content-center justify-content-md-between gap-2">
        <Link to="/" className="navbar-brand m-0"><Logo /></Link>
        <div className="d-flex align-items-center justify-content-center gap-2 gap-md-3 flex-wrap">
          <NavLink to="/" end className="nav-link">Inicio</NavLink>
          {usuario ? (
            <>
              <NavLink to="/inventario" className="nav-link">Gatitos</NavLink>
              <NavLink to="/mi-perfil" className="nav-link">❤ Favoritos ({favoritos.length})</NavLink>
              <span className="d-none d-lg-inline">Hola, {usuario.nombre.split(" ")[0]}</span>
              <button className="btn btn-sm btn-miel" onClick={salir}>Cerrar sesión</button>
            </>
          ) : (
            <Link to="/login" className="btn btn-sm btn-miel">Iniciar sesión</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
