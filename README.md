# VFH Portfolio v3

Landing page profesional tipo portfolio para presentar un perfil multidisciplinario:
**Desarrollador Fullstack**, **Soporte IT** y **Automatización RPA**.

> Estado actual: **scaffold técnico inicial**. No hay diseño visual, secciones ni
> componentes definitivos. La pantalla actual solo confirma que la estructura arranca.

## Stack

| Área        | Tecnología                                        |
| ----------- | ------------------------------------------------- |
| UI          | React 19                                          |
| Lenguaje    | TypeScript 7                                      |
| Build       | Vite 8                                            |
| Estilos     | Tailwind CSS 4 (vía `@tailwindcss/vite`) + CSS     |
| Componentes | ShadCN UI (Radix, estilo `radix-nova`) — preparado |
| Gestor      | PNPM 12                                           |

Sin router, sin estado global, sin librerías de animación ni de iconos: se incorporarán
solo si una necesidad real lo justifica y se aprueba previamente.

## Estructura

```text
src/
├── assets/            # Recursos que se importan desde el código
├── components/
│   └── ui/            # Componentes de ShadCN UI (vacío por ahora)
├── hooks/             # Hooks propios (vacío por ahora)
├── lib/               # Utilidades (vacío por ahora)
├── styles/
│   └── globals.css    # Tailwind 4 + variante dark
├── App.tsx            # Pantalla temporal de inicialización
├── main.tsx           # Punto de entrada
└── vite-env.d.ts
temp/
├── previews/          # Previsualizaciones visuales (archivo HTML único)
└── resources/         # Biblioteca privada de referencias y recursos
```

`temp/` está completamente ignorado por Git.

## Configuración incluida

- **Alias `@/`** en `tsconfig.json` (`paths`) y en `vite.config.ts` (`resolve.alias`).
- **TypeScript 7** con `strict`, `noEmit`, `verbatimModuleSyntax`, `moduleResolution: "bundler"`.
  Nota: TypeScript 7 no admite `baseUrl`; los `paths` se resuelven relativos al proyecto.
- **Tailwind CSS 4** integrado con el plugin oficial de Vite, con la variante `dark`
  basada en la clase `.dark` y los tokens expuestos vía `@theme inline`.
- **ShadCN UI** preparado en `components.json` (estilo `radix-nova`, base Radix, alias,
  `src/components/ui/`). No se ejecutó el CLI ni se crearon componentes.
- **Paleta oficial** Frappé (oscuro, predeterminado) + Latte (claro). Ver más abajo.

## Paleta oficial: Frappé + Latte

Única paleta aprobada del proyecto (Mocha queda descartado). Definida en
`src/styles/globals.css` como variables CSS y expuesta a Tailwind con `@theme inline`:

| Tema              | Selector | Activación                             |
| ----------------- | -------- | -------------------------------------- |
| Frappé (oscuro)   | `:root`  | Predeterminado (`<html class="dark">`) |
| Latte (claro)     | `.light` | `<html class="light">`                 |

Las clases `dark` y `light` son mutuamente excluyentes: `dark:` depende de `.dark`, mientras
que los tokens de Latte dependen de `.light`. No hay lógica React, ThemeToggle ni persistencia
todavía; para comprobar Latte, cambiar la clase de `<html>` desde DevTools.

Grupos de tokens: semánticos generales (`--background`, `--card`, `--primary`, …), marca
(`--brand`, `--highlight`), estados (`--destructive`, `--success`, `--warning`, `--info`),
gráficos (`--chart-1..5`), sidebar (`--sidebar*`) y sintaxis de código
(`--syntax-keyword`, `--syntax-string`, `--syntax-function`, `--syntax-number`,
`--syntax-comment`, solo referencia cromática).

Reglas de uso: superficies Mantle → Base (`--background` → `--card`); botón principal con
`--primary`/`--primary-foreground`; Teal como identidad y Flamingo como segundo acento; en
Latte, marca y estados en iconos, bordes, indicadores, focos y fondos de badges (no como texto
pequeño); badges con color al 15 % de fondo, 40 % de borde y color pleno en el texto.

