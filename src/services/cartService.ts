/**
 * ============================================================================
 *  Servicio del carrito de compras (subcolección `users/{uid}/cart`)
 * ============================================================================
 * Cada usuario tiene su propio carrito guardado DENTRO de su documento de
 * perfil, en una subcolección. Ejemplo:
 *
 *   users/
 *     └── Xa12bC...                  <- documento del usuario
 *           └── cart/                <- subcolección (su carrito)
 *                 ├── prod-001       <- id = id del producto
 *                 │     ├── name: "Cafetera de goteo"
 *                 │     ├── price: 45
 *                 │     └── quantity: 2
 *                 └── prod-002 ...
 *
 * En SQL esto sería una tabla `cart_items(user_id, product_id, quantity)`
 * con llaves foráneas. En Firestore la "relación" con el usuario está dada
 * por la RUTA: todo lo que está bajo `users/{uid}/cart` le pertenece.
 *
 * Usar el id del producto como id del documento garantiza que un producto
 * aparezca UNA sola vez en el carrito (solo cambia su cantidad).
 */
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  type Unsubscribe,
} from 'firebase/firestore'
import { db } from '../config/firebase'
import type { CartItem, CartProductInfo } from '../types/cart'
import type { Product } from '../types/product'

/** Referencia a la subcolección del carrito de un usuario. */
function cartCollection(uid: string) {
  return collection(db, 'users', uid, 'cart')
}

/** Convierte un producto del catálogo en los datos que se copian al carrito. */
export function toCartProductInfo(product: Product): CartProductInfo {
  return {
    productId: product.id,
    name: product.name,
    price: product.price,
    imageUrl: product.imageUrl,
  }
}

/**
 * Escucha EN TIEMPO REAL el carrito del usuario (ordenado por fecha en que
 * se agregó cada producto).
 * @returns Función para dejar de escuchar.
 */
export function subscribeToCart(
  uid: string,
  onChange: (items: CartItem[]) => void,
  onError: (error: Error) => void,
): Unsubscribe {
  const cartQuery = query(cartCollection(uid), orderBy('addedAt', 'asc'))
  return onSnapshot(
    cartQuery,
    (snapshot) => {
      onChange(
        snapshot.docs.map(
          (document) => document.data({ serverTimestamps: 'estimate' }) as CartItem,
        ),
      )
    },
    onError,
  )
}

/**
 * Crea o actualiza la cantidad de un producto en el carrito.
 *
 * `setDoc` con `{ merge: true }` funciona como un "UPSERT" de SQL:
 * si el documento no existe lo crea, y si existe solo actualiza los campos
 * enviados.
 *
 * @param isNew `true` la primera vez que se agrega (guarda la fecha `addedAt`).
 */
export async function saveCartItem(
  uid: string,
  info: CartProductInfo,
  quantity: number,
  isNew: boolean,
): Promise<void> {
  await setDoc(
    doc(cartCollection(uid), info.productId),
    {
      ...info,
      quantity,
      updatedAt: serverTimestamp(),
      ...(isNew && { addedAt: serverTimestamp() }),
    },
    { merge: true },
  )
}

/** Quita un producto del carrito. */
export async function removeCartItem(uid: string, productId: string): Promise<void> {
  await deleteDoc(doc(cartCollection(uid), productId))
}
