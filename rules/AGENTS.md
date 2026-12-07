# Nigerian Design System (NDS) Agent Rules

When designing, writing, auditing, or building Federal Government of Nigeria websites or digital services under `https://www.design.gov.ng/`:

## Non-Negotiable Standards

1. **Always use semantic NDS tokens (`--nds-*`), never raw values**:
   - Use semantic colour roles (`var(--nds-color-text-primary)`, `var(--nds-color-surface-canvas)`, `var(--nds-color-action-primary-default)`, etc.) — never hard-coded hex colours or primitive scales in component CSS/JSX.
   - Use spacing (`--nds-spacing-*`), layout (`--nds-layout-*`), grid (`--nds-grid-*`), radius (`--nds-radius-*`), border (`--nds-border-width-*`), and responsive typography tokens (`--nds-typography-*`).
2. **Official Government Chrome & Security**:
   - Every federal service starts at the top with a skip link (`<a class="nds-skip-link" href="#main">`), optional site-wide announcement banner, official site banner (`nds-banner--official` linking to "How you know"), and the `nds-header` masthead (`nds-lockup` + primary navigation + `ReportGov` button linking to `https://reportgov.ng/`).
   - Host Inter font and assets on `.gov.ng` / official infrastructure — never depend on third-party Google Fonts CDNs.
   - Use `.gov.ng`, HTTPS, and data minimisation (NDPA 2023).
3. **Low Connectivity & Performance Budget**:
   - Design mobile-first (375×812, 0–767px) for low-cost Android phones on 3G.
   - Keep total page weight **under 700 KB** and load essential content within **3 seconds on 3G**.
4. **WCAG 2.2 Level AA Floor**:
   - Body text contrast ≥ 4.5:1; control outlines (`border/strong` / `border/dark`) and focus rings (`border/focus`) ≥ 3:1.
   - Tap targets ≥ 24×24px (≥ 44×44px for mobile header actions like Menu, Search, Close) with ≥ 8px (`spacing/100`) spacing.
   - Support 200%–400% zoom, 320px single-column reflow, `prefers-reduced-motion`, and forced-colors mode.
   - Never use `role="alert"` on top Banners; do use `role="alert"` on ErrorSummary and assertive/status regions appropriately.
5. **Coat of Arms & Nigerian Context**:
   - Never alter, recolour, stretch, animate, shadow, or place the National Coat of Arms directly on photos/gradients (Protected by Flags and Coat of Arms Act). Masthead must always stay light with Full Colour arms (`40px` mobile, `56px` desktop).
   - Support genuine Unicode for Hausa (`ɓ ɗ ƙ ƴ`), Yorùbá (`ẹ ọ ṣ` + tone marks), Igbo (`ị ụ ṅ`), and Naira (`₦5,000` with no space and tabular figures). Allow ~33% expansion room for translations.
6. **Canonical Markup & Copywriting**:
   - Produce exact `nds-*` markup contracts matching `@nigerian-design-system/templates`. Never restyle NDS components locally.
   - Follow plain language: sentence case everywhere except `Utility/overline`, no colons on form labels, `*` for required OR `(optional)` (never both), errors explain how to fix and match `ErrorSummary` word-for-word.

## Skill Routing

Activate the matching skill in `skills/` before acting:
- `nds-principles-and-governance` — Principles, <700 KB budget, security/privacy/NDPA, governance & deviations
- `nds-foundations-and-tokens` — Colours, typography, spacing/grid, Phosphor icons, Coat of Arms, `--nds-*` tokens
- `nds-components-and-markup` — All 38 component specs, HTML/CSS/SCSS contracts, and interactive JS behaviors
- `nds-patterns-and-page-templates` — FAQ, Meet the leadership, Office location, and Ministry/Service/Programme page layouts
- `nds-react-kit` — `@nigerian-design-system/react` components, TypeScript props, and Vite/Next.js apps
- `nds-wordpress-and-php-kit` — `nds` WordPress theme, `nds-blocks` plugin (`wp:nds/*`), patterns, and `NDS\Components\*` PHP
- `nds-accessibility-and-testing` — WCAG 2.2 AA audits, keyboard/ARIA contracts, `@nigerian-design-system/a11y-tests`
- `nds-content-and-copywriting` — Public-sector plain language, Write/Don't write examples, Nigerian languages & formatting
