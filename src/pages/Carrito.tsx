import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCarrito } from '../context/useCarrito'
import FormularioPago from '../components/FormularioPago'

function Carrito() {
  const { items, total, eliminar, cambiarCantidad, vaciar } = useCarrito()
  const [pagando, setPagando] = useState(false)
  const [pedidoRealizado, setPedidoRealizado] = useState(false)

  const terminarPedido = () => {
    vaciar()
    setPagando(false)
    setPedidoRealizado(true)
  }

  if (pedidoRealizado) {
    return (
      <main className="contenedor">
        <h1>¡Pedido realizado!</h1>
        <p className="ok">Gracias por tu compra.</p>
        <Link className="boton" to="/productos">Seguir comprando</Link>
      </main>
    )
  }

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
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.producto.id}>
                <td>{item.producto.nombre}</td>
                <td>{item.producto.precio.toFixed(2)} €</td>
                <td>
                  <button
                    className="cantidad"
                    onClick={() => cambiarCantidad(item.producto.id, item.cantidad - 1)}
                  >
                    -
                  </button>
                  {item.cantidad}
                  <button
                    className="cantidad"
                    onClick={() => cambiarCantidad(item.producto.id, item.cantidad + 1)}
                  >
                    +
                  </button>
                </td>
                <td>{(item.producto.precio * item.cantidad).toFixed(2)} €</td>
                <td>
                  <button className="boton" onClick={() => eliminar(item.producto.id)}>
                    Quitar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={3}>Total</td>
              <td><strong>{total.toFixed(2)} €</strong></td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>

      {!pagando && (
        <button className="boton" onClick={() => setPagando(true)}>
          Finalizar compra
        </button>
      )}

      {pagando && <FormularioPago onPagar={terminarPedido} />}
    </main>
  )
}

export default Carrito