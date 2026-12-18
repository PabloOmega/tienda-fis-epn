import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  removeCartItem,
  saveCartItem,
  subscribeToCart,
  toCartProductInfo,
} from '../services/cartService'
import type { CartItem, CartLine } from '../types/cart'
import type { Product } from '../types/product'
import { getErrorMessage } from '../utils/firebaseErrors'
import { useAuth } from './useAuth'
import { useToast } from './useToast'

/** Lo que devuelve el hook `useCart`. */
export interface UseCartResult {
  /** Productos del carrito unidos con su información actual del catálogo. */
  lines: CartLine[]
  /** Suma de todas las unidades (para el globo del ícono del carrito). */
  itemCount: number
  /** Total a pagar (solo productos que siguen disponibles). */
  total: number
  /** Agrega una unidad de un producto (desde la tarjeta del catálogo). */
  addProduct: (product: Product) => Promise<void>
  /** Suma una unidad a una línea del carrito. */
  increment: (line: CartLine) => Promise<void>
  /** Resta una unidad (mínimo 1). */
  decrement: (line: CartLine) => Promise<void>
  /** Quita la línea completa del carrito. */
  remove: (line: CartLine) => Promise<void>
}

/** Estado interno: guardamos a qué usuario pertenecen los items. */
interface CartState {
  uid: string | null
  items: CartItem[]
}

/**
 * Hook del carrito de compras.
 *
 * - Escucha en tiempo real `users/{uid}/cart` del usuario con sesión.
 * - Valida el stock ANTES de escribir y muestra una notificación si no hay
 *   más unidades (las reglas de Firestore lo vuelven a validar en el servidor).
 * - Recibe la lista de productos del catálogo para usar precios y stock
 *   actualizados.
 *
 * Nota: agregar al carrito NO descuenta stock del inventario. Eso ocurriría
 * al pagar ("Ir a pagar"), que se implementará más adelante.
 */
export function useCart(products: Product[]): UseCartResult {
  const { user } = useAuth()
  const { notify } = useToast()
  const uid = user?.uid ?? null
  const [state, setState] = useState<CartState>({ uid: null, items: [] })

  // Suscripción al carrito: se reinicia cada vez que cambia el usuario.
  useEffect(() => {
    if (!uid) return
    return subscribeToCart(
      uid,
      (items) => setState({ uid, items }),
      (error) => notify(`No se pudo cargar el carrito: ${getErrorMessage(error)}`, 'error'),
    )
  }, [uid, notify])

  // Si no hay sesión (o los datos son de otro usuario), el carrito está vacío.
  const items = useMemo(
    () => (uid && state.uid === uid ? state.items : []),
    [uid, state],
  )

  /** Diccionario id -> producto para buscar rápido (en vez de recorrer la lista). */
  const productsById = useMemo(
    () => new Map(products.map((product) => [product.id, product])),
    [products],
  )

  /** "JOIN" en el navegador: cada item del carrito con su producto actual. */
  const lines = useMemo<CartLine[]>(
    () =>
      items.map((item) => {
        const product = productsById.get(item.productId) ?? null
        const unitPrice = product?.price ?? item.price
        return {
          item,
          product,
          unitPrice,
          subtotal: unitPrice * item.quantity,
          stock: product?.stock ?? 0,
        }
      }),
    [items, productsById],
  )

  const itemCount = lines.reduce((sum, line) => sum + line.item.quantity, 0)
  const total = lines
    .filter((line) => line.product !== null)
    .reduce((sum, line) => sum + line.subtotal, 0)

  /**
   * Lógica común para sumar una unidad.
   * @param silent Si es `true`, no muestra "se agregó al carrito".
   */
  const addOne = useCallback(
    async (product: Product, silent: boolean) => {
      if (!uid) return
      const current = items.find((item) => item.productId === product.id)?.quantity ?? 0

      // Validaciones de inventario con mensajes claros para el usuario.
      if (product.stock <= 0) {
        notify(`"${product.name}" está agotado. No hay unidades en inventario.`, 'warning')
        return
      }
      if (current >= product.stock) {
        notify(
          `No hay más unidades de "${product.name}" en inventario (máximo ${product.stock}).`,
          'warning',
        )
        return
      }

      try {
        await saveCartItem(uid, toCartProductInfo(product), current + 1, current === 0)
        if (!silent) notify(`"${product.name}" se agregó al carrito.`, 'success')
      } catch (error) {
        notify(getErrorMessage(error), 'error')
      }
    },
    [uid, items, notify],
  )

  const addProduct = useCallback((product: Product) => addOne(product, false), [addOne])

  const increment = useCallback(
    async (line: CartLine) => {
      if (line.product) await addOne(line.product, true)
    },
    [addOne],
  )

  const decrement = useCallback(
    async (line: CartLine) => {
      if (!uid || line.item.quantity <= 1) return
      const { productId, name, price, imageUrl } = line.item
      try {
        await saveCartItem(uid, { productId, name, price, imageUrl }, line.item.quantity - 1, false)
      } catch (error) {
        notify(getErrorMessage(error), 'error')
      }
    },
    [uid, notify],
  )

  const remove = useCallback(
    async (line: CartLine) => {
      if (!uid) return
      try {
        await removeCartItem(uid, line.item.productId)
        notify(`"${line.item.name}" se quitó del carrito.`, 'info')
      } catch (error) {
        notify(getErrorMessage(error), 'error')
      }
    },
    [uid, notify],
  )

  return { lines, itemCount, total, addProduct, increment, decrement, remove }
}
