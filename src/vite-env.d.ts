/// <reference types="vite/client" />

/**
 * Tipado de las variables de entorno que usa la aplicación.
 *
 * Vite solo expone al navegador las variables que empiezan con `VITE_`.
 * Se definen en el archivo `.env.local` (ver `.env.example`).
 */
interface ImportMetaEnv {
  readonly VITE_FIREBASE_API_KEY: string
  readonly VITE_FIREBASE_AUTH_DOMAIN: string
  readonly VITE_FIREBASE_PROJECT_ID: string
  readonly VITE_FIREBASE_STORAGE_BUCKET: string
  readonly VITE_FIREBASE_MESSAGING_SENDER_ID: string
  readonly VITE_FIREBASE_APP_ID: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
