const Cat = require("../models/catModel");

// Convierte un id de la URL a número; si no es válido devuelve null
const idValido = (valor) => {
  const n = Number(valor);
  return Number.isInteger(n) && n > 0 ? n : null;
};

const fallo = (res, error) => {
  // 23514 = el dato no cumple un CHECK (sexo, edad o estado inválido)
  if (error.code === "23514") {
    return res.status(400).json({ message: "Valores no permitidos (revisa sexo, edad o estado)" });
  }
  console.error(error);
  return res.status(500).json({ message: "Error interno del servidor" });
};

// GET /api/cats
const getCats = async (req, res) => {
  try {
    res.json(await Cat.getAll());
  } catch (error) { fallo(res, error); }
};

// GET /api/cats/:id
const getCatById = async (req, res) => {
  try {
    const id = idValido(req.params.id);
    if (!id) return res.status(400).json({ message: "Id inválido" });

    const cat = await Cat.getById(id);
    if (!cat) return res.status(404).json({ message: "Gatito no encontrado" });
    res.json(cat);
  } catch (error) { fallo(res, error); }
};

// POST /api/cats (solo admin)
const createCat = async (req, res) => {
  try {
    const body = req.body ?? {};
    if (!body.name || body.age === undefined || !body.sex) {
      return res.status(400).json({ message: "Nombre, edad y sexo son obligatorios" });
    }
    res.status(201).json(await Cat.create(body));
  } catch (error) { fallo(res, error); }
};

// PUT /api/cats/:id (solo admin)
const updateCat = async (req, res) => {
  try {
    const id = idValido(req.params.id);
    if (!id) return res.status(400).json({ message: "Id inválido" });

    const cat = await Cat.update(id, req.body ?? {});
    if (!cat) return res.status(404).json({ message: "Gatito no encontrado" });
    res.json(cat);
  } catch (error) { fallo(res, error); }
};

// DELETE /api/cats/:id (solo admin)
const deleteCat = async (req, res) => {
  try {
    const id = idValido(req.params.id);
    if (!id) return res.status(400).json({ message: "Id inválido" });

    const cat = await Cat.remove(id);
    if (!cat) return res.status(404).json({ message: "Gatito no encontrado" });
    res.json({ message: "Gatito eliminado" });
  } catch (error) { fallo(res, error); }
};

module.exports = { getCats, getCatById, createCat, updateCat, deleteCat };