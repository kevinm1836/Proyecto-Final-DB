const bcrypt = require("bcrypt");
const pool = require("./database");

// Crea al administrador la primera vez que arranca el backend
const createAdminUser = async () => {
  const email = "administrador@rescatameow.com";
  const password = "Admin123*";

  const existe = await pool.query("SELECT id FROM users WHERE email = $1", [email]);
  if (existe.rows.length > 0) {
    console.log("El administrador ya existe");
    return;
  }

  const hash = await bcrypt.hash(password, 10); // contraseña protegida
  await pool.query(
    "INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, 'ADMIN')",
    ["Administrador", email, hash]
  );
  console.log("Administrador creado");
};

module.exports = createAdminUser;