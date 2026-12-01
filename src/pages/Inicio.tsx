import { Link } from 'react-router-dom'

function Inicio() {
  return (
    <main>
      <section className="hero">
        <h1>Equípate como un campeón</h1>
        <p>Guantes, sacos, protecciones y todo el material de boxeo que necesitas.</p>
        <Link className="boton" to="/productos">Ver productos</Link>
      </section>
            <section className="contenedor">
        <h2>Categorías</h2>
        <div className="rejilla">
          <article className="tarjeta">
            <div className="imagen">🥊</div>
            <h3>Guantes</h3>
            <p>Entrenamiento y combate.</p>
          </article>
          <article className="tarjeta">
            <div className="imagen">🎯</div>
            <h3>Sacos</h3>
            <p>Pesados, de pie y de velocidad.</p>
          </article>
          <article className="tarjeta">
            <div className="imagen">🛡️</div>
            <h3>Protecciones</h3>
            <p>Cascos, bucales y espinilleras.</p>
          </article>
        </div>
      </section>
    </main>
  )
}

export default Inicio