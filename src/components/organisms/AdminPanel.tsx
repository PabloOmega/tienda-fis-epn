import { useMemo, useState } from 'react'
import { SAMPLE_PRODUCTS } from '../../data/sampleProducts'
import {
  createManyProducts,
  createProduct,
  deleteProduct,
  updateProduct,
} from '../../services/productService'
import type { Product, ProductInput } from '../../types/product'
import { getErrorMessage } from '../../utils/firebaseErrors'
import { formatPrice } from '../../utils/format'
import { Alert, Button, Spinner } from '../atoms'
import { ConfirmDialog, Modal, StatCard } from '../molecules'
import { ProductForm } from './ProductForm'
import { ProductTable } from './ProductTable'

interface AdminPanelProps {
  products: Product[]
  loading: boolean
}

/** Mensaje temporal que se muestra después de cada operación. */
interface Notice {
  tone: 'success' | 'error'
  text: string
}

/**
 * ORGANISMO: AdminPanel
 * Panel CRUD que SOLO se muestra cuando el usuario tiene rol "admin".
 *
 * Coordina: la tabla de productos, el modal con el formulario de
 * creación/edición y el diálogo de confirmación para eliminar.
 *
 * Nota: ocultar el panel en la interfaz NO es seguridad suficiente.
 * La verdadera protección está en las reglas de Firestore
 * (`firestore.rules`), que rechazan escrituras de usuarios no admin.
 */
export function AdminPanel({ products, loading }: AdminPanelProps) {
  // ¿Está abierto el formulario? ¿Qué producto se edita? (null = nuevo)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  // Producto pendiente de confirmar su eliminación.
  const [productToDelete, setProductToDelete] = useState<Product | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [seeding, setSeeding] = useState(false)
  const [notice, setNotice] = useState<Notice | null>(null)

  /** Indicadores rápidos del inventario. */
  const stats = useMemo(() => {
    const totalStock = products.reduce((sum, p) => sum + p.stock, 0)
    const inventoryValue = products.reduce((sum, p) => sum + p.price * p.stock, 0)
    const outOfStock = products.filter((p) => p.stock === 0).length
    return { totalStock, inventoryValue, outOfStock }
  }, [products])

  const openCreateForm = () => {
    setEditingProduct(null)
    setIsFormOpen(true)
  }

  const openEditForm = (product: Product) => {
    setEditingProduct(product)
    setIsFormOpen(true)
  }

  const closeForm = () => setIsFormOpen(false)

  /**
   * Guarda el formulario: si hay un producto en edición se actualiza (UPDATE),
   * si no, se crea uno nuevo (CREATE). Los errores se propagan al formulario.
   */
  const handleSave = async (input: ProductInput) => {
    if (editingProduct) {
      await updateProduct(editingProduct.id, input)
      setNotice({ tone: 'success', text: `"${input.name}" se actualizó correctamente.` })
    } else {
      await createProduct(input)
      setNotice({ tone: 'success', text: `"${input.name}" se creó correctamente.` })
    }
    setIsFormOpen(false)
  }

  /** Elimina el producto confirmado (DELETE). */
  const handleConfirmDelete = async () => {
    if (!productToDelete) return
    setDeleting(true)
    try {
      await deleteProduct(productToDelete.id)
      setNotice({ tone: 'success', text: `"${productToDelete.name}" se eliminó.` })
    } catch (err) {
      setNotice({ tone: 'error', text: getErrorMessage(err) })
    } finally {
      setDeleting(false)
      setProductToDelete(null)
    }
  }

  /** Inserta los productos de ejemplo (útil para la primera clase). */
  const handleSeed = async () => {
    setSeeding(true)
    try {
      await createManyProducts(SAMPLE_PRODUCTS)
      setNotice({ tone: 'success', text: `Se cargaron ${SAMPLE_PRODUCTS.length} productos de ejemplo.` })
    } catch (err) {
      setNotice({ tone: 'error', text: getErrorMessage(err) })
    } finally {
      setSeeding(false)
    }
  }

  return (
    <section id="admin" className="scroll-mt-16 border-b border-slate-200 bg-slate-100/70">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-brand-600">Modo administrador</p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Gestión de productos</h2>
          </div>
          <Button onClick={openCreateForm}>+ Nuevo producto</Button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatCard label="Productos" value={String(products.length)} />
          <StatCard label="Unidades en stock" value={String(stats.totalStock)} />
          <StatCard label="Valor del inventario" value={formatPrice(stats.inventoryValue)} />
          <StatCard label="Agotados" value={String(stats.outOfStock)} />
        </div>

        {notice && (
          <Alert tone={notice.tone} className="mt-6 flex items-center justify-between gap-4">
            <span>{notice.text}</span>
            <button
              type="button"
              className="cursor-pointer text-xs font-semibold underline"
              onClick={() => setNotice(null)}
            >
              Cerrar
            </button>
          </Alert>
        )}

        <div className="mt-6">
          {loading ? (
            <div className="flex justify-center py-10 text-brand-600">
              <Spinner />
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="text-slate-600">La colección <code>products</code> está vacía.</p>
              <Button variant="secondary" className="mt-4" onClick={handleSeed} isLoading={seeding}>
                Cargar productos de ejemplo
              </Button>
            </div>
          ) : (
            <ProductTable products={products} onEdit={openEditForm} onDelete={setProductToDelete} />
          )}
        </div>
      </div>

      <Modal
        isOpen={isFormOpen}
        onClose={closeForm}
        title={editingProduct ? 'Editar producto' : 'Nuevo producto'}
      >
        {/* `key` reinicia el formulario al cambiar de producto. */}
        <ProductForm
          key={editingProduct?.id ?? 'nuevo'}
          product={editingProduct}
          onSubmit={handleSave}
          onCancel={closeForm}
        />
      </Modal>

      <ConfirmDialog
        isOpen={productToDelete !== null}
        title="Eliminar producto"
        message={`¿Seguro que deseas eliminar "${productToDelete?.name ?? ''}"? Esta acción no se puede deshacer.`}
        confirmLabel="Eliminar"
        isLoading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setProductToDelete(null)}
      />
    </section>
  )
}
