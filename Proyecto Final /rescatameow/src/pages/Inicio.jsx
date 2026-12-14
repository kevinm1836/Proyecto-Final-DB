// INICIO: página central con información de la fundación (textos inventados, cámbialos por los reales).
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import Reveal from "../components/Reveal.jsx";
import PasosAdopcion from "../components/PasosAdopcion.jsx";

// Tarjetas "Quiénes somos": se muestran alternando lado (izquierda / derecha)
const nosotros = [
  { t: "Nuestra historia", img: "/gatos/1.svg", d: "RescataMeow nació en 2018, cuando tres amigas rescataron a una camada de gatitos abandonada bajo la lluvia. Lo que empezó en un garaje hoy es una fundación con casa de acogida propia y más de 40 voluntarios." },
  { t: "Qué hacemos", img: "/gatos/3.svg", d: "Rescatamos gatitos de la calle, los llevamos al veterinario, los vacunamos y esterilizamos, y les damos cariño hasta que encuentran una familia que los espere." },
  { t: "Cómo los cuidamos", img: "/gatos/5.svg", d: "Cada gatito pasa por revisión médica, desparasitación y un período de socialización. Viven en espacios limpios, con juegos, comida de calidad y mucha compañía." },
  { t: "Quiénes somos", img: "/gatos/2.svg", d: "Somos veterinarias, estudiantes, mamás, papás y amantes de los gatos. Trabajamos con donaciones y voluntariado, y todo lo que recibimos se invierte en los gatitos." },
];
const cifras = [["320+", "gatitos adoptados"], ["40", "voluntarios activos"], ["6", "años rescatando"], ["100%", "vacunados y desparasitados"]];
const testimonios = [
  ["Mochi llegó a casa y en una hora ya dormía en mi regazo. Fue el mejor 'sí' del año.", "Andrea, adoptó a Mochi"],
  ["El proceso fue claro y cercano. Nos acompañaron incluso después de la adopción.", "Diego, adoptó a Tigre"],
  ["Mis hijos ya no quieren jugar sin Canela. Nos cambió la casa por completo.", "Familia Solano, adoptó a Canela"],
];

export default function Inicio() {
    const { gatos, cargandoGatos } = useApp();
  // Mostramos hasta 3 gatitos disponibles
  const destacados = gatos.filter((g) => g.estado === "Disponible").slice(0, 3);
  const irAQuienes = () => document.getElementById("quienes").scrollIntoView({ behavior: "smooth" });

  return (
    <main>
      {/* 1. PORTADA */}
      <section className="container seccion">
        <div className="row align-items-center g-4">
          <div className="col-lg-6">
            <h1>Un hogar calientito para cada gatito</h1>
            <p className="fs-5 text-soft">En RescataMeow rescatamos, cuidamos y buscamos familia para gatitos. Conoce a los que hoy esperan por ti.</p>
            <div className="d-flex gap-2 flex-wrap">
              <Link to="/inventario" className="btn btn-miel btn-lg">Ver gatitos en adopción</Link>
              <button className="btn btn-outline-cacao btn-lg" onClick={irAQuienes}>Conócenos</button>
            </div>
          </div>
          <div className="col-lg-6 collage">
            <img src="/gatos/1.svg" alt="Gatita Mochi" /><img src="/gatos/5.svg" alt="Gatito Simba" /><img src="/gatos/2.svg" alt="Gatita Canela" />
          </div>
        </div>
      </section>

      {/* 2. QUIÉNES SOMOS: tarjetas que alternan de lado */}
      <section id="quienes" className="seccion banda">
        <div className="container">
          <h2 className="text-center mb-5">Quiénes somos</h2>
          {nosotros.map((c, i) => (
            <Reveal key={c.t} from={i % 2 === 0 ? "left" : "right"}>
              {/* Las tarjetas impares se invierten: imagen a la derecha */}
              <article className={`zig row g-0 ${i % 2 ? "flex-md-row-reverse zig-alt" : ""}`}>
                <div className="col-md-5 zig-img"><img src={c.img} alt="" /></div>
                <div className="col-md-7 p-4 p-lg-5 d-flex flex-column justify-content-center">
                  <h3>{c.t}</h3><p className="mb-0 fs-5 text-soft">{c.d}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. NUESTRO TRABAJO EN NÚMEROS */}
      <section className="container seccion">
        <h2 className="text-center mb-4">Nuestro trabajo en números</h2>
        <div className="row g-4 text-center">
          {cifras.map(([n, t]) => (
            <div key={t} className="col-6 col-lg-3"><div className="tarjeta"><div className="cifra">{n}</div><p className="mb-0 mt-1">{t}</p></div></div>
          ))}
        </div>
      </section>

      {/* 4. CÓMO ADOPTAR */}
      <PasosAdopcion banda />

      {/* 5. GATITOS DESTACADOS */}
      <section className="container seccion">
        <h2 className="mb-4">Gatitos que buscan hogar</h2>
          {cargandoGatos && <p className="text-soft">Cargando gatitos…</p>}
        <div className="row g-4">
          {destacados.map((g) => (
            <div key={g.id} className="col-12 col-md-4">
              <article className="card gato-card">
                <img src={g.foto} className="card-img-top" alt={`Foto de ${g.nombre}`} />
                <div className="card-body">
                  <h3 className="h4">{g.nombre}</h3>
                  <p className="text-soft">{g.personalidad}</p>
                  <Link to="/inventario" className="btn btn-miel">Conocer</Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* 6. TESTIMONIOS */}
      <section className="seccion banda">
        <div className="container">
          <h2 className="text-center mb-4">Historias de adopción</h2>
          <div className="row g-4">
            {testimonios.map(([frase, quien]) => (
              <div key={quien} className="col-md-4"><div className="tarjeta"><p className="fs-5">“{frase}”</p><strong>{quien}</strong></div></div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LLAMADO FINAL */}
      <section className="container seccion text-center">
        <h2>Tu nuevo mejor amigo te está esperando</h2>
        <p className="fs-5 text-soft">Crea tu cuenta, guarda tus favoritos y da el primer paso.</p>
        <Link to="/login" className="btn btn-miel btn-lg">Crear mi cuenta</Link>
      </section>
    </main>
  );
}
