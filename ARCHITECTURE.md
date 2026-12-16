# ARCHITECTURE.md

## 1. Overview and Principles

VFH Portfolio v3 is a frontend-only personal portfolio landing page. It is built with React and TypeScript, uses Vite for development and production builds, and Tailwind CSS for styling. The production HTML is prerendered at build time and hydrated in the browser. Netlify provides hosting and form handling; no custom backend exists.

The architecture must support the five sections defined in `PRODUCT.md` without turning the portfolio into an unnecessarily complex application.

Priorities:

- Keep the architecture simple, modular and easy to maintain.
- Keep components focused and reusable when appropriate.
- Separate presentation from shared logic when it improves clarity.
- Avoid unnecessary abstractions, dependencies and configuration.
- Organize code according to actual project needs.

Code principles:

- Use TypeScript types where they improve clarity and reliability.
- Prefer clear names for components, functions and variables.
- Avoid duplicated logic when a simple reusable solution exists.
- Preserve existing project conventions unless an approved change is required.
- Do not modify unrelated files during scoped tasks.

## 2. Technology Stack

The installed technologies are:

| Technology | Purpose |
|---|---|
| React | UI library |
| TypeScript | Application language and type safety |
| Vite | Development server and build tool |
| Tailwind CSS 4 | Styling framework, integrated through the Vite plugin |
| React Hook Form | Contact form validation and field state |
| PNPM | Package manager |

The exact dependency versions are maintained in `package.json` and `pnpm-lock.yaml`. These files are the source of truth for installed versions.

`components.json` exists as a shadcn/ui configuration (style, aliases and a `@toggles` registry). The project currently has no generated shadcn components and no shadcn-related dependencies; its shared UI components are project-owned. The `@/lib/utils` alias declared in that file does not exist in the repository.

Do not replace, upgrade or introduce technologies without a clear reason and user approval.

## 3. Project Structure

```text
src/
├── assets/
│   ├── fonts/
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
│   ├── seo/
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

Outside `src/`:

```text
public/        Static files copied as-is to the publish directory
scripts/
└── prerender.mjs
index.html     Document metadata and the application root
```

The project root also holds `package.json`, `pnpm-lock.yaml`, `vite.config.ts`, `tsconfig.json`, `components.json` and `.env.example` (placeholders for the reCAPTCHA environment variables).

The `public/` directory contains `__forms.html` (Netlify Forms blueprint), `_headers` (cache rules), `_redirects` (Netlify redirect rules: a permanent redirect that keeps the previous CV URL working), `404.html`, `robots.txt`, `sitemap.xml`, the favicon set (`favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png`, `apple-touch-icon.png`), `og-image.png`, `brand/` (navigation logo PNGs in light and dark variants) and `cv/` (the CV PDF).

### Directory Responsibilities

- `assets/`: images, fonts and other static assets imported by the application. `fonts/` holds the local JetBrains Mono WOFF2 file and its OFL license, `profile/` the avatar, `projects/` the project covers (one folder per project ID) and `skills/` the local technology logos.
- `components/layout/`: structural components: `Navbar.tsx`, `BrandLogo.tsx`, `Footer.tsx` and `navbar-sections.ts` (the section registry used by the navigation and by `App.tsx`).
- `components/sections/`: one folder per section, each with its composition, child components and CSS Modules.
- `components/seo/`: `StructuredData.tsx`, which renders the JSON-LD (see section 11).
- `components/ui/`: shared, project-owned interface components (see section 7). `button-shared.ts` holds the types and class helper shared by `Button` and `ButtonLink`.
- `data/`: typed content and data models (see section 5).
- `hooks/`: `use-theme.ts` (theme state) and `use-reduced-motion.ts` (reduced-motion preference).
- `lib/`: `contact.ts`, the isolated contact submission boundary. No other utilities exist.
- `styles/`: `globals.css`, with the global styles and semantic design tokens.
- `App.tsx`: application composition entry point.
- `entry-server.tsx`: SSR entry used only at build time; it renders `<App />` to a string for the prerender.
- `main.tsx`: browser entry point; it hydrates the prerendered markup and falls back to a normal render when the container is empty (development).
- `vite-env.d.ts`: Vite and TypeScript environment declarations.

Create additional directories only when real implementation needs justify them. Do not create empty or speculative architectural layers.

## 4. Application Composition

`App.tsx` renders, in order: a skip link to `#contenido`, the `site-background` layer, `Navbar`, `<main id="contenido">` and `Footer`. Inside `main` it renders `Hero` followed by the remaining sections, selected by ID from `NAVBAR_SECTIONS` (`perfil`, `proyectos`, `habilidades`, `contacto`). The Footer follows `main` and is not a content section.

