import { useMemo, useState } from 'react'
import { PRODUCT_CATEGORIES } from '../../constants/categories'
import type { Product } from '../../types/product'
import { Alert, Spinner } from '../atoms'
import { CategoryFilter, ProductCard, SearchBar } from '../molecules'

interface ProductCatalogProps {
  products: Product[]
  loading: boolean
  error: string | null
  /** Se ejecuta al pulsar "+" en una tarjeta. */
  onAddToCart: (product: Product) => void
  /** Se ejecuta al pulsar una tarjeta (abrir su detalle). */
  onOpenProduct: (product: Product) => void
}

/**
 * ORGANISMO: ProductCatalog
 * Catálogo público (lo ve cualquier visitante, con o sin sesión).
 * Permite buscar por nombre y filtrar por categoría.
 *
 * El filtrado se hace en el NAVEGADOR sobre la lista ya descargada; para
 * catálogos pequeños es suficiente y evita consultas extra a Firestore.
 */
export function ProductCatalog({
  products,
  loading,
  error,
  onAddToCart,
  onOpenProduct,
}: ProductCatalogProps) {
  // Estado local: solo este componente necesita saber qué se está buscando.
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')

  /*
   * useMemo recalcula la lista filtrada solo cuando cambian `products`,
   * `search` o `category`, y no en cada render.
   */
  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = !category || product.category === category
      const matchesSearch =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term)
      return matchesCategory && matchesSearch
    })
  }, [products, search, category])

  return (
    <section id="catalogo" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Catálogo de productos</h2>
          <p className="mt-2 text-slate-600">Precios en dólares, impuestos incluidos.</p>
        </div>
        <div className="w-full md:max-w-xs">
          <SearchBar value={search} onChange={setSearch} placeholder="Buscar productos..." />
        </div>
      </div>

      <div className="mt-6">
        <CategoryFilter categories={PRODUCT_CATEGORIES} selected={category} onSelect={setCategory} />
      </div>

      <div className="mt-8">
        {loading ? (
          <div className="flex justify-center py-20 text-brand-600">
            <Spinner size="lg" />
          </div>
        ) : error ? (
          <Alert tone="error">No se pudo cargar el catálogo: {error}</Alert>
        ) : filteredProducts.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-300 py-16 text-center text-slate-500">
            {products.length === 0
              ? 'Aún no hay productos publicados.'
              : 'Ningún producto coincide con tu búsqueda.'}
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* `key` ayuda a React a identificar cada elemento de la lista. */}
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpen={onOpenProduct}
                onAdd={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
