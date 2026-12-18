import type { CartLine } from '../../types/cart'
import { formatPrice } from '../../utils/format'
import { IconButton, MinusIcon, PlusIcon, ProductImage, TrashIcon } from '../atoms'

interface CartItemRowProps {
  line: CartLine
  onIncrement: () => void
  onDecrement: () => void
  onRemove: () => void
}

/**
 * MOLÉCULA: CartItemRow
 * Una fila del carrito: imagen, nombre, precio unitario, controles de
 * cantidad (− cantidad +), subtotal y botón para quitar el producto.
 */
export function CartItemRow({ line, onIncrement, onDecrement, onRemove }: CartItemRowProps) {
  const { item, product, unitPrice, subtotal, stock } = line
  const isUnavailable = product === null
  const exceedsStock = !isUnavailable && item.quantity > stock

  return (
    <li className="flex gap-4 py-4">
      <ProductImage
        src={item.imageUrl}
        alt={item.name}
        className="size-20 shrink-0 rounded-lg text-xl"
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-slate-900">{item.name}</h3>
            <p className="text-xs text-slate-500">{formatPrice(unitPrice)} c/u</p>
          </div>
          <IconButton label={`Quitar ${item.name} del carrito`} variant="danger" size="sm" onClick={onRemove}>
            <TrashIcon className="size-4" />
          </IconButton>
        </div>

        {/* Avisos cuando el producto cambió después de agregarlo. */}
        {isUnavailable && (
          <p className="mt-1 text-xs font-medium text-red-600">Este producto ya no está disponible.</p>
        )}
        {exceedsStock && (
          <p className="mt-1 text-xs font-medium text-amber-700">
            Solo quedan {stock} unidades. Reduce la cantidad.
          </p>
        )}

        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-center rounded-lg ring-1 ring-slate-200">
            <IconButton
              label="Quitar una unidad"
              size="sm"
              onClick={onDecrement}
              disabled={item.quantity <= 1}
            >
              <MinusIcon className="size-4" />
            </IconButton>
            <span className="w-8 text-center text-sm font-semibold tabular-nums" aria-label="Cantidad">
              {item.quantity}
            </span>
            <IconButton
              label="Agregar una unidad"
              size="sm"
              onClick={onIncrement}
              disabled={isUnavailable}
            >
              <PlusIcon className="size-4" />
            </IconButton>
          </div>
          <span className="text-sm font-bold text-slate-900">
            {isUnavailable ? '—' : formatPrice(subtotal)}
          </span>
        </div>
      </div>
    </li>
  )
}