Each section root has a stable ID (`inicio`, `perfil`, `proyectos`, `habilidades`, `contacto`) and a heading with the ID `${id}-title` and `tabIndex={-1}`, which navigation uses as a programmatic focus target.

Components are section-local and receive typed props:

- **Hero:** `Hero` composes the section and declares its own statistics, independent of `PROFILE.stats`. `RoleModule` rotates the roles read from `PROFILE.identity.roles` on a timer and uses `Spinner`. `ProgrammerCat` is a pixel-art SVG illustration; its styles live in `programmer-cat.module.css` and its classes use the `vfhg-` namespace. `Hero` uses `Badge` and `ButtonLink` from `ui/`.
- **Profile:** `Profile` distributes the data. `ProfileCard`, `ProfileSummary`, `ProfileStats` and `ExperienceTimeline` render it; `TerminalHeader` is the bar shared by the card and the timeline. `ProfileStats` animates its counters with `IntersectionObserver`, keeping any non-digit prefix of the value (`parseStatValue`). `ExperienceTimeline` rotates milestones on a timer, supports pause/resume and direct selection (`aria-pressed` on the pause control, `aria-live` on the detail panel).
- **Projects:** `Projects` renders the card grid. `ProjectCard` is presentational and holds no state.
- **Skills:** `Skills` owns the active-category state and the keyboard navigation (`j`/`k`, Arrow Up/Down, Home and End move focus between categories). `SkillPill` renders the logo pair or the fallback icon. The statusline is `aria-hidden` because each focusable row already exposes the same information.
- **Contact:** `Contact` composes the profile panel and links; `ContactForm` owns the form (see section 9).
- **Layout:** `Footer.tsx` declares its internal `RoleSelector`, `FooterAction` and `CopyrightIcon`. The copyright year is computed when the module loads and its text span uses `suppressHydrationWarning`, so a prerendered year can differ from the browser's.

### State Management

React's built-in state is used. Theme state is the only shared state (section 6). The Hero role rotation, the Profile counters and timeline, the Skills navigation and the Footer role selector use local component state, and `useReducedMotion()` shares the reduced-motion preference across them. No state-management library, global provider or store is used; introduce one only if a real requirement cannot be handled with local or shared React state.

## 5. Data Layer

Typed files in `src/data/` are the source of truth for the site's content. Documentation must not duplicate that content.

