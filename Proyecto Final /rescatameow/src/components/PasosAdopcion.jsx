// PASOS PARA ADOPTAR: 4 tarjetas con el proceso (sí es una secuencia, por eso van numeradas).
const pasos = [
  { t: "Conoce a los gatitos", d: "Explora el inventario, guarda tus favoritos y elige con quién quieres convivir." },
  { t: "Cuéntanos de ti", d: "Una breve conversación para conocer tu hogar y asegurarnos de que será un buen match." },
  { t: "Visítalo", d: "Ven a la casa de acogida, juega con tu gatito y resuelve todas tus dudas." },
  { t: "Llévalo a casa", d: "Firmas el compromiso de adopción y te damos su carné de vacunas y un kit de bienvenida." },
];

export default function PasosAdopcion({ banda = false }) {
  return (
    <section className={`seccion ${banda ? "banda" : ""}`}>
      <div className="container">
        <h2 className="text-center mb-4">¿Cómo adoptar?</h2>
        <div className="row g-4">
          {pasos.map((p, i) => (
            <div key={p.t} className="col-12 col-sm-6 col-lg-3">
              <div className="tarjeta"><div className="paso-num">{i + 1}</div><h3 className="h5">{p.t}</h3><p className="text-soft mb-0">{p.d}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
