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
| React Hook Form | Contact form validation and field state |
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
│   ├── profile/
│   ├── projects/
│   └── skills/
├── components/
│   ├── layout/
│   ├── sections/
│   │   ├── hero/
│   │   ├── profile/
│   │   ├── projects/
│   │   ├── skills/
│   │   └── contact/
│   └── ui/
├── data/
├── hooks/
├── lib/
├── styles/
│   └── globals.css
├── App.tsx
├── entry-server.tsx
├── main.tsx
└── vite-env.d.ts
```

Outside `src/`, the project also contains:

```text
public/    Static files copied as-is to the publish directory
scripts/
└── prerender.mjs
```

The current `public/` contents are `__forms.html` (Netlify Forms blueprint), `_headers` (cache rules), `404.html`, `robots.txt`, `sitemap.xml`, the favicon set (`favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png`, `apple-touch-icon.png`), `og-image.png`, `brand/` (navigation logo PNGs in light and dark variants) and `cv/` (the CV PDF).

### Directory Responsibilities

- `assets/`: Images, fonts and other static assets imported by the application. `assets/profile/` holds the Profile avatar, `assets/projects/` holds the project cover images (one folder per project ID) and `assets/skills/` holds the local technology logos used by Skills.
- `components/`: Application components organized according to their purpose.
- `components/layout/`: Structural application components; currently the navigation shell, the closing Footer and the section registry used by the navigation.
- `components/sections/`: Page-section compositions. The Hero section lives in `sections/hero/` with its Roles module and Terminal components. The Profile section lives in `sections/profile/` with its card, summary, statistics, timeline and local terminal header. The Projects section lives in `sections/projects/` with its project card and card styles. The Skills section lives in `sections/skills/` with its technology pill component. The Contact section lives in `sections/contact/` with its profile panel, form and AL1 integration.
- `components/ui/`: Shared interface components, including the configured ShadCN foundation and the project-owned interface components.
- `data/`: Canonical typed content and data models; currently the Profile identity/content, the experience records, the project catalog and the Skills catalog.
- `hooks/`: Reusable React hooks; currently the theme state hook and the reduced-motion preference hook.
- `lib/`: Shared utilities, helpers and library configuration; currently the isolated contact submission boundary in `contact.ts` (Netlify Forms in production, simulated in development).
- `styles/`: Global styles, design tokens and shared styling configuration.
- `App.tsx`: Main application component and composition entry point.
- `entry-server.tsx`: SSR entry used only at build time; it renders `<App />` to a string for the prerender.
- `main.tsx`: React application initialization; it hydrates the prerendered markup and falls back to a normal render when the container is empty (development).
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

### Profile Data and Components

The Profile section is implemented and integrated into `App.tsx`. It replaces the former generic section placeholder while preserving `id="perfil"`, the `perfil-title` heading target, section ordering and the existing navigation and scrollspy behavior.

`src/data/profile.ts` is the canonical source for the professional identity and Profile content:

- Name, roles and avatar.
- Profile details, services, looking-for entries and shared links (GitHub, LinkedIn, email address and CV).
- Professional summary.
- Statistics with string values, stable IDs and an explicit semantic tone (`brand`, `highlight`, `success` or `warning`). The current statistics are `+4`, `+10` and `3`.

The file declares its own types and uses `satisfies`. The avatar is imported through Vite from the profile data; no guessed public path is used. The CV is a static file in `public/cv/` (`vladimir_faundez_cv_2027.pdf`); `links.cv` holds its public URL, `/cv/vladimir_faundez_cv_2027.pdf`.

`src/data/experience.ts` owns the experience model and the period formatter:

- Each record contains an ID, role, organization, start and end period, description and technologies.
- Periods use `YYYY-MM`, records are stored newest first, and a null end date formats as `Actualidad`.
- `formatExperiencePeriod()` produces deterministic abbreviated Spanish months without relying on locale-dependent output.

Hero and Profile consume the same identity. `Hero` reads the name and `RoleModule` reads the roles from `src/data/profile.ts`; the Profile Card uses the same values. Links are centralized in the same file: Hero (CV button), the Profile Card (email), Contact (GitHub, LinkedIn, email and CV) and the Footer (all four) read them from `PROFILE.links`. Identity and links must not be duplicated in section components. The Hero statistics (`+4 Años de Experiencia`, `+10 Proyectos profesionales` and the infinity `Cafés Consumidos`) are declared in `Hero.tsx` and are independent of `PROFILE.stats`, whose second statistic carries the same `+10 Proyectos profesionales` wording. The figure counts the professional projects across the whole career, not the five projects shown in the Projects section.

Profile components are section-local and receive typed props:

- `Profile`: section composition and data distribution.
- `ProfileCard`: identity, details, services, looking-for tags and actions. It renders the BIOS frame/panel, the shared terminal header and the ghost actions.
- `ProfileSummary`: professional summary.
- `ProfileStats`: semantic tone mapping, counter behavior (a leading non-digit prefix such as `+` is preserved while the number animates) and the chevron markup.
- `ExperienceTimeline`: milestone navigation and detail presentation. The job card applies the BIOS frame/bar while keeping the existing card surface.
- `TerminalHeader`: BIOS terminal bar shared by the card and the timeline inside the section. Its surface, ink, separator and control colors come from custom properties supplied by the closest card or timeline window.

The counters and timeline navigation use local component state. The counters use native `IntersectionObserver` to start and reset the animation; the timeline manages rotation, pause and direct selection. Both respect the shared `useReducedMotion()` preference. No global store or new dependency is introduced.

Styling lives in `profile.module.css`, `profile-card.module.css`, `profile-stats.module.css` and `experience-timeline.module.css`. `profile-card.module.css` owns the BIOS frame, info-tinted panel, statusline variables, ghost actions and the audited local inks (`--pc-muted-ink`, `--pc-info-ink`, `--pc-accent-ink`, `--pc-warning-ink`). `terminal-header.module.css` is shared by the card and the timeline; it reads the bar fill/ink/line and control colors from custom properties supplied by the closest card/window. The Profile card and the Timeline keep their outer frame and statusline variables static; only the terminal controls keep their independent hover. `experience-timeline.module.css` gives the job card a 2px foreground frame and square corners while retaining `var(--card)` as its surface and leaving its internal CRT/panel treatment untouched. `profile.module.css` owns the section accent (`--section-accent-ink`) and the Latte title-sky mix. `profile-stats.module.css` keeps the flat and notched chevron clip paths as custom properties and lays the segments out with container queries: three columns from 481px, and two columns up to 480px where an odd last segment spans the full row. The card's service descriptions are not line-clamped. No global token or dependency is introduced.

### Projects Data and Components

The Projects section is implemented and integrated into `App.tsx`. It preserves `id="proyectos"`, the `proyectos-title` heading target, section ordering and the existing navigation and scrollspy behavior.

Project data is split into two files:

- `src/data/project-categories.ts` declares `PROJECT_CATEGORIES` as a typed constant array of IDs and display labels. `ProjectCategoryId` is derived from it, so adding an entry automatically extends the allowed category IDs.
- `src/data/projects.ts` owns the `Project` model and the `PROJECTS` catalog declared with `satisfies Project[]`. Insertion order is display order. A `Project` has an `id`, `title`, `category` (`ProjectCategoryId`), `featured` flag, `description`, `technologies` (lowercase strings such as `"tailwind css"`, with no separate technology catalog), a nullable `image` (`ProjectImage`: `{ src, thumbnail?, alt }`) and `links` with nullable `github` and `demo` URLs.

`PROJECTS` holds the five real projects: `mini-crm`, `sistema-reserva-restaurantes`, `sistema-produccion-transformadores`, `rpa-gestion-fun-previred` and `consulta-tributaria-sii`. They use the `web-app`, `api` and `rpa` categories, none is featured, none has a demo URL, and private projects keep `github: null`.

Cover images are WebP files in `src/assets/projects/<project-id>/`, two per project with a cover:

- `cover.webp`: the full-size cover, up to 1920px wide. It is the Lightbox image.
- `cover-thumb.webp`: the card thumbnail, 960px wide.

`projects.ts` imports both through Vite with the `@/assets/projects/...` alias, so Vite fingerprints and serves them, and passes the resulting URLs as `image.src` (full-size) and `image.thumbnail` (card) with a descriptive `alt`. `thumbnail` is optional in `ProjectImage`: when it is absent, the card falls back to `src`. The covers were converted from the original JPEG files and resized, which reduced the three covers from about 2.3 MB to about 279 KB, plus about 87 KB for the thumbnails; the RPA cover went from 1.8 MB to about 139 KB. Projects without a cover (`sistema-reserva-restaurantes` and `consulta-tributaria-sii`) keep `image: null`. No gallery or secondary images exist yet.

Project components are section-local:

- `Projects`: section composition, divider, heading, intro and card grid.
- `ProjectCard`: BIOS/Vim frame, terminal statusline header, CRT preview (bezel, screen, media and LED), badges, body, technology list and actions. It also declares its local icon set and the category-label resolver.
- `ImageLightbox` (`src/components/ui/`): reusable click-to-enlarge image, documented in section 6.

Cards are presentational and keep their `project: Project` prop; they hold no state of their own. The project ID doubles as the terminal path slug, and the category ID is resolved to its display label at render. The grid adapts at the section level, while each card adapts through CSS container queries on its own shell.

When `project.image` is not `null`, `ProjectCard` wraps the card `<img>` (`src={image.thumbnail ?? image.src}`, `loading="lazy"`, `object-fit: cover`) in `ImageLightbox`, passing the full-size `src` and the `alt` from the project image, so cards load the thumbnail and the Lightbox opens the full-resolution cover only when requested, the project title as `label` and the local class `zoomTrigger` (absolutely positioned over the media area, below the vignette and scanline overlays). Cards without an image render only the empty CRT surface, with no trigger or dialog.

The title is an `h3` whose text is wrapped by `titleTextWrap`. Two absolutely positioned decorative marks, `titleMarkLeft` and `titleMarkRight`, frame the text. Both render the same `❯` glyph as CSS generated content (`.titleMarkGlyph::before`), so the glyph is not part of the heading text; the right one is mirrored with `scaleX(-1)` to read as `❮`. The marks are vertically centered on the complete title block, including wrapped titles, and are revealed symmetrically on card hover.

The `[info]` label is an inline element inside the description paragraph: `<span class="infoTag" aria-hidden="true"></span>` is followed immediately by the description text, so both share the same line when space allows. The `[info]` text is CSS generated content (`.infoTag::before`), so it stays out of the description text and the accessible name. Its compact dark box reuses the Contact `NORMAL` chip through two local variables, `--pc-chip-bg` and `--pc-chip-ink`, which resolve to existing tokens in both themes. The box is pure CSS on the existing span.

Unavailable GitHub or Demo links render a disabled button with the same geometry. In the grid, the section applies three columns above 1200px, two columns from 768px to 1199px and one column below 768px (`projects.module.css`).

Styling lives in `projects.module.css` and `project-card.module.css`. The card keeps its Crust constant (`--pc-crust`) local, following the existing `button.module.css` precedent, and uses `:global(.light)` for Latte overrides. The statusline, selection and `[info]` chip variables are card-local and resolve to existing tokens; no new palette or dependency is introduced. The title is 20px/700, reduced to 18px by a viewport query (`max-width: 767px`) and by the existing container query at 340px.

### Skills Data and Components

The Skills section is implemented and integrated into `App.tsx`. It replaces the former generic section placeholder while preserving `id="habilidades"`, the `habilidades-title` heading target, section ordering and the existing navigation and scrollspy behavior.

`src/data/skills.ts` is the canonical, category-centric catalog:

- `SKILLS` is keyed by `SkillCategoryId` and declared with `satisfies Record<SkillCategoryId, SkillCategory>`. Its insertion order is the display order.
- Each category declares its name, one semantic accent token and the technologies it owns.
- Each technology declares its name and a `SkillIcon`: either a local logo (`light`, optional `dark`, optional `wordmark`) or a Tabler fallback identifier.
- The catalog contains eight categories and 52 technologies (36 with a local logo and 16 with a Tabler fallback); no technology is duplicated across categories.

Technology logos are imported through Vite from `src/assets/skills/` (51 SVG files, of which 50 are imported by the catalog), so no guessed public paths are used. Logos with a light and a dark variant are rendered as a pair and switched by theme through CSS. The Tabler fallback paths live in `SkillPill.tsx` and are rendered inline, so no icon dependency is added.

Skills components are section-local:

- `Skills`: section composition, divider, heading, category rows and Vim statusline. It owns the active-category state and the keyboard navigation.
- `SkillPill`: presentational pill that renders the local logo pair or the Tabler fallback.

`Skills` uses `useState` for the active category and `useRef` for the row elements. Pointer hover and focus activate a row; `j`/`k`, Arrow Up/Down, Home and End move focus and update the statusline. The statusline is decorative (`aria-hidden`) because each row and its labelled technology list already expose the same information. No global state or dependency is introduced.

Each category row injects its accent token as the `--cat` custom property. The row and its pills share the same local `--sk-*` variables for surfaces and effects, which are scoped in `skills.module.css`; theme-specific overrides use `:global(.light)`. Accent values always come from the catalog and the existing design tokens, so no section-specific palette is introduced. Pills are static `span` elements with no state, interaction or tab stops, and each category row and list are linked to the category heading through `aria-labelledby`. The module also handles reduced motion by disabling the rail, cursor and statusline animations while keeping both cursors visible.

### Contact Data and Components

The Contact section is implemented and integrated into `App.tsx`. It replaces the former generic placeholder while preserving `id="contacto"`, the `contacto-title` heading target, section ordering and the existing navigation and scrollspy behavior.

Contact reuses the canonical identity and links from `src/data/profile.ts`: name, roles, avatar, GitHub, LinkedIn, email (`mailto:`) and CV (opened in a new tab). No new data file is introduced for the section.

Components are section-local:

- `Contact`: section composition, divider, heading, VIM profile panel, social links and CV footer.
- `ContactForm`: fields, React Hook Form validation, custom topic listbox, AL1 area and submission state.

Styling lives in `contact.module.css` (section, panels, profile, shared VIM variables) and `contact-form.module.css` (fields, listbox, errors, reserved alert area, submit button). The section scopes its `--vim-*` variables locally and uses `:global(.light)` for theme overrides. The composition is 2fr/3fr with an 8px gap and 12/0 radii, stacked below 900px.

The form uses React Hook Form, installed as a production dependency, with local component state only:

- Five fields: nombre, email, asunto, tipo and mensaje, using the approved rules and exact messages.
- The custom topic listbox is a `button` plus a `listbox` with roving focus, ARIA attributes and the approved keyboard behavior. Its options are declared in `ContactForm.tsx` (`TOPICS`): Consulta General, Cotización, Soporte Técnico, Desarrollo Web and Automatizaciones, the last with the internal value `rpa`. The readable label, not the internal value, is what is submitted as `tipo`.
- Errors render below their own field. AL1 is never used for field validation.
- An invalid submission focuses the first invalid field.
- No form library beyond React Hook Form is introduced.

Submission lives in `src/lib/contact.ts`:

- `submitContactMessage` is the only boundary that knows how a message leaves the form. In production it posts to Netlify Forms; in development (`import.meta.env.DEV`) it keeps the 1.6s simulation.
- The production request is a `fetch` POST to `/` with `application/x-www-form-urlencoded`, `form-name=contacto`, the five fields, the `bot-field` honeypot and a `subject` field. `tipo` is sent as its readable label. `subject` is the fixed notification email subject `Nuevo mensaje de contacto | Portfolio VFH`; it is declared as a hidden input in the blueprint and sent by `contact.ts`, and both values must stay equal. The visitor's `email` field keeps setting the Reply-To of the notification. A 15s `AbortController` timeout applies, and only `response.ok` counts as success; network errors, timeouts and non-success responses reject and show the error state.
- Netlify detects the form through the static blueprint `public/__forms.html` (hidden form `contacto` with `data-netlify` and `netlify-honeypot`). The visible React form carries no Netlify attributes, so Netlify never rewrites the prerendered markup. Field names in the blueprint, in `contact.ts` and in the form must stay in sync.
- The honeypot is a `hidden` input registered as `bot-field`, absent from the tab order and the accessibility tree. Spam filtering relies on Netlify's native filtering plus the honeypot; no CAPTCHA is used.
- A short privacy notice sits under the submit button.
- In development, `?contact-error=1` rejects the simulated request. The switch is disabled in production builds and is not exposed in the interface.
- Notification recipients and form detection are configured in the Netlify dashboard, not in the repository.

The form owns one AL1 alert in the reserved area between the message field and the submit button:

- The container keeps `min-height: 64px` and grows when a message needs more lines.
- Loading uses the base variant, the approved message, no timeout and no close button (`dismissible={false}`). A synchronous ref guard and a disabled submit button prevent duplicate submissions.
- Error stays until the user closes it; values are preserved and a retry replaces the alert.
- Success clears the form only after the submission succeeds and auto-dismisses after 5s.
- `aria-busy` is set while submitting; AL1 keeps its default `status`/`alert` roles; the container is not a second live region.
- The Alert API gained `dismissible` (default `true`), a backward-compatible extension used only by the loading state.

### Footer Component

The Footer is implemented in `src/components/layout/Footer.tsx` and integrated in `App.tsx` after `</main>`, following Contact in document order. It is a structural closing component, not a sixth content section.

Components are layout-local:

- `Footer`: `contentinfo` composition with the BIOS bar, identity, role selector, contact action matrix and copyright bar.
- `RoleSelector`: the controlled role-selection animation. It uses one absolutely positioned highlight, local refs/timers and `useReducedMotion()`; the timers and resize listener are cleared on unmount.
- `FooterAction`: a small anchor helper for the four compact contact actions. GitHub, LinkedIn and CV use its `external` option (new tab with `noopener noreferrer`); Email is a `mailto:` link. It still accepts an optional `pending` variant (dashed border and custom title and label) that no action uses today.
- `CopyrightIcon`: inline Tabler SVG shown before the copyright year.

Data and links:

- Name, roles, GitHub, LinkedIn, email and CV come from `src/data/profile.ts`.
- The brief description is a footer-specific condensation of `PROFILE.summary` and adds no professional claims.
- The copyright year is `new Date().getFullYear()`, evaluated when the module loads; the text span uses `suppressHydrationWarning` so a prerendered year can differ from the browser's.

The role selector exposes `data-footer-roles`, `data-role-highlight`, `data-role-list`, `data-role-item`, `data-active` and `data-igniting` as styling/preview hooks. A single rectangle slides every 3s with a 240ms transform and a 460ms brightness-only ignition after arrival. The active text uses the inverse ink. There is no role hover, and reduced motion stops the cycle and transitions.

The actions are native anchors rather than the shared `Button`: the approved BIOS matrix is compact and uses the solid selection hover, while `Button` enforces 44px geometry and the B1/B2/CRT interactions.

Styling lives in `src/components/layout/footer.module.css`. Local `--footer-*` variables derive inks and surfaces from the existing tokens; `:global(.light)` provides the Latte overrides. The composition becomes two columns at 900px, one column at 560px and compacts type and padding at 360px.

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
- Keep section-specific effect variables, such as the Hero's G3 and Roles inks, the Profile card's BIOS/ink tokens and section accent, or the Profile's Stats ink and Timeline role accent, inside their CSS module. Promote a value to a global token only when it becomes a cross-section decision.
- Theme-specific overrides inside CSS Modules use `:global(.light)`.
- JetBrains Mono is stored as a local WOFF2 asset with its OFL license under `src/assets/fonts/` and declared once in `globals.css`. The application must not depend on an external font service.

Do not introduce another styling framework or CSS architecture without approval.

## 6. UI Components and Libraries

ShadCN UI is configured as the project's component foundation.

Current configuration:

- Style: `radix-nova`.
- Base color: `neutral` (configuration default, not the official project palette).
- Component directory: `src/components/ui/`.

`src/components/ui/` currently contains project-owned components built with the approved design system: `button`, `button-link`, `alert`, `badge`, `Spinner`, `Spin` and `image-lightbox`. The Hero uses `ButtonLink`, `Badge` and `Spinner`; `Spin` remains the Navbar theme selector.

No ShadCN component has been generated yet. ShadCN remains the configured foundation for components added later.

Add components progressively, only when needed.

Do not generate or install the entire component collection without justification.

### Iconography

Follow the exclusive icon-source conventions defined in `AGENTS.md`:

- Tabler Icons for general interface iconography.
- SVGL for technology and tool logos in Skills.

### Theme Toggle

The theme toggle uses the `Spin` component from the Toggles library, selected and approved by the user.

It is rendered in `src/components/ui/spin.tsx` and driven by the theme state hook.

Do not introduce an alternative toggle library or replace the selected component without approval.

### Alert (AL1)

AL1 is implemented in `src/components/ui/alert.tsx` and `alert.module.css`. It adds no icon dependency: the five semantic icons and the close icon are inline Tabler SVGs declared in the component, following the existing local-icon convention.

Public exports:

- `Alert`.
- `AlertType`, `AlertVariant`, `AlertRole`, `AlertCloseReason` and `AlertProps`.

`AlertProps` builds on the native `div` props, excluding `role` and `children`, and adds:

| Prop | Type | Behavior |
|---|---|---|
| `type` | `AlertType` | Required. `success`, `info`, `warning`, `error`, `loading` or `generic`. |
| `variant` | `AlertVariant` | `base` (default) or `line`. |
| `children` | `ReactNode` | The message; the only textual content of the alert. |
| `icon` | `ReactNode` | Generic type only. Any inline Tabler icon; omitting it renders G1. Semantic types keep their own icon. |
| `role` | `AlertRole` | `status` or `alert`; defaults by type. |
| `autoHideAfter` | `number` | Optional timeout in milliseconds. Without it, the alert does not close automatically. |
| `onClose` | `(reason: AlertCloseReason) => void` | Called once, after the exit animation finishes. |
| `closeLabel` | `string` | Accessible name of the close button; defaults to `Cerrar alerta`. |
| `dismissible` | `boolean` | Whether the close button is rendered. Defaults to `true`; Contact passes `false` for the loading state. |

Default roles are `status` for `success`, `info`, `loading` and `generic`, and `alert` for `warning` and `error`.

Behavior:

- The component manages its own closing lifecycle, whether manual or by timeout, and renders `null` once the exit finishes. To display the same alert again, the consumer must remount it, for example with a new `key`.
- The component adds no external margin; external spacing is the consumer's responsibility.
- With `autoHideAfter`, the countdown pauses while the pointer or focus is inside, keeps the remaining time and resumes 2s after both leave. A pointer exit with focus still inside keeps it paused. Timers are cleared on unmount and `onClose` runs only once.
- `onClose` receives `dismiss` from the close button and `timeout` from the automatic close.
- Reduced motion is handled in the CSS module: entrance, exit and the loading rotation are disabled, while timers and manual closing keep working.
- The component is integrated into the Contact section: `ContactForm` renders one alert in the reserved area and passes `dismissible={false}` for the loading state.

### Image Lightbox

`ImageLightbox` is implemented in `src/components/ui/image-lightbox.tsx` and `image-lightbox.module.css`. It adds no dependency: the zoom and close icons are inline Tabler SVGs declared in the component. It is currently used only by `ProjectCard`.

Props:

| Prop | Type | Behavior |
|---|---|---|
| `src` | `string` | Image shown in the overlay. |
| `alt` | `string` | Alternative text of the enlarged image. |
| `label` | `string` | Subject (the project title) used in the accessible names. |
| `children` | `ReactNode` | The thumbnail rendered inside the trigger. |
| `triggerClassName` | `string` | Optional class used by the host to position the trigger. |

Structure and behavior:

- The thumbnail is wrapped in a native `<button>` (`aria-haspopup="dialog"`, `aria-label="Ampliar imagen de {label}"`) that also renders the zoom hint, so it is keyboard operable with Enter and Space.
- The overlay is a native modal `<dialog>` (`aria-label="Imagen ampliada: {label}"`) opened with `showModal()`. The browser provides the top layer, makes the rest of the page inert and keeps Tab inside the dialog. It is always rendered, and the enlarged `<img>` is mounted only while open.
- Two states drive it: `open` (native dialog open) and `visible` (transition state, exposed as `data-visible`). After `showModal()` the component flushes the hidden styles and then sets `visible`, so the CSS transition runs.
- The close button (`aria-label="Cerrar imagen ampliada"`) is the first and only focusable element, so it receives focus when the dialog opens. When the native `close` event fires, the component resets its state and explicitly returns focus to the trigger.
- The close button, Escape and a click on the empty overlay all go through a single `requestClose()`. Escape is intercepted through `onCancel` with `preventDefault()`. The overlay click is detected with `event.target === event.currentTarget`; clicks on the image or the close button do not close it.
- `requestClose()` is ignored while a close is in progress. Otherwise it sets `visible` to false and calls `dialog.close()` only after the `transitionend` of the dialog `background-color` (200ms), with a 320ms timer as a fallback. If `prefers-reduced-motion: reduce` matches when closing, it closes immediately.
- While open, `<html>` gets `overflow: hidden` plus a right padding equal to the scrollbar width, and both values are restored on close or unmount. The lock stays active during the closing animation.
- The CSS module drives the transitions: the overlay background fades in over 220ms and out over 200ms, and the image (also scaled from 0.98) and the close control fade with the same timings. Under `prefers-reduced-motion: reduce` the transitions are disabled.
- Visual rules are in `DESIGN.md`. The overlay color is the Crust value as a local constant, following the existing local-constant precedent.

Verification status: the ImageLightbox behavior was checked in headless Chromium, including opening, the three closing paths, rapid repeated interactions, focus return, scroll lock, reduced motion, both themes and widths from 320px to 1440px. The interaction tests used temporary test images; the three real project cover images were subsequently verified in the Lightbox. It has not been verified in other browsers or on real touch devices.

## 7. State Management

Use React's built-in state management capabilities by default.

Introduce a dedicated state management library only if the application develops a real requirement that cannot be handled cleanly with local or shared React state.

Zustand is not part of the current installed baseline.

Do not introduce global state preemptively.

Theme state remains the only shared state. The Hero's role rotation and terminal sequence, the Profile counters and the Timeline navigation, and the Footer role selector use local component state. `useReducedMotion()` (`src/hooks/use-reduced-motion.ts`) shares the media-query preference across those components.

Theme state lives in `useTheme()` (`src/hooks/use-theme.ts`), is read once in `App.tsx` and passed to the navigation as props. The hook applies the `dark` and `light` classes to `<html>`.

The selection is not persisted and no global provider or store is used. Other shared state should be introduced only when a real requirement appears.

## 8. Forms and External Integrations

The Contact section includes the approved form and external contact links. It is the only form in the application.

The form uses React Hook Form, installed as a production dependency, for validation and field state.

Submission uses Netlify Forms, isolated in `src/lib/contact.ts`: in production `submitContactMessage` posts the form to Netlify; in development it keeps the 1.6s simulation, so no request leaves the browser while developing. Netlify detects the form through the static blueprint `public/__forms.html`; the visible React form has no Netlify attributes. Form detection and the notification recipient are configured in the Netlify dashboard, and real delivery can only be verified on a deployed site.

`submitContactMessage` remains the single replacement point for the delivery mechanism. In development, `?contact-error=1` rejects the request to exercise the error state; the switch is disabled in production builds and has no interface control.

Do not assume a backend or introduce additional external services without user approval. Keep the form and AL1 behavior unchanged when changing the delivery mechanism.

## 9. Navigation and Application Scope

The current product is a single-page portfolio landing page.

React Router is not installed and is not required by the current scope.

Do not introduce client-side routing unless the product requirements change and justify it.

Keep navigation aligned with the five official sections.

### In-page Navigation

Navigation between the five sections uses native anchor links. No client-side router is involved.

- Sections expose stable IDs and a `scroll-margin-top` that compensates the fixed header.
- A skip link to `#contenido` is the first focusable element in the document.
- The header is fixed and collapses the section links into a disclosure menu at 933px and below (`MOBILE_QUERY` in `Navbar.tsx`).
- A back-to-top control returns to the top of the page and is hidden and inert while it is not needed.
- Anchor clicks keep native browser behavior, including hash updates and history entries.
- The navbar surface is CSS-only. `navbar.module.css` declares the CRT layers as `--navbar-crt` and `--navbar-crt-glow` on `.navbar`; `.navbar::before` and, at 933px and below, the dropdown's `.nav::before` render them at `z-index: -1` inside their own stacking context (the header and the dropdown) with `pointer-events: none`. Both surfaces use a 2px border radius. `Navbar.tsx` is not involved.

