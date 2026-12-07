---
name: nds-wordpress-and-php-kit
description: >-
  Use this skill when building, configuring, or validating Federal Government
  of Nigeria WordPress sites using the official NDS WordPress Kit (nds theme +
  nds-blocks plugin) or server-rendered PHP using NDS\Components\* and
  @nigerian-design-system/tokens/php. Covers NITDA access keys, setup wizard,
  wp:nds/* and wp:nds-wp/* blocks, 36 block patterns, theme.json, and wp nds check.
---

# NDS WordPress & PHP Kit

The **WordPress Kit** (`https://www.design.gov.ng/wordpress-kit/`) ships the official block theme (`nds`), bundled Gutenberg block plugin (`nds-blocks`), setup wizard, 36 section/page patterns, and starter page templates for Nigerian Ministries, Departments, and Agencies (MDAs). Server-side PHP apps can also render NDS components directly via `NDS\Components\*` and `@nigerian-design-system/tokens/php`.

## 1. Access, Requirements & Installation

- **Who can use it**: Federal government ministries and agencies using an official `.gov.ng` email address. NITDA reviews every request (`/wordpress-kit/request-access/`) and issues **1 access key per website** (staging/test sites require separate keys).
- **Platform requirements**:
  - Docs table (`design.gov.ng/wordpress-kit/`): recommends **WordPress 7.0+**, **PHP 8.2+**.
  - Shipped release `v0.1.0` (`nds-ng/nigerian-design-standards-wp-releases`, `nds-theme.zip`): declares `Requires at least: 6.5` (tested to `6.8`) and `Requires PHP: 8.0`.
- **Single-zip installation**:
  1. Upload `nds-theme.zip` via **Appearance → Themes → Add New Theme → Upload Theme** and activate (or via WP-CLI: `wp theme install nds --activate`).
  2. `nds-theme.zip` bundles `nds/bundled/nds-blocks.zip` internally; the **NDS Setup Wizard** opens automatically on activation.
  3. Setup Wizard steps:
     - **Verify Key**: Validates licence key for the site domain.
     - **Install Plugin**: Automatically installs & activates bundled `nds-blocks` (or upload manually via **Plugins → Add New → Upload Plugin** if the user lacks automatic install permissions).
     - **Organisation Setup**: Choose organisation type (`federal_ministry`, `agency_commission_parastatal`, or `government_service`), upload/verify logo, name, and brand colour with live masthead preview.
     - **Starter Pages**: Generate draft **Home**, **About**, and **Contact** pages matching **Ministry (Template 1)**, **Service (Template 2)**, or **Programme (Template 3)** (plus Privacy policy).
  4. **Site Check**: Run the compliance check in Setup (or `wp nds check`) verifying WCAG 2.2 AA, `< 700 KB` / `3s on 3G` performance, and official masthead presence.

Read [references/setup-and-governance-guide.md](./references/setup-and-governance-guide.md) for full access request fields, support escalation, and licence rules.

## 2. Block Namespaces & Block Editor Rules

The WordPress Kit divides blocks across two namespaces (both registered under category `nds` — *"Nigerian Design System"*):
- **`wp:nds/*` (22 blocks from `nds-blocks` plugin)**: Renders core NDS component contracts (`accordion`, `alert`, `badge`, `banner`, `breadcrumb`, `button`, `card`, `combo-box`, `contact-block`, `cookie`, `data-table`, `form`, `key-figures`, `link`, `select`, `site-footer`, `site-header`, `stepper`, `tabs`, `text-input`, `textarea`, `toast`).
  - Note: `nds/site-header` and `nds/site-footer` are hidden from the general inserter and managed via theme template parts (`parts/header.html`, `parts/footer.html`) and NDS Settings.
- **`wp:nds-wp/*` (23 blocks from `nds` theme)**: Theme-specific editorial and section blocks (`editorial-hero`, `image-hero`, `search-hero`, `editorial-cards`, `editorial-gallery`, `community-finder`, `leadership`, `logos`, `page-header`, `profile-photo`, `steps`, `updates`, `latest-posts`, `tab`, `tabs`, `accordion`, `data-table`, `key-figures`, `select`, `text-input`, `textarea`, `site-header`, `site-footer`).

Consult [references/wordpress-blocks-and-attributes.md](./references/wordpress-blocks-and-attributes.md) for every block's exact JSON attribute schema and block comment markup!

## 3. Patterns & `theme.json`

`nds/theme.json` (v3) disables default WordPress palettes/gradients and restricts Site Editor controls strictly to NDS tokens (`nds-primary`, `nds-ink`, `nds-muted`, `nds-surface`, `nds-white`; spacing slugs `050`–`1000`; typography `small`–`x-large`).

Consult [references/wordpress-patterns-and-templates.md](./references/wordpress-patterns-and-templates.md) for all **36 block patterns** (9 full-page starter templates + 27 section patterns) and full `theme.json`.

## 4. PHP Server-Side Rendering (`NDS\Components\*` & Tokens)

Outside WordPress blocks, PHP applications render canonical NDS components via `NDS\Components\*::render([...])` and read design tokens without Node via `@nigerian-design-system/tokens/php`.

Consult [references/php-components-and-tokens.md](./references/php-components-and-tokens.md) for all 26 PHP snippets and token array usage.
