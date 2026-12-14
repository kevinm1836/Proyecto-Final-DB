// PREGUNTAS FRECUENTES: cada pregunta se abre y cierra con una animación suave al tocarla.
// Solo hay una abierta a la vez (si abres otra, la anterior se cierra sola).
import { useState } from "react";

const preguntas = [
  ["¿Cuánto cuesta adoptar?", "La adopción es gratuita. Pedimos una donación voluntaria que se usa para cuidar a los próximos gatitos."],
  ["¿Los gatitos están vacunados?", "Sí. Todos tienen sus vacunas al día, están desparasitados y los mayores de 6 meses vienen esterilizados."],
  ["¿Puedo adoptar si vivo en apartamento?", "¡Claro! Los gatos se adaptan muy bien. Solo necesitas ventanas con protección y mucho cariño."],
  ["¿Qué pasa si no se adapta?", "Te acompañamos las primeras semanas con consejos. Si no funciona, lo recibimos de vuelta: nunca queda en la calle."],
];

export default function Faq({ banda = false }) {
  const [abierta, setAbierta] = useState(null); // número de la pregunta abierta (null = ninguna)

  return (
    <section className={`seccion faq ${banda ? "banda" : ""}`}>
      <div className="container" style={{ maxWidth: 800 }}>
        <h2 className="text-center mb-4">Preguntas frecuentes</h2>
        {preguntas.map(([q, r], i) => {
          const abierto = abierta === i;
          return (
            <div key={q} className={`faq-item ${abierto ? "abierto" : ""}`}>
              {/* Botón de la pregunta: si ya está abierta la cierra, si no la abre */}
              <button className="faq-btn" aria-expanded={abierto} aria-controls={`faq-${i}`} onClick={() => setAbierta(abierto ? null : i)}>
                <span>{q}</span>
                <span className="faq-flecha" aria-hidden="true">▾</span>
              </button>
              {/* Panel de la respuesta: se despliega con una transición de altura */}
              <div id={`faq-${i}`} className="faq-panel" role="region">
                <div><p>{r}</p></div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
