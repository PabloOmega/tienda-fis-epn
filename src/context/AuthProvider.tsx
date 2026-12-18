import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { onAuthStateChanged, type User } from 'firebase/auth'
import { auth } from '../config/firebase'
import { subscribeToUserProfile } from '../services/userService'
import type { UserProfile } from '../types/user'
import { AuthContext, type AuthContextValue } from './authContext'

/**
 * Proveedor de autenticación.
 *
 * Envuelve a la aplicación (ver `App.tsx`) y se encarga de:
 *  1. Escuchar si el usuario inicia o cierra sesión (`onAuthStateChanged`).
 *  2. Cuando hay sesión, escuchar en tiempo real su perfil en Firestore
 *     para conocer su ROL (cliente / admin).
 *  3. Compartir esa información mediante `AuthContext`.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  /*
   * useEffect con dependencias vacías [] se ejecuta UNA vez al montar el
   * componente. La función que retorna (cleanup) se ejecuta al desmontarlo
   * y sirve para cancelar las suscripciones y evitar fugas de memoria.
   */
  useEffect(() => {
    let unsubscribeProfile: (() => void) | null = null

    const unsubscribeAuth = onAuthStateChanged(auth, (firebaseUser) => {
      // Si cambia el usuario, dejamos de escuchar el perfil anterior.
      unsubscribeProfile?.()
      unsubscribeProfile = null
      setUser(firebaseUser)

      if (!firebaseUser) {
        setProfile(null)
        setLoading(false)
        return
      }

      unsubscribeProfile = subscribeToUserProfile(
        firebaseUser.uid,
        (userProfile) => {
          setProfile(userProfile)
          setLoading(false)
        },
        () => {
          setProfile(null)
          setLoading(false)
        },
      )
    })

    return () => {
      unsubscribeProfile?.()
      unsubscribeAuth()
    }
  }, [])

  /*
   * useMemo evita crear un objeto nuevo en cada render; así los componentes
   * que usan el contexto solo se vuelven a dibujar cuando algo cambió.
   */
  const value = useMemo<AuthContextValue>(
    () => ({ user, profile, loading, isAdmin: profile?.role === 'admin' }),
    [user, profile, loading],
  )

  // En React 19 el propio contexto se puede usar como proveedor.
  return <AuthContext value={value}>{children}</AuthContext>
}
