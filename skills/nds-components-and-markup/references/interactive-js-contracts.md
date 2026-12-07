# NDS Interactive JavaScript Contracts & DOM Behaviors

Compiled from `nds` theme & `nds-blocks` `view.js` implementations, `design.gov.ng` documentation scripts, and ARIA Authoring Practices Guide (APG) references on `design.gov.ng`.

All NDS interactive enhancements follow **progressive enhancement**: the server/template renders semantic HTML so content works without JS, and vanilla JS toggles ARIA attributes, `hidden`, and `nds-*` state modifiers.

---

## 1. Accordion (`nds-accordion`)
- **Markup**: `.nds-accordion` wraps `<h3 class="nds-accordion__heading"><button type="button" class="nds-accordion__trigger" aria-expanded="false" aria-controls="panel-id">...<use href="#nds-icon-plus-small"></use></button></h3>` and `<div id="panel-id" class="nds-accordion__panel" hidden>`.
- **Click behavior**:
  - Toggle `aria-expanded` (`"true"` / `"false"`).
  - Toggle `hidden` attribute on `.nds-accordion__panel` (scoped via `button.closest('.nds-accordion')` so duplicate IDs on a page never cross-toggle).
  - Toggle `.nds-accordion--open` on `.nds-accordion`.
  - Swap `<use href>` between `#nds-icon-plus-small` (closed) and `#nds-icon-minus-small` (open).
  - Multiple sections can remain open independently unless a consumer explicitly restricts it.

## 2. Tabs (`nds-tabs`)
- **Progressive Enhancement**: Server prints all panels stacked with visible `.nds-tabs__heading` headings. JS adds `.nds-tabs--enhanced`, adds `.nds-sr-only` to `.nds-tabs__heading`, and hides inactive `[role="tabpanel"]` elements via `hidden`.
- **Keyboard (Roving Tabindex)**:
  - Active `[role="tab"]` has `aria-selected="true"` and `tabindex="0"`; inactive tabs have `aria-selected="false"` and `tabindex="-1"`.
  - `ArrowRight` / `ArrowLeft` move between tabs (wrapping around); `Home` jumps to first tab; `End` jumps to last tab.
  - Default **automatic activation**: tab opens as focus reaches it. With `data-nds-tabs-activation="manual"`, `Enter` or `Space` activates the focused tab.
- **Overflow (`nds-tabs--more`)**: Supports a `"More"` menu trigger for narrow containers.

## 3. Combo Box (`nds-combo-box`)
- **Markup**: `<input role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="listbox-id">`, `.nds-select__menu[hidden]` containing `[role="listbox"]` and `[role="option"]` items, `.nds-combo-box__empty[hidden]`, and an `[aria-live="polite"]` status region.
- **Filtering & Selection**:
  - Typing filters `[role="option"]` by case-insensitive substring match, toggling `hidden` on unmatched items and showing `.nds-combo-box__empty` when zero match.
  - Updates `[aria-live]` with result count (e.g., `"3 options available"` or `"No results found"`).
  - Only values present in the option list are accepted on selection/blur.
- **Keyboard**:
  - `ArrowDown` / `ArrowUp`: Opens menu if closed and moves `.nds-select__menu-option--focused` + `aria-activedescendant` across visible options.
  - `Enter`: Chooses focused option, sets input value & `.nds-select__menu-option--chosen`, closes menu.
  - `Escape`: Closes menu and removes `aria-activedescendant`.

## 4. Data Table (`nds-data-table--sortable`)
- **Markup**: Wrapper `<div class="nds-data-table__scroll" role="region" aria-labelledby="caption-id" tabindex="0">`, `<th scope="col">` with `<button type="button" class="nds-data-table__sort">`, and `<p class="nds-sr-only" aria-live="polite" aria-atomic="true">` sort status element.
- **Sorting Behavior**:
  - Clicking a header sort button toggles ascending/descending if already active, or sorts ascending/descending when switching columns.
  - Numeric columns marked `.nds-data-table__col--numeric` strip non-numeric formatting (`1,284`, `₦5,000`) and sort numerically; text columns use `localeCompare(..., { numeric: true, sensitivity: 'base' })`.
  - Updates `aria-sort="ascending" | "descending"` on the active `<th>` (removes `aria-sort` from other `<th>` elements).
  - Swaps icon class (`.nds-data-table__sort-icon--sorted` vs `--unsorted`) and `<use href>` between `#nds-icon-sort-both`, `#nds-icon-sort-asc`, `#nds-icon-sort-desc`.
  - Announces `"Sorted by <Column>, ascending/descending"` in the `aria-live="polite"` status paragraph.

