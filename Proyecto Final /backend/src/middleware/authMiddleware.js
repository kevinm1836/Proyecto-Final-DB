const crypto = require("crypto");

// Sesiones activas: token -> datos del usuario (viven en la memoria del servidor)
const sesiones = new Map();

const crearSesion = (usuario) => {
  const token = crypto.randomUUID();
  sesiones.set(token, usuario);
  return token;
};

// Guardia 1: ¿trae un token válido?
const authMiddleware = (req, res, next) => {
  const header = req.headers.authorization || ""; // llega como "Bearer abc123"
  const token = header.replace("Bearer ", "");
  const usuario = sesiones.get(token);

  if (!usuario) {
    return res.status(401).json({ message: "Debes iniciar sesión" });
  }

  req.user = usuario; // los controladores sabrán quién es
  next();
};

module.exports = { authMiddleware, crearSesion };