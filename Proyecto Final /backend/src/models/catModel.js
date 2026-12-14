const pool = require("../config/database");

const getAll = async () => (await pool.query("SELECT * FROM cats ORDER BY id")).rows;

const getById = async (id) =>
  (await pool.query("SELECT * FROM cats WHERE id = $1", [id])).rows[0];

const create = async (c) => {
  const r = await pool.query(
    `INSERT INTO cats (name, age, sex, breed, color, description, personality, image_url, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, COALESCE($9, 'AVAILABLE')) RETURNING *`,
    [c.name, c.age, c.sex, c.breed, c.color, c.description, c.personality, c.image_url, c.status]
  );
  return r.rows[0];
};

// COALESCE: si un campo no se envía, se queda con el valor que ya tenía
const update = async (id, c) => {
  const r = await pool.query(
    `UPDATE cats SET
       name = COALESCE($1, name), age = COALESCE($2, age), sex = COALESCE($3, sex),
       breed = COALESCE($4, breed), color = COALESCE($5, color),
       description = COALESCE($6, description), personality = COALESCE($7, personality),
       image_url = COALESCE($8, image_url), status = COALESCE($9, status)
     WHERE id = $10 RETURNING *`,
    [c.name, c.age, c.sex, c.breed, c.color, c.description, c.personality, c.image_url, c.status, id]
  );
  return r.rows[0];
};

const remove = async (id) =>
  (await pool.query("DELETE FROM cats WHERE id = $1 RETURNING id", [id])).rows[0];

module.exports = { getAll, getById, create, update, remove };