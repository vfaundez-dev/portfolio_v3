/**
 * Canonical Project category catalog.
 *
 * Adding an entry here automatically extends the allowed category IDs.
 */
export const PROJECT_CATEGORIES = [
  { id: "rpa", label: "RPA" },
  { id: "web-app", label: "Web App" },
  { id: "soporte", label: "Soporte" },
  { id: "api", label: "API" },
  { id: "automatizacion", label: "Automatización" },
  { id: "dashboard", label: "Dashboard" },
  { id: "landing-page", label: "Landing Page" },
  { id: "sitio-web", label: "Sitio Web" },
  { id: "tienda-virtual", label: "Tienda Virtual" },
] as const

export type ProjectCategoryId = (typeof PROJECT_CATEGORIES)[number]["id"]
