import type { InputHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'
import { fieldBaseClasses, fieldStateClasses } from './fieldStyles'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Pinta el borde en rojo cuando el valor no es válido. */
  hasError?: boolean
}

/**
 * ÁTOMO: Input
 * Caja de texto con estilos consistentes. Acepta todos los atributos de
 * `<input>` (type, value, onChange, placeholder...).
 */
export function Input({ hasError = false, className, ...rest }: InputProps) {
  return (
    <input
      aria-invalid={hasError || undefined}
      className={cn(fieldBaseClasses, fieldStateClasses(hasError), className)}
      {...rest}
    />
  )
}
