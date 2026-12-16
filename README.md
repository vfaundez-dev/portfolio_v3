# VFH Portfolio v3

Sitio web de una sola página (landing page) con cinco secciones (Hero, Perfil, Proyectos, Habilidades y Contacto) y un pie de página. Se compila a HTML estático con prerender y se hidrata en el navegador.

El alcance del producto, el sistema de diseño y la arquitectura están documentados en `PRODUCT.md`, `DESIGN.md` y `ARCHITECTURE.md`.

## Tecnologías

- React
- TypeScript
- Vite
- Tailwind CSS
- React Hook Form
- pnpm

## Sitio publicado

https://vfh-portfolio.netlify.app/

Está alojado en Netlify. El despliegue se describe en `ARCHITECTURE.md`.

## Requisitos

- Node.js 22.12 o superior.
- pnpm 12.

## Comandos

Instalación y servidor de desarrollo:

```bash
pnpm install
pnpm dev
```

Verificación de tipos:

```bash
pnpm typecheck
```

Compilación para producción (incluye la verificación de tipos y el prerender del HTML):

```bash
pnpm build
```

Vista previa local del build:

```bash
pnpm preview
```
