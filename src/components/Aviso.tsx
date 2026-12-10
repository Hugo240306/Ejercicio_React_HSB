import { useCarrito } from '../context/useCarrito'

function Aviso() {
  const { aviso } = useCarrito()

  if (!aviso) return null

  return (
    <div className="aviso" role="status">
      {aviso}
    </div>
  )
}

export default Aviso