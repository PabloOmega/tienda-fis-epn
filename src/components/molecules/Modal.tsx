import { useEffect, type ReactNode } from 'react'
import { cn } from '../../utils/cn'
import { CloseIcon } from '../atoms'

/** Anchos disponibles de la ventana. */
type ModalSize = 'md' | 'lg'

const sizeClasses: Record<ModalSize, string> = {
  md: 'max-w-lg', // formularios: login, producto
  lg: 'max-w-4xl', // contenido amplio: detalle del producto
}

interface ModalProps {
  /** Controla si el modal se muestra. */
  isOpen: boolean
  /** Se ejecuta al presionar Escape, la X o el fondo oscuro. */
  onClose: () => void
  /** Título opcional en la cabecera. */
  title?: string
  /** Nombre accesible cuando no hay título visible (lectores de pantalla). */
  ariaLabel?: string
  /** Ancho de la ventana. Por defecto `md`. */
  size?: ModalSize
  children: ReactNode
}

/**
 * MOLÉCULA: Modal
 * Ventana emergente sobre un fondo oscuro. Se usa para el login, el
 * formulario de productos y el detalle de un producto.
 */
export function Modal({ isOpen, onClose, title, ariaLabel, size = 'md', children }: ModalProps) {
  // Mientras está abierto: cerrar con Escape y bloquear el scroll de la página.
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  // Renderizado condicional: si no está abierto, no se dibuja nada.
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:items-center">
      {/* Fondo oscuro: al hacer clic se cierra el modal. */}
      <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={title ?? ariaLabel}
        className={cn('relative w-full rounded-2xl bg-white p-6 shadow-xl', sizeClasses[size])}
      >
        {/* Si hay título, la cabecera ocupa espacio; si no, solo flota la X. */}
        <div className={title ? 'mb-4 flex items-start justify-between gap-4 pr-8' : ''}>
          {title && <h2 className="text-lg font-semibold text-slate-900">{title}</h2>}
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="absolute top-4 right-4 z-10 cursor-pointer rounded-full bg-white/90 p-1.5 text-slate-500 shadow-sm hover:bg-slate-100 hover:text-slate-700"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
