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

- Use Catppuccin Crust as the global page background in both themes, through the `--site-background` semantic token defined in `src/styles/globals.css`.
- The approved C6 (Teal + Peach) background effect uses this surface as its base.
- Preserve the existing `--background` token and its values.
- Use Base for cards and elevated content surfaces.
- Distinguish cards from their backgrounds without relying on heavy shadows.
- Use accent colors selectively to establish hierarchy and highlight relevant elements.
- Do not assume every available palette token must be used.

In the Latte theme, Teal, Flamingo, Green, Yellow and Sapphire do not provide sufficient contrast for small text in their full accent colors. Prefer using them for borders, icons, indicators, focus treatments or badge backgrounds rather than small text.

Backgrounds and headers should use gradients instead of plain solid-color treatments, while respecting the official palette and maintaining sufficient readability.

### Theme Selection

The interface supports dark and light themes.

The theme selector uses the Toggles library: https://toggles.dev/

The approved component is `Spin`. Do not replace it or select another component from the library without user approval.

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

### Buttons

- All buttons use square corners (`border-radius: 0`).
- Preserve the approved button variants, visual treatments, and interaction effects.
- B1: Corner indicators appear on hover and focus.
- B2: Stepped background effect with glow.
- The approved B2 glow uses a 12px blur radius and 35% opacity.
- B3: Press feedback.
- B4: Horizontal icon movement.
- Preserve the approved Frappé and Latte color treatments, focus indicators, and interaction states.

#### Click Effect: CRT Activation + Phosphor Pulse

- CRT Activation is the official click effect for `Button` and `ButtonLink`.
- Phosphor Pulse is the approved corner animation of the click effect.
- Text and icons use the semantic foreground of each variant.
- The CRT grid, the downward scan line and the illuminated border use variant-aware accent tones.
- The effect supports all six variants: primary, secondary, success, warning, danger and highlight.
- Both Frappé and Latte themes are supported.

B1 compatibility with the click effect:

1. B1 remains visible in its normal, hover and focus-visible states.
2. When CRT Activation starts, B1 disappears immediately.
3. Phosphor Pulse temporarily occupies the corner-indicator position.
4. When the click effect ends, B1 returns using its original 150ms opacity transition.
5. The keyboard focus outline remains visible throughout.

### UI Iconography

The project has two exclusive icon sources with different purposes:

- Tabler Icons: general interface iconography, including navigation, actions, links and interface states.
- SVGL: technology and tool logos displayed in the Skills section.

Do not interchange these sources or introduce another icon library without approval.

### Badges

Two approved badge types are used for status information:

- BA1 — Badge Live.
- BA2 — Block Cursor Status.

Both share the compact pill geometry: `--card` background, `--border` base border, `--muted-foreground` text, 13px type, `3px 12px` padding and fully rounded corners. They remain non-interactive labels.

#### BA1 — Badge Live

- Green status dot using `--success`.
- Continuous ping animation with a 1.6s ease-out cycle.
- Hover uses the approved **E — Balanced Glow** treatment:
  - Border: `--success` at 40%.
  - Ring: 1px at 16%.
  - External halo: 14px at 22%.
  - Inner illumination: 4px at 8%.
  - Text: `--success`.
  - Dot illumination: 5px at 25%.

#### BA2 — Block Cursor Status

- Block cursor (`▍`) in `--success`, blinking with a 1s step-end cycle.
- Static **E — Balanced Glow** treatment, since this badge has no hover state:
  - Border: `--success` at 35%.
  - External halo: 12px at 12%.
  - Cursor illumination: 6px at 25%.

Glow intensities are derived with `color-mix` from the semantic success token. No additional pulsing effects are introduced.

With reduced motion, ping and blink are disabled and the badges remain visible in their static state.

### Chips

- Chips use a pill shape (`border-radius: 999px`).
- Base appearance: `--card` background, `--border` border, and `--muted-foreground` text.
- Use 12px text, 3px 10px padding, and a 0.5px border.
- Chips are non-interactive visual elements (`span`).

#### Hover — Effect 05: Inner Light

- Change the border color to `--primary`.
- Apply an inset glow using `inset 0 0 10px`.
- The glow uses `color-mix()` with `--primary` and an adjustable opacity.
- The glow must remain inside the chip.
- Do not add external glow, reflections, or additional lighting effects.
- Keep the background and text color unchanged on hover.
- Do not apply scaling, translation, elevation, or positional movement.
- Only border color and box shadow transition, using 180ms.
- Preserve the chip's dimensions and layout during hover.

Respect reduced-motion preferences by disabling transitions.

### Project Cards

Project cards use a terminal-inspired visual language that combines a structured information layout with selected retro CRT effects.

The approved visual reference is:

https://card-proyect-retro.netlify.app/

The supplied project-card HTML reference and the approved standalone preview are additional design references. Use them to preserve the approved visual direction rather than copying their complete layout or introducing unrelated effects.

#### Card Variants

Two project-card variants are defined:

- **Standard project card:** primarily textual, presenting the project's information and available actions.
- **Featured project card:** includes a visual preview area with the approved terminal and CRT treatment.

All featured project cards must share the same approved structure and visual conventions. Their content, image and project information may vary.

#### Featured Card Structure

The featured card follows this order:

1. Terminal header.
2. CRT preview area.
3. Project title.
4. Terminal-style description.
5. Technologies.
6. Project actions.

