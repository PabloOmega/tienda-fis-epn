import { useEffect, useState } from 'react'
import { subscribeToProducts } from '../services/productService'
import type { Product } from '../types/product'
import { getErrorMessage } from '../utils/firebaseErrors'

/** Segundos de espera antes de volver a intentar la suscripción tras un error. */
const RETRY_DELAY_MS = 5000

/** Lo que devuelve el hook `useProducts`. */
interface UseProductsResult {
  products: Product[]
  loading: boolean
  error: string | null
}

/**
 * Hook personalizado que mantiene sincronizada la lista de productos.
 *
 * Un "hook" es una función de React que empieza con `use` y permite
 * reutilizar lógica con estado. Este hook se suscribe a Firestore al montar
 * el componente y cancela la suscripción al desmontarlo.
 *
 * Detalle importante: cuando `onSnapshot` recibe un error (por ejemplo, sin
 * conexión o reglas que aún no se publican), Firestore CANCELA la escucha
 * para siempre. Por eso, ante un error, esperamos unos segundos y nos
 * volvemos a suscribir cambiando `attempt`.
 */
export function useProducts(): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  // Cada vez que cambia, el useEffect se ejecuta de nuevo (nueva suscripción).
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let retryTimer: ReturnType<typeof setTimeout> | undefined

    const unsubscribe = subscribeToProducts(
      (data) => {
        setProducts(data)
        setError(null)
        setLoading(false)
      },
      (err) => {
        setError(getErrorMessage(err))
        setLoading(false)
        retryTimer = setTimeout(() => setAttempt((n) => n + 1), RETRY_DELAY_MS)
      },
    )

    return () => {
      clearTimeout(retryTimer)
      unsubscribe()
    }
  }, [attempt])

  return { products, loading, error }
}