- `profile.ts`: `PROFILE`, declared with `satisfies ProfileData`. It holds the identity (name, roles, avatar), profile details, services, looking-for entries, links, summary and statistics. Each statistic has a stable ID, string value, label and semantic tone (`brand`, `highlight`, `success` or `warning`). The avatar is imported through Vite, and the CV is a static file in `public/cv/` whose public URL is stored in `links.cv`. Hero, Profile Card, Contact and Footer read identity and links from `PROFILE`; do not duplicate them in section components.
- `experience.ts`: `EXPERIENCES`, each record with an ID, role, nullable organization, period, description and technologies. Periods use `YYYY-MM`, records are stored newest first, and `formatExperiencePeriod()` produces deterministic abbreviated Spanish months without locale-dependent output (a null end date formats as `Actualidad`).
- `project-categories.ts`: `PROJECT_CATEGORIES`, a typed constant array of IDs and display labels. `ProjectCategoryId` is derived from it.
- `projects.ts`: the `Project` model and the `PROJECTS` catalog, declared with `satisfies Project[]`. Insertion order is display order. A project has an ID, title, category, `featured` flag, description, technologies, a nullable `image` (`ProjectImage`: `{ src, thumbnail?, alt }`) and `links` with nullable `github` and `demo` URLs. The project ID is also used as the terminal path slug on the card.
- `skills.ts`: `SKILLS`, keyed by `SkillCategoryId` and declared with `satisfies Record<SkillCategoryId, SkillCategory>`; insertion order is display order. Each category declares its name, one semantic accent token and its technologies. Each technology declares a name and a `SkillIcon`: a local logo (`light`, optional `dark`, optional `wordmark`) or a Tabler fallback identifier. Technology names are currently unique across categories; this is a data convention, not something the types enforce.

### Assets

- Project covers are WebP files in `src/assets/projects/<project-id>/`: `cover.webp` (full size, up to 1920px wide, shown in the Lightbox) and `cover-thumb.webp` (960px wide, shown in the card). They are imported through Vite with the `@/assets/projects/...` alias, so Vite fingerprints them. `thumbnail` is optional: when absent, the card falls back to `src`. Projects without a cover keep `image: null` and render only the empty preview surface, with no Lightbox trigger.
- Technology logos are SVGL SVG files imported from `src/assets/skills/`. Logos with a light and a dark variant are rendered as a pair and switched by theme through CSS. Fallback icons are inline Tabler paths declared in `SkillPill.tsx`, so no icon dependency is added.
- Interface icons are inline Tabler SVGs declared in the component that uses them, following the icon-source conventions in `AGENTS.md`.

## 6. Styling and Theming

Tailwind CSS 4 is integrated through the Vite plugin. `src/styles/globals.css` imports Tailwind, declares the `dark` custom variant, the semantic design tokens (including the `--site-background` surface used by the `site-background` layer rendered in `App.tsx`) and the local JetBrains Mono font faces. The application must not depend on an external font service. Exact values and visual rules are in `DESIGN.md`.

The `@/` alias points to `src/` (declared in `tsconfig.json` and `vite.config.ts`).

Styling guidelines:

- Use the official design tokens instead of duplicating color values in components.
- Keep global styles centralized and limited to genuinely global concerns.
- Prefer Tailwind utility classes for component-level styling. Use custom CSS (CSS Modules, kept next to their component) when it provides a clearer or more maintainable solution.
- Keep section-specific effect variables inside their CSS Module. Promote a value to a global token only when it becomes a cross-section decision.
- Theme-specific overrides inside CSS Modules use `:global(.light)`.
- Some components adapt to their own width with CSS container queries instead of viewport breakpoints.
- Do not introduce another styling framework or CSS architecture without approval.

### Theme

`useTheme()` (`src/hooks/use-theme.ts`) keeps the theme state, reads its initial value from the `dark`/`light` class on `<html>` (`index.html` starts with `dark`) and applies the class on change. `App.tsx` reads it once and passes `theme` and `toggleTheme` to `Navbar` as props. The selection is not persisted, and no global provider or store is used.

The theme selector is the `Spin` component from the Toggles library, selected and approved by the user, rendered from `src/components/ui/spin.tsx`. Do not replace it or introduce another toggle library without approval.

`useReducedMotion()` (`src/hooks/use-reduced-motion.ts`) exposes the `prefers-reduced-motion` media query to components that animate with JavaScript.

## 7. Shared UI Components

`src/components/ui/` holds project-owned components built with the approved design system: `Button` and `ButtonLink` (with `button-shared.ts`), `Alert`, `Badge`, `Spinner`, `Spin` and `ImageLightbox`. Add components progressively, only when needed.

### Usage and Local Implementations

