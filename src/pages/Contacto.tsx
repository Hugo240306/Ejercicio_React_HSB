import { useState } from 'react'
import type { FormEvent } from 'react'

function Contacto() {
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')
  const [enviado, setEnviado] = useState(false)

  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!nombre.trim() || !email.trim() || !mensaje.trim()) {
      setError('Rellena todos los campos.')
      setEnviado(false)
      return
    }
    if (!email.includes('@')) {
      setError('El email no es válido.')
      setEnviado(false)
      return
    }

    setError('')
    setEnviado(true)
    setNombre('')
    setEmail('')
    setMensaje('')
  }

  return (
    <main className="contenedor">
      <h1>Contacto</h1>
      <form className="formulario" onSubmit={enviar} noValidate>
        <label htmlFor="nombre">Nombre</label>
        <input
          type="text"
          id="nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="mensaje">Mensaje</label>
        <textarea
          id="mensaje"
          rows={5}
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
        />

        {error && <p className="error">{error}</p>}
        {enviado && <p className="ok">¡Mensaje enviado!</p>}

        <button type="submit" className="boton">Enviar</button>
      </form>
    </main>
  )
}

export default Contacto