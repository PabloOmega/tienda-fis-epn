import { cn } from '../../utils/cn'

/** Nombre de la empresa ficticia que usamos en el ejemplo. */
export const COMPANY_NAME = 'Tienda FIS'

/**
 * ÁTOMO: Logo
 * Ícono + nombre de la empresa. Se usa en la barra de navegación y el pie.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2 font-bold text-slate-900', className)}>
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <rect width="32" height="32" rx="8" className="fill-brand-600" />
        <path
          d="M9 12h14l-1.5 10.5a2 2 0 0 1-2 1.5h-7a2 2 0 0 1-2-1.5L9 12Zm4 0V10a3 3 0 0 1 6 0v2"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-lg tracking-tight">{COMPANY_NAME}</span>
    </span>
  )
}
