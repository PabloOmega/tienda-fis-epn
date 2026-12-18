import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * Configuración de Vite (herramienta que compila y sirve el proyecto).
 *  - react():       soporte para JSX/TSX y recarga en caliente.
 *  - tailwindcss(): procesa las clases de Tailwind CSS.
 * https://vite.dev/config/
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // El SDK de Firebase (Auth + Firestore) ocupa ~600 kB; subimos el límite
    // del aviso para que no aparezca en cada `npm run build`.
    chunkSizeWarningLimit: 1000,
  },
})
