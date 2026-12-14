// VISTA 1: Login y Registro en una sola pantalla (se alterna con un botón).
// Valida los campos en el navegador y, si todo está bien, le pregunta al backend.
import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import Logo from "../components/Logo.jsx";

export default function Login() {
  const [modoRegistro, setModoRegistro] = useState(false); // false = login, true = registro
  const [form, setForm] = useState({ nombre: "", correo: "", clave: "", confirmar: "" });
  const [errores, setErrores] = useState({});              // errores de cada campo
  const [errorServidor, setErrorServidor] = useState("");  // error que devuelve el backend
  const [enviando, setEnviando] = useState(false);         // true mientras esperamos al servidor
  const { usuario, entrar, registrarse } = useApp();

  // Si ya hay sesión iniciada, no tiene sentido ver el login: vamos al inventario
  if (usuario) return <Navigate to="/inventario" replace />;

  // Actualiza el campo que el usuario está escribiendo
  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Revisa que todo esté bien escrito (antes de molestar al servidor)
  const validar = () => {
    const e = {};
    if (modoRegistro && !form.nombre.trim()) e.nombre = "Escribe tu nombre completo.";
    if (!/^\S+@\S+\.\S+$/.test(form.correo.trim())) e.correo = "Escribe un correo válido.";
    if (!form.clave) e.clave = "Escribe tu contraseña.";
    else if (modoRegistro && form.clave.length < 6) e.clave = "La contraseña debe tener al menos 6 caracteres.";
    if (modoRegistro && form.clave !== form.confirmar) e.confirmar = "Las contraseñas no coinciden.";
    return e;
  };

  const enviar = async (ev) => {
    ev.preventDefault();
    setErrorServidor("");

    const e = validar();
    setErrores(e);
    if (Object.keys(e).length) return; // si hay errores, se detiene aquí

    try {
      setEnviando(true);
      if (modoRegistro) await registrarse(form.nombre.trim(), form.correo.trim(), form.clave);
      else await entrar(form.correo.trim(), form.clave);
      // Si salió bien, la sesión queda guardada y esta página redirige sola al inventario
    } catch (error) {
      setErrorServidor(error.message); // por ejemplo: "Correo o contraseña incorrectos"
    } finally {
      setEnviando(false);
    }
  };

  // Cambia entre login y registro y limpia los mensajes
  const alternarModo = () => {
    setModoRegistro(!modoRegistro);
    setErrores({});
    setErrorServidor("");
  };

  // Campo reutilizable: etiqueta + input + mensaje de error
  const campo = (name, label, type = "text") => (
    <div className="mb-3">
      <label className="form-label fw-bold" htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} value={form[name]} onChange={cambiar} className={`form-control ${errores[name] ? "is-invalid" : ""}`} />
      {errores[name] && <div className="invalid-feedback">{errores[name]}</div>}
    </div>
  );

  return (
    <main className="login-pagina">
      <div className="login-caja row g-0">
        {/* Lado izquierdo decorativo */}
        <div className="col-md-5 login-lado p-4 d-flex flex-column justify-content-center text-center">
          <div className="bg-white rounded-4 p-3 mb-3 align-self-center"><Logo size={46} /></div>
          <h2>¡Hola, amigo de los gatos!</h2>
          <p>Entra para conocer a los gatitos que buscan familia.</p>
        </div>
        {/* Formulario */}
        <form className="col-md-7 p-4 p-md-5" onSubmit={enviar} noValidate>
          <h1 className="h2 mb-4">{modoRegistro ? "Crea tu cuenta" : "Inicia sesión"}</h1>

          {/* Error que viene del servidor */}
          {errorServidor && <div className="alert alert-danger" role="alert">{errorServidor}</div>}

          {modoRegistro && campo("nombre", "Nombre completo")}
          {campo("correo", "Correo electrónico", "email")}
          {campo("clave", "Contraseña", "password")}
          {modoRegistro && campo("confirmar", "Confirmar contraseña", "password")}

          <button className="btn btn-miel w-100 mb-3" type="submit" disabled={enviando}>
            {enviando ? "Enviando…" : modoRegistro ? "Registrarme" : "Entrar"}
          </button>
          <button type="button" className="btn btn-link text-soft w-100" onClick={alternarModo}>
            {modoRegistro ? "¿Ya tienes cuenta? Inicia sesión" : "¿Eres nuevo? Regístrate"}
          </button>
        </form>
      </div>
    </main>
  );
}