---
name: nds-react-kit
description: >-
  Use this skill when building React 18/19 or Next.js/Vite federal web
  applications with @nigerian-design-system/react and
  @nigerian-design-system/styles. Covers installation, CSS import order,
  exported components and TypeScript prop contracts, Header/Footer data shapes,
  inline SVG icon components, and core-only pattern fallbacks.
---

# NDS React Kit (`@nigerian-design-system/react`)

`@nigerian-design-system/react` (`v1.1.0`) provides official React 18/19 TypeScript components rendering the exact `nds-*` markup contracts defined in `@nigerian-design-system/templates`. **The kit is free and does not require an access key.**

## 1. Installation & CSS Import Order

```bash
npm install @nigerian-design-system/react @nigerian-design-system/styles
```

**CRITICAL**: Styles are **not** bundled inside `@nigerian-design-system/react`. Import `@nigerian-design-system/styles` **once** at your app entry point (`main.tsx` or `app/layout.tsx`) **before** any application stylesheet:

```tsx
import '@nigerian-design-system/styles';
```

- **React**: `^18.0.0 || ^19.0.0` (`react` & `react-dom` peer dependencies; works with Vite, Next.js, etc.).
- **No restyling**: Never override `nds-*` classes or theme values locally.

## 2. Exported Components & Icons

### UI Components
- **Foundation**: `Button`, `Link`, `Alert`, `Badge`
- **Forms**: `TextInput`, `Textarea`, `Select`, `SelectDropdown`, `ComboBox`, `Checkbox`, `CheckboxGroup`, `Radio`, `RadioGroup`, `Toggle`, `SearchField`, `InputGroup`, `DateInput`, `FileUpload`, `ErrorSummary`
- **Navigation & Chrome**: `Header` (+ `HeaderNavigationDesktop`, `HeaderNavigationMobile`, `HeaderSearchTrigger`, `HeaderDefaultSiteSearch`, `HeaderDefaultReportGov`), `Lockup`, `Footer`, `Breadcrumb`, `Pagination`, `Tabs`, `Stepper`, `LanguageSwitcher`
- **Content & Feedback**: `Card`, `Accordion`, `Banner`, `Toast`, `Modal`, `KeyFigures`, `CookieBanner`, `ContactBlock`, `DataTable`, `VideoEmbed`

### Inline SVG Icon Components (No Sprite Required)
- **UI**: `ArrowLeft`, `ArrowRight`, `Calendar`, `Caret`, `Check`, `Clock`, `Close`, `ErrorIcon`, `Exclamation`, `ExternalLink`, `FileIcon`, `Globe`, `Mail`, `MapPin`, `Minus`, `Phone`, `Plus`, `Search`, `ShieldCheck`, `SortBoth`, `SortDesc`, `ToastInfoIcon`, `ToastSuccessIcon`, `ToastWarningIcon`
- **Social**: `SocialFacebook`, `SocialInstagram`, `SocialLinkedIn`, `SocialX`, `SocialYouTube`

All icon components default to `aria-hidden="true"` and `focusable="false"`.

## 3. Essential Prop Contracts & Nuances

1. **Polymorphic `Button`**:
   - Pass `href` to render an `<a>` link; omit `href` to render a `<button>`.
   - `variant`: `'primary' | 'secondary' | 'tertiary' | 'outline' | 'special'`; `size`: `'sm' | 'md'`.
   - `icon={<ArrowRight />}` renders trailing decorative icon; `iconOnly` requires `aria-label` and no visible text.
   - `disabled` on a link variant maps to `aria-disabled="true"` and `tabIndex={-1}` (never native `disabled` on `<a>`).
2. **`Header` Precedence & Mobile Submenu Note**:
   - Identity: `lockup` slot → `organisation` (`{ type: 'ministry' | 'agency' | 'logo-with-name' | 'seal-name' | 'government-service', name, ... }`). For `ministry`, pass only the name after *"Federal Ministry of"* (e.g. `{ type: 'ministry', name: 'Education' }`).
   - Navigation: `navigationHtml` → `navigation` slot → `navigationItems`.
   - **Mobile Caveat**: `navigationItems` with `subMenu` flatten into a flat link list on mobile. If you need full mobile drill-down section panels, pass `navigationHtml` or a custom `navigation` slot.
   - Search & ReportGov: `search` slot → `showSearch`; `reportGov` slot → `showReportGov` (`DEFAULT_REPORT_GOV_HREF = "https://reportgov.ng/"`).
3. **`Footer` Layouts & Empty Defaults**:
   - `layout`: `'columns' | 'split' | 'compact' | 'two-tone'`; `size`: `'lg'` (`1024px`) | `'xl'` (`1280px`) | `'2xl'` (`1536px`); `width` overrides `size`.
   - Data-driven components (`Footer`, `DataTable`, `Tabs`, `ContactBlock`, `CookieBanner`, `ErrorSummary`) bundle **no demo copy**—always pass explicit data props. (`CookieBanner` requires `privacyHref`.)
4. **`Select` vs `SelectDropdown`**:
   - Use `Select` (with native `<option>` children) for standard forms matching `select.html`.
   - Use `SelectDropdown` when you specifically need the custom `nds-select__menu` listbox UI.
5. **Core-Only Patterns**:
   - `faq`, `map-embed`, `meet-the-leadership`, and `person-card` remain in NDS Core (HTML/CSS/WordPress) rather than `@nigerian-design-system/react`. Compose FAQ pages in React using `Tabs` + `Accordion`, or render the canonical `nds-*` markup from `nds-patterns-and-page-templates` alongside `@nigerian-design-system/styles`.

## 4. Complete API & Examples

- **Full TypeScript API & 32 docs usage examples**: [references/react-api-reference.md](./references/react-api-reference.md)
- **Starter React App Shell**: [examples/app-shell.tsx](./examples/app-shell.tsx)
- **Validated Multi-Field Service Form**: [examples/application-form.tsx](./examples/application-form.tsx)

Test React pages using `@nigerian-design-system/a11y-tests` (`checkRendered`) and Vitest + Testing Library alongside `nds-accessibility-and-testing`.