### Scrollspy

The active section is detected with the native `IntersectionObserver` API.

- A 120px activation line, measured from the top of the viewport, defines when a section becomes active.
- The observer watches a 48px band at that line, so it only reacts when a section boundary enters or leaves it.
- The active section is computed from section positions at most once per animation frame, and the state is updated only when the identifier changes.
- The last section always becomes active at the bottom of the page.
- Exactly one navigation link carries `aria-current="location"`.
- Manual scrolling never writes to the URL hash.
- While an anchor navigation is scrolling, the active link stays locked to the destination. The lock is released on arrival, when the page moves away from the destination, or on manual input.

### Mobile Menu and Focus

- The mobile menu is a disclosure: the trigger exposes `aria-expanded` and `aria-controls`, and the navigation becomes inert while the menu is closed.
- Escape closes the menu and returns focus to the trigger. An outside click closes it as well. No focus trap is used.
- After selecting a section from the menu, focus moves to the destination heading (`${id}-title`) in the next animation frame, without altering the scroll position.
- Section headings receive `tabIndex={-1}` so they can be focused programmatically without entering the tab order.

### Direct Fragment Navigation

Opening or refreshing a URL with a fragment, such as `/#proyectos`, scrolls to the section. The section exists in the prerendered HTML, so the browser's native fragment navigation performs the scroll; no application code is involved (`Navbar.tsx` only reads the hash to mark the active link). The scroll can begin after the page has finished loading, and it is animated by the existing `scroll-behavior: smooth` rule (`navbar.module.css`). The final position respects the section's `scroll-margin-top` (96px plus the safe-area inset).

