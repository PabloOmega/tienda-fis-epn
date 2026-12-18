/**
 * ============================================================================
 *  Servicio de usuarios (colección `users` de Firestore)
 * ============================================================================
 * Cada usuario registrado tiene un documento en `users/{uid}` con su perfil.
 * Ejemplo de documento:
 *
 *   users/
 *     └── Xa12bC...   <- id del documento = uid de Firebase Authentication
 *           ├── uid: "Xa12bC..."
 *           ├── email: "ana@epn.edu.ec"
 *           ├── displayName: "Ana"
 *           ├── role: "cliente"
 *           ├── createdAt: <Timestamp>
 *           └── lastLoginAt: <Timestamp>
 *
 * NUNCA se guarda la contraseña: de eso se encarga Firebase Authentication.
 */
import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Unsubscribe,
} from 'firebase/firestore'
import { db } from '../config/firebase'
import type { UserProfile, UserRole } from '../types/user'

/** Nombre de la colección en Firestore. */
const USERS_COLLECTION = 'users'

/** Rol que reciben todos los usuarios nuevos. El admin se asigna desde la consola. */
const DEFAULT_ROLE: UserRole = 'cliente'

/**
 * Crea el documento de perfil de un usuario recién registrado.
 *
 * Se usa `setDoc` (y no `addDoc`) porque queremos elegir nosotros el id del
 * documento: el `uid` del usuario autenticado.
 *
 * @param uid   Identificador del usuario en Firebase Authentication.
 * @param data  Correo y nombre a mostrar.
 */
export async function createUserProfile(
  uid: string,
  data: { email: string; displayName: string },
): Promise<void> {
  await setDoc(doc(db, USERS_COLLECTION, uid), {
    uid,
    email: data.email,
    displayName: data.displayName,
    role: DEFAULT_ROLE,
    // serverTimestamp(): la fecha la pone el servidor, no el reloj del navegador.
    createdAt: serverTimestamp(),
    lastLoginAt: serverTimestamp(),
  })
}

/**
 * Lee UNA vez el perfil de un usuario.
 * @returns El perfil, o `null` si el documento no existe.
 */
export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const snapshot = await getDoc(doc(db, USERS_COLLECTION, uid))
  if (!snapshot.exists()) return null
  return { ...(snapshot.data() as Omit<UserProfile, 'uid'>), uid: snapshot.id }
}

/**
 * Escucha EN TIEMPO REAL los cambios del perfil de un usuario.
 *
 * `onSnapshot` es una de las grandes ventajas de Firestore: cada vez que el
 * documento cambia (por ejemplo, cuando en la consola cambiamos el rol a
 * "admin"), se ejecuta `onChange` automáticamente, sin recargar la página.
 *
 * @returns Función para dejar de escuchar (se llama al desmontar el componente).
 */
export function subscribeToUserProfile(
  uid: string,
  onChange: (profile: UserProfile | null) => void,
  onError?: (error: Error) => void,
): Unsubscribe {
  return onSnapshot(
    doc(db, USERS_COLLECTION, uid),
    (snapshot) => {
      onChange(
        snapshot.exists()
          ? { ...(snapshot.data() as Omit<UserProfile, 'uid'>), uid: snapshot.id }
          : null,
      )
    },
    onError,
  )
}

/** Registra la fecha y hora del último inicio de sesión. */
export async function updateLastLogin(uid: string): Promise<void> {
  await updateDoc(doc(db, USERS_COLLECTION, uid), { lastLoginAt: serverTimestamp() })
}
