# ARCHITECTURE.md

## 1. Architecture Overview

VFH Portfolio v3 is a frontend-only personal portfolio landing page.

The application is built with React and TypeScript, using Vite for development and production builds, and Tailwind CSS for styling.

The architecture should remain simple, modular and easy to maintain.

Priorities:

- Keep components focused and reusable when appropriate.
- Separate presentation from shared logic when it improves clarity.
- Avoid unnecessary abstractions and premature complexity.
- Introduce dependencies only when they provide a clear benefit.
- Organize code according to actual project needs.

The architecture must support the five sections defined in `PRODUCT.md` without turning the portfolio into an unnecessarily complex application.

## 2. Technology Stack

The current technical baseline is:

| Technology | Purpose |
|---|---|
| React | UI library |
| TypeScript | Application language and type safety |
| Vite | Development server and build tool |
| Tailwind CSS 4 | Styling framework |
| PNPM | Package manager |
| ShadCN UI | Source and workflow for selected UI components |
| Radix UI | Accessible component primitives used by the configured ShadCN setup |

The exact dependency versions are maintained in `package.json` and `pnpm-lock.yaml`. These files are the source of truth for installed versions.

Do not replace, upgrade or introduce technologies without a clear reason and user approval.

## 3. Project Structure

The current source structure is:

```text
src/
├── assets/
├── components/
│   └── ui/
├── hooks/
├── lib/
├── styles/
│   └── globals.css
├── App.tsx
├── main.tsx
└── vite-env.d.ts
```

### Directory Responsibilities

- `assets/`: Images, fonts and other static assets imported by the application.
- `components/`: Application components organized according to their purpose.
- `components/ui/`: Shared UI components, including selected ShadCN components.
- `hooks/`: Custom React hooks when reusable stateful or lifecycle logic is needed.
- `lib/`: Shared utilities, helpers and library configuration.
- `styles/`: Global styles, design tokens and shared styling configuration.
- `App.tsx`: Main application component and composition entry point.
- `main.tsx`: React application initialization and rendering.
- `vite-env.d.ts`: Vite and TypeScript environment declarations.

Create additional directories only when real implementation needs justify them.

Do not create empty or speculative architectural layers.

## 4. Application Organization

The landing page should be organized around its actual visual sections and shared interface components.

The five official sections are defined in `PRODUCT.md`:

1. Hero.
2. Perfil.
3. Proyectos.
4. Habilidades.
5. Contacto.

As implementation progresses:

- Keep each section's composition understandable and focused.
- Extract components when they improve reuse, readability or maintainability.
- Keep shared interface elements separate from section-specific components.
- Avoid creating components solely to split code into smaller files.
- Avoid deeply nested component structures.

The final component and file organization should follow implementation needs rather than a predefined complex architecture.

## 5. Styling Architecture

Tailwind CSS 4 is integrated through the Vite plugin.

Global styles and semantic design tokens are maintained in:

`src/styles/globals.css`

The project uses the `@/` import alias for the `src/` directory.

### Styling Guidelines

- Use the official design tokens instead of duplicating color values throughout components.
- Keep global styles centralized and limited to genuinely global concerns.
- Prefer Tailwind utility classes for component-level styling.
- Use custom CSS when it provides a clearer or more maintainable solution.
- Avoid unnecessary combinations of inline styles, custom CSS and utility classes for the same element.
- Maintain consistency with `DESIGN.md`.

Do not introduce another styling framework or CSS architecture without approval.

## 6. UI Components and Libraries

ShadCN UI is configured as the project's component foundation.

Current configuration:

- Style: `radix-nova`.
- Base color: `neutral` (configuration default, not the official project palette).
- Component directory: `src/components/ui/`.

The directory currently has no generated ShadCN components.

Add components progressively, only when needed.

Do not generate or install the entire component collection without justification.

### Iconography

Follow the exclusive icon-source conventions defined in `AGENTS.md`:

- Tabler Icons for general interface iconography.
- SVGL for technology and tool logos in Skills.

### Theme Toggle

The theme toggle must use the Toggles library specified in `DESIGN.md`.

The user must select the exact component before implementation.

Do not introduce an alternative toggle library.

## 7. State Management

Use React's built-in state management capabilities by default.

Introduce a dedicated state management library only if the application develops a real requirement that cannot be handled cleanly with local or shared React state.

Zustand is not part of the current installed baseline.

Do not introduce global state preemptively.

Theme state and any other shared state should be implemented according to actual application needs when those features are developed.

## 8. Forms and External Integrations

The Contact section is expected to include a contact form and external contact links.

The form submission mechanism has not yet been selected.

Do not assume a backend, API endpoint, email provider or third-party form service.

Evaluate the simplest suitable solution when implementing the contact form and obtain user approval before introducing external services or dependencies.

React Hook Form is not part of the current installed baseline.

## 9. Routing and Application Scope

The current product is a single-page portfolio landing page.

React Router is not installed and is not required by the current scope.

Do not introduce client-side routing unless the product requirements change and justify it.

Keep navigation aligned with the five official sections.

## 10. Code Quality and Maintainability

Code should be straightforward, readable and maintainable.

Follow these principles:

- Use TypeScript types where they improve clarity and reliability.
- Prefer clear names for components, functions and variables.
- Keep components focused on their responsibilities.
- Avoid duplicated logic when a simple reusable solution exists.
- Avoid unnecessary dependencies, abstractions and configuration.
- Preserve existing project conventions unless an approved change is required.
- Do not modify unrelated files during scoped tasks.

Architecture changes must be explained and approved before implementation.

## 11. Development and Verification

Use PNPM for package management and project scripts.

The main verification commands established in the project are:

```bash
pnpm dev
pnpm typecheck
pnpm build
```

- `pnpm dev`: Starts the local development server.
- `pnpm typecheck`: Runs TypeScript validation.
- `pnpm build`: Generates the production build.

Run the relevant checks after implementation changes and report their results.

Do not claim that a command or verification was completed unless it was actually executed.

## 12. Architecture Decision Ownership

The user has final authority over architectural decisions.

Agents may identify technical issues and propose improvements, but must not independently:

- Replace the approved technology stack.
- Add dependencies or external services.
- Introduce unnecessary architectural layers.
- Change application structure beyond the authorized scope.
- Expand the product into a different application type.

Any significant architectural change requires a clear explanation and explicit user approval.