export type Categoria = 'guantes' | 'sacos' | 'protecciones' | 'accesorios'

export interface Producto {
  id: number
  nombre: string
  precio: number
  imagen: string
  categoria: Categoria
}