- `ButtonLink` is used by the Hero actions. `Button` and its `success`, `warning` and `danger` variants are implemented but currently unused. Likewise, `Badge` is used only in its `live` variant (BA1, in the Hero); the `status` variant (BA2) is implemented but currently unused.
- The compact actions of `ProjectCard`, `ProfileCard` and the Contact form submit button deliberately reproduce the B1–B4 conventions with their own CSS, because they use a compact geometry and local tokens. They do not play the CRT click effect, which belongs to `Button` and `ButtonLink`.
- The Navbar and Footer controls use their own hover and focus treatments.
- `Spin` is the theme selector (section 6). `Spinner` is the decorative Braille activity indicator used by `RoleModule`.

### Alert

`Alert` is implemented in `alert.tsx` and `alert.module.css`. Its semantic and close icons are inline Tabler SVGs declared in the component.

Public exports: `Alert`, `AlertType`, `AlertVariant`, `AlertRole`, `AlertCloseReason` and `AlertProps`. `AlertProps` builds on the native `div` props, excluding `role` and `children`, and adds:

| Prop | Type | Behavior |
|---|---|---|
| `type` | `AlertType` | Required. `success`, `info`, `warning`, `error`, `loading` or `generic`. |
| `variant` | `AlertVariant` | `base` (default) or `line`. |
| `children` | `ReactNode` | The message. |
| `icon` | `ReactNode` | Generic type only. Any inline Tabler icon; semantic types keep their own icon. |
| `role` | `AlertRole` | `status` or `alert`; defaults by type. |
| `autoHideAfter` | `number` | Optional timeout in milliseconds. Without it, the alert does not close automatically. |
| `onClose` | `(reason: AlertCloseReason) => void` | Called once, after the exit animation finishes. |
| `closeLabel` | `string` | Accessible name of the close button; defaults to `Cerrar alerta`. |
| `dismissible` | `boolean` | Whether the close button is rendered. Defaults to `true`. |

Default roles are `status` for `success`, `info`, `loading` and `generic`, and `alert` for `warning` and `error`.

- The component manages its own closing lifecycle, manual or by timeout, and renders `null` once the exit finishes. To show the same alert again, the consumer must remount it, for example with a new `key`.
- It adds no external margin; spacing is the consumer's responsibility.
- With `autoHideAfter`, the countdown pauses while the pointer or focus is inside, keeps the remaining time and resumes 2s after both leave. Timers are cleared on unmount and `onClose` runs only once; its reason is `dismiss` (close button) or `timeout`.
- Reduced motion is handled in the CSS module: entrance, exit and the loading rotation are disabled, while timers and manual closing keep working. The exit timer (300ms) still elapses before `onClose` runs.
- It is used by `ContactForm`, which passes `dismissible={false}` while submitting.

### ImageLightbox

`ImageLightbox` is implemented in `image-lightbox.tsx` and `image-lightbox.module.css`. It adds no dependency and is currently used only by `ProjectCard`.

| Prop | Type | Behavior |
|---|---|---|
| `src` | `string` | Image shown in the overlay. |
| `alt` | `string` | Alternative text of the enlarged image. |
| `label` | `string` | Subject (the project title) used in the accessible names. |
| `children` | `ReactNode` | The thumbnail rendered inside the trigger. |
| `triggerClassName` | `string` | Optional class used by the host to position the trigger. |

