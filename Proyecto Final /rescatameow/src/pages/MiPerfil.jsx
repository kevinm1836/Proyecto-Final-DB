import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import Sugeridos from "../components/Sugeridos.jsx";
import PasosAdopcion from "../components/PasosAdopcion.jsx";

export default function MiPerfil() {
  const { usuario, favoritos, alternarFavorito, gatos, cargandoGatos, cargandoFavoritos } = useApp();

  // Une cada favorito (id + fecha) con los datos completos del gatito
  const guardados = favoritos.map((f) => ({ ...gatos.find((g) => g.id === f.id), fecha: f.fecha })).filter((g) => g.id);
  const cargando = cargandoGatos || cargandoFavoritos;

  return (
    <main>
      <section className="container py-4">
        {/* Datos del usuario */}
        <div className="p-4 rounded-4 mb-4 d-flex flex-wrap align-items-center gap-3" style={{ background: "var(--sol)" }}>
          <div className="rounded-circle d-flex align-items-center justify-content-center fs-1" style={{ width: 80, height: 80, background: "var(--miel)" }}>🐾</div>
          <div className="flex-grow-1">
            <h1 className="h3 mb-0">{usuario.nombre}</h1>
            <p className="mb-0">{usuario.correo}</p>
          </div>
          <div className="text-center"><div className="display-6 fw-bold">{favoritos.length}</div><small>gatitos favoritos</small></div>
        </div>

        <h2 className="mb-3">Mis gatitos favoritos</h2>

        {cargando && (
          <div className="text-center py-4">
            <div className="spinner-border text-warning" role="status" />
            <p className="mt-3 text-soft">Cargando tus favoritos…</p>
          </div>
        )}

        {!cargando && guardados.length === 0 && (
          <p className="text-soft">Aún no tienes favoritos. <Link to="/inventario">Explora a los gatitos</Link> y toca el corazón.</p>
        )}

        <div className="row g-4">
          {!cargando && guardados.map((g) => (
            <div key={g.id} className="col-12 col-sm-6 col-lg-4">
              <article className="card gato-card">
                <img src={g.foto} className="card-img-top" alt={`Foto de ${g.nombre}`} />
                <div className="card-body">
                  <h3 className="h4">{g.nombre}</h3>
                  <p className="text-soft mb-3">Guardado el {g.fecha}</p>
                  <div className="d-flex gap-2">
                    <Link to={`/gato/${g.id}`} className="btn btn-miel btn-sm">Ver perfil</Link>
                    <button className="btn btn-outline-cacao btn-sm" onClick={() => alternarFavorito(g.id)}>Quitar</button>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>

      <div className="banda"><Sugeridos excluir={favoritos.map((f) => f.id)} titulo="Quizá también te enamoren" /></div>
      <PasosAdopcion />

      <section className="seccion banda text-center">
        <div className="container">
          <h2>¿Listo para dar el siguiente paso?</h2>
          <p className="fs-5">Escríbenos a <a href="mailto:hola@rescatameow.org">hola@rescatameow.org</a> y coordinamos tu visita.</p>
        </div>
      </section>
    </main>
  );
}