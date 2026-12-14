const express = require("express");
const { authMiddleware } = require("../middleware/authMiddleware");
const { getFavorites, addFavorite, removeFavorite } = require("../controllers/favoriteController");

const router = express.Router();

router.use(authMiddleware); // TODAS las rutas de favoritos exigen sesión

router.get("/", getFavorites);
router.post("/", addFavorite);
router.delete("/:catId", removeFavorite);

module.exports = router;