#### Terminal Header

The top bar uses a Linux terminal-inspired appearance.

It contains:

- A Tabler terminal icon.
- A dynamic project path in the format `vfh@dev: ~/proyectos/{slug}`.
- Three window controls aligned at the opposite end.

The header has a height of approximately 32px, an independent background surface, a subtle bottom border and compact monospaced text.

The project slug must be derived from the corresponding project rather than hardcoded as a shared value.

#### CRT Preview Area

The preview area uses a 16:10 aspect ratio and a retro CRT-inspired frame.

Its visual treatment includes:

- A dark background surface.
- A defined inner frame and subtle inset depth.
- A radial vignette.
- CRT scanlines.
- A non-interactive overlay that does not interfere with pointer interaction.
- An image that fills the available area when a project image is provided, using `object-fit: cover`.

The image must appear above the CRT background treatment.

The preview area includes two independent badges:

- **Featured badge:** a compact circular badge containing only a star icon.
- **Category badge:** positioned in the upper-right area and identifying the project category or type.

The featured badge uses the active theme's Flamingo semantic color.

Its neon treatment is compact and becomes more intense when the pointer hovers over the card as a whole. The effect must not depend on hovering directly over the badge.

When the card is not hovered, the badge retains its normal appearance.

Do not add unrelated decorative elements to the lower-left area of the preview.

#### Project Title

The project title uses a bold monospaced treatment, approximately 22px.

It uses the appropriate theme-aware accent color and includes a `❯` terminal-style indicator with a transition.

The title must remain readable and must not be replaced by decorative text.

#### Project Description

The description is presented inside a terminal-inspired container.

- The `[info]` label appears at the beginning of the same line as the description.
- The label uses the semantic informational color.
- The description uses the main foreground text color.
- The text is compact, approximately 12px, with a line height around 1.65.
- The visible description is limited to approximately three lines.

The container includes a very subtle inset shadow to provide depth.

The inset treatment must adapt to Frappé and Latte, preserve readability and avoid excessive darkening.

Do not change the description container's approved structure or introduce unnecessary decoration.

#### Technologies

Technologies are presented as a numbered, terminal-style text list.

- Use sequential numeric identifiers.
- Do not use chips, pills or individual technology badges.
- Preserve the compact monospaced appearance.
- Individual technology entries may have their own hover treatment.
- Hovering the card may activate the approved general container effect, using the corresponding theme-aware colors.

The technology presentation must remain readable and adapt to the available card width.

#### Project Actions

The card provides two actions, positioned at opposite ends:

- **GitHub:** secondary, transparent or outlined treatment.
- **Demo:** primary, solid treatment.

Both actions use the approved button interaction conventions:

- B1: Corner indicators.
- B2: Glow treatment.
- B3: Press feedback with a 1px vertical displacement.
- B4: Directional icon movement, following the selected button treatment.

Preserve the approved button geometry, square corners and theme-aware colors.

If a project does not have a GitHub or Demo URL, the corresponding action must remain disabled while preserving its layout and dimensions.

Disabled actions must not behave as active links.

#### Responsive Behavior

Project cards must adapt to their available container width using CSS Container Queries.

Validate the card across widths from approximately 240px to 480px.

Specific reference adjustments:

- Around 340px, reduce internal padding, title size and technology spacing as necessary.
- Around 300px, hide the central window control to prevent visual crowding.

Preserve the content hierarchy, readability and action usability at narrow widths.

Do not rely exclusively on viewport breakpoints when the card's container width provides a more accurate basis for adaptation.

#### Theme Adaptation

The project card must support both official themes:

- Catppuccin Frappé.
- Catppuccin Latte.

All card surfaces, text, borders, accents, inset shadows and glow treatments must use the existing semantic design tokens.

Do not introduce an independent palette, duplicate HEX values or use colors outside the official project system.

The Latte version must preserve sufficient contrast, particularly in the description and technology areas.

#### Interaction and Accessibility

- Hover effects must not alter the card's content structure or cause layout shifts.
- Interactive actions must have clear focus-visible states.
- Disabled actions must be distinguishable and non-functional.
- Decorative CRT overlays must not intercept pointer events.
- Respect `prefers-reduced-motion` for non-essential movement and transitions.
- Maintain readable content and usable actions at narrow widths.

The approved project-card preview establishes the visual direction. Production implementation requires separate explicit user approval.

### Navigation

The navigation bar is a fixed application shell that remains available while scrolling.

- Height: 64px, separated 10px from the top edge, maximum width 1100px and horizontally centered.
- Surface: translucent treatment derived from the C6 background, with blur and saturation. Opacity increases once the page is scrolled.
- Composition: brand logo on the left, the five section links centered, theme selector and responsive menu control on the right.
- Section links are numbered with CSS counters (`01`–`05`). The active section is marked with `*` and receives the active background treatment. Only one link is active at a time.
- The theme selector reflects the current theme state and keeps a visible focus indicator.
- Below 861px the section links collapse into a dropdown menu with an almost opaque surface, a subtle border and a soft shadow. Escape and outside clicks close it. It is a disclosure, not a modal, and has no focus trap.
- A floating back-to-top control appears after scrolling down, is hidden and inert at the top, and returns to the beginning of the page.
- Transitions are suppressed when `prefers-reduced-motion` is enabled.

Scrollspy, history behavior and focus management are specified in `ARCHITECTURE.md`.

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