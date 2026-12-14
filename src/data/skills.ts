import astroDark from "@/assets/skills/astro-dark.svg"
import astroLight from "@/assets/skills/astro-light.svg"
import bootstrap from "@/assets/skills/bootstrap.svg"
import claude from "@/assets/skills/claude.svg"
import deepseek from "@/assets/skills/deepseek.svg"
import docker from "@/assets/skills/docker.svg"
import excel from "@/assets/skills/excel.svg"
import expressjsDark from "@/assets/skills/expressjs-dark.svg"
import expressjsLight from "@/assets/skills/expressjs-light.svg"
import gemini from "@/assets/skills/gemini.svg"
import git from "@/assets/skills/git.svg"
import githubDark from "@/assets/skills/github-dark.svg"
import githubLight from "@/assets/skills/github-light.svg"
import javascript from "@/assets/skills/javascript.svg"
import jqueryDark from "@/assets/skills/jquery-dark.svg"
import jqueryLight from "@/assets/skills/jquery-light.svg"
import json from "@/assets/skills/json.svg"
import jwt from "@/assets/skills/jwt.svg"
import laravel from "@/assets/skills/laravel.svg"
import linux from "@/assets/skills/linux.svg"
import microsoftOffice from "@/assets/skills/microsoft-office.svg"
import mysqlDark from "@/assets/skills/mysql-dark.svg"
import mysqlLight from "@/assets/skills/mysql-light.svg"
import n8n from "@/assets/skills/n8n.svg"
import netlifyDark from "@/assets/skills/netlify-dark.svg"
import netlifyLight from "@/assets/skills/netlify-light.svg"
import nodejs from "@/assets/skills/nodejs.svg"
import openaiDark from "@/assets/skills/openai-dark.svg"
import openaiLight from "@/assets/skills/openai-light.svg"
import opencodeDark from "@/assets/skills/opencode-dark.svg"
import opencodeLight from "@/assets/skills/opencode-light.svg"
import perplexityDark from "@/assets/skills/perplexity-dark.svg"
import perplexityLight from "@/assets/skills/perplexity-light.svg"
import phpDark from "@/assets/skills/php-dark.svg"
import phpLight from "@/assets/skills/php-light.svg"
import playwright from "@/assets/skills/playwright.svg"
import postgresql from "@/assets/skills/postgresql.svg"
import python from "@/assets/skills/python.svg"
import railwayDark from "@/assets/skills/railway-dark.svg"
import railwayLight from "@/assets/skills/railway-light.svg"
import reactDark from "@/assets/skills/react-dark.svg"
import reactLight from "@/assets/skills/react-light.svg"
import sqlServer from "@/assets/skills/sql-server.svg"
import sqliteDark from "@/assets/skills/sqlite-dark.svg"
import sqliteLight from "@/assets/skills/sqlite-light.svg"
import swagger from "@/assets/skills/swagger.svg"
import tailwindCss from "@/assets/skills/tailwind-css.svg"
import typescript from "@/assets/skills/typescript.svg"
import vercelDark from "@/assets/skills/vercel-dark.svg"
import vercelLight from "@/assets/skills/vercel-light.svg"
export type SkillCategoryId =
  | "web-fullstack"
  | "python-automation"
  | "apis-integration"
  | "databases"
  | "tools-devops"
  | "it-support"
  | "data-analysis"
  | "ai-tools"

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
  "web-fullstack": {
    name: "Desarrollo Web y Fullstack",
    accent: "syntax-keyword",
    technologies: [
      { name: "PHP", icon: { kind: "logo", light: phpLight, dark: phpDark } },
      { name: "Laravel", icon: { kind: "logo", light: laravel } },
      { name: "TypeScript", icon: { kind: "logo", light: typescript } },
      { name: "JavaScript", icon: { kind: "logo", light: javascript } },
      {
        name: "jQuery",
        icon: {
          kind: "logo",
          light: jqueryLight,
          dark: jqueryDark,
          wordmark: true,
        },
      },
      { name: "Blade", icon: { kind: "fallback", icon: "code" } },
      { name: "Bootstrap", icon: { kind: "logo", light: bootstrap } },
      { name: "Tailwind CSS", icon: { kind: "logo", light: tailwindCss } },
      { name: "React", icon: { kind: "logo", light: reactLight, dark: reactDark } },
      { name: "Astro", icon: { kind: "logo", light: astroLight, dark: astroDark } },
      { name: "Node.js", icon: { kind: "logo", light: nodejs } },
      { name: "Express.js", icon: { kind: "logo", light: expressjsLight, dark: expressjsDark } },
    ],
  },
  "python-automation": {
    name: "Python y Automatización",
    accent: "success",
    technologies: [
      { name: "Python", icon: { kind: "logo", light: python } },
      { name: "Playwright", icon: { kind: "logo", light: playwright } },
      { name: "Pandas", icon: { kind: "fallback", icon: "chart-line" } },
      { name: "OpenPyXL", icon: { kind: "fallback", icon: "chart-bar" } },
      { name: "SQLAlchemy", icon: { kind: "fallback", icon: "database" } },
      { name: "UiPath", icon: { kind: "fallback", icon: "robot" } },
      { name: "Power Automate", icon: { kind: "fallback", icon: "bolt" } },
      { name: "n8n", icon: { kind: "logo", light: n8n } },
    ],
  },
  "apis-integration": {
    name: "APIs e Integración",
    accent: "info",
    technologies: [
      { name: "REST API", icon: { kind: "fallback", icon: "api" } },
      { name: "Axios", icon: { kind: "fallback", icon: "api" } },
      { name: "JSON", icon: { kind: "logo", light: json } },
      { name: "XML", icon: { kind: "fallback", icon: "code" } },
      { name: "JWT", icon: { kind: "logo", light: jwt } },
      { name: "Swagger", icon: { kind: "logo", light: swagger } },
    ],
  },
  databases: {
    name: "Bases de Datos y SQL",
    accent: "syntax-number",
    technologies: [
      { name: "MySQL", icon: { kind: "logo", light: mysqlLight, dark: mysqlDark } },
      { name: "PostgreSQL", icon: { kind: "logo", light: postgresql } },
      { name: "SQL Server", icon: { kind: "logo", light: sqlServer } },
      { name: "Oracle", icon: { kind: "fallback", icon: "database" } },
      {
        name: "SQLite",
        icon: {
          kind: "logo",
          light: sqliteLight,
          dark: sqliteDark,
          wordmark: true,
        },
      },
    ],
  },
  "tools-devops": {
    name: "Herramientas, Entornos y DevOps",
    accent: "highlight",
    technologies: [
      { name: "Git", icon: { kind: "logo", light: git } },
      {
        name: "GitHub",
        icon: { kind: "logo", light: githubLight, dark: githubDark },
      },
      { name: "Docker", icon: { kind: "logo", light: docker } },
      { name: "Linux", icon: { kind: "logo", light: linux } },
      { name: "Railway", icon: { kind: "logo", light: railwayLight, dark: railwayDark } },
      { name: "Vercel", icon: { kind: "logo", light: vercelLight, dark: vercelDark } },
      { name: "Netlify", icon: { kind: "logo", light: netlifyLight, dark: netlifyDark } },
    ],
  },
  "it-support": {
    name: "Soporte IT",
    accent: "destructive",
    technologies: [
      { name: "OTRS", icon: { kind: "fallback", icon: "ticket" } },
      { name: "Proactivanet", icon: { kind: "fallback", icon: "lifebuoy" } },
      { name: "TeamViewer", icon: { kind: "fallback", icon: "screen-share" } },
      { name: "AnyDesk", icon: { kind: "fallback", icon: "devices" } },
      {
        name: "Chrome Remote Desktop",
        icon: { kind: "fallback", icon: "screen-share" },
      },
    ],
  },
  "data-analysis": {
    name: "Análisis de datos",
    accent: "warning",
    technologies: [
      { name: "Excel", icon: { kind: "logo", light: excel } },
      { name: "Power BI", icon: { kind: "fallback", icon: "chart-bar" } },
      { name: "Microsoft Office", icon: { kind: "logo", light: microsoftOffice } },
    ],
  },
  "ai-tools": {
    name: "Herramientas de IA",
    accent: "brand",
    technologies: [
      { name: "Claude", icon: { kind: "logo", light: claude } },
      { name: "ChatGPT", icon: { kind: "logo", light: openaiLight, dark: openaiDark } },
      { name: "Gemini", icon: { kind: "logo", light: gemini } },
      { name: "DeepSeek", icon: { kind: "logo", light: deepseek } },
      { name: "Perplexity", icon: { kind: "logo", light: perplexityLight, dark: perplexityDark } },
      { name: "OpenCode", icon: { kind: "logo", light: opencodeLight, dark: opencodeDark } },
    ],
  },
} satisfies Record<SkillCategoryId, SkillCategory>