- The thumbnail is wrapped in a native `<button>` (`aria-haspopup="dialog"`, `aria-label="Ampliar imagen de {label}"`), so it is keyboard operable with Enter and Space.
- The overlay is a native modal `<dialog>` (`aria-label="Imagen ampliada: {label}"`) opened with `showModal()`. The browser provides the top layer, makes the rest of the page inert and keeps Tab inside the dialog. The dialog is always rendered, and the enlarged `<img>` is mounted only while open.
- Two states drive it: `open` (native dialog open) and `visible` (transition state, exposed as `data-visible`). After `showModal()` the component flushes the hidden styles and then sets `visible`, so the CSS transition runs.
- The component does not move focus when opening: the native dialog focuses its first focusable element, which is the close button. When the native `close` event fires, whether the component or the browser closed the dialog, the component resets its state and returns focus to the trigger.
- The close button, Escape and a click on the empty overlay all go through a single `requestClose()`. Escape is intercepted through `onCancel` with `preventDefault()`. Clicks on the image or the close button do not close it.
- `requestClose()` is ignored while a close is in progress. Otherwise it sets `visible` to false and calls `dialog.close()` after the `transitionend` of the dialog `background-color`, with a 320ms timer as a fallback. If `prefers-reduced-motion: reduce` matches when closing, it closes immediately.
- While open, `<html>` gets `overflow: hidden` plus a right padding equal to the scrollbar width; both values are restored on close or unmount, and the lock stays active during the closing animation.
- Its behavior has been checked only in Chromium-based browsers, not in other browsers or on real touch devices. Visual rules are in `DESIGN.md`.

## 8. Navigation and Interaction Behavior

The product is a single page. React Router is not installed and is not required by the current scope; navigation between the five sections uses native anchor links, and no client-side router is involved. Do not introduce client-side routing unless the product requirements change and justify it.

### In-page Navigation

- Sections expose stable IDs and a `scroll-margin-top` that compensates the fixed header.
- The skip link to `#contenido` is the first focusable element in the document.
- The header is fixed and collapses the section links into a disclosure menu at 933px and below (`MOBILE_QUERY` in `Navbar.tsx`).
- A back-to-top control returns to the top of the page and is hidden and inert while it is not needed.
- Anchor clicks keep native browser behavior, including hash updates and history entries.
- The navbar surface is CSS-only (`navbar.module.css`); `Navbar.tsx` is not involved in its visual layers.

### Scrollspy

The active section is the last one whose top edge has crossed a 120px activation line (`SPY_LINE`) measured from the top of the viewport.

- A native `IntersectionObserver` watches a 48px band (`SPY_BAND_HEIGHT`) at that line and schedules a recalculation when a section enters or leaves it. The observer is recreated on resize.
- Scroll events also schedule a recalculation, because the observer does not report an edge crossing the line while its section already intersects the band.
- Recalculations are scheduled with `requestAnimationFrame` and coalesced to at most one per frame; the state is updated only when the active identifier changes.
- At the bottom of the page the last section is always active, even if its heading never crosses the line.
- Exactly one navigation link carries `aria-current="location"`.
- The component only reads the URL hash and never writes it: manual scrolling does not touch it, and anchor clicks keep native behavior.
- On load and on `hashchange` (back/forward), a hash that matches a section sets the active link and starts a navigation lock.
- A navigation lock (from a link click or a hash change) keeps the destination link active while the browser scrolls to it, so intermediate sections do not flash. It is released when the scroll position reaches the destination (within 2px), when the page starts moving away from it, or on manual input (wheel, touch, pointer press or a scrolling key).

### Mobile Menu and Focus

- The mobile menu is a disclosure: the trigger exposes `aria-expanded` and `aria-controls`, and the navigation becomes inert while the menu is closed.
- Opening the menu moves focus to its first link. Escape closes the menu and returns focus to the trigger. An outside pointer press closes it as well. No focus trap is used.
- After selecting a section from the menu, focus moves to the destination heading (`${id}-title`) in the next animation frame, without altering the scroll position.

### Direct Fragment Navigation

Opening or refreshing a URL with a fragment, such as `/#proyectos`, scrolls to the section. The section exists in the prerendered HTML, so the browser's native fragment navigation performs the scroll; no application code is involved (`Navbar.tsx` only reads the hash to mark the active link). The scroll can begin after the page has finished loading, and it is animated by the existing `scroll-behavior: smooth` rule (`navbar.module.css`). The final position respects the section's `scroll-margin-top`. This behavior was checked only in Chrome.

## 9. Contact Form and Integrations

The Contact section holds the only form in the application. `ContactForm` uses React Hook Form for validation and field state, with local component state only.

