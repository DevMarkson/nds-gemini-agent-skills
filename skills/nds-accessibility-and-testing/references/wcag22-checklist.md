# NDS WCAG 2.2 Level AA Compliance Checklist

Compiled from all WCAG 2.2 Understanding references linked across `https://www.design.gov.ng/`.

| WCAG 2.2 Criterion | Level | NDS Implementation & Verification Rule |
| :--- | :--- | :--- |
| **1.1.1 Non-text Content** | A | Coat of Arms: `alt="Coat of arms of Nigeria"` standalone, `alt=""` inside named lockup home link. Decorative SVGs have `aria-hidden="true"`. Icon-only controls have `aria-label`. |
| **1.3.1 Info & Relationships** | A | Real headings (`<h1>`–`<h4>`) without skipped levels; `<label for>` matches `id`; groups wrapped in `<fieldset><legend>`; `aria-describedby` links hints & errors; tables use `<caption>`, `<thead>`, `<th scope="col">`, `<th scope="row">`. |
| **1.3.2 Meaningful Sequence** | A | DOM order matches visual reading order on mobile, tablet, and desktop. |
| **1.3.5 Identify Input Purpose** | AA | Use HTML `autocomplete` tokens (`given-name`, `family-name`, `email`, `tel`, `bday-day`, `bday-month`, `bday-year`, etc.). |
| **1.4.1 Use of Colour** | A | Never use colour alone. Errors add icon + hidden `"Error:"` text; status alerts/toasts/badges pair colour with distinct icons + words; links remain underlined in prose. |
| **1.4.3 Contrast (Minimum)** | AA | Body/label text `>= 4.5:1` (`text/primary` 17.6:1, `text/secondary` 6.6:1, `text/link` 5.8:1, `status/error` 4.9:1, `status/warning/surface` 4.8:1). |
| **1.4.4 Resize Text** | AA | Typography tokens set in `rem`; pages remain usable up to `200%–400%` zoom without clipping or overlap. |
| **1.4.10 Reflow** | AA | Pages reflow to a single column at `320px` CSS width with no horizontal scrolling (tables wrap inside `tabindex="0" role="region"` scroll containers). |
| **1.4.11 Non-text Contrast** | AA | Control outlines (`border/strong` 4.2:1, `border/dark` 14.3:1), focus rings (`border/focus` 4.5:1), meaningful icons, and Coat of Arms reach `>= 3:1` against background. |
| **1.4.12 Text Spacing** | AA | Containers grow dynamically when users override line-height, letter-spacing, word-spacing, or paragraph spacing; no fixed-height text clipping. |
| **2.1.1 Keyboard** | A | Every interactive component (Accordion, Tabs, Modal, Header menus, Combo box, Date picker, Data table sort, Toggle, File upload) works via `Tab`, `Enter`/`Space`, `Arrow` keys, `Home`/`End`, `Escape`. |
| **2.1.2 No Keyboard Trap** | A | `Tab` passes cleanly past embedded maps (`tabindex="-1"` on decorative/static frames or standard exit from iframes) and `Escape` / Close exits modals returning focus to trigger. |
| **2.4.2 Page Titled** | A | Unique descriptive `<title>` per page (e.g., `<Page> | <Agency Name>`). |
| **2.4.3 Focus Order** | A | Skip link first (`#main-content` / `#main`); opening a modal moves focus into dialog and restores focus on close; ErrorSummary receives focus (`tabindex="-1"`) on submit failure. |
| **2.4.4 Link Purpose (In Context)** | A | Descriptive link labels (never `"Click here"` or `"See more"`); card links use card heading as accessible name; `target="_blank"` warns `(opens in new tab)`. |
| **2.4.7 Focus Visible** | AA | `:focus-visible` renders crisp dual-ring (`border/focus`) plus `outline: 2px solid transparent` for forced-colors mode. |
| **2.4.8 Location** | AAA (Best Practice) | `Breadcrumb` (`aria-label="Breadcrumb"`, `aria-current="page"`) shows hierarchical position. |
| **2.4.11 Focus Not Obscured (Min)** | AA | When headers are sticky (`position: sticky`), set `scroll-padding-top` >= header height so focused cards/fields are never hidden behind the masthead. |
| **2.5.3 Label in Name** | A | Visible text label is included in the control's accessible name. |
| **2.5.7 Dragging Movements** | AA | File upload offers standard keyboard/click file chooser button—not drag-and-drop only. |
| **2.5.8 Target Size (Minimum)** | AA | Interactive targets `>= 24×24px` (`>= 44×44px` on mobile menu/search/close) with `>= 8px` (`--nds-spacing-100`) spacing between targets. |
| **3.1.2 Language of Parts** | AA | Language switcher links set `lang` and `hreflang` (`en`, `ha`, `ig`, `yo`). |
| **3.2.2 On Input** | A | Radio/checkbox/select selection does not unexpectedly submit or navigate without a trigger button. |
| **3.2.3 Consistent Navigation** | AA | Primary header navigation links, order, Search, and ReportGov stay consistent across all pages of a site. |
| **3.3.1 Error Identification** | A | Invalid fields highlighted clearly in text with icon, `aria-invalid="true"`, `"Error:"` prefix, and linked in `ErrorSummary`. |
| **3.3.2 Labels or Instructions** | A | Visible labels + format hints (`"For example, 27 3 2007"`, `"Like 0803 123 4567"`) + `"Fields marked * are required"` note. |
| **3.3.3 Error Suggestion** | AA | Error messages tell users specifically how to fix the input. |
| **4.1.2 Name, Role, Value** | A | Proper ARIA (`role="tab"`, `role="tabpanel"`, `role="dialog"`, `aria-modal="true"`, `aria-expanded`, `aria-selected`, `aria-sort`, `aria-checked`, `aria-controls`, `aria-activedescendant`). |
| **4.1.3 Status Messages** | AA | Live announcements via `aria-live="polite"` (`nds-sr-only` for search counts, table sort status, file selection, char countdown) and `role="status"` / `role="alert"` on Toasts/ErrorSummary. |
| **2.3.3 Animation from Interactions** | AAA / Core Enabler | `@media (prefers-reduced-motion: reduce)` suppresses transitions/animations (`0.01ms`), stops spinner rotation, and disables key-figure count-up animation. |
