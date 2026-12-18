import { useState } from 'react'
import { cn } from '../../utils/cn'

interface ProductImageProps {
  /** URL de la imagen. Puede venir vacía. */
  src: string
  /** Texto alternativo (accesibilidad); normalmente el nombre del producto. */
  alt: string
  className?: string
}

/**
 * ÁTOMO: ProductImage
 * Muestra la imagen del producto. Si no hay URL o la imagen no carga,
 * dibuja un recuadro con la inicial del producto (imagen de respaldo).
 */
export function ProductImage({ src, alt, className }: ProductImageProps) {
  // Guardamos qué URL falló; si el admin cambia la URL, se vuelve a intentar.
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const showFallback = !src || failedSrc === src

  if (showFallback) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex items-center justify-center bg-gradient-to-br from-brand-100 to-brand-200 text-3xl font-bold text-brand-700',
          className,
        )}
      >
        {alt.charAt(0).toUpperCase()}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailedSrc(src)}
      className={cn('object-cover', className)}
    />
  )
}