## Comandos

```bash
pnpm install      # instala dependencias (manual, no ejecutado por el agente)
pnpm dev          # servidor de desarrollo
pnpm build        # verificación de tipos + build de producción
pnpm preview      # sirve el build local
pnpm typecheck    # solo verificación de tipos
```

## ShadCN UI: cómo continuar

La configuración y los tokens de color ya existen; faltan las dependencias de utilidades
(`clsx`, `tailwind-merge`, `class-variance-authority`, ...), el helper `cn()` y los tokens de
radio (`--radius`), que no forman parte de la paleta aprobada. Al incorporar componentes:

```bash
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add <componente>
```

`shadcn init` puede reescribir `components.json` y `globals.css`. Revisar el diff antes de
aceptarlo. El `baseColor: "neutral"` actual es un valor técnico provisorio: no es una
decisión de paleta.

## Skills del proyecto

Disponibles en `.opencode/skills/` (descubiertas automáticamente por OpenCode):

| Skill                       | ID                      | Origen                                  | Versión |
| --------------------------- | ----------------------- | --------------------------------------- | ------- |
| Impeccable                  | `impeccable`            | `pbakaus/impeccable` (Apache-2.0)       | 4.9.2   |
| Vercel React Best Practices | `react-best-practices`  | `vercel-labs/agent-skills` (MIT)        | 1.0.0   |
| Vercel Web Design Guidelines| `web-design-guidelines` | `vercel-labs/agent-skills` (MIT)        | 1.0.0   |

Procedencia verificada y fijada por commit:

- `pbakaus/impeccable` → `d41d9860b0094dcb68030657da63461212835aaa` (ruta `.opencode/skills/impeccable`).
- `vercel-labs/agent-skills` → `1a2c79d4e6c4a2283dc2c614b6538cbe1ed5ca62` (rutas `skills/react-best-practices` y `skills/web-design-guidelines`).

Se copiaron los archivos oficiales sin ejecutar instaladores. Impeccable incluye su
launcher y referencias; en su primer uso puede descargar su motor, comportamiento propio
de la skill.

Reglas de uso:

- Se aplican cuando la actividad lo requiera; no es obligatorio usar todas siempre.
- Las Skills de Vercel acompañan el desarrollo, no solo la revisión final.
- Impeccable supervisa el diseño, pero **no reemplaza decisiones aprobadas**.
- Ninguna Skill puede cambiar el stack ni agregar dependencias sin autorización.

**Pendiente:** Playwright no está instalado. Su skill oficial (`microsoft/playwright-cli`)
necesita el binario `playwright-cli` (instalación global o dependencia local), algo que esta
etapa prohíbe. Ver la sección de limitaciones del resumen de entrega.

## Convenciones de `temp/`

### `temp/previews/`

- Cada preview es **un único archivo HTML** autocontenido (HTML + CSS + JS propios).
- Debe abrirse directamente con `file://` y no depender de archivos de producción.
- Nombres en minúsculas con guion bajo y versionado incremental: `hero_v1.html`, `hero_v2.html`.
- Nunca se sobrescribe una versión anterior.
- Solo se crean cuando ayudan a comparar alternativas o tomar una decisión visual.
- Deben respetar las decisiones aprobadas; no introducir propuestas como si estuvieran aprobadas.

### `temp/resources/`

- Biblioteca privada de referencias: imágenes, capturas, HTML de inspiración, tipografías, etc.
- Consultar e interpretar los recursos pertinentes antes de diseñar algo relacionado.
- No asumir el contenido de un recurso que no se pudo abrir o visualizar.
- Distinguir entre referencia, recurso utilizable y decisión aprobada.
- No copiar recursos a producción automáticamente ni ignorar sus licencias.

## Tipografía

JetBrains Mono está prevista para el proyecto, pero **no se descargó ni instaló** en esta
etapa. La pantalla temporal usa la pila monoespaciada del sistema.
