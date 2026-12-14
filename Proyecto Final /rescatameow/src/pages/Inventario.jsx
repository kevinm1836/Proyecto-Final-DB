import { useState } from "react";
import { useApp } from "../context/AppContext.jsx";
import HeroSlider from "../components/HeroSlider.jsx";
import GatoCard from "../components/GatoCard.jsx";
import GatoModal from "../components/GatoModal.jsx";
import PasosAdopcion from "../components/PasosAdopcion.jsx";
import Faq from "../components/Faq.jsx";

// Consejos para quien va a adoptar
const tips = [
  ["🍽️", "Alimentación", "Un buen alimento para su edad y agua fresca siempre. Te damos una guía en la adopción."],
  ["🩺", "Salud", "Visitas al veterinario una vez al año y vacunas al día lo mantienen fuerte y feliz."],
  ["🏠", "Hogar seguro", "Protege ventanas y balcones, y dale un rascador, un arenero limpio y una camita tibia."],
];

export default function Inventario() {
  const { gatos, cargandoGatos, errorGatos, recargarGatos } = useApp();
  const [busqueda, setBusqueda] = useState(""); // texto del buscador
  const [edad, setEdad] = useState("");         // filtro de edad
  const [sexo, setSexo] = useState("");         // filtro de sexo
  const [elegido, setElegido] = useState(null); // gatito que se ve en el modal

  // Solo gatitos disponibles que cumplan búsqueda + filtros
  const lista = gatos.filter((g) =>
    g.estado === "Disponible" &&
    g.nombre.toLowerCase().includes(busqueda.toLowerCase()) &&
    (!edad || g.edad === edad) && (!sexo || g.sexo === sexo)
  );

  return (
    <main>
      {/* Slider + buscador + tarjetas */}
      <section className="container py-4">
        <HeroSlider />
        <h2 className="mt-5 mb-3">Gatitos en adopción</h2>
        <div className="row g-2 mb-4">
          <div className="col-md-6"><input className="form-control" placeholder="Buscar por nombre…" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} aria-label="Buscar por nombre" /></div>
          <div className="col-6 col-md-3">
            <select className="form-select" value={edad} onChange={(e) => setEdad(e.target.value)} aria-label="Filtrar por edad">
              <option value="">Todas las edades</option><option>Cachorro</option><option>Joven</option><option>Adulto</option>
            </select>
          </div>
          <div className="col-6 col-md-3">
            <select className="form-select" value={sexo} onChange={(e) => setSexo(e.target.value)} aria-label="Filtrar por sexo">
              <option value="">Ambos sexos</option><option>Macho</option><option>Hembra</option>
            </select>
          </div>
        </div>

        {/* Estado de carga */}
        {cargandoGatos && (
          <div className="text-center py-5">
            <div className="spinner-border text-warning" role="status" />
            <p className="mt-3 text-soft">Cargando gatitos…</p>
          </div>
        )}

        {/* Error del servidor, con botón para reintentar */}
        {errorGatos && !cargandoGatos && (
          <div className="alert alert-danger d-flex justify-content-between align-items-center flex-wrap gap-2" role="alert">
            <span>{errorGatos}</span>
            <button className="btn btn-sm btn-outline-cacao" onClick={recargarGatos}>Reintentar</button>
          </div>
        )}

        {/* Tarjetas */}
        {!cargandoGatos && !errorGatos && (
          <>
            <p className="text-soft">{lista.length} {lista.length === 1 ? "gatito disponible" : "gatitos disponibles"}</p>
            <div className="row g-4">
              {lista.map((g) => (<div key={g.id} className="col-12 col-sm-6 col-lg-4"><GatoCard gato={g} onVerDetalles={setElegido} /></div>))}
              {lista.length === 0 && <p className="text-soft">No encontramos gatitos con esos filtros. Prueba con otros.</p>}
            </div>
          </>
        )}
      </section>

      {/* Consejos */}
      <section className="seccion banda">
        <div className="container">
          <h2 className="text-center mb-4">Antes de adoptar, ten en cuenta</h2>
          <div className="row g-4">
            {tips.map(([ic, t, d]) => (
              <div key={t} className="col-md-4"><div className="tarjeta"><div className="icono">{ic}</div><h3 className="h5 mt-2">{t}</h3><p className="text-soft mb-0">{d}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <PasosAdopcion />
      <Faq banda />

      {elegido && <GatoModal gato={elegido} onCerrar={() => setElegido(null)} />}
    </main>
  );
}