import type { Timestamp } from 'firebase/firestore'

/**
 * Representa un producto tal como se guarda en la colección `products`
 * de Firestore.
 *
 * Diferencia con SQL: en una base relacional esto sería una FILA de la tabla
 * `products`. En Firestore es un DOCUMENTO (parecido a un objeto JSON) dentro
 * de una COLECCIÓN. El `id` no es una columna del documento: es la "llave"
 * con la que Firestore identifica al documento.
 */
export interface Product {
  /** Identificador único del documento (generado por Firestore). */
  id: string
  /** Nombre comercial del producto. */
  name: string
  /** Descripción corta que verá el cliente. */
  description: string
  /** Precio unitario en dólares (USD). */
  price: number
  /** Unidades disponibles en inventario. */
  stock: number
  /** Categoría para filtrar en el catálogo. */
  category: string
  /** URL pública de la imagen del producto (opcional). */
  imageUrl: string
  /** Fecha de creación (la asigna el servidor de Firestore). */
  createdAt?: Timestamp | null
  /** Fecha de la última modificación. */
  updatedAt?: Timestamp | null
}

/**
 * Datos que el administrador escribe en el formulario.
 * `Omit` crea un tipo nuevo SIN las propiedades indicadas: el id y las fechas
 * no se escriben a mano, los genera Firestore.
 */
export type ProductInput = Omit<Product, 'id' | 'createdAt' | 'updatedAt'>
