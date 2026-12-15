import miniCrmCover from "@/assets/projects/mini-crm/cover.webp"
import miniCrmThumbnail from "@/assets/projects/mini-crm/cover-thumb.webp"
import rpaPreviredCover from "@/assets/projects/rpa-gestion-fun-previred/cover.webp"
import rpaPreviredThumbnail from "@/assets/projects/rpa-gestion-fun-previred/cover-thumb.webp"
import transformadoresCover from "@/assets/projects/sistema-produccion-transformadores/cover.webp"
import transformadoresThumbnail from "@/assets/projects/sistema-produccion-transformadores/cover-thumb.webp"

import type { ProjectCategoryId } from "./project-categories"

export interface ProjectImage {
  /** Full-size image, shown in the Lightbox (and in the card without a thumbnail). */
  src: string
  /** Smaller version for the project card. Falls back to `src` when absent. */
  thumbnail?: string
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
 * Real portfolio projects. The collection order is the display order.
 *
 * Project images live in `src/assets/projects/<project-id>/`, where `cover.*`
 * is the main image (up to 1920px, shown in the Lightbox) and
 * `cover-thumb.*` is the card thumbnail (960px). They are WebP files imported so
 * Vite fingerprints and serves them.
 * Projects without an image keep `image: null`. Projects without a public
 * demo or repository keep `demo: null` / `github: null`; the card renders the
 * corresponding disabled state.
 */
export const PROJECTS = [
  {
    id: "mini-crm",
    title: "VFH Mini CRM",
    category: "web-app",
    featured: false,
    description:
      "Sistema CRM desarrollado con Laravel 10 que incluye las funcionalidades esenciales para la gestión de clientes, contactos, actividades y oportunidades. Incorpora un dashboard para visualizar métricas y analizar la información registrada.",
    technologies: [
      "php",
      "laravel",
      "vite",
      "javascript",
      "adminlte",
      "mysql",
      "node.js",
    ],
    image: {
      src: miniCrmCover,
      thumbnail: miniCrmThumbnail,
      alt: "Captura del dashboard de VFH Mini CRM: totales de clientes, contactos, actividades y oportunidades, gráficos del pipeline y del estado de las actividades, e ingresos estimados.",
    },
    links: {
      github: "https://github.com/vfaundez-dev/mini-crm",
      demo: null,
    },
  },
  {
    id: "sistema-reserva-restaurantes",
    title: "VFH API - Sistema de Reservas para Restaurantes",
    category: "api",
    featured: false,
    description:
      "API desarrollada con Laravel 11 para la gestión de reservas, clientes y mesas de restaurantes. Utiliza PostgreSQL como base de datos y autenticación mediante JWT.",
    technologies: [
      "php",
      "laravel",
	  "javascript",
      "jwt",
      "swagger",
      "postgresql",
    ],
    image: null,
    links: {
      github: "https://github.com/vfaundez-dev/sistema_reserva_restaurantes",
      demo: null,
    },
  },
  {
    id: "sistema-produccion-transformadores",
    title: "Sistema de Producción de Transformadores",
    category: "web-app",
    featured: false,
    description:
      "Aplicación web para la gestión y supervisión del proceso de fabricación de transformadores. Permite administrar materias primas, definir recetas de producción, controlar las distintas etapas de fabricación, gestionar inventarios y usuarios.",
    technologies: ["php", "laravel", "mysql", "javascript", "jquery"],
    image: {
      src: transformadoresCover,
      thumbnail: transformadoresThumbnail,
      alt: "Captura del Sistema de Producción de Transformadores: detalle de un ciclo de producción en la etapa de calidad, con la tabla de consumos reales y el panel de detalle del ciclo.",
    },
    links: {
      github: null,
      demo: null,
    },
  },
  {
    id: "rpa-gestion-fun-previred",
    title: "Automatización RPA – Gestión de FUN Previred",
    category: "rpa",
    featured: false,
    description:
      "Participé en el desarrollo de una automatización RPA para gestionar Formularios Únicos de Notificación (FUN). Procesa información de Previred, valida el estado de los trabajadores según reglas de negocio y registra resultados junto con sus documentos de respaldo mediante servicios API.",
    technologies: ["python", "playwright", "pandas", "openpyxl", "sqlalchemy"],
    image: {
      src: rpaPreviredCover,
      thumbnail: rpaPreviredThumbnail,
      alt: "Infografía del flujo de la automatización RPA de gestión de FUN Previred en tres etapas: obtención y registro de FUN, procesamiento y validación del estado del trabajador, y registro y respaldo.",
    },
    links: {
      github: null,
      demo: null,
    },
  },
  {
    id: "consulta-tributaria-sii",
    title: "Consulta Tributaria a SII Chile",
    category: "web-app",
    featured: false,
    description:
      "Aplicación web para consultar información tributaria del SII de Chile mediante la plataforma Zeus. Genera captchas, obtiene respuestas del sistema, extrae y transforma los datos a JSON para su visualización en la interfaz.",
    technologies: [
      "react",
      "axios",
      "cheerio",
      "vite",
      "tailwind css",
      "shadcn/ui",
    ],
    image: null,
    links: {
      github: "https://github.com/vfaundez-dev/sii_consulta_tributaria_react",
      demo: null,
    },
  },
] satisfies Project[]