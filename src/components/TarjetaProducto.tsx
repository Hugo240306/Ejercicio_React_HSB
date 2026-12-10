import type { Producto } from '../types/Producto'
import { useCarrito } from '../context/useCarrito'

interface Props {
  producto: Producto
}

function TarjetaProducto({ producto }: Props) {
  const { agregar } = useCarrito()

  return (
    <article className="tarjeta">
      <img className="foto" src={producto.imagen} alt={producto.nombre} />
      <h3>{producto.nombre}</h3>
      <p className="precio">{producto.precio.toFixed(2)} €</p>
      <button className="boton" onClick={() => agregar(producto)}>
        Añadir al carrito
      </button>
    </article>
  )
}

export default TarjetaProducto