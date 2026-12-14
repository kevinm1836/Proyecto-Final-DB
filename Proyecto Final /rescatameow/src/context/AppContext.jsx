// ESTADO GLOBAL: guarda la sesión (usuario + token), los gatitos y los favoritos.
// Los gatitos y los favoritos viven en PostgreSQL (a través del backend), no en el navegador.
// En el navegador solo se guardan el token y el usuario, para que la sesión sobreviva al recargar.
import { createContext, useContext, useState, useEffect, useRef } from "react";
import {
  iniciarSesion, registrar, obtenerGatos,
  obtenerFavoritos, guardarFavorito, quitarFavorito,
} from "../services/api.js";
import { traducirGato } from "../services/traductor.js";

const AppContext = createContext();
export const useApp = () => useContext(AppContext); // atajo para usar el estado en otros archivos

// Lee el usuario guardado en el navegador (o null si no hay)
const leerUsuario = () => {
  try { return JSON.parse(localStorage.getItem("usuario")); } catch { return null; }
};

// El backend manda {id, name, email, role}; el front usa {id, nombre, correo, rol}
const traducirUsuario = (u) => ({ id: u.id, nombre: u.name, correo: u.email, rol: u.role });

// Un favorito del backend -> {id, fecha}
const aFavorito = (g) => ({
  id: g.id,
  fecha: new Date(g.saved_at ?? g.created_at).toLocaleDateString("es-CR"),
});

export function AppProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  // Solo recordamos al usuario si también hay token (una sesión vieja sin token no sirve)
  const [usuario, setUsuario] = useState(() => (localStorage.getItem("token") ? leerUsuario() : null));
  const [favoritos, setFavoritos] = useState([]);                    // [{id, fecha}]
  const [cargandoFavoritos, setCargandoFavoritos] = useState(() => !!localStorage.getItem("token"));
  const [gatos, setGatos] = useState([]);                            // todos los gatitos (ya traducidos)
  const [cargandoGatos, setCargandoGatos] = useState(true);
  const [errorGatos, setErrorGatos] = useState("");
  const [aviso, setAviso] = useState("");                            // mensaje corto que aparece abajo
  const ocupado = useRef(false);                                     // evita doble clic mientras se guarda

  // ---------- SESIÓN ----------
  const guardarSesion = ({ user, token }) => {
    const u = traducirUsuario(user);
    setUsuario(u);
    setToken(token);
    localStorage.setItem("usuario", JSON.stringify(u));
    localStorage.setItem("token", token);
  };

  const entrar = async (correo, clave) => guardarSesion(await iniciarSesion(correo, clave));
  const registrarse = async (nombre, correo, clave) => guardarSesion(await registrar(nombre, correo, clave));

  const cerrarSesion = () => {
    setUsuario(null);
    setToken(null);
    setFavoritos([]); // en pantalla se limpian, pero siguen guardados en PostgreSQL
    localStorage.removeItem("usuario");
    localStorage.removeItem("token");
  };

  // Decide qué hacer según el error que devolvió el servidor
  const manejarError = (error) => {
    if (error.status === 401) {
      // El backend olvidó la sesión (por ejemplo, se reinició): hay que entrar de nuevo
      cerrarSesion();
      setAviso("Tu sesión expiró. Inicia sesión de nuevo.");
    } else {
      setAviso(error.message);
    }
  };

  // ---------- GATITOS ----------
  // Pide los gatitos al backend (es público, no necesita sesión) y los traduce al formato del front
  const cargarGatos = async () => {
    setCargandoGatos(true);
    setErrorGatos("");
    try {
      const lista = await obtenerGatos();
      setGatos(lista.map(traducirGato));
    } catch (error) {
      setErrorGatos(error.message);
    } finally {
      setCargandoGatos(false);
    }
  };

  // Se ejecuta una vez, cuando se abre la página
  useEffect(() => { cargarGatos(); }, []);

  // ---------- FAVORITOS ----------
  const recargarFavoritos = async () => {
    const lista = await obtenerFavoritos(token);
    setFavoritos(lista.map(aFavorito));
  };

  // Cada vez que cambia la sesión, cargamos los favoritos desde el servidor
  useEffect(() => {
    if (!token) { setFavoritos([]); setCargandoFavoritos(false); return; }
    let activo = true;
    setCargandoFavoritos(true);
    obtenerFavoritos(token)
      .then((lista) => { if (activo) setFavoritos(lista.map(aFavorito)); })
      .catch((error) => { if (activo) manejarError(error); })
      .finally(() => { if (activo) setCargandoFavoritos(false); });
    return () => { activo = false; };
  }, [token]);

  // El mensaje de aviso desaparece solo a los 5 segundos
  useEffect(() => {
    if (!aviso) return;
    const reloj = setTimeout(() => setAviso(""), 5000);
    return () => clearTimeout(reloj);
  }, [aviso]);

  // ¿Este gatito ya es favorito?
  const esFavorito = (id) => favoritos.some((f) => f.id === id);

  // Si ya es favorito lo quita; si no, lo guarda. Ambos pasan por el servidor.
  const alternarFavorito = async (id) => {
    if (!token || ocupado.current) return;
    ocupado.current = true;
    try {
      if (esFavorito(id)) {
        await quitarFavorito(token, id);
        setFavoritos((prev) => prev.filter((f) => f.id !== id));
      } else {
        const guardado = await guardarFavorito(token, id);
        setFavoritos((prev) => [...prev, aFavorito(guardado)]);
      }
    } catch (error) {
      if (error.status === 409) await recargarFavoritos().catch(manejarError); // ya existía: sincronizamos
      else manejarError(error);
    } finally {
      ocupado.current = false;
    }
  };

  return (
    <AppContext.Provider
      value={{
        usuario, token, entrar, registrarse, cerrarSesion,
        gatos, cargandoGatos, errorGatos, recargarGatos: cargarGatos,
        favoritos, cargandoFavoritos, esFavorito, alternarFavorito,
        aviso, cerrarAviso: () => setAviso(""),
      }}
    >
      {children}
    </AppContext.Provider>
  );
}