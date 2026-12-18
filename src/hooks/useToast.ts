import { useContext } from 'react'
import { ToastContext, type ToastContextValue } from '../context/toastContext'

/**
 * Hook para mostrar notificaciones desde cualquier componente.
 *
 * @example
 * const { notify } = useToast()
 * notify('No hay más unidades en inventario', 'warning')
 */
export function useToast(): ToastContextValue {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast debe usarse dentro de <ToastProvider>.')
  }
  return context
}
