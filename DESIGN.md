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

- Font family: JetBrains Mono, loaded locally from the project's WOFF2 asset.
- Font weights: 400, 500 and 600, plus 800 for approved display and emphasis uses: the Hero title and statistics, the Profile card name and statistics values, and the Timeline detail role heading. The Project card title uses 700.
- Base text: 16px.
- Secondary text: 14px.
- Metadata: 12px.
- Display text: 36–52px, with the approved Hero title exception up to 62.4px (3.9rem) on desktop and a 41.6px (2.6rem) floor below 768px. The Hero name may wrap to two lines at 390/340.
- The Hero greeting remains 0.64em of the title to preserve the hierarchy.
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

The approved Hero uses a section-specific fluid horizontal padding of `clamp(16px, 4vw, 32px)` inside the 1280px container. This preserves the approved composition at intermediate widths and is the reference for future section containers.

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

The Hero uses a viewport-based minimum height on desktop and preserves its approved top inset and bottom spacing. Its specific behavior is documented in §8 Hero.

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

The compact actions of the project cards, the Profile Card and the Contact form use the same B1–B4 visual conventions with their own compact geometry. They do not run the CRT click effect, which remains exclusive to `Button` and `ButtonLink`.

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

### Alerts

AL1 is the approved alert system for form feedback and interface states, implemented as the shared `Alert` component.

#### Types

Six types are defined:

- **Success:** `--success` accent and `circle-check` icon.
- **Info:** `--info` accent and `info-circle` icon.
- **Warning:** `--warning` accent and `alert-triangle` icon.
- **Error:** `--destructive` accent and `alert-circle` icon.
- **Loading:** `--brand` accent and `loader-2` icon, rotating continuously while visible.
- **Generic:** neutral presentation with an optional Tabler icon.

#### Variants

- **Base:** grows with the message and keeps multiline content readable. Padding: `11px 12px`.
- **Line:** one line only, with `8px 12px` padding and ellipsis truncation. The icon and the close button never shrink.

#### Appearance

- Background: the type accent at 12% opacity over the surface.
- Border: `1.5px dashed` using the type accent at 60% opacity.
- Icon: 20px, using the accent mixed 78% with `--foreground`.
- Message: always `--foreground`, in the inherited interface typography (JetBrains Mono).
- Square corners; the alert is not a card.
- Layout: optional icon on the left, a flexible message in the centre and the close button on the right, with a 10px gap.

The generic type replaces the semantic accent with a neutral surface:

- Background: `--background`.
- Border: `1.5px dashed` derived from `--foreground` at 42% opacity.
- G1 has no icon; G2 accepts any Tabler icon at the same 20px size and alignment, in the neutral foreground.

#### Close Button

- 24 × 24px with a 16px Tabler `x` icon.
- Resting color: `--muted-foreground`.
- Hover: the type tone (neutral foreground for generic) with an 18% tinted background.
- Focus-visible: a 2px `--info` outline with a 2px offset.
- The accessible name defaults to `Cerrar alerta`.

#### Motion and Timeout

- Entrance: fade with a 6px downward movement, 280ms.
- Exit: fade, a 10px movement to the right and collapse of height, padding and border, 250ms.
- The loading icon rotates with a 1s linear cycle.
- No automatic timeout by default. When `autoHideAfter` is provided, the approved duration for non-blocking messages is 5000ms.
- Hover or focus pauses the countdown and preserves the remaining time. After both leave, the countdown resumes 2s later.
- Reduced motion disables animations and transitions, including the loading rotation. Timers and closing remain functional.

### Project Cards

Project cards use the approved BIOS/Vim visual language, derived from the Contact panel and the Footer. They combine a structured information layout with selected retro CRT effects.

The approved visual reference is:

https://card-proyect-retro.netlify.app/

The definitive card design is the approved BIOS/Vim card preview. The supplied project-card HTML reference and the earlier standalone previews are additional references; preserve the approved direction rather than copying their complete layout or introducing unrelated effects.

#### Card Variants

Two project-card variants are defined:

- **Standard project card:** uses the shared terminal and CRT structure without the featured star badge.
- **Featured project card:** uses the same structure with the featured star badge.

All cards share the approved structure and visual conventions; the featured flag only controls the star badge. Their content, image and project information may vary.

#### Card Structure

Every card follows this order:

1. Terminal header.
2. CRT preview area.
3. Project title.
4. Terminal-style description.
5. Technologies.
6. Project actions.

#### Card Frame and Surface

The card uses a 2px foreground frame, a tinted panel surface and square corners. A subtle inset brand glow is always present. On hover, a top progress line, a brand border and an outer glow are added. The frame and surface follow the BIOS/Vim language shared with Contact and Footer.

#### Terminal Header

The top bar adopts the BIOS/Vim statusline treatment used by Contact.

It contains:

- A Tabler terminal icon.
- A dynamic project path in the format `vfh@dev: ~/proyectos/{slug}`, set in the Footer typography (10.5px/700/0.08em).
- Three window controls aligned at the opposite end.

