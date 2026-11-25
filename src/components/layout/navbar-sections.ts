export const NAVBAR_SECTIONS = [
  { id: "inicio", label: "inicio" },
  { id: "perfil", label: "perfil" },
  { id: "proyectos", label: "proyectos" },
  { id: "habilidades", label: "habilidades" },
  { id: "contacto", label: "contacto" },
] as const

export type NavbarSectionId = (typeof NAVBAR_SECTIONS)[number]["id"]