## 5. Key Figures (`nds-key-figures[data-count-up="true"]`)
- **Markup**: Server prints final numbers immediately. Each item carries `<span class="nds-sr-only">30,000 fellows trained...</span>` and `aria-hidden="true"` on the visible `.nds-key-figures__value` & `--label` so counting animation never spams screen readers.
- **Count-Up Behavior**:
  - Runs **only** when `data-count-up="true"`, `IntersectionObserver` is available, and `prefers-reduced-motion: reduce` is **not** set.
  - Parses single numeric figures with optional short prefix/suffix (`₦2.5bn`, `98%`, `30,000+`). Non-single-number labels like `"36 + FCT"` remain static.
  - Animates once (`1200ms` cubic ease-out `1 - (1 - t)^3`) when first scrolled into view.

## 6. Modal & AlertDialog (`nds-modal-host`)
- **Markup**: `.nds-modal-host` containing `.nds-modal-scrim[aria-hidden="true"]` and `<dialog class="nds-modal nds-modal--dialog | nds-modal--alert" open aria-modal="true" aria-labelledby="...">` (or `role="alertdialog"` for `alert` variant).
- **Focus & Dismissal**:
  - Opening traps `Tab` / `Shift+Tab` inside the modal and focuses the first focusable element (or dialog).
  - `Escape` and `.nds-modal__close` dismiss standard dialogs (`alert` dialogs require explicit action button choice unless dismissible).
  - Closing restores focus to the trigger element that opened the modal.

## 7. Banner (`nds-banner--site-wide`) & Toast (`nds-toast`)
- **Site-wide Banner**: Clicking `.nds-banner__dismiss` removes or hides the banner (`hidden`), optionally persisting dismissal in `sessionStorage`, and moves focus cleanly to the next landmark (`header` / `#main`). Remember: **never use `role="alert"` on Banner**.
- **Official Banner**: **Never dismissible**; toggles `"How you know"` link or disclosure if implemented.
- **Toast**: Uses `role="status"` (`info`/`success`/`warning`) or `role="alert"` (`error`). Auto-dismiss (if timed) must pause on hover/focus and always provide `.nds-toast__close` button (`aria-label="Close"`).

## 8. Cookie Banner (`nds-cookie`)
- **Consent Cookie**: Writes `nds_cookie_settings=analytics=accepted` or `analytics=rejected` (`Path=/; Max-Age=31536000; SameSite=Lax`, plus `Secure` over HTTPS).
- **Analytics Gating**: GTM/GA scripts load **only** if `nds_cookie_settings` equals `analytics=accepted`.
- **Reopening & Withdrawal**: Clicking any `[data-nds-cookie-settings]` button (in footer or `/cookies/`) un-hides `.nds-cookie` and moves focus to its first action button. Selecting **Reject** clears `_ga` and `_ga_*` cookies (`Max-Age=0` across domain suffixes) and reloads if analytics had already initialized.

## 9. Header Masthead & Primary Navigation (`nds-header` + `nds-primary-nav`)
- **Desktop Sub-menus**: `.nds-primary-nav__trigger` toggles `aria-expanded` and `hidden` on `.nds-primary-nav__submenu` (`--list` or `--rich`). Only one submenu open at a time; `Escape` or outside click closes it and returns focus to trigger.
- **Mobile Menu (`nds-header--mobile`)**: `.nds-primary-nav__menu-trigger` (`>= 44×44px`) opens either `.nds-header--menu-drill-down` (full-screen panel stack per section with Back button) or `--dropdown` (inline expansion). Search trigger `.nds-header__search-trigger` (`>= 44×44px`) toggles mobile search field.
- **Sticky Header Rule**: When `.nds-header` is sticky, set `scroll-padding-top` on `html` >= header height so anchor links and focused elements are never obscured (WCAG 2.4.11).

## 10. Language Switcher (`nds-language-switcher`)
- Trigger button toggles `aria-expanded="true" | "false"` and `hidden` on `#language-switcher-menu`.
- Links include `lang` and `hreflang` (`en`, `ha`, `ig`, `yo`), marking the active locale with `.nds-select__menu-option--chosen`, `aria-current="true"`, and `#nds-icon-check`. `Escape` or outside click closes menu.

## 11. Textarea Character Countdown & File Upload & Error Summary
- **Textarea**: When `maxlength` is set, dynamically update the `.nds-textarea__hint` (and `aria-live="polite"`) with remaining characters (e.g., `"You have 120 characters remaining"`).
- **File Upload**: Clicking `.nds-file-upload__remove` clears the selected file input, resets to `.nds-file-upload--empty`, and announces removal in `.nds-sr-only[aria-live="polite"]`.
- **Error Summary**: On invalid submit, render `.nds-error-summary` at the top of `<main>` (above `<h1>` or form) with `role="alert" tabindex="-1"`, call `.focus()`, and wire each `<a href="#field-id">` link to focus its corresponding input.
