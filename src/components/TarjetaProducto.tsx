import type { Producto } from '../types/Producto'

interface Props {
  producto: Producto
}

function TarjetaProducto({ producto }: Props) {
  return (
    <article className="tarjeta">
      <div className="imagen">{producto.emoji}</div>
      <h3>{producto.nombre}</h3>
      <p className="precio">{producto.precio.toFixed(2)} €</p>
    </article>
  )
}

export default TarjetaProducto