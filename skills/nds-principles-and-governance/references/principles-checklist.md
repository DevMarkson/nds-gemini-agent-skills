# NDS Principles & Service Review Checklist

Use this checklist when kicking off a Federal Government of Nigeria web service, reviewing a pull request, or conducting a service assessment against `https://www.design.gov.ng/getting-started/principles/`.

## Phase 1: Service Kickoff (Foundations 01–02)

- [ ] **01 Start with People**: Identified citizen groups, literacy/language needs (English, Hausa, Yorùbá, Igbo), and device/network constraints before selecting frameworks.
- [ ] **02 Make it for Everyone**: Committed to **WCAG 2.2 Level AA** as the minimum floor (not a later phase). Verified contrast targets: `>= 4.5:1` for text and `>= 3:1` for UI controls/focus rings.

## Phase 2: Build-Time Checks (Enablers 03–07)

### 03 Build for Low Connectivity
- [ ] Designed mobile-first (`375×812`, `0–767px`) for low-cost Android devices.
- [ ] Total page transfer (HTML + CSS + JS + images + fonts) is **under 700 KB**.
- [ ] Essential content renders within **3 seconds on 3G**.
- [ ] No external Google Fonts CDN calls; uses self-hosted Inter or the NDS fallback stack (`Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif`).
- [ ] Large non-critical assets (maps, videos) use `loading="lazy"` or static fallback links, and SVG icon sprites (`@nigerian-design-system/icons`) replace icon fonts.

### 04 Keep it Simple
- [ ] One primary task per page/step for transactional flows.
- [ ] Plain language used throughout (sentence case, active verbs, no bureaucratic jargon).
- [ ] Labels are concise with no trailing colons; hints explain format/location without repeating the label.
- [ ] Errors explain exactly how to fix the issue and appear only after submit fails.

### 05 Create Familiar Experiences
- [ ] Uses canonical `nds-*` markup contracts (`@nigerian-design-system/templates`), `@nigerian-design-system/styles` / `tokens`, `@nigerian-design-system/react`, or the WordPress Kit.
- [ ] Components are **not** locally restyled with custom colours, radii, or non-NDS spacing.
- [ ] Standard page shell order preserved: Skip link → Optional site-wide Banner → Official Banner → Header Masthead (Lockup + Search + Primary Nav + ReportGov) → Main content → Footer → Cookie Banner.

### 06 Secure by Design
- [ ] Hosted on an official `.gov.ng` domain over HTTPS (`Strict` / secure cookies in production).
- [ ] Data minimisation enforced: asks only for fields required to deliver the service.
- [ ] Forms warn citizens **not** to paste sensitive identifiers (`NIN`, `BVN`, bank details) into unencrypted/general contact message fields.
- [ ] External links opening new tabs use `rel="noopener noreferrer"` and announce `(opens in new tab)`.
- [ ] Optional analytics scripts never execute before explicit consent.

### 07 Earn Trust
- [ ] Transactional workflows clearly show step progress (`nds-stepper`), application status, reference numbers, and `"Last updated ..."` timestamps.
- [ ] Masthead includes the official **ReportGov** link (`https://reportgov.ng/`) so citizens can report service delivery issues.
- [ ] Clear contact details (`nds-contact-block`), Privacy notice (`/privacy/`), Cookie policy (`/cookies/`), Accessibility statement (`/accessibility/`), and Terms of use (`/terms/`) are linked in the footer.

## Phase 3: Deviation & Exception Log Template

If a project cannot satisfy an NDS principle or component contract:

```markdown
- **Component / Principle Affected:** <e.g., Principle 03 / Data Table>
- **Deviation Description:** <What differs from NDS standard>
- **Reason / Conflict:** <Why standard cannot be used directly>
- **Mitigation:** <How accessibility, bandwidth, or trust risk is reduced>
- **Submitted for NDS Review:** <Date / Reviewer / Status>
```
