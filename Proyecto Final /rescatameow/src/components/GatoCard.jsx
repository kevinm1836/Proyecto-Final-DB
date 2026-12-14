// TARJETA (card): muestra foto, datos básicos, botón "Ver detalles" y corazón de favoritos.
import { useApp } from "../context/AppContext.jsx";

export default function GatoCard({ gato, onVerDetalles }) {
  const { esFavorito, alternarFavorito } = useApp();
  const fav = esFavorito(gato.id);

  return (
    <article className="card gato-card">
      <div className="position-relative">
        <img src={gato.foto} className="card-img-top" alt={`Foto de ${gato.nombre}`} />
        {/* Botón corazón: ❤ si es favorito, ♡ si no */}
        <button className="heart" onClick={() => alternarFavorito(gato.id)} aria-label={fav ? "Quitar de favoritos" : "Agregar a favoritos"}>
          {fav ? "❤" : "♡"}
        </button>
      </div>
      <div className="card-body d-flex flex-column">
        <h3 className="h4 mb-1">{gato.nombre}</h3>
        <div className="d-flex gap-2 flex-wrap mb-2">
          <span className="etiqueta">{gato.edad}</span>
          <span className="etiqueta">{gato.sexo}</span>
          <span className="etiqueta">{gato.raza}</span>
        </div>
        <p className="text-soft flex-grow-1">{gato.descripcion}</p>
        <button className="btn btn-miel" onClick={() => onVerDetalles(gato)}>Ver detalles</button>
      </div>
    </article>
  );
}
