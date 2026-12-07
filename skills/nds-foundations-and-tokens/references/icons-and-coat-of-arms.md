# NDS Icons & National Coat of Arms Reference

Sources: `https://www.design.gov.ng/foundations/icons/`, `https://www.design.gov.ng/foundations/coat-of-arms/`, and `@nigerian-design-system/icons@1.2.0`.

## 1. Phosphor Icon Library & SVG Sprite (`@nigerian-design-system/icons`)

NDS uses **Phosphor Icons 2.1.1** (mostly **Fill** weight for clarity on low-resolution screens and bright sunlight) plus **5 official social brand marks**. No icon fonts are permitted.

### Sprite Usage Pattern
Serve `dist/sprite.svg` from `@nigerian-design-system/icons` (or inline SVG sprite symbols) and reference by `#nds-icon-*`:

```html
<svg width="20" height="20" aria-hidden="true" focusable="false">
  <use href="/assets/sprite.svg#nds-icon-info"></use>
</svg>
```

### Complete 37 Shipped Sprite Symbols (`dist/sprite.svg` v1.2.0)

| Group | Sprite ID | Figma Name | Weight / Notes |
| :--- | :--- | :--- | :--- |
| **Navigation & Actions** | `nds-icon-search` | `icon/Search` | Bold (standalone allowed with label) |
| | `nds-icon-menu` | `icon/Menu` | Bold (standalone allowed with label) |
| | `nds-icon-close` | `icon/Close` | Bold (standalone allowed with label) |
| | `nds-icon-caret` | `icon/Caret Down` | Bold |
| | `nds-icon-arrow-right` | `icon/Arrow Right` | Regular |
| | `nds-icon-arrow-left` | — | Regular (pagination previous) |
| | `nds-icon-external-link` | `icon/External Link` | Fill |
| | `nds-icon-plus-small` | `icon/Plus` | Bold |
| | `nds-icon-minus-small` | `icon/Minus` | Bold |
| | `nds-icon-check` | `icon/Check` | Bold |
| | `nds-icon-sort-asc` | — | Table sort ascending |
| | `nds-icon-sort-both` | — | Table unsorted indicator |
| | `nds-icon-sort-desc` | — | Table sort descending |
| **Status** | `nds-icon-info` | `icon/Info` | Fill (circle with `i`) |
| | `nds-icon-success` | `icon/Success` | Fill (circle with tick) |
| | `nds-icon-warning` | `icon/Warning` | Fill (triangle — never use for errors) |
| | `nds-icon-error` | `icon/Error` | Circle with `!` (Heroicons MIT) |
| | `nds-icon-exclamation` | — | Exclamation glyph (error summary / toast) |
| | `nds-icon-spinner` | `icon/Spinner` | Regular (stop rotation under reduced motion + announce `"Loading..."`) |
| **Content & Contact** | `nds-icon-phone` | `icon/Phone` | Fill (standalone allowed with label) |
| | `nds-icon-mail` | `icon/Mail` | Fill |
| | `nds-icon-map-pin` | `icon/Map Pin` | Fill |
| | `nds-icon-clock` | `icon/Clock` | Fill |
| | `nds-icon-calendar` | `icon/Calendar` | Fill |
| | `nds-icon-file` | `icon/File` | Fill |
| | `nds-icon-download` | `icon/Download` | Fill |
| | `nds-icon-upload` | — | File upload icon |
| | `nds-icon-copy` | `icon/Copy` | Fill |
| | `nds-icon-globe` | `icon/Globe` | Fill |
| | `nds-icon-shield-check` | `icon/Shield` | Fill (official banner only — never use for privacy) |
| **Theme** | `nds-icon-sun` | `icon/Sun` | Fill |
| | `nds-icon-moon` | `icon/Moon` | Fill |
| **Social Marks** | `nds-icon-social-facebook` | `icon/Social Facebook` | Brand mark (link to agency account only) |
| | `nds-icon-social-instagram` | `icon/Social Instagram` | Brand mark |
| | `nds-icon-social-linkedin` | `icon/Social Linkedin` | Brand mark |
| | `nds-icon-social-x` | `icon/Social X` | Brand mark |
| | `nds-icon-social-youtube` | `icon/Social Youtube` | Brand mark |

### Icon Rules
- **Words carry meaning**: Always put visible text next to an icon, **except** `Search`, `Menu`, `Close`, and `Phone` (which must carry `aria-label` on the button/link).
- **One meaning per icon**: Never use `shield-check` for privacy or `warning` triangle for validation errors.
- **No foreign symbols**: Never use `$`, `£`, `€`, or non-Nigerian imagery—use `₦`.
- **Social link naming**: Always name social links accessibly, e.g., `"NITDA on LinkedIn"` or visually hidden platform name inside the link (`<span class="nds-sr-only">LinkedIn</span>`).

---

## 2. National Coat of Arms Guidelines

Protected by the **Flags and Coat of Arms Act**. Never download unofficial copies or add crests/flags into `@nigerian-design-system/icons`.

### Approved Versions vs Background Matrix
| Version | Background to Use On | Do Not Use On / Notes |
| :--- | :--- | :--- |
| **Full colour** (default) | White or very light neutral | **Only version allowed in the masthead** (masthead stays light in dark mode) |
| **Greyscale** | White or light grey | Greyscale print (e.g., newspapers) |
| **Mono black** | White or light backgrounds | One-colour print, stamps, engraving, embossing |
| **Mono green** | White or light backgrounds | One-colour print with green ink only |
| **Reversed on green** | Naija Green (`#007345`) | Never use in masthead; report covers, banners, slides |
| **Reversed on dark** | Black or very dark surfaces | Dark footers, video end cards, dark slides |

> **DO NOT SHIP WIP VERSIONS:** *Outline black*, *Outline green*, and *Outline reversed on green* are work-in-progress. Use *Mono black*, *Mono green*, or *Reversed on green* instead.

### Placement, Clear Space & Minimum Sizes
- **Clear space**: Keep `X = 1/4 × height` clear on every side (e.g., at `56px` desktop masthead, `X = 14px`; at `160px`, `X = 40px`).
- **Minimum heights**:
  - General screens: **`32px`**
  - Mobile masthead: **`40px`** (Lockup coat of arms renders at `66×56` desktop; set height, let width scale proportionally)
  - Desktop masthead: **`56px`**
  - Print (letterheads, forms, certificates): **`15mm`**
  - Favicons / app icons (`16–32px`): **Never use the full Coat of Arms**—too small to remain legible.
- **Photos/patterns/gradients**: Never place the arms directly on imagery—put **Full colour** inside a solid white panel with clear space.
- **Hard Prohibitions**: Never recolour, stretch, crop, rotate, outline, redraw, drop-shadow, glow, fade opacity, or animate (never use as a loading spinner).
- **Accessibility**: Use `alt="Coat of arms of Nigeria"` when standalone; set `alt=""` inside a lockup link that already contains the organisation name as its accessible label so screen readers don't announce both.