The header has a height of approximately 32px and uses a solid informational fill with inverse ink. On card hover it transitions to the brand fill. A subtle bottom separator keeps the terminal character.

The project slug must be derived from the corresponding project rather than hardcoded as a shared value.

#### CRT Preview Area

The preview area uses a 16:10 aspect ratio and a retro CRT-inspired frame.

Its visual treatment includes:

- A dark Catppuccin Crust surface in both themes.
- A bezel with a compact rounded inner frame and subtle inset depth.
- A radial vignette.
- CRT scanlines.
- A bottom-right LED that stays neutral at rest and activates with the success color on card hover.
- A non-interactive overlay that does not interfere with pointer interaction.
- An image that fills the available area when a project image is provided, using `object-fit: cover`. The image is the trigger of the Image Lightbox described below.

The card corners are square; only the CRT bezel and screen keep their rounded inner frame. The image must appear above the CRT background treatment, while the vignette and scanlines stay above the image.

The 16:10 area crops images with another aspect ratio (for example 16:9 or wider screenshots) at the sides; the complete image is available in the Lightbox.

The preview area can include two independent badges:

- **Featured badge:** a compact circular badge containing only a star icon.
- **Category badge:** a dark compact badge positioned in the upper-right area, with uppercase 11px/600 text, reduced height, a subtle border and the project category or type.

The featured badge uses the active theme's Flamingo semantic color.

Its neon treatment is compact and becomes more intense when the pointer hovers over the card as a whole. The effect must not depend on hovering directly over the badge.

When the card is not hovered, the badge retains its normal appearance.

Do not add unrelated decorative elements to the lower-left area of the preview.

#### Project Title

The project title uses a bold monospaced treatment, 20px/700 on desktop and tablet and 18px on viewports of 767px or less, in the main foreground color. Cards whose own width is 340px or less also use 18px.

The title is centered. Two mirrored terminal marks frame it: `❯` on the left and `❮` on the right, both in the brand ink.

The marks are absolutely positioned against the title text box, so they never affect centering, wrapping or layout. They are vertically centered on the complete title block, including titles that wrap to several lines, and a symmetric side zone keeps them inside the card.

On card hover, both marks enter from the edges toward the center with a short opacity and transform transition. The title must remain readable and must not be replaced by decorative text.

#### Project Description

The description is presented inside a terminal-inspired container.

- The `[info]` label appears inside a compact dark box at the beginning of the same line as the description. The description follows immediately after the box.
- The box mirrors the `NORMAL` chip from Contact: a dark background, a compact height, square corners, reduced horizontal padding and no border or shadow.
- The label keeps JetBrains Mono and `font-weight: 600`. Its ink has adequate contrast on the dark box in both themes.
- The description uses the main foreground text color.
- The text is compact, approximately 12px, with a line height around 1.65.
- The description area reserves space for approximately three lines.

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

- From 400px upward, actions gain equal horizontal padding without changing their height, icons or gap.
- Around 340px, reduce internal padding, title size and technology spacing as necessary.
- Around 300px, hide the central window control to prevent visual crowding.

Preserve the content hierarchy, readability and action usability at narrow widths.

Do not rely exclusively on viewport breakpoints when the card's container width provides a more accurate basis for adaptation.

#### Theme Adaptation

The project card must support both official themes:

- Catppuccin Frappé.
- Catppuccin Latte.

Frappé and Latte share the same structure. Both keep the dark Catppuccin Crust CRT and bezel; the Latte version does not lighten the screen.

All card surfaces, text, borders, accents, inset shadows, statusline, selection and chip colors must use the existing semantic design tokens. In Latte, the statusline fill and selection mix the informational or brand color toward the existing foreground, and the `[info]` chip switches to a dark foreground surface with light ink.

Do not introduce an independent palette, duplicate HEX values or use colors outside the official project system.

The `[info]` chip text reaches adequate contrast in both themes; no separate contrast workaround is required.

#### Image Lightbox

A project image can be enlarged in a minimal overlay. Only the image area is interactive; the card itself is not clickable, and cards without an image keep the plain CRT surface with no trigger.

- **Trigger:** the image area uses a zoom cursor and a small square zoom chip (Tabler `zoom-in`) at the lower-left of the preview, using the card surface, border and foreground tokens. The chip is subtle at rest (about 72% opacity) and becomes fully opaque with a brand border on hover and keyboard focus. Keyboard focus shows an inset ring in the `--ring` color.
- **Overlay:** it covers the viewport with a Crust surface at 88% opacity in both themes, with no blur or additional effects.
- **Image:** it is centered and shown at its natural size when it fits, otherwise scaled down with its proportions preserved (`object-fit: contain`), never cropped or stretched. It has a 1px `--border` outline and square corners, and the layout reserves a 64px top zone and a fluid side margin (12–48px) so it never sits under the close control.
- **Close control:** a 44px square button at the top-right using `--card`, `--border` and `--foreground`, with the brand color on hover and a visible focus ring.
- **Motion:** opening fades the overlay, image and close control in 220ms with a subtle 0.98 to 1 scale on the image. Closing fades them out in 200ms. With `prefers-reduced-motion` the overlay opens and closes immediately.
- **Closing:** the close button, Escape and a click outside the image close it; clicking the image does not.

