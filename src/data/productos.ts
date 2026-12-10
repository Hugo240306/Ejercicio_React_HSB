import type { Producto } from '../types/Producto'

export const productos: Producto[] = [
  { id: 1, nombre: 'Guantes de boxeo 12 oz', precio: 59.9, imagen: '/img/guantes.png', categoria: 'guantes' },
  { id: 2, nombre: 'Saco pesado 120 cm', precio: 129, imagen: '/img/saco.png', categoria: 'sacos' },
  { id: 3, nombre: 'Vendas elásticas 4,5 m', precio: 8.5, imagen: '/img/vendas.png', categoria: 'protecciones' },
  { id: 4, nombre: 'Protector bucal', precio: 12, imagen: '/img/bucal.png', categoria: 'protecciones' },
  { id: 5, nombre: 'Casco de entrenamiento', precio: 45, imagen: '/img/casco.png', categoria: 'protecciones' },
  { id: 6, nombre: 'Cuerda de saltar', precio: 14.9, imagen: '/img/cuerda.png', categoria: 'accesorios' },
  { id: 7, nombre: 'Guantes de sparring 16 oz', precio: 69.9, imagen: '/img/guantes2.png', categoria: 'guantes' },
  { id: 8, nombre: 'Saco de velocidad', precio: 24.9, imagen: '/img/saco2.png', categoria: 'sacos' },
  { id: 9, nombre: 'Espinilleras', precio: 32, imagen: '/img/tibiales.png', categoria: 'protecciones' },
]