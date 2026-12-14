const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const catRoutes = require("./routes/catRoutes");
const favoriteRoutes = require("./routes/favoriteRoutes");

const app = express();

app.use(cors({ origin: "http://localhost:5173" })); 
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "RescataMeow API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/cats", catRoutes);
app.use("/api/favorites", favoriteRoutes);

module.exports = app;