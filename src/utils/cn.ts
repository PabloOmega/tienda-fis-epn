/**
 * Une varias clases CSS en un solo texto, ignorando los valores vacíos.
 *
 * Es muy útil con Tailwind para agregar clases de forma condicional:
 *
 * @example
 * cn('px-4', isActive && 'bg-blue-600', undefined) // => "px-4 bg-blue-600"
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