- Five fields: `nombre`, `email`, `asunto`, `tipo` and `mensaje`. The topic selector is a custom listbox (a `button` plus a `listbox` with roving focus and ARIA attributes); its options are declared in `TOPICS` in `ContactForm.tsx`.
- Errors render below their own field; `Alert` is never used for field validation. An invalid submission focuses the first invalid field (`shouldFocusError` is disabled and `setFocus` is used).
- One `Alert` lives in the alert area between the CAPTCHA and the submit button. The area has a dynamic height and reserves no fixed minimum: it shows the idle hint or the current alert and adapts to its content, so the form layout can shift vertically when a validation, error or success message appears or disappears. While submitting it is non-dismissible and has no timeout; the form sets `aria-busy`, and a synchronous ref guard plus a disabled submit button prevent duplicate submissions. An error stays until the user closes it and preserves every value. Success clears the form only after the submission succeeds and auto-dismisses.

Submission lives in `src/lib/contact.ts`, the only boundary that knows how a message leaves the form:

- `submitContactMessage` posts to Netlify Forms in production. In development (`import.meta.env.DEV`) it keeps a 1.6s simulation, so no request leaves the browser. In development, `?contact-error=1` rejects the simulated request; the switch is disabled in production builds and has no interface control.
- The production request is a `fetch` POST to `/` with `application/x-www-form-urlencoded`, `form-name=contacto`, the five fields, the `bot-field` honeypot and a `subject` field. `subject` is the fixed notification email subject; it is declared as a hidden input in the blueprint and sent by `contact.ts`, and both values must stay equal. The visitor's `email` field keeps setting the Reply-To of the notification.
- A 15s `AbortController` timeout applies. The request uses `redirect: "manual"` and success is only a direct 2xx response. `fetch` does not throw on HTTP errors, and Netlify rejects a submission that fails the reCAPTCHA check by redirecting back to the same page; a followed redirect would end in a normal 200 response that looks like a success. Therefore a redirect (an `opaqueredirect` response or any status of 300 or above), a non-2xx status, a network error and a timeout all reject and show the error state, never the success message.
- Netlify detects the form through the static blueprint `public/__forms.html` (hidden form `contacto` with `data-netlify`, `netlify-honeypot` and `data-netlify-recaptcha`). The visible React form carries no Netlify attributes, so Netlify never rewrites the prerendered markup. Field names in the blueprint, in `contact.ts` and in the form must stay in sync.
- The honeypot is a `hidden` input registered as `bot-field`, absent from the tab order and the accessibility tree. Spam filtering relies on Netlify's native filtering, the honeypot and the reCAPTCHA described below.
- Form detection and the notification recipient are configured in the Netlify dashboard, not in the repository.

### reCAPTCHA v2

The form uses Google reCAPTCHA v2 (checkbox) with Netlify's custom reCAPTCHA 2 validation, so no backend or Netlify Function is involved.

- **Rendering:** `Recaptcha.tsx` renders the widget explicitly between the message field and the alert area, aligned to the right edge of the form (the `captchaError` class aligns its field error the same way, without affecting the other field errors). Google's script (`api.js?render=explicit`) is loaded in the browser only when the widget is about to enter the viewport (an `IntersectionObserver` with a 400px margin), so the prerendered HTML contains only a fixed-height placeholder and hydration is unaffected. The widget follows the active theme (`dark` or `light` class on `<html>`; a theme change renders a new widget, so the checkbox must be solved again) and is scaled down below 304px of available width. If the script cannot load or the site key is missing, an error with a retry button replaces the placeholder and the submit stays blocked.
- **Token:** the solved widget reports a token to `ContactForm`. Submission is blocked without it (the field error "Confirma que no eres un robot." appears), and `contact.ts` refuses to post without it in production. The token is sent as `g-recaptcha-response`, the exact field name Netlify validates. A token is single-use, so the widget is reset after every attempt, and an expired token shows its own message.
- **Blueprint:** `public/__forms.html` declares `data-netlify-recaptcha="true"` on the form and an empty `<div data-netlify-recaptcha="true">`, as Netlify requires for JavaScript-rendered forms. The visible widget is independent of that `div`; the blueprint only tells Netlify to enforce the check for the `contacto` form.
- **Validation:** Netlify's servers validate `g-recaptcha-response` against Google with the secret key and accept the submission only if it is valid. The frontend never validates anything on its own and never sees the secret.
- **Development:** without `VITE_RECAPTCHA_SITE_KEY` the widget is not rendered and the simulation runs unchanged; with a key, the widget is required. In production the check is always required.

