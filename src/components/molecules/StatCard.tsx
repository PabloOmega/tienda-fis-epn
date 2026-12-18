interface StatCardProps {
  /** Descripción del indicador, p. ej. "Productos". */
  label: string
  /** Valor ya formateado, p. ej. "12" o "$1.200,00". */
  value: string
}

/**
 * MOLÉCULA: StatCard
 * Tarjeta con un indicador numérico para el panel de administración.
 */
export function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
      <p className="text-xs font-medium tracking-wide text-slate-500 uppercase">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
    </div>
  )
}