#### Interaction and Accessibility

- Hover effects must not alter the card's content structure or cause layout shifts.
- Interactive actions must have clear focus-visible states.
- Disabled actions must be distinguishable and non-functional.
- Decorative CRT overlays must not intercept pointer events.
- Respect `prefers-reduced-motion` for non-essential movement and transitions.
- Maintain readable content and usable actions at narrow widths.

The approved BIOS/Vim project card is implemented in the Projects section; the production card keeps the documented structure and conventions.

### Navigation

The navigation bar is a fixed application shell that remains available while scrolling.

- Height: 64px, separated 10px from the top edge, maximum width 1100px and horizontally centered.
- Surface: translucent treatment derived from the C6 background, with blur and saturation. Opacity increases once the page is scrolled.
- Composition: brand logo on the left, the five section links centered, theme selector and responsive menu control on the right.
- Section links are numbered with CSS counters (`01`–`05`). The active section is marked with `*` and receives the active background treatment. Only one link is active at a time.
- The theme selector reflects the current theme state and keeps a visible focus indicator.
- At 933px and below the section links collapse into a dropdown menu with an almost opaque surface, a subtle border and a soft shadow. Escape and outside clicks close it. It is a disclosure, not a modal, and has no focus trap.
- The bar and the dropdown share the same near-square corners (2px outer radius, 1px for the inner CRT layer) and add no new borders or outlines. The theme and menu buttons keep their own radii.
- A subtle, static CRT layer sits between the surface and the content of both the bar and the dropdown: a faint brand glow at the top edge, 1px scanlines every 3px (`--foreground` at 5%), a barely visible vertical phosphor texture (`--brand` at 2.5%) and a soft inset brand glow. It uses only existing tokens, never receives pointer events, has no animation or filter, and works in Frappé and Latte.
- A floating back-to-top control appears after scrolling down, is hidden and inert at the top, and returns to the beginning of the page.
- Transitions are suppressed when `prefers-reduced-motion` is enabled.

Scrollspy, history behavior and focus management are specified in `ARCHITECTURE.md`.

### Hero

The Hero follows the approved `hero_v3` composition and is implemented as a section inside the existing `<main>`, not as a separate application shell.

#### Container and Navbar coexistence

- Centered 1280px container with the approved horizontal padding from §4.
- The fixed Navbar keeps its approved 64px height and 1100px maximum width. The 1100px Navbar and the 1280px Hero container are both preserved, so their edges do not align at every viewport. No compensating change was made.
- The main content offset is 96px: Navbar top 10px + height 64px + existing 22px gap. The Hero keeps its 8px top inset inside the centered content box. Below 1024px, natural flow starts at 104px.
- On desktop (≥1024px), the Hero uses `min-height: calc(100svh - 96px - env(safe-area-inset-top, 0px))` and flex-centers the grid. It has no fixed height and grows with content. The approved bottom spacing `clamp(64px, 8vw, 96px)` is applied as margin below the min-height, so Perfil starts after the Hero and does not appear partially in the first screen.
- Below 1024px, the Hero keeps natural content flow: at 768–1023px the content is taller than the viewport, so no min-height or centering is applied; on mobile the height is fully content-driven.
- The illustration moves with the centered grid; it is not repositioned in isolation. The reflow caused by the Roles module is natural.

#### Composition

- Two columns with a `1.5fr / 1fr` ratio and a 48px gap. The gap becomes 32px below 1100px and the layout becomes one column below 1024px with a 44px gap. In one column, the visual column is capped at 640px.
- The badge is BA1 with a Hero-specific 14px size, `3px 10px` padding and mixed foreground/secondary ink. The shared Badge component retains its documented 13px and `3px 12px` treatment.
- The title uses the approved display sizes and weight 800 from §3, including the mobile floor. G3 uses component-scoped effect variables: its base stops reuse syntax, info and brand tokens, while the approved sky/pink stops remain local to the Hero and are not promoted to global palette tokens.
- Statistics use the Blueprint Markers line and Phosphor Shimmer with existing success, foreground and site-background tokens. There are three statistics in a row: two show a numeric value with a label, and the third shows an infinity icon with its label.
- The action row holds `Ver proyectos` (primary, to the Projects section), `Contáctame` (secondary, to Contact) and `Descargar CV` (highlight), which opens the CV PDF in a new tab.

#### Roles module

- Real dashed frame with a 10px dash, 5px gap and 1.5px stroke, plus the integrated `roles.conf` legend.
- Three roles in the approved order. The active role uses the inverse BIOS surface, a 1.5s rotation and `aria-current="true"`.
- Role names and the `|` separators use weight 600. The `roles.conf` legend keeps 400, the `3/3` counter keeps its existing 600, and the spinner, frame and module keep their previous weights.
- CRT treatment is limited to horizontal scanlines and a soft phosphor glow. It has no white selection line, luminous sweep or lateral mask.
- The shared 10-frame Braille spinner runs at 900ms in a fixed cell; the `3/3` counter is aligned to the right.
- The indicator moves below the list when the module container is below 680px. Separators disappear below 400px of viewport width.
- Module ink uses the warning token in Frappé and a warning/foreground mix in Latte.
- Reduced motion stops the rotation and the shell/phosphor animations; the spinner remains frozen on its first frame.
- No pause control is included; only reduced motion stops the rotation.

