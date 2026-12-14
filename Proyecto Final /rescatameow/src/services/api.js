const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
async function peticion(ruta, { method = "GET", body, token } = {}) {
  let respuesta;

  try {
    respuesta = await fetch(`${API_URL}${ruta}`, {
      method,
      headers: {
        // Si enviamos datos, avisamos que van en formato JSON
        ...(body ? { "Content-Type": "application/json" } : {}),
        // Si hay sesión, mandamos el token (así el backend sabe quién eres)
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    // Si ni siquiera llegó al servidor (Docker apagado, por ejemplo)
    throw new Error("No se pudo conectar con el servidor. Revisa que Docker esté encendido.");
  }

  // El backend siempre responde en JSON, también cuando hay error
  const datos = await respuesta.json().catch(() => ({}));

  if (!respuesta.ok) {
    // Usamos el mensaje que mandó el backend (por ejemplo "Ese correo ya está registrado")
    const error = new Error(datos.message || "Ocurrió un error inesperado");
    error.status = respuesta.status; // 401, 409, etc.
    throw error;
  }

  return datos;
}

// ---------- SESIÓN ----------
export const registrar = (name, email, password) =>
  peticion("/api/auth/register", { method: "POST", body: { name, email, password } });

export const iniciarSesion = (email, password) =>
  peticion("/api/auth/login", { method: "POST", body: { email, password } });

// ---------- GATITOS (públicos, no necesitan token) ----------
export const obtenerGatos = () => peticion("/api/cats");
export const obtenerGato = (id) => peticion(`/api/cats/${id}`);

// ---------- FAVORITOS (necesitan token) ----------
export const obtenerFavoritos = (token) => peticion("/api/favorites", { token });

export const guardarFavorito = (token, catId) =>
  peticion("/api/favorites", { method: "POST", body: { cat_id: catId }, token });

export const quitarFavorito = (token, catId) =>
  peticion(`/api/favorites/${catId}`, { method: "DELETE", token });