const pool = require("../config/database");

// Favoritos de un usuario, con los datos del gatito y la fecha en que se guardó
const getByUser = async (userId) =>
  (await pool.query(
    `SELECT c.*, f.created_at AS saved_at
     FROM favorites f JOIN cats c ON c.id = f.cat_id
     WHERE f.user_id = $1 ORDER BY f.created_at DESC`,
    [userId]
  )).rows;

const add = async (userId, catId) =>
  (await pool.query(
    "INSERT INTO favorites (user_id, cat_id) VALUES ($1, $2) RETURNING *",
    [userId, catId]
  )).rows[0];

const remove = async (userId, catId) =>
  (await pool.query(
    "DELETE FROM favorites WHERE user_id = $1 AND cat_id = $2 RETURNING id",
    [userId, catId]
  )).rows[0];

module.exports = { getByUser, add, remove };