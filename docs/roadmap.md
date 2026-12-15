# VFH Portfolio v3 — Roadmap

## 1. Purpose

This roadmap defines the main stages for planning, designing, implementing and validating VFH Portfolio v3.

Work must progress incrementally, with user approval at each relevant milestone.

The roadmap reflects the actual project state and must be updated when significant milestones are completed or priorities change.

## 2. Status Definitions

- **Completed:** The stage has been finished and approved.
- **In Progress:** Work has started but is not yet complete.
- **Pending:** Work has not started.
- **On Hold:** Work is temporarily paused.

A stage must not be marked as completed until its relevant work has been verified and approved.

## 3. Project Roadmap

### Stage 0 — Project Setup and Governance

**Status: Completed**

Establish the development environment, project foundation and working conventions.

Completed work:

- Initialize the V3 repository and project structure.
- Configure React, TypeScript, Vite, Tailwind CSS 4 and PNPM.
- Configure ShadCN UI and the `@/` import alias.
- Establish the `.opencode/skills/` environment.
- Define project governance and approval workflow.
- Configure the `temp/` workspace and Git exclusion.

### Stage 1 — Product Definition

**Status: Completed**

Define the purpose, audience, professional positioning and content scope.

Completed work:

- Establish the portfolio's objectives and target audience.
- Define the integrated professional identity:
  - IT Support.
  - Fullstack Developer.
  - RPA Automation.
- Approve the official professional headline.
- Define the five official sections and their order.
- Establish content integrity and language requirements.
- Define the product scope and exclusions.

Reference: `PRODUCT.md`.

### Stage 2 — Technical Foundation and Color System

**Status: Completed**

Establish and verify the technical foundation and official color system.

Completed work:

- Configure the initial application scaffold.
- Integrate Tailwind CSS 4.
- Configure the official color tokens.
- Implement Catppuccin Frappé as the dark theme.
- Implement Catppuccin Latte as the light theme.
- Configure the document language and initial theme.
- Verify development, TypeScript validation and production build.

Verification completed:

- `pnpm dev`
- `pnpm typecheck`
- `pnpm build`

Reference: `ARCHITECTURE.md` and `src/styles/globals.css`.

### Stage 3 — Project Documentation

**Status: Completed**

Consolidate the project documentation into a concise and consistent set of references.

Completed work:

- Draft and approve `AGENTS.md`.
- Draft and approve `PRODUCT.md`.
- Draft and approve `DESIGN.md`.
- Draft and approve `ARCHITECTURE.md`.
- Draft and approve `docs/roadmap.md`.
- Incorporate the approved documentation into the repository.
- Review the documentation and resolve the identified corrections.
- Approve the resulting documentation set.

No application code changes are included in this stage.

### Stage 4 — Visual Design and Design System

**Status: Completed**

Translate the approved visual direction into concrete and validated interface decisions.

Completed work:

- Establish the official visual foundation using Catppuccin Frappé and Catppuccin Latte.
- Establish the typography baseline using JetBrains Mono.
- Define the general layout, container, spacing and responsive criteria.
- Establish the general conventions for surfaces, borders and elevation.
- Define and approve the C6 Teal + Peach background effect.
- Define and approve the button interaction treatments:
  - B1 — Corner indicators.
  - B2 — Glow treatment.
  - B3 — Press feedback.
  - B4 — Directional icon movement.
- Define and approve the badge treatments:
  - BA1 — Badge Live.
  - BA2 — Block Cursor Status.
- Define and approve the AL1 alert types, `base` and `line` variants, neutral generic presentation and interaction behavior.
- Select the `Spin` component from Toggles for the theme selector.
- Complete and approve the visual exploration of the project cards:
  - Standard and featured card variants.
  - Terminal-inspired header.
  - CRT preview area.
  - Featured and category badges.
  - Project title and description.
  - Technology presentation.
  - GitHub and Demo actions.
  - Responsive behavior.
  - Frappé and Latte adaptations.
- Document the approved project-card specifications in `DESIGN.md`.
- Approve the definitive BIOS/Vim project-card design, derived from Contact and Footer, including the compact dark `[info]` chip.
- Approve the Profile card BIOS/Vim shell, statusline and ghost actions.
- Approve the Timeline job card BIOS frame and terminal bar.
- Complete the Profile section contrast audit and approve the Latte/accent/ink corrections.
- Define and approve the Hero composition and its Roles module visual direction.
- Define and approve the BIOS / System Setup Footer composition, including its sequential role-selection animation and compact action matrix.

The visual system was defined according to actual implementation needs and is fully applied in the implemented interface. The approved palette, typography baseline, responsive criteria and other established design decisions must be preserved.

The definitive BIOS/Vim project-card design is approved and implemented in production, including the compact dark `[info]` chip. The ProjectCard integration is complete.

