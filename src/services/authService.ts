/**
 * ============================================================================
 *  Servicio de autenticación (Firebase Authentication)
 * ============================================================================
 * Agrupa las operaciones de registro, inicio y cierre de sesión.
 *
 * Firebase Authentication guarda el correo y la contraseña (cifrada) en sus
 * propios servidores. Nuestra base de datos solo guarda el PERFIL del usuario
 * (ver `userService.ts`).
 */
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { auth } from '../config/firebase'
import { createUserProfile, getUserProfile, updateLastLogin } from './userService'

/** Datos necesarios para crear una cuenta. */
export interface RegisterData {
  displayName: string
  email: string
  password: string
}

/**
 * Registra un usuario nuevo en dos pasos:
 *  1. Crea la cuenta (correo + contraseña) en Firebase Authentication.
 *  2. Crea su documento de perfil en Firestore con rol "cliente".
 */
export async function registerUser({ displayName, email, password }: RegisterData): Promise<void> {
  const credential = await createUserWithEmailAndPassword(auth, email, password)
  // Guarda el nombre también dentro de Authentication (útil en otros servicios).
  await updateProfile(credential.user, { displayName })
  await createUserProfile(credential.user.uid, { email, displayName })
}

/**
 * Inicia sesión con correo y contraseña.
 *
 * Si el usuario fue creado manualmente desde la consola de Firebase, todavía
 * no tiene documento de perfil; en ese caso se crea en este momento.
 */
export async function loginUser(email: string, password: string): Promise<void> {
  const { user } = await signInWithEmailAndPassword(auth, email, password)
  const profile = await getUserProfile(user.uid)

  if (profile) {
    await updateLastLogin(user.uid)
  } else {
    await createUserProfile(user.uid, {
      email: user.email ?? email,
      displayName: user.displayName ?? email.split('@')[0],
    })
  }
}

/** Cierra la sesión del usuario actual. */
export async function logoutUser(): Promise<void> {
  await signOut(auth)
}
