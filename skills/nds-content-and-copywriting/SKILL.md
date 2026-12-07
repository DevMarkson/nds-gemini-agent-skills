---
name: nds-content-and-copywriting
description: >-
  Use this skill when writing, editing, translating, or reviewing UI copy,
  form labels, hints, error messages, headings, links, policy pages, or
  multilingual Nigerian content (Hausa, Yorùbá, Igbo, Naira ₦, phone numbers)
  for Nigerian Design System (https://www.design.gov.ng/) services.
---

# NDS Public-Sector Content & Copywriting

Clear, respectful plain language is a core enabler (**Principle 04: Keep it Simple** and **Principle 07: Earn Trust**). Every component and pattern on `https://www.design.gov.ng/` pairs visual structure with strict copywriting standards so citizens finish tasks quickly regardless of literacy level or network speed.

## 1. Universal Writing Rules

- **Plain, direct language**: Write like a helpful public servant speaking clearly. Use `"Start your application"` instead of `"Commence the application procedure"`; `"Send request"` instead of `"Submit"`.
- **Sentence case everywhere**: Capitalise only the first word and proper names (`"Meet the leadership"`, `"Verify your email"`). **`Utility/overline` is the only uppercase style.**
- **No underline or italics for emphasis**: Use `-emphasized` font weights. Underline means a link.
- **Left-align running text**: Keep prose columns within `60–75` characters per line (`640px` max).
- **Descriptive links**: Never write `"Click here"`, `"See more"`, or `"Read more"` alone. Name the destination (`"View all leadership"`, `"Check your application status"`, `"Get directions in Google Maps"`).
- **Warn about new tabs**: Any `target="_blank"` link must announce `(opens in new tab)` visually or via `.nds-sr-only`.

## 2. Forms, Labels, Hints & Errors

1. **Short Labels without Colons**: `"First name"`, NOT `"Please enter your first name:"`.
2. **Never Replace Labels with Placeholders**: Placeholders vanish when typing and fail contrast/accessibility.
3. **Required vs Optional**:
   - Required fields get a red `*` (and form intro states `"Fields marked * are required"`).
   - Optional fields get `(optional)` after the label (e.g., `"Email address (optional)"`).
   - **Never** display both `*` and `(optional)` on the same field.
4. **Hints Help, Never Repeat**: Explain the format or where to find a number (`"Like 0803 123 4567"`, `"For example, 27 3 2007"`, `"As it appears on your ID"`, `"Don't include your NIN, BVN or bank details"`).
5. **Actionable Error Messages**:
   - Say specifically what is wrong and how to fix it (`"Enter your first name"`, `"Date of birth must be in the past"`), NEVER vague messages like `"This field is required"` or `"Invalid date"`.
   - Prefix with hidden `"Error:"` (`.nds-sr-only`) and ensure the **inline field error** and **ErrorSummary link text match word-for-word**.

## 3. Nigerian Context, Languages & Formatting

Read [references/nigerian-locales-and-formatting.md](./references/nigerian-locales-and-formatting.md) for full orthography and formatting tables:
- **Hausa, Yorùbá & Igbo**: Always use true Unicode (`Ɓ ɓ Ɗ ɗ Ƙ ƙ Ƴ ƴ`, `Ẹ ẹ Ọ ọ Ṣ ṣ` with full Yorùbá tone marks, `Ị ị Ụ ụ Ṅ ṅ`). Never strip tone marks or fake hooked/dotted characters with periods/apostrophes. Always have a native speaker review translations and allow ~33% text expansion room.
- **Naira Currency**: Format as `₦5,000` or `₦1,250.50` with **no space** between `₦` and the figure; align tables right with tabular numerals.
- **Phone Numbers**: Display readable local/national format (`0803 123 4567`, `0800 123 4567`) with `tel:+234...` links and `+234` prefix on phone input fields.
- **Leadership & Titles**: Spell out official titles (`"Honourable Minister of Health"`, `"Director, Public Health"`, NOT `"HM"` or `"DPH"`) and maintain **protocol order**.

## 4. Per-Component Write vs Don't Write Examples

Consult [references/copywriting-write-vs-dont-write.md](./references/copywriting-write-vs-dont-write.md) for the exact `"Write"` / `"Don't write"` / `"Why"` tables extracted from every component and pattern page on `https://www.design.gov.ng/`.