The Profile card and Timeline job card BIOS adaptations are approved, including the audited contrast corrections. Their production integration is complete.

The known contrast gaps in the Hero and Footer for Latte are recorded in section 4 and remain pending approval.

Reference: `DESIGN.md`.

### Stage 5 — Section Design and Composition

**Status: Completed**

The Hero, Profile, Projects, Skills and Contact compositions are designed, approved and implemented, together with the closing Footer. All five official sections have an approved design.

Define the composition, content hierarchy and responsive behavior of each official section.

Work through the sections individually:

1. Hero.
2. Perfil.
3. Proyectos.
4. Habilidades.
5. Contacto.

For each section:

- Review the available and verified content.
- Identify its purpose and information hierarchy.
- Define its visual composition.
- Evaluate relevant references and alternatives.
- Create previews when useful.
- Review responsive behavior.
- Obtain approval before production implementation.

Do not invent professional information or use sample content as verified portfolio content.

The five official sections must remain in their approved order.

### Stage 6 — Interface Implementation

**Status: In Progress**

Implement the approved designs in the React application.

The Navbar, Hero, Profile, Projects, Skills, Contact and Footer are implemented, documented and published. The contact email and CV links are final, and the contact form submits to Netlify Forms in production.

Completed work:

- Implement the navigation shell: fixed header, responsive menu, theme selector, skip link and back-to-top control.
- Implement the Scrollspy and the active-section behavior.
- Implement theme switching between Frappé and Latte.
- Implement keyboard focus management after navigation from the mobile menu.
- Implement the shared `Button` and `ButtonLink` components with the approved variants, icon positions and disabled state.
- Integrate the approved B1–B4 button interactions.
- Integrate the approved CRT Activation + Phosphor Pulse click effect, including its compatibility sequence with B1.
- Validate the button components with `pnpm typecheck` and `pnpm build`.
- Implement and validate the shared `Alert` (AL1) component with its six types, `base` and `line` variants, configurable timeout, keyboard closing and reduced-motion support.
- Integrate JetBrains Mono locally with its WOFF2 asset and OFL license.
- Implement the Hero, RoleModule and Terminal components with the approved visual treatment.
- Integrate the Hero with the fixed Navbar, anchors, scrollspy and mobile focus flow.
- Validate the Hero at desktop, intermediate and mobile widths, both themes and reduced motion.
- Complete the joint Navbar + Hero composition validation.
- Document the definitive Navbar and Hero implementation.
- Implement the Profile section with its Profile Card, professional summary, statistics and experience timeline.
- Centralize the professional identity and experience data, sharing the identity with Hero.
- Integrate the Profile with the application navigation, scrollspy and mobile heading focus.
- Validate the Profile at desktop, intermediate and mobile widths, both themes and reduced motion.
- Document the definitive Profile implementation.
- Integrate the BIOS Profile card frame, tinted panel, statusline and ghost actions.
- Keep the Profile card outer frame and statusline static on card hover, matching the Timeline/Contact behavior; preserve the independent terminal-control hover.
- Integrate the BIOS Timeline job card frame and terminal bar while keeping its card surface and internal CRT treatment.
- Apply the Profile contrast corrections: Latte section accent/title sky, audited text inks and hover treatments without low-contrast background tints.
- Validate the Profile BIOS integration with `pnpm typecheck`, `pnpm build`, both themes, responsive widths and reduced motion.
- Implement the Skills section with its category rows and technology pills.
- Centralize the category and technology catalog and the local SVGL logo assets in the data layer.
- Validate the Skills section at desktop, intermediate and mobile widths in both themes.
- Document the definitive Skills implementation.
- Finalize the approved Skills Status Vim refinement: compact 12px rows, leading syntax-number slash, 3px active rail, block cursor, Vim statusline and j/k, arrow, Home/End navigation.
- Close the Skills section after final user approval.
- Implement the Projects section with its responsive card grid and project cards.
- Centralize the project categories and project records in the data layer.
- Validate the Projects section at desktop, intermediate and mobile widths in both themes.
- Document the definitive Projects implementation.
- Redesign `ProjectCard` with the approved BIOS/Vim language: square frame, terminal statusline header, centered title marks, dark category badge, CRT treatment and Footer-style actions.
- Wrap the `[info]` label in a compact dark chip inside the description paragraph, reusing the Contact `NORMAL` chip tokens.
- Replace the sample projects with the five real projects and update the Projects heading and intro (`De la práctica a la solución`).
- Organize project cover images under `src/assets/projects/<project-id>/` and import them through Vite.
- Adjust the project card title typography (20px/700 on desktop, 18px on mobile).
- Implement the reusable `ImageLightbox` (native modal dialog with open/close transitions, Escape, outside-click and close-button closing, focus return, scroll lock and reduced-motion support) and integrate it with the project cards that have a cover image.
- Validate the completed Projects section with `pnpm typecheck`, `pnpm build`, both themes, responsive widths and reduced motion.
- Document the final Projects implementation, project data and Image Lightbox.
- Update the Skills catalog to eight categories and 52 technologies and remove the section intro paragraph.
- Finalize the Hero content: statistics, description and the CV button.
- Update the Profile content: the professional summary, the experience timeline with its three positions, the services and `administrativo` looking-for tag, and the three statistics with their responsive chevron layout (three columns, or two with the last spanning the row).
- Integrate the real email (`mailto:`) and the CV PDF (`public/cv/`, opened in a new tab) in the Hero, Profile Card, Contact and Footer, centralized in `PROFILE.links`.
- Replace the simulated contact submission with Netlify Forms in production (`src/lib/contact.ts` and the `public/__forms.html` blueprint), with a custom notification subject; rename the RPA topic option to `Automatizaciones`.
- Update the Footer description and compute the copyright year at runtime with an inline Tabler copyright icon.
- Add the static CRT layer to the Navbar and its responsive dropdown and set both to a 2px corner radius.
- Implement the Contact section with its profile panel, social links, CV footer and five-field form.
- Install React Hook Form and implement the approved validation rules with per-field error presentation.
- Implement the custom topic listbox with keyboard and ARIA behavior.
- Integrate AL1 in the reserved area with the loading, error and success states; extend the Alert API with `dismissible`.
- Implement the isolated simulated submission and the development-only error switch.
- Validate Contact with `pnpm typecheck`, `pnpm build`, responsive widths, both themes, keyboard navigation and reduced motion.
- Document the definitive Contact implementation.
- Implement the approved BIOS / System Setup Footer with its identity, sequential role selection, contact action matrix and centered copyright bar.
- Integrate the Footer after Contact in `App.tsx` without altering the existing sections.
- Respect `prefers-reduced-motion` in the Footer role cycle and keep the compact action hover faithful to the approved preview.
- Validate the Footer with `pnpm typecheck`, `pnpm build` and static integration checks.
- Document the definitive Footer implementation.
- Optimize the project covers: convert them to WebP (`cover.webp` up to 1920px for the Lightbox and `cover-thumb.webp` at 960px for the cards), add the optional `thumbnail` field to `ProjectImage` and remove the original JPEG files. The three covers went from about 2.3 MB to about 279 KB, with about 87 KB of thumbnails loaded by the cards.
- Add `public/_headers` with an immutable one-year `Cache-Control` for the fingerprinted `/assets/*` files only; HTML and the other non-fingerprinted files keep their default revalidation.
- Shorten the document title and update the meta description, Open Graph and Twitter metadata to match the current Hero and Profile content.
- Update the JSON-LD: `PostalAddress` for Santiago, Chile, the avatar `ImageObject` and the new title and description, keeping the `@id` relationships.
- Move the project card `❯` marks and the `[info]` label to CSS generated content, hidden from the accessible text, without visual changes.
- Verify direct fragment navigation (`/#proyectos`) on the local production build and the published site: it scrolls to the section (smooth scroll, which can begin after the page loads) in direct navigation, refresh and a new tab. Verified in Chrome only.
- Publish the portfolio on Netlify with automatic deployment from `main`, prerendered HTML (`src/entry-server.tsx` and `scripts/prerender.mjs`), `robots.txt`, `sitemap.xml` and `404.html`.
- Verify the cache headers in production: `/assets/*` is served as immutable for one year, while HTML and other non-fingerprinted files keep revalidation.
- Resolve the W3C HTML validation issues: encode the braces of the SVG data URL (`safeImageSrc`) and remove the redundant `aria-required` attributes. The 13 explicit `role="list"` attributes are intentionally kept for Safari and VoiceOver, so their validator notice remains.
- Add the Google Search Console verification tag. Ownership is verified, the sitemap was submitted and read successfully, and the user confirmed that the site is indexed.
- Rename the project metric in the Hero and the Profile to `+10 Proyectos profesionales`; it counts the projects of the whole career, not the five shown in Projects.
- Verify the contact form delivery through Netlify Forms in production (approved by the user).
- Complete the functional and visual verification of the button interactions, including the click effect, its reduced-motion behavior and the B3 press interaction (approved by the user).

