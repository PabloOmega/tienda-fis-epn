import { Badge } from './Badge'

/** Por debajo de este número de unidades se muestra "Últimas unidades". */
const LOW_STOCK_LIMIT = 5

/**
 * ÁTOMO: StockBadge
 * Etiqueta de disponibilidad según el stock. Se usa en la tarjeta del
 * catálogo y en el detalle del producto, así ambos muestran lo mismo.
 */
export function StockBadge({ stock }: { stock: number }) {
  if (stock <= 0) return <Badge tone="danger">Agotado</Badge>
  if (stock <= LOW_STOCK_LIMIT) return <Badge tone="warning">Últimas {stock} unidades</Badge>
  return <Badge tone="success">Disponible</Badge>
}