#### ProgrammerCat

- The right column holds the `ProgrammerCat` pixel-art illustration, an inline SVG capped at 560px wide, using only the official Frappé and Latte semantic tokens.
- Its stepped animations are decorative and stop under reduced motion.

#### Responsive reference

- 1440/1280: two columns; the Hero fills the available viewport, centers the grid, and Perfil stays below the first screen.
- 1024: two columns; min-height/centering applies and the Roles indicator moves below the list.
- 900/768: one column; content is taller than the viewport, so natural flow is used.
- 390/340: single column; natural height; separators hidden; the title follows the §3 mobile rule; statistics remain in three columns at 390 and become one column at 340. Between 361px and 399px the middle statistic column trims its side padding to 4px so its longest label stays inside the column.
- Column gaps, the single-column visual cap and horizontal padding are defined in Composition and §4.

#### Accessibility

- The Hero provides the page `h1` with `id="inicio-title"` and programmatic focus support for mobile navigation. Its accessible name is explicit, so the decorative G3 pseudo-elements do not duplicate the name in the accessibility tree.
- The Roles module is a labelled group; the active role exposes `aria-current`; the decorative spinner and counter are hidden from assistive technology.
- The illustration is exposed as an image with a descriptive accessible name; its internal SVG is hidden from assistive technology.
- Buttons reuse `Button`/`ButtonLink` focus states and the approved CRT interaction.
- Latte contrast of secondary text and success-based values remains under review; see `docs/roadmap.md`.

### Profile

The Profile section is the second section of the landing page. It keeps the `[ PERFIL ]` divider and uses a short section heading, with the same gradient treatment as the Hero.

#### Layout

- Centered 1280px container with the approved fluid section padding (`clamp(16px, 4vw, 32px)`) from §4 and bottom spacing `clamp(64px, 8vw, 96px)`.
- At 1024px and above, the composition uses a 2fr/3fr layout with the Profile Card on the left and three stacked content areas on the right. The column gap is 48px from 1100px and 32px below.
- Below 1024px, the columns stack. The card remains left-aligned, capped at 440px inside a 480px wrapper, and the right column follows with 32px separation.
- The right column stacks the professional summary, statistics and experience timeline with a 32px gap.
- The divider label uses 12px/600 type and the section accent: the syntax-number token in Frappé and a darker syntax-number/foreground mix in Latte.
- The section heading uses a 28–32px/600 fluid scale. Its local sky gradient stop remains scoped to the section and is not promoted to a global token; in Latte the stop mixes the approved sky toward the foreground so the large heading keeps 3:1 contrast.
- Area headings pair the same section-accent index with an 18px/600 title in the warning ink for Frappé and the warning/foreground mix for Latte.
- The professional summary uses a reading width of approximately 68ch, a 1.72 line height and mixed foreground ink.
- The section preserves its approved multi-accent identity: Teal for identity, Sapphire for informative labels/statuslines, Peach for indices and Timeline progress, Yellow for area titles and opportunity tags, Green for success/availability indicators and Flamingo for service markers. The contrast audit only adjusts the documented small-text inks and the Latte title-sky stop; it does not reassign the accent meanings.

#### Profile Card

- The card reuses the Projects BIOS/Vim frame: a 2px foreground frame, square corners, an info-tinted panel surface and a subtle inset brand glow.
- A BIOS statusline header following the Projects terminal treatment, with the `vfh@dev: ~/servicios` path and three window controls. Unlike the Projects card, the bar background and label and the outer frame keep their normal appearance on card hover, matching the Timeline and Contact cards; only the terminal controls keep their independent hover.
- An 84px gradient banner with CRT scanlines sits behind the circular avatar.
- The avatar uses a 104px frame and a 96px circular crop, lowered 8px. A brand-tinted hairline, a thin outer ring and a restrained teal halo integrate it with the card; the status LED turns success on hover.
- The name uses the accent-strong Teal at 22px/800. Roles use 12px type with `|` separators and the audited `--pc-muted-ink`.
- Three compact detail cells, each with an uppercase micro-label and a short value, sit on muted surfaces with hairline borders. Labels use `--pc-muted-ink`; values use the accent-strong ink. Hover keeps the brand border, glow and corner indicators but no longer changes the background tint.
- The `[servicios]` labels use `--pc-info-ink`; the three service entries present `▸` markers, 12px/600 titles and 11.5px descriptions in `--pc-muted-ink`. Descriptions are shown in full, with no line limit, so the card grows with its content.
- The `[busco]` block uses specialty tags with `--pc-accent-ink` and opportunity tags with `--pc-warning-ink`. Hover keeps the brand/warning border and glow but not the background tint.
- GitHub and LinkedIn use the Projects GitHub ghost treatment: `--pc-ghost-bg`, square corners, 12px/500 type, 15px icons, brand hover fill with inverse ink, brand-ink icon and the B1 corner indicators. Email remains the primary action.
- Card actions retain B1/B2/B3/B4 with compact card geometry.
- Hover adds the existing top progress line, avatar dimming with LED activation, stat corner indicators and tag glows, plus the independent button interactions. The outer foreground frame and the statusline do not change color. Reduced motion disables the card transitions and non-essential effects.
- The audited local inks (`--pc-muted-ink`, `--pc-info-ink`, `--pc-accent-ink`, `--pc-warning-ink`) keep roles, stat labels, service descriptions, labels and tags at or above 4.5:1 in both themes. The title, stat values and service titles keep the accent-strong ink because they already pass.