Remaining work:

- No mandatory implementation work remains. The stage closes with the Stage 7 validation and the Stage 8 final review.

Implementation must follow the approved previews and decisions.

Preview approval does not automatically authorize production integration.

### Stage 7 — Responsive Design and Accessibility Validation

**Status: Pending**

Validate the implemented landing page across relevant screen sizes and interaction contexts.

Main activities:

- Review mobile, tablet and desktop layouts.
- Verify spacing, alignment and content readability.
- Check navigation and interactive elements.
- Validate keyboard navigation and visible focus states.
- Review contrast in both themes.
- Verify appropriate touch targets.
- Review hover, active, disabled and loading states where applicable.
- Correct visual or functional inconsistencies.

Responsive and accessibility decisions must respect the approved design criteria.

### Stage 8 — Quality Assurance and Release Preparation

**Status: In Progress**

Perform the final quality review before considering the portfolio ready for publication.

Main activities:

- Review the complete experience, all five sections and the Footer.
- Verify professional content accuracy.
- Run TypeScript validation and production builds.
- Check for runtime errors and broken interactions.
- Review links, contact options and CV access.
- Evaluate loading performance. The project covers are already optimized and fingerprinted assets have a long cache policy; optional follow-ups are a font preload and the main-thread rendering cost (style recalculation and layout on a large DOM with continuous CSS animations), which would need design-neutral changes.
- Check metadata, document language and basic SEO requirements. The title, meta description, Open Graph/Twitter metadata and JSON-LD are updated and the site is indexed in Google Search Console. Optional follow-ups: the `❯` mark in the Profile card heading (it still renders as real text) and `theme-color`, web manifest or PDF metadata, which have not been approved.
- Verify the final experience in the supported browsers and screen sizes. Only Chrome has been tested; checking the experience, including direct fragment navigation (`/#proyectos`), in Safari and Firefox is an outstanding compatibility check that does not block project closure.
- Resolve outstanding issues and obtain final user approval.

