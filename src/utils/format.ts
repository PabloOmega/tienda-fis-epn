/**
 * Formateador de moneda reutilizable (dólares, formato de Ecuador).
 * Se crea una sola vez porque construir un `Intl.NumberFormat` es costoso.
 */
const currencyFormatter = new Intl.NumberFormat('es-EC', {
  style: 'currency',
  currency: 'USD',
})

/**
 * Convierte un número a texto de moneda.
 * @example formatPrice(1299.5) // => "$1.299,50"
 */
export function formatPrice(value: number): string {
  return currencyFormatter.format(value)
}

/** Formateador de fechas en español: "18 de diciembre de 2026". */
const dateFormatter = new Intl.DateTimeFormat('es-EC', { dateStyle: 'long' })

/**
 * Convierte una fecha de Firestore (`Timestamp`) a texto legible.
 * Acepta cualquier objeto con `toDate()`, que es lo que ofrece `Timestamp`.
 * @returns El texto de la fecha, o `null` si no hay fecha.
 */
export function formatDate(timestamp: { toDate: () => Date } | null | undefined): string | null {
  return timestamp ? dateFormatter.format(timestamp.toDate()) : null
}
