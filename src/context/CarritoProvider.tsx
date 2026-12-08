import { useState } from 'react'
import type { ReactNode } from 'react'
import type { Producto } from '../types/Producto'
import { CarritoContext, type ItemCarrito } from './CarritoContext'

function CarritoProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ItemCarrito[]>([])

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

  const total = items.reduce((suma, i) => suma + i.producto.precio * i.cantidad, 0)
  const totalArticulos = items.reduce((suma, i) => suma + i.cantidad, 0)

  return (
    <CarritoContext.Provider
      value={{ items, agregar, eliminar, cambiarCantidad, total, totalArticulos }}
    >
      {children}
    </CarritoContext.Provider>
  )
}

export default CarritoProvider