---
name: nds-foundations-and-tokens
description: >-
  Use this skill when working with Nigerian Design System (NDS) visual
  foundations, design tokens (--nds-*), colour roles and WCAG contrast ratios,
  Inter typography and 29 responsive text styles, Nigerian language characters
  (Hausa, Yorùbá, Igbo, Naira ₦), spacing/grid/breakpoints, Phosphor SVG sprite
  icons (@nigerian-design-system/icons), or National Coat of Arms legal and
  placement rules.
---

# NDS Foundations & Design Tokens

Every visual decision in the Nigerian Design System (`https://www.design.gov.ng/foundations/`) flows from **tokens**, not hard-coded values. Using semantic tokens ensures WCAG 2.2 AA contrast, responsive mobile-first scaling, and future theme/brand compatibility across all federal websites.

## 1. Installing & Importing Tokens (`@nigerian-design-system/tokens` v1.2.0)

If you already import `@nigerian-design-system/styles`, tokens are bundled automatically. Use `@nigerian-design-system/tokens` standalone when building Tailwind themes, SCSS utilities, JS config, or WordPress `theme.json`:

| Format | Import Path | Usage |
| :--- | :--- | :--- |
| CSS Custom Properties | `@nigerian-design-system/tokens/css` | `@import "@nigerian-design-system/tokens/css";` (mobile-first `:root` + `@media`) |
| SCSS Variables | `@nigerian-design-system/tokens/scss` | `@use "@nigerian-design-system/tokens/scss" as *;` (`$nds-*`) |
| JS / TypeScript | `@nigerian-design-system/tokens` | `import tokens from "@nigerian-design-system/tokens";` |
| JSON | `@nigerian-design-system/tokens/json` | Nested token objects with `value` and `devices` |
| PHP | `@nigerian-design-system/tokens/php` | Dotted-key PHP array (zero-Node server rendering) |

## 2. Colour System & Rules

NDS uses a **3-layer colour architecture**:
1. **Primitives** (`green`, `yellow`, `red`, `blue`, `neutral` 50–950) — **Never use directly.**
2. **Brand Scale** (`--nds-color-brand-50`..`950`) — Tracks site brand mode (Naija Green default; Naija Red and Naija Yellow brand modes + Dark theme are documented in Foundations and not yet shipped in `@nigerian-design-system/tokens`).
3. **Colour Roles** (`text/*`, `surface/*`, `border/*`, `action/*`, `status/*`, `static/*`) — **Always use these.**

Critical rules:
- **Never hard-code hex values** in component CSS/SCSS (`pnpm lint` rejects hard-coded colours and spacing).
- **Text contrast**: Use `--nds-color-text-primary` (`#171717`, 17.6:1 on canvas) or `--nds-color-text-secondary` (`#5C5C5C`, 6.6:1). Never use `--nds-color-text-disabled` (`#A3A3A3`, 2.5:1) for readable copy.
- **Control borders**: Must reach `3:1`. Use `--nds-color-border-strong` (`#7B7B7B`, 4.2:1) or `--nds-color-border-dark` (`#292929`, 14.3:1) for form fields/controls—never `border/default` (`#D1D1D1`, 1.5:1) or `border/subtle` (`#EBEBEB`, 1.2:1).
- **Status pairings**: Always pair status colours with an icon + clear words (`info`, `success`, `warning`, `error`). On Naija Yellow (`#CA8A04`), use dark text (`6.1:1`), never white text (`2.9:1`).
- **Full palette & contrast matrix**: [references/color-and-contrast.md](./references/color-and-contrast.md)

## 3. Typography & Nigerian Localization

- **Typeface**: **Inter** (Regular `400`, Medium `500`, Semi Bold `600`, Bold `700`), served from government/self-hosted assets—**never Google Fonts**—falling back cleanly to `--nds-typography-family-sans`.
- **29 Text Styles across 6 groups**: `Display` (`large`, `medium`, `small`), `Headline` (`large`, `medium`, `small`), `Title` (`large`, `medium`, `small` + `-regular`), `Body` (`large`, `medium`, `small` + `-emphasized`), `Label` (`large`, `medium`, `small` + `-regular` + `-emphasized`), `Utility` (`caption`, `overline`).
- **Typography rules**:
  - Default body text is `Body/medium` (`1rem` / `16px`, `1.5rem` / `24px` line-height). Input fields must stay `>= 16px` to prevent mobile zoom.
  - Line length `60–75` characters (max `640px` prose column). Left-align running text (never centre or justify).
  - Use **sentence case** everywhere (`Utility/overline` is the **only** uppercase style). Emphasize with weight (`-emphasized`), never italics or underline (underline means a link).
  - One `H1` (`Headline/large`) per page; headings in order (`H1 → H2 → H3 → H4`), never skipped.
- **Nigerian Languages & Currency**:
  - Always use true Unicode characters: Hausa (`Ɓ ɓ Ɗ ɗ Ƙ ƙ Ƴ ƴ`), Yorùbá (`Ẹ ẹ Ọ ọ Ṣ ṣ` + mandatory tone marks), Igbo (`Ị ị Ụ ụ Ṅ ṅ`). Never fake with dots or apostrophes.
  - Write Naira with **no space**: `₦5,000`, `₦1,250.50`, and use tabular figures (`font-variant-numeric: tabular-nums`) in tables.
  - Leave ~33% expansion room in buttons, tabs, and labels for Hausa/Yorùbá/Igbo translations.
- **Full 29-style scale & locale specs**: [references/typography-and-nigerian-locales.md](./references/typography-and-nigerian-locales.md)

## 4. Spacing, Grid, Breakpoints & Radii

- **14-step spacing scale**: `0` (`0px`), `025` (`2px`), `050` (`4px`), `075` (`6px`), `100` (`8px`), `150` (`12px`), `200` (`16px`), `250` (`20px`), `300` (`24px`), `400` (`32px`), `500` (`40px`), `600` (`48px`), `800` (`64px`), `1000` (`80px`). Most layouts only need `8`, `16`, `24`, `32`.
- **Breakpoints & Grid** (`max-width: 1200px` centered):
  - **Mobile** (`0–767px`, ref `375×812`): `4` columns, `16px` gutter, `16px` margin, `56px` nav height, `48px` section gap.
  - **Tablet** (`768–1279px`, ref `768×1024`): `8` columns, `24px` gutter, `32px` margin, `64px` nav height, `64px` section gap.
  - **Desktop** (`>= 1280px`, ref `1440×1024`): `12` columns, `24px` gutter, `64px` margin, `72px` nav height, `96px` section gap.
- **Radii & Borders**: `radius/025` (`2px`), `radius/050` (`4px`), `radius/100` (`8px`), `radius/200` (`16px`); `border/width/thin` (`1px`), `border/width/thick` (`2px`).
- **Detailed spacing & layout guide**: [references/spacing-grid-layout.md](./references/spacing-grid-layout.md)

## 5. Icons & National Coat of Arms

- **Icons (`@nigerian-design-system/icons` v1.2.0)**: Phosphor Icons 2.1.1 (mostly Fill; Bold for `caret`, `close`, `menu`, `plus`, `minus`, `check`, `search`; Regular for `arrow-right`, `arrow-left`, `spinner`) + 5 social brand marks. Never use icon fonts or mix external icon sets.
  - Only **4 icons** may stand alone without visible text: **search, menu, close, phone** (each requires an accessible name on its button/control).
  - Decorative icons next to text must have `aria-hidden="true" focusable="false"`.
  - Sizes: `16px` (`size/icon/sm` next to 14px text), `20px` (`size/icon/md` default next to 16px text), `24px` (standalone header icons).
- **Coat of Arms (Protected by Flags and Coat of Arms Act)**:
  - **6 approved versions**: `Full colour` (default; **only** version allowed in masthead), `Greyscale`, `Mono black`, `Mono green`, `Reversed on green`, `Reversed on dark`. **Avoid the 3 WIP Outline versions.**
  - Never alter, recolour, stretch, rotate, animate, shadow, lower opacity, or place directly on photos/gradients (place `Full colour` on a solid white panel).
  - Clear space `X = 1/4 height` on all sides. Min height: `32px` screens, `40px` mobile masthead, `56px` desktop masthead, `15mm` print. **Never use full arms as a favicon.**
- **Complete 37 icon IDs & Coat of Arms specs**: [references/icons-and-coat-of-arms.md](./references/icons-and-coat-of-arms.md)
- **Full 281-token CSS/Responsive reference**: [references/tokens-complete.md](./references/tokens-complete.md)

## 6. Executable Helpers & Verification

Look up exact token names/values across all devices:

```bash
node skills/nds-foundations-and-tokens/scripts/lookup_token.mjs --query action.primary
node skills/nds-foundations-and-tokens/scripts/lookup_token.mjs --category typography
```

Verify all official NDS contrast pairs (and optionally test any custom foreground/background hex pair):

```bash
node skills/nds-foundations-and-tokens/scripts/check_contrast.mjs
node skills/nds-foundations-and-tokens/scripts/check_contrast.mjs --fg "#171717" --bg "#E6F5EE"
```
