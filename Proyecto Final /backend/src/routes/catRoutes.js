const express = require("express");
const { authMiddleware } = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const { getCats, getCatById, createCat, updateCat, deleteCat } = require("../controllers/catController");

const router = express.Router();

// Cualquiera puede ver los gatitos
router.get("/", getCats);
router.get("/:id", getCatById);

// Solo el administrador crea, edita o borra (pasa por 2 guardias)
router.post("/", authMiddleware, adminMiddleware, createCat);
router.put("/:id", authMiddleware, adminMiddleware, updateCat);
router.delete("/:id", authMiddleware, adminMiddleware, deleteCat);

module.exports = router;