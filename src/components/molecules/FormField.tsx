import type { ReactNode } from 'react'
import { Label } from '../atoms'

interface FormFieldProps {
  /** id del input interno; conecta la etiqueta con el campo. */
  id: string
  /** Texto de la etiqueta. */
  label: string
  /** Mensaje de error de validación (si existe se muestra en rojo). */
  error?: string
  /** Texto de ayuda opcional bajo el campo. */
  hint?: string
  required?: boolean
  /** El campo en sí: un <Input>, <Select> o <Textarea>. */
  children: ReactNode
}

/**
 * MOLÉCULA: FormField
 * Combina varios átomos (Label + campo + mensaje) en una unidad reutilizable.
 * Así todos los formularios muestran etiquetas y errores de la misma forma.
 *
 * @example
 * <FormField id="email" label="Correo" error={errors.email}>
 *   <Input id="email" type="email" ... />
 * </FormField>
 */
export function FormField({ id, label, error, hint, required, children }: FormFieldProps) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-xs text-red-600">
          {error}
        </p>
      ) : (
        hint && <p className="text-xs text-slate-500">{hint}</p>
      )}
    </div>
  )
}
