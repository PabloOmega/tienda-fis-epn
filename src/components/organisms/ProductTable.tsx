import type { Product } from '../../types/product'
import { formatPrice } from '../../utils/format'
import { Badge, Button, ProductImage } from '../atoms'

interface ProductTableProps {
  products: Product[]
  onEdit: (product: Product) => void
  onDelete: (product: Product) => void
}

/**
 * ORGANISMO: ProductTable
 * Tabla de administración con todos los productos y las acciones
 * Editar / Eliminar (la "R", "U" y "D" del CRUD).
 */
export function ProductTable({ products, onEdit, onDelete }: ProductTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl bg-white ring-1 ring-slate-200">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50 text-left text-xs font-semibold tracking-wide text-slate-500 uppercase">
          <tr>
            <th scope="col" className="px-4 py-3">Producto</th>
            <th scope="col" className="px-4 py-3">Categoría</th>
            <th scope="col" className="px-4 py-3 text-right">Precio</th>
            <th scope="col" className="px-4 py-3 text-right">Stock</th>
            <th scope="col" className="px-4 py-3 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-slate-50">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <ProductImage
                    src={product.imageUrl}
                    alt={product.name}
                    className="size-10 shrink-0 rounded-md text-base"
                  />
                  <span className="font-medium text-slate-900">{product.name}</span>
                </div>
              </td>
              <td className="px-4 py-3">
                <Badge>{product.category}</Badge>
              </td>
              <td className="px-4 py-3 text-right font-medium text-slate-900">
                {formatPrice(product.price)}
              </td>
              <td className={`px-4 py-3 text-right ${product.stock === 0 ? 'font-semibold text-red-600' : 'text-slate-700'}`}>
                {product.stock}
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-2">
                  <Button variant="secondary" size="sm" onClick={() => onEdit(product)}>
                    Editar
                  </Button>
                  {/* variant="danger": botón rojo para la acción destructiva. */}
                  <Button variant="danger" size="sm" onClick={() => onDelete(product)}>
                    Eliminar
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