The portfolio is already published at `https://vfh-portfolio.netlify.app/` and deploys automatically from `main`.

## 4. Pending Improvements and Known Issues

The following items have been identified but are not resolved or approved for implementation. All sections are implemented and published; these items are content, contrast, product or verification decisions that remain open.

### Hero content and links

The Hero content is final. The current approved statistics are `+4 Años de Experiencia`, `+10 Proyectos profesionales` and `Cafés Consumidos` (infinity), and `Descargar CV` opens `/cv/vladimir_faundez_cv_2027.pdf` in a new tab. The statistics are declared in `Hero.tsx` and are not shared with `PROFILE.stats`, so any future change to the project or experience figures must be applied in both places. The `+10` figure counts the professional projects of the whole career, including those in the CV, not the five shown in Projects.

### Projects content and links

The five projects in `src/data/projects.ts` are real content. Two of them, `sistema-reserva-restaurantes` and `consulta-tributaria-sii`, still have no cover image and render the empty CRT surface; their covers remain pending. The three existing covers are optimized WebP files (full-size cover for the Lightbox and a smaller thumbnail for the card). A future gallery with several images per project is anticipated but not implemented.

### Hero Latte contrast

The approved Latte visuals use the existing muted and success tokens for the description, statistics and terminal secondary text, and the G3 sky stop in the title. Their calculated contrast is below WCAG AA at the current sizes. A correction using existing tokens remains pending approval; no color was changed silently.

### Footer Latte contrast

The Footer keeps the approved Latte selection mix for the active role and the solid action hover. Its calculated contrast for the small text is approximately 4.1:1, below WCAG AA. A correction using existing tokens remains pending approval; no color was changed.

### Hero Roles pause

The approved Hero does not include a pause control for the roles rotation. Rotation stops only under reduced motion. Adding a visible pause affordance remains a pending product decision.

## 5. Working Principles

The roadmap must be followed incrementally.

- Work on one clearly defined task at a time.
- Respect dependencies between stages.
- Obtain user approval before moving from design proposals to production implementation.
- Use previews when they provide meaningful visual evaluation.
- Do not treat proposed changes as approved decisions.
- Update the roadmap when a milestone is completed, delayed or redefined.
- Avoid expanding the scope without explicit user approval.

The user has final authority over priorities, scope and completion decisions.

## 6. Current Project Position

The project has completed its technical foundation, product definition, color system, documentation, visual design and section design stages. The portfolio is published at `https://vfh-portfolio.netlify.app/`, deploys automatically from `main` and is indexed in Google Search Console.

All sections and the Footer are implemented, validated and documented. Projects shows five real projects with the approved BIOS/Vim card design and opens cover images in the reusable `ImageLightbox`; two projects still lack a cover image. The Hero, Contact and Footer use the final email and CV links, and the contact form submits to Netlify Forms in production. SEO metadata, structured data, image optimization, cache headers and the W3C validation corrections are completed. Chrome is the only browser tested so far.

What remains is the formal responsive and accessibility validation (Stage 7), the pending Latte contrast decisions in the Hero and Footer, and the final quality review and approval (Stage 8). Safari and Firefox testing is an outstanding compatibility check that does not block project closure.

The next immediate milestone is:

**Carry out the responsive and accessibility validation and the final review for project closure.**