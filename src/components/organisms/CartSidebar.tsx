import { useEffect } from 'react'
import type { CartLine } from '../../types/cart'
import { cn } from '../../utils/cn'
import { formatPrice } from '../../utils/format'
import { Button, CartIcon, CloseIcon, IconButton } from '../atoms'
import { CartItemRow } from '../molecules'

interface CartSidebarProps {
  isOpen: boolean
  onClose: () => void
  lines: CartLine[]
  itemCount: number
  total: number
  onIncrement: (line: CartLine) => void
  onDecrement: (line: CartLine) => void
  onRemove: (line: CartLine) => void
}

/**
 * ORGANISMO: CartSidebar
 * Barra lateral (drawer) que se desliza desde la derecha y se SOBREPONE al
 * contenido de la página con un fondo oscuro. Muestra los productos del
 * carrito, el total y el botón "Ir a pagar".
 *
 * Siempre está en el DOM; al cerrarse se desplaza fuera de la pantalla
 * (`translate-x-full`). Así la animación de entrada y salida es suave.
 */
export function CartSidebar({
  isOpen,
  onClose,
  lines,
  itemCount,
  total,
  onIncrement,
  onDecrement,
  onRemove,
}: CartSidebarProps) {
  // Mientras está abierto: cerrar con Escape y bloquear el scroll de la página.
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  const isEmpty = lines.length === 0

  return (
    // `inert`: cuando está cerrado, nada de su interior recibe foco ni clics.
    <div className={cn('fixed inset-0 z-50', !isOpen && 'pointer-events-none')} inert={!isOpen}>
      {/* Fondo oscuro: clic para cerrar. */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={cn(
          'absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'opacity-0',
        )}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Carrito de compras"
        className={cn(
          'absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ease-out',
          isOpen ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        {/* Cabecera */}
        <header className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Tu carrito{' '}
            <span className="text-sm font-normal text-slate-500">
              ({itemCount} {itemCount === 1 ? 'unidad' : 'unidades'})
            </span>
          </h2>
          <IconButton label="Cerrar carrito" onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </header>

        {/* Lista de productos (con scroll propio) */}
        <div className="flex-1 overflow-y-auto px-6">
          {isEmpty ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-slate-500">
              <CartIcon className="size-12 text-slate-300" />
              <p className="font-medium text-slate-700">Tu carrito está vacío</p>
              <p className="text-sm">Agrega productos con el botón “+” del catálogo.</p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {lines.map((line) => (
                <CartItemRow
                  key={line.item.productId}
                  line={line}
                  onIncrement={() => onIncrement(line)}
                  onDecrement={() => onDecrement(line)}
                  onRemove={() => onRemove(line)}
                />
              ))}
            </ul>
          )}
        </div>

        {/* Pie: total y botón de pago */}
        <footer className="border-t border-slate-200 bg-slate-50 px-6 py-5">
          <div className="flex items-center justify-between">
            <span className="text-base font-medium text-slate-600">Total</span>
            <span className="text-2xl font-bold text-slate-900">{formatPrice(total)}</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">Impuestos incluidos.</p>
          {/* Por ahora el pago no está implementado: el botón no hace nada. */}
          <Button size="lg" className="mt-4 w-full" disabled={isEmpty}>
            Ir a pagar
          </Button>
        </footer>
      </aside>
    </div>
  )
}
