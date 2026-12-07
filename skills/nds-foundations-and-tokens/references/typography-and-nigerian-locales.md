# NDS Typography & Nigerian Language Standards

Source: `https://www.design.gov.ng/foundations/typography/` and `@nigerian-design-system/tokens@1.2.0`.

## 1. Font Stack & Serving Rules

- **Primary Typeface**: **Inter** (`400` Regular, `500` Medium, `600` Semi Bold, `700` Bold).
- **Serving Rule**: Host Inter from `.gov.ng` / application static assets—**never Google Fonts**. `--nds-typography-family-sans` includes full system fallbacks so low-bandwidth users can read immediately even without downloading web fonts:
  ```css
  --nds-typography-family-sans: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif;
  ```
- **Code Blocks**: Documentation uses `JetBrains Mono` purely for code snippets; it is **not** an NDS Library token.

## 2. Complete Responsive Type Scale (29 Styles)

Values are `size / line-height` in px (`rem` in CSS tokens; 1rem = 16px). Notice `tokens.css` uses Mobile sizes on `:root`, overriding Display, Headline, and Title-large/medium at `768px` and `1280px`.

| Style Name | CSS Prefix (`--nds-typography-<name>-*`) | Mobile (`0–767px`) | Tablet (`768–1279px`) | Desktop (`>=1280px`) | Weight | Typical Use |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `Display/large` | `display-large` | `36/44` (`2.25/2.75rem`) | `60/68` (`3.75/4.25rem`) | `72/80` (`4.5/5rem`) | `600` | Hero headline (max 1 per page) |
| `Display/medium` | `display-medium` | `32/40` (`2/2.5rem`) | `48/56` (`3/3.5rem`) | `60/68` (`3.75/4.25rem`) | `600` | Campaign headline |
| `Display/small` | `display-small` | `28/36` (`1.75/2.25rem`) | `40/48` (`2.5/3rem`) | `48/56` (`3/3.5rem`) | `600` | Section opener |
| `Headline/large` | `headline-large` | `26/32` (`1.625/2rem`) | `36/44` (`2.25/2.75rem`) | `40/48` (`2.5/3rem`) | `600` | Page title (`<h1>`) |
| `Headline/medium` | `headline-medium` | `24/32` (`1.5/2rem`) | `30/36` (`1.875/2.25rem`) | `32/40` (`2/2.5rem`) | `600` | Main section heading (`<h2>`) |
| `Headline/small` | `headline-small` | `22/28` (`1.375/1.75rem`) | `26/32` (`1.625/2rem`) | `28/36` (`1.75/2.25rem`) | `600` | Sub-section heading (`<h3>`) |
| `Title/large` | `title-large` | `20/28` (`1.25/1.75rem`) | `24/32` (`1.5/2rem`) | `24/32` (`1.5/2rem`) | `600` | Section / Card title (`<h4>`) |
| `Title/large-regular` | `title-large-regular` | `20/28` | `24/32` | `24/32` | `400` | Quieter large title |
| `Title/medium` | `title-medium` | `18/24` (`1.125/1.5rem`) | `20/28` (`1.25/1.75rem`) | `20/28` (`1.25/1.75rem`) | `600` | Sub-sections, small card titles |
| `Title/medium-regular` | `title-medium-regular` | `18/24` | `20/28` | `20/28` | `400` | Quieter medium title |
| `Title/small` | `title-small` | `18/24` (`1.125/1.5rem`) | `18/24` | `18/24` | `600` | Small headings, fieldset legends |
| `Title/small-regular` | `title-small-regular` | `18/24` | `18/24` | `18/24` | `400` | Quieter small heading |
| `Body/large` | `body-large` | `18/28` (`1.125/1.75rem`) | `18/28` | `18/28` | `400` | Lead paragraph under title |
| `Body/large-emphasized` | `body-large-emphasized` | `18/28` | `18/28` | `18/28` | `500` | Emphasized lead paragraph |
| `Body/medium` | `body-medium` | `16/24` (`1/1.5rem`) | `16/24` | `16/24` | `400` | **Default body copy & form input values** |
| `Body/medium-emphasized` | `body-medium-emphasized` | `16/24` | `16/24` | `16/24` | `500` | Emphasized body text, form labels |
| `Body/small` | `body-small` | `14/20` (`0.875/1.25rem`) | `14/20` | `14/20` | `400` | Hints, table cells, metadata |
| `Body/small-emphasized` | `body-small-emphasized` | `14/20` | `14/20` | `14/20` | `500` | Inline error messages, banner messages |
| `Label/large` | `label-large` | `16/20` (`1/1.25rem`) | `16/20` | `16/20` | `500` | Large buttons, links, nav |
| `Label/large-regular` | `label-large-regular` | `16/20` | `16/20` | `16/20` | `400` | Quiet large labels |
| `Label/large-emphasized` | `label-large-emphasized` | `16/20` | `16/20` | `16/20` | `600` | Stronger large labels |
| `Label/medium` | `label-medium` | `14/20` (`0.875/1.25rem`) | `14/20` | `14/20` | `500` | Default buttons, links, tags, tabs |
| `Label/medium-regular` | `label-medium-regular` | `14/20` | `14/20` | `14/20` | `400` | Quiet medium labels |
| `Label/medium-emphasized` | `label-medium-emphasized` | `14/20` | `14/20` | `14/20` | `600` | Table column headers, contact labels |
| `Label/small` | `label-small` | `12/16` (`0.75/1rem`) | `12/16` | `12/16` | `500` | Badges/tags, smallest label |
| `Label/small-regular` | `label-small-regular` | `12/16` | `12/16` | `12/16` | `400` | Quiet small labels |
| `Label/small-emphasized` | `label-small-emphasized` | `12/16` | `12/16` | `12/16` | `600` | Stronger small labels |
| `Utility/caption` | `utility-caption` | `12/16` (`0.75/1rem`) | `12/16` | `12/16` | `400` | Captions, timestamps |
| `Utility/overline` | `utility-overline` | `12/16` (`0.75/1rem`) | `12/16` | `12/16` | `600` | Category labels above headings (**only uppercase style**, `0.73px` tracking) |

