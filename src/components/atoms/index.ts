/**
 * ÁTOMOS
 * Son los bloques más pequeños de la interfaz: no se pueden dividir sin
 * perder su significado (un botón, un input, una etiqueta, un ícono).
 * No conocen la lógica del negocio: solo reciben props y se dibujan.
 *
 * Este archivo "barril" (barrel) permite importar varios átomos en una línea:
 *   import { Button, Input } from '../atoms'
 */
export { Alert } from './Alert'
export { Badge } from './Badge'
export { Button } from './Button'
export { IconButton } from './IconButton'
export { CartIcon, CloseIcon, MinusIcon, PlusIcon, TrashIcon } from './icons'
export { Input } from './Input'
export { Label } from './Label'
export { Logo, COMPANY_NAME } from './Logo'
export { ProductImage } from './ProductImage'
export { Select } from './Select'
export { Spinner } from './Spinner'
export { StockBadge } from './StockBadge'
export { Textarea } from './Textarea'
