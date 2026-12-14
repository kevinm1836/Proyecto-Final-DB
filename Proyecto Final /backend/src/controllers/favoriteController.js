const Favorite = require("../models/favoriteModel");

const idValido = (valor) => {
  const n = Number(valor);
  return Number.isInteger(n) && n > 0 ? n : null;
};

const fallo = (res, error) => {
  if (error.code === "23505") return res.status(409).json({ message: "Ya está en tus favoritos" }); // UNIQUE
  if (error.code === "23503") return res.status(404).json({ message: "Ese gatito no existe" });    // FOREIGN KEY
  console.error(error);
  return res.status(500).json({ message: "Error interno del servidor" });
};

// GET /api/favorites
const getFavorites = async (req, res) => {
  try {
    res.json(await Favorite.getByUser(req.user.id));
  } catch (error) { fallo(res, error); }
};

// POST /api/favorites   body: { "cat_id": 1 }
const addFavorite = async (req, res) => {
  try {
    const catId = idValido((req.body ?? {}).cat_id);
    if (!catId) return res.status(400).json({ message: "cat_id es obligatorio y debe ser un número" });

    res.status(201).json(await Favorite.add(req.user.id, catId));
  } catch (error) { fallo(res, error); }
};

// DELETE /api/favorites/:catId
const removeFavorite = async (req, res) => {
  try {
    const catId = idValido(req.params.catId);
    if (!catId) return res.status(400).json({ message: "Id inválido" });

    const borrado = await Favorite.remove(req.user.id, catId);
    if (!borrado) return res.status(404).json({ message: "Ese gatito no estaba en tus favoritos" });
    res.json({ message: "Favorito eliminado" });
  } catch (error) { fallo(res, error); }
};

module.exports = { getFavorites, addFavorite, removeFavorite };