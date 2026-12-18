import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

/** Colores semánticos de la etiqueta. */
export type BadgeTone = 'neutral' | 'brand' | 'success' | 'warning' | 'danger'

const toneClasses: Record<BadgeTone, string> = {
  neutral: 'bg-slate-100 text-slate-700 ring-slate-200',
  brand: 'bg-brand-50 text-brand-700 ring-brand-200',
  success: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  warning: 'bg-amber-50 text-amber-800 ring-amber-200',
  danger: 'bg-red-50 text-red-700 ring-red-200',
}

interface BadgeProps {
  tone?: BadgeTone
  className?: string
  children: ReactNode
}

/**
 * ÁTOMO: Badge
 * Etiqueta pequeña para mostrar estados: categoría, rol, "Agotado", etc.
 */
export function Badge({ tone = 'neutral', className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
