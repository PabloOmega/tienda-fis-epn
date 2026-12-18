import type { ProductInput } from '../types/product'

/**
 * Productos de ejemplo para poblar la base de datos en clase.
 * El administrador puede cargarlos con el botón "Cargar productos de ejemplo"
 * cuando la colección `products` está vacía.
 *
 * Las imágenes provienen de picsum.photos (imágenes libres de prueba).
 */
export const SAMPLE_PRODUCTS: ProductInput[] = [
  {
    name: 'Laptop Ultrabook 14"',
    description: 'Procesador de 8 núcleos, 16 GB de RAM y 512 GB SSD. Ideal para programar.',
    price: 899.99,
    stock: 12,
    category: 'Tecnología',
    imageUrl: 'https://picsum.photos/seed/laptop-fis/600/400',
  },
  {
    name: 'Audífonos inalámbricos',
    description: 'Cancelación de ruido activa y 30 horas de batería.',
    price: 79.5,
    stock: 40,
    category: 'Tecnología',
    imageUrl: 'https://picsum.photos/seed/audio-fis/600/400',
  },
  {
    name: 'Cafetera de goteo',
    description: 'Capacidad para 12 tazas con temporizador programable.',
    price: 45,
    stock: 8,
    category: 'Hogar',
    imageUrl: 'https://picsum.photos/seed/coffee-fis/600/400',
  },
  {
    name: 'Chaqueta impermeable',
    description: 'Liviana, resistente al agua y con capucha ajustable.',
    price: 64.9,
    stock: 0,
    category: 'Ropa',
    imageUrl: 'https://picsum.photos/seed/jacket-fis/600/400',
  },
  {
    name: 'Café de altura 500 g',
    description: 'Café ecuatoriano tostado medio, cultivado sobre los 1.500 m.',
    price: 9.75,
    stock: 100,
    category: 'Alimentos',
    imageUrl: 'https://picsum.photos/seed/beans-fis/600/400',
  },
  {
    name: 'Balón de fútbol N.º 5',
    description: 'Cosido a máquina, apto para césped natural y sintético.',
    price: 24.99,
    stock: 25,
    category: 'Deportes',
    imageUrl: 'https://picsum.photos/seed/ball-fis/600/400',
  },
]
