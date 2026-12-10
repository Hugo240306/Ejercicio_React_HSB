import { useSearchParams } from 'react-router-dom'
import TarjetaProducto from '../components/TarjetaProducto'
import { productos } from '../data/productos'
import type { Categoria } from '../types/Producto'

const categorias: { valor: Categoria | null; texto: string }[] = [
  { valor: null, texto: 'Todos' },
  { valor: 'guantes', texto: 'Guantes' },
  { valor: 'sacos', texto: 'Sacos' },
  { valor: 'protecciones', texto: 'Protecciones' },
  { valor: 'accesorios', texto: 'Accesorios' },
]

function Productos() {
  const [params, setParams] = useSearchParams()
  const categoriaActual = params.get('categoria')

  const visibles = categoriaActual
    ? productos.filter((p) => p.categoria === categoriaActual)
    : productos

  return (
    <main className="contenedor">
      <h1>Productos</h1>

      <div className="filtros">
        {categorias.map((c) => (
          <button
            key={c.texto}
            className={categoriaActual === c.valor ? 'filtro activo' : 'filtro'}
            onClick={() => (c.valor ? setParams({ categoria: c.valor }) : setParams({}))}
          >
            {c.texto}
          </button>
        ))}
      </div>

      <div className="rejilla">
        {visibles.map((p) => (
          <TarjetaProducto key={p.id} producto={p} />
        ))}
      </div>
    </main>
  )
}

export default Productos