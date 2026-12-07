# NDS Governance, Legal, Privacy, Cookies & Package Ecosystem

Compiled from `https://www.design.gov.ng/` (`/privacy/`, `/cookies/`, `/terms/`, `/contributing/`, `/changelog/`) and official package metadata.

## 1. Privacy Notice & NDPA 2023 Compliance

Reference: `https://www.design.gov.ng/privacy/` (effective 7 December 2026).

- **Data Controller**: Nigerian Design System (NDS) / authorised staff at the **National Information Technology Development Agency (NITDA)** review toolkit access requests and manage keys.
- **Statutory Framework**: **Nigeria Data Protection Act, 2023 (NDPA)** — citizens have rights of access, correction, erasure, restriction, data portability, objection, and withdrawal of consent, plus the right to complain to the **Nigeria Data Protection Commission (NDPC)**.
- **Lawful Bases Used by NDS**:
  - *Legitimate interests*: Server logs, IP rate-limiting, browser/device diagnostics, security/abuse prevention, and verifying agency affiliation.
  - *Performance of a contract*: Evaluating WordPress Kit access requests and managing per-domain kit keys under Terms of Use.
  - *Legal obligation*: Responding to NDPA 2023 data-subject rights requests.
- **WordPress Kit Access Data**: Full name, role, official `.gov.ng` email, ministry/agency, proposed domain(s), reason for request, and Terms acceptance. (Separate keys are required per domain, including staging/test environments.)

## 2. Cookie & Browser Storage Governance

Reference: `https://www.design.gov.ng/cookies/` (effective 7 December 2026).

| Key / Tool | Provider | Purpose | Category | Retention |
| :--- | :--- | :--- | :--- | :--- |
| `nds_cookie_settings` | First-party (`analytics=accepted` / `analytics=rejected`) | Remembers consent choice (`Path=/; SameSite=Lax; Secure` over HTTPS) | Necessary | 1 year (`31536000` s) |
| `nds-wp-kit-request-sent` | First-party browser storage | Holds confirmation email & message across redirect after form submit | Necessary | Until tab closes |
| Cloudflare Turnstile | Cloudflare | Anti-abuse verification on access request & support forms | Necessary | Session on form pages |
| Google Tag Manager (`GTM-*`) | Google | Loads analytics only **after** user clicks **Accept** | Optional (analytics) | Active session post-Accept |
| `_ga`, `_ga_*` | Google Analytics | Aggregate page visit counting | Optional (analytics) | Up to 2 years |

### Required Cookie Implementation Rules
1. Documentation and core services **must remain fully usable** when optional cookies are rejected.
2. Footer legal links **must include** a `<button type="button" class="nds-footer__link" data-nds-cookie-settings>Cookie settings</button>` trigger allowing users to reopen the banner and withdraw consent at any time.
3. Withdrawing consent after prior acceptance must expire `_ga` / `_ga_*` cookies (`Max-Age=0` across domain segments) and stop analytics tracking immediately.

## 3. Terms of Use & Intellectual Property

Reference: `https://www.design.gov.ng/terms/` and `https://www.design.gov.ng/foundations/coat-of-arms/`.

- **Draft Notice**: `design.gov.ng/terms/` is marked *"Draft: pending legal review"* by NITDA's legal team.
- **Coat of Arms**: Protected under the **Flags and Coat of Arms Act**; restricted strictly to official Federal Government of Nigeria services and never altered, animated, or styled with effects.
- **WordPress Kit**: Restricted to approved government ministry/agency teams; access keys are per-domain and revocable by NITDA.
- **Published Package Licences**:
  - `@nigerian-design-system/*` npm packages (`tokens`, `styles`, `templates`, `component-spec`, `icons`, `a11y-tests`, `react`): published under **MIT** license.
  - WordPress Kit (`nds` theme & `nds-blocks` plugin): published under **GPLv2 or later**.

## 4. Official Packages & Release Versions

### npm Packages (`@nigerian-design-system`)
- `@nigerian-design-system/tokens` (`1.2.0`) — CSS variables, SCSS, JS/TS, JSON, PHP token maps
- `@nigerian-design-system/styles` (`1.2.0`) — Framework-agnostic CSS (`nds.css`, `nds.min.css`, SCSS source)
- `@nigerian-design-system/templates` (`1.2.0`) — Canonical `*.html` markup contracts (38 files)
- `@nigerian-design-system/component-spec` (`1.2.0`) — JSON Schema & 38 `*.spec.json` files
- `@nigerian-design-system/icons` (`1.2.0`) — SVG sprite (`dist/sprite.svg`, 37 `nds-icon-*` symbols)
- `@nigerian-design-system/a11y-tests` (`1.2.0`) — `axe-core` + `jsdom` runners & `nds-contrast` CLI
- `@nigerian-design-system/react` (`1.1.0`) — React 18/19 TypeScript component library

### GitHub & WordPress Releases
- Core repository (referenced in docs/packages): `https://github.com/nds-ng/nigerian-design-standards` (`CONTRIBUTING.md`, `AGENTS.md`, `CHANGELOG.md`)
- React repository: `https://github.com/nds-ng/nigerian-design-standards-react`
- WordPress releases repository: `https://github.com/nds-ng/nigerian-design-standards-wp-releases` (`nds-theme.zip` `v0.1.0`, bundling `nds/bundled/nds-blocks.zip`)

### Changelog Milestones (`design.gov.ng/changelog/`)
- `0.8.0` (26 Sep 2026): Foundations — colour, type, and icons
- `0.9.0` (10 Oct 2026): Beta — text input, error summary, WordPress blocks
- `1.0.0` (24 Oct 2026): First stable release — masthead lockups, language switcher, notification
- `1.1.0` / `1.2.0` (Dec 2026): Expanded 38 component specs/templates, PHP & React parity, WordPress Kit `v0.1.0`
