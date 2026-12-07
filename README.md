# Nigerian Design System (`design.gov.ng`) — Gemini & Antigravity Agent Skills

A comprehensive, zero-dependency skill suite, reference library, and automated validation toolkit teaching Gemini and Antigravity agents how to design, build, write, and audit Federal Government of Nigeria websites and digital services conforming to the **Nigerian Design System (NDS)** (`https://www.design.gov.ng/`).

Built directly from the official `https://www.design.gov.ng/` documentation (64+ pages), `@nigerian-design-system/*` npm packages (`v1.2.0` / React `v1.1.0`), and the official `nds-theme.zip` / `nds-blocks` WordPress Kit (`v0.1.0`).

---

## Included Skills (8 Modular Domain Skills)

| Skill | Focus | Key References & Tools |
| :--- | :--- | :--- |
| [`nds-principles-and-governance`](./skills/nds-principles-and-governance/SKILL.md) | 7 Principles, `<700 KB` / `3s on 3G` low-connectivity budget, `.gov.ng` HTTPS security, NDPA 2023 privacy/cookies, Terms & deviations | `principles-checklist.md`, `governance-and-legal.md`, `scripts/audit_page_budget.mjs` |
| [`nds-foundations-and-tokens`](./skills/nds-foundations-and-tokens/SKILL.md) | 3-layer colour roles, contrast ratios, 29 Inter typography styles, Nigerian Unicode (Hausa/Yorùbá/Igbo/₦), grid/spacing, 37 sprite icons, Coat of Arms rules | `tokens-complete.md` (226 tokens), `color-and-contrast.md`, `typography-and-nigerian-locales.md`, `icons-and-coat-of-arms.md`, `scripts/lookup_token.mjs`, `scripts/check_contrast.mjs` |
| [`nds-components-and-markup`](./skills/nds-components-and-markup/SKILL.md) | All 38 component specs, canonical HTML contracts, CSS/SCSS rules, and progressive-enhancement JS/ARIA state machines | `navigation-and-chrome.md`, `forms-and-inputs.md`, `actions-and-feedback.md`, `content-and-data.md`, `interactive-js-contracts.md`, `resources/specs/*.json`, `resources/templates/*.html`, `scripts/component_spec_lookup.mjs`, `scripts/validate_nds_markup.mjs` |
| [`nds-patterns-and-page-templates`](./skills/nds-patterns-and-page-templates/SKILL.md) | Canonical page shell, `faq`, `meet-the-leadership`, `office-location`, Ministry/Service/Programme archetypes & 27 sections | `patterns-catalog.md`, `page-archetypes-and-sections.md`, `examples/ministry-home.html`, `examples/service-form-page.html` |
| [`nds-react-kit`](./skills/nds-react-kit/SKILL.md) | `@nigerian-design-system/react` (`v1.1.0`), TypeScript props, Header/Footer precedence, inline SVG icons, Vite/Next.js setup | `react-api-reference.md`, `examples/app-shell.tsx`, `examples/application-form.tsx` |
| [`nds-wordpress-and-php-kit`](./skills/nds-wordpress-and-php-kit/SKILL.md) | `nds` block theme + `nds-blocks` plugin (`wp:nds/*` & `wp:nds-wp/*`), NITDA access key setup wizard, 36 block patterns, `theme.json`, PHP `NDS\Components\*` | `wordpress-blocks-and-attributes.md`, `wordpress-patterns-and-templates.md`, `php-components-and-tokens.md`, `setup-and-governance-guide.md` |
| [`nds-accessibility-and-testing`](./skills/nds-accessibility-and-testing/SKILL.md) | WCAG 2.2 Level AA baseline, keyboard & ARIA matrices, forced-colors, reduced motion, `@nigerian-design-system/a11y-tests` | `wcag22-checklist.md`, `keyboard-and-aria-matrix.md`, `a11y-tests-usage.md`, `scripts/audit_html_a11y.mjs` |
| [`nds-content-and-copywriting`](./skills/nds-content-and-copywriting/SKILL.md) | Public-sector plain language, label/hint/error microcopy, per-component Write/Don't-write tables, Hausa/Yorùbá/Igbo & Naira formatting | `copywriting-write-vs-dont-write.md`, `nigerian-locales-and-formatting.md` |

---

## Installation & Discovery

### 1. Antigravity Workspace Discovery (Automatic)
Open this repository directly in Antigravity (`agy` or Antigravity IDE). `.agents/skills.json` automatically registers all 8 skills in `skills/`, and `AGENTS.md` / `rules/AGENTS.md` provide core invariants.

### 2. Antigravity Plugin / Global Config
Register this folder in `~/.gemini/config/plugins.json` (or copy/symlink into `~/.gemini/config/plugins/nigerian-design-system/`), where `plugin.json`, `rules/AGENTS.md`, and `skills/` follow the native Antigravity plugin layout.

### 3. Open Agent Skills CLI (`skills.sh`)
```bash
npx skills add <owner/repo>
```

---

## Zero-Dependency Verification Commands

Requires only **Node.js >= 20** (no `npm install` needed):

```bash
# Check all 24 official NDS colour contrast pairs (or test custom hex pairs)
npm run nds:contrast
node skills/nds-foundations-and-tokens/scripts/check_contrast.mjs --fg "#171717" --bg "#E6F5EE"

# Search official design tokens across Mobile / Tablet / Desktop breakpoints
npm run nds:tokens -- --query action.primary
npm run nds:tokens -- --category typography

# Inspect any component's JSON spec and canonical HTML variants
npm run nds:spec -- --list
npm run nds:spec -- header --example desktop-with-search

# Validate HTML markup contracts, WCAG 2.2 AA rules, and 700 KB low-connectivity budget
npm run nds:validate-html -- skills/nds-patterns-and-page-templates/examples/ministry-home.html
npm run nds:audit-a11y -- skills/nds-patterns-and-page-templates/examples/service-form-page.html
npm run nds:audit-budget -- skills/nds-patterns-and-page-templates/examples/ministry-home.html
```

---

## Sources & Versions Covered

- Documentation portal: `https://www.design.gov.ng/`
- `@nigerian-design-system/tokens`: `1.2.0`
- `@nigerian-design-system/styles`: `1.2.0`
- `@nigerian-design-system/templates`: `1.2.0`
- `@nigerian-design-system/component-spec`: `1.2.0`
- `@nigerian-design-system/icons`: `1.2.0`
- `@nigerian-design-system/a11y-tests`: `1.2.0`
- `@nigerian-design-system/react`: `1.1.0`
- WordPress Kit (`nds-theme.zip` / `nds-blocks.zip`): `0.1.0`