> **Note:** `tokens.css` uses `2.25rem` (`36px`) for Mobile `Display/large` and `4.5rem` (`72px`) for Desktop; note that base `Body/medium` is `1rem` (`16px`), and the mobile values for Display/Headline in `tokens.css` (`2.25rem` = 36px at 16px root) match the Sizes-by-screen table on `/foundations/typography/`.

## 3. Nigerian Languages & Currency Rules

1. **Real Unicode Glyphs Only**:
   - **Hausa**: `Ɓ ɓ` (`U+0181/0253`), `Ɗ ɗ` (`U+018A/0257`), `Ƙ ƙ` (`U+0198/0199`), `Ƴ ƴ` (`U+01B3/01B4`)
   - **Yorùbá**: `Ẹ ẹ` (`U+1EB8/1EB9`), `Ọ ọ` (`U+1ECC/1ECD`), `Ṣ ṣ` (`U+1E62/1E63`), plus acute/grave tone marks (`à á è é ò ó`, etc.). **Never strip tone marks**—they change word meaning.
   - **Igbo**: `Ị ị` (`U+1ECA/1ECB`), `Ụ ụ` (`U+1EE4/1EE5`), `Ṅ ṅ` (`U+1E44/1E45`)
   - Never fake hooked/dotted letters using periods or apostrophes (e.g., never `b.` or `o'`).
2. **Translation Expansion**: Translated UI strings in Hausa, Yorùbá, or Igbo can be **~33% longer** than English. Never apply fixed pixel widths to buttons, tabs, badges, or labels—let containers grow and wrap naturally.
3. **Naira Currency**: Always format as `₦5,000` or `₦1,250.50` with **no space** between `₦` (`U+20A6`) and digits. Use tabular numbers (`font-variant-numeric: tabular-nums`) in tables and key figures.
4. **Readability & Accessibility**:
   - Body copy: `60–75` characters per line (`max-width: 640px` on prose).
   - Align text **left** (never centre or justify running prose).
   - Never place readable text inside raster images—always use live HTML text so it zooms to `200%–400%`, responds to text-spacing overrides (WCAG 1.4.12), translates, and works with screen readers.
