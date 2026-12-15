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
  cv: string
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
        "Creación de sitios web, aplicaciones y sistemas a medida, desde su estructura y funcionamiento hasta su interfaz.",
    },
    {
      id: "service-rpa",
      title: "Automatización y RPA",
      description:
        "Desarrollo de automatizaciones que conectan tareas, aplicaciones y flujos de trabajo, desde procesos individuales hasta procesos que involucran distintas plataformas.",
    },
    {
      id: "service-support",
      title: "Soporte TI",
      description:
        "Soporte técnico y funcional a usuarios, resolución de incidencias y asistencia en sistemas y plataformas empresariales.",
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
      id: "looking-administrative",
      label: "administrativo",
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
    email: "v.faundezh@gmail.com",
    cv: "/cv/vladimir_faundez_cv_2027.pdf",
  },
  summary: {
    title: "Resumen profesional",
    description:
      "Profesional del área TI con más de 4 años de experiencia en desarrollo de software, soporte tecnológico y automatización de procesos. He trabajado en el desarrollo de aplicaciones web e integración de sistemas utilizando PHP, Laravel y JavaScript, además de implementar automatizaciones con Python, Playwright, UiPath, Power Automate y n8n. Cuento también con experiencia en bases de datos SQL y soporte de plataformas empresariales.",
  },
  stats: [
    {
      id: "stat-metric-a",
      value: "+4",
      label: "Años de experiencia",
      tone: "highlight",
    },
    {
      id: "stat-metric-b",
      value: "+10",
      label: "Proyectos profesionales",
      tone: "warning",
    },
    {
      id: "stat-metric-c",
      value: "3",
      label: "Áreas tecnológicas",
      tone: "success",
    },
  ],
} satisfies ProfileData
