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
          <Link className="tarjeta enlace-tarjeta" to="/productos?categoria=guantes">
            <img className="foto" src="/img/guantes.png" alt="Guantes" />
            <h3>Guantes</h3>
            <p>Entrenamiento y combate.</p>
          </Link>
          <Link className="tarjeta enlace-tarjeta" to="/productos?categoria=sacos">
            <img className="foto" src="/img/saco.png" alt="Sacos" />
            <h3>Sacos</h3>
            <p>Pesados, de pie y de velocidad.</p>
          </Link>
          <Link className="tarjeta enlace-tarjeta" to="/productos?categoria=protecciones">
            <img className="foto" src="/img/casco.png" alt="Protecciones" />
            <h3>Protecciones</h3>
            <p>Cascos, bucales y espinilleras.</p>
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Inicio