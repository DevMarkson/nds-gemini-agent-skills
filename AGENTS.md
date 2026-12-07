# Nigerian Design System (`design.gov.ng`) Skills Repository

This repository provides a complete, self-contained suite of **8 Gemini / Antigravity agent skills**, deep technical references, starter examples, and zero-dependency Node.js validation scripts for the **Nigerian Design System (NDS)** (`https://www.design.gov.ng/`).

## Repository Layout

- `plugin.json` — Antigravity plugin manifest (`nigerian-design-system`).
- `rules/AGENTS.md` — Active plugin rules enforcing non-negotiable NDS standards.
- `.agents/skills.json` — Workspace auto-discovery mapping to `skills/`.
- `skills/` — 8 modular skills following progressive disclosure:
  1. `nds-principles-and-governance` — 7 Design Principles, 3G / <700 KB budget, `.gov.ng` security, NDPA 2023 privacy, legal & governance.
  2. `nds-foundations-and-tokens` — 3-layer colour architecture, 29 responsive typography styles (Inter + Hausa/Yorùbá/Igbo/₦), spacing/grid/breakpoints, 37 Phosphor/brand SVG sprite icons, and Coat of Arms rules.
  3. `nds-components-and-markup` — Complete specifications, canonical HTML (`@nigerian-design-system/templates`), SCSS tokens, and interactive JS behaviors for all 38 component specs + `form-field`.
  4. `nds-patterns-and-page-templates` — Multi-component patterns (`faq`, `meet-the-leadership`, `office-location`) and official Ministry / Service / Programme page archetypes & 27 section compositions.
  5. `nds-react-kit` — `@nigerian-design-system/react` TypeScript APIs, prop precedences, inline SVG icons, and Vite/Next.js integration.
  6. `nds-wordpress-and-php-kit` — `nds` block theme, `nds-blocks` plugin (`wp:nds/*` & `wp:nds-wp/*`), setup wizard, 36 block patterns, `theme.json`, and PHP `NDS\Components\*` renderers.
  7. `nds-accessibility-and-testing` — WCAG 2.2 AA verification, keyboard/ARIA contracts, `@nigerian-design-system/a11y-tests`, and contrast ratio auditing.
  8. `nds-content-and-copywriting` — Plain-language standards, Write/Don't-write microcopy tables across all components, form error rules, and Nigerian localization.

## Quick Verification Commands (Zero External Dependencies)

Run any script directly with Node.js >= 20:

```bash
npm run nds:contrast
npm run nds:tokens -- --query action.primary
npm run nds:spec -- button
npm run nds:validate-html -- path/to/file.html
npm run nds:audit-budget -- path/to/dist-or-page.html
npm run nds:audit-a11y -- path/to/page.html
```
