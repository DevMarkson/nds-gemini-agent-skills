# Nigerian Locales, Typography Orthography & Formatting Rules

Sources: `https://www.design.gov.ng/foundations/typography/`, `https://www.design.gov.ng/foundations/icons/`, `https://www.design.gov.ng/components/date-input/`, `https://www.design.gov.ng/components/text-input/`, and `https://www.design.gov.ng/patterns/meet-the-leadership/`.

## 1. Nigerian National Languages Orthography

Official greetings seen on NDS: `Welcome · Barka da zuwa · Ẹ káàbọ̀ · Nnọọ` (`en`, `ha`, `yo`, `ig`).

| Language | ISO (`lang`/`hreflang`) | Required Unicode Characters | Mandatory Rules |
| :--- | :--- | :--- | :--- |
| **English** | `en` | Standard Latin | Plain Nigerian public-sector English, sentence case, active voice. |
| **Hausa** | `ha` | `Ɓ` (`U+0181`), `ɓ` (`U+0253`), `Ɗ` (`U+018A`), `ɗ` (`U+0257`), `Ƙ` (`U+0198`), `ƙ` (`U+0199`), `Ƴ` (`U+01B3`), `ƴ` (`U+01B4`) | Always use hooked letters (`ɓ, ɗ, ƙ, ƴ`); never substitute `b'`, `d.`, `k'`. |
| **Yorùbá** | `yo` | `Ẹ` (`U+1EB8`), `ẹ` (`U+1EB9`), `Ọ` (`U+1ECC`), `ọ` (`U+1ECD`), `Ṣ` (`U+1E62`), `ṣ` (`U+1E63`) + tone marks (`à á è é ì í ò ó ù ú` etc.) | **Keep all tone marks** (low/mid/high)—removing them changes word meaning. Never substitute `e.` or `o.` or `s.`. |
| **Igbo** | `ig` | `Ị` (`U+1ECA`), `ị` (`U+1ECB`), `Ụ` (`U+1EE4`), `ụ` (`U+1EE5`), `Ṅ` (`U+1E44`), `ṅ` (`U+1E45`), `Ọ ọ` | Always use true underdotted vowels and dotted `ṅ`; never use apostrophes/periods. |

### Translation Layout Rules
- **33% Expansion Buffer**: Translated text in Hausa, Yorùbá, or Igbo runs up to one-third longer than English. Never apply fixed CSS widths to buttons, tabs, badges, or nav links.
- **Native Verification**: Ask a native speaker to proofread all translated flows before launch.

## 2. Currency, Numbers & Dates

- **Naira (`₦`, `U+20A6`)**:
  - Write with **no space** between symbol and digits: `₦5,000`, `₦1,250.50`, `₦2.5bn`.
  - Never use `N`, `NGN`, `$`, `£`, or `€` in general Nigerian citizen UI unless documenting foreign/FX law explicitly.
  - Inside `nds-data-table` and `nds-key-figures`, right-align numeric columns (`.nds-data-table__cell--numeric`) and use tabular figures so digits align vertically.
- **Dates**:
  - Display format in prose/cards: `24 Oct 2026` or `12 November 2026`.
  - Typed `DateInput` order (Nigerian `DD MM YYYY` convention): **Day**, **Month**, **Year**, with hint `"For example, 27 3 2007"` and `autocomplete="bday-day" | "bday-month" | "bday-year"`.
- **Phone Numbers**:
  - Visible formatting: `0803 123 4567` or toll-free `0800 123 4567`.
  - `tel:` URI: `tel:+2348001234567` or `tel:+2348031234567`.
  - Input field: Use `nds-text-input--phone` displaying static `+234` prefix and `inputmode="tel"`.
- **Sensitive Identifiers Privacy Warning**:
  - Never ask for `NIN`, `BVN`, or bank account details inside general contact forms or unencrypted message boxes—add the hint `"Don't include your NIN, BVN or bank details"`.

## 3. Official Titles & Protocol Order

- Spell out leadership titles in full (`"Honourable Minister of Health"`, `"Director, Public Health"`), never internal civil-service abbreviations (`"HM"`, `"DPH"`).
- Always display leadership cards in **protocol order** defined by the agency—never sort alphabetically in application code.
