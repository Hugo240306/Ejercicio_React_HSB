function Contacto() {
  return (
    <main className="contenedor">
      <h1>Contacto</h1>
      <form className="formulario">
        <label htmlFor="nombre">Nombre</label>
        <input type="text" id="nombre" name="nombre" />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" />

        <label htmlFor="mensaje">Mensaje</label>
        <textarea id="mensaje" name="mensaje" rows={5} />

        <button type="submit" className="boton">Enviar</button>
      </form>
    </main>
  )
}

export default Contacto