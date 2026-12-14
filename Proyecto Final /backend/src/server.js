require("dotenv").config();

const app = require("./app");
const createAdminUser = require("./config/seed");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    // Crear administrador
    await createAdminUser();

    // Iniciar servidor
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Backend running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Error starting server:", error);
    process.exit(1);
  }
};

startServer();
