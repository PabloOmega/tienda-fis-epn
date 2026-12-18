import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../utils/cn'

type IconButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type IconButtonSize = 'sm' | 'md'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Texto que describe la acción. Es OBLIGATORIO porque el botón solo
   * muestra un ícono: lo leen los lectores de pantalla y aparece al pasar
   * el mouse (tooltip).
   */
  label: string
  /** El ícono a mostrar, p. ej. <PlusIcon />. */
  children: ReactNode
  variant?: IconButtonVariant
  size?: IconButtonSize
}

const variantClasses: Record<IconButtonVariant, string> = {
  primary: 'bg-brand-600 text-white shadow-sm hover:bg-brand-700',
  secondary: 'bg-white text-slate-700 ring-1 ring-inset ring-slate-300 hover:bg-slate-50',
  ghost: 'text-slate-500 hover:bg-slate-100 hover:text-slate-800',
  danger: 'text-red-600 hover:bg-red-50 hover:text-red-700',
}

const sizeClasses: Record<IconButtonSize, string> = {
  sm: 'size-8',
  md: 'size-10',
}

/**
 * ÁTOMO: IconButton
 * Botón cuadrado que solo contiene un ícono (agregar, sumar, eliminar...).
 */
export function IconButton({
  label,
  variant = 'ghost',
  size = 'md',
  type = 'button',
  className,
  children,
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex cursor-pointer items-center justify-center rounded-lg transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600',
        'disabled:cursor-not-allowed disabled:opacity-40',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
