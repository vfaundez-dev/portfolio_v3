import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"

import App from "@/App"

import "@/styles/globals.css"

const rootElement = document.getElementById("root")

if (!rootElement) {
  throw new Error('No se encontró el elemento raíz "#root" en index.html')
}

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

/*
 * Producción: `dist/index.html` llega con el marcado del prerender y el
 * contenedor marcado con `data-prerendered`. Desarrollo o builds sin
 * prerender: el contenedor está vacío y se monta desde cero.
 */
const isPrerendered =
  rootElement.dataset.prerendered === "true" &&
  rootElement.firstElementChild !== null

if (isPrerendered) {
  hydrateRoot(rootElement, app)
} else {
  createRoot(rootElement).render(app)
}
