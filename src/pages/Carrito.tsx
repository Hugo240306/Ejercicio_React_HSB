import { Link } from 'react-router-dom'
import { useCarrito } from '../context/useCarrito'

function Carrito() {
  const { items, total } = useCarrito()

  if (items.length === 0) {
    return (
      <main className="contenedor">
        <h1>Tu carrito</h1>
        <p>El carrito está vacío.</p>
        <Link className="boton" to="/productos">Ver productos</Link>
      </main>
    )
  }

  return (
    <main className="contenedor">
      <h1>Tu carrito</h1>
      <div className="tabla-scroll">
        <table>
          <thead>
            <tr>
              <th>Producto</th>
              <th>Precio</th>
              <th>Cantidad</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.producto.id}>
                <td>{item.producto.nombre}</td>
                <td>{item.producto.precio.toFixed(2)} €</td>
                <td>{item.cantidad}</td>
                <td>{(item.producto.precio * item.cantidad).toFixed(2)} €</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={3}>Total</td>
              <td><strong>{total.toFixed(2)} €</strong></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </main>
  )
}

export default Carrito