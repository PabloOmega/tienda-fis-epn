import { useState, type ChangeEvent, type FormEvent } from 'react'
import { PRODUCT_CATEGORIES } from '../../constants/categories'
import type { Product, ProductInput } from '../../types/product'
import { getErrorMessage } from '../../utils/firebaseErrors'
import { Alert, Button, Input, Select, Textarea } from '../atoms'
import { FormField } from '../molecules'

/**
 * Valores del formulario. Precio y stock se guardan como TEXTO mientras el
 * usuario escribe (así lo entregan los <input>); se convierten a número
 * al guardar.
 */
interface ProductFormValues {
  name: string
  description: string
  price: string
  stock: string
  category: string
  imageUrl: string
}

/** Un mensaje de error opcional por cada campo. */
type ProductFormErrors = Partial<Record<keyof ProductFormValues, string>>

interface ProductFormProps {
  /** Producto a editar. Si es `null`, el formulario crea uno nuevo. */
  product: Product | null
  /** Guarda en Firestore. Si lanza un error, el formulario lo muestra. */
  onSubmit: (input: ProductInput) => Promise<void>
  onCancel: () => void
}

/** Convierte un producto (o nada) en los valores iniciales del formulario. */
function toFormValues(product: Product | null): ProductFormValues {
  return {
    name: product?.name ?? '',
    description: product?.description ?? '',
    price: product ? String(product.price) : '',
    stock: product ? String(product.stock) : '',
    category: product?.category ?? '',
    imageUrl: product?.imageUrl ?? '',
  }
}

/**
 * Reglas de validación del lado del cliente.
 * (Las reglas de seguridad de Firestore vuelven a validar en el servidor.)
 */
function validate(values: ProductFormValues): ProductFormErrors {
  const errors: ProductFormErrors = {}
  const price = Number(values.price)
  const stock = Number(values.stock)

  if (values.name.trim().length < 3) errors.name = 'El nombre debe tener al menos 3 caracteres.'
  if (!values.description.trim()) errors.description = 'Escribe una descripción.'
  if (values.price === '' || Number.isNaN(price) || price <= 0)
    errors.price = 'Ingresa un precio mayor a 0.'
  if (values.stock === '' || !Number.isInteger(stock) || stock < 0)
    errors.stock = 'El stock debe ser un número entero (0 o más).'
  if (!values.category) errors.category = 'Selecciona una categoría.'
  if (values.imageUrl && !/^https?:\/\/.+/i.test(values.imageUrl.trim()))
    errors.imageUrl = 'La URL debe empezar con http:// o https://'

  return errors
}

/**
 * ORGANISMO: ProductForm
 * Formulario para CREAR o EDITAR un producto (la "C" y la "U" del CRUD).
 */
export function ProductForm({ product, onSubmit, onCancel }: ProductFormProps) {
  const [values, setValues] = useState<ProductFormValues>(() => toFormValues(product))
  const [errors, setErrors] = useState<ProductFormErrors>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  /**
   * Un solo manejador para todos los campos: usa el atributo `name` del
   * input para saber qué propiedad actualizar.
   */
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validationErrors = validate(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setSubmitting(true)
    setSubmitError(null)
    try {
      await onSubmit({
        name: values.name.trim(),
        description: values.description.trim(),
        price: Number(values.price),
        stock: Number(values.stock),
        category: values.category,
        imageUrl: values.imageUrl.trim(),
      })
    } catch (err) {
      setSubmitError(getErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <FormField id="name" label="Nombre" required error={errors.name}>
        <Input id="name" name="name" value={values.name} onChange={handleChange} hasError={!!errors.name} />
      </FormField>

      <FormField id="description" label="Descripción" required error={errors.description}>
        <Textarea
          id="description"
          name="description"
          value={values.description}
          onChange={handleChange}
          hasError={!!errors.description}
        />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="price" label="Precio (USD)" required error={errors.price}>
          <Input
            id="price"
            name="price"
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={values.price}
            onChange={handleChange}
            hasError={!!errors.price}
          />
        </FormField>

        <FormField id="stock" label="Stock" required error={errors.stock}>
          <Input
            id="stock"
            name="stock"
            type="number"
            min="0"
            step="1"
            inputMode="numeric"
            value={values.stock}
            onChange={handleChange}
            hasError={!!errors.stock}
          />
        </FormField>
      </div>

      <FormField id="category" label="Categoría" required error={errors.category}>
        <Select
          id="category"
          name="category"
          options={PRODUCT_CATEGORIES}
          placeholder="Selecciona..."
          value={values.category}
          onChange={handleChange}
          hasError={!!errors.category}
        />
      </FormField>

      <FormField
        id="imageUrl"
        label="URL de la imagen"
        error={errors.imageUrl}
        hint="Opcional. Pega el enlace de una imagen pública."
      >
        <Input
          id="imageUrl"
          name="imageUrl"
          type="url"
          placeholder="https://..."
          value={values.imageUrl}
          onChange={handleChange}
          hasError={!!errors.imageUrl}
        />
      </FormField>

      {submitError && <Alert tone="error">{submitError}</Alert>}

      <div className="flex justify-end gap-3 pt-2">
        <Button variant="secondary" onClick={onCancel} disabled={submitting}>
          Cancelar
        </Button>
        <Button type="submit" isLoading={submitting}>
          {product ? 'Guardar cambios' : 'Crear producto'}
        </Button>
      </div>
    </form>
  )
}
