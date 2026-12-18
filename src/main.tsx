/**
 * Punto de entrada de la aplicación.
 * React toma el <div id="root"> de `index.html` y dibuja dentro el
 * componente <App />. `StrictMode` activa verificaciones extra en desarrollo.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
