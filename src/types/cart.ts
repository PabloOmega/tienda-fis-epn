import type { Timestamp } from 'firebase/firestore'
import type { Product } from './product'

/**
 * Un producto dentro del carrito, tal como se guarda en Firestore en
 * la SUBCOLECCIÓN `users/{uid}/cart/{productId}`.
 *
 * Desnormalización: copiamos nombre, precio e imagen del producto. En SQL
 * haríamos un JOIN con la tabla `products`; en Firestore no existen los JOIN,
 * así que guardamos una "foto" de los datos para poder mostrar el carrito
 * aunque el producto cambie o se elimine.
 */
export interface CartItem {
  /** Id del producto (también es el id del documento del carrito). */
  productId: string
  /** Nombre del producto al momento de agregarlo. */
  name: string
  /** Precio del producto al momento de agregarlo. */
  price: number
  /** Imagen del producto. */
  imageUrl: string
  /** Unidades que el usuario quiere comprar (1 o más). */
  quantity: number
  /** Cuándo se agregó por primera vez. */
  addedAt?: Timestamp | null
  /** Última modificación de la cantidad. */
  updatedAt?: Timestamp | null
}

/** Datos del producto que se copian al carrito. */
export type CartProductInfo = Pick<CartItem, 'productId' | 'name' | 'price' | 'imageUrl'>

/**
 * Línea del carrito lista para mostrar: une el `CartItem` guardado con el
 * producto ACTUAL del catálogo (precio y stock al día).
 */
export interface CartLine {
  item: CartItem
  /** Producto vigente del catálogo, o `null` si ya fue eliminado. */
  product: Product | null
  /** Precio unitario vigente (el del catálogo si existe). */
  unitPrice: number
  /** unitPrice × quantity. */
  subtotal: number
  /** Unidades disponibles en inventario (0 si el producto no existe). */
  stock: number
}
