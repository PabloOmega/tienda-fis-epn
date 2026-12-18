import type { SVGProps } from 'react'
import { cn } from '../../utils/cn'

/**
 * ÁTOMOS: Íconos SVG
 * Íconos de trazo (estilo "outline") dibujados con SVG. Heredan el color
 * del texto (`currentColor`), así que se colorean con clases como `text-red-600`.
 * Tamaño por defecto: `size-5` (20 px); se cambia con `className`.
 */
type IconProps = SVGProps<SVGSVGElement>

/** Contenedor común para todos los íconos. */
function BaseIcon({ className, children, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('size-5 shrink-0', className)}
      {...rest}
    >
      {children}
    </svg>
  )
}

/** Signo más (+): agregar / incrementar. */
export function PlusIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 5v14M5 12h14" />
    </BaseIcon>
  )
}

/** Signo menos (−): disminuir. */
export function MinusIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M5 12h14" />
    </BaseIcon>
  )
}

/** Carrito de compras. */
export function CartIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="18" cy="20" r="1.5" />
      <path d="M2 3h3l2.4 11.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L22 7H6" />
    </BaseIcon>
  )
}

/** Papelera: eliminar. */
export function TrashIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
    </BaseIcon>
  )
}

/** Equis (×): cerrar. */
export function CloseIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </BaseIcon>
  )
}
