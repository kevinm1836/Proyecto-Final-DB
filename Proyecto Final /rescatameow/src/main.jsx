// PUNTO DE ENTRADA: aquí arranca React y se cargan los estilos.
import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom"; // HashRouter = rutas que funcionan sin servidor extra
import "bootstrap/dist/css/bootstrap.min.css";   // estilos de Bootstrap
import "./styles.css";                            // nuestros estilos cálidos
import App from "./App.jsx";
import { AppProvider } from "./context/AppContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <HashRouter>
    <AppProvider>
      <App />
    </AppProvider>
  </HashRouter>
);
