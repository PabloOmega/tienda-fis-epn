/**
 * Estilos compartidos por todos los campos de formulario
 * (Input, Select y Textarea) para que se vean iguales.
 */
export const fieldBaseClasses =
  'block w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:bg-slate-100'

/** Devuelve las clases de borde según si el campo tiene error o no. */
export function fieldStateClasses(hasError: boolean): string {
  return hasError
    ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
    : 'border-slate-300 focus:border-brand-500 focus:ring-brand-100'
}
