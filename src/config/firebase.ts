/**
 * ============================================================================
 *  Configuración de Firebase
 * ============================================================================
 * Firebase es una plataforma "Backend as a Service" (BaaS) de Google.
 * En lugar de programar nuestro propio servidor (por ejemplo con Java/Spring),
 * usamos servicios ya listos:
 *
 *  - Firebase Authentication -> registro e inicio de sesión de usuarios.
 *  - Cloud Firestore         -> base de datos NoSQL orientada a documentos.
 *
 * Este archivo se ejecuta UNA sola vez: crea la conexión con nuestro proyecto
 * de Firebase y exporta los objetos `auth` y `db` para que el resto de la
 * aplicación los reutilice.
 *
 * Los valores se leen de variables de entorno (archivo `.env.local`) para no
 * "quemar" la configuración dentro del código fuente.
 */
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const env = import.meta.env

/**
 * Indica si el archivo `.env.local` fue configurado.
 * Si es `false`, la app muestra una pantalla con instrucciones de configuración.
 */
export const isFirebaseConfigured = Boolean(
  env.VITE_FIREBASE_API_KEY && env.VITE_FIREBASE_PROJECT_ID,
)

/**
 * Objeto de configuración que entrega la consola de Firebase
 * (Configuración del proyecto -> Tus apps -> App web).
 *
 * Si faltan variables se usan valores de relleno ("demo-...") solo para que
 * la librería no lance un error al iniciar; en ese caso la app no se conecta.
 */
const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY || 'demo-api-key',
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || 'demo.firebaseapp.com',
  projectId: env.VITE_FIREBASE_PROJECT_ID || 'demo-project',
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID,
}

/** Instancia principal de Firebase (la "conexión" con nuestro proyecto). */
export const app = initializeApp(firebaseConfig)

/** Servicio de autenticación: login, registro, cierre de sesión. */
export const auth = getAuth(app)

/** Base de datos Firestore: colecciones `products` y `users`. */
export const db = getFirestore(app)
