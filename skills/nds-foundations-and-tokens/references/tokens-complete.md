# Complete NDS Design Tokens Reference (`@nigerian-design-system/tokens` v1.2.0)

Every CSS custom property begins with `--nds-`. Token names map 1:1 from Figma variable paths (e.g., `color.action.primary.default` → `--nds-color-action-primary-default` in CSS, `$nds-color-action-primary-default` in SCSS, `tokens.color.action.primary.default` in JS/JSON, `$tokens['color.action.primary.default']` in PHP).

> **Important:** `tokens.css` applies Mobile values on `:root`, overriding responsive typography, grid, layout, and viewport tokens at `768px` (tablet) and `1280px` (desktop). SCSS, JS, JSON, and PHP exports hold Desktop values.

## Category: `border` (2 tokens)

| CSS Variable | Mobile (`:root`) | Tablet (`>=768px`) | Desktop (`>=1280px`) | Description |
| --- | --- | --- | --- | --- |
| `--nds-border-width-thin` | `1px` | — | — | Default stroke. |
| `--nds-border-width-thick` | `2px` | — | — | Emphasis stroke. Show state by changing width, never opacity. |

## Category: `breakpoint` (2 tokens)

| CSS Variable | Mobile (`:root`) | Tablet (`>=768px`) | Desktop (`>=1280px`) | Description |
| --- | --- | --- | --- | --- |
| `--nds-breakpoint-tablet` | `768px` | — | — | Tablet starts here (min-width). Mobile starts at 0. |
| `--nds-breakpoint-desktop` | `1280px` | — | — | Desktop starts here (min-width). |

## Category: `color` (67 tokens)

