const pool = require("../config/database");

// Buscar usuario por correo (incluye role y password para el login)
const findUserByEmail = async (email) => {
  const r = await pool.query(
    "SELECT id, name, email, password, role FROM users WHERE email = $1",
    [email]
  );
  return r.rows[0];
};

// Crear usuario (la contraseña ya llega con hash)
const createUser = async (name, email, hashedPassword) => {
  const r = await pool.query(
    "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email, role",
    [name, email, hashedPassword]
  );
  return r.rows[0];
};

module.exports = { findUserByEmail, createUser };