#### Profile Statistics

- A transparent, full-width powerline bar of chevron segments. The first chevron of each row has a flat left edge; the following ones have a notched left edge that nests into the previous point (10px point, -9px overlap).
- The three statistics use, in order, the `highlight`, `warning` and `success` tones. Each statistic declares a semantic tone. `brand` uses the teal brand token, `highlight` uses the orange syntax accent from the approved reference, `success` uses the success token and `warning` uses the warning token.
- Each segment has two zones: a left-aligned label that wraps naturally and a numeric indicator centered in the visible area (excluding the chevron point). The indicator takes 25% of the segment in the three-column layout and 30% in the two-column layout, and grows to its content instead of compressing.
- Labels use 12px/600 uppercase type and never go below 12px; values use 1.3em/800 with tabular numerals. Segments in the same row share the height of the tallest label, and shorter labels are centered.
- Segment text uses the local Crust ink over the bright accents. Latte uses a darker local derivation so small labels keep at least 4.5:1 contrast.
- From 481px of container width the three segments share one row in equal columns. At 480px or less the bar uses two columns: the odd last segment spans the full second row, and a fourth statistic would take the second column. Label tracking and padding tighten at 420px and again at 320px, where the tracking becomes `-0.04em` and the notched chevron's lead shrinks to 16px so the longest label stays clear of its value.
- Counters animate for 1200ms with cubic ease-out when the bar reaches 40% visibility; a leading prefix such as `+` is kept while the number animates. They reset after the bar fully leaves the viewport and replay on re-entry once it reaches 40% visibility again. Reduced motion shows the final values immediately.

#### Experience Timeline

- A T4-style horizontal timeline with one milestone per experience record. The most recent experience is on the left and older entries progress to the right.
- Each milestone shows the role above the line and the abbreviated Spanish period below. Role labels use 15px/600 Catppuccin Lavender; Latte uses an accessible Lavender/foreground mixture. Periods use 11px muted type.
- The most recent milestone (the first data record, on the left) is distinguished only in its role and period, which use the semantic `--success` token; Latte mixes it with the foreground for 4.5:1 contrast. Other milestones and the job detail card keep their existing colors.
- The progress fill and active dot use the orange syntax accent; the remaining track uses the border token. The active milestone has a filled dot and a subtle ping, and the fill extends from the active milestone to the right.
- A toolbar provides a pause/resume control and a short hint.
- The job detail card reuses the Projects BIOS frame and terminal bar (2px foreground frame, square corners, informational bar fill with inverse ink and the path `vfh@dev: ~/experiencia/{slug}`), keeping the existing `--card` surface, CRT treatment and internal layout. The BIOS panel background and glow are not applied. The bar is static; the terminal controls keep their hover.
- The panel below the bar uses a brand-toned role heading at approximately 22px/800, an organization/period meta line and a short description.
- The Timeline secondary text, job heading, meta and controls meet AA; the fill and dots meet the 3:1 non-text reference. The thin track and pause border remain intentionally subtle because the fill, dots and text carry the state.
- Frappé and Latte share the same frame and bar structure; Latte mixes the bar fill and control hover toward the foreground while keeping the inverse bar ink.
- The Timeline initially shows the most recent experience (the leftmost milestone). Every 3.8s the active milestone moves one step to the left, so the first tick goes to the oldest (rightmost) entry and the rotation then travels from right to left, wrapping from the leftmost back to the rightmost. Pause/resume and direct milestone selection are supported; the active dot exposes `aria-current`.
- The detail panel uses a restrained CRT scanline and vignette treatment plus a short content swap. Reduced motion stops rotation, ping, the swap and the related transitions.
- Below 720px, periods are hidden, role labels use a fluid clamp and panel padding is reduced. The label block height adapts at narrower container widths to keep the dots aligned.

#### Responsive reference

- 1440/1280: two columns; the card is 440px wide inside the 467px left column.
- 1200/1100/1024: the card follows the left column width; at 1024 the card actions wrap to two rows and the statistics keep a single row of three segments.
- 900/768: single column; the card remains 440px and the right column follows below.
- 390/340/320: the card fills the available width, actions wrap, statistics use two columns with the third spanning the full row, periods are hidden and role labels compress.

#### Accessibility