| CSS Variable | Mobile (`:root`) | Tablet (`>=768px`) | Desktop (`>=1280px`) | Description |
| --- | --- | --- | --- | --- |
| `--nds-color-text-primary` | `#171717` | — | — | Primary text and icons. 17.6:1 on surface-canvas. |
| `--nds-color-text-secondary` | `#5C5C5C` | — | — | Subtitles, descriptions, form labels. 6.6:1 on surface-canvas. |
| `--nds-color-text-muted` | `#5C5C5C` | — | — | Captions, timestamps, placeholders. Same value as text-secondary in Light, so it passes AA (6.6:1). |
| `--nds-color-text-disabled` | `#A3A3A3` | — | — | Text and icons on inactive controls. Not for text people need to read. |
| `--nds-color-text-white` | `#FDFDFD` | — | — | Text and icons on solid fills. Same in both themes. |
| `--nds-color-text-link` | `#007345` | — | — | Default colour for inline text links. Same as action-primary-default (5.8:1 on surface-canvas). |
| `--nds-color-surface-canvas` | `#FDFDFD` | — | — | Page background, the system white. |
| `--nds-color-surface-subtle` | `#FAFAFA` | — | — | Panels and table rows. |
| `--nds-color-surface-muted` | `#F5F5F5` | — | — | Separates adjacent sections. |
| `--nds-color-surface-container` | `#EBEBEB` | — | — | Container with a defined edge. |
| `--nds-color-border-default` | `#D1D1D1` | — | — | Cards and layout edges. Decorative only (1.5:1). |
| `--nds-color-border-strong` | `#7B7B7B` | — | — | Field and control borders. Meets 3:1 (4.2:1 on surface-canvas). |
| `--nds-color-border-subtle` | `#EBEBEB` | — | — | Light separator between layout blocks. |
| `--nds-color-border-divider` | `#EBEBEB` | — | — | Dividing lines, horizontal and vertical. |
| `--nds-color-border-dark` | `#292929` | — | — | Active field border, high-contrast stroke. 14.3:1. |
| `--nds-color-border-focus` | `#008751` | — | — | Keyboard focus ring. Follows the brand (brand 500). |
| `--nds-color-action-primary-default` | `#007345` | — | — | The main action. Naija Green (green/600). 5.8:1 on surface-canvas. |
| `--nds-color-action-primary-hover` | `#005C37` | — | — | Primary action hover. |
| `--nds-color-action-primary-pressed` | `#00452A` | — | — | Primary action pressed. |
| `--nds-color-action-primary-subtle` | `#E6F5EE` | — | — | Soft tint for selected or highlighted areas. |
| `--nds-color-action-primary-border` | `#007345` | — | — | Primary action outline. |
| `--nds-color-action-primary-text` | `#FDFDFD` | — | — | Label and icon on the primary fill. |
| `--nds-color-action-primary-disabled` | `#EBEBEB` | — | — | Disabled primary fill. |
| `--nds-color-action-secondary-default` | `#292929` | — | — | Alternative actions. |
| `--nds-color-action-secondary-hover` | `#333333` | — | — | Secondary action hover. |
| `--nds-color-action-secondary-pressed` | `#1C1C1C` | — | — | Secondary action pressed. |
| `--nds-color-action-secondary-subtle` | `#F5F5F5` | — | — | Soft tint for selected or highlighted areas. |
| `--nds-color-action-secondary-border` | `#333333` | — | — | Secondary action outline. |
| `--nds-color-action-secondary-text` | `#FDFDFD` | — | — | Label and icon on the secondary fill. |
| `--nds-color-action-secondary-disabled` | `#EBEBEB` | — | — | Disabled secondary fill. |
| `--nds-color-action-tertiary-default` | `#FAFAFA` | — | — | Low-emphasis and utility actions. |
| `--nds-color-action-tertiary-hover` | `#EBEBEB` | — | — | Tertiary action hover. |
| `--nds-color-action-tertiary-pressed` | `#D1D1D1` | — | — | Tertiary action pressed. |
| `--nds-color-action-tertiary-subtle` | `#F5F5F5` | — | — | Soft tint for selected or highlighted areas. |
| `--nds-color-action-tertiary-border` | `#EBEBEB` | — | — | Tertiary action outline. |
| `--nds-color-action-tertiary-text` | `#1C1C1C` | — | — | Label and icon on the tertiary fill. |
| `--nds-color-action-tertiary-disabled` | `#EBEBEB` | — | — | Disabled tertiary fill. |
| `--nds-color-status-info-bg` | `#F4F7FE` | — | — | Info panel background. |
| `--nds-color-status-info-surface` | `#235BE6` | — | — | Info solid fill, icons and text. 5.6:1 on surface-canvas. |
| `--nds-color-status-info-hover` | `#1D49BF` | — | — | Info link hover (blue 700). 7.5:1 on surface-canvas. |
| `--nds-color-status-info-pressed` | `#183A99` | — | — | Info link pressed (blue 800). |
| `--nds-color-status-info-border` | `#D5E1FA` | — | — | Info outline. Also a fill for hairlines and dividers. |
| `--nds-color-status-success-bg` | `#E6F5EE` | — | — | Success panel background. |
| `--nds-color-status-success-surface` | `#007345` | — | — | Success solid fill, icons and text. |
| `--nds-color-status-success-border` | `#99D5B8` | — | — | Success outline. Also a fill for hairlines and dividers. |
| `--nds-color-status-warning-bg` | `#FFFBEB` | — | — | Warning panel background. |
| `--nds-color-status-warning-surface` | `#A16207` | — | — | Warning solid fill, icons and text (yellow 700). 4.8:1 on surface-canvas. |
| `--nds-color-status-warning-border` | `#FEF08A` | — | — | Warning outline. Also a fill for hairlines and dividers. |
| `--nds-color-status-error-bg` | `#FFF5F5` | — | — | Error panel background. |
| `--nds-color-status-error-surface` | `#D32F2F` | — | — | Error solid fill, icons and error text. 4.9:1 on surface-canvas. |
| `--nds-color-status-error-border` | `#FDD8D8` | — | — | Error outline. Also a fill for hairlines and dividers. |
| `--nds-color-static-white` | `#FDFDFD` | — | — | Never changes with theme or brand. |
| `--nds-color-static-black` | `#171717` | — | — | Never changes with theme or brand. |
| `--nds-color-static-naija-green` | `#007345` | — | — | Never changes with theme or brand. |
| `--nds-color-static-naija-red` | `#D32F2F` | — | — | Never changes with theme or brand. Used for the report button. |
| `--nds-color-static-naija-yellow` | `#CA8A04` | — | — | Never changes with theme or brand. |
| `--nds-color-brand-50` | `#E6F5EE` | — | — | Naija Green brand mode. Lightest tint. |
| `--nds-color-brand-100` | `#C2E7D5` | — | — | Naija Green brand mode. |
| `--nds-color-brand-200` | `#99D5B9` | — | — | Naija Green brand mode. |
| `--nds-color-brand-300` | `#6FBF98` | — | — | Naija Green brand mode. |
| `--nds-color-brand-400` | `#3DA778` | — | — | Naija Green brand mode. |
| `--nds-color-brand-500` | `#008751` | — | — | Naija Green brand mode. |
| `--nds-color-brand-600` | `#007345` | — | — | Naija Green brand mode. Naija Green. |
| `--nds-color-brand-700` | `#005C37` | — | — | Naija Green brand mode. |
| `--nds-color-brand-800` | `#00452A` | — | — | Naija Green brand mode. |
| `--nds-color-brand-900` | `#002F1B` | — | — | Naija Green brand mode. |
| `--nds-color-brand-950` | `#001C10` | — | — | Naija Green brand mode. Darkest shade. |

