import { CartIcon } from '../atoms'

interface CartButtonProps {
  /** Total de unidades en el carrito (se muestra en el globo rojo). */
  count: number
  onClick: () => void
}

/**
 * MOLÉCULA: CartButton
 * Ícono de carrito + contador de unidades. Va en la barra de navegación y
 * abre la barra lateral del carrito.
 */
export function CartButton({ count, onClick }: CartButtonProps) {
  const label = count > 0 ? `Abrir carrito (${count} unidades)` : 'Abrir carrito'

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="relative inline-flex size-10 cursor-pointer items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
    >
      <CartIcon className="size-6" />
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] leading-5 font-bold text-white">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </button>
  )
}
