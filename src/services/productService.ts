/**
 * ============================================================================
 *  Servicio de productos (colección `products` de Firestore)
 * ============================================================================
 * Aquí están las 4 operaciones del CRUD:
 *
 *   | CRUD   | SQL     | Firestore                    |
 *   |--------|---------|------------------------------|
 *   | Create | INSERT  | addDoc / setDoc              |
 *   | Read   | SELECT  | getDocs / onSnapshot         |
 *   | Update | UPDATE  | updateDoc                    |
 *   | Delete | DELETE  | deleteDoc                    |
 *
 * Los componentes de React NO hablan directamente con Firestore: llaman a
 * estas funciones. Así, si mañana cambiamos de base de datos, solo
 * modificamos este archivo (principio de separación de responsabilidades).
 */
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore'
import { db } from '../config/firebase'
import type { Product, ProductInput } from '../types/product'

/** Nombre de la colección en Firestore. */
const PRODUCTS_COLLECTION = 'products'

/** Referencia a la colección (equivale a "la tabla" en SQL). */
const productsRef = collection(db, PRODUCTS_COLLECTION)

/**
 * READ (en tiempo real): escucha todos los productos ordenados del más nuevo
 * al más antiguo.
 *
 * Equivalente aproximado en SQL:
 *   SELECT * FROM products ORDER BY createdAt DESC;
 *
 * La diferencia es que `onSnapshot` vuelve a ejecutar `onChange` cada vez
 * que alguien crea, edita o elimina un producto: el catálogo de TODOS los
 * clientes se actualiza solo.
 *
 * @returns Función para cancelar la suscripción.
 */
export function subscribeToProducts(
  onChange: (products: Product[]) => void,
  onError: (error: Error) => void,
): Unsubscribe {
  const productsQuery = query(productsRef, orderBy('createdAt', 'desc'))

  return onSnapshot(
    productsQuery,
    (snapshot) => {
      const products = snapshot.docs.map((document) => ({
        id: document.id,
        // 'estimate': mientras el servidor confirma la fecha, usa una estimada.
        ...(document.data({ serverTimestamps: 'estimate' }) as Omit<Product, 'id'>),
      }))
      onChange(products)
    },
    onError,
  )
}

/**
 * CREATE: agrega un producto nuevo. Firestore genera el id automáticamente.
 * @returns El id del documento creado.
 */
export async function createProduct(input: ProductInput): Promise<string> {
  const reference = await addDoc(productsRef, {
    ...input,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return reference.id
}

/**
 * UPDATE: modifica los campos de un producto existente.
 * `updateDoc` solo cambia los campos enviados; el resto se conserva.
 */
export async function updateProduct(id: string, input: ProductInput): Promise<void> {
  await updateDoc(doc(db, PRODUCTS_COLLECTION, id), {
    ...input,
    updatedAt: serverTimestamp(),
  })
}

/** DELETE: elimina un producto por su id. */
export async function deleteProduct(id: string): Promise<void> {
  await deleteDoc(doc(db, PRODUCTS_COLLECTION, id))
}

/**
 * Inserta varios productos en UNA sola operación atómica (batch).
 * Si una escritura falla, ninguna se guarda (similar a una transacción SQL).
 * Se usa para cargar los productos de ejemplo en clase.
 */
export async function createManyProducts(inputs: ProductInput[]): Promise<void> {
  const batch = writeBatch(db)
  inputs.forEach((input) => {
    batch.set(doc(productsRef), {
      ...input,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  })
  await batch.commit()
}
