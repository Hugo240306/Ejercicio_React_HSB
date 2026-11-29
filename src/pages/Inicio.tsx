import { Link } from 'react-router-dom'

function Inicio() {
  return (
    <main>
      <section className="hero">
        <h1>Equípate como un campeón</h1>
        <p>Guantes, sacos, protecciones y todo el material de boxeo que necesitas.</p>
        <Link className="boton" to="/productos">Ver productos</Link>
      </section>
    </main>
  )
}

export default Inicio