This was verified on the local production build and on the published site, in Chrome only (headless), at 1440px and 390px, with normal and throttled network, for direct navigation, refresh and a new tab, and `/#proyectos` reached the correct position in every case. Safari and Firefox were not tested, and other fragments were not tested individually.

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
- `pnpm typecheck`: Runs TypeScript validation (`tsc`).
- `pnpm build`: Generates the production build (see below).
- `pnpm preview`: Serves the production build locally.

Run the relevant checks after implementation changes and report their results.

Do not claim that a command or verification was completed unless it was actually executed.

### Build and Prerendering

`pnpm build` runs four steps in order:

1. `tsc`: type checking.
2. `vite build`: the client build into `dist/`, with fingerprinted files under `dist/assets/`.
3. `vite build --ssr src/entry-server.tsx --outDir dist-ssr`: the SSR bundle used only at build time (`dist-ssr/` is not published and is ignored by Git).
4. `node scripts/prerender.mjs`: renders `<App />` through `entry-server.tsx`, injects the markup into the empty `<div id="root">` of `dist/index.html` and marks it `data-prerendered="true"`. The script fails the build if the root container is missing, the SSR output is empty, any of the five section IDs is absent, or a referenced `/assets/` file does not exist.

In production, `main.tsx` detects `data-prerendered="true"` and hydrates the existing markup; in development the container is empty and the application is mounted normally. Because the content is prerendered, the sections exist in the HTML before JavaScript runs.

