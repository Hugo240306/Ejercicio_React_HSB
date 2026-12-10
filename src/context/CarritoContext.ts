import { createContext } from 'react'
import type { Producto } from '../types/Producto'

export interface ItemCarrito {
  producto: Producto
  cantidad: number
}

export interface CarritoContextType {
  items: ItemCarrito[]
  agregar: (producto: Producto) => void
  eliminar: (id: number) => void
  cambiarCantidad: (id: number, cantidad: number) => void
  vaciar: () => void
  total: number
  totalArticulos: number
  aviso: string
}

export const CarritoContext = createContext<CarritoContextType | undefined>(undefined)