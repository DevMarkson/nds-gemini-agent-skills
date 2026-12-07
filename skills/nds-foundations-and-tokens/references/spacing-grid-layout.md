# NDS Spacing, Layout, Grid & Breakpoints

Source: `https://www.design.gov.ng/foundations/spacing/` and `@nigerian-design-system/tokens@1.2.0`.

## 1. Spacing Scale (14 Constant Steps)

| Token | CSS Variable | Value | Intended Use |
| :--- | :--- | :--- | :--- |
| `spacing/0` | `--nds-spacing-0` | `0px` | Flush edges and resets |
| `spacing/025` | `--nds-spacing-025` | `2px` | Optical nudges only |
| `spacing/050` | `--nds-spacing-050` | `4px` | Tight gaps (icon to label, required `*` gap) |
| `spacing/075` | `--nds-spacing-075` | `6px` | Optical padding only |
| `spacing/100` | `--nds-spacing-100` | `8px` | Small gaps between related items; minimum gap between touch targets |
| `spacing/150` | `--nds-spacing-150` | `12px` | Control horizontal padding, list row gaps, gaps between radio/checkbox options |
| `spacing/200` | `--nds-spacing-200` | `16px` | Default component padding and gap |
| `spacing/250` | `--nds-spacing-250` | `20px` | Comfortable control padding |
| `spacing/300` | `--nds-spacing-300` | `24px` | Card internals, stacked fields inside fieldsets |
| `spacing/400` | `--nds-spacing-400` | `32px` | Gaps between questions/groups inside a form or component |
| `spacing/500` | `--nds-spacing-500` | `40px` | Control height / large internal separations |
| `spacing/600` | `--nds-spacing-600` | `48px` | Feature blocks within a section |
| `spacing/800` | `--nds-spacing-800` | `64px` | Large feature spacing |
| `spacing/1000` | `--nds-spacing-1000` | `80px` | Hero and campaign separation |

## 2. Responsive Breakpoints, Layout & Grid

| Token | Mobile (`0–767px`, ref `375×812`) | Tablet (`768–1279px`, ref `768×1024`) | Desktop (`>=1280px`, ref `1440×1024`) |
| :--- | :--- | :--- | :--- |
| `--nds-grid-columns` | `4` | `8` | `12` |
| `--nds-grid-gutter` | `16px` | `24px` | `24px` |
| `--nds-grid-margin` | `16px` | `32px` | `64px` |
| `--nds-grid-container-max` | `1200px` | `1200px` | `1200px` |
| `--nds-grid-column-width` | `73.75px` | `67px` | `78px` |
| `--nds-layout-section-gap` | `48px` | `64px` | `96px` |
| `--nds-layout-block-gap` | `24px` | `32px` | `48px` |
| `--nds-layout-card-padding` | `16px` | `24px` | `24px` |
| `--nds-layout-nav-height` | `56px` | `64px` | `72px` |

> `.nds-container` sets `max-width: calc(var(--nds-grid-container-max) + 2 * var(--nds-grid-margin))`, `margin-inline: auto`, and `padding-inline: var(--nds-grid-margin)`.

## 3. Corner Radius, Border Width, Motion & Icon Sizes

- **Radii**:
  - `--nds-radius-025` (`2px`): Hairline rounding, inner panels inside a card.
  - `--nds-radius-050` (`4px`): Fields, buttons, checkboxes, cards, tables, tiles, tags.
  - `--nds-radius-100` (`8px`): Controls, menus, calendar, media embeds.
  - `--nds-radius-200` (`16px`): Large containers; also used for round radios/toggles until a dedicated pill/full token exists.
- **Border Widths**:
  - `--nds-border-width-thin` (`1px`): Default stroke.
  - `--nds-border-width-thick` (`2px`): Emphasis strokes, active/error borders, focus rings. Show state by changing width, never opacity.
- **Motion Durations**:
  - `--nds-motion-duration-fast` (`120ms`), `--nds-motion-duration-normal` (`200ms`), `--nds-motion-duration-slow` (`320ms`). All transitions must reduce to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.
- **Icon Sizes**:
  - `--nds-size-icon-sm` (`16px`): Next to `14px` text (badges, small buttons, table cells).
  - `--nds-size-icon-md` (`20px`): Default, next to `16px` text.
  - `24px` (not yet a CSS variable): Standalone header controls (menu, close, search).

## 4. Layout Accessibility Checks

1. Reflow cleanly to a single column at `320px` width without horizontal scrolling (WCAG 1.4.10).
2. Touch targets `>= 24×24px` everywhere, and `>= 44×44px` for mobile primary header actions (Menu, Search, Close) (WCAG 2.5.8).
3. Minimum `8px` (`--nds-spacing-100`) gap between interactive targets.
4. Containers grow naturally at `200%` text zoom without clipping.
5. DOM reading order matches visual layout across every breakpoint.