Environment variables (placeholders in `.env.example`; real values never go to Git):

| Variable | Where | Visibility |
|---|---|---|
| `VITE_RECAPTCHA_SITE_KEY` | Netlify environment (scope Builds, because Vite inlines it at build time) and `.env.local` | Public: it ends up in the frontend bundle |
| `SITE_RECAPTCHA_KEY` | Netlify environment (scope Builds and Runtime) | Public site key, used by Netlify |
| `SITE_RECAPTCHA_SECRET` | Netlify environment (scope Runtime) | Secret: never in the frontend, the repository or a `VITE_` variable |

The reCAPTCHA keys must be created for the production domain. Only a real production submission confirms the end-to-end validation; Netlify documents a rejected CAPTCHA as a redirect back to the same page but does not document the status codes for `fetch` submissions, so the strict handling above must be confirmed with one valid and one rejected submission after deployment.

`submitContactMessage` remains the single replacement point for the delivery mechanism. Keep the form and `Alert` behavior unchanged when changing it. Do not assume a backend or introduce additional external services without user approval.

## 10. Build, Rendering and Deployment

### Build and Prerendering

`pnpm build` runs four steps in order:

1. `tsc`: type checking.
2. `vite build`: the client build into `dist/`, with fingerprinted files under `dist/assets/`.
3. `vite build --ssr src/entry-server.tsx --outDir dist-ssr`: the SSR bundle used only at build time (`dist-ssr/` is not published and is ignored by Git).
4. `node scripts/prerender.mjs`: renders `<App />` through `entry-server.tsx`, injects the markup into the empty `<div id="root">` of `dist/index.html` and marks it `data-prerendered="true"`. The script fails the build if the root container is missing, the SSR output is empty, any of the five section IDs is absent, or a referenced `/assets/` file does not exist.

In production, `main.tsx` detects `data-prerendered="true"` and hydrates the existing markup; in development the container is empty and the application is mounted normally. Because the content is prerendered, the sections exist in the HTML before JavaScript runs.

### Deployment

The site is published on Netlify, and the published output is the build in `dist/` (it includes the copied `public/` files). The repository contains no `netlify.toml`, so no build or deployment settings are stored in it; form detection and the notification recipient are configured in the Netlify dashboard. The deployment files in the repository are in `public/`: `_headers`, `_redirects`, `404.html` and `__forms.html`. `_redirects` declares a single rule, a permanent (301) redirect from `/cv/vladimir_faundez_cv_2027.pdf` to `/cv/vladimir_faundez_cv.pdf`, so the URL of the CV before it was renamed keeps working. Netlify applies it only when no file exists at the old path, which is the case in the published output. Like `_headers`, it is copied to the publish directory by Vite, and its real effect can only be verified on a deployed site.

### Caching

`public/_headers` is copied to the publish directory by Vite and read by Netlify. It declares a single rule: `/assets/*` with `Cache-Control: public, max-age=31536000, immutable`. Vite writes a content hash in every file name under `/assets/`, so a changed file always gets a new URL and can be cached for one year. HTML documents, the CV PDF, favicons, `robots.txt`, the sitemap and the other files in `public/` are not fingerprinted and keep Netlify's default revalidation. The rule's real effect can only be verified on a deployed site.

## 11. SEO and Metadata

`index.html` is the source of the document metadata. The document language is `es` and the `<html>` element starts with the `dark` theme class.

