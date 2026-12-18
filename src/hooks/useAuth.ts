import { useContext } from 'react'
import { AuthContext, type AuthContextValue } from '../context/authContext'

/**
 * Hook personalizado para leer la sesión actual desde cualquier componente.
 *
 * @example
 * const { profile, isAdmin } = useAuth()
 *
 * @throws Si se usa fuera de `<AuthProvider>` (ayuda a detectar errores).
 */
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe usarse dentro de <AuthProvider>.')
  }
  return context
}
