import avatarIllustrationUrl from "@/assets/profile/dev-duck-laptop.svg"
import avatarUrl from "@/assets/profile/avatar_vfh_1.webp"

export type ProfileStatTone = "brand" | "highlight" | "success" | "warning"

export type ProfileLookingForType = "specialty" | "opportunity"

export interface ProfileIdentity {
  name: string
  roles: string[]
  avatar: string
  avatarIllustration: string
}

export interface ProfileDetails {
  location: string
  modality: string
  availability: string
}

export interface ProfileService {
  id: string
  title: string
  description: string
}

export interface ProfileLookingForItem {
  id: string
  label: string
  type: ProfileLookingForType
}

export interface ProfileLinks {
  github: string
  linkedin: string
  email: string
}

export interface ProfileSummaryContent {
  title: string
  description: string
}

export interface ProfileStat {
  id: string
  value: string
  label: string
  tone: ProfileStatTone
}

export interface ProfileData {
  identity: ProfileIdentity
  details: ProfileDetails
  services: ProfileService[]
  lookingFor: ProfileLookingForItem[]
  links: ProfileLinks
  summary: ProfileSummaryContent
  stats: ProfileStat[]
}

/**
 * Canonical professional identity for the portfolio.
 *
 * Hero and Profile consume the same name and roles from this file.
 */
export const PROFILE = {
  identity: {
    name: "Vladimir Faundez",
    roles: [
      "Soporte IT",
      "Desarrollador Fullstack",
      "Automatizador RPA",
    ],
    avatar: avatarUrl,
    /* Ilustración del avatar del Profile Card. `avatar` sigue siendo el retrato
       que usa Contact. */
    avatarIllustration: avatarIllustrationUrl,
  },
  details: {
    location: "Santiago, CL",
    modality: "Remoto",
    availability: "Inmediata",
  },
  services: [
    {
      id: "service-web",
      title: "Desarrollo web",
      description:
        "Aplicaciones con Laravel, PHP y JavaScript, con enfoque backend.",
    },
    {
      id: "service-rpa",
      title: "Automatización RPA",
      description:
        "Procesos repetitivos automatizados con Python, Playwright y Pandas.",
    },
    {
      id: "service-support",
      title: "Soporte IT",
      description:
        "Resolución de incidencias y soporte a usuarios y sistemas.",
    },
  ],
  lookingFor: [
    {
      id: "looking-fullstack",
      label: "fullstack",
      type: "specialty",
    },
    {
      id: "looking-automation",
      label: "automatización",
      type: "specialty",
    },
    {
      id: "looking-support",
      label: "soporte",
      type: "specialty",
    },
    {
      id: "looking-full-time",
      label: "full-time",
      type: "opportunity",
    },
    {
      id: "looking-projects",
      label: "proyectos",
      type: "opportunity",
    },
  ],
  links: {
    github: "https://github.com/vfaundez-dev",
    linkedin: "https://www.linkedin.com/in/vladimir-faundezh/",
    email: "contacto@correo.com",
  },
  summary: {
    title: "Resumen profesional",
    description:
      "Profesional del área TI con más de 4 años de experiencia en desarrollo de software y soporte técnico, combinando la construcción de soluciones web con la automatización de procesos. Experiencia trabajando con PHP, Laravel, JavaScript y bases de datos SQL, además de herramientas como Playwright, Python, UiPath y Power Automate. Me interesa desarrollar soluciones prácticas que mejoren los procesos, resuelvan problemas y aporten valor a las personas y organizaciones.",
  },
  stats: [
    {
      id: "stat-metric-a",
      value: "10+",
      label: "Métrica A",
      tone: "highlight",
    },
    {
      id: "stat-metric-b",
      value: "20+",
      label: "Métrica B",
      tone: "warning",
    },
    {
      id: "stat-metric-c",
      value: "30+",
      label: "Métrica C",
      tone: "success",
    },
    {
      id: "stat-metric-d",
      value: "40",
      label: "Métrica D",
      tone: "brand",
    },
  ],
} satisfies ProfileData
