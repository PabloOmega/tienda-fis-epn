import { isFirebaseConfigured } from './config/firebase'
import { AuthProvider } from './context/AuthProvider'
import { ToastProvider } from './context/ToastProvider'
import { HomePage } from './pages/HomePage'
import { SetupPage } from './pages/SetupPage'

/**
 * Componente raíz de la aplicación.
 *
 * - Si Firebase no está configurado, muestra instrucciones.
 * - Si lo está, envuelve la página con dos proveedores:
 *     ToastProvider -> notificaciones (`useToast()`).
 *     AuthProvider  -> sesión del usuario (`useAuth()`).
 */
export default function App() {
  if (!isFirebaseConfigured) return <SetupPage />

  return (
    <ToastProvider>
      <AuthProvider>
        <HomePage />
      </AuthProvider>
    </ToastProvider>
  )
}
