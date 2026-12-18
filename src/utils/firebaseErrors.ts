import { FirebaseError } from 'firebase/app'

/**
 * Traducción de los códigos de error de Firebase a mensajes en español
 * que el usuario final pueda entender.
 *
 * Firebase lanza errores con un `code` como "auth/invalid-credential".
 * Mostrar ese código directamente no es amigable, por eso lo traducimos.
 */
const ERROR_MESSAGES: Record<string, string> = {
  // --- Firebase Authentication ---
  'auth/invalid-credential': 'Correo o contraseña incorrectos.',
  'auth/user-not-found': 'Correo o contraseña incorrectos.',
  'auth/wrong-password': 'Correo o contraseña incorrectos.',
  'auth/invalid-email': 'El correo electrónico no es válido.',
  'auth/email-already-in-use': 'Ya existe una cuenta con ese correo.',
  'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
  'auth/too-many-requests': 'Demasiados intentos. Espera un momento e inténtalo de nuevo.',
  'auth/network-request-failed': 'Sin conexión. Revisa tu internet.',
  'auth/operation-not-allowed':
    'El inicio de sesión con correo no está habilitado en la consola de Firebase.',
  'auth/invalid-api-key': 'La API key de Firebase no es válida. Revisa el archivo .env.local.',
  // --- Cloud Firestore ---
  'permission-denied': 'No tienes permisos para realizar esta acción.',
  unavailable: 'El servicio no está disponible. Revisa tu conexión.',
  'not-found': 'El registro ya no existe.',
}

/**
 * Obtiene un mensaje legible a partir de cualquier error.
 * @param error Error capturado en un bloque `try/catch`.
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError) {
    return ERROR_MESSAGES[error.code] ?? `Error inesperado (${error.code}).`
  }
  if (error instanceof Error) return error.message
  return 'Ocurrió un error inesperado.'
}
