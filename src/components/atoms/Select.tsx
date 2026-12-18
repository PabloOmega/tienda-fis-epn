import type { SelectHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'
import { fieldBaseClasses, fieldStateClasses } from './fieldStyles'

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  /** Opciones a mostrar en la lista desplegable. */
  options: readonly string[]
  /** Texto de la opción vacía inicial (opcional). */
  placeholder?: string
  hasError?: boolean
}

/**
 * ÁTOMO: Select
 * Lista desplegable construida a partir de un arreglo de textos.
 */
export function Select({ options, placeholder, hasError = false, className, ...rest }: SelectProps) {
  return (
    <select
      aria-invalid={hasError || undefined}
      className={cn(fieldBaseClasses, fieldStateClasses(hasError), className)}
      {...rest}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  )
}