## Category: `grid` (5 tokens)

| CSS Variable | Mobile (`:root`) | Tablet (`>=768px`) | Desktop (`>=1280px`) | Description |
| --- | --- | --- | --- | --- |
| `--nds-grid-columns` | `4` | `8` | `12` | Column count. |
| `--nds-grid-gutter` | `16px` | `24px` | — | Space between columns. |
| `--nds-grid-margin` | `16px` | `32px` | `64px` | Minimum page side margin. |
| `--nds-grid-container-max` | `1200px` | — | — | Maximum content width on every device. Content centres beyond it. |
| `--nds-grid-column-width` | `73.75px` | `67px` | `78px` | Column width at the reference viewport. |

## Category: `layout` (4 tokens)

| CSS Variable | Mobile (`:root`) | Tablet (`>=768px`) | Desktop (`>=1280px`) | Description |
| --- | --- | --- | --- | --- |
| `--nds-layout-section-gap` | `48px` | `64px` | `96px` | Vertical space between page sections. |
| `--nds-layout-block-gap` | `24px` | `32px` | `48px` | Space between groups inside a section. |
| `--nds-layout-card-padding` | `16px` | `24px` | — | Inset for cards, panels and modals. |
| `--nds-layout-nav-height` | `56px` | `64px` | `72px` | Top navigation bar height. |

## Category: `motion` (3 tokens)

| CSS Variable | Mobile (`:root`) | Tablet (`>=768px`) | Desktop (`>=1280px`) | Description |
| --- | --- | --- | --- | --- |
| `--nds-motion-duration-fast` | `120ms` | — | — | Micro-interactions (focus, hover). |
| `--nds-motion-duration-normal` | `200ms` | — | — | Standard transitions. |
| `--nds-motion-duration-slow` | `320ms` | — | — | Large surface transitions. |

## Category: `radius` (4 tokens)

| CSS Variable | Mobile (`:root`) | Tablet (`>=768px`) | Desktop (`>=1280px`) | Description |
| --- | --- | --- | --- | --- |
| `--nds-radius-100` | `8px` | — | — | Controls, menus, the calendar, media. |
| `--nds-radius-200` | `16px` | — | — | Cards and large containers. Also rounds radios and toggles until a full-radius token exists. |
| `--nds-radius-025` | `2px` | — | — | Hairline rounding. |
| `--nds-radius-050` | `4px` | — | — | Fields, buttons, checkboxes, calendar days, tags. |

## Category: `size` (2 tokens)

| CSS Variable | Mobile (`:root`) | Tablet (`>=768px`) | Desktop (`>=1280px`) | Description |
| --- | --- | --- | --- | --- |
| `--nds-size-icon-sm` | `16px` | — | — | Small icons. |
| `--nds-size-icon-md` | `20px` | — | — | Default icon box. |

## Category: `spacing` (14 tokens)

| CSS Variable | Mobile (`:root`) | Tablet (`>=768px`) | Desktop (`>=1280px`) | Description |
| --- | --- | --- | --- | --- |
| `--nds-spacing-0` | `0px` | — | — | Explicit zero. Flush edges and resets. |
| `--nds-spacing-100` | `8px` | — | — | Small gaps between related items. |
| `--nds-spacing-150` | `12px` | — | — | Field side padding, list row gaps, between options. |
| `--nds-spacing-200` | `16px` | — | — | Default component padding and gap. |
| `--nds-spacing-250` | `20px` | — | — | Comfortable control padding. |
| `--nds-spacing-300` | `24px` | — | — | Card internals, stacked fields. |
| `--nds-spacing-400` | `32px` | — | — | Gaps between groups inside a component. |
| `--nds-spacing-500` | `40px` | — | — | Control height, large separations inside a component. |
| `--nds-spacing-600` | `48px` | — | — | Feature blocks within a section. |
| `--nds-spacing-800` | `64px` | — | — | Large feature spacing. |
| `--nds-spacing-1000` | `80px` | — | — | Hero and campaign separation. |
| `--nds-spacing-025` | `2px` | — | — | Micro step. Optical nudges only. |
| `--nds-spacing-050` | `4px` | — | — | Tight gaps, such as icon to label, label to hint. |
| `--nds-spacing-075` | `6px` | — | — | Micro step. Optical padding only. |

