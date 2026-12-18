import { Logo } from '../atoms'

/**
 * Año actual. Se calcula una sola vez al cargar el módulo (fuera del
 * componente) para que el render sea "puro": mismas props -> mismo resultado.
 */
const CURRENT_YEAR = new Date().getFullYear()

/**
 * ORGANISMO: Footer
 * Pie de página con el logo y un texto informativo.
 */
export function Footer() {
  const year = CURRENT_YEAR

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <Logo />
        <p className="text-sm text-slate-500">
          © {year} · Proyecto académico de Fundamentos de Sistemas de Información (EPN)
        </p>
      </div>
    </footer>
  )
}
