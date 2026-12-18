import type { Product } from '../../types/product'
import { formatDate, formatPrice } from '../../utils/format'
import { Badge, Button, CartIcon, PlusIcon, ProductImage, StockBadge } from '../atoms'

interface ProductDetailProps {
  product: Product
  /** Unidades de este producto que el usuario ya tiene en su carrito. */
  inCartQuantity: number
  /** Se ejecuta al pulsar "Agregar al carrito". */
  onAddToCart: (product: Product) => void
}

/**
 * ORGANISMO: ProductDetail
 * Vista completa de un producto, pensada para mostrarse dentro de un Modal:
 *  - Imagen grande (con zoom suave al pasar el mouse).
 *  - Toda la información: categoría, nombre, descripción completa, precio,
 *    stock, código y fechas.
 *  - Botón "Agregar al carrito".
 *
 * En pantallas pequeñas la imagen va arriba; desde `md` se muestra en dos
 * columnas (imagen | información) gracias a `md:grid-cols-2`.
 */
export function ProductDetail({ product, inCartQuantity, onAddToCart }: ProductDetailProps) {
  const { id, name, description, price, stock, category, imageUrl, createdAt, updatedAt } = product
  const updated = formatDate(updatedAt)
  const created = formatDate(createdAt)

  return (
    <div className="grid gap-6 md:grid-cols-2 md:gap-8">
      {/* Imagen: overflow-hidden recorta el zoom (scale) dentro del recuadro. */}
      <div className="group overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-200">
        <ProductImage
          src={imageUrl}
          alt={name}
          className="aspect-square h-full w-full text-6xl transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Información */}
      <div className="flex flex-col">
        <div className="flex flex-wrap items-center gap-2 pr-8">
          <Badge tone="brand">{category}</Badge>
          <StockBadge stock={stock} />
        </div>

        <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{name}</h2>
        <p className="mt-3 text-3xl font-extrabold text-slate-900">{formatPrice(price)}</p>
        <p className="text-xs text-slate-500">Precio por unidad, impuestos incluidos.</p>

        <h3 className="mt-6 text-sm font-semibold text-slate-900">Descripción</h3>
        <p className="mt-1 text-sm leading-relaxed whitespace-pre-line text-slate-600">{description}</p>

        {/* Lista de definiciones (<dl>): pares "dato: valor". */}
        <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 rounded-xl bg-slate-50 p-4 text-sm">
          <div>
            <dt className="text-slate-500">Disponibles</dt>
            <dd className="font-semibold text-slate-900">
              {stock > 0 ? `${stock} ${stock === 1 ? 'unidad' : 'unidades'}` : 'Agotado'}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500">Categoría</dt>
            <dd className="font-semibold text-slate-900">{category}</dd>
          </div>
          {updated && (
            <div>
              <dt className="text-slate-500">Actualizado</dt>
              <dd className="font-semibold text-slate-900">{updated}</dd>
            </div>
          )}
          {created && (
            <div>
              <dt className="text-slate-500">Publicado</dt>
              <dd className="font-semibold text-slate-900">{created}</dd>
            </div>
          )}
          <div className="col-span-2">
            <dt className="text-slate-500">Código</dt>
            <dd className="font-mono text-xs break-all text-slate-700">{id}</dd>
          </div>
        </dl>

        <div className="mt-6 md:mt-auto md:pt-6">
          {inCartQuantity > 0 && (
            <p className="mb-2 flex items-center gap-1.5 text-sm text-brand-700">
              <CartIcon className="size-4" />
              Tienes {inCartQuantity} {inCartQuantity === 1 ? 'unidad' : 'unidades'} en tu carrito.
            </p>
          )}
          <Button size="lg" className="w-full" onClick={() => onAddToCart(product)}>
            <PlusIcon />
            Agregar al carrito
          </Button>
        </div>
      </div>
    </div>
  )
}
