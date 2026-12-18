import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react'
import { Toast } from '../components/molecules/Toast'
import { ToastContext, type ToastMessage, type ToastTone } from './toastContext'

/** Tiempo (ms) que una notificación permanece visible. */
const TOAST_DURATION_MS = 4000

/**
 * Proveedor de notificaciones.
 *
 * Guarda la lista de notificaciones activas y las dibuja en la parte
 * inferior de la pantalla, por encima de todo (incluso del carrito).
 * Cualquier componente puede mostrar una con `useToast().notify(...)`.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([])
  // useRef guarda un valor que persiste entre renders SIN volver a dibujar.
  const nextId = useRef(0)

  /** Quita una notificación por su id. */
  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  /** Agrega una notificación y programa su desaparición automática. */
  const notify = useCallback(
    (message: string, tone: ToastTone = 'info') => {
      nextId.current += 1
      const id = nextId.current
      setToasts((current) => [...current, { id, tone, message }])
      setTimeout(() => dismiss(id), TOAST_DURATION_MS)
    },
    [dismiss],
  )

  const value = useMemo(() => ({ notify }), [notify])

  return (
    <ToastContext value={value}>
      {children}
      {/* aria-live: los lectores de pantalla anuncian cada notificación nueva. */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-4 z-[70] flex flex-col items-center gap-2 px-4"
      >
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            tone={toast.tone}
            message={toast.message}
            onClose={() => dismiss(toast.id)}
          />
        ))}
      </div>
    </ToastContext>
  )
}
