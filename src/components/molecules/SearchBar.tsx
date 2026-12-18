import { Input } from '../atoms'

interface SearchBarProps {
  /** Texto actual de la búsqueda (componente "controlado"). */
  value: string
  /** Se ejecuta cada vez que el usuario escribe. */
  onChange: (value: string) => void
  placeholder?: string
}

/**
 * MOLÉCULA: SearchBar
 * Input + ícono de lupa. Es un componente CONTROLADO: no guarda su propio
 * estado, el padre le entrega `value` y recibe los cambios por `onChange`.
 */
export function SearchBar({ value, onChange, placeholder = 'Buscar...' }: SearchBarProps) {
  return (
    <div className="relative w-full">
      <svg
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"
      >
        <path
          fillRule="evenodd"
          d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.45 4.39l3.08 3.08a.75.75 0 1 1-1.06 1.06l-3.08-3.08A7 7 0 0 1 2 9Z"
          clipRule="evenodd"
        />
      </svg>
      <Input
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="pl-9"
      />
    </div>
  )
}
