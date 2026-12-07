---
name: nds-components-and-markup
description: >-
  Use this skill when building, editing, or auditing Nigerian Design System (NDS)
  UI components in HTML, CSS/SCSS, or progressive-enhancement JavaScript. Covers
  all 38 component specs (@nigerian-design-system/component-spec), canonical HTML
  markup contracts (@nigerian-design-system/templates), @nigerian-design-system/styles
  rules, interactive DOM/ARIA/keyboard behaviors, and lookup/validation scripts.
---

# NDS Components, Canonical Markup & Styles

Every component in the Nigerian Design System (`https://www.design.gov.ng/components/`) shares a **single canonical HTML markup contract** across Vanilla HTML, React, WordPress, and PHP (`@nigerian-design-system/templates` v1.2.0 and `@nigerian-design-system/component-spec` v1.2.0).

## 1. Developer Setup (Vanilla HTML / CSS)

```html
<!-- In the <head> of every page -->
<link rel="stylesheet" href="/assets/nds/nds.css">
<script src="/assets/nds/nds.js" defer></script>
```

Or install from npm (`@nigerian-design-system/styles` v1.2.0):

```bash
npm install @nigerian-design-system/styles @nigerian-design-system/icons
```
- Import `@nigerian-design-system/styles` (or `@nigerian-design-system/styles/min` or SCSS `@nigerian-design-system/styles/src`).
- Serve `@nigerian-design-system/icons/dist/sprite.svg` and reference `#nds-icon-*`.
- **Never** alter `nds-*` classes, invent component-local hex/spacing overrides, or change DOM structure—the stylesheet relies on exact BEM selectors and `--nds-*` custom properties.

## 2. Component Catalog by Functional Family (Read Only What You Need)

Load the targeted reference file for the component you are implementing:

| Reference File | Components Covered |
| :--- | :--- |
| [references/navigation-and-chrome.md](./references/navigation-and-chrome.md) | `banner`, `header`, `lockup`, `footer`, `breadcrumb`, `pagination`, `tabs`, `stepper`, `language-switcher` |
| [references/forms-and-inputs.md](./references/forms-and-inputs.md) | `form-field` anatomy, `text-input` (`text`, `phone +234`, `search`), `textarea`, `select`, `combo-box`, `checkbox`, `radio`, `toggle`, `search-field`, `input-group`, `date-input`, `file-upload`, `error-summary` |
| [references/actions-and-feedback.md](./references/actions-and-feedback.md) | `button`, `link`, `alert`, `badge`, `toast`, `modal` |
| [references/content-and-data.md](./references/content-and-data.md) | `accordion`, `card`, `contact-block`, `cookie-banner`, `data-table`, `key-figures`, `video-embed` |
| [references/interactive-js-contracts.md](./references/interactive-js-contracts.md) | Vanilla JS state machines, keyboard controls, ARIA state updates, and progressive enhancement contracts |

> For multi-component page sections (`faq`, `meet-the-leadership`, `office-location` / `map-embed`, `person-card`), activate `nds-patterns-and-page-templates`.

## 3. Core Component Rules You Must Not Break

1. **Buttons vs Links (`button`)**:
   - Actions use `<button type="button">` (or `type="submit"`). Navigation uses `<a href="..." class="nds-button ...">`.
   - Trailing icons ONLY (`aria-hidden="true" focusable="false"`).
   - Icon-only buttons use `.nds-button--icon-only` and **must** set `aria-label`. Buttons with visible text **must NOT** set `aria-label`.
   - Disabled links use `aria-disabled="true" tabindex="-1"` and omit `href`—**never** `disabled` on `<a>`.
2. **Banners (`banner`)**:
   - Site-wide announcements (`nds-banner--site-wide`) sit before the header and are always dismissible (`aria-label="Site announcement"`).
   - Official banner (`nds-banner--official`) is **never** dismissible (`aria-label="Official website"`).
   - **Never** add `role="alert"` to any `.nds-banner`.
3. **Forms (`form-field`, `text-input`, `date-input`, `file-upload`, `error-summary`)**:
   - Every field has a visible `<label>` (or `<fieldset><legend>`). Never rely on `placeholder` as a label.
   - Required fields show `<span class="nds-*-required" aria-hidden="true">*</span>` + native `required`; optional fields append `(optional)`. Never show both.
   - On error, set `aria-invalid="true"`, replace the hint with the error text prefixed by `<span class="nds-sr-only">Error:</span>`, and place `<div class="nds-error-summary" role="alert" tabindex="-1">` at top of the form.
   - Phone inputs (`nds-text-input--phone`) include the static `+234` prefix and `inputmode="tel"` / `numeric`.
4. **Data Tables (`data-table`)**:
   - Always wrap `<table>` inside `<div class="nds-data-table__scroll" role="region" aria-labelledby="..." tabindex="0">` for keyboard horizontal scroll on mobile.
   - Numeric cells use `.nds-data-table__cell--numeric` (right-aligned, tabular numerals).
5. **Key Figures (`key-figures`)**:
   - Always include full screen-reader text in `.nds-sr-only` and mark animated/display values `aria-hidden="true"`.

## 4. Machine-Readable Specs, Canonical Templates & Scripts

Offline JSON specs (`resources/specs/*.spec.json`) and canonical HTML contracts (`resources/templates/*.html`) are bundled directly in this skill.

Look up any component's exact attributes, allowed values, and canonical HTML variants:

```bash
node skills/nds-components-and-markup/scripts/component_spec_lookup.mjs --list
node skills/nds-components-and-markup/scripts/component_spec_lookup.mjs button
node skills/nds-components-and-markup/scripts/component_spec_lookup.mjs header --example desktop-with-search
```

Validate generated HTML against NDS markup contracts, BEM conventions, and CSS token rules:

```bash
node skills/nds-components-and-markup/scripts/validate_nds_markup.mjs path/to/component-or-page.html
```