## Category: `typography` (121 tokens)

| CSS Variable | Mobile (`:root`) | Tablet (`>=768px`) | Desktop (`>=1280px`) | Description |
| --- | --- | --- | --- | --- |
| `--nds-typography-family-sans` | `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif` | — | — | Inter when available; falls back to the system stack so no web font download is required. |
| `--nds-typography-weight-regular` | `400` | — | — | Body copy and captions. |
| `--nds-typography-weight-medium` | `500` | — | — | Emphasis and labels. |
| `--nds-typography-weight-semibold` | `600` | — | — | Headings, titles and the overline. |
| `--nds-typography-weight-bold` | `700` | — | — | Headings, titles and the overline. |
| `--nds-typography-display-large-size` | `2.25rem` | `3.75rem` | `4.5rem` | 72px. Hero headline, one per page. |
| `--nds-typography-display-large-line-height` | `2.75rem` | `4.25rem` | `5rem` | 80px |
| `--nds-typography-display-large-letter-spacing` | `-1.07px` | `-1.34px` | `-1.61px` |  |
| `--nds-typography-display-large-weight` | `600` | — | — |  |
| `--nds-typography-display-medium-size` | `2rem` | `3rem` | `3.75rem` | 60px. Campaign headline. |
| `--nds-typography-display-medium-line-height` | `2.5rem` | `3.5rem` | `4.25rem` | 68px |
| `--nds-typography-display-medium-letter-spacing` | `-0.89px` | `-1.07px` | `-1.34px` |  |
| `--nds-typography-display-medium-weight` | `600` | — | — |  |
| `--nds-typography-display-small-size` | `1.75rem` | `2.5rem` | `3rem` | 48px. Section opener. |
| `--nds-typography-display-small-line-height` | `2.25rem` | `3rem` | `3.5rem` | 56px |
| `--nds-typography-display-small-letter-spacing` | `-0.79px` | `-0.89px` | `-1.07px` |  |
| `--nds-typography-display-small-weight` | `600` | — | — |  |
| `--nds-typography-headline-large-size` | `1.625rem` | `2.25rem` | `2.5rem` | 40px. Page title. |
| `--nds-typography-headline-large-line-height` | `2rem` | `2.75rem` | `3rem` | 48px |
| `--nds-typography-headline-large-letter-spacing` | `-0.69px` | `-0.79px` | `-0.89px` |  |
| `--nds-typography-headline-large-weight` | `600` | — | — |  |
| `--nds-typography-headline-medium-size` | `1.5rem` | `1.875rem` | `2rem` | 32px. Section heading. |
| `--nds-typography-headline-medium-line-height` | `2rem` | `2.25rem` | `2.5rem` | 40px |
| `--nds-typography-headline-medium-letter-spacing` | `-0.59px` | `-0.64px` | `-0.69px` |  |
| `--nds-typography-headline-medium-weight` | `600` | — | — |  |
| `--nds-typography-headline-small-size` | `1.375rem` | `1.625rem` | `1.75rem` | 28px. Sub-section heading. |
| `--nds-typography-headline-small-line-height` | `1.75rem` | `2rem` | `2.25rem` | 36px |
| `--nds-typography-headline-small-letter-spacing` | `-0.47px` | `-0.53px` | `-0.59px` |  |
| `--nds-typography-headline-small-weight` | `600` | — | — |  |
| `--nds-typography-title-large-size` | `1.25rem` | `1.5rem` | — | 24px. Card title. |
| `--nds-typography-title-large-line-height` | `1.75rem` | `2rem` | — | 32px |
| `--nds-typography-title-large-letter-spacing` | `-0.4px` | `-0.47px` | — |  |
| `--nds-typography-title-large-weight` | `600` | — | — |  |
| `--nds-typography-title-large-regular-size` | `1.25rem` | `1.5rem` | — | 24px. Card title, regular weight. |
| `--nds-typography-title-large-regular-line-height` | `1.75rem` | `2rem` | — | 32px |
| `--nds-typography-title-large-regular-letter-spacing` | `-0.4px` | `-0.47px` | — |  |
| `--nds-typography-title-large-regular-weight` | `400` | — | — |  |
| `--nds-typography-title-medium-size` | `1.125rem` | `1.25rem` | — | 20px. Small card title. |
| `--nds-typography-title-medium-line-height` | `1.5rem` | `1.75rem` | — | 28px |
| `--nds-typography-title-medium-letter-spacing` | `-0.26px` | `-0.33px` | — |  |
| `--nds-typography-title-medium-weight` | `600` | — | — |  |
| `--nds-typography-title-medium-regular-size` | `1.125rem` | `1.25rem` | — | 20px. Small card title, regular weight. |
| `--nds-typography-title-medium-regular-line-height` | `1.5rem` | `1.75rem` | — | 28px |
| `--nds-typography-title-medium-regular-letter-spacing` | `-0.26px` | `-0.33px` | — |  |
| `--nds-typography-title-medium-regular-weight` | `400` | — | — |  |
| `--nds-typography-title-small-size` | `1.125rem` | — | — | 18px. Group headings, legends, list titles. |
| `--nds-typography-title-small-line-height` | `1.5rem` | — | — | 24px |
| `--nds-typography-title-small-letter-spacing` | `-0.26px` | — | — |  |
| `--nds-typography-title-small-weight` | `600` | — | — |  |
| `--nds-typography-title-small-regular-size` | `1.125rem` | — | — | 18px. Group headings, regular weight. |
| `--nds-typography-title-small-regular-line-height` | `1.5rem` | — | — | 24px |
| `--nds-typography-title-small-regular-letter-spacing` | `-0.26px` | — | — |  |
| `--nds-typography-title-small-regular-weight` | `400` | — | — |  |
| `--nds-typography-body-large-size` | `1.125rem` | — | — | 18px. Lead paragraphs. |
| `--nds-typography-body-large-line-height` | `1.75rem` | — | — | 28px |
| `--nds-typography-body-large-letter-spacing` | `-0.26px` | — | — |  |
| `--nds-typography-body-large-weight` | `400` | — | — |  |
| `--nds-typography-body-large-emphasized-size` | `1.125rem` | — | — | 18px. Emphasised lead paragraphs. |
| `--nds-typography-body-large-emphasized-line-height` | `1.75rem` | — | — | 28px |
| `--nds-typography-body-large-emphasized-letter-spacing` | `-0.26px` | — | — |  |
| `--nds-typography-body-large-emphasized-weight` | `500` | — | — |  |
| `--nds-typography-body-medium-size` | `1rem` | — | — | 16px. Default body text and form values. |
| `--nds-typography-body-medium-line-height` | `1.5rem` | — | — | 24px |
| `--nds-typography-body-medium-letter-spacing` | `-0.18px` | — | — |  |
| `--nds-typography-body-medium-weight` | `400` | — | — |  |
| `--nds-typography-body-medium-emphasized-size` | `1rem` | — | — | 16px. Emphasised body text. |
| `--nds-typography-body-medium-emphasized-line-height` | `1.5rem` | — | — | 24px |
| `--nds-typography-body-medium-emphasized-letter-spacing` | `-0.18px` | — | — |  |
| `--nds-typography-body-medium-emphasized-weight` | `500` | — | — |  |
| `--nds-typography-body-small-size` | `0.875rem` | — | — | 14px. Hints and supporting text. |
| `--nds-typography-body-small-line-height` | `1.25rem` | — | — | 20px |
| `--nds-typography-body-small-letter-spacing` | `-0.09px` | — | — |  |
| `--nds-typography-body-small-weight` | `400` | — | — |  |
| `--nds-typography-body-small-emphasized-size` | `0.875rem` | — | — | 14px. Error messages. |
| `--nds-typography-body-small-emphasized-line-height` | `1.25rem` | — | — | 20px |
| `--nds-typography-body-small-emphasized-letter-spacing` | `-0.09px` | — | — |  |
| `--nds-typography-body-small-emphasized-weight` | `500` | — | — |  |
| `--nds-typography-label-large-size` | `1rem` | — | — | 16px. Buttons, links, tags, navigation. |
| `--nds-typography-label-large-line-height` | `1.25rem` | — | — | 20px |
| `--nds-typography-label-large-letter-spacing` | `-0.18px` | — | — |  |
| `--nds-typography-label-large-weight` | `500` | — | — |  |
| `--nds-typography-label-large-regular-size` | `1rem` | — | — | 16px. Quiet labels. |
| `--nds-typography-label-large-regular-line-height` | `1.25rem` | — | — | 20px |
| `--nds-typography-label-large-regular-letter-spacing` | `-0.18px` | — | — |  |
| `--nds-typography-label-large-regular-weight` | `400` | — | — |  |
| `--nds-typography-label-large-emphasized-size` | `1rem` | — | — | 16px. Stronger labels. |
| `--nds-typography-label-large-emphasized-line-height` | `1.25rem` | — | — | 20px |
| `--nds-typography-label-large-emphasized-letter-spacing` | `-0.18px` | — | — |  |
| `--nds-typography-label-large-emphasized-weight` | `600` | — | — |  |
| `--nds-typography-label-medium-size` | `0.875rem` | — | — | 14px. Buttons, links, tags, navigation. |
| `--nds-typography-label-medium-line-height` | `1.25rem` | — | — | 20px |
| `--nds-typography-label-medium-letter-spacing` | `-0.09px` | — | — |  |
| `--nds-typography-label-medium-weight` | `500` | — | — |  |
| `--nds-typography-label-medium-regular-size` | `0.875rem` | — | — | 14px. Quiet labels. |
| `--nds-typography-label-medium-regular-line-height` | `1.25rem` | — | — | 20px |
| `--nds-typography-label-medium-regular-letter-spacing` | `-0.09px` | — | — |  |
| `--nds-typography-label-medium-regular-weight` | `400` | — | — |  |
| `--nds-typography-label-medium-emphasized-size` | `0.875rem` | — | — | 14px. Table headers and contact labels (Semi Bold). |
| `--nds-typography-label-medium-emphasized-line-height` | `1.25rem` | — | — | 20px |
| `--nds-typography-label-medium-emphasized-letter-spacing` | `-0.09px` | — | — |  |
| `--nds-typography-label-medium-emphasized-weight` | `600` | — | — |  |
| `--nds-typography-label-small-size` | `0.75rem` | — | — | 12px. Tags. Smallest label size. |
| `--nds-typography-label-small-line-height` | `1rem` | — | — | 16px |
| `--nds-typography-label-small-letter-spacing` | `0.01px` | — | — |  |
| `--nds-typography-label-small-weight` | `500` | — | — |  |
| `--nds-typography-label-small-regular-size` | `0.75rem` | — | — | 12px. Quiet small labels. |
| `--nds-typography-label-small-regular-line-height` | `1rem` | — | — | 16px |
| `--nds-typography-label-small-regular-letter-spacing` | `0.01px` | — | — |  |
| `--nds-typography-label-small-regular-weight` | `400` | — | — |  |
| `--nds-typography-label-small-emphasized-size` | `0.75rem` | — | — | 12px. Stronger small labels. |
| `--nds-typography-label-small-emphasized-line-height` | `1rem` | — | — | 16px |
| `--nds-typography-label-small-emphasized-letter-spacing` | `0.01px` | — | — |  |
| `--nds-typography-label-small-emphasized-weight` | `600` | — | — |  |
| `--nds-typography-utility-caption-size` | `0.75rem` | — | — | 12px. Captions, timestamps. Smallest text size. |
| `--nds-typography-utility-caption-line-height` | `1rem` | — | — | 16px |
| `--nds-typography-utility-caption-letter-spacing` | `0.01px` | — | — |  |
| `--nds-typography-utility-caption-weight` | `400` | — | — |  |
| `--nds-typography-utility-overline-size` | `0.75rem` | — | — | 12px. Eyebrows above headings. Set in uppercase. |
| `--nds-typography-utility-overline-line-height` | `1rem` | — | — | 16px |
| `--nds-typography-utility-overline-letter-spacing` | `0.73px` | — | — |  |
| `--nds-typography-utility-overline-weight` | `600` | — | — |  |

## Category: `viewport` (2 tokens)

| CSS Variable | Mobile (`:root`) | Tablet (`>=768px`) | Desktop (`>=1280px`) | Description |
| --- | --- | --- | --- | --- |
| `--nds-viewport-width` | `375px` | `768px` | `1440px` | Desktop reference viewport for design frames. |
| `--nds-viewport-height` | `812px` | `1024px` | — | Desktop reference viewport for design frames. |

