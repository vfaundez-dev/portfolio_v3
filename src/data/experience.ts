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

/*
 * Temporary sample content. Organizations, dates and descriptions are
 * placeholders from the approved visual reference and must be replaced with
 * verified professional experience before the portfolio is considered final.
 */
export const EXPERIENCES = [
  {
    id: "experience-fullstack-nova-studio",
    role: "Desarrollador Fullstack",
    organization: "Nova Studio",
    period: { start: "2023-01", end: null },
    description:
      "Diseño y desarrollo de plataformas web completas, desde la API y el modelo de datos hasta interfaces React accesibles y medibles.",
    technologies: [],
  },
  {
    id: "experience-frontend-lumen-labs",
    role: "Frontend Engineer",
    organization: "Lumen Labs",
    period: { start: "2021-01", end: "2023-12" },
    description:
      "Construcción de interfaces React para productos SaaS, con foco en rendimiento, accesibilidad y sistemas de componentes reutilizables.",
    technologies: [],
  },
  {
    id: "experience-web-taller-cobalto",
    role: "Desarrollador Web",
    organization: "Taller Cobalto",
    period: { start: "2019-01", end: "2021-12" },
    description:
      "Sitios corporativos y tiendas en línea con HTML, CSS y JavaScript; integración de CMS, analítica y despliegues automatizados.",
    technologies: [],
  },
  {
    id: "experience-first-steps-personal-projects",
    role: "Primeros pasos",
    organization: null,
    period: { start: "2017-01", end: "2019-12" },
    description:
      "Fundamentos de la web y primeros proyectos open source: maquetación, scripts del lado del cliente y aprendizaje continuo.",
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