- The section heading is the programmatic focus target for mobile navigation.
- Milestone dots are buttons with descriptive labels and `aria-current`; the pause control exposes `aria-pressed`; the detail panel is an `aria-live` region.
- The avatar keeps its accessible name and decorative terminal controls are hidden from assistive technology.
- The BIOS status bar and outer frame remain static on card hover, matching the Timeline and Contact behavior; the terminal controls remain decorative and keep their independent hover. The audited contrast corrections preserve the content and semantics.
- Reduced motion is respected by the counters, rotation, ping, panel swap and card transitions.

### Projects

The Projects section is the third section of the landing page. It is implemented from the approved `projects-section_v1` composition and uses the Project Cards specification documented later in this section.

#### Composition

- `[ PROYECTOS ]` divider, a heading and a short intro, with the same section shell as the other sections: 1280px container, approved fluid horizontal padding and bottom spacing.
- The divider tag uses 12px/600 and the syntax-number accent. The heading uses the 28–32px/600 fluid scale with its local sky gradient, and the intro uses a fluid 15–16px scale with a 1.7 line height.
- Cards are arranged in a grid: three columns above 1200px with a 40px gap, two centered columns from 768px to 1199px with a 36px gap, and one centered column below 768px with a 32px gap. Cards are capped at 480px in the two- and one-column layouts. In the three-column layout an incomplete last row is left-aligned.

#### Cards and content

- Every card uses the approved BIOS/Vim frame, terminal statusline header, CRT preview area, dark category badge and, when featured, the star badge, plus the centered title, `[info]` description, numbered technologies and GitHub/Demo actions. Standard cards keep the same structure without the star.
- Titles use 20px/700 (18px on mobile) in the foreground color, are centered and reserve two lines to keep cards aligned; longer titles wrap to more lines. Symmetric `❯` and `❮` marks are revealed from the edges on card hover.
- Descriptions use 12px with a 1.65 line height inside the muted terminal container; the area reserves space for about three lines. The `[info]` label sits in a compact dark chip inspired by Contact's `NORMAL`, and the description continues inline after it.
- Technologies are rendered as a zero-based numbered inline list (`0:name`) at 12px, wrapping with 8px/10px gaps. Hovering a technology or the whole card inverts the strip using the brand accent.
- Actions keep compact square corners and 12px/500 type: GitHub uses the ghost treatment and Demo the primary treatment, with B1 corner indicators, B2 glow, B3 press displacement and B4 icon movement. Unavailable links render a disabled, non-functional action with the same geometry.
- Card hover adds the top progress line, brand border and glow, terminal path accent, image dimming, LED activation and the featured star glow.

#### Container queries and themes

- Cards adapt to their own width: at 340px or less, padding, title size, description padding, technology spacing and type, and action padding are reduced; at 300px or less the middle window control is hidden.
- Project images are optional. When absent, the CRT area keeps its approved surface, scanline and vignette treatment. When present, the cover fills the 16:10 area with `object-fit: cover` and opens in the Image Lightbox described under Project Cards.
- Frappé and Latte share the same structure and the same dark Crust CRT and bezel. Latte mixes the statusline and selection toward existing foreground tokens, reduces glow intensity and gives the `[info]` chip a dark foreground surface with light ink.

#### Accessibility

- Each card is an `article` labelled by its project title.
- The technology list is labelled "Tecnologías"; the window controls, the LED and both title marks are decorative and hidden from assistive technology.
- Featured cards expose "Proyecto destacado". Links open in a new tab with explicit accessible names, and unavailable actions are disabled buttons.
- The image trigger is a native button named "Ampliar imagen de {title}"; the Lightbox is a modal dialog named "Imagen ampliada: {title}" with a close button named "Cerrar imagen ampliada".
- Focus-visible outlines are preserved, and reduced motion disables card transitions and icon movement.

### Skills

The Skills section is the fourth section of the landing page. It follows the approved **Design 01B — Terminal** direction with the final **Status Vim** interaction refinement: a `[ HABILIDADES ]` divider and the section heading, followed by a terminal-style list in which each category directly owns its technology pills.

#### Hierarchy

- The hierarchy is strictly Category → Technologies: technologies never appear outside their category.
- Each category is one focusable terminal row with a `>` prompt, a leading `/` in the syntax-number accent, a two-digit index, the category name, the active block cursor, the technology counter and the pills it groups.
- Categories follow the catalog order, which is maintained in the project's data files. The section has a short heading.
- Rows use 12px vertical padding and a dashed bottom border, with a 5% category tint on hover and while active.
- A 3px `--ring` rail sits at `left: -10px` on hover, focus and the active row. It is absolutely positioned and does not affect layout.
- The section keeps its original transparent background. It adds no section-level card, CRT treatment, vignette, scanline overlay, frame or wrapper.

#### Category accents

- Each category declares one existing semantic accent token; in catalog order they are syntax-keyword, success, info, syntax-number, highlight, destructive, warning and brand.
- The accent is exposed per row as `--cat` and remains decorative: the pill surface tint, border, hover glow, fallback icon ink and the row hover/active tint.
- The leading `/` is not category-colored; it uses the existing `--syntax-number` token.
- Category names use `var(--foreground)` in both themes. The prompt, index, counter and its brackets keep the shared terminal ink derived from the success and muted-foreground tokens. The active prompt uses `--ring`.

