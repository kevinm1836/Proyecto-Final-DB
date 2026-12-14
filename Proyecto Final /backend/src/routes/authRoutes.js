const express = require("express");
const { register, login } = require("../controllers/authController"); // "controllers" en plural

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

module.exports = router;