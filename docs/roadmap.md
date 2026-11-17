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

**Status: In Progress**

Consolidate the project documentation into a concise and consistent set of references.

Documents drafted and approved:

- `AGENTS.md`
- `PRODUCT.md`
- `DESIGN.md`
- `ARCHITECTURE.md`
- `docs/roadmap.md`

Remaining work:

- Incorporate the approved documents into the repository through a controlled OpenCode task.
- Review their consistency with the actual project structure and configuration.
- Identify discrepancies and report them before making any additional changes.
- Obtain user approval of the resulting documentation integration.

No application code changes are included in this stage.

### Stage 4 — Visual Design and Design System

**Status: Pending**

Translate the approved visual direction into concrete and validated interface decisions.

Main activities:

- Establish the overall visual composition.
- Evaluate typography during actual page construction, preserving the approved baseline.
- Define and validate spacing, surfaces, borders, radii and elevation.
- Establish reusable visual patterns for cards, buttons, fields, badges and other required components.
- Evaluate the dark and light themes in real interface compositions.
- Select the specific Toggles component for the theme selector, with user approval.
- Review accessibility and contrast during visual decisions.
- Create standalone HTML previews when they materially help evaluate alternatives.

The approved palette, typography baseline, responsive criteria and other established design decisions must be preserved.

This stage does not require every possible component or visual detail to be defined in advance. Decisions should be made according to actual implementation needs.

Reference: `DESIGN.md`.

### Stage 5 — Section Design and Composition

**Status: Pending**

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

**Status: Pending**

Implement the approved designs in the React application.

Main activities:

- Build shared interface components when justified.
- Implement the navigation and page composition.
- Develop each approved section incrementally.
- Implement the light and dark theme behavior.
- Integrate the approved interface iconography and technology logos.
- Implement the contact options and approved form solution.
- Maintain consistency with the documented architecture and design system.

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

**Status: Pending**

Perform the final quality review before considering the portfolio ready for publication.

Main activities:

- Review the complete experience and all five sections.
- Verify professional content accuracy.
- Run TypeScript validation and production builds.
- Check for runtime errors and broken interactions.
- Review links, contact options and CV access.
- Evaluate loading performance and asset optimization.
- Check metadata, document language and basic SEO requirements.
- Verify the final experience in the supported browsers and screen sizes.
- Resolve outstanding issues and obtain final user approval.

Deployment and publication details will be defined when release preparation is reached.

## 4. Working Principles

The roadmap must be followed incrementally.

- Work on one clearly defined task at a time.
- Respect dependencies between stages.
- Obtain user approval before moving from design proposals to production implementation.
- Use previews when they provide meaningful visual evaluation.
- Do not treat proposed changes as approved decisions.
- Update the roadmap when a milestone is completed, delayed or redefined.
- Avoid expanding the scope without explicit user approval.

The user has final authority over priorities, scope and completion decisions.

## 5. Current Project Position

The project has completed its initial technical foundation, product definition and official color system.

The main design and technical documentation has been drafted and approved, with repository integration and consistency review still pending.

The next immediate milestone is:

**Complete Stage 3 — Project Documentation.**

After documentation integration and review, proceed to Stage 4 — Visual Design and Design System.