#### Typography

- Divider tag: 12px/600 with the syntax-number accent.
- Section heading: 28–32px/600 with the approved local sky gradient.
- The section has no intro paragraph: the list follows the heading directly.
- Prompt: 12.5px/700. Leading slash: 12px/700 in the syntax-number accent.
- Index and counter: 12px and 12.5px with tabular numerals.
- Category name: 14px/600.
- Pills: 0.72rem/500 in the foreground color.
- Statusline: 10px, with a 9px mode chip and keyboard hint.

#### Technology pills

- Approved SK1 treatment: `--card`-based surface tinted with the category accent, 1px accent border (2px in Latte), fully rounded corners and `6px 15px 6px 10px` padding.
- A 20px icon box holds the local SVGL logo; wordmark logos use a 34px box. Technologies without an SVGL logo use a Tabler fallback icon.
- Pills include a subtle CRT screen-door texture and vignette behind the content. The overlays never intercept pointer events.
- Hover raises the surface, border and icon glow with the category accent and restores full logo opacity. Pills are informational `span` elements and are not focusable.

#### Layout

- Centered 1280px container with the approved fluid horizontal padding and bottom spacing.
- Desktop grid: `minmax(220px, 330px)` for the category label and a flexible pill column, with a 40px column gap and an 18px row gap.
- Pills wrap with a 6px horizontal gap and a 10px vertical gap.
- The statusline sits 14px below the rows and has a 30px minimum height. It uses the card/site-background mix and a top border as its only local surface.

#### Statusline and keyboard navigation

- The statusline mirrors the active category: `NORMAL` mode, active index (`NN/MM`), active name, technology count and a blinking block cursor.
- It updates on pointer hover, row focus and keyboard navigation. The keyboard hint (`j/k · ↑/↓`) is hidden at 480px and below so the active name keeps its space.
- Rows are focusable `role="group"` elements labelled by their category heading. `j`/`k`, Arrow Up/Down, Home and End move focus between categories without scrolling the page.
- The statusline is `aria-hidden` because it duplicates information already exposed by the focused row and its labelled list.

#### Responsive reference

- Above 760px: two columns; the label column is capped at 330px, which keeps the longest category names on one line.
- At and below 760px: single column with a 10px gap and 12px vertical padding. The pill vertical gap becomes 14px; the horizontal gap stays 6px.
- At and below 480px: the statusline gap tightens to 6px and the keyboard hint is hidden; the active name remains readable without overflow.
- 390/320: pills wrap to multiple lines; the longest category names may wrap to two lines without overflow or clipping.

#### Theme compatibility

- Frappé and Latte share the same structure and hierarchy.
- Latte lightens the pill surface and tint and strengthens the pill border to 2px. Terminal ink and prompt use existing-token mixtures towards the foreground to preserve readable contrast.
- The statusline derives its local inks and fill from existing tokens, with Latte mixtures toward the foreground.
- Category names remain foreground-based in both themes, and accents stay decorative.
- Section-local variables are scoped to the section. No shared palette tokens are added.

#### Accessibility

- The section heading is the mobile-navigation focus target.
- Each category row is a focusable group labelled by its category heading. Each technology list is labelled by the same heading; the prompt, leading slash, index, block cursor and counter are hidden from assistive technology.
- The statusline is hidden from assistive technology because it mirrors the focused row.
- Pills add no tab stops and no interactive semantics.
- `focus-visible` uses a 2px `--ring` outline with a -2px offset.
- Reduced motion disables the rail, cursor and statusline transitions and blinking; both cursors remain solid and visible. Pill and icon transitions are also disabled.

### Contact

The Contact section uses the approved VIM composition: a profile panel on the left and the form on the right, joined by an 8px gap with 12/0 outer radii on desktop and square corners when stacked below 900px. Both panels share a 2px foreground border, the tinted panel surface and a VIM statusline (`NORMAL / perfil.md` and `INSERT / mensaje.md`).

#### Profile Panel

- CRT avatar frame with scanlines and a hover sweep.
- Availability badge, name with per-letter hover flicker and roles with inverse hover.
- Rectangular social buttons with tooltips: 70 × 54px with 26 × 26px icons on desktop, and 62 × 50px with 24 × 24px icons when stacked below 900px. The width is fixed and the horizontal padding is kept (22px on desktop, 19px when stacked), so the larger icon does not widen the button; the height comes from the vertical padding (13px and 12px).
- Full-width CV footer with `20px 14px` padding, 14px/700 text, an 18 × 18px icon and a 10px gap. It has no fixed height, which gives a natural height of about 61px. Its hover reveals the typed command `$ ./descargar_cv.sh`, and the height stays the same between the normal and hover states.

The Email button opens a `mailto:` link, and the CV footer opens the CV PDF in a new tab. GitHub and LinkedIn also open in a new tab.

