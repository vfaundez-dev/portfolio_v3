/**
 * Prerender del portfolio.
 *
 * Se ejecuta después de `vite build` (cliente) y de
 * `vite build --ssr src/entry-server.tsx`. Lee el `dist/index.html` generado
 * por Vite, inyecta el marcado SSR en `#root` y marca el contenedor con
 * `data-prerendered="true"` para que el cliente hidrate en lugar de volver a
 * montar. Si algo no cuadra, el build falla con un mensaje explícito.
 */

import { access, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { render } from "../dist-ssr/entry-server.js"

const EMPTY_ROOT = /<div id="root"><\/div>/
const ASSET_REFERENCE = /(?:src|href)="(\/assets\/[^"]+)"/g
const EXPECTED_SECTIONS = [
  "inicio",
  "perfil",
  "proyectos",
  "habilidades",
  "contacto",
]

const projectRoot = fileURLToPath(new URL("..", import.meta.url))
const indexPath = path.join(projectRoot, "dist", "index.html")

function fail(message) {
  console.error(`[prerender] ${message}`)
  process.exit(1)
}

let template

try {
  template = await readFile(indexPath, "utf8")
} catch {
  fail(
    `No se pudo leer ${indexPath}. Ejecuta "vite build" antes del prerender.`,
  )
}

if (!EMPTY_ROOT.test(template)) {
  fail('No se encontró el contenedor vacío <div id="root"></div>.')
}

let appHtml

try {
  appHtml = render()
} catch (error) {
  fail(`El renderizado SSR falló: ${error instanceof Error ? error.stack : error}`)
}

if (typeof appHtml !== "string" || appHtml.trim().length === 0) {
  fail("El renderizado SSR devolvió HTML vacío.")
}

const missingSections = EXPECTED_SECTIONS.filter(
  (section) => !appHtml.includes(`id="${section}"`),
)

if (missingSections.length > 0) {
  fail(
    `El marcado SSR no contiene las secciones esperadas: ${missingSections.join(", ")}.`,
  )
}

const html = template.replace(
  EMPTY_ROOT,
  () => `<div id="root" data-prerendered="true">${appHtml}</div>`,
)

const referencedAssets = [
  ...new Set(
    Array.from(html.matchAll(ASSET_REFERENCE), (match) => match[1]),
  ),
]

const missing = []

for (const asset of referencedAssets) {
  try {
    await access(path.join(projectRoot, "dist", asset.replace(/^\//, "")))
  } catch {
    missing.push(asset)
  }
}

if (missing.length > 0) {
  fail(`Assets referenciados inexistentes: ${missing.join(", ")}`)
}

await writeFile(indexPath, html, "utf8")

console.log(
  `[prerender] HTML generado: ${appHtml.length} caracteres de marcado SSR, ` +
    `${referencedAssets.length} assets verificados.`,
)
