---
name: nds-accessibility-and-testing
description: >-
  Use this skill when implementing, reviewing, or testing Nigerian Design System
  (NDS) websites or components for WCAG 2.2 Level AA compliance, keyboard
  interactions, ARIA roles and live regions, contrast verification, or running
  @nigerian-design-system/a11y-tests and HTML accessibility audits.
---

# NDS Accessibility & Testing (WCAG 2.2 Level AA)

**WCAG 2.2 Level AA is the floor** for every Nigerian federal digital service (`https://www.design.gov.ng/accessibility/`). Accessibility must be verified at both the component markup contract level and the assembled page level.

## 1. Non-Negotiable Accessibility Baseline

Users must be able to:
- Zoom up to **400%** (and reflow cleanly at **320px** width) with no horizontal scroll or clipped text (WCAG 1.4.4, 1.4.10).
- Navigate the entire service using **keyboard only** with visible `:focus-visible` outlines (`--nds-color-border-focus`, `4.5:1` Light / `6.0:1` Dark) and sticky-header clearance (`scroll-padding-top`, WCAG 2.4.11).
- Operate smoothly with **screen readers** (semantic headings in order, proper `<label>`, `aria-describedby`, `aria-invalid`, polite vs assertive live regions).
- Override browser **colours, fonts, and text spacing** (WCAG 1.4.12) and activate Windows **forced-colors** mode (NDS `:focus-visible` uses a transparent `2px` outline alongside `box-shadow` so focus remains visible when shadows are stripped).
- Respect `prefers-reduced-motion: reduce` (all animations/transitions collapse to `0.01ms`; key figures show final numbers immediately without counting up; spinners halt rotation and announce `"Loading..."`).

## 2. High-Impact NDS ARIA & Semantic Rules

1. **Buttons vs Links**:
   - Use `<button>` for actions and `<a href="...">` for navigation.
   - **Never** put native `disabled` on `<a>` — disabled links must omit `href` or prevent navigation and use `aria-disabled="true"` + `tabindex="-1"`.
   - Icon-only buttons **must** have `aria-label` (or `.nds-sr-only` text). Buttons with visible text **must NOT** duplicate `aria-label`.
2. **Icons**: Decorative icons inside buttons, links, alerts, or forms carry `aria-hidden="true" focusable="false"`.
3. **Banners vs Alerts vs Toasts**:
   - **Banner** (`nds-banner--site-wide` / `nds-banner--official`): `<section aria-label="...">` — **NEVER use `role="alert"`**.
   - **Alert**: Uses `role="alert"` (`error`/`warning`) or `role="status"` / region as appropriate for page feedback.
   - **ErrorSummary**: Uses `role="alert"` and `tabindex="-1"` so focus moves to it on submit failure; links jump directly to each invalid `#field-id`.
   - **Toast**: Uses `role="status"` (`info`/`success`/`warning`) or `role="alert"` (`error`).
4. **Form Fields & Errors**:
   - Every input/select/textarea has a visible `<label for="...">` (or `<fieldset><legend>` for Radio/Checkbox/InputGroup/DateInput). Never use placeholders instead of labels.
   - Link hints and errors via `aria-describedby`. On validation failure, set `aria-invalid="true"`, replace the hint below the field with `.nds-*-error` containing `<span class="nds-sr-only">Error:</span>`, and match the `ErrorSummary` wording verbatim.
   - Required `*` carries `aria-hidden="true"`; set the native `required` attribute on the control.
5. **Target Sizes & Touch Spacing**:
   - Minimum `24×24px` everywhere; minimum **`44×44px`** on mobile primary header actions (Menu, Search, Close).
   - Minimum `8px` (`--nds-spacing-100`) spacing between interactive targets (WCAG 2.5.8).
6. **External New-Tab Links**: Include `<span class="nds-sr-only">(opens in new tab)</span>` and `rel="noopener noreferrer"`.

## 3. Known Issues Documented on `design.gov.ng`

When building or auditing downstream services, watch for issues already tracked on `https://www.design.gov.ng/accessibility/`:
- Verify rendered `:focus-visible` contrast against every surface (the docs site noted a `2.95:1` focus-ring variant under remediation to meet `>= 3:1`).
- Ensure scrollable code blocks / data tables have keyboard-focusable scroll containers (`tabindex="0" role="region" aria-labelledby="..."`).
- Always manually test interactive components (Combo box, Modal, Date picker, Mobile drill-down nav) with NVDA / VoiceOver / TalkBack.

## 4. Automated Testing with `@nigerian-design-system/a11y-tests`

Read [references/a11y-tests-usage.md](./references/a11y-tests-usage.md) for the exact Vitest / Node APIs (`checkRendered`, `checkTemplate`, `runContrastCheck`, `nds-contrast`), and read [references/wcag22-checklist.md](./references/wcag22-checklist.md) and [references/keyboard-and-aria-matrix.md](./references/keyboard-and-aria-matrix.md) for per-component keyboard and WCAG criteria.

## 5. Run Zero-Dependency Static HTML Accessibility Audit

Validate any generated HTML file against NDS semantic, ARIA, form-labeling, heading-order, and button/link rules:

```bash
node skills/nds-accessibility-and-testing/scripts/audit_html_a11y.mjs path/to/page.html
```

Also run the contrast suite from `nds-foundations-and-tokens`:

```bash
node skills/nds-foundations-and-tokens/scripts/check_contrast.mjs
```
