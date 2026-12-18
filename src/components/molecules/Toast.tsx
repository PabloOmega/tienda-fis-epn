import type { ToastTone } from '../../context/toastContext'
import { cn } from '../../utils/cn'
import { CloseIcon } from '../atoms/icons'

const toneClasses: Record<ToastTone, string> = {
  success: 'border-emerald-500',
  error: 'border-red-500',
  warning: 'border-amber-500',
  info: 'border-sky-500',
}

const toneTitles: Record<ToastTone, string> = {
  success: 'Listo',
  error: 'Error',
  warning: 'Atención',
  info: 'Aviso',
}

interface ToastProps {
  tone: ToastTone
  message: string
  onClose: () => void
}

/**
 * MOLÉCULA: Toast
 * Tarjeta de notificación con un borde de color según el tipo y un botón
 * para cerrarla. La lista de toasts la administra `ToastProvider`.
 */
export function Toast({ tone, message, onClose }: ToastProps) {
  return (
    <div
      role={tone === 'error' || tone === 'warning' ? 'alert' : 'status'}
      className={cn(
        'pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border-l-4 bg-white px-4 py-3 shadow-lg ring-1 ring-slate-200',
        toneClasses[tone],
      )}
    >
      <div className="flex-1 text-sm">
        <p className="font-semibold text-slate-900">{toneTitles[tone]}</p>
        <p className="text-slate-600">{message}</p>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar notificación"
        className="cursor-pointer rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
      >
        <CloseIcon className="size-4" />
      </button>
    </div>
  )
}
