import { createContext } from 'react'

/** Tipo de notificación: define su color. */
export type ToastTone = 'success' | 'error' | 'warning' | 'info'

/** Una notificación visible en pantalla. */
export interface ToastMessage {
  id: number
  tone: ToastTone
  message: string
}

/** Lo que el contexto de notificaciones ofrece a los componentes. */
export interface ToastContextValue {
  /**
   * Muestra una notificación temporal.
   * @example notify('Producto agregado', 'success')
   */
  notify: (message: string, tone?: ToastTone) => void
}

/**
 * Contexto de notificaciones ("toasts"): mensajes pequeños que aparecen unos
 * segundos y desaparecen solos. Se leen con el hook `useToast()`.
 */
export const ToastContext = createContext<ToastContextValue | undefined>(undefined)
