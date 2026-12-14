// FOOTER: pie de página con contacto y redes sociales. Se ve en todas las páginas.
import Logo from "./Logo.jsx";

// Íconos sencillos dibujados con SVG (heredan el color del botón)
const p = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
const redes = [
  { nombre: "Facebook", url: "https://facebook.com/rescatameow", icono: <svg {...p}><path d="M15 3h-2.5A4.5 4.5 0 0 0 8 7.5V10H5.5v4H8v7h4v-7h2.8l.7-4H12V7.8c0-.5.4-.8.9-.8H15z" /></svg> },
  { nombre: "Instagram", url: "https://instagram.com/rescatameow", icono: <svg {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" /></svg> },
  { nombre: "TikTok", url: "https://tiktok.com/@rescatameow", icono: <svg {...p}><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" /><path d="M14 3c.5 2.6 2.3 4.1 5 4.3" /></svg> },
  { nombre: "YouTube", url: "https://youtube.com/@rescatameow", icono: <svg {...p}><rect x="2" y="5" width="20" height="14" rx="4" /><path d="M10 9.5v5l4.5-2.5z" fill="currentColor" /></svg> },
  { nombre: "X", url: "https://x.com/rescatameow", icono: <svg {...p}><path d="M4 4l16 16M20 4L4 20" /></svg> },
];

export default function Footer() {
  return (
    <footer className="pie">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <Logo size={38} />
            <p className="mt-2 mb-0">Rescatamos, cuidamos y encontramos familia para gatitos en Costa Rica.</p>
          </div>
          <div className="col-md-4">
            <h3>Contáctanos</h3>
            <p className="mb-1">✉ <a href="mailto:hola@rescatameow.org">hola@rescatameow.org</a></p>
            <p className="mb-1">📍 San José, Costa Rica</p>
            <p className="mb-0">🕒 Visitas: sábados y domingos, 10 a.m. a 4 p.m.</p>
          </div>
          <div className="col-md-4">
            <h3>Síguenos</h3>
            <div className="redes">
              {redes.map((r) => (
                <a key={r.nombre} href={r.url} target="_blank" rel="noreferrer" aria-label={r.nombre} title={r.nombre}>{r.icono}</a>
              ))}
            </div>
          </div>
        </div>
        <div className="pie-linea text-center">🐾 © {new Date().getFullYear()} RescataMeow · Cada gatito merece un hogar</div>
      </div>
    </footer>
  );
}
