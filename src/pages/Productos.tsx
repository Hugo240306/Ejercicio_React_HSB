import TarjetaProducto from '../components/TarjetaProducto'
import { productos } from '../data/productos'

function Productos() {
  return (
    <main className="contenedor">
      <h1>Productos</h1>
      <div className="rejilla">
        {productos.map((p) => (
          <TarjetaProducto key={p.id} producto={p} />
        ))}
      </div>
    </main>
  )
}

export default Productos