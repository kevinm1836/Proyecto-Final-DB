// VENTANA MODAL: ventana emergente con la ficha rápida del gatito (aparece sobre el inventario).
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export default function GatoModal({ gato, onCerrar }) {
  const { esFavorito, alternarFavorito } = useApp();

  // Permite cerrar la ventana con la tecla Escape
  useEffect(() => {
    const tecla = (e) => e.key === "Escape" && onCerrar();
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [onCerrar]);

  if (!gato) return null; // si no hay gatito elegido, no se muestra nada
  const fav = esFavorito(gato.id);

  return (
    // Clic en el fondo oscuro = cerrar
    <div className="modal-fondo" onClick={onCerrar} role="dialog" aria-modal="true" aria-label={`Detalles de ${gato.nombre}`}>
      {/* stopPropagation evita que un clic dentro de la caja cierre la ventana */}
      <div className="modal-caja" onClick={(e) => e.stopPropagation()}>
        <button className="cerrar" onClick={onCerrar} aria-label="Cerrar">✕</button>
        <div className="row g-0">
          <div className="col-md-5"><img src={gato.foto} alt={`Foto de ${gato.nombre}`} /></div>
          <div className="col-md-7 p-4">
            <h2>{gato.nombre}</h2>
            <p className="mb-1"><strong>Edad:</strong> {gato.edad} · {gato.edadTexto}</p>
            <p className="mb-1"><strong>Sexo:</strong> {gato.sexo}</p>
            <p className="mb-1"><strong>Raza:</strong> {gato.raza}</p>
            <p className="mb-1"><strong>Personalidad:</strong> {gato.personalidad}</p>
            <p className="text-soft mt-2">{gato.descripcion}</p>
            <div className="d-flex gap-2 flex-wrap">
              <button className="btn btn-outline-cacao" onClick={() => alternarFavorito(gato.id)}>
                {fav ? "❤ Quitar de favoritos" : "♡ Guardar en favoritos"}
              </button>
              <Link to={`/gato/${gato.id}`} className="btn btn-miel" onClick={onCerrar}>Ver perfil completo</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
