import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

/** Tipo de mensaje. */
export type AlertTone = 'info' | 'success' | 'error'

const toneClasses: Record<AlertTone, string> = {
  info: 'border-sky-200 bg-sky-50 text-sky-800',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  error: 'border-red-200 bg-red-50 text-red-800',
}

interface AlertProps {
  tone?: AlertTone
  className?: string
  children: ReactNode
}

/**
 * ÁTOMO: Alert
 * Caja de mensaje para informar éxito, errores o avisos al usuario.
 * `role="alert"` hace que los lectores de pantalla la anuncien.
 */
export function Alert({ tone = 'info', className, children }: AlertProps) {
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn('rounded-lg border px-4 py-3 text-sm', toneClasses[tone], className)}
    >
      {children}
    </div>
  )
}
