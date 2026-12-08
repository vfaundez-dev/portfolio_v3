import { StrictMode } from "react"
import { renderToString } from "react-dom/server"

import App from "@/App"

/**
 * Entrada de build SSR.
 *
 * Se ejecuta únicamente en Node durante `vite build --ssr`; nunca se envía al
 * navegador. Devuelve el marcado completo de la aplicación para inyectarlo en
 * `dist/index.html` antes de hidratar.
 */
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
