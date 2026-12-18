import type { LabelHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  /** Agrega un asterisco rojo para indicar campo obligatorio. */
  required?: boolean
}

/**
 * ÁTOMO: Label
 * Etiqueta de un campo de formulario. Con `htmlFor` se asocia al input,
 * de modo que al hacer clic en el texto se enfoca el campo (accesibilidad).
 */
export function Label({ required = false, className, children, ...rest }: LabelProps) {
  return (
    <label className={cn('block text-sm font-medium text-slate-700', className)} {...rest}>
      {children}
      {required && <span className="ml-0.5 text-red-500">*</span>}
    </label>
  )
}
