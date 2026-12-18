import { useState, type FormEvent } from 'react'
import { loginUser, registerUser } from '../../services/authService'
import { getErrorMessage } from '../../utils/firebaseErrors'
import { Alert, Button, Input } from '../atoms'
import { FormField } from '../molecules'

/** El mismo formulario sirve para iniciar sesión o para registrarse. */
type AuthMode = 'login' | 'register'

interface AuthFormProps {
  /** Se ejecuta cuando el login o el registro terminan con éxito. */
  onSuccess: () => void
  /**
   * Mensaje opcional que explica POR QUÉ se pide iniciar sesión
   * (por ejemplo, al intentar usar el carrito sin una cuenta).
   */
  notice?: string
}

/**
 * ORGANISMO: AuthForm
 * Formulario de inicio de sesión / registro conectado a Firebase
 * Authentication.
 *
 * Los usuarios nuevos se registran como "cliente". Para convertir a alguien
 * en administrador se cambia el campo `role` a "admin" en la consola de
 * Firestore (colección `users`).
 */
export function AuthForm({ onSuccess, notice }: AuthFormProps) {
  const [mode, setMode] = useState<AuthMode>('login')
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const isRegister = mode === 'register'

  /** Cambia entre "Iniciar sesión" y "Crear cuenta" limpiando el error. */
  const toggleMode = () => {
    setMode(isRegister ? 'login' : 'register')
    setError(null)
  }

  /**
   * Envía el formulario.
   * `event.preventDefault()` evita que el navegador recargue la página
   * (comportamiento por defecto de un <form> en HTML).
   */
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    if (isRegister && displayName.trim().length < 2) {
      setError('Escribe tu nombre (mínimo 2 caracteres).')
      return
    }

    setSubmitting(true)
    try {
      if (isRegister) {
        await registerUser({ displayName: displayName.trim(), email: email.trim(), password })
      } else {
        await loginUser(email.trim(), password)
      }
      onSuccess()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      // `finally` se ejecuta siempre, haya error o no.
      setSubmitting(false)
    }
  }

  return (
    <div>
      {notice && (
        <Alert tone="info" className="mt-6 mb-5">
          {notice}
        </Alert>
      )}
      <h3 className="text-2xl font-bold text-slate-900">
        {isRegister ? 'Crea tu cuenta' : 'Bienvenido de nuevo'}
      </h3>
      <p className="mt-1 text-sm text-slate-600">
        {isRegister
          ? 'Regístrate para guardar tu perfil en la tienda.'
          : 'Ingresa con tu correo y contraseña.'}
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        {isRegister && (
          <FormField id="displayName" label="Nombre" required>
            <Input
              id="displayName"
              autoComplete="name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Ana Pérez"
            />
          </FormField>
        )}

        <FormField id="email" label="Correo electrónico" required>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ana@epn.edu.ec"
            required
          />
        </FormField>

        <FormField
          id="password"
          label="Contraseña"
          required
          hint={isRegister ? 'Mínimo 6 caracteres.' : undefined}
        >
          <Input
            id="password"
            type="password"
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </FormField>

        {error && <Alert tone="error">{error}</Alert>}

        <Button type="submit" className="w-full" size="lg" isLoading={submitting}>
          {isRegister ? 'Crear cuenta' : 'Iniciar sesión'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        {isRegister ? '¿Ya tienes cuenta?' : '¿No tienes cuenta?'}{' '}
        <button
          type="button"
          onClick={toggleMode}
          className="cursor-pointer font-semibold text-brand-600 hover:text-brand-700"
        >
          {isRegister ? 'Inicia sesión' : 'Regístrate'}
        </button>
      </p>
    </div>
  )
}
