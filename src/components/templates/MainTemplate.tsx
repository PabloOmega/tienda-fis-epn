import type { ReactNode } from 'react'

interface MainTemplateProps {
  /** Contenido de la cabecera (normalmente el Navbar). */
  header: ReactNode
  /** Contenido del pie de página. */
  footer: ReactNode
  /** Contenido principal de la página. */
  children: ReactNode
}

/**
 * PLANTILLA: MainTemplate
 * Define la ESTRUCTURA de la página (cabecera, contenido, pie) sin saber
 * qué contenido va en cada zona. La página decide qué organismos colocar.
 *
 * Así varias páginas (catálogo, futura página de perfil...) comparten el
 * mismo esqueleto.
 */
export function MainTemplate({ header, footer, children }: MainTemplateProps) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {header}
      <main className="flex-1">{children}</main>
      {footer}
    </div>
  )
}