### Deployment

The site is published on Netlify at `https://vfh-portfolio.netlify.app/`. Netlify deploys automatically on every push to the `main` branch of the GitHub repository, and the published output is the build in `dist/` (it includes the copied `public/` files). The repository contains no `netlify.toml`, so no build or deployment settings are stored in it; the form detection and notification recipient mentioned in section 8 are configured in the Netlify dashboard. The only deployment files in the repository are in `public/`: `_headers`, `404.html` and `__forms.html`.

### Caching and Publication Metadata

**Caching.** `public/_headers` is copied to the publish directory by Vite and read by Netlify. It declares a single rule: `/assets/*` with `Cache-Control: public, max-age=31536000, immutable`. Vite writes a content hash in every file name under `/assets/`, so a changed file always gets a new URL and can be cached for one year. HTML documents, the CV PDF, favicons, `robots.txt`, the sitemap and the other files in `public/` are not fingerprinted and keep Netlify's default revalidation. The rule's real effect can only be verified on a deployed site.

**Metadata.** `index.html` is the source of the document metadata:

- Title and meta description: `Vladimir Faundez | Soporte IT, Desarrollador Fullstack y RPA` and a Spanish summary based on the Hero and Profile content (more than 4 years of experience; web development, IT support and process automation).
- `og:title`, `og:description`, `twitter:title` and `twitter:description` repeat those same texts. `og:image` and `twitter:image` use `https://vfh-portfolio.netlify.app/og-image.png` (1200×630).
- The canonical URL and `og:url` are `https://vfh-portfolio.netlify.app/`.
- A `google-site-verification` meta tag in `<head>` verifies ownership of the site in Google Search Console. Keep it in `index.html`; removing it can revoke the verification.
- `public/robots.txt` allows all crawlers and points to `public/sitemap.xml`, which lists the home page only.

