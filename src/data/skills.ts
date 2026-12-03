import docker from "@/assets/skills/docker.svg"
import excel from "@/assets/skills/excel.svg"
import git from "@/assets/skills/git.svg"
import githubDark from "@/assets/skills/github-dark.svg"
import githubLight from "@/assets/skills/github-light.svg"
import javascript from "@/assets/skills/javascript.svg"
import jqueryDark from "@/assets/skills/jquery-dark.svg"
import jqueryLight from "@/assets/skills/jquery-light.svg"
import jwt from "@/assets/skills/jwt.svg"
import laravel from "@/assets/skills/laravel.svg"
import mysqlDark from "@/assets/skills/mysql-dark.svg"
import mysqlLight from "@/assets/skills/mysql-light.svg"
import n8n from "@/assets/skills/n8n.svg"
import nodejs from "@/assets/skills/nodejs.svg"
import phpDark from "@/assets/skills/php-dark.svg"
import phpLight from "@/assets/skills/php-light.svg"
import playwright from "@/assets/skills/playwright.svg"
import postgresql from "@/assets/skills/postgresql.svg"
import reactDark from "@/assets/skills/react-dark.svg"
import reactLight from "@/assets/skills/react-light.svg"
import sqlServer from "@/assets/skills/sql-server.svg"
import tailwindCss from "@/assets/skills/tailwind-css.svg"
import typescript from "@/assets/skills/typescript.svg"
import vsCode from "@/assets/skills/vs-code.svg"

export type SkillCategoryId =
  | "backend"
  | "frontend"
  | "databases"
  | "apis-integration"
  | "rpa-automation"
  | "testing-automation"
  | "data-analysis"
  | "development-tools"
  | "it-support"

export type SkillAccent =
  | "syntax-keyword"
  | "brand"
  | "syntax-number"
  | "info"
  | "success"
  | "syntax-function"
  | "warning"
  | "highlight"
  | "destructive"

export type SkillFallbackIcon =
  | "server"
  | "code"
  | "palette"
  | "database"
  | "api"
  | "robot"
  | "bolt"
  | "chart-bar"
  | "chart-line"
  | "ticket"
  | "lifebuoy"
  | "screen-share"
  | "devices"

export type SkillIcon =
  | { kind: "logo"; light: string; dark?: string; wordmark?: boolean }
  | { kind: "fallback"; icon: SkillFallbackIcon }

export interface SkillTechnology {
  name: string
  icon: SkillIcon
}

export interface SkillCategory {
  name: string
  accent: SkillAccent
  technologies: SkillTechnology[]
}

/**
 * Canonical Skills catalog.
 *
 * Category order is display order. Each category owns its technologies and the
 * accent token used by its row and pills. Technology logos are SVGL assets;
 * the fallbacks are Tabler Icons.
 */
export const SKILLS = {
  backend: {
    name: "Backend",
    accent: "syntax-keyword",
    technologies: [
      { name: "PHP", icon: { kind: "logo", light: phpLight, dark: phpDark } },
      { name: "Node.js", icon: { kind: "logo", light: nodejs } },
      { name: "Laravel", icon: { kind: "logo", light: laravel } },
      { name: "Express", icon: { kind: "fallback", icon: "server" } },
    ],
  },
  frontend: {
    name: "Frontend",
    accent: "brand",
    technologies: [
      { name: "React", icon: { kind: "logo", light: reactLight, dark: reactDark } },
      {
        name: "jQuery",
        icon: {
          kind: "logo",
          light: jqueryLight,
          dark: jqueryDark,
          wordmark: true,
        },
      },
      { name: "JavaScript", icon: { kind: "logo", light: javascript } },
      { name: "TypeScript", icon: { kind: "logo", light: typescript } },
      { name: "HTML", icon: { kind: "fallback", icon: "code" } },
      { name: "CSS", icon: { kind: "fallback", icon: "palette" } },
      { name: "Tailwind CSS", icon: { kind: "logo", light: tailwindCss } },
    ],
  },
  databases: {
    name: "Bases de datos",
    accent: "syntax-number",
    technologies: [
      { name: "MySQL", icon: { kind: "logo", light: mysqlLight, dark: mysqlDark } },
      { name: "PostgreSQL", icon: { kind: "logo", light: postgresql } },
      { name: "SQL Server", icon: { kind: "logo", light: sqlServer } },
      { name: "Oracle", icon: { kind: "fallback", icon: "database" } },
    ],
  },
  "apis-integration": {
    name: "APIs e integración",
    accent: "info",
    technologies: [
      { name: "REST API", icon: { kind: "fallback", icon: "api" } },
      { name: "JWT", icon: { kind: "logo", light: jwt } },
      { name: "Swagger", icon: { kind: "fallback", icon: "api" } },
    ],
  },
  "rpa-automation": {
    name: "Automatización RPA",
    accent: "success",
    technologies: [
      { name: "UiPath", icon: { kind: "fallback", icon: "robot" } },
      { name: "Power Automate", icon: { kind: "fallback", icon: "bolt" } },
      { name: "n8n", icon: { kind: "logo", light: n8n } },
    ],
  },
  "testing-automation": {
    name: "Pruebas y automatización",
    accent: "syntax-function",
    technologies: [
      { name: "Playwright", icon: { kind: "logo", light: playwright } },
    ],
  },
  "data-analysis": {
    name: "Análisis de datos",
    accent: "warning",
    technologies: [
      { name: "Excel", icon: { kind: "logo", light: excel } },
      { name: "Power BI", icon: { kind: "fallback", icon: "chart-bar" } },
      { name: "Pandas", icon: { kind: "fallback", icon: "chart-line" } },
    ],
  },
  "development-tools": {
    name: "Herramientas de desarrollo",
    accent: "highlight",
    technologies: [
      { name: "VS Code", icon: { kind: "logo", light: vsCode } },
      { name: "Git", icon: { kind: "logo", light: git } },
      {
        name: "GitHub",
        icon: { kind: "logo", light: githubLight, dark: githubDark },
      },
      { name: "Docker", icon: { kind: "logo", light: docker } },
    ],
  },
  "it-support": {
    name: "Soporte TI",
    accent: "destructive",
    technologies: [
      { name: "OTRS", icon: { kind: "fallback", icon: "ticket" } },
      { name: "Proactivanet", icon: { kind: "fallback", icon: "lifebuoy" } },
      { name: "TeamViewer", icon: { kind: "fallback", icon: "screen-share" } },
      { name: "AnyDesk", icon: { kind: "fallback", icon: "devices" } },
    ],
  },
} satisfies Record<SkillCategoryId, SkillCategory>
