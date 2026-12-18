import { cn } from '../../utils/cn'

/** Tamaños disponibles del indicador de carga. */
type SpinnerSize = 'sm' | 'md' | 'lg'

const sizeClasses: Record<SpinnerSize, string> = {
  sm: 'size-4 border-2',
  md: 'size-8 border-[3px]',
  lg: 'size-12 border-4',
}

interface SpinnerProps {
  size?: SpinnerSize
  className?: string
}

/**
 * ÁTOMO: Spinner
 * Círculo giratorio que indica que algo se está cargando.
 * Toma el color del texto del contenedor (`border-current`).
 */
export function Spinner({ size = 'md', className }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label="Cargando"
      className={cn(
        'inline-block animate-spin rounded-full border-current border-t-transparent',
        sizeClasses[size],
        className,
      )}
    />
  )
}