**Structured data.** A JSON-LD `@graph` declares `WebSite`, `ProfilePage` and `Person`, linked by `@id` (`#website`, `#webpage`, `#person`). `ProfilePage.name` and the descriptions reuse the title and meta description. `Person.address` is a `PostalAddress` (`addressLocality: "Santiago"`, `addressCountry: "CL"`) and `Person.image` is an `ImageObject` (512×512) that points to the fingerprinted avatar, `https://vfh-portfolio.netlify.app/assets/avatar_vfh_1-CS_-xi3u.webp`. That URL contains the file hash, so it must be updated in `index.html` if the avatar file changes. No ratings, dates, credentials or organizations are declared.

When the title, description or Hero wording changes, update `index.html` (including the JSON-LD) so the metadata stays consistent.

### Accessibility and Validation Decisions

The HTML was checked with the W3C Nu Validator and the following decisions came out of that review:

- **Explicit `role="list"` is intentionally kept** on the technology lists of the project cards and on the Skills category lists. Their CSS removes the list markers, and some browsers and screen readers (Safari with VoiceOver) may stop announcing such lists as lists without the explicit role. The validator therefore still reports its "list role is unnecessary" notice for these 13 elements; it is accepted. Their `aria-label` and `aria-labelledby` names are preserved.
- **Native `required` without `aria-required`.** The contact form fields use the native `required` attribute only; the redundant `aria-required="true"` was removed.
- **`safeImageSrc` for SVG data URLs.** Vite inlines small SVGs as `data:` URLs and leaves `{` and `}` unencoded, which is not a valid URL. The OpenCode logo carries an inline `<style>` block, so `SkillPill.tsx` runs every logo source through `safeImageSrc`, which percent-encodes the braces in `data:` URLs and leaves other sources unchanged. The SVG assets themselves are not modified.
- **Void element slashes.** The validator also reports informational notices for trailing slashes on void elements. They come from React's rendering output and are intentionally left as they are.

No complete accessibility audit against a WCAG level has been performed, so no conformance is claimed.

## 12. Architecture Decision Ownership

The user has final authority over architectural decisions.

Agents may identify technical issues and propose improvements, but must not independently:

- Replace the approved technology stack.
- Add dependencies or external services.
- Introduce unnecessary architectural layers.
- Change application structure beyond the authorized scope.
- Expand the product into a different application type.

Any significant architectural change requires a clear explanation and explicit user approval.