/**
 * Categorías disponibles para clasificar productos.
 * Centralizarlas aquí evita escribir el mismo texto en varios archivos.
 * `as const` hace que TypeScript las trate como valores fijos (de solo lectura).
 */
export const PRODUCT_CATEGORIES = [
  'Tecnología',
  'Hogar',
  'Ropa',
  'Alimentos',
  'Deportes',
  'Otros',
] as const
