import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext.jsx";

// Los mensajes son fijos; el gatito de cada diapositiva sale de la base de datos
const mensajes = [
  { titulo: "Un hogar para cada gatito", texto: "Conoce a los peluditos que esperan una familia." },
  { titulo: "Adoptar es un acto de amor", texto: "Todos están vacunados, desparasitados y listos para ronronear." },
  { titulo: "Guarda tus favoritos", texto: "Toca el corazón y vuelve a verlos cuando quieras." },
];
const posiciones = [0, 4, 1]; // qué gatito de la lista acompaña a cada mensaje

export default function HeroSlider() {
  const { gatos } = useApp();
  const [actual, setActual] = useState(0); // número de la diapositiva visible

 
  const disponibles = gatos.filter((g) => g.estado === "Disponible");
  const slides = mensajes.map((m, i) => ({
    ...m,
    gato: disponibles.length ? disponibles[posiciones[i] % disponibles.length] : null,
  }));

  // Avanza automáticamente. Si tocas un puntito, el reloj se reinicia (por eso depende de "actual")
  useEffect(() => {
    const reloj = setInterval(() => setActual((a) => (a + 1) % mensajes.length), 6000);
    return () => clearInterval(reloj);
  }, [actual]);

  return (
    <section aria-label="Presentación">
      <div className="slider">
        {slides.map((s, i) => (
          // La diapositiva activa recibe la clase "activo" y se hace visible poco a poco
          <div key={s.titulo} className={`slide slide-${i} ${i === actual ? "activo" : ""}`} aria-hidden={i !== actual}>
            <div className="row align-items-center w-100 g-4">
              <div className={`${s.gato ? "col-md-7" : "col-12"} slide-texto`}>
                <h1 className="display-5">{s.titulo}</h1>
                <p className="fs-5">{s.texto}</p>
              </div>
              {s.gato && (
                <div className="col-md-5 text-center">
                  <img src={s.gato.foto} alt={`Gatito ${s.gato.nombre}`} />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Puntitos para cambiar de diapositiva */}
      <div className="d-flex justify-content-center gap-2 mt-3">
        {slides.map((_, i) => (
          <button key={i} className={`dot ${i === actual ? "on" : ""}`} onClick={() => setActual(i)} aria-label={`Ir a la diapositiva ${i + 1}`} />
        ))}
      </div>
    </section>
  );
}