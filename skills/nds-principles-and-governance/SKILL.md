---
name: nds-principles-and-governance
description: >-
  Use this skill when planning, reviewing, auditing, or making architectural,
  performance, security, privacy, or governance decisions for Nigerian Federal
  Government digital services following the Nigerian Design System
  (https://www.design.gov.ng/). Covers the 7 NDS Principles, the 700 KB / 3s on
  3G low-connectivity budget, .gov.ng security & NDPA 2023 privacy/cookie rules,
  deviation review process, and the official NDS package ecosystem.
---

# Nigerian Design System: Principles, Low-Connectivity & Governance

The **Nigerian Design System (NDS)** (`https://www.design.gov.ng/`) provides the shared foundations, components, patterns, and starter kits for every Federal Government of Nigeria website and digital service, overseen by the Federal Ministry of Communications, Innovation and Digital Economy and NITDA.

## 1. How the System Fits Together

Each layer builds on the one before it. Never skip layers or invent parallel styles:

1. **01 Principles** — Why and what decisions are made.
2. **02 Foundations** — Colour, typography, spacing/grid, icons, and the National Coat of Arms.
3. **03 Components** — Pre-tested UI building blocks in HTML, React, WordPress, and PHP.
4. **04 Patterns** — Multi-component solutions for common agency tasks (FAQ, Meet the leadership, Office location).
5. **05 Templates** — Whole-page archetypes for ministries, agencies/services, and programmes.
6. **06 Kits** — WordPress Kit (`nds` theme + `nds-blocks` plugin) and React Kit (`@nigerian-design-system/react`).

## 2. The Seven Principles

Start with the two **Foundations**, then apply the five **Enablers** as continuous checks while building and reviewing.

### Foundations (Principles 1–2)

| # | Principle | Operational Meaning |
| :-- | :-- | :-- |
| **01** | **Start with People** | Research who will use the service, what they need, and what limits them (device, location, connectivity, literacy) before choosing tools or technology. |
| **02** | **Make it for Everyone** | Every Nigerian must be able to use it regardless of ability, age, literacy, language, or device. **WCAG 2.2 Level AA is the floor.** |

### Enablers (Principles 3–7)

| # | Principle | Operational Target & Check |
| :-- | :-- | :-- |
| **03** | **Build for Low Connectivity** | Design mobile-first for low-cost Android phones on slow networks. Load essential content within **3 seconds on 3G** and keep total page weight **under 700 KB**. |
| **04** | **Keep it Simple** | Use plain language (e.g., *"Start your application"* instead of *"Commence the application procedure"*), clear layouts, and **one task per page**. |
| **05** | **Create Familiar Experiences** | Use shared NDS patterns and components across Ministries, Departments, and Agencies (MDAs) so citizens recognize government services immediately (*consistent, not uniform*). |
| **06** | **Secure by Design** | Serve on official `.gov.ng` domains over **HTTPS**, collect only the data the service strictly needs, and display the official government identity banner and masthead. |
| **07** | **Earn Trust** | Be transparent about status, progress, timelines (e.g., *Application received → Under review → Decision issued, Last updated...*), how data is used, and feedback channels (`https://reportgov.ng/`). |

## 3. Applying Principles & Handling Deviations

- **Starting a service**: Research real users and plan for those at risk of exclusion first.
- **While building**: Test every screen against all 5 Enablers (weight < 700 KB, plain language, familiar NDS components, `.gov.ng` + HTTPS + minimal PII, transparent status).
- **When principles conflict**: Surface the tension openly and solve for both (e.g., authentication that is both secure and simple). If a trade-off is unavoidable, record which principle wins and why.
- **Deviations**: NDS components and patterns are required. Document any unavoidable deviation, describe how user risk is mitigated, and submit it for NDS team review.

## 4. Security, Privacy, Cookies & Legal Rules

Read [governance-and-legal.md](./references/governance-and-legal.md) for full details. Key operational requirements:

- **NDPA 2023 Compliance**: Minimize personal data collected; explain lawful basis and recipient agencies (such as NITDA) clearly; avoid requesting NIN, BVN, or bank details in free-text contact messages.
- **Strict Consent Before Optional Cookies**:
  - Necessary storage (`nds_cookie_settings` for 1 year, session state, bot protection like Cloudflare Turnstile) may run by default.
  - Optional analytics (Google Tag Manager / `_ga`, `_ga_*`) **MUST NOT load** until the user clicks **Accept** on the NDS Cookie Banner, and must be cleared/disabled if the user later clicks **Reject** via footer **Cookie settings**.
- **Third-Party Fonts Prohibited**: Serve the `Inter` typeface from government/self-hosted assets or rely on the NDS system font stack (`--nds-typography-family-sans`) — **do not** load Google Fonts externally.
- **Coat of Arms & Terms**: The National Coat of Arms is protected under the **Flags and Coat of Arms Act** and restricted to official government services. Note that `design.gov.ng/terms/` is marked draft pending NITDA legal review—do not assume an open-source licence for non-npm assets unless explicitly published (the 7 `@nigerian-design-system/*` npm packages carry the MIT license; the WordPress theme/plugin carry GPLv2 or later).

## 5. Deep References & Verification

- **Checklist & Review Criteria**: [references/principles-checklist.md](./references/principles-checklist.md)
- **Governance, Privacy, Cookies, Packages & Changelog**: [references/governance-and-legal.md](./references/governance-and-legal.md)

### Verify Page Budget & Compliance

Run the standalone page budget and baseline governance auditor on any built HTML file or static directory:

```bash
node skills/nds-principles-and-governance/scripts/audit_page_budget.mjs path/to/index.html
```

It checks total local page weight against the **700 KB** threshold, flags third-party font CDNs, estimates 3G load time, and verifies skip link, `<main>`, official banner/header/footer landmarks, and ReportGov presence.
