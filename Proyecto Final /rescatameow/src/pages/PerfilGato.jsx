import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { obtenerGato } from "../services/api.js";
import { traducirGato } from "../services/traductor.js";
import { useApp } from "../context/AppContext.jsx";
import Sugeridos from "../components/Sugeridos.jsx";
import PasosAdopcion from "../components/PasosAdopcion.jsx";

// Lo que incluye cada adopción
const incluye = [
  ["💉", "Vacunas al día", "Con su carné de vacunación."],
  ["✂️", "Esterilización", "Para mayores de 6 meses."],
  ["🎁", "Kit de bienvenida", "Comida para la primera semana y una mantita con su olor."],
  ["📞", "Acompañamiento", "Te asesoramos las primeras semanas."],
];

export default function PerfilGato() {
  const { id } = useParams();
  const { esFavorito, alternarFavorito } = useApp();
  const [gato, setGato] = useState(null);
  const [estado, setEstado] = useState("cargando"); // cargando | listo | noExiste | error
  const [mensaje, setMensaje] = useState("");

  // Cada vez que cambia el id de la dirección, pedimos ese gatito al servidor
  useEffect(() => {
    let activo = true;
    setEstado("cargando");
    obtenerGato(id)
      .then((g) => { if (activo) { setGato(traducirGato(g)); setEstado("listo"); } })
      .catch((error) => {
        if (!activo) return;
        setMensaje(error.message);
        setEstado(error.status === 404 || error.status === 400 ? "noExiste" : "error");
      });
    return () => { activo = false; };
  }, [id]);

  if (estado === "cargando") {
    return (
      <main className="container py-5 text-center">
        <div className="spinner-border text-warning" role="status" />
        <p className="mt-3 text-soft">Cargando gatito…</p>
      </main>
    );
  }

  if (estado !== "listo") {
    return (
      <main className="container py-5">
        <p className="fs-5">{estado === "noExiste" ? "No encontramos a este gatito." : mensaje}</p>
        <Link to="/inventario" className="btn btn-outline-cacao">← Volver al inventario</Link>
      </main>
    );
  }

  const fav = esFavorito(gato.id);

  return (
    <main>
      {/* Ficha principal */}
      <section className="container py-4">
        <Link to="/inventario" className="btn btn-outline-cacao mb-4">← Volver al inventario</Link>
        <div className="row g-4">
          <div className="col-md-6">
            <img src={gato.foto} alt={`Foto de ${gato.nombre}`} className="img-fluid rounded-4 w-100" style={{ maxHeight: 440, objectFit: "cover", background: "var(--durazno)" }} />
          </div>
          <div className="col-md-6">
            <h1>{gato.nombre}</h1>
            <span className="etiqueta">{gato.estado}</span>
            <ul className="list-unstyled mt-3 fs-5">
              <li><strong>Edad:</strong> {gato.edad} · {gato.edadTexto}</li>
              <li><strong>Sexo:</strong> {gato.sexo}</li>
              <li><strong>Raza:</strong> {gato.raza}</li>
              <li><strong>Color:</strong> {gato.color}</li>
              <li><strong>Personalidad:</strong> {gato.personalidad}</li>
            </ul>
            <p className="text-soft">{gato.descripcion}</p>
            <button className="btn btn-miel" onClick={() => alternarFavorito(gato.id)}>{fav ? "❤ Quitar de favoritos" : "♡ Agregar a favoritos"}</button>
          </div>
        </div>
      </section>

      {/* Qué incluye la adopción */}
      <section className="seccion banda">
        <div className="container">
          <h2 className="text-center mb-4">Si adoptas a {gato.nombre}, incluye</h2>
          <div className="row g-4">
            {incluye.map(([ic, t, d]) => (
              <div key={t} className="col-6 col-lg-3"><div className="tarjeta text-center"><div className="icono">{ic}</div><h3 className="h5 mt-2">{t}</h3><p className="text-soft mb-0">{d}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <Sugeridos excluir={[gato.id]} />
      <PasosAdopcion banda />
    </main>
  );
}