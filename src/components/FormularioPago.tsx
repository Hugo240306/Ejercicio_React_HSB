import { useState } from 'react'
import type { FormEvent } from 'react'
import { useCarrito } from '../context/useCarrito'

interface Props {
  onPagar: () => void
}

function FormularioPago({ onPagar }: Props) {
  const { total } = useCarrito()
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [direccion, setDireccion] = useState('')
  const [ciudad, setCiudad] = useState('')
  const [codigoPostal, setCodigoPostal] = useState('')
  const [metodo, setMetodo] = useState('tarjeta')
  const [error, setError] = useState('')

  const pagar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (
      !nombre.trim() ||
      !email.trim() ||
      !direccion.trim() ||
      !ciudad.trim() ||
      !codigoPostal.trim()
    ) {
      setError('Rellena todos los campos.')
      return
    }
    if (!email.includes('@')) {
      setError('El email no es válido.')
      return
    }
    if (!/^\d{5}$/.test(codigoPostal)) {
      setError('El código postal debe tener 5 números.')
      return
    }

    setError('')
    onPagar()
  }

  return (
    <form className="formulario" onSubmit={pagar} noValidate>
      <h2>Datos de pago</h2>

      <label htmlFor="pago-nombre">Nombre completo</label>
      <input
        type="text"
        id="pago-nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <label htmlFor="pago-email">Email</label>
      <input
        type="email"
        id="pago-email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <label htmlFor="pago-direccion">Dirección</label>
      <input
        type="text"
        id="pago-direccion"
        value={direccion}
        onChange={(e) => setDireccion(e.target.value)}
      />

      <label htmlFor="pago-ciudad">Ciudad</label>
      <input
        type="text"
        id="pago-ciudad"
        value={ciudad}
        onChange={(e) => setCiudad(e.target.value)}
      />

      <label htmlFor="pago-cp">Código postal</label>
      <input
        type="text"
        id="pago-cp"
        value={codigoPostal}
        onChange={(e) => setCodigoPostal(e.target.value)}
      />

      <label htmlFor="pago-metodo">Método de pago</label>
      <select
        id="pago-metodo"
        value={metodo}
        onChange={(e) => setMetodo(e.target.value)}
      >
        <option value="tarjeta">Tarjeta</option>
        <option value="paypal">PayPal</option>
        <option value="contrarreembolso">Contra reembolso</option>
      </select>

      <p className="resumen-pago">
        Total a pagar: <strong>{total.toFixed(2)} €</strong>
      </p>

      {error && <p className="error">{error}</p>}

      <button type="submit" className="boton">Pagar</button>
    </form>
  )
}

export default FormularioPago