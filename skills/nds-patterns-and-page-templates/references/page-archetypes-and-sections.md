# NDS Page Archetypes & Section Library

Compiled from `https://www.design.gov.ng/getting-started/developers/`, `https://www.design.gov.ng/patterns/`, and the official NDS WordPress Kit starter page templates (`v0.1.0`).

## 1. Three Official Site Archetypes

Every federal site template set defines three core pages (**Home**, **About**, **Contact**), complemented by policy pages (**Privacy**, **Cookies**, **Accessibility**, **Terms of use**).

| Archetype | Use For | Typical Lockup | Home Page Flow |
| :--- | :--- | :--- | :--- |
| **Template 1: Ministry** | Federal Ministries (`federal_ministry`) | `nds-lockup--ministry` (*"Federal Ministry of ..."*) | Editorial Hero -> Who we are / Mandate -> Leadership Preview (4 cards) -> Agencies / Cards -> Latest News -> Featured Report -> Footer (`columns`) |
| **Template 2: Service** | Agencies & Citizen Services (`agency_commission_parastatal`, `government_service`) | `nds-lockup--agency` or `nds-lockup--government-service` | Search Hero / Service Hero -> Steps (How to apply) -> Fees & Documents -> Stay Safe (anti-scam notice) -> FAQ (with topic tabs) -> Contact / Office Location -> Footer |
| **Template 3: Programme** | National Programmes & Initiatives (e.g., 3MTT, fellowships) | `nds-lockup--logo-with-name` or `seal-name` | Image Hero -> Statement -> Key Figures (count-up stats) -> Updates & Deadlines -> In Pictures (gallery) -> Community Finder / Partner Logos -> Call to Action |

## 2. Official 27 Section Archetypes

Use these semantic section compositions when assembling Ministry, Service, or Programme pages:

1. **Page Header** (`nds/section-page-header`) — Breadcrumb + `<h1>` (`Headline/large`) + lead (`Body/large`).
2. **Hero** (`nds/section-hero`) — Primary landing introduction with action `Button`.
3. **Image Hero** (`nds/section-image-hero`) — Feature campaign photography alongside headline and CTA.
4. **Search Hero** (`nds/section-search-hero`) — Service entry featuring prominent `SearchField`.
5. **Who We Are** (`nds/section-who-we-are`) — Concise mandate summary linking to About.
6. **About** (`nds/section-about`) — Organisational overview and statutory mission.
7. **Statement** (`nds/section-statement`) — High-impact policy or leadership quote/statement.
8. **Leadership** (`nds/section-leadership`) — Maps to **Meet the leadership** pattern (`preview` 4-up or `all` 5-up searchable).
9. **Cards Grid** (`nds/section-cards`) — 2- or 3-column grid of `nds-card` items (services, programmes, resources).
10. **Steps** (`nds/section-steps`) — Numbered citizen journey / application process steps.
11. **Key Figures** (`nds/section-key-figures`) — Row of `nds-key-figures` metrics (`30,000`, `36 + FCT`, `98%`) with source line.
12. **Tabs Section** (`nds/section-tabs`) — Service eligibility, documents, and fees split into `nds-tabs`.
13. **FAQ** (`nds/section-faq`) — Maps to **FAQ** pattern (`nds-faq` with optional topic tabs + accordions).
14. **Reports and Publications** (`nds/section-publications`) — Categorised downloadable PDF/report cards with size/format metadata.
15. **Featured Report** (`nds/section-featured-report`) — Highlighted annual report / policy document with download CTA.
16. **Fees and Documents** (`nds/section-reports-fees`) — `nds-data-table` listing statutory fees in `₦` (tabular numerals) and processing times.
17. **Updates and Deadlines** (`nds/section-updates`) — Timeline / `nds-badge` status list of cohorts, cutoffs, or announcements.
18. **Latest News** (`nds/section-news`) / **Latest Posts** (`nds/section-latest-posts`) — Press releases, speeches, and events (`Card` with date caption).
19. **In Pictures** (`nds/section-gallery`) — Accessible photo gallery strip with captions and controls.
20. **Media and Text** (`nds/section-media-text`) — Split feature image/video (`nds-video-embed`) paired with copy.
21. **Community Finder** (`nds/section-community-finder`) — Searchable/filterable lookup for local centres, chapters, or hubs by State/LGA.
22. **Partner Logos** (`nds/section-logos`) — Partner agency logo row (Coat of Arms always appears **first** and never smaller than partner logos).
23. **Stay Safe** (`nds/section-stay-safe`) — Warning/info alert advising citizens how to verify `.gov.ng` URLs and avoid fraud/unofficial agents.
24. **Call to Action** (`nds/section-call-to-action`) — High-emphasis closing band leading directly to service start.
25. **Visit or Call Us** (`nds/section-contact-visit`) — Maps to **Office location** (`nds-contact-map` combining `nds-contact-block` + `nds-map-embed`).
26. **Contact Form** (`nds/section-contact-form`) — `nds-text-input`, `nds-select`, `nds-textarea`, `nds-error-summary`, and privacy notice + submit button (warning citizens not to share NIN/BVN).
27. **Service Footer** (`nds-footer`) — `columns` (default for Ministries), `split`, `compact` (for simple transactional tools), or `two-tone`.
