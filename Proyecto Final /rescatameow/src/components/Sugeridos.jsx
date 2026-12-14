import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";
import GatoCard from "./GatoCard.jsx";
import GatoModal from "./GatoModal.jsx";

export default function Sugeridos({ excluir = [], titulo = "Otros gatitos que te pueden gustar" }) {
  const { gatos } = useApp();
  const [elegido, setElegido] = useState(null);

  // Solo gatitos disponibles, sin los que se piden excluir
  const lista = gatos.filter((g) => g.estado === "Disponible" && !excluir.includes(g.id)).slice(0, 3);
  if (lista.length === 0) return null;

  return (
    <section className="container seccion">
      <h2 className="mb-4">{titulo}</h2>
      <div className="row g-4">
        {lista.map((g) => (
          <div key={g.id} className="col-12 col-sm-6 col-lg-4"><GatoCard gato={g} onVerDetalles={setElegido} /></div>
        ))}
      </div>
      {elegido && <GatoModal gato={elegido} onCerrar={() => setElegido(null)} />}
    </section>
  );
}