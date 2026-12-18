import { COMPANY_NAME } from '../atoms'

interface HeroSectionProps {
  /** Número de productos publicados (se muestra como dato destacado). */
  productCount: number
}

/**
 * ORGANISMO: HeroSection
 * Sección principal del landing page: mensaje de bienvenida y llamada a la
 * acción para ver el catálogo.
 */
export function HeroSection({ productCount }: HeroSectionProps) {
  return (
    <section id="inicio" className="relative overflow-hidden bg-slate-900">
      {/* Círculos decorativos de fondo */}
      <div className="absolute -top-24 -right-24 size-96 rounded-full bg-brand-600/30 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-32 -left-16 size-80 rounded-full bg-sky-500/20 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <p className="text-sm font-semibold tracking-wider text-brand-300 uppercase">
          Bienvenido a {COMPANY_NAME}
        </p>
        <h1 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Todo lo que necesitas, en un solo lugar.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-slate-300">
          Explora nuestro catálogo actualizado en tiempo real: tecnología, hogar, ropa y mucho más.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a
            href="#catalogo"
            className="rounded-lg bg-brand-500 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-brand-400"
          >
            Ver productos
          </a>
          <p className="text-sm text-slate-400">
            <span className="text-2xl font-bold text-white">{productCount}</span> productos disponibles
          </p>
        </div>
      </div>
    </section>
  )
}
