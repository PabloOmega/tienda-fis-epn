import type { Product } from '../../types/product'
import { formatPrice } from '../../utils/format'
import { Badge, IconButton, PlusIcon, ProductImage, StockBadge } from '../atoms'

interface ProductCardProps {
  product: Product
  /** Se ejecuta al pulsar la tarjeta (abrir el detalle del producto). */
  onOpen: (product: Product) => void
  /** Se ejecuta al pulsar el botón "+" (agregar al carrito). */
  onAdd: (product: Product) => void
}

/**
 * MOLÉCULA: ProductCard
 * Tarjeta que el CLIENTE ve en el catálogo: imagen, categoría, nombre,
 * descripción, precio, disponibilidad y botón "+" para agregar al carrito.
 * Al pulsar cualquier parte de la tarjeta se abre el detalle del producto.
 *
 * Técnica "stretched button": un <button> invisible cubre TODA la tarjeta
 * (`absolute inset-0`) para abrir el detalle. El botón "+" queda por encima
 * (`relative z-10`), así cada clic va al botón correcto sin anidar botones
 * (HTML no permite un botón dentro de otro).
 *
 * La tarjeta NO decide qué pasa al abrir o agregar (validar stock, pedir
 * login...): solo avisa al padre. Así sigue siendo una pieza reutilizable.
 */
export function ProductCard({ product, onOpen, onAdd }: ProductCardProps) {
  const { name, description, price, stock, category, imageUrl } = product

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-brand-500">
      {/* Botón invisible que cubre la tarjeta completa: abre el detalle. */}
      <button
        type="button"
        onClick={() => onOpen(product)}
        aria-label={`Ver detalles de ${name}`}
        className="absolute inset-0 z-0 cursor-pointer focus:outline-none"
      />

      <ProductImage
        src={imageUrl}
        alt={name}
        className="aspect-[3/2] w-full transition group-hover:opacity-95"
      />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <Badge tone="brand" className="self-start">
          {category}
        </Badge>
        <h3 className="text-base font-semibold text-slate-900 group-hover:text-brand-700">{name}</h3>
        <p className="line-clamp-2 flex-1 text-sm text-slate-600">{description}</p>
        <div>
          <StockBadge stock={stock} />
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xl font-bold text-slate-900">{formatPrice(price)}</span>
          <IconButton
            label={`Agregar ${name} al carrito`}
            variant="primary"
            className="relative z-10"
            onClick={() => onAdd(product)}
          >
            <PlusIcon />
          </IconButton>
        </div>
      </div>
    </article>
  )
}