- **Basic metadata:** `<title>`, the meta description and the canonical link, whose production URL is configured in `index.html`, plus the favicon and apple-touch icon links.
- **Social metadata:** Open Graph (`og:type`, `og:site_name`, `og:locale`, `og:url`, `og:title`, `og:description`, `og:image` with width, height and alt) and Twitter card tags (`summary_large_image`, title, description, image and image alt). `og:url` matches the canonical link, and the social image is `og-image.png` (1200×630) in `public/`, referenced by its absolute production URL.
- **Search Console:** a `google-site-verification` meta tag in `<head>` verifies ownership of the site. Keep it in `index.html`; removing it can revoke the verification.
- **Structured data:** a JSON-LD `@graph` declares `WebSite`, `ProfilePage` and `Person`, linked by `@id` (`#website`, `#webpage`, `#person`). `ProfilePage` carries a `primaryImageOfPage` (`ImageObject`). `Person` has an `address` (`PostalAddress`) and an `image` (`ImageObject`) that references the avatar by its absolute URL. The graph is rendered by `src/components/seo/StructuredData.tsx`, not by `index.html`, so the avatar URL is taken from the same import as `PROFILE.identity.avatar` and Vite resolves its real fingerprinted name in every build; nothing needs updating when the avatar file changes. The component is part of the prerendered markup, so the JSON-LD is present in the initial HTML (inside `<body>`).
- **Crawling:** `public/robots.txt` allows all crawlers and points to `public/sitemap.xml`, which lists the home page only. `__forms.html` and `404.html` are marked `noindex`.

The title, description and social texts are repeated in the Open Graph, Twitter and JSON-LD blocks. When the title, description or Hero wording changes, update `index.html` and `StructuredData.tsx` (the JSON-LD) so the metadata stays consistent.

## 12. Accessibility and Validation Decisions

The following decisions apply to the markup:

- **Explicit `role="list"` is intentionally kept** on the technology lists of the project cards and on the Skills category lists. Their CSS removes the list markers, and some browsers and screen readers (Safari with VoiceOver) may stop announcing such lists as lists without the explicit role. HTML validators may flag the role as redundant; this is accepted. The lists keep their `aria-label` and `aria-labelledby` names.
- **Native `required` without `aria-required`.** The contact form fields use the native `required` attribute only; the redundant `aria-required="true"` was removed.
- **`safeImageSrc` for SVG data URLs.** Vite inlines small SVGs as `data:` URLs and leaves `{` and `}` unencoded, which is not a valid URL. At least one of the logo SVGs carries an inline `<style>` block, so `SkillPill.tsx` runs every logo source through `safeImageSrc`, which percent-encodes the braces in `data:` URLs and leaves other sources unchanged. The SVG assets themselves are not modified.
- **Decorative glyphs.** The `❯` marks and the `[info]` label of the project cards are CSS generated content (`::before`) on empty elements marked `aria-hidden`, so they are not part of the heading or description text.

No complete accessibility audit against a WCAG level has been performed, so no conformance is claimed.

## 13. Development and Verification

Use PNPM for package management and project scripts:

```bash
pnpm dev
pnpm typecheck
pnpm build
pnpm preview
```

- `pnpm dev`: starts the local development server.
- `pnpm typecheck`: runs TypeScript validation (`tsc`).
- `pnpm build`: generates the production build (section 10).
- `pnpm preview`: serves the production build locally.

Run the relevant checks after implementation changes and report their results. Do not claim that a command or verification was completed unless it was actually executed.

## 14. Architecture Decision Ownership

The user has final authority over architectural decisions.

Agents may identify technical issues and propose improvements, but must not independently:

- Replace the approved technology stack.
- Add dependencies or external services.
- Introduce unnecessary architectural layers.
- Change application structure beyond the authorized scope.
- Expand the product into a different application type.

Architecture changes must be explained and approved before implementation. Any significant architectural change requires a clear explanation and explicit user approval.
