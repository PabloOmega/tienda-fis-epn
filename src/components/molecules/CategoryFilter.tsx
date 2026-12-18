import { cn } from '../../utils/cn'

interface CategoryFilterProps {
  /** Categorías a mostrar como botones. */
  categories: readonly string[]
  /** Categoría seleccionada; cadena vacía = "Todas". */
  selected: string
  onSelect: (category: string) => void
}

/**
 * MOLÉCULA: CategoryFilter
 * Grupo de botones tipo "píldora" para filtrar el catálogo por categoría.
 */
export function CategoryFilter({ categories, selected, onSelect }: CategoryFilterProps) {
  const options = ['', ...categories]

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
      {options.map((category) => {
        const isActive = category === selected
        return (
          <button
            key={category || 'todas'}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(category)}
            className={cn(
              'cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
              isActive
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50',
            )}
          >
            {category || 'Todas'}
          </button>
        )
      })}
    </div>
  )
}
