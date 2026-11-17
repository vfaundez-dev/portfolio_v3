# DESIGN.md

## 1. Design Direction

VFH Portfolio v3 must have a modern, professional and coherent visual identity.

The design should communicate technical competence, versatility and personality without looking like an administrative dashboard, generic template or overly complex application interface.

The experience must prioritize:

- Clear visual hierarchy.
- Readable and well-organized content.
- Consistent spacing and alignment.
- Appropriate visual emphasis on Projects and Skills.
- Responsive layouts that adapt to their content.
- Accessible interaction and readable contrast.

The visual direction must remain consistent across all five sections.

## 2. Color System

The official color palettes are:

- **Catppuccin Frappé:** dark theme.
- **Catppuccin Latte:** light theme.

Catppuccin Mocha is permanently excluded from the project.

The exact color values and semantic token mappings are implemented in `src/styles/globals.css`. This file is the source of truth for the actual color definitions.

Do not duplicate the complete palette in this document or independently redefine its values.

### Color Usage

- Use Mantle as the primary page background.
- Use Base for cards and elevated content surfaces.
- Distinguish cards from their backgrounds without relying on heavy shadows.
- Use accent colors selectively to establish hierarchy and highlight relevant elements.
- Do not assume every available palette token must be used.

In the Latte theme, Teal, Flamingo, Green, Yellow and Sapphire do not provide sufficient contrast for small text in their full accent colors. Prefer using them for borders, icons, indicators, focus treatments or badge backgrounds rather than small text.

Backgrounds and headers should use gradients instead of plain solid-color treatments, while respecting the official palette and maintaining sufficient readability.

### Theme Selection

The interface supports dark and light themes.

The theme selector (`ToggleTheme`) will use the Toggles library: https://toggles.dev/

The user must choose the specific component before it is selected or implemented. Do not independently choose a component from the library.

## 3. Typography

JetBrains Mono is the project typeface.

The approved typography baseline is:

- Font family: JetBrains Mono.
- Font weights: 400, 500 and 600.
- Base text: 16px.
- Secondary text: 14px.
- Metadata: 12px.
- Display text: 36–52px.
- Section and major titles: 26–32px.
- Subtitles: 20px.
- Highlight text: 18px.

Display and title sizes should use fluid scaling with CSS `clamp()` where appropriate.

Preserve this typography baseline during implementation. Any adjustments must be evaluated while building the actual landing page rather than changing the established scale in advance.

Do not introduce additional typefaces without user approval.

## 4. Layout and Containers

The main content should use a centered container with a maximum width of 1280px, including its internal horizontal padding.

The previously established useful content width is approximately 1216px.

### Horizontal Padding

| Viewport width | Horizontal padding |
|---|---:|
| Below 640px | 16px |
| 640px–1023px | 24px |
| 1024px and above | 32px |

The content must remain visually balanced and must not stretch excessively on large screens.

## 5. Responsive Design

The design follows a mobile-first and content-driven approach.

### General Rules

- Below 640px, use a single-column layout.
- From 768px, two-column layouts may be introduced when the content supports them.
- Two columns are not mandatory at any breakpoint.
- Preserve a single column when multiple columns would compress content or reduce readability.
- From 768px through 1099px, use 32px as the reference gap between columns.
- From 1100px, increase the reference column gap to 48px.

Responsive decisions must consider actual content, available width and visual balance rather than relying exclusively on fixed breakpoints.

### Grid Composition

Use a flexible grid approach:

- Establish the main page composition with a general layout grid.
- Use internal grids for repeated elements such as cards or grouped content.
- A 12-column grid may be used when it benefits a particular composition, but it is not mandatory.
- Flexible proportions such as 50/50, 60/40 or 40/60 may be used when appropriate.
- Align elements to the top by default, using vertical centering or asymmetrical compositions when they improve the design.
- Equal card heights are optional and should only be applied when visually useful.

Grid and column decisions must be validated against the actual content of each section.

## 6. Spacing and Component Dimensions

Spacing must be consistent and provide sufficient separation between content groups.

### Section Spacing

The approved reference values for vertical spacing between sections are:

| Viewport width | Vertical section spacing |
|---|---:|
| Below 640px | 48px |
| 640px–1023px | 64px |
| 1024px and above | 96px |

Preserve these values as the baseline. They may be evaluated and adjusted during actual landing page construction if necessary.

### Component Spacing

Previously established values may serve as initial references:

- Card internal padding: 24px.
- Card separation: 24px.
- Paragraph spacing: 16px.
- Long-form text reading width: approximately 64ch.
- Minimum reference control height: 44px.

These values should be evaluated in context rather than applied mechanically to every component.

Touch target dimensions must be evaluated independently from visual control height.

## 7. Surfaces, Borders and Elevation

### Cards and Surfaces

Cards should be visually distinguishable from their surroundings without excessive decoration.

Prefer subtle surface differences and restrained elevation.

### Borders

Use subtle, selective borders.

The previously approved hairline border reference is 0.5px. Apply it only where it improves separation or visual definition.

### Border Radius

Use consistent corner treatments across related components.

Previously explored values for cards, buttons, fields, labels and badges are references to be reviewed during component design, not mandatory global values.

### Shadows

Use subtle and selective shadows.

Avoid heavy shadows, excessive depth and unnecessary decorative effects.

## 8. Components and Visual Conventions

Components must follow the established visual identity and remain consistent across sections.

Do not introduce additional component libraries or visual conventions without justification and user approval.

### UI Iconography

The project has two exclusive icon sources with different purposes:

- Tabler Icons: general interface iconography, including navigation, actions, links and interface states.
- SVGL: technology and tool logos displayed in the Skills section.

Do not interchange these sources or introduce another icon library without approval.

### Badges

A previously established badge treatment uses:

- Background: 15% accent opacity.
- Border: 40% accent opacity.
- Text: full accent color.

This is a visual reference, not a mandatory treatment for every badge. Evaluate readability and contrast in the actual context, especially in the light theme.

## 9. Accessibility and Interaction States

Accessibility must be considered throughout design and implementation.

Evaluate:

- Text and interface contrast.
- Readable typography and content hierarchy.
- Keyboard navigation.
- Visible and consistent focus indicators.
- Hover, active, disabled and loading states when relevant.
- Appropriate touch targets.
- Semantic and understandable interface elements.

Do not modify the official palette values to solve a contrast issue without user approval.

First evaluate semantic color usage, component treatment, background selection and visual context.

The applicable accessibility conformance target remains to be defined.

## 10. Design References and Previews

Use visual references when available and relevant to the current task.

A new reference is not required for every design activity. Consult the user when it is unclear whether a reference exists.

Previously reviewed references and approved previews may be reused when relevant, unless the user provides a new direction.

Do not treat unreviewed references or generated proposals as approved design decisions.

Previews must follow the project's general rules in `AGENTS.md`.

## 11. Design Decision Ownership

The user has final authority over the visual identity and all design decisions.

Agents and Impeccable may evaluate the design, identify issues and propose improvements, but must not independently replace approved decisions.

Distinguish approved visual rules from provisional references and pending decisions.

Any change to the official palette, typography, visual direction or established design conventions requires explicit user approval.