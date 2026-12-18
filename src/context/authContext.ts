import { createContext } from 'react'
import type { User } from 'firebase/auth'
import type { UserProfile } from '../types/user'

/**
 * Información de sesión que se comparte con TODA la aplicación.
 */
export interface AuthContextValue {
  /** Usuario de Firebase Authentication (null si no hay sesión). */
  user: User | null
  /** Perfil guardado en Firestore (nombre, rol, fechas). */
  profile: UserProfile | null
  /** `true` mientras Firebase verifica si existe una sesión guardada. */
  loading: boolean
  /** Atajo: `true` si el perfil tiene rol "admin". */
  isAdmin: boolean
}

/**
 * Contexto de React para la autenticación.
 *
 * Un "contexto" evita pasar props de componente en componente
 * (prop drilling): cualquier componente puede leer la sesión con el hook
 * `useAuth()`. El valor real lo entrega `AuthProvider`.
 */
export const AuthContext = createContext<AuthContextValue | undefined>(undefined)
