---
name: nds-patterns-and-page-templates
description: >-
  Use this skill when composing multi-component Nigerian Design System (NDS)
  sections or complete government web pages (Ministry, Service, or Programme
  sites). Covers the canonical federal page shell (skip link, banners, masthead,
  footer, cookie banner), the 3 official patterns (FAQ, Meet the leadership,
  Office location), and all 27 section patterns and 3 page archetypes.
---

# NDS Patterns & Page Templates

Patterns (`https://www.design.gov.ng/patterns/`) show how NDS components combine for recurring agency tasks and whole-page layouts. Always use an existing NDS pattern rather than assembling ad-hoc layouts from scratch.

## 1. Canonical Federal Page Shell

Every Federal Government of Nigeria web page follows this strict top-to-bottom landmark sequence:

1. **Skip link** (first focusable node): `<a class="nds-skip-link" href="#main">Skip to main content</a>`
2. **Site-wide announcement banner** (optional, dismissible, before header, **never** `role="alert"`): `<section class="nds-banner nds-banner--site-wide" aria-label="Site announcement">`
3. **Official government banner** (not dismissible): `<section class="nds-banner nds-banner--official" aria-label="Official website">`
4. **Header masthead**: `<header class="nds-header ..." role="banner">` containing:
   - `nds-lockup` (Full colour National Coat of Arms at `66×56` desktop + ministry/agency/service name)
   - Optional desktop `nds-text-input--search`
   - `nds-primary-nav` (`aria-label="Main"`)
   - Official `ReportGov` red special button (`https://reportgov.ng/`)
   - Naija Green `.nds-header__brand-rule`
5. **Main content**: `<main id="main">` (optional `Breadcrumb` -> `<h1>` page title -> `Stepper` / content / forms / section patterns)
6. **Footer**: `<footer class="nds-footer" aria-label="Site footer">` (`columns`, `split`, `compact`, or `two-tone`) with Privacy, Cookie settings trigger (`data-nds-cookie-settings`), Accessibility statement, Terms of use, and copyright.
7. **Cookie consent banner**: `.nds-cookie` shown until consent (`nds_cookie_settings`) is stored, or reopened via `[data-nds-cookie-settings]`.

## 2. Official NDS Patterns

Read [references/patterns-catalog.md](./references/patterns-catalog.md) for complete attributes, canonical HTML, tokens, Do/Don't examples, and WCAG rules for each pattern:

- **FAQ (`nds-faq`)**: Topic `Tabs` (optional via `showTabs`) + `Accordion` items (`h3 > button` + panel). Use for genuinely recurring citizen questions, NOT pre-application prerequisites or long guidance.
- **Meet the leadership (`nds-meet-the-leadership` + `nds-person-card`)**:
  - `preview` view on Home: 3–4 leaders in 1 row (4 cols desktop), with `"View all leadership"` link, **no search**, **no pagination or carousels**.
  - `all` view on About: 5 cols desktop with live client-side search (`aria-live` result count) and sticky search bar (`scroll-padding-top` required so focused cards are never hidden).
  - **CRITICAL**: Always render `people` in **protocol order**—never sort alphabetically in code!
- **Office location (`nds-contact-map` + `nds-contact-block` + `nds-map-embed`)**:
  - The **written address** (`nds-contact-block`) is the real content—never show a map without the written address.
  - Supports `interactive` (lazy-loaded iframe with descriptive `title`, `tabindex="-1"` so keyboard focus doesn't get trapped), `static` (clickable map image), `loading`, and `unavailable` fallback.
  - Always include a `"Get directions in Google Maps"` link with `<span class="nds-sr-only">(opens in new tab)</span>` and `rel="noopener noreferrer"`.

## 3. Site Archetypes & Section Library

NDS defines **3 core agency site archetypes** (each shipping Home, About, Contact, plus legal/policy pages) and **27 reusable section patterns**:
- **Template 1 — Ministry** (Policy, Mandate, Leadership, Agencies, News & Publications)
- **Template 2 — Service** (Citizen task entry, Search hero, Eligibility, Steps, Fees & Documents, Stay Safe, FAQ)
- **Template 3 — Programme** (Initiative overview, Key figures, Cohorts/Updates, Gallery, Community finder)

Read [references/page-archetypes-and-sections.md](./references/page-archetypes-and-sections.md) for section composition rules.

## 4. Starter HTML Page Examples

- [examples/ministry-home.html](./examples/ministry-home.html) — Full Ministry Home Page shell (`Banner` + `Header` + Hero + Leadership Preview + FAQ + `Footer` + `CookieBanner`).
- [examples/service-form-page.html](./examples/service-form-page.html) — Accessible transactional form step (`Breadcrumb` + `Stepper` + `ErrorSummary` + `TextInput` (`+234` phone) + `DateInput` + `FileUpload`).

Validate any composed HTML page before shipping:

```bash
node skills/nds-components-and-markup/scripts/validate_nds_markup.mjs path/to/page.html
node skills/nds-accessibility-and-testing/scripts/audit_html_a11y.mjs path/to/page.html
node skills/nds-principles-and-governance/scripts/audit_page_budget.mjs path/to/page.html
```
