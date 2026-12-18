import type { TextareaHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'
import { fieldBaseClasses, fieldStateClasses } from './fieldStyles'

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean
}

/**
 * ÁTOMO: Textarea
 * Campo de texto de varias líneas (por ejemplo, la descripción del producto).
 */
export function Textarea({ hasError = false, rows = 3, className, ...rest }: TextareaProps) {
  return (
    <textarea
      rows={rows}
      aria-invalid={hasError || undefined}
      className={cn(fieldBaseClasses, fieldStateClasses(hasError), 'resize-y', className)}
      {...rest}
    />
  )
}
