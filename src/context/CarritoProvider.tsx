import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { Producto } from '../types/Producto'
import { CarritoContext, type ItemCarrito } from './CarritoContext'

function CarritoProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ItemCarrito[]>([])
  const [aviso, setAviso] = useState('')
  const temporizador = useRef<number | undefined>(undefined)

  const mostrarAviso = (texto: string) => {
    setAviso(texto)
    window.clearTimeout(temporizador.current)
    temporizador.current = window.setTimeout(() => setAviso(''), 2500)
  }

  const agregar = (producto: Producto) => {
    setItems((prev) => {
      const existe = prev.find((i) => i.producto.id === producto.id)
      if (existe) {
        return prev.map((i) =>
          i.producto.id === producto.id ? { ...i, cantidad: i.cantidad + 1 } : i
        )
      }
      return [...prev, { producto, cantidad: 1 }]
    })
    mostrarAviso(`${producto.nombre} añadido al carrito`)
  }

  const eliminar = (id: number) => {
    setItems((prev) => prev.filter((i) => i.producto.id !== id))
  }

  const cambiarCantidad = (id: number, cantidad: number) => {
    if (cantidad < 1) return
    setItems((prev) =>
      prev.map((i) => (i.producto.id === id ? { ...i, cantidad } : i))
    )
  }

  const vaciar = () => setItems([])

  const total = items.reduce((suma, i) => suma + i.producto.precio * i.cantidad, 0)
  const totalArticulos = items.reduce((suma, i) => suma + i.cantidad, 0)

  return (
    <CarritoContext.Provider
      value={{
        items,
        agregar,
        eliminar,
        cambiarCantidad,
        vaciar,
        total,
        totalArticulos,
        aviso,
      }}
    >
      {children}
    </CarritoContext.Provider>
  )
}

export default CarritoProvider