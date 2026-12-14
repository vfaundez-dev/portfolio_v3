export type YearMonth = `${number}-${number}`

export interface ExperiencePeriod {
  start: YearMonth
  end: YearMonth | null
}

export interface Experience {
  id: string
  role: string
  organization: string | null
  period: ExperiencePeriod
  description: string
  technologies: string[]
}

const MONTHS_ES = [
  "Ene",
  "Feb",
  "Mar",
  "Abr",
  "May",
  "Jun",
  "Jul",
  "Ago",
  "Sep",
  "Oct",
  "Nov",
  "Dic",
] as const

/* Experience records, newest first. */
export const EXPERIENCES = [
  {
    id: "experience-rpa-giorgo-barkos",
    role: "Automatizador RPA",
    organization: "Giorgo Barkos (Remoto)",
    period: { start: "2025-09", end: "2026-05" },
    description:
      "Desarrollo y mantenimiento de automatizaciones RPA con Python, Playwright y herramientas de procesamiento de datos. Implementación de flujos para extracción, validación y transferencia de documentos, junto con monitoreo y corrección de errores en procesos automatizados.",
    technologies: [],
  },
  {
    id: "experience-fullstack-ltg-tecnologia-y-gestion",
    role: "Desarrollador Fullstack",
    organization: "LTG Tecnología y Gestión (Remoto)",
    period: { start: "2020-10", end: "2025-08" },
    description:
      "Desarrollo de aplicaciones web y APIs REST utilizando PHP, Laravel y JavaScript. Participación en plataformas de gestión logística, dashboards de reportes, sistemas de manufactura e integraciones para ecommerce, trabajando con bases de datos relacionales.",
    technologies: [],
  },
  {
    id: "experience-it-support-ltg-tecnologia-y-gestion",
    role: "Soporte IT",
    organization: "LTG Tecnología y Gestión (Remoto)",
    period: { start: "2017-11", end: "2025-08" },
    description:
      "Gestión de soporte técnico y funcional para usuarios, sistemas ERP/CRM e infraestructura TI. Administración de incidencias mediante OTRS y Proactivanet, análisis de datos, reportes y mantenimiento de bases de datos. Desarrollo de automatizaciones con UiPath y Power Automate, además de soporte y desarrollo de módulos para pTotal CRM.",
    technologies: [],
  },
] satisfies Experience[]

function formatMonth(value: YearMonth) {
  const [year, month] = value.split("-")
  const monthIndex = Number(month) - 1
  const monthLabel = MONTHS_ES[monthIndex]

  return monthLabel ? `${monthLabel} ${year}` : value
}

export function formatExperiencePeriod(period: ExperiencePeriod) {
  const end = period.end === null ? "Actualidad" : formatMonth(period.end)

  return `${formatMonth(period.start)} — ${end}`
}
