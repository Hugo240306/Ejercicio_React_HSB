import { Link, NavLink } from 'react-router-dom'

function Header() {
  return (
    <header className="cabecera">
      <Link className="logo" to="/">
        TRABAJO <span>HUGO</span>
      </Link>
      <nav>
        <NavLink to="/" end>Inicio</NavLink>
        <NavLink to="/productos">Productos</NavLink>
        <NavLink to="/carrito">Carrito</NavLink>
        <NavLink to="/contacto">Contacto</NavLink>
      </nav>
    </header>
  )
}

export default Header