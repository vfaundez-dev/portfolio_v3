import type { ProjectCategoryId } from "./project-categories"

export interface ProjectImage {
  src: string
  alt: string
}

export interface ProjectLinks {
  github: string | null
  demo: string | null
}

export interface Project {
  id: string
  title: string
  category: ProjectCategoryId
  featured: boolean
  description: string
  technologies: string[]
  image: ProjectImage | null
  links: ProjectLinks
}

/*
 * Temporary sample content. Identifiers, descriptions and links come from the
 * approved Projects preview and must be replaced with verified project
 * information before the portfolio is considered final.
 *
 * No real project image assets exist yet, so every image is null.
 */
export const PROJECTS = [
  {
    id: "panel-operaciones",
    title: "Panel de operaciones",
    category: "web-app",
    featured: true,
    description:
      "Consola interna para supervisar incidencias, estados y prioridades del servicio.",
    technologies: ["react", "typescript", "vite", "tailwind css"],
    image: null,
    links: {
      github: "https://example.com/github/panel-operaciones",
      demo: "https://example.com/demo/panel-operaciones",
    },
  },
  {
    id: "automatizacion-reportes",
    title: "Reportes automáticos",
    category: "rpa",
    featured: true,
    description:
      "Consolidación programada de datos y generación de reportes operativos diarios.",
    technologies: [
      "python",
      "playwright",
      "pandas",
      "sql",
      "power automate",
      "excel",
      "github actions",
    ],
    image: null,
    links: {
      github: "https://example.com/github/automatizacion-reportes",
      demo: null,
    },
  },
  {
    id: "portal-clientes",
    title: "Portal de clientes",
    category: "web-app",
    featured: true,
    description:
      "Acceso autenticado a solicitudes, documentos y seguimiento de casos de clientes.",
    technologies: [
      "laravel",
      "php",
      "mysql",
      "redis",
      "docker",
      "nginx",
      "stripe",
      "tailwind css",
      "typescript",
      "rest api",
    ],
    image: null,
    links: {
      github: null,
      demo: "https://example.com/demo/portal-clientes",
    },
  },
  {
    id: "sitio-corporativo",
    title: "Sitio corporativo",
    category: "sitio-web",
    featured: false,
    description:
      "Sitio informativo con secciones de servicio, contacto y contenido editable.",
    technologies: ["html", "css", "javascript", "astro", "netlify"],
    image: null,
    links: {
      github: null,
      demo: null,
    },
  },
  {
    id: "integracion-servicios",
    title: "Integración de servicios",
    category: "api",
    featured: false,
    description:
      "Conexión entre sistemas mediante APIs, colas de mensajes y tareas programadas.",
    technologies: [
      "node.js",
      "express",
      "postgresql",
      "redis",
      "docker",
      "zod",
      "openapi",
      "github actions",
    ],
    image: null,
    links: {
      github: "https://example.com/github/integracion-servicios",
      demo: "https://example.com/demo/integracion-servicios",
    },
  },
  {
    id: "soporte-tecnico",
    title: "Soporte técnico",
    category: "soporte",
    featured: false,
    description:
      "Utilidades de diagnóstico y mantenimiento para equipos de usuario final.",
    technologies: ["python", "bash", "sqlite"],
    image: null,
    links: {
      github: "https://example.com/github/soporte-tecnico",
      demo: null,
    },
  },
] satisfies Project[]
