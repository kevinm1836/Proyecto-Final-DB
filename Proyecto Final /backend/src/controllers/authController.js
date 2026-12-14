const bcrypt = require("bcrypt");
const { findUserByEmail, createUser } = require("../models/userModel");
const { crearSesion } = require("../middleware/authMiddleware");

// POST /api/auth/register
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body ?? {};

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Nombre, correo y contraseña son obligatorios" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "La contraseña debe tener al menos 6 caracteres" });
    }

    const correo = email.trim().toLowerCase();

    // Regla 1: el correo no debe existir
    if (await findUserByEmail(correo)) {
      return res.status(409).json({ message: "Ese correo ya está registrado" });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await createUser(name.trim(), correo, hash);
    const token = crearSesion(user); // queda con la sesión iniciada

    return res.status(201).json({ message: "Registro exitoso", user, token });
  } catch (error) {
    console.error("Register error:", error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body ?? {};

    if (!email || !password) {
      return res.status(400).json({ message: "Correo y contraseña son obligatorios" });
    }

    const user = await findUserByEmail(email.trim().toLowerCase());
    // Mismo mensaje si falla el correo o la contraseña, para no dar pistas
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Correo o contraseña incorrectos" });
    }

    // Nunca devolvemos el hash de la contraseña
    const publico = { id: user.id, name: user.name, email: user.email, role: user.role };
    const token = crearSesion(publico);

    return res.status(200).json({ message: "Login exitoso", user: publico, token });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};

module.exports = { register, login };