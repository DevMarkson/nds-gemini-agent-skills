# NDS WordPress Kit Access, Setup Wizard & Governance Guide

Sources: `https://www.design.gov.ng/wordpress-kit/`, `/wordpress-kit/install/`, `/wordpress-kit/request-access/`, `/wordpress-kit/contact-support/`, and `nds` theme setup source (`v0.1.0`).

## 1. Requesting Access (`/wordpress-kit/request-access/`)

Required form fields (takes ~5 minutes, protected by Cloudflare Turnstile):
1. **Full name** (required)
2. **Official email address** (required — must be an official `.gov.ng` address, e.g. `name@health.gov.ng`)
3. **Ministry or agency** (required — full official name, e.g. `Federal Ministry of Health`)
4. **Job role** (required — e.g. `web manager` or `ICT officer`)
5. **Website address** (required — target `.gov.ng` domain, e.g. `health.gov.ng`)
6. **Why do you need the kit?** (required — 1–2 sentences)
7. **Terms of use checkbox** (required)

- NITDA reviews agency eligibility and emails the **access key** and **one-time download link**.
- **One key per website**: Staging and test domains must request separate keys.
- Download URL in public GitHub releases: `https://github.com/nds-ng/nigerian-design-standards-wp-releases/releases/latest/download/nds-theme.zip`.

## 2. Installation & Setup Steps

1. Back up the existing WordPress site (activating the block theme changes all page layouts).
2. Go to **Appearance → Themes → Add New Theme → Upload Theme**, select `nds-theme.zip` (note: docs guide also refers to `nwds.zip` / `nwds-blocks.zip` in older naming), install, and activate.
3. Follow the **NDS Setup Wizard**:
   - **Step 1 — Verify key**: Validates your domain + key against NITDA's licence verification service (`NDS_LICENSE_VERIFY_URL`).
   - **Step 2 — Install plugin**: Installs bundled `nds/bundled/nds-blocks.zip` (or upload manually under **Plugins → Add New Plugin** if auto-install fails).
   - **Step 3 — Organisation**: Pick organisation type (`federal_ministry`, `agency_commission_parastatal`, or `government_service`), configure name, Coat of Arms/logo, and brand settings with live masthead preview.
   - **Step 4 — Finish & Starter Pages**: Optionally generate unpublished draft starter pages (`Home`, `About`, `Contact`, plus `Privacy policy`) for Ministry, Service, or Programme templates.
4. **Run Site Check** (**NWDS/NDS → Setup** or `wp nds check`):
   - `✓ Accessibility`: Checks WCAG 2.2 Level AA compliance.
   - `✓ Performance`: Verifies pages are under `700 KB` and essential content loads within `3s` on 3G.
   - `✓ Masthead`: Confirms the official NDS masthead renders on every page.

## 3. Contacting Support (`/wordpress-kit/contact-support/`)

Never paste your access key or password into support messages. Support topics route by:
- `Access request`
- `My key or one-time link` (expired/broken links)
- `Kit or documentation`
- `Other`
Always quote your **organisation's full name** and **domain** when contacting NITDA support (`accessibility@nitda.gov.ng` for accessibility issues).