#### Form

- Five fields with outlined floating labels: Nombre y Apellido, Email, Asunto, Tipo de consulta and Mensaje.
- Two-column field rows on desktop and one column below 900px.
- The topic selector is a custom listbox with arrow, Home/End, Enter/Space, Escape and Tab behavior, and a fixed set of topic options.
- Errors render below their field with the approved alert-circle icon and destructive styling. Field validation never uses AL1.
- The Google reCAPTCHA v2 checkbox sits between Mensaje and the alert area, aligned to the right edge of the form. Its error message ("Confirma que no eres un robot.") is aligned to the right as well, under the widget. The widget keeps its 304 × 78px size and is scaled down on narrower screens. Google controls the iframe, so its colors, corners and typography are not styled; only the surrounding container and its alignment are.
- The alert area sits between the CAPTCHA and the submit button and reserves no minimum height: it shows the "Todos los campos son obligatorios." hint or the current alert, and its height follows the content, so multiline alerts on narrow widths grow instead of clipping. The form therefore shifts vertically when an alert appears or disappears.
- The submit button follows B1–B4 and the CRT identity, and shows a disabled state while the form is submitting.

#### Alert States

- Loading (`loading`): `Enviando tu mensaje, por favor espera…`; no timeout and no close button while submitting.
- Error (`error`): `No pudimos enviar tu mensaje. Inténtalo nuevamente.`; persistent until the user closes it.
- Success (`success`): `¡Mensaje enviado con éxito! Pronto nos pondremos en contacto contigo.`; auto-dismisses after 5s and can be closed manually.
- All use the base variant and `--foreground` text. AL1 supplies the `status`/`alert` roles.

#### Validation and Submission

- Required fields; name and subject at least 4 characters; message at least 6; valid email; a selected topic.
- An invalid submit focuses the first invalid field and does not show an alert.
- In production the message is sent to Netlify Forms; in development the submission is simulated. The form clears only after the submission succeeds, and the error state preserves every value.
- `aria-busy` is set while submitting, the submit button is disabled, and duplicate submissions are blocked.
- A short privacy notice sits under the submit button.

### Footer

The Footer closes the page with the approved BIOS / System Setup composition. It is not a sixth content section and adds no navigation.

#### Composition

- Centered 1280px container with the approved fluid horizontal padding and a compact bottom inset. Contact's bottom spacing provides the separation above the Footer.
- A single BIOS window: an info-toned `VFH SETUP UTILITY` bar with `v3.0`, three content cells separated by hairlines, and a bottom status bar with the centered copyright.
- The identity cell contains the existing logo, the site name and a brief description of no more than three lines.
- The roles cell lists the three role entries that the selection animation cycles through.
- The actions cell contains the 2×2 matrix GitHub, LinkedIn, Email and CV.
- Desktop grid proportions are `1.2fr / 0.9fr / minmax(190px, 0.7fr)`. At 900px the identity spans the full width and roles/actions share two columns; at 560px all cells stack; at 360px name, description, action padding and status padding are compacted.

#### Role selection

- One solid absolutely positioned rectangle represents the active role. It uses `--brand` in Frappé and a brand/foreground mix in Latte.
- The rectangle moves through the three roles every 3s using a 240ms transform transition.
- On arrival, the role text switches to the inverse `--primary-foreground` ink and a 460ms brightness-only ignition flickers before stabilizing.
- The rectangle keeps its approved solid surface, dimensions and treatment. It adds no tint, border, shadow, hover state or layout change.
- Reduced motion stops the automatic cycle and disables the transition and ignition; the first/current role remains selected.

#### Contact actions

- Compact native anchors, not the shared 44px `Button`: the approved BIOS matrix uses smaller rows and the solid selection hover, without B1/B2 corner, glow or CRT effects.
- Hover uses the solid brand/brand-mix surface with inverse ink and the approved 150ms color, border and background transition.
- Email (`mailto:`) and CV (opened in a new tab) use the same treatment as GitHub and LinkedIn.
- Focus-visible uses the shared `--ring` outline.

#### Theming and accessibility

- Local `--footer-*` variables derive text-safe inks and surfaces from the existing tokens; no new palette is introduced. Theme overrides use `:global(.light)`.
- The Footer is a `contentinfo` landmark. Decorative icons, the logo and the selection rectangle are hidden from assistive technology.
- The action links keep visible labels and accessible names; GitHub, LinkedIn and CV open in a new tab with `noopener noreferrer`, and Email uses `mailto:`.
- The copyright remains centered in the bottom BIOS bar in both themes. It shows a Tabler copyright icon (inline SVG, inheriting the text color), the current year, the name and `Todos los derechos reservados`; the year is computed at runtime.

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

Accessibility decisions are made case by case with the criteria above. Contrast has been calculated for several components against WCAG AA ratios, and the known gaps are listed in `docs/roadmap.md`. A complete accessibility audit against a WCAG level has not been performed, and no conformance level is claimed.

Native semantics are preferred. See `ARCHITECTURE.md` for the accessibility and validation decisions that apply to lists and form fields.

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