# NDS Components: Content, Contact & Data Display

Canonical markup contracts (`@nigerian-design-system/templates` v1.2.0), component specs (`@nigerian-design-system/component-spec` v1.2.0), multi-platform code examples (HTML, WordPress, React, PHP), token pairings, layout rules, and accessibility requirements.

**Included:** `accordion`, `card`, `contact-block`, `cookie-banner`, `data-table`, `key-figures`, `video-embed`

---

## accordion

**Description:** A list of headers that each open and close a panel of related content.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `title` | string | true |  |  | false | Says what is inside, as a question or a short phrase. |
| `open` | boolean | false | `false` |  | false | Whether the panel starts open. |
| `content` | string | true |  |  | false | Keep it short and link out for long content. |
| `headingLevel` | number | false | `3` |  | false | Heading level from 2 to 6. Follow the page outline. |

#### Canonical HTML Template (`accordion.html`)

```html
<!--
  NDS Accordion — canonical markup contract.
  Header: button type="button" with aria-expanded and aria-controls inside a heading (level 2–6).
  Panel: uses the hidden attribute when closed. Several panels may stay open at once.
  Wrap a set in .nds-accordion-group (8px gap between items).
-->

<!-- @example closed -->
<div class="{{rootClass}}">
  {{headingStart}}
    <button
      type="button"
      class="nds-accordion__trigger"
      id="{{triggerId}}"
      aria-expanded="{{ariaExpanded}}"
      aria-controls="{{panelId}}"
    >
      <span class="nds-accordion__title">{{title}}</span>
      <span class="nds-accordion__icon-wrap" aria-hidden="true">
        <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="{{iconHref}}"></use>
        </svg>
      </span>
    </button>
  {{headingEnd}}
  <div id="{{panelId}}" class="nds-accordion__panel"{{hiddenAttr}}>
    <div class="nds-accordion__content">{{content}}</div>
  </div>
</div>
<!-- @end -->

<!-- @example open -->
<div class="{{rootClass}}">
  {{headingStart}}
    <button
      type="button"
      class="nds-accordion__trigger"
      id="{{triggerId}}"
      aria-expanded="{{ariaExpanded}}"
      aria-controls="{{panelId}}"
    >
      <span class="nds-accordion__title">{{title}}</span>
      <span class="nds-accordion__icon-wrap" aria-hidden="true">
        <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="{{iconHref}}"></use>
        </svg>
      </span>
    </button>
  {{headingEnd}}
  <div id="{{panelId}}" class="nds-accordion__panel"{{hiddenAttr}}>
    <div class="nds-accordion__content">{{content}}</div>
  </div>
</div>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (HTML)
```html
<div class="nds-accordion nds-accordion--open">
  <h3 class="nds-accordion__heading">
    <button type="button" class="nds-accordion__trigger" id="accordion-how-do-i-register-a-business-trigger" aria-expanded="true" aria-controls="accordion-how-do-i-register-a-business-panel" >
      <span class="nds-accordion__title">
        How do I register a business?
      </span>
      <span class="nds-accordion__icon-wrap" aria-hidden="true">
        <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-minus-small">
          </use>
        </svg>
      </span>
    </button>
  </h3>
  <div id="accordion-how-do-i-register-a-business-panel" class="nds-accordion__panel">
    <div class="nds-accordion__content">
      Register with the Corporate Affairs Commission online. It takes about 3 days.
    </div>
  </div>
</div>
```
#### Platform: react (Usage)
```jsx
import { Accordion } from "@nigerian-design-system/react";

<Accordion
  title="How do I register a business?"
  content="Register with the Corporate Affairs Commission online. It takes about 3 days."
  open
  onToggle={(nextOpen) => {
    // Toggle hidden on the panel and aria-expanded on the header button
  }}
/>
```
#### Platform: wordpress (WordPress)
```html
<!-- wp:nds/accordion {} -->
<div class="nds-accordion nds-accordion--open">
  <h3 class="nds-accordion__heading">
    <button type="button" class="nds-accordion__trigger" id="accordion-how-do-i-register-a-business-trigger" aria-expanded="true" aria-controls="accordion-how-do-i-register-a-business-panel" >
      <span class="nds-accordion__title">
        How do I register a business?
      </span>
      <span class="nds-accordion__icon-wrap" aria-hidden="true">
        <svg class="nds-accordion__icon" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-minus-small">
          </use>
        </svg>
      </span>
    </button>
  </h3>
  <div id="accordion-how-do-i-register-a-business-panel" class="nds-accordion__panel">
    <div class="nds-accordion__content">
      Register with the Corporate Affairs Commission online. It takes about 3 days.
    </div>
  </div>
</div>
<!-- /wp:nds/accordion -->
```
#### Platform: php (Usage)
```php
use NDS\Components\Accordion;

echo Accordion::render([
  'title' => 'How do I register a business?',
  'content' => 'Register with the Corporate Affairs Commission online. It takes about 3 days.',
  'open' => true,
]);
```

```scss
.nds-accordion-group {
  display: flex;
  flex-direction: column;
  gap: var(--nds-spacing-100);
  width: 100%;
}

.nds-accordion {
  box-sizing: border-box;
  width: 100%;
  margin: 0;
  padding: var(--nds-spacing-150);
  border: var(--nds-border-width-thin) solid var(--nds-color-border-subtle);
  border-radius: var(--nds-radius-050);
  background-color: var(--nds-color-surface-canvas);
  color: var(--nds-color-text-primary);
  font-family: inherit;

  &__heading {
    margin: 0;
    font: inherit;
    width: 100%;
    min-width: 0;
  }

  &__trigger {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--nds-spacing-100);
    width: 100%;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    cursor: pointer;
    text-align: start;
    color: inherit;
    font: inherit;

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: none;
    }
  }

  &__title {
    flex: 1 1 auto;
    min-width: 0;
    font-size: var(--nds-typography-label-medium-size);
    font-weight: var(--nds-typography-label-medium-weight);
    line-height: var(--nds-typography-label-medium-line-height);
    letter-spacing: var(--nds-typography-label-medium-letter-spacing);
  }

  &__icon-wrap {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--nds-spacing-300);
    height: var(--nds-spacing-300);
  }

  &__icon {
    flex-shrink: 0;
    width: var(--nds-size-icon-md);
    height: var(--nds-size-icon-md);
    color: var(--nds-color-text-secondary);
  }

  &__panel[hidden] {
    display: none;
  }

  &__content {
    margin: 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  &:not(&--open) {
    display: flex;
    align-items: center;
    min-height: var(--nds-spacing-600);
  }

  &--open {
    display: flex;
    flex-direction: column;
    gap: var(--nds-spacing-100);
    min-height: 0;
    border: var(--nds-border-width-thin) solid var(--nds-color-border-default);
    background-color: var(--nds-color-surface-subtle);
  }

  &:not(&--open):hover,
  &--hover:not(&--open) {
    background-color: var(--nds-color-surface-muted);
  }

  // Focus ring on the bordered container (same pattern as form fields), not the inner button.
  &:has(&__trigger:focus-visible),
  &--focused:not(&--open) {
    background-color: var(--nds-color-surface-muted);
    box-shadow:
      0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
      0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
        var(--nds-color-border-focus);
  }

  &--open:has(&__trigger:focus-visible) {
    box-shadow:
      0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
      0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
        var(--nds-color-border-focus);
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Accordion

# Accordion
 A list of headers that each open and close a panel of related content, so people can scan a long
page and open only what they need.

 Updated 3 November 2026

#### Live example

 Accordion
Reset

#### How do I register a business?

 Register with the Corporate Affairs Commission online. It takes about 3 days.

 Controls
Reset

 | Property | Control | What it does |
| State | Open Select an option Closed Hover Focused Open | Closed, hover, focused or open |
| Title | | Says what is inside |
| Content | | What is inside, short |

 \n
#### \n \n \n How do I register a business?\n \n \n \n \n \n
\n \n \n Register with the Corporate Affairs Commission online. It takes about 3 days.\n
\n
\n
","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { Accordion } from \"@nigerian-design-system/react\";\n\n {\n // Toggle hidden on the panel and aria-expanded on the header button\n }}\n/>","lang":"jsx"}]},{"id":"wordpress","hint":"WordPress","steps":[{"code":" \n \n
#### \n \n \n How do I register a business?\n \n \n \n \n \n
\n \n \n Register with the Corporate Affairs Commission online. It takes about 3 days.\n
\n
\n
\n ","lang":"html"}]},{"id":"php","hint":"Usage","steps":[{"code":"use NDS\\Components\\Accordion;\n\necho Accordion::render([\n 'title' => 'How do I register a business?',\n 'content' => 'Register with the Corporate Affairs Commission online. It takes about 3 days.',\n 'open' => true,\n]);","lang":"php"}]}]"> Accordion

 Copy HTML

 HTML

 ` How do I register a business? Register with the Corporate Affairs Commission online. It takes about 3 days. `

 WordPress

 ` How do I register a business? Register with the Corporate Affairs Commission online. It takes about 3 days. `

 Usage

 `import { Accordion } from "@nigerian-design-system/react" ; { // Toggle hidden on the panel and aria-expanded on the header button }} />`

 Usage

 `use NDS\Components\Accordion; echo Accordion::render([ 'title' => 'How do I register a business?' , 'content' => 'Register with the Corporate Affairs Commission online. It takes about 3 days.' , 'open' => true, ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Use an accordion when content falls into short, parallel sections and most people only need one or
two of them. Headers stay visible; each opens its own panel, and several can be open at once.

#### Use an accordion for

- Many short answers people scan, like an FAQ
- Optional details most people can skip
- Grouping related sections on a long page
#### Don’t use an accordion for

- Content everyone needs to read (use headings)
- Views of equal weight people switch between (use tabs)
- Steps done in order, or legal and critical information

#### States
 One header in four states. Hover and focused keep the closed layout; open shows the content.

#### How do I register a business?

 Register with the Corporate Affairs Commission online. It takes about 3 days.

#### Closed
 The default. Header text and a plus icon.

#### How do I register a business?

 Register with the Corporate Affairs Commission online. It takes about 3 days.

#### Hover
 surface/muted behind the header.

#### How do I register a business?

 Register with the Corporate Affairs Commission online. It takes about 3 days.

#### Focused
 Keyboard focus: a 3px border/focus ring with a 1px gap.

#### How do I register a business?

 Register with the Corporate Affairs Commission online. It takes about 3 days.

#### Open
 A minus icon and the content panel on surface/subtle.

#### Specifications
 The properties of the accordion. The same in HTML, WordPress and React.

 Accordion properties | Property | Type | Possible values | Description |
| title | string | any text | Required. Says what is inside, as a question or a short phrase. |
| open | boolean | false default true | Whether the panel starts open. |
| content | string | any text | Required. Keep it short and link out for long content. |
| headingLevel | number | 2 to 6 | Defaults to 3. Follow the page outline. |

In code, the header is a ` ` with `aria-expanded` and `aria-controls`, inside a heading that fits the page
 outline. The panel uses `hidden` when closed. People can open more than one panel;
 don’t close the others automatically.

#### Tokens
 Accordion tokens and contrast | Part | Token | Contrast on the page |
| Container | surface/canvas · border/subtle · 1px · radius/050 · spacing/150 · 12px | Border is decorative |
| Expand icon (20px) | icon/Plus Small · icon/Minus Small · text/secondary | 6.6:1 |
| Header text | Label/medium · text/primary | 17.6:1 |
| Hover | surface/muted behind the header | 16.4:1 (text) |
| Focus ring | border/focus, 3px, with a 1px surface/canvas gap | 4.5:1 |
| Open panel | surface/subtle · Body/small · text/secondary · spacing/100 · 8px under the header | 6.4:1 |

#### Use cases

#### Do

#### How do I register a business?

 Register with the Corporate Affairs Commission online. It takes about 3 days.

#### What does it cost?

 Fees depend on the business type.

#### How long does it take?

 About 3 working days.

#### Who can apply?

 Anyone who meets the registration requirements.

 Use an accordion for many short, parallel sections people scan, like an FAQ.

#### Don’t

#### Terms and conditions

 By applying you agree to the data use terms. Fees are not refundable.

 Don’t hide what everyone must read, like terms or deadlines. Show it on the page.

#### Layout
 How accordions sit on a page.

 Fills the column The same width as the content around it, on every screen.
 8px between items spacing/100, so a group reads as one set.
 12px inside the header spacing/150 on every side, with the icon at the far edge.
 48px header Well above the 24px minimum target.
 Several can be open Don’t close the others when one opens.

#### Copywriting
 How to write headers and panels.

 Short headers A few words that say what is inside.
 Questions for FAQs “How do I register a business?”
 Front-load the keyword “Fees for registration”, not “Information about the fees”.

 Keep panels short A few sentences or a list. Link out for the rest.

 No instructions Don’t write “Click to expand”. The icon and state say it.

 One style per group All questions, or all short phrases.

#### Examples
 Accordion copywriting examples | Write | Don’t write | Why |
| How do I register a business? | Business registration information | A question people ask. |
| Fees and payment | Click here to see fees | Says what is inside. |
| Documents you need | More information | Specific. |
| Who can apply | WHO CAN APPLY | Sentence case. |
| Opening hours | Hours of operation (expand) | No instructions in the header. |

#### Accessibility
 The header is a button that says whether its panel is open. Colour and icon are never the only
signal.

 Keyboard interaction for accordions | Key | What it does |
| Tab | Moves to the next header. Links in open panels are reached in reading order. |
| Shift+Tab | Moves back. |
| Enter or Space | Opens or closes the panel. |

-
 The header is a button inside a heading, with aria-expanded and aria-controls (WCAG 4.1.2, 1.3.1).
-
 Closed panels use hidden, so their content is skipped until opened (WCAG 1.3.2).
-
 The state is in aria-expanded, not only the plus or minus icon (WCAG 1.4.1).
-
 The 3px focus ring is 4.5:1 and stays on the header after toggling (WCAG 2.4.7, 1.4.11).
-
 The header is 48px tall, above the 24px minimum (WCAG 2.5.8).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WAI-ARIA APG: Accordion pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/) w3.org
- [WCAG 2.2: Name, role, value, 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) w3.org
- [WCAG 2.2: Info and relationships, 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) w3.org
- [NDS Button](/components/button/) This site

---

## card

**Description:** Presents one self-contained item, such as a news story, a service or a report, with a short summary.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `href` | string | false |  |  | false | Clickable cards. The whole card goes here. Leave it out for static cards. |
| `title` | string | false |  |  | false | Says what the item is. Required on clickable cards, where it is the link text. Can be left out for image-led static cards. |
| `body` | string | true |  |  | false | One or two sentences. |
| `caption` | string | false |  |  | false | One line, such as the date. |
| `image` | object | false |  |  | true | src, alt and ratio. ratio is 1:1, 3:4, 4:3, 4:5, 5:4, 9:16 or 16:9 and defaults to 4:3. alt is empty when the image is decorative. |
| `direction` | enum | false | `"vertical"` | `vertical`, `horizontal` | false | horizontal puts the image at the side, for featured items in wide columns. |
| `size` | enum | false | `"small"` | `small`, `large` | false | large has more padding and a larger title and body. |
| `padding` | enum | false | `"padded"` | `padded`, `full-bleed` | false | full-bleed has no fill, border or side padding, so cards line up in a grid. |
| `actions` | array | false |  |  | false | Static cards only: one link, or one or two buttons. Never a link and buttons together. |

#### Canonical HTML Template (`card.html`)

```html
<!--
  NDS Card — canonical markup contract.
  A card is an <article> for one self-contained item: an optional image, an optional caption
  (one line, such as a date), a title, a short body and, on static cards, its own actions.
  Decide first what the card does:
  - Clickable (nds-card--clickable): the whole card is one link. The <a class="nds-card__link">
    sits on the title, so the link text is the title, and CSS stretches it over the whole card.
    Never put buttons or links inside a clickable card.
  - Static: the card isn't clickable and holds its own actions in nds-card__actions: one
    nds-link, or one or two nds-button (secondary first, then tertiary). Never a link and buttons.
  Modifiers: nds-card--horizontal (image at the side, from tablet width up), nds-card--large
  (more padding, larger title and body), nds-card--full-bleed (no fill, border or side padding).
  Image ratio defaults to 4:3; add nds-card__media--1-1, --3-4, --4-5, --5-4, --9-16 or --16-9.
  Images need alt text, or alt="" when they are decorative. Use the heading level that fits the
  page.
-->

<!-- @example clickable -->
<article class="nds-card nds-card--clickable">
  <div class="nds-card__media">
    <img class="nds-card__image" src="{{imageSrc}}" alt="{{imageAlt}}">
  </div>
  <div class="nds-card__content">
    <div class="nds-card__text">
      <p class="nds-card__caption">1 Oct 2026</p>
      <h3 class="nds-card__title"><a class="nds-card__link" href="{{href}}">Nigeria launches its national digital postcode system</a></h3>
      <p class="nds-card__body">Every addressable building gets an 11-character code.</p>
    </div>
  </div>
</article>
<!-- @end -->

<!-- @example static -->
<article class="nds-card nds-card--horizontal nds-card--large">
  <div class="nds-card__media">
    <img class="nds-card__image" src="{{imageSrc}}" alt="{{imageAlt}}">
  </div>
  <div class="nds-card__content">
    <div class="nds-card__text">
      <p class="nds-card__caption">1 Oct 2026</p>
      <h3 class="nds-card__title">Nigeria launches its national digital postcode system</h3>
      <p class="nds-card__body">Every addressable building gets an 11-character code.</p>
    </div>
    <div class="nds-card__actions">
      <button type="button" class="nds-button nds-button--secondary nds-button--md">Read the notice</button>
    </div>
  </div>
</article>
<!-- @end -->

<!-- @example full-bleed -->
<article class="nds-card nds-card--clickable nds-card--full-bleed">
  <div class="nds-card__media">
    <img class="nds-card__image" src="{{imageSrc}}" alt="{{imageAlt}}">
  </div>
  <div class="nds-card__content">
    <div class="nds-card__text">
      <p class="nds-card__caption">1 Oct 2026</p>
      <h3 class="nds-card__title"><a class="nds-card__link" href="{{href}}">Nigeria launches its national digital postcode system</a></h3>
      <p class="nds-card__body">Every addressable building gets an 11-character code.</p>
    </div>
  </div>
</article>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (Use the heading level that fits the page. Write alt text, or leave alt empty if the image is decorative)
```html
<article class="nds-card nds-card--clickable">
  <div class="nds-card__media">
    <img class="nds-card__image" src="/images/news/postcode.jpg" alt="">
  </div>
  <div class="nds-card__content">
    <div class="nds-card__text">
      <p class="nds-card__caption">
        1 Oct 2026
      </p>
      <h3 class="nds-card__title">
        <a class="nds-card__link" href="/news/national-postcode-system">
          Nigeria launches its national digital postcode system
        </a>
      </h3>
      <p class="nds-card__body">
        Every addressable building gets an 11-character code.
      </p>
    </div>
  </div>
</article>
```
#### Platform: wordpress (Usage)
```html
<!-- wp:nds/card {} -->
<article class="nds-card nds-card--clickable">
  <div class="nds-card__media">
    <img class="nds-card__image" src="/images/news/postcode.jpg" alt="">
  </div>
  <div class="nds-card__content">
    <div class="nds-card__text">
      <p class="nds-card__caption">
        1 Oct 2026
      </p>
      <h3 class="nds-card__title">
        <a class="nds-card__link" href="/news/national-postcode-system">
          Nigeria launches its national digital postcode system
        </a>
      </h3>
      <p class="nds-card__body">
        Every addressable building gets an 11-character code.
      </p>
    </div>
  </div>
</article>
<!-- /wp:nds/card -->
```
#### Platform: react (Usage)
```jsx
import { Card } from "@nigerian-design-system/react";

<Card
  href="/news/national-postcode-system"
  caption="1 Oct 2026"
  title="Nigeria launches its national digital postcode system"
  body="Every addressable building gets an 11-character code."
  image={{ src: "/images/news/postcode.jpg", alt: "" }}
/>
```
#### Platform: php (Usage)
```php
use NDS\Components\Card;

echo Card::render([
  'href' => '/news/national-postcode-system',
  'caption' => '1 Oct 2026',
  'title' => 'Nigeria launches its national digital postcode system',
  'body' => 'Every addressable building gets an 11-character code.',
  'image' => ['src' => '/images/news/postcode.jpg', 'alt' => ''],
]);
```

```scss
@mixin focus-ring {
  outline: var(--nds-border-width-thick) solid transparent;
  box-shadow:
    0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
    0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
      var(--nds-color-border-focus);
}

$inner-radius: calc(var(--nds-radius-050) - var(--nds-border-width-thin));

.nds-card {
  position: relative;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: 100%;
  margin: 0;
  border: var(--nds-border-width-thin) solid var(--nds-color-border-subtle);
  border-radius: var(--nds-radius-050);
  background: var(--nds-color-surface-canvas);
  color: var(--nds-color-text-primary);
  transition: background-color 150ms ease;

  &__media {
    flex: none;
    overflow: hidden;
    aspect-ratio: 4 / 3;
    border-radius: $inner-radius $inner-radius 0 0;
    background: var(--nds-color-surface-container);
  }

  &__media--1-1 {
    aspect-ratio: 1 / 1;
  }

  &__media--3-4 {
    aspect-ratio: 3 / 4;
  }

  &__media--4-5 {
    aspect-ratio: 4 / 5;
  }

  &__media--5-4 {
    aspect-ratio: 5 / 4;
  }

  &__media--9-16 {
    aspect-ratio: 9 / 16;
  }

  &__media--16-9 {
    aspect-ratio: 16 / 9;
  }

  &__image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__content {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    justify-content: space-between;
    min-width: 0;
    padding: var(--nds-spacing-200);
  }

  &__text {
    display: flex;
    flex-direction: column;
    gap: var(--nds-spacing-050);
  }

  &__caption {
    margin: 0 0 var(--nds-spacing-050);
    font-size: var(--nds-typography-utility-overline-size);
    font-weight: var(--nds-typography-utility-overline-weight);
    line-height: var(--nds-typography-utility-overline-line-height);
    letter-spacing: var(--nds-typography-utility-overline-letter-spacing);
    text-transform: uppercase;
    color: var(--nds-color-text-secondary);
  }

  &__title {
    margin: 0;
    font-size: var(--nds-typography-title-small-size);
    font-weight: var(--nds-typography-weight-semibold);
    line-height: var(--nds-typography-title-small-line-height);
    letter-spacing: var(--nds-typography-title-small-letter-spacing);
    color: var(--nds-color-text-primary);
    overflow-wrap: anywhere;
  }

  &__link {
    color: inherit;
    text-decoration: none;

    // Stretches the title link over the whole card, border included.
    &::after {
      content: '';
      position: absolute;
      inset: calc(-1 * var(--nds-border-width-thin));
      border-radius: var(--nds-radius-050);
    }

    &:focus {
      outline: none;
    }

    &:focus-visible::after {
      @include focus-ring;
    }
  }

  &__body {
    margin: 0;
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
    color: var(--nds-color-text-secondary);
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: var(--nds-spacing-150);
    padding-top: var(--nds-spacing-200);
  }

  &--clickable:hover {
    background: var(--nds-color-surface-muted);
  }

  &--clickable:hover &__link {
    text-decoration: underline;
    text-decoration-thickness: var(--nds-border-width-thin);
  }

  &--large &__content {
    padding: var(--nds-spacing-400);
  }

  &--large &__title {
    font-size: var(--nds-typography-title-medium-size);
    line-height: var(--nds-typography-title-medium-line-height);
    letter-spacing: var(--nds-typography-title-medium-letter-spacing);
  }

  &--large &__body {
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
  }

  &--full-bleed {
    border-color: transparent;
    border-radius: 0;
    background: transparent;
  }

  &--full-bleed:hover {
    background: transparent;
  }

  &--full-bleed &__media {
    margin-bottom: var(--nds-spacing-200);
    border-radius: 0;
  }

  &--full-bleed &__content {
    padding: 0;
  }

  @media (min-width: 40rem) {
    &--horizontal {
      flex-direction: row;
    }

    &--horizontal &__media {
      flex: 0 0 45%;
      border-radius: $inner-radius 0 0 $inner-radius;
    }

    &--horizontal#{&}--full-bleed &__media {
      margin: 0 var(--nds-spacing-300) 0 0;
      border-radius: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Card

# Card
 Presents one self-contained item, such as a news story, a service or a report, with a short summary.

 Added 11 Nov 2026 · New

#### Live example

 Card
Reset

 1 Oct 2026

#### Nigeria launches its national digital postcode system

 Every addressable building gets an 11-character code.

 Controls
Reset

 | Property | Control | What it does |
| Interaction | Clickable Select an option Clickable Static | Clickable: the whole card is one link. Static: the card holds its own actions. |
| Direction | Vertical Select an option Vertical Horizontal | Horizontal puts the image at the side, for featured items in wide columns. |
| Padding | With padding Select an option With padding Full bleed | Full bleed: no fill, border or side padding, so cards line up in a grid. |

 \n \n \n
\n \n \n \n 1 Oct 2026\n

\n
#### \n \n Nigeria launches its national digital postcode system\n \n
\n \n Every addressable building gets an 11-character code.\n

\n
\n
\n ","lang":"html"}]},{"id":"wordpress","hint":"Usage","steps":[{"code":" \n \n \n \n
\n \n \n \n 1 Oct 2026\n

\n
#### \n \n Nigeria launches its national digital postcode system\n \n
\n \n Every addressable building gets an 11-character code.\n

\n
\n
\n \n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { Card } from \"@nigerian-design-system/react\";\n\n ","lang":"jsx"}]},{"id":"php","hint":"Usage","steps":[{"code":"use NDS\\Components\\Card;\n\necho Card::render([\n 'href' => '/news/national-postcode-system',\n 'caption' => '1 Oct 2026',\n 'title' => 'Nigeria launches its national digital postcode system',\n 'body' => 'Every addressable building gets an 11-character code.',\n 'image' => ['src' => '/images/news/postcode.jpg', 'alt' => ''],\n]);","lang":"php"}]}]"> Card

 Copy HTML

 Use the heading level that fits the page. Write alt text, or leave alt empty if the image is decorative

 ` 1 Oct 2026 Nigeria launches its national digital postcode system Every addressable building gets an 11-character code. `

 Usage

 ` 1 Oct 2026 Nigeria launches its national digital postcode system Every addressable building gets an 11-character code. `

 Usage

 `import { Card } from "@nigerian-design-system/react" ; `

 Usage

 `use NDS\Components\Card; echo Card::render([ 'href' => '/news/national-postcode-system' , 'caption' => '1 Oct 2026' , 'title' => 'Nigeria launches its national digital postcode system' , 'body' => 'Every addressable building gets an 11-character code.' , 'image' => [ 'src' => '/images/news/postcode.jpg' , 'alt' => '' ], ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 A card presents one self-contained item with an optional image, a caption, a title, a short summary and actions. Decide first what the card does: a clickable card is one link, a static card holds its own actions.

#### Use a card for

- One item with a title and a short summary
- A set of items people scan and choose from
- Featured items on a homepage or listing
#### Don’t use a card for

- Long lists people compare or sort (use a table)
- Short, urgent messages (use an alert)
- A person (use the person card)

#### Examples
 One component with four choices: Interaction, Direction, Size and Padding. These are the three you will use most.

 1 Oct 2026

#### Nigeria launches its national digital postcode system

 Every addressable building gets an 11-character code.

#### Clickable
 The whole card is one link. Hover underlines the title and tints the card. No buttons or links inside.

 1 Oct 2026

#### Nigeria launches its national digital postcode system

 Every addressable building gets an 11-character code.

 Read the notice

#### Static
 Holds its own actions: one link, or one or two buttons. The card itself isn’t clickable. Horizontal suits featured items in wide columns.

 1 Oct 2026

#### Nigeria launches its national digital postcode system

 Every addressable building gets an 11-character code.

#### Full bleed
 No fill, border or side padding, so cards sit cleanly in a grid.

#### Specifications
 The properties of the card. The same in HTML and React.

 Card properties | Property | Type | Possible values | Description |
| href | string | URL | Clickable cards. The whole card goes here. Leave it out for static cards. |
| title | string | text | Says what the item is. Can be left out for image-led cards. |
| body | string | text | Required. One or two sentences. |
| caption | string | text | Optional. One line, such as the date. |
| image | object | src alt ratio | Optional. ratio: 1:1, 3:4, 4:3, 4:5, 5:4, 9:16 or 16:9. |
| direction | string | "vertical" "horizontal" | Optional. Defaults to "vertical". |
| size | string | "small" "large" | Optional. Defaults to "small". |
| padding | string | "padded" "full-bleed" | Optional. Defaults to "padded". |
| actions | array | a link, or 1–2 buttons | Static cards only. Never a link and buttons together. |

In code, a card is an ` `. On a clickable card, the link sits on the title
 and is stretched over the whole card with CSS, so the link text is the title, not the whole card. A
 static card holds its own link or buttons. Images need alt text, or `alt=""` if
 they are decorative. Never put buttons or links inside a clickable card.

#### Tokens
 Card tokens and contrast | Part | Token | Contrast on the page |
| Card | surface/canvas · 1px border/subtle (border/width/thin) · radius/050 | — |
| Image | nds-image, placeholder surface/container | — |
| Caption | Utility/overline (12px) · text/secondary | 6.6:1 |
| Title | Title/small (18px); Title/medium on large · text/primary | 17.6:1 |
| Body | Body/small (14px); Body/medium on large · text/secondary | 6.6:1 |
| Padding | spacing/200 (small) · spacing/400 (large) · none on full bleed | — |
| Hover and focus | surface/muted tint · title underlined · 3px focus ring | — |

#### Use cases

#### Do

 1 Oct 2026

#### Nigeria launches its national digital postcode system

 Every addressable building gets an 11-character code.

 Make the whole card one link to one place. The title is the link text.

#### Don’t

 1 Oct 2026

#### Nigeria launches its national digital postcode system

 Every addressable building gets an 11-character code.

 Read the notice

 Don’t put buttons or links inside a clickable card, or mix a link with buttons. A static card holds one link, or one or two buttons.

#### Layout
 How cards fit into a page.

 Fills its column 360px and 480px are default widths only.
 One link, or its own actions A clickable card is one link. A static card holds its own actions. Never mix the two.

 Horizontal for featured items In wide columns. The image fills the height and is cropped to fit.

 Actions only on wide cards About 480px or more. Narrower cards are clickable, or stack vertically.

 Full bleed in grids No fill, border or side padding, so cards line up cleanly.

#### Copywriting
 How to write a card.

 The title says what it is “Register a business name”, not “Learn more”.

 One or two sentences The body summarises. It doesn’t hold the whole article.

 Caption is one line A date or a type: “1 Oct 2026”.
 Name the action “Apply”, “Read the report”, not “Click here”.
 Describe the image Write alt text, or leave alt empty if it’s decorative.

 Keep a set alike The same parts in the same order across a grid.

#### Examples
 Card copywriting examples | Write | Don’t write | Why |
| Register a business name | Learn more | The title is the link text. |
| Read the report | Click here | Say where the action goes. |
| 1 Oct 2026 | Posted on Wednesday the 1st of October | One short line. |
| Every addressable building gets a code. | The full article | A card summarises. |
| Apply · Details | Apply · Details · Share · Save | One or two actions at most. |

#### Accessibility
 A clickable card is one link, named by its title. On a static card, people reach each action in turn with the keyboard.

 Keyboard interaction for cards | Key | What it does |
| Tab | Moves to the card’s link (clickable) or to each of its actions (static). |
| Shift + Tab | Moves back. |
| Enter | Follows the link, or activates the button. |

-
 A clickable card has one link, named by its title, so screen readers don’t read the whole card as the link (WCAG 2.4.4).
-
 There are no buttons or links inside a clickable card (WCAG 4.1.2).
-
 Images have alt text, or alt="" when they are decorative (WCAG 1.1.1).
-
 Hover isn’t the only cue: the title underlines, and focus shows a 3px ring (WCAG 1.4.1, 2.4.7).
-
 Title 17.6:1; caption and body 6.6:1 on surface/canvas (WCAG 1.4.3).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Understanding 2.4.4 Link purpose (in context)](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html) w3.org
- [WCAG 2.2: Understanding 1.1.1 Non-text content](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html) w3.org
- [NHS digital service manual: Card](https://service-manual.nhs.uk/design-system/components/card) service-manual.nhs.uk
- [NDS Meet the leadership (person card)](/patterns/meet-the-leadership/) This site

---

## contact-block

**Description:** The organisation’s email, phone, address and opening hours in one accessible block for a contact page or footer.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `heading` | string | false | `"Contact us"` |  | false | Optional section heading. Use the right heading level for the page. |
| `type` | string | false | `"full"` |  | false | full shows row labels and Lg links; compact hides labels visually and uses Md links. |

#### Canonical HTML Template (`contact-block.html`)

```html
<!--
  NDS Contact block — canonical markup contract.
  Agency email, phone, address and opening hours. Wrap in <address> inside a contact section or footer.
  Design (01 Library – Foundations, approved):
  - NDS docs: https://www.figma.com/design/y1z07EWwEqlBOcsh5jcBWo/NDS-Website?node-id=538-137352
  - Library component: Contact Block (538:126191)
-->

<!-- @example full -->
<address class="nds-contact-block nds-contact-block--full">
  <h2 class="nds-contact-block__heading">{{heading}}</h2>
  <div class="nds-contact-block__items">
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-mail"></use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label">Email</p>
        <a class="nds-link nds-link--lg" href="mailto:info@fmic.gov.ng">info@fmic.gov.ng</a>
      </div>
    </div>
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-phone"></use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label">Phone</p>
        <a class="nds-link nds-link--lg" href="tel:+2348001234567">0800 123 4567</a>
      </div>
    </div>
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-map-pin"></use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label">Offices</p>
        <div class="nds-contact-item__entries">
          <div class="nds-contact-item__entry">
            <p class="nds-contact-item__entry-region">Federal Capital Territory</p>
            <p class="nds-contact-item__entry-text">
              Federal Secretariat, Phase 1<br />
              Shehu Shagari Way, Abuja
            </p>
          </div>
          <div class="nds-contact-item__entry">
            <p class="nds-contact-item__entry-region">Lagos</p>
            <p class="nds-contact-item__entry-text">
              Alausa Secretariat, Block 5<br />
              Ikeja
            </p>
          </div>
          <div class="nds-contact-item__entry">
            <p class="nds-contact-item__entry-region">Kano</p>
            <p class="nds-contact-item__entry-text">
              Audu Bako Secretariat<br />
              Kano
            </p>
          </div>
        </div>
      </div>
    </div>
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-clock"></use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label">Opening hours</p>
        <p class="nds-contact-item__text">
          Monday to Friday, 8am to 4pm<br />
          Closed on public holidays
        </p>
      </div>
    </div>
  </div>
</address>
<!-- @end -->

<!-- @example compact -->
<address class="nds-contact-block nds-contact-block--compact">
  <h2 class="nds-contact-block__heading">{{heading}}</h2>
  <div class="nds-contact-block__items">
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-mail"></use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label nds-sr-only">Email</p>
        <a class="nds-link nds-link--md" href="mailto:info@fmic.gov.ng">info@fmic.gov.ng</a>
      </div>
    </div>
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-phone"></use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label nds-sr-only">Phone</p>
        <a class="nds-link nds-link--md" href="tel:+2348001234567">0800 123 4567</a>
      </div>
    </div>
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-map-pin"></use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label nds-sr-only">Address</p>
        <div class="nds-contact-item__entries">
          <div class="nds-contact-item__entry">
            <p class="nds-contact-item__entry-region">Federal Capital Territory</p>
            <p class="nds-contact-item__entry-text">
              Federal Secretariat, Phase 1<br />
              Shehu Shagari Way, Abuja
            </p>
          </div>
        </div>
      </div>
    </div>
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-clock"></use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label nds-sr-only">Opening hours</p>
        <p class="nds-contact-item__text">
          Monday to Friday, 8am to 4pm<br />
          Closed on public holidays
        </p>
      </div>
    </div>
  </div>
</address>
<!-- @end -->

<!-- @example multi-phone -->
<address class="nds-contact-block nds-contact-block--full">
  <h2 class="nds-contact-block__heading">{{heading}}</h2>
  <div class="nds-contact-block__items">
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-phone"></use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label">Phone</p>
        <p class="nds-contact-item__text">
          <a class="nds-link nds-link--lg" href="tel:+2348001234567">0800 123 4567</a>,
          <a class="nds-link nds-link--lg" href="tel:+2348007654321">0800 765 4321</a>,
          <a class="nds-link nds-link--lg" href="tel:+2348002223333">0800 222 3333</a>
        </p>
      </div>
    </div>
  </div>
</address>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (Wrap in a contact section or footer landmark)
```html
<address class="nds-contact-block nds-contact-block--full">
  <h2 class="nds-contact-block__heading">
    Contact us
  </h2>
  <div class="nds-contact-block__items">
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-mail">
          </use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label">
          Email
        </p>
        <a class="nds-link nds-link--lg" href="mailto:info@fmcide.gov.ng">
          info@fmcide.gov.ng
        </a>
      </div>
    </div>
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-phone">
          </use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label">
          Phone
        </p>
        <a class="nds-link nds-link--lg" href="tel:+2348001234567">
          0800 123 4567
        </a>
      </div>
    </div>
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-map-pin">
          </use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label">
          Offices
        </p>
        <div class="nds-contact-item__entries">
          <div class="nds-contact-item__entry">
            <p class="nds-contact-item__entry-region">
              Federal Capital Territory
            </p>
            <p class="nds-contact-item__entry-text">
              Federal Secretariat, Phase 1
              <br />
              Shehu Shagari Way, Abuja
            </p>
          </div>
          <div class="nds-contact-item__entry">
            <p class="nds-contact-item__entry-region">
              Lagos
            </p>
            <p class="nds-contact-item__entry-text">
              Alausa Secretariat, Block 5
              <br />
              Ikeja
            </p>
          </div>
          <div class="nds-contact-item__entry">
            <p class="nds-contact-item__entry-region">
              Kano
            </p>
            <p class="nds-contact-item__entry-text">
              Audu Bako Secretariat
              <br />
              Kano
            </p>
          </div>
        </div>
      </div>
    </div>
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-clock">
          </use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label">
          Opening hours
        </p>
        <p class="nds-contact-item__text">
          Monday to Friday, 8am to 4pm
          <br />
          Closed on public holidays
        </p>
      </div>
    </div>
  </div>
</address>
```
#### Platform: wordpress (Usage)
```html
<!-- wp:nds/contact-block {} -->
<address class="nds-contact-block nds-contact-block--full">
  <h2 class="nds-contact-block__heading">
    Contact us
  </h2>
  <div class="nds-contact-block__items">
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-mail">
          </use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label">
          Email
        </p>
        <a class="nds-link nds-link--lg" href="mailto:info@fmcide.gov.ng">
          info@fmcide.gov.ng
        </a>
      </div>
    </div>
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-phone">
          </use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label">
          Phone
        </p>
        <a class="nds-link nds-link--lg" href="tel:+2348001234567">
          0800 123 4567
        </a>
      </div>
    </div>
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-map-pin">
          </use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label">
          Offices
        </p>
        <div class="nds-contact-item__entries">
          <div class="nds-contact-item__entry">
            <p class="nds-contact-item__entry-region">
              Federal Capital Territory
            </p>
            <p class="nds-contact-item__entry-text">
              Federal Secretariat, Phase 1
              <br />
              Shehu Shagari Way, Abuja
            </p>
          </div>
          <div class="nds-contact-item__entry">
            <p class="nds-contact-item__entry-region">
              Lagos
            </p>
            <p class="nds-contact-item__entry-text">
              Alausa Secretariat, Block 5
              <br />
              Ikeja
            </p>
          </div>
          <div class="nds-contact-item__entry">
            <p class="nds-contact-item__entry-region">
              Kano
            </p>
            <p class="nds-contact-item__entry-text">
              Audu Bako Secretariat
              <br />
              Kano
            </p>
          </div>
        </div>
      </div>
    </div>
    <div class="nds-contact-item">
      <div class="nds-contact-item__icon" aria-hidden="true">
        <svg class="nds-contact-item__icon-svg" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-clock">
          </use>
        </svg>
      </div>
      <div class="nds-contact-item__body">
        <p class="nds-contact-item__label">
          Opening hours
        </p>
        <p class="nds-contact-item__text">
          Monday to Friday, 8am to 4pm
          <br />
          Closed on public holidays
        </p>
      </div>
    </div>
  </div>
</address>
<!-- /wp:nds/contact-block -->
```
#### Platform: react (Usage)
```jsx
import { ContactBlock } from "@nigerian-design-system/react";

<ContactBlock
  heading="Contact us"
/>
```
#### Platform: php (Usage)
```php
use NDS\Components\ContactBlock;

echo ContactBlock::render([
  'heading' => 'Contact us',
]);
```

```scss
.nds-contact-block {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--nds-spacing-300);
  width: 100%;
  max-width: 100%;
  margin: 0;
  font-style: normal;
  color: var(--nds-color-text-primary);

  &--full {
    max-width: 25rem;
  }

  &--compact {
    max-width: 20rem;
  }

  &--excerpt {
    max-width: 22.6875rem;
  }

  &__heading {
    margin: 0;
    width: 100%;
    font-size: var(--nds-typography-title-medium-size);
    font-weight: var(--nds-typography-title-medium-weight);
    line-height: var(--nds-typography-title-medium-line-height);
    letter-spacing: var(--nds-typography-title-medium-letter-spacing);
    color: var(--nds-color-text-primary);
    overflow-wrap: anywhere;
  }

  &__items {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--nds-spacing-200);
    width: 100%;
  }
}

.nds-contact-item {
  box-sizing: border-box;
  display: flex;
  align-items: flex-start;
  gap: var(--nds-spacing-150);
  width: 100%;

  &__icon {
    flex-shrink: 0;
    display: flex;
    align-items: flex-start;
    color: var(--nds-color-text-primary);
  }

  &__icon-svg {
    display: block;
    width: var(--nds-size-icon-sm);
    height: var(--nds-size-icon-sm);
    fill: currentColor;
  }

  &__body {
    display: flex;
    flex: 1 1 0;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--nds-spacing-050);
    min-width: 0;
    overflow-wrap: anywhere;

    &:has(.nds-contact-item__entries) {
      gap: var(--nds-spacing-150);
    }
  }

  &__label {
    margin: 0;
    width: 100%;
    font-size: var(--nds-typography-label-medium-emphasized-size);
    font-weight: var(--nds-typography-label-medium-emphasized-weight);
    line-height: var(--nds-typography-label-medium-emphasized-line-height);
    letter-spacing: var(--nds-typography-label-medium-emphasized-letter-spacing);
    color: var(--nds-color-text-secondary);
  }

  &__text {
    margin: 0;
    width: 100%;
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
    color: var(--nds-color-text-primary);

    .nds-link {
      display: inline;
    }
  }

  &__links {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--nds-spacing-050);
    width: 100%;
  }

  &__entries {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
    gap: 0;
  }

  &__entry {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--nds-spacing-025);
    width: 100%;
    padding-block: var(--nds-spacing-150);
    border-bottom: var(--nds-border-width-thin) solid var(--nds-color-border-subtle);

    &:first-child {
      padding-top: 0;
    }

    &:last-child {
      padding-bottom: 0;
      border-bottom: none;
    }
  }

  &__entry-region {
    margin: 0;
    width: 100%;
    font-size: var(--nds-typography-label-medium-size);
    font-weight: var(--nds-typography-weight-regular);
    line-height: var(--nds-typography-label-medium-line-height);
    letter-spacing: var(--nds-typography-label-medium-letter-spacing);
    color: var(--nds-color-text-secondary);
  }

  &__entry:first-child &__entry-region {
    font-size: var(--nds-typography-label-small-size);
    line-height: var(--nds-typography-label-small-line-height);
    letter-spacing: var(--nds-typography-label-small-letter-spacing);
  }

  &__entry-text {
    margin: 0;
    width: 100%;
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
    color: var(--nds-color-text-primary);
  }
}

.nds-contact-block--compact {
  gap: var(--nds-spacing-200);

  .nds-contact-block__heading {
    font-size: var(--nds-typography-title-small-size);
    font-weight: var(--nds-typography-title-small-weight);
    line-height: var(--nds-typography-title-small-line-height);
    letter-spacing: var(--nds-typography-title-small-letter-spacing);
  }

  .nds-contact-block__items {
    gap: var(--nds-spacing-150);
  }

  .nds-contact-item {
    gap: var(--nds-spacing-100);
  }

  .nds-contact-item__text,
  .nds-contact-item__entry-text {
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  .nds-contact-item__body:not(:has(.nds-contact-item__entries)) {
    gap: var(--nds-spacing-050);
  }

  &:not(.nds-contact-block--show-labels) .nds-contact-item__body {
    gap: 0;
  }
}

.nds-contact-block--excerpt-regions-medium {
  .nds-contact-item__entry:first-child .nds-contact-item__entry-region {
    font-size: var(--nds-typography-label-medium-size);
    line-height: var(--nds-typography-label-medium-line-height);
    letter-spacing: var(--nds-typography-label-medium-letter-spacing);
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Contact block

# Contact block
 The organisation’s email, phone, address and opening hours in one place, so people can get in touch
without hunting through the site. Full for a contact page, Compact for a footer or sidebar.

 Updated 6 November 2026

#### Live example

 Contact block
Reset

#### Contact us

 Email

 [info@fmcide.gov.ng](mailto:info@fmcide.gov.ng)

 Phone

 [0800 123 4567](tel:+2348001234567)

 Offices

 Federal Capital Territory

 Federal Secretariat, Phase 1

 Shehu Shagari Way, Abuja

 Lagos

 Alausa Secretariat, Block 5

 Ikeja

 Kano

 Audu Bako Secretariat

 Kano

 Opening hours

 Monday to Friday, 8am to 4pm

 Closed on public holidays

 Controls
Reset

 | Property | Control | What it does |
| Type | Full Select an option Full Compact | Full or Compact |
| Heading | | “Contact us” by default |
| Show heading | On Off | Turn off when the page already has one |

 \n
#### \n Contact us\n
\n \n \n \n \n
\n \n \n Email\n

\n \n info@fmcide.gov.ng\n \n
\n
\n \n \n \n
\n \n \n Phone\n

\n \n 0800 123 4567\n \n
\n
\n \n \n \n
\n \n \n Offices\n

\n \n \n \n Federal Capital Territory\n

\n \n Federal Secretariat, Phase 1\n
\n Shehu Shagari Way, Abuja\n

\n
\n \n \n Lagos\n

\n \n Alausa Secretariat, Block 5\n
\n Ikeja\n

\n
\n \n \n Kano\n

\n \n Audu Bako Secretariat\n
\n Kano\n

\n
\n
\n
\n
\n \n \n \n
\n \n \n Opening hours\n

\n \n Monday to Friday, 8am to 4pm\n
\n Closed on public holidays\n

\n
\n
\n
\n ","lang":"html"}]},{"id":"wordpress","hint":"Usage","steps":[{"code":" \n \n
#### \n Contact us\n
\n \n \n \n \n
\n \n \n Email\n

\n \n info@fmcide.gov.ng\n \n
\n
\n \n \n \n
\n \n \n Phone\n

\n \n 0800 123 4567\n \n
\n
\n \n \n \n
\n \n \n Offices\n

\n \n \n \n Federal Capital Territory\n

\n \n Federal Secretariat, Phase 1\n
\n Shehu Shagari Way, Abuja\n

\n
\n \n \n Lagos\n

\n \n Alausa Secretariat, Block 5\n
\n Ikeja\n

\n
\n \n \n Kano\n

\n \n Audu Bako Secretariat\n
\n Kano\n

\n
\n
\n
\n
\n \n \n \n
\n \n \n Opening hours\n

\n \n Monday to Friday, 8am to 4pm\n
\n Closed on public holidays\n

\n
\n
\n
\n \n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { ContactBlock } from \"@nigerian-design-system/react\";\n\n ","lang":"jsx"}]},{"id":"php","hint":"Usage","steps":[{"code":"use NDS\\Components\\ContactBlock;\n\necho ContactBlock::render([\n 'heading' => 'Contact us',\n]);","lang":"php"}]}]"> Contact block

 Copy HTML

 Wrap in a contact section or footer landmark

 ` Contact us Email info@fmcide.gov.ng Phone 0800 123 4567 Offices Federal Capital Territory Federal Secretariat, Phase 1 Shehu Shagari Way, Abuja Lagos Alausa Secretariat, Block 5 Ikeja Kano Audu Bako Secretariat Kano Opening hours Monday to Friday, 8am to 4pm Closed on public holidays `

 Usage

 ` Contact us Email info@fmcide.gov.ng Phone 0800 123 4567 Offices Federal Capital Territory Federal Secretariat, Phase 1 Shehu Shagari Way, Abuja Lagos Alausa Secretariat, Block 5 Ikeja Kano Audu Bako Secretariat Kano Opening hours Monday to Friday, 8am to 4pm Closed on public holidays `

 Usage

 `import { ContactBlock } from "@nigerian-design-system/react" ; `

 Usage

 `use NDS\Components\ContactBlock; echo ContactBlock::render([ 'heading' => 'Contact us' , ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Use a contact block wherever people need the organisation’s own contact details: a contact page, an
about page, a service page, and every page footer. Keep the same details everywhere.

#### Use a contact block for

- A contact, about or service page (Full)
- Every page footer (Compact)
- Up to 3 numbers or offices under one label
#### Don’t use a contact block for

- A contact form (put the block beside it)
- A person’s details (this block is for an office)
- More than 3 offices (link to a table of offices)

#### Types
 Full for a contact page; Compact for a footer or sidebar, with the labels visually hidden. Each line
can hold one value or up to 3.

#### Contact us

 Email

 info@fmcide.gov.ng

 Phone

 0800 123 4567

 Offices

 Federal Capital Territory

 Federal Secretariat, Phase 1

 Shehu Shagari Way, Abuja

 Lagos

 Alausa Secretariat, Block 5

 Ikeja

 Kano

 Audu Bako Secretariat

 Kano

 Opening hours

 Monday to Friday, 8am to 4pm

 Closed on public holidays

#### Full
 A heading, then email, phone, address and opening hours, each with an icon and a label.

#### Contact us

 Email

 info@fmcide.gov.ng

 Phone

 0800 123 4567, 0800 765 4321, 0800 222 3333

 Address

 Federal Capital Territory

 Federal Secretariat, Phase 1

 Shehu Shagari Way, Abuja

 Opening hours

 Monday to Friday, 8am to 4pm

 Closed on public holidays

#### Compact
 The same four lines with labels hidden, for a footer or sidebar.

 Offices

 Federal Capital Territory

 Federal Secretariat, Phase 1

 Shehu Shagari Way, Abuja

 Lagos

 Alausa Secretariat, Block 5

 Ikeja

 Kano

 Audu Bako Secretariat

 Kano

#### Several offices
 Each office has its state as a label, with a divider between them.

 Phone

 0800 123 4567, 0800 765 4321, 0800 222 3333

#### Several numbers
 Up to 3 numbers on one line, under one label that says what they're for.

#### Specifications
 The properties of the contact block. The same in HTML, WordPress and React.

 Contact block properties | Property | Type | Possible values | Description |
| heading | string | any text | Optional. “Contact us” by default. Use the right heading level for the page. |
| type | string | full default compact | Compact hides the labels visually; they stay for screen readers. |
| email · phone | string | any text | Shown as links. Up to 3 phone numbers, each its own tel: link. |
| address · hours | string | any text | Up to 3 addresses. Opening hours in plain days and times. |

Use an ` ` tag inside the page’s contact section or the footer. Email and phone
 must be links with `mailto:` and `tel:`; phone `href` values use
 digits only. Icons are decorative (`aria-hidden`). On compact, keep labels as visually hidden
 text so each line is still named.

#### Tokens
 Contact block tokens and contrast | Part | Token | Contrast on the page |
| Block | surface/canvas · spacing/200 between lines · border/subtle between offices | Dividers are decorative |
| Value text | Body/medium · text/primary | 17.6:1 |
| Labels and hours | text/secondary | 6.6:1 |
| Email and phone | nds-link, underlined | 5.6:1 (visited 6.6:1, flagged on nds-link) |
| Icons | icon/Mail · Phone · Map Pin · Clock, 20px, text/primary, decorative | 17.6:1 |
| In the footer | Compact on surface/subtle | 6.4:1 (icons) |

#### Use cases

#### Do

#### Contact us

 Email

 info@fmcide.gov.ng

 Phone

 0800 123 4567, 0800 765 4321, 0800 222 3333

 Address

 Federal Capital Territory

 Federal Secretariat, Phase 1

 Shehu Shagari Way, Abuja

 Opening hours

 Monday to Friday, 8am to 4pm

 Closed on public holidays

 Keep the same details in the footer and on the contact page.

#### Don’t

 Email

 Email us

 Don’t write “Click here” or “Email us” as the link text. Show the address or number.

#### Layout
 How a contact block sits on a page.

 Natural width on desktop Full is 400px; Compact is 320px. Lines wrap; content is never cut off.
 Full width on mobile The block fills the column on small screens.
 Up to 3 per line Phone numbers and emails sit on one line, separated by commas. Addresses stack with 8px between them.
 Several offices Each office has its state as a label. Put a divider between offices.
 More than 3 Too many for one block. Link to a dedicated page or a table of offices.

#### Copywriting
 How to write contact details.

 Email One shared inbox someone reads, in full and lower case: [info@fmcide.gov.ng](mailto:info@fmcide.gov.ng).

 Phone Group the digits the way people read them: 0800 123 4567.

 Toll free and abroad Say if it’s toll free, and add +234 for people calling from abroad.

 Address One line per part, ending with the city.
 Opening hours “Monday to Friday, 8am to 4pm”.
 Exceptions “Closed on public holidays”, on its own line.

#### Examples
 Contact block copywriting examples | Write | Don’t write | Why |
| info@fmcide.gov.ng | Email us | Shows the address. |
| 0800 123 4567 | 08001234567 | Grouped for reading. |
| Monday to Friday, 8am to 4pm | Mon–Fri 0800–1600 | Plain words. |
| Visiting addresses | Addresses | Says what they’re for. |
| Closed on public holidays | See website | Says when it’s closed. |

#### Accessibility
 Meaning never relies on colour alone: links are underlined, and each line is named by its label, or
by hidden label text in Compact.

 Keyboard interaction for contact links | Key | What it does |
| Tab | Email, then phone, in the order shown. Address and hours are read but not focusable. |
| Shift + Tab | Moves back. |
| Enter or Space | Opens the mail app on email. On a phone, a number starts the call. |

-
 The block is an <address> element so screen readers read it as contact text (WCAG 1.3.1).
-
 Links show the address or phone number itself so they make sense out of context (WCAG 2.4.4).
-
 Icons are decorative with aria-hidden. Labels carry the meaning (WCAG 1.1.1).
-
 Compact keeps labels as visually hidden text so each line is still named (WCAG 1.3.1).
-
 Text contrast is 17.6:1. Label contrast is 6.6:1. Visited links are 6.6:1 (flagged on nds-link) (WCAG 1.4.3).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [NDS Link](/components/link/) This site
- [WCAG 2.2: Link Purpose (In Context), 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html) w3.org
- [NDS Contact block (Figma)](https://www.figma.com/design/y1z07EWwEqlBOcsh5jcBWo/NDS-Website?node-id=538-137352&m=dev) figma.com

---

## cookie-banner

**Description:** Asks people to accept or reject non-essential cookies before anything is stored.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `title` | string | false |  |  | false | Optional. One line. Defaults to “We use cookies to improve this website”. |
| `messageLead` | string | false |  |  | false | Body text before the Privacy Policy link. |
| `privacyHref` | string | true |  |  | false | Required. Where the Privacy Policy link goes. |
| `privacyLinkText` | string | false |  |  | false | Link label. Defaults to “Privacy Policy”. |
| `messageTail` | string | false |  |  | false | Text after the link, usually a full stop. |
| `acceptLabel` | string | false |  |  | false | Accept button label. Defaults to “Accept”. |
| `rejectLabel` | string | false |  |  | false | Reject button label. Defaults to “Reject”. |
| `placement` | enum | false | `"bottom-right"` | `bottom-right`, `bottom-left` | false | Page corner. Default bottom-right (fixed). Use class nds-cookie--bottom-left for bottom-left. Docs demos centre the banner for viewing only. |

#### Canonical HTML Template (`cookie-banner.html`)

```html
<!--
  NDS Cookie banner — canonical markup contract.
  Labelled region (not a modal): section[aria-labelledby] pointing at the title id.
  Accept: nds-button--secondary md · Reject: nds-button--tertiary md.
  Privacy Policy: nds-link md, status/info colour.
  Default placement: fixed bottom-right (styles). Optional: class="nds-cookie nds-cookie--bottom-left".
  Docs demos centre the banner for viewing only — that centring is not exported.
-->

<!-- @example default -->
<section class="nds-cookie" aria-labelledby="cookie-title">
  <div class="nds-cookie__frame">
    <div class="nds-cookie__strip" aria-hidden="true"></div>
    <div class="nds-cookie__panel">
      <div class="nds-cookie__inner">
        <div class="nds-cookie__content">
          <h2 class="nds-cookie__title" id="cookie-title">{{title}}</h2>
          <p class="nds-cookie__message">
            <span class="nds-cookie__message-lead">{{messageLead}}</span><a class="nds-link nds-link--md" href="{{privacyHref}}">{{privacyLinkText}}</a><span class="nds-cookie__message-tail">{{messageTail}}</span>
          </p>
        </div>
        <div class="nds-cookie__actions">
          <button type="button" class="nds-button nds-button--secondary nds-button--md">{{acceptLabel}}</button>
          <button type="button" class="nds-button nds-button--tertiary nds-button--md">{{rejectLabel}}</button>
        </div>
      </div>
    </div>
  </div>
</section>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (HTML)
```html
<section class="nds-cookie" aria-labelledby="cookie-title">
  <div class="nds-cookie__frame">
    <div class="nds-cookie__strip" aria-hidden="true">
    </div>
    <div class="nds-cookie__panel">
      <div class="nds-cookie__inner">
        <div class="nds-cookie__content">
          <h2 class="nds-cookie__title" id="cookie-title">
            We use cookies to improve this website
          </h2>
          <p class="nds-cookie__message">
            <span class="nds-cookie__message-lead">
              We’d like to use cookies to understand how people use this site and improve it. You can accept or reject them. Read our&nbsp;
            </span>
            <a class="nds-link nds-link--md" href="/privacy">
              Privacy Policy
            </a>
            <span class="nds-cookie__message-tail">
              .
            </span>
          </p>
        </div>
        <div class="nds-cookie__actions">
          <button type="button" class="nds-button nds-button--secondary nds-button--md">
            Accept
          </button>
          <button type="button" class="nds-button nds-button--tertiary nds-button--md">
            Reject
          </button>
        </div>
      </div>
    </div>
  </div>
</section>
```
#### Platform: react (Usage)
```jsx
import { CookieBanner } from "@nigerian-design-system/react";

<CookieBanner
  privacyHref="/privacy"
/>
```
#### Platform: wordpress (Block)
```html
<!-- wp:nds/cookie {} -->
<section class="nds-cookie" aria-labelledby="cookie-title">
  <div class="nds-cookie__frame">
    <div class="nds-cookie__strip" aria-hidden="true">
    </div>
    <div class="nds-cookie__panel">
      <div class="nds-cookie__inner">
        <div class="nds-cookie__content">
          <h2 class="nds-cookie__title" id="cookie-title">
            We use cookies to improve this website
          </h2>
          <p class="nds-cookie__message">
            <span class="nds-cookie__message-lead">
              We’d like to use cookies to understand how people use this site and improve it. You can accept or reject them. Read our&nbsp;
            </span>
            <a class="nds-link nds-link--md" href="/privacy">
              Privacy Policy
            </a>
            <span class="nds-cookie__message-tail">
              .
            </span>
          </p>
        </div>
        <div class="nds-cookie__actions">
          <button type="button" class="nds-button nds-button--secondary nds-button--md">
            Accept
          </button>
          <button type="button" class="nds-button nds-button--tertiary nds-button--md">
            Reject
          </button>
        </div>
      </div>
    </div>
  </div>
</section>
<!-- /wp:nds/cookie -->
```

```scss
/* Default: fixed bottom-right. Docs demos reset position so the playground can stay centred.
   Optional: .nds-cookie--bottom-left. Mobile: full width between page margins. */
.nds-cookie {
  box-sizing: border-box;
  position: fixed;
  z-index: 100;
  inset-block-end: var(--nds-spacing-200);
  inset-inline: var(--nds-spacing-200);
  width: auto;
  max-width: none;
  margin: 0;

  &__frame {
    border-radius: var(--nds-radius-050);
    overflow: hidden;
  }

  /* Naija Green brand strip (6px) — token pending; matches action/primary/default */
  &__strip {
    height: var(--nds-spacing-075);
    background-color: var(--nds-color-action-primary-default);
  }

  &__panel {
    padding: var(--nds-spacing-200) var(--nds-spacing-300);
    background: var(--nds-color-surface-canvas);
    border: var(--nds-border-width-thin) solid var(--nds-color-border-subtle);
    border-top: none;
    border-radius: 0 0 var(--nds-radius-050) var(--nds-radius-050);
  }

  &__inner {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--nds-spacing-300);
  }

  &__content {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--nds-spacing-150);
    width: 100%;
  }

  &__title {
    margin: 0;
    padding: 0;
    width: 100%;
    font-size: var(--nds-typography-label-large-size);
    font-weight: var(--nds-typography-label-large-weight);
    line-height: var(--nds-typography-label-large-line-height);
    letter-spacing: var(--nds-typography-label-large-letter-spacing);
    color: var(--nds-color-text-primary);
  }

  &__message {
    margin: 0;
    padding: 0;
    width: 100%;
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
    color: var(--nds-color-text-secondary);
  }

  &__message-lead,
  &__message-tail {
    color: inherit;
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: var(--nds-spacing-150);
  }

  /* Tablet+ : 360px card, bottom-right by default */
  @media (min-width: 48rem) {
    inset-inline-start: auto;
    inset-inline-end: var(--nds-spacing-200);
    width: 100%;
    max-width: calc(45 * var(--nds-spacing-100));
  }

  &--bottom-left {
    @media (min-width: 48rem) {
      inset-inline-end: auto;
      inset-inline-start: var(--nds-spacing-200);
    }
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Cookie banner

# Cookie banner
 Asks people to accept or reject non-essential cookies before anything is stored. By default it
sits fixed at the bottom right without covering the task, and stays until people choose.

 Updated 3 November 2026

#### Live example

 Cookie banner
Reset

#### We use cookies to improve this website

 We’d like to use cookies to understand how people use this site and improve it. You can accept or reject them. Read our [Privacy Policy](/privacy) .

 Accept
 Reject

 Controls
Reset

 | Property | Control | What it does |
| Title | | One line that says what the banner is about |
| Message | | What is stored and why, with the Privacy Policy link |

 \n \n \n
\n \n \n \n
#### \n We use cookies to improve this website\n
\n \n \n We’d like to use cookies to understand how people use this site and improve it. You can accept or reject them. Read our&nbsp;\n \n \n Privacy Policy\n \n \n .\n \n

\n
\n \n \n Accept\n \n \n Reject\n \n
\n
\n
\n
\n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { CookieBanner } from \"@nigerian-design-system/react\";\n\n ","lang":"jsx"}]},{"id":"wordpress","hint":"Block","steps":[{"code":" \n \n \n \n
\n \n \n \n
#### \n We use cookies to improve this website\n
\n \n \n We’d like to use cookies to understand how people use this site and improve it. You can accept or reject them. Read our&nbsp;\n \n \n Privacy Policy\n \n \n .\n \n

\n
\n \n \n Accept\n \n \n Reject\n \n
\n
\n
\n
\n \n ","lang":"html"}]}]"> Cookie banner

 Copy HTML

 HTML

 ` We use cookies to improve this website We’d like to use cookies to understand how people use this site and improve it. You can accept or reject them. Read our Privacy Policy . Accept Reject `

 Block

 ` We use cookies to improve this website We’d like to use cookies to understand how people use this site and improve it. You can accept or reject them. Read our Privacy Policy . Accept Reject `

 Usage

 `import { CookieBanner } from "@nigerian-design-system/react" ; `

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Show the cookie banner once per visitor, the first time they arrive, until they make a choice. It
asks for a choice, so Accept and Reject are always both there.

#### Use a cookie banner for

- Asking permission to store non-essential cookies, like analytics
- Asking again after the cookie policy changes
- Asking again after people clear their choice
#### Don’t use a cookie banner for

- A site that only uses strictly necessary cookies (link the policy from the footer)
- A change to the privacy policy or terms (use a banner)
- Feedback on an action (use a toast)

#### Layouts
 The same component on every screen. On desktop it sits at the bottom right (default) or the bottom
left; on mobile it fills the width.

#### We use cookies to improve this website

 We’d like to use cookies to understand how people use this site and improve it. You can accept or reject them. Read our [Privacy Policy](/privacy) .

 Accept
 Reject

#### Desktop · bottom right (default)

360px wide, at the bottom right of the page. Use this unless something important already sits
 there.

#### We use cookies to improve this website

 We’d like to use cookies to understand how people use this site and improve it. You can accept or reject them. Read our [Privacy Policy](/privacy) .

 Accept
 Reject

#### Desktop · bottom left (option)

The same size and behaviour, at the bottom left. Use it when the bottom right holds a chat
 button, back-to-top or key actions.

#### We use cookies to improve this website

 We’d like to use cookies to understand how people use this site and improve it. You can accept or reject them. Read our [Privacy Policy](/privacy) .

 Accept
 Reject

#### Mobile

Fills the width between the 16px page margins, at the bottom.

#### Specifications
 The properties of the nds-cookie component. The same in HTML, WordPress and React.

 Cookie banner properties | Property | Type | Possible values | Description |
| title | string | any text | Optional. One line. Defaults to “We use cookies to improve this website”. |
| message | string | any text | Optional. Two or three sentences: what is stored and why. Defaults to the standard wording. |
| privacyHref | string | any URL | Required. Where the Privacy Policy link goes. |
| onAccept onReject | function | your handler | Required. Store the choice, then remove the banner. Only Accept allows non-essential cookies. |
| placement | enum | bottom-right (default) bottom-left | Fixed corner on the page. Default is bottom-right. Add nds-cookie--bottom-left for bottom-left. Docs demos centre the banner for viewing only. |

In code, the banner is a labelled region: ` `. Don’t use `aria-modal` and
 don’t trap focus. Accept and Reject are both ` `, with the
 same weight. Put the banner early in the page, after the skip link. By default it is fixed to the
 bottom right; add `nds-cookie--bottom-left` for the bottom left. Docs demos centre it
 for viewing only — that centring is not part of the exported styles.

#### Tokens
 Cookie banner tokens and contrast | Part | Token | Contrast on the page |
| Container | surface/canvas · border/subtle 1px (top, right, bottom) · radius/050 | Border is decorative |
| Strip (6px, top) | Naija Green (brand style, not a token yet) | 5.9:1 |
| Title | Label/large · text/primary | 17.6:1 |
| Message | Body/small · text/secondary | 6.6:1 |
| Privacy Policy link | status/info/surface, always underlined (like nds-link) | 5.6:1 |
| Accept · Reject | nds-button Secondary md · Tertiary md, 40px tall | See the Button page |
| Padding · gap | layout/card-padding 16px · spacing/150 12px between the buttons | — |

#### Use cases

#### Do

#### We use cookies to improve this website

 We’d like to use cookies to understand how people use this site and improve it. You can accept or reject them. Read our [Privacy Policy](/privacy) .

 Accept
 Reject

 Offer Accept and Reject together, with a link to the policy.

#### Don’t

#### We use cookies to improve this website

 Our site enables script (e.g. cookies) that reads and stores information. By using our website, you’re agreeing to our Privacy Policy.

 Accept
 Reject

 Don’t treat using the site as consent, or use jargon like “script”. Only a click on Accept counts.

#### Layout
 Where the cookie banner sits and how it behaves.

 Bottom right on desktop
360px wide, at the bottom right. Move it to the bottom left when that corner holds a chat button,
 back-to-top or key actions.

 Bottom left on desktop
Same size and behaviour as bottom right. Add `nds-cookie--bottom-left` when the bottom
 right corner is already in use.

 Full width on mobile
Fills the width between the 16px page margins, at the bottom.

 Never over the task
Don’t hide the field, link or button someone is using, and don’t cover the page with an overlay.

 Remember the choice
Store it, so the banner doesn’t come back on every page (proposed).

 A way back
Add a “Cookie settings” link in the footer so people can change their choice (proposed).

#### Copywriting
 How to write the cookie banner. Say what you store and why, in plain words, and offer a real choice.

 Say what and why “We’d like to use cookies to understand how people use this site and improve it.”

 Offer a real choice “You can accept or reject them.” Both buttons are on the first layer.

 No consent by use Never say that using or scrolling the site means people agree.

 Link the policy “Read our Privacy Policy.” The link goes to the full policy.

 Plain words Say “cookies” and what they do, not “script that reads and writes information”.

 Keep it short A one-line title and two or three sentences.

#### Examples
 Cookie banner copywriting examples | Write | Don’t write | Why |
| We’d like to use cookies to understand how people use this site | Our site enables script (e.g. cookies) that is able to read, store, and write information | Plain words. |
| You can accept or reject them | By using our website, you’re agreeing to the collection of data | Using the site isn’t consent. |
| Read our Privacy Policy | Click here | The link says where it goes. |
| Accept · Reject | OK · More options | Two clear, equal choices. |
| Reject | Not now | Says what happens. |

#### Accessibility
 The banner has to be reachable without a mouse, and it must never trap anyone.

 Keyboard interaction for the cookie banner | Key | What it does |
| Tab | Moves to the Privacy Policy link, then Accept, then Reject, then on into the page. |
| Shift + Tab | Moves back. |
| Enter or Space | On a button, records the choice and closes the banner. Enter on the link opens the policy. |

-
 It is a labelled region, not a modal: no aria-modal and no focus trap (WCAG 2.1.2).
-
 It never hides the field, link or button someone is using (WCAG 2.4.11).
-
 Focus doesn’t move when the banner appears. After a choice, it goes to the next sensible element (WCAG 2.4.3).
-
 Accept and Reject are real buttons with the same weight in code (WCAG 4.1.2).
-
 Title 17.6:1, message 6.6:1, link 5.6:1 and strip 5.9:1 on the banner (WCAG 1.4.3, 1.4.11).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Focus not obscured, 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) w3.org
- [WCAG 2.2: No keyboard trap, 2.1.2](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html) w3.org
- [NDS Button](/components/button/) This site

---

## data-table

**Description:** Rows and columns of data that people read and compare, like published figures, fees or office details.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `caption` | string | true |  |  | false | Required. Says what the table shows, and when. It names the table. |
| `variant` | string | false | `"default"` | `default`, `sortable` | false | Sortable column headers are buttons. Below the tablet breakpoint the table scrolls sideways automatically. |
| `sortBy` | string | false |  |  | false | Sortable only. Start sorted on a useful column. |
| `download` | string | false |  |  | false | Link to the full data. Offer it for tables over about 50 rows. |

#### Canonical HTML Template (`data-table.html`)

```html
<!--
  NDS Data table — canonical markup contract.
  A reading table with <caption>, column headers <th scope="col"> and row headers <th scope="row"> in the first column.
  Sortable: each sortable column header is a <button> inside <th>; use aria-sort on the sorted column.
  Do not use role="grid". On small viewports, wrap the table in a focusable scroll region (see sortable example).

  Design (Figma · 01 Library – Foundations, approved):
  - Data table canvas: https://www.figma.com/design/4nZaCkVnf09GSrEwu0BT5h/01-Library-%E2%80%93-Foundations--WIP-?node-id=2281-2&m=dev
  - Table · Sortable (960px): node-id=2282-100 · Default: 2282-22 · Mobile scroll: 2282-193 (343px viewport)
  - Table header states: 2281-69 · Sort icons: 2281-14 · Component docs: 2286-486
-->

<!-- @example default -->
<div class="{{rootClass}}">
  <p class="nds-data-table__caption" id="{{captionId}}">{{caption}}</p>
  <table class="nds-data-table__table">
    <caption class="nds-sr-only">{{caption}}</caption>
    <colgroup>
      <col class="nds-data-table__col-office" />
      <col class="nds-data-table__col-state" />
      <col class="nds-data-table__col-applications" />
      <col class="nds-data-table__col-approved" />
      <col class="nds-data-table__col-average-wait" />
    </colgroup>
    <thead>
      <tr>
        <th scope="col" class="nds-data-table__col--text nds-data-table__col--lead">Office</th>
        <th scope="col" class="nds-data-table__col--text">State</th>
        <th scope="col" class="nds-data-table__col--numeric">Applications</th>
        <th scope="col" class="nds-data-table__col--numeric">Approved</th>
        <th scope="col" class="nds-data-table__col--numeric">Average wait (days)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Ikoyi</th>
        <td>Lagos</td>
        <td class="nds-data-table__cell--numeric">1,284</td>
        <td class="nds-data-table__cell--numeric">1,190</td>
        <td class="nds-data-table__cell--numeric">9</td>
      </tr>
      <tr>
        <th scope="row">Garki</th>
        <td>FCT</td>
        <td class="nds-data-table__cell--numeric">1,102</td>
        <td class="nds-data-table__cell--numeric">1,047</td>
        <td class="nds-data-table__cell--numeric">7</td>
      </tr>
      <tr>
        <th scope="row">Port Harcourt</th>
        <td>Rivers</td>
        <td class="nds-data-table__cell--numeric">876</td>
        <td class="nds-data-table__cell--numeric">812</td>
        <td class="nds-data-table__cell--numeric">11</td>
      </tr>
      <tr>
        <th scope="row">Kano</th>
        <td>Kano</td>
        <td class="nds-data-table__cell--numeric">743</td>
        <td class="nds-data-table__cell--numeric">701</td>
        <td class="nds-data-table__cell--numeric">8</td>
      </tr>
      <tr>
        <th scope="row">Enugu</th>
        <td>Enugu</td>
        <td class="nds-data-table__cell--numeric">512</td>
        <td class="nds-data-table__cell--numeric">488</td>
        <td class="nds-data-table__cell--numeric">6</td>
      </tr>
      <tr>
        <th scope="row">Ibadan</th>
        <td>Oyo</td>
        <td class="nds-data-table__cell--numeric">498</td>
        <td class="nds-data-table__cell--numeric">455</td>
        <td class="nds-data-table__cell--numeric">10</td>
      </tr>
    </tbody>
  </table>
</div>
<!-- @end -->

<!-- @example sortable -->
<div class="{{rootClass}}">
  <p class="nds-data-table__caption" id="{{captionId}}">{{caption}}</p>
  <div
    class="nds-data-table__scroll"
    role="region"
    aria-labelledby="{{captionId}}"
    tabindex="0"
  >
    <table class="nds-data-table__table">
      <caption class="nds-sr-only">{{caption}}</caption>
      <colgroup>
        <col class="nds-data-table__col-office" />
        <col class="nds-data-table__col-state" />
        <col class="nds-data-table__col-applications" />
        <col class="nds-data-table__col-approved" />
        <col class="nds-data-table__col-average-wait" />
      </colgroup>
      <thead>
        <tr>
          <th scope="col" class="nds-data-table__col--text nds-data-table__col--lead">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">Office</span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both"></use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--text">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">State</span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both"></use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--numeric" aria-sort="descending">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">Applications</span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--sorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-desc"></use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--numeric">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">Approved</span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both"></use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--numeric">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">Average wait (days)</span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both"></use>
              </svg>
            </button>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Ikoyi</th>
          <td>Lagos</td>
          <td class="nds-data-table__cell--numeric">1,284</td>
          <td class="nds-data-table__cell--numeric">1,190</td>
          <td class="nds-data-table__cell--numeric">9</td>
        </tr>
        <tr>
          <th scope="row">Garki</th>
          <td>FCT</td>
          <td class="nds-data-table__cell--numeric">1,102</td>
          <td class="nds-data-table__cell--numeric">1,047</td>
          <td class="nds-data-table__cell--numeric">7</td>
        </tr>
        <tr>
          <th scope="row">Port Harcourt</th>
          <td>Rivers</td>
          <td class="nds-data-table__cell--numeric">876</td>
          <td class="nds-data-table__cell--numeric">812</td>
          <td class="nds-data-table__cell--numeric">11</td>
        </tr>
        <tr>
          <th scope="row">Kano</th>
          <td>Kano</td>
          <td class="nds-data-table__cell--numeric">743</td>
          <td class="nds-data-table__cell--numeric">701</td>
          <td class="nds-data-table__cell--numeric">8</td>
        </tr>
        <tr>
          <th scope="row">Enugu</th>
          <td>Enugu</td>
          <td class="nds-data-table__cell--numeric">512</td>
          <td class="nds-data-table__cell--numeric">488</td>
          <td class="nds-data-table__cell--numeric">6</td>
        </tr>
        <tr>
          <th scope="row">Ibadan</th>
          <td>Oyo</td>
          <td class="nds-data-table__cell--numeric">498</td>
          <td class="nds-data-table__cell--numeric">455</td>
          <td class="nds-data-table__cell--numeric">10</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p class="nds-sr-only" id="passport-offices-sort-status" aria-live="polite" aria-atomic="true">Sorted by Applications, descending</p>
</div>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (Paste this markup in your page content)
```html
<div class="nds-data-table nds-data-table--sortable">
  <p class="nds-data-table__caption" id="data-table-demo-caption">
    Passport applications by office, September (example data)
  </p>
  <div class="nds-data-table__scroll" role="region" aria-labelledby="data-table-demo-caption" tabindex="0">
    <table class="nds-data-table__table">
      <caption class="nds-sr-only">
        Passport applications by office, September (example data)
      </caption>
      <colgroup>
        <col class="nds-data-table__col-office" />
        <col class="nds-data-table__col-state" />
        <col class="nds-data-table__col-applications" />
        <col class="nds-data-table__col-approved" />
        <col class="nds-data-table__col-average-wait" />
      </colgroup>
      <thead>
        <tr>
          <th scope="col" class="nds-data-table__col--text nds-data-table__col--lead">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                Office
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both">
                </use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--text">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                State
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both">
                </use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--numeric" aria-sort="descending">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                Applications
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--sorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-desc">
                </use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--numeric">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                Approved
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both">
                </use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--numeric">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                Average wait (days)
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both">
                </use>
              </svg>
            </button>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">
            Ikoyi
          </th>
          <td>
            Lagos
          </td>
          <td class="nds-data-table__cell--numeric">
            1,284
          </td>
          <td class="nds-data-table__cell--numeric">
            1,190
          </td>
          <td class="nds-data-table__cell--numeric">
            9
          </td>
        </tr>
        <tr>
          <th scope="row">
            Garki
          </th>
          <td>
            FCT
          </td>
          <td class="nds-data-table__cell--numeric">
            1,102
          </td>
          <td class="nds-data-table__cell--numeric">
            1,047
          </td>
          <td class="nds-data-table__cell--numeric">
            7
          </td>
        </tr>
        <tr>
          <th scope="row">
            Port Harcourt
          </th>
          <td>
            Rivers
          </td>
          <td class="nds-data-table__cell--numeric">
            876
          </td>
          <td class="nds-data-table__cell--numeric">
            812
          </td>
          <td class="nds-data-table__cell--numeric">
            11
          </td>
        </tr>
        <tr>
          <th scope="row">
            Kano
          </th>
          <td>
            Kano
          </td>
          <td class="nds-data-table__cell--numeric">
            743
          </td>
          <td class="nds-data-table__cell--numeric">
            701
          </td>
          <td class="nds-data-table__cell--numeric">
            8
          </td>
        </tr>
        <tr>
          <th scope="row">
            Enugu
          </th>
          <td>
            Enugu
          </td>
          <td class="nds-data-table__cell--numeric">
            512
          </td>
          <td class="nds-data-table__cell--numeric">
            488
          </td>
          <td class="nds-data-table__cell--numeric">
            6
          </td>
        </tr>
        <tr>
          <th scope="row">
            Ibadan
          </th>
          <td>
            Oyo
          </td>
          <td class="nds-data-table__cell--numeric">
            498
          </td>
          <td class="nds-data-table__cell--numeric">
            455
          </td>
          <td class="nds-data-table__cell--numeric">
            10
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <p class="nds-sr-only" id="data-table-sort-status" aria-live="polite" aria-atomic="true">
    Sorted by Applications, descending
  </p>
</div>
```
#### Platform: wordpress (WordPress block (HTML mode))
```html
<!-- wp:nds/data-table {} -->
<div class="nds-data-table nds-data-table--sortable">
  <p class="nds-data-table__caption" id="data-table-demo-caption">
    Passport applications by office, September (example data)
  </p>
  <div class="nds-data-table__scroll" role="region" aria-labelledby="data-table-demo-caption" tabindex="0">
    <table class="nds-data-table__table">
      <caption class="nds-sr-only">
        Passport applications by office, September (example data)
      </caption>
      <colgroup>
        <col class="nds-data-table__col-office" />
        <col class="nds-data-table__col-state" />
        <col class="nds-data-table__col-applications" />
        <col class="nds-data-table__col-approved" />
        <col class="nds-data-table__col-average-wait" />
      </colgroup>
      <thead>
        <tr>
          <th scope="col" class="nds-data-table__col--text nds-data-table__col--lead">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                Office
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both">
                </use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--text">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                State
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both">
                </use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--numeric" aria-sort="descending">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                Applications
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--sorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-desc">
                </use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--numeric">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                Approved
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both">
                </use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--numeric">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                Average wait (days)
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both">
                </use>
              </svg>
            </button>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">
            Ikoyi
          </th>
          <td>
            Lagos
          </td>
          <td class="nds-data-table__cell--numeric">
            1,284
          </td>
          <td class="nds-data-table__cell--numeric">
            1,190
          </td>
          <td class="nds-data-table__cell--numeric">
            9
          </td>
        </tr>
        <tr>
          <th scope="row">
            Garki
          </th>
          <td>
            FCT
          </td>
          <td class="nds-data-table__cell--numeric">
            1,102
          </td>
          <td class="nds-data-table__cell--numeric">
            1,047
          </td>
          <td class="nds-data-table__cell--numeric">
            7
          </td>
        </tr>
        <tr>
          <th scope="row">
            Port Harcourt
          </th>
          <td>
            Rivers
          </td>
          <td class="nds-data-table__cell--numeric">
            876
          </td>
          <td class="nds-data-table__cell--numeric">
            812
          </td>
          <td class="nds-data-table__cell--numeric">
            11
          </td>
        </tr>
        <tr>
          <th scope="row">
            Kano
          </th>
          <td>
            Kano
          </td>
          <td class="nds-data-table__cell--numeric">
            743
          </td>
          <td class="nds-data-table__cell--numeric">
            701
          </td>
          <td class="nds-data-table__cell--numeric">
            8
          </td>
        </tr>
        <tr>
          <th scope="row">
            Enugu
          </th>
          <td>
            Enugu
          </td>
          <td class="nds-data-table__cell--numeric">
            512
          </td>
          <td class="nds-data-table__cell--numeric">
            488
          </td>
          <td class="nds-data-table__cell--numeric">
            6
          </td>
        </tr>
        <tr>
          <th scope="row">
            Ibadan
          </th>
          <td>
            Oyo
          </td>
          <td class="nds-data-table__cell--numeric">
            498
          </td>
          <td class="nds-data-table__cell--numeric">
            455
          </td>
          <td class="nds-data-table__cell--numeric">
            10
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <p class="nds-sr-only" id="data-table-sort-status" aria-live="polite" aria-atomic="true">
    Sorted by Applications, descending
  </p>
</div>
<!-- /wp:nds/data-table -->
```
#### Platform: react (Usage)
```jsx
import { DataTable } from "@nigerian-design-system/react";

<DataTable
  caption="Passport applications by office"
  variant="sortable"
  sortBy="applications"
/>
```
#### Platform: php (Blade)
```php
<?php echo '<div class="nds-data-table nds-data-table--sortable">
  <p class="nds-data-table__caption" id="data-table-demo-caption">
    Passport applications by office, September (example data)
  </p>
  <div class="nds-data-table__scroll" role="region" aria-labelledby="data-table-demo-caption" tabindex="0">
    <table class="nds-data-table__table">
      <caption class="nds-sr-only">
        Passport applications by office, September (example data)
      </caption>
      <colgroup>
        <col class="nds-data-table__col-office" />
        <col class="nds-data-table__col-state" />
        <col class="nds-data-table__col-applications" />
        <col class="nds-data-table__col-approved" />
        <col class="nds-data-table__col-average-wait" />
      </colgroup>
      <thead>
        <tr>
          <th scope="col" class="nds-data-table__col--text nds-data-table__col--lead">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                Office
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both">
                </use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--text">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                State
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both">
                </use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--numeric" aria-sort="descending">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                Applications
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--sorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-desc">
                </use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--numeric">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                Approved
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both">
                </use>
              </svg>
            </button>
          </th>
          <th scope="col" class="nds-data-table__col--numeric">
            <button type="button" class="nds-data-table__sort">
              <span class="nds-data-table__sort-label">
                Average wait (days)
              </span>
              <svg class="nds-data-table__sort-icon nds-data-table__sort-icon--unsorted" focusable="false" aria-hidden="true">
                <use href="#nds-icon-sort-both">
                </use>
              </svg>
            </button>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">
            Ikoyi
          </th>
          <td>
            Lagos
          </td>
          <td class="nds-data-table__cell--numeric">
            1,284
          </td>
          <td class="nds-data-table__cell--numeric">
            1,190
          </td>
          <td class="nds-data-table__cell--numeric">
            9
          </td>
        </tr>
        <tr>
          <th scope="row">
            Garki
          </th>
          <td>
            FCT
          </td>
          <td class="nds-data-table__cell--numeric">
            1,102
          </td>
          <td class="nds-data-table__cell--numeric">
            1,047
          </td>
          <td class="nds-data-table__cell--numeric">
            7
          </td>
        </tr>
        <tr>
          <th scope="row">
            Port Harcourt
          </th>
          <td>
            Rivers
          </td>
          <td class="nds-data-table__cell--numeric">
            876
          </td>
          <td class="nds-data-table__cell--numeric">
            812
          </td>
          <td class="nds-data-table__cell--numeric">
            11
          </td>
        </tr>
        <tr>
          <th scope="row">
            Kano
          </th>
          <td>
            Kano
          </td>
          <td class="nds-data-table__cell--numeric">
            743
          </td>
          <td class="nds-data-table__cell--numeric">
            701
          </td>
          <td class="nds-data-table__cell--numeric">
            8
          </td>
        </tr>
        <tr>
          <th scope="row">
            Enugu
          </th>
          <td>
            Enugu
          </td>
          <td class="nds-data-table__cell--numeric">
            512
          </td>
          <td class="nds-data-table__cell--numeric">
            488
          </td>
          <td class="nds-data-table__cell--numeric">
            6
          </td>
        </tr>
        <tr>
          <th scope="row">
            Ibadan
          </th>
          <td>
            Oyo
          </td>
          <td class="nds-data-table__cell--numeric">
            498
          </td>
          <td class="nds-data-table__cell--numeric">
            455
          </td>
          <td class="nds-data-table__cell--numeric">
            10
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <p class="nds-sr-only" id="data-table-sort-status" aria-live="polite" aria-atomic="true">
    Sorted by Applications, descending
  </p>
</div>'; ?>
```

```scss
.nds-data-table {
  /* 01 Library – Foundations · _icon/sort (2281:14): 16px */
  --nds-data-table-sort-icon-size: var(--nds-spacing-200);

  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--nds-spacing-200);
  width: 100%;
  max-width: 100%;
  font-family: inherit;

  &__scroll {
    width: 100%;
    max-width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }

  &__table {
    width: 100%;
    border-collapse: collapse;
    border-spacing: 0;
    table-layout: fixed;
    font-variant-numeric: lining-nums;
  }

  &--sortable &__table,
  &--mobile-preview &__table {
    min-width: var(--nds-data-table-min-width);
  }

  &__caption {
    margin: 0;
    padding: 0;
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-title-medium-size);
    font-weight: var(--nds-typography-weight-semibold);
    line-height: var(--nds-typography-title-medium-line-height);
    letter-spacing: var(--nds-typography-title-medium-letter-spacing);
    text-align: left;
  }

  &__table > &__caption {
    margin-bottom: var(--nds-spacing-150);
  }

  /* Sortable desktop (01 Library Table 2282:100, 960px) */
  --nds-data-table-col-office: calc(380 / 960 * 100%);
  --nds-data-table-col-state: calc(96 / 960 * 100%);
  --nds-data-table-col-applications: calc(149 / 960 * 100%);
  --nds-data-table-col-approved: calc(130 / 960 * 100%);
  --nds-data-table-col-average-wait: calc(205 / 960 * 100%);
  --nds-data-table-min-width: 60rem;

  &__col-office {
    width: var(--nds-data-table-col-office);
  }

  &__col-state {
    width: var(--nds-data-table-col-state);
  }

  &__col-applications {
    width: var(--nds-data-table-col-applications);
  }

  &__col-approved {
    width: var(--nds-data-table-col-approved);
  }

  &__col-average-wait {
    width: var(--nds-data-table-col-average-wait);
  }

  thead th {
    padding: var(--nds-spacing-150) var(--nds-spacing-200);
    border-bottom: var(--nds-border-width-thick) solid var(--nds-color-border-dark);
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-label-medium-emphasized-size);
    font-weight: var(--nds-typography-label-medium-emphasized-weight);
    line-height: var(--nds-typography-label-medium-emphasized-line-height);
    letter-spacing: var(--nds-typography-label-medium-emphasized-letter-spacing);
    text-align: left;
    vertical-align: middle;
    white-space: nowrap;
  }

  thead th:has(.nds-data-table__sort) {
    padding: 0;
    vertical-align: bottom;
  }

  thead th.nds-data-table__col--lead {
    font-size: var(--nds-typography-label-large-size);
    line-height: var(--nds-typography-label-large-line-height);
    letter-spacing: var(--nds-typography-label-large-letter-spacing);
  }

  tbody th,
  tbody td {
    padding: var(--nds-spacing-150) var(--nds-spacing-200);
    border-bottom: var(--nds-border-width-thin) solid var(--nds-color-border-default);
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
    text-align: left;
    vertical-align: middle;
    white-space: nowrap;
  }

  tbody th[scope='row'] {
    font-weight: var(--nds-typography-body-medium-emphasized-weight);
  }

  thead th.nds-data-table__col--numeric {
    text-align: right;
    font-variant-numeric: tabular-nums lining-nums;
  }

  tbody td.nds-data-table__cell--numeric {
    text-align: right;
    font-variant-numeric: tabular-nums lining-nums;
  }

  &__sort {
    display: inline-flex;
    align-items: center;
    justify-content: flex-start;
    box-sizing: border-box;
    width: 100%;
    gap: var(--nds-spacing-100);
    margin: 0;
    padding: var(--nds-spacing-150) var(--nds-spacing-200);
    border: none;
    border-radius: var(--nds-radius-025);
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: inherit;
    font-weight: inherit;
    line-height: inherit;
    letter-spacing: inherit;
    text-align: inherit;
    white-space: inherit;
    cursor: pointer;

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--nds-border-width-thick) solid transparent;
      box-shadow:
        0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
        0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
          var(--nds-color-border-focus);
    }

    &:hover {
      background-color: var(--nds-color-action-tertiary-hover);
    }

    &:hover .nds-data-table__sort-label {
      text-decoration: underline;
      text-underline-offset: var(--nds-spacing-050);
    }
  }

  &__col--numeric .nds-data-table__sort {
    justify-content: flex-end;
    width: 100%;
  }

  &__sort-label {
    flex: 0 1 auto;
    min-width: 0;
    text-decoration: none;
  }

  &__sort-icon {
    display: block;
    flex-shrink: 0;
    width: var(--nds-data-table-sort-icon-size);
    height: var(--nds-data-table-sort-icon-size);
    fill: currentColor;
  }

  &__sort-icon--unsorted {
    color: var(--nds-color-text-secondary);
  }

  &__sort-icon--sorted {
    color: var(--nds-color-text-primary);
  }

  &__use-case-cell {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding: var(--nds-spacing-150) var(--nds-spacing-200);
    border-bottom: var(--nds-border-width-thin) solid var(--nds-color-border-default);
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
    text-align: left;
    background: transparent;
  }

  /* Docs: Variants and states · Table header tiles (01 Library 2281:69) */
  &--header-demo {
    width: auto;
    max-width: 100%;
    --nds-data-table-sort-icon-size: var(--nds-spacing-200);
  }

  &--header-demo .nds-data-table__sort {
    pointer-events: none;
    width: auto;
    padding: var(--nds-spacing-150) var(--nds-spacing-200);
    border: none;
    border-bottom: var(--nds-border-width-thick) solid var(--nds-color-border-dark);
    border-radius: 0;
    background: transparent;
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-label-medium-size);
    font-weight: var(--nds-typography-weight-semibold);
    line-height: var(--nds-typography-label-medium-line-height);
    letter-spacing: var(--nds-typography-label-medium-letter-spacing);
  }

  &--header-demo .nds-data-table__sort-label {
    text-decoration: none;
  }

  &--header-demo-hover .nds-data-table__sort {
    background-color: var(--nds-color-action-tertiary-hover);
  }

  &--header-demo-focus .nds-data-table__sort {
    background-color: var(--nds-color-surface-canvas);
    border-radius: var(--nds-radius-050) var(--nds-radius-050) 0 0;
    box-shadow:
      0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
      0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
        var(--nds-color-border-focus);
  }

  /* Mobile (01 Library Table 2282:193, 343px viewport · intrinsic table 626px) */
  &--mobile-preview {
    --nds-data-table-col-office: 8.4375rem;
    --nds-data-table-col-state: 4.9375rem;
    --nds-data-table-col-applications: 7.8125rem;
    --nds-data-table-col-approved: 6.625rem;
    --nds-data-table-col-average-wait: 11.3125rem;
    --nds-data-table-min-width: 39.125rem;
  }

  &--mobile-preview &__scroll {
    width: 100%;
    max-width: 100%;
    margin-inline: 0;
  }

  &--mobile-preview &__scroll-hint {
    margin: 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Data table

# Data table
 Rows and columns of data that people read and compare, like published figures, fees or office
details. Not a dashboard or an admin tool.

 Updated 3 November 2026

#### Live example

 Data table
Reset

 Passport applications by office, September (example data)

 Passport applications by office, September (example data)

 | Office |
 State |
 Applications |
 Approved |
 Average wait (days) |

|
 Ikoyi |
 Lagos |
 1,284 |
 1,190 |
 9 |

|
 Garki |
 FCT |
 1,102 |
 1,047 |
 7 |

|
 Port Harcourt |
 Rivers |
 876 |
 812 |
 11 |

|
 Kano |
 Kano |
 743 |
 701 |
 8 |

|
 Enugu |
 Enugu |
 512 |
 488 |
 6 |

|
 Ibadan |
 Oyo |
 498 |
 455 |
 10 |

 Sorted by Applications, descending

 Controls
Reset

 | Property | Control | What it does |
| Variant | Sortable Select an option Default Sortable Mobile | Default, sortable or mobile |
| Caption | | Says what the table shows |
| Sorted by | Applications Select an option Office State Applications Approved Average wait (days) | One column at a time |

 \n \n Passport applications by office, September (example data)\n

\n \n \n \n Passport applications by office, September (example data)\n \n \n \n \n \n \n \n \n \n | \n \n \n \n Office\n \n \n \n | \n \n \n \n State\n \n \n \n | \n \n \n \n Applications\n \n \n \n | \n \n \n \n Approved\n \n \n \n | \n \n \n \n Average wait (days)\n \n \n \n | \n \n \n \n
| \n \n Ikoyi\n | \n \n Lagos\n | \n \n 1,284\n | \n \n 1,190\n | \n \n 9\n | \n \n
| \n \n Garki\n | \n \n FCT\n | \n \n 1,102\n | \n \n 1,047\n | \n \n 7\n | \n \n
| \n \n Port Harcourt\n | \n \n Rivers\n | \n \n 876\n | \n \n 812\n | \n \n 11\n | \n \n
| \n \n Kano\n | \n \n Kano\n | \n \n 743\n | \n \n 701\n | \n \n 8\n | \n \n
| \n \n Enugu\n | \n \n Enugu\n | \n \n 512\n | \n \n 488\n | \n \n 6\n | \n \n
| \n \n Ibadan\n | \n \n Oyo\n | \n \n 498\n | \n \n 455\n | \n \n 10\n | \n \n \n \n
\n \n Sorted by Applications, descending\n

\n
","lang":"html"}]},{"id":"wordpress","hint":"WordPress block (HTML mode)","steps":[{"code":" \n \n \n Passport applications by office, September (example data)\n

\n \n \n \n Passport applications by office, September (example data)\n \n \n \n \n \n \n \n \n \n | \n \n \n \n Office\n \n \n \n | \n \n \n \n State\n \n \n \n | \n \n \n \n Applications\n \n \n \n | \n \n \n \n Approved\n \n \n \n | \n \n \n \n Average wait (days)\n \n \n \n | \n \n \n \n
| \n \n Ikoyi\n | \n \n Lagos\n | \n \n 1,284\n | \n \n 1,190\n | \n \n 9\n | \n \n
| \n \n Garki\n | \n \n FCT\n | \n \n 1,102\n | \n \n 1,047\n | \n \n 7\n | \n \n
| \n \n Port Harcourt\n | \n \n Rivers\n | \n \n 876\n | \n \n 812\n | \n \n 11\n | \n \n
| \n \n Kano\n | \n \n Kano\n | \n \n 743\n | \n \n 701\n | \n \n 8\n | \n \n
| \n \n Enugu\n | \n \n Enugu\n | \n \n 512\n | \n \n 488\n | \n \n 6\n | \n \n
| \n \n Ibadan\n | \n \n Oyo\n | \n \n 498\n | \n \n 455\n | \n \n 10\n | \n \n \n \n
\n \n Sorted by Applications, descending\n

\n
\n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { DataTable } from \"@nigerian-design-system/react\";\n\n ","lang":"jsx"}]},{"id":"php","hint":"Blade","steps":[{"code":" \n \n Passport applications by office, September (example data)\n

\n \n \n \n Passport applications by office, September (example data)\n \n \n \n \n \n \n \n \n \n | \n \n \n \n Office\n \n \n \n | \n \n \n \n State\n \n \n \n | \n \n \n \n Applications\n \n \n \n | \n \n \n \n Approved\n \n \n \n | \n \n \n \n Average wait (days)\n \n \n \n | \n \n \n \n
| \n \n Ikoyi\n | \n \n Lagos\n | \n \n 1,284\n | \n \n 1,190\n | \n \n 9\n | \n \n
| \n \n Garki\n | \n \n FCT\n | \n \n 1,102\n | \n \n 1,047\n | \n \n 7\n | \n \n
| \n \n Port Harcourt\n | \n \n Rivers\n | \n \n 876\n | \n \n 812\n | \n \n 11\n | \n \n
| \n \n Kano\n | \n \n Kano\n | \n \n 743\n | \n \n 701\n | \n \n 8\n | \n \n
| \n \n Enugu\n | \n \n Enugu\n | \n \n 512\n | \n \n 488\n | \n \n 6\n | \n \n
| \n \n Ibadan\n | \n \n Oyo\n | \n \n 498\n | \n \n 455\n | \n \n 10\n | \n \n \n \n
\n \n Sorted by Applications, descending\n

\n
'; ?>","lang":"php"}]}]"> Data table

 Copy HTML

 Paste this markup in your page content

 ` Passport applications by office, September (example data) Passport applications by office, September (example data) Office State Applications Approved Average wait (days) Ikoyi Lagos 1,284 1,190 9 Garki FCT 1,102 1,047 7 Port Harcourt Rivers 876 812 11 Kano Kano 743 701 8 Enugu Enugu 512 488 6 Ibadan Oyo 498 455 10 Sorted by Applications, descending `

 WordPress block (HTML mode)

 ` Passport applications by office, September (example data) Passport applications by office, September (example data) Office State Applications Approved Average wait (days) Ikoyi Lagos 1,284 1,190 9 Garki FCT 1,102 1,047 7 Port Harcourt Rivers 876 812 11 Kano Kano 743 701 8 Enugu Enugu 512 488 6 Ibadan Oyo 498 455 10 Sorted by Applications, descending `

 Usage

 `import { DataTable } from "@nigerian-design-system/react" ; `

 Blade

 ` Passport applications by office, September (example data) Passport applications by office, September (example data) Office State Applications Approved Average wait (days) Ikoyi Lagos 1,284 1,190 9 Garki FCT 1,102 1,047 7 Port Harcourt Rivers 876 812 11 Kano Kano 743 701 8 Enugu Enugu 512 488 6 Ibadan Oyo 498 455 10 Sorted by Applications, descending '; ?>`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Use a data table when people need to compare values across rows or columns, like fees by passport
type or waiting times by office. It’s for content pages, not dashboards or admin tools.

#### Use a data table for

- Comparing values across rows and columns
- Published figures people may quote
- Fees, office details and waiting times
#### Don’t use a data table for

- Laying out a page
- One value per item (use a list)
- Filters and pagination (a dashboard, not a content page)

#### Variants and states
 Three variants: Default, Sortable and Mobile. In a sortable table each header is a button, with
these states.

 Applications

#### Unsorted
 Both arrows: people can sort by this column.

 Applications

#### Sorted
 One arrow shows the direction. aria-sort says it in code.

 Applications

#### Hover
 A tint and an underline.

 Applications

#### Focus
 The focus ring on the header button.

#### Specifications
 The properties of the data table. The same in HTML, WordPress and React.

 Data table properties | Property | Type | Possible values | Description |
| caption | string | any text | Required. Says what the table shows, and when. It names the table. |
| variant | string | default default sortable | Mobile is automatic: below the tablet breakpoint the table scrolls sideways. |
| sortBy | string | column key | Sortable only. Start sorted on a useful column. |
| download | string | URL | Link to the full data. Offer it for tables over about 50 rows. |

In code, use a ` ` with a ` `, ` ` for the header row and ` ` for the first column. Don’t use `role="grid"`: this is a reading table. On small screens, wrap it in ` ` so it can
 scroll sideways.

#### Tokens
 Data table tokens and contrast | Part | Token | Contrast on the page |
| Container | Caption · Title/medium · text/primary | 17.6:1 |
| Header row | Body/medium-emphasized, with a 2px border/dark line under it | 17.6:1 |
| Cells | Body/medium · text/primary · spacing/150 and spacing/200 | 17.6:1 |
| Row lines | border/default 1px | 1.5:1, decorative |
| Sort arrows | text/secondary for unsorted · text/primary for sorted | 6.6:1 · 17.6:1 |
| Focus ring | Input Keyboard Focus · border/focus 3px | 4.5:1 |

#### Use cases

#### Do
 Not available [note 2]

 Write “Not available” for a missing value, and add a note that says why.

#### Don’t
 —

 Don’t leave a cell blank, or use a dash or 0.

#### Layout
 How a data table sits on a page.

 Up to 720px Most tables sit in the reading column.
 Wider tables break out More than about 6 columns use the full container, 1312 at desktop.
 Scroll, don’t stack On small screens it scrolls sideways, with a hint above it.
 Keep your place Fix the header row on long tables, and the first column when it scrolls.
 Numbers right aligned Tabular figures, with the same decimal places down a column.

#### Copywriting
 How to write captions, headers and cells.

 Always write a caption “Passport fees by type, 2026”. Say what and when.

 Units in the header “Average wait (days)”, not “days” in every cell.

 No empty cells “Not available [note 2]”, never a blank, a dash or 0.

 Notes in plain text “[note 1]”, not superscript, so it survives copy and paste.

 Source and date Source: Nigeria Immigration Service. Last updated 30 September 2026.

 Name the row in links “Form A for Lagos”, not “Download” down the column.

#### Examples
 Data table copywriting examples | Write | Don’t write | Why |
| Passport fees by type, 2026 | Table 1 | Says what and when. |
| Average wait (days) | Average wait | Gives the unit. |
| Not available [note 2] | — | Says why a value is missing. |
| Form A for Lagos | Download | Names the row. |
| Open | A green dot | Words, not colour alone. |

#### Accessibility

A reading table, not a widget. Screen readers announce the row and column header with every value.

 Keyboard interaction for sortable tables | Key | What it does |
| Tab | Moves through sortable header buttons, left to right. Cells are never focusable. |
| Shift + Tab | Moves back. |
| Enter or Space | On a header, sorts that column, or reverses it. |

-
 Use a native table with caption; don’t use role="grid" (WCAG 1.3.1).
-
 Column headers use th scope="col"; row names use th scope="row" (WCAG 1.3.1).
-
 The sorted column has aria-sort; icons differ by shape, not only colour (WCAG 1.4.1).
-
 Announce sort changes with a polite live region (WCAG 4.1.3).
-
 The scroll region is focusable so keyboard users can scroll it (WCAG 2.1.1, 1.4.10).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Info and relationships, 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) w3.org
- [WCAG 2.2: Use of colour, 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) w3.org
- [WCAG 2.2: Contrast (Minimum), 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) w3.org
- [WCAG 2.2: Keyboard, 2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) w3.org
- [WCAG 2.2: Reflow, 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) w3.org
- [WCAG 2.2: Status messages, 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) w3.org

---

## key-figures

**Description:** A row of numbers with short labels that shows results at a glance.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `align` | enum | false | `"center"` | `center`, `left` | false | Center by default. Left for cards or left-aligned sections. |
| `divider` | boolean | false | `true` |  | false | Lines between the figures. Off inside cards. |
| `source` | string | false |  |  | false | Where the figures come from, and the date. |
| `countUp` | boolean | false | `true` |  | false | Off shows the final values at once. Always off with reduced motion. |

#### Canonical HTML Template (`key-figures.html`)

```html
<!--
  NDS Key figures — canonical markup contract.
  The page section owns heading, padding and background. This component is the figure row only.
  Use a <ul> with one <li> per figure. Numbers may count up in JS; screen readers always get the final value.
-->

<!-- @example default -->
<div class="nds-key-figures{{modifierClasses}}"{{countUpAttr}}>
  <ul class="nds-key-figures__list">
    {{itemsBlock}}
  </ul>
  {{sourceBlock}}
</div>
<!-- @end -->

<!-- @example mobile-four -->
<div class="nds-key-figures nds-key-figures--mobile{{modifierClasses}}"{{countUpAttr}}>
  <ul class="nds-key-figures__list">
    {{itemsBlock}}
  </ul>
  {{sourceBlock}}
</div>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (Copy and paste)
```html
<div class="nds-key-figures" data-count-up="true">
  <ul class="nds-key-figures__list">
    <li class="nds-key-figures__item">
          <span class="nds-sr-only">30,000 fellows trained in phase 1, from December 2023</span>
          <p class="nds-key-figures__value nds-key-figures__value--display" aria-hidden="true">30,000</p>
          <p class="nds-key-figures__label" aria-hidden="true">fellows trained in phase 1, from December 2023</p>
        </li>
        <li class="nds-key-figures__item">
          <span class="nds-sr-only">270,000 places in phase 2, across three cohorts</span>
          <p class="nds-key-figures__value nds-key-figures__value--display" aria-hidden="true">270,000</p>
          <p class="nds-key-figures__label" aria-hidden="true">places in phase 2, across three cohorts</p>
        </li>
        <li class="nds-key-figures__item">
          <span class="nds-sr-only">36 states plus the FCT. states where training runs</span>
          <p class="nds-key-figures__value nds-key-figures__value--display" aria-hidden="true">36 + FCT</p>
          <p class="nds-key-figures__label" aria-hidden="true">states where training runs</p>
        </li>
  </ul>
  <p class="nds-key-figures__source">Source: 3MTT programme website, November 2026.</p>
</div>
```
#### Platform: wordpress (Wire with your theme or block — the Kit does not ship a key figures block yet.)
```html
<!-- wp:html -->
<div class="nds-key-figures" data-count-up="true">
  <ul class="nds-key-figures__list">
    <li class="nds-key-figures__item">
          <span class="nds-sr-only">30,000 fellows trained in phase 1, from December 2023</span>
          <p class="nds-key-figures__value nds-key-figures__value--display" aria-hidden="true">30,000</p>
          <p class="nds-key-figures__label" aria-hidden="true">fellows trained in phase 1, from December 2023</p>
        </li>
        <li class="nds-key-figures__item">
          <span class="nds-sr-only">270,000 places in phase 2, across three cohorts</span>
          <p class="nds-key-figures__value nds-key-figures__value--display" aria-hidden="true">270,000</p>
          <p class="nds-key-figures__label" aria-hidden="true">places in phase 2, across three cohorts</p>
        </li>
        <li class="nds-key-figures__item">
          <span class="nds-sr-only">36 states plus the FCT. states where training runs</span>
          <p class="nds-key-figures__value nds-key-figures__value--display" aria-hidden="true">36 + FCT</p>
          <p class="nds-key-figures__label" aria-hidden="true">states where training runs</p>
        </li>
  </ul>
  <p class="nds-key-figures__source">Source: 3MTT programme website, November 2026.</p>
</div>
<!-- /wp:html -->
```
#### Platform: react (Count up runs once when the row enters the viewport.)
```jsx
import { KeyFigures } from "@nigerian-design-system/react";

<KeyFigures
  divider={true}
  align="center"
  source="Source: 3MTT programme website, November 2026."
  countUp={true}
  items={[/* value, label, fullValue */]}
/>
```

```scss
.nds-key-figures {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--nds-spacing-300);
  width: 100%;
  margin: 0;
  text-align: center;

  &--align-left {
    align-items: flex-start;
    text-align: left;
  }
}

.nds-key-figures__list {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0;
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}

.nds-key-figures__item {
  display: flex;
  flex-direction: column;
  gap: var(--nds-spacing-100);
  align-items: inherit;
  padding-block: var(--nds-spacing-300);
}

.nds-key-figures:not(.nds-key-figures--no-divider) .nds-key-figures__item + .nds-key-figures__item {
  border-block-start: var(--nds-border-width-thin) solid var(--nds-color-border-divider);
}

.nds-key-figures--align-left .nds-key-figures__item {
  align-items: flex-start;
}

.nds-key-figures__value {
  margin: 0;
  color: var(--nds-color-text-primary);
  font-size: var(--nds-typography-headline-large-size);
  font-weight: var(--nds-typography-headline-large-weight);
  line-height: var(--nds-typography-headline-large-line-height);
  letter-spacing: var(--nds-typography-headline-large-letter-spacing);
  font-variant-numeric: tabular-nums;
}

.nds-key-figures__label {
  margin: 0;
  color: var(--nds-color-text-muted);
  font-size: var(--nds-typography-body-medium-size);
  font-weight: var(--nds-typography-body-medium-weight);
  line-height: var(--nds-typography-body-medium-line-height);
  letter-spacing: var(--nds-typography-body-medium-letter-spacing);
}

.nds-key-figures__source {
  width: 100%;
  margin: 0;
  color: var(--nds-color-text-secondary);
  font-size: var(--nds-typography-body-small-size);
  font-weight: var(--nds-typography-body-small-weight);
  line-height: var(--nds-typography-body-small-line-height);
  letter-spacing: var(--nds-typography-body-small-letter-spacing);
}

@media (min-width: 768px) {
  .nds-key-figures:not(.nds-key-figures--mobile) .nds-key-figures__list {
    flex-direction: row;
    align-items: stretch;
  }

  .nds-key-figures:not(.nds-key-figures--mobile) .nds-key-figures__item {
    flex: 1 1 0;
    min-width: calc(30 * var(--nds-spacing-100));
    padding-block: 0;
    padding-inline: var(--nds-spacing-300);
  }

  .nds-key-figures:not(.nds-key-figures--mobile):not(.nds-key-figures--no-divider)
    .nds-key-figures__item
    + .nds-key-figures__item {
    border-block-start: 0;
    border-inline-start: var(--nds-border-width-thin) solid var(--nds-color-border-divider);
  }
}

@media (prefers-reduced-motion: reduce) {
  .nds-key-figures[data-count-up='true'] .nds-key-figures__value--display {
    transition: none;
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Key figures

# Key figures
 A row of numbers with short labels that shows results at a glance.

 Updated 24 November 2026

#### Live example

 Key figures
Reset

-
 30,000 fellows trained in phase 1, from December 2023
 30,000

 fellows trained in phase 1, from December 2023

-
 270,000 places in phase 2, across three cohorts
 270,000

 places in phase 2, across three cohorts

-
 36 states plus the FCT. states where training runs
 36 + FCT

 states where training runs

 Source: 3MTT programme website, November 2026.

 Controls
Reset

 | Property | Control | What it does |
| Divider | On Select an option On Off | Lines between figures. Off inside cards. |
| Source | | Where the figures come from, and the date. |
| Align | Center Left | Center on full-width sections. Left in cards. |

 \n \n
- \n 30,000 fellows trained in phase 1, from December 2023 \n 30,000

\n fellows trained in phase 1, from December 2023

\n \n
- \n 270,000 places in phase 2, across three cohorts \n 270,000

\n places in phase 2, across three cohorts

\n \n
- \n 36 states plus the FCT. states where training runs \n 36 + FCT

\n states where training runs

\n \n \n Source: 3MTT programme website, November 2026.

\n
","lang":"html"}]},{"id":"wordpress","hint":"Wire with your theme or block — the Kit does not ship a key figures block yet.","steps":[{"code":" \n \n \n
- \n 30,000 fellows trained in phase 1, from December 2023 \n 30,000

\n fellows trained in phase 1, from December 2023

\n \n
- \n 270,000 places in phase 2, across three cohorts \n 270,000

\n places in phase 2, across three cohorts

\n \n
- \n 36 states plus the FCT. states where training runs \n 36 + FCT

\n states where training runs

\n \n \n Source: 3MTT programme website, November 2026.

\n
\n ","lang":"html"}]},{"id":"react","hint":"Count up runs once when the row enters the viewport.","steps":[{"code":"import { KeyFigures } from \"@nigerian-design-system/react\";\n\n ","lang":"jsx"}]}]"> Key figures

 Copy HTML

 Copy and paste

 ` 30,000 fellows trained in phase 1, from December 2023 30,000 fellows trained in phase 1, from December 2023 270,000 places in phase 2, across three cohorts 270,000 places in phase 2, across three cohorts 36 states plus the FCT. states where training runs 36 + FCT states where training runs Source: 3MTT programme website, November 2026. `

 Wire with your theme or block — the Kit does not ship a key figures block yet.

 ` 30,000 fellows trained in phase 1, from December 2023 30,000 fellows trained in phase 1, from December 2023 270,000 places in phase 2, across three cohorts 270,000 places in phase 2, across three cohorts 36 states plus the FCT. states where training runs 36 + FCT states where training runs Source: 3MTT programme website, November 2026. `

 Count up runs once when the row enters the viewport.

 `import { KeyFigures } from "@nigerian-design-system/react" ; `

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Use key figures to surface a few headline numbers people can scan quickly — programme results, service
reach or impact. Keep labels plain and cite the source.

#### Use key figures for

- Impact on a landing or about page, such as people served or places covered
- Programme outcomes with a clear source and date
- Three headline numbers, or four on mobile when the extra figure matters
#### Don’t use key figures for

- Long explanations (use body copy or a table)
- Vanity metrics with no source
- More than four figures in one row

#### Variants and states
 Desktop row, mobile stack, center or left alignment, and dividers on or off.

-
 30,000 fellows trained in phase 1, from December 2023
 30,000

 fellows trained in phase 1, from December 2023

-
 270,000 places in phase 2, across three cohorts
 270,000

 places in phase 2, across three cohorts

-
 36 states plus the FCT. states where training runs
 36 + FCT

 states where training runs

 Source: 3MTT programme website, November 2026.

#### Desktop · Divider on · Center
 Default. Three figures in a row with vertical dividers and a source line.

-
 30,000 fellows trained in phase 1, from December 2023
 30,000

 fellows trained in phase 1, from December 2023

-
 270,000 places in phase 2, across three cohorts
 270,000

 places in phase 2, across three cohorts

-
 36 states plus the FCT. states where training runs
 36 + FCT

 states where training runs

 Source: 3MTT programme website, November 2026.

#### Desktop · Divider off · Center
 No lines between figures. Use inside cards or when dividers add noise.

-
 30,000 fellows trained in phase 1, from December 2023
 30,000

 fellows trained in phase 1, from December 2023

-
 270,000 places in phase 2, across three cohorts
 270,000

 places in phase 2, across three cohorts

-
 36 states plus the FCT. states where training runs
 36 + FCT

 states where training runs

 Source: 3MTT programme website, November 2026.

#### Desktop · Divider on · Left
 Left-aligned row with vertical dividers.

-
 30,000 fellows trained in phase 1, from December 2023
 30,000

 fellows trained in phase 1, from December 2023

-
 270,000 places in phase 2, across three cohorts
 270,000

 places in phase 2, across three cohorts

-
 36 states plus the FCT. states where training runs
 36 + FCT

 states where training runs

 Source: 3MTT programme website, November 2026.

#### Desktop · Divider off · Left
 Left-aligned without dividers, for compact cards.

-
 30,000 fellows trained in phase 1, from December 2023
 30,000

 fellows trained in phase 1, from December 2023

-
 270,000 places in phase 2, across three cohorts
 270,000

 places in phase 2, across three cohorts

-
 36 states plus the FCT. states where training runs
 36 + FCT

 states where training runs

-
 12 tech skills in phase 1
 12

 tech skills in phase 1

 Source: 3MTT programme website, November 2026.

#### Mobile · Divider on
 Four figures stack. Horizontal dividers between items.

-
 30,000 fellows trained in phase 1, from December 2023
 30,000

 fellows trained in phase 1, from December 2023

-
 270,000 places in phase 2, across three cohorts
 270,000

 places in phase 2, across three cohorts

-
 36 states plus the FCT. states where training runs
 36 + FCT

 states where training runs

-
 12 tech skills in phase 1
 12

 tech skills in phase 1

 Source: 3MTT programme website, November 2026.

#### Mobile · Divider off · Left
 Stacked layout, left-aligned, no dividers.

#### Specifications
 The properties of the nds-key-figures component. The same in HTML, WordPress and React.

 Key figures properties | Property | Type | Possible values | Description |
| align | string | center default left | Center on full-width sections. Left inside cards or left-aligned sections. |
| divider | boolean | true default false | Lines between figures. Off inside cards. |
| source | string | any text | Where the figures come from, and the date. Shown under the row. |
| countUp | boolean | true default false | Animates numeric values once when the row enters the viewport. Off with reduced motion. |
| items | array | value, label, optional fullValue | One list item per figure. Use fullValue when the display value is abbreviated. |

In code, key figures are a ` ` with one ` ` per figure. The page
 section gives the heading, padding and background. Screen readers read the full phrase from `.nds-sr-only`; display values use `aria-hidden="true"`.

#### Tokens
 Key figures tokens and contrast | Part | Token | Contrast on the page |
| Figure value | text/primary · Headline/large | 17.6:1 |
| Label | text/muted · Body/medium | 6.6:1 |
| Source | text/secondary · Body/small | 6.6:1 |
| Spacing | spacing/300 between row and source · spacing/100 between value and label | Item padding uses spacing/300 on desktop |
| Dividers | border/divider · 1px | Decorative separation between figures |

#### Use cases

#### Do

-
 1.2 trillion naira. invested in broadband since 2023
 ₦1.2T

 invested in broadband since 2023

-
 98% of schools connected in phase 1
 98%

 of schools connected in phase 1

-
 1,748 IT centres established
 1,748

 IT centres established

 Source: Federal Ministry of Communications, Innovation and Digital Economy, November 2026.

 Give exact figures with a unit, say what each one counts, and add a source with a date.

#### Don’t

-
 1.2 Investment
 1.2

 Investment

-
 Over 1,000 Centres
 Over 1,000

 Centres

-
 100% Target coverage by 2030
 100%

 Target coverage by 2030

 Don’t drop units, use rounded numbers with no context, or show targets as if they were results.

#### Layout
 How the row sits in a section and how much room each figure takes.

 Three on desktop, up to four on mobile Figures sit in a row from 768px. On smaller screens they stack. Use four only when the extra figure matters.
 Center on the page Default alignment for full-width impact sections. Switch to left inside cards or left-aligned copy.
 Dividers between figures Vertical on desktop, horizontal on mobile. Turn dividers off inside cards or dense layouts.
 Source under the row Name where the numbers come from and when they were published.
 The section owns the heading This component is the figure row only. Padding, background and section titles live on the parent section.

#### Copywriting
 How to write numbers, labels and sources.

 Exact figures “1,748”, not “over 1,700”.
 Always show the unit In the number or the label: “₦1.2T”, “98%”.

 Say what it counts “IT centres established”, in a few words.
 Give a source and date “Source: 3MTT programme website, November 2026.”

 Results, not targets Don’t show a target as if it were a result.

 Sentence case “People trained”, not “People Trained”.

#### Examples
 Key figures copy examples | Write | Don’t write | Why |
| 30,000 | 30K+ | Exact, no guessing. |
| ₦1.2 trillion | 1.2 | Shows the unit. |
| fellows trained in phase 1 | Fellows | Says what it counts. |
| 36 + FCT | 37 | Clear about what’s included. |
| Source: 3MTT, November 2026 | No source | People can check it. |

#### Accessibility
 Everyone gets the final value, whether or not they see the count.

 Keyboard interaction for key figures | Key | What it does |
| Tab | Key figures are not interactive. No focus stop, no tabindex. Tab moves on to the next link or control. |

-
 The figures are a list (`<ul>`), one `<li>` per figure, with the number and label together.
-
 Each number exists twice: a hidden copy with the final value, and the animated copy with `aria-hidden="true"`.
-
 There is no `aria-live`, `role="status"` or `role="timer"`. The count would be read out digit by digit.
-
 Short values have a full hidden version: “36 + FCT” is read as “36 states plus the FCT”.
-
 The count runs once, takes under 5 seconds and respects `prefers-reduced-motion` (WCAG 2.2.2, 2.3.3).
-
 Number 17.6:1 and label 6.6:1 on surface/canvas. Dividers are decorative CSS borders.
-
 At 200% and 400% zoom the desktop row switches to the mobile stack. Nothing is cut off.
-
 If the tab is hidden mid-count, the final value shows at once.
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [Understanding 1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) w3.org
- [Understanding 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) w3.org
- [Understanding 2.3.3 Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) w3.org
- [Data table, for many comparable numbers](/components/data-table/) This site

---

## video-embed

**Description:** A 16:9 video with a title and optional one-line description. The browser player supplies controls and captions.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `title` | string | true |  |  | false | Names the video and is the player’s accessible title. |
| `description` | string | false |  |  | false | Optional. One line on what the video shows. |
| `device` | string | false | `"desktop"` | `desktop`, `mobile` | false | Desktop or mobile width behaviour. |
| `posterUrl` | string | false |  |  | false | Poster image shown before play. Only the poster loads with the page. |
| `videoSrc` | string | false |  |  | false | MP4 source URL. Load when people press play when hosted off-page. |
| `captionsSrc` | string | false |  |  | false | WebVTT captions file for speech. |
| `transcriptHref` | string | false |  |  | false | Link to a transcript when the video has speech. |

#### Canonical HTML Template (`video-embed.html`)

```html
<!--
  NDS Video embed — canonical markup contract.
  16:9 video with title and optional description beneath the slot.
  NDS docs: https://www.figma.com/design/y1z07EWwEqlBOcsh5jcBWo/NDS-Website?node-id=538-151324
-->

<!-- @example desktop-with-description -->
<figure class="nds-video-embed {{deviceClass}}">
  <div class="nds-video-embed__media">
    <video
      class="nds-video-embed__video"
      controls
      preload="none"
      width="640"
      height="360"
      poster="{{posterUrl}}"
    >
      <source src="{{videoSrc}}" type="video/mp4" />
      <track kind="captions" src="{{captionsSrc}}" srclang="en" label="English" />
    </video>
  </div>
  <figcaption class="nds-video-embed__body">
    <p class="nds-video-embed__title">{{title}}</p>
    {{descriptionHtml}}
  </figcaption>
</figure>
<!-- @end -->

<!-- @example desktop-no-description -->
<figure class="nds-video-embed {{deviceClass}}">
  <div class="nds-video-embed__media">
    <video
      class="nds-video-embed__video"
      controls
      preload="none"
      width="640"
      height="360"
      poster="{{posterUrl}}"
    >
      <source src="{{videoSrc}}" type="video/mp4" />
      <track kind="captions" src="{{captionsSrc}}" srclang="en" label="English" />
    </video>
  </div>
  <figcaption class="nds-video-embed__body">
    <p class="nds-video-embed__title">{{title}}</p>
  </figcaption>
</figure>
<!-- @end -->

<!-- @example mobile-with-description -->
<figure class="nds-video-embed {{deviceClass}}">
  <div class="nds-video-embed__media">
    <video
      class="nds-video-embed__video"
      controls
      preload="none"
      width="640"
      height="360"
      poster="{{posterUrl}}"
    >
      <source src="{{videoSrc}}" type="video/mp4" />
      <track kind="captions" src="{{captionsSrc}}" srclang="en" label="English" />
    </video>
  </div>
  <figcaption class="nds-video-embed__body">
    <p class="nds-video-embed__title">{{title}}</p>
    {{descriptionHtml}}
  </figcaption>
</figure>
<!-- @end -->

<!-- @example mobile-no-description -->
<figure class="nds-video-embed {{deviceClass}}">
  <div class="nds-video-embed__media">
    <video
      class="nds-video-embed__video"
      controls
      preload="none"
      width="640"
      height="360"
      poster="{{posterUrl}}"
    >
      <source src="{{videoSrc}}" type="video/mp4" />
      <track kind="captions" src="{{captionsSrc}}" srclang="en" label="English" />
    </video>
  </div>
  <figcaption class="nds-video-embed__body">
    <p class="nds-video-embed__title">{{title}}</p>
  </figcaption>
</figure>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (Poster and captions load with the page; the video loads on play.)
```html
<figure class="nds-video-embed nds-video-embed--desktop">
  <div class="nds-video-embed__media">
    <video class="nds-video-embed__video" controls preload="none" width="640" height="360" poster="/media/register-business-poster.jpg" >
      <source src="/media/register-business.mp4" type="video/mp4" />
      <track kind="captions" src="/media/register-business-captions.vtt" srclang="en" label="English" />
    </video>
  </div>
  <figcaption class="nds-video-embed__body">
    <p class="nds-video-embed__title">
      How to register a business name
    </p>
    <p class="nds-video-embed__description">
      A walk-through of the online steps, from creating an account to paying the fee.
    </p>
  </figcaption>
</figure>
```
#### Platform: wordpress (Usage)
```html
<!-- wp:nds/video-embed {} -->
<figure class="nds-video-embed nds-video-embed--desktop">
  <div class="nds-video-embed__media">
    <video class="nds-video-embed__video" controls preload="none" width="640" height="360" poster="/media/register-business-poster.jpg" >
      <source src="/media/register-business.mp4" type="video/mp4" />
      <track kind="captions" src="/media/register-business-captions.vtt" srclang="en" label="English" />
    </video>
  </div>
  <figcaption class="nds-video-embed__body">
    <p class="nds-video-embed__title">
      How to register a business name
    </p>
    <p class="nds-video-embed__description">
      A walk-through of the online steps, from creating an account to paying the fee.
    </p>
  </figcaption>
</figure>
<!-- /wp:nds/video-embed -->
```
#### Platform: react (Usage)
```jsx
import { VideoEmbed } from "@nigerian-design-system/react";

<VideoEmbed
  title="How to register a business name"
  description="A walk-through of the online steps, from creating an account to paying the fee."
/>
```
#### Platform: php (Usage)
```php
use NDS\Components\VideoEmbed;

echo VideoEmbed::render([
  'title' => 'How to register a business name',
  'description' => 'A walk-through of the online steps, from creating an account to paying the fee.',
]);
```

```scss
.nds-video-embed {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  margin: 0;
  overflow: hidden;
  border: var(--nds-border-width-thin) solid var(--nds-color-border-subtle);
  border-radius: var(--nds-radius-050);
  background-color: var(--nds-color-surface-canvas);

  &__media {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 9;
    background-color: var(--nds-color-surface-muted);
  }

  &__video {
    display: block;
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    border: none;
    object-fit: cover;
    background-color: var(--nds-color-surface-muted);
    vertical-align: top;
  }

  &__slot {
    display: block;
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    background-color: var(--nds-color-surface-muted);
  }

  &__body {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--nds-spacing-100);
    width: 100%;
    margin: 0;
    padding: var(--nds-spacing-200);
    overflow-wrap: anywhere;
  }

  &__title {
    margin: 0;
    width: 100%;
    font-size: var(--nds-typography-title-small-size);
    font-weight: var(--nds-typography-title-small-weight);
    line-height: var(--nds-typography-title-small-line-height);
    letter-spacing: var(--nds-typography-title-small-letter-spacing);
    color: var(--nds-color-text-primary);
  }

  &__description {
    margin: 0;
    width: 100%;
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
    color: var(--nds-color-text-secondary);
  }

  &--desktop {
    width: 100%;
    max-width: 33rem;
  }

  &--mobile {
    width: 100%;
    max-width: 21.4375rem;
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Video embed

# Video embed
 A 16:9 slot for a video, with a title and an optional description. The browser’s own player supplies
play, captions and the other controls.

 Updated 6 November 2026

#### Live example

 Video embed
Reset

|

 How to register a business name

 A walk-through of the online steps, from creating an account to paying the fee.

 Controls
Reset

 | Property | Control | What it does |
| Device | Desktop Select an option Desktop Mobile | Desktop or mobile |
| Title | | Says what the video shows |
| Description | On Off | On or off |

 \n \n \n \n
| \n \n
\n \n \n How to register a business name\n

\n \n A walk-through of the online steps, from creating an account to paying the fee.\n

\n \n ","lang":"html"}]},{"id":"wordpress","hint":"Usage","steps":[{"code":" \n \n \n \n \n
| \n \n
\n \n \n How to register a business name\n

\n \n A walk-through of the online steps, from creating an account to paying the fee.\n

\n \n \n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { VideoEmbed } from \"@nigerian-design-system/react\";\n\n ","lang":"jsx"}]},{"id":"php","hint":"Usage","steps":[{"code":"use NDS\\Components\\VideoEmbed;\n\necho VideoEmbed::render([\n 'title' => 'How to register a business name',\n 'description' => 'A walk-through of the online steps, from creating an account to paying the fee.',\n]);","lang":"php"}]}]"> Video embed

 Copy HTML

 Poster and captions load with the page; the video loads on play.

 ` How to register a business name A walk-through of the online steps, from creating an account to paying the fee. `

 Usage

 ` How to register a business name A walk-through of the online steps, from creating an account to paying the fee. `

 Usage

 `import { VideoEmbed } from "@nigerian-design-system/react" ; `

 Usage

 `use NDS\Components\VideoEmbed; echo VideoEmbed::render([ 'title' => 'How to register a business name' , 'description' => 'A walk-through of the online steps, from creating an account to paying the fee.' , ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Use a video when moving pictures explain something text can’t, like a process or a place. Always give
a text alternative, and only if it’s worth the data on a slow or metered connection.

#### Use a video embed for

- A process people need to see, like registering online
- A short public address, with a transcript
- Showing a place, like how to find an office
#### Don’t use a video embed for

- Simple instructions (use numbered steps)
- Decorative or looping clips
- Live streams or webinars (link to the platform)

#### Variants
 Desktop or mobile, with or without a description.

|

 How to register a business name

 A walk-through of the online steps, from creating an account to paying the fee.

#### Desktop
 Title and a one-line description under the video.

|

 How to register a business name

#### Desktop · no description
 Title only when space is tight.

|

 How to register a business name

 A walk-through of the online steps, from creating an account to paying the fee.

#### Mobile
 Full width with 16px margins on the page.

|

 How to register a business name

#### Mobile · no description
 The shortest version, for lists of videos.

#### Specifications
 Video embed properties | Property | Type | Possible values | Description |
| title | string | any text | Names the video and is the player’s accessible title. |
| description | string | any text | Optional. One line on what the video shows. |
| device | string | desktop default mobile | Desktop or mobile width behaviour. |
| posterUrl | string | any text | Poster image shown before play. Only the poster loads with the page. |
| videoSrc | string | any text | MP4 source URL. Load when people press play when hosted off-page. |
| captionsSrc | string | any text | WebVTT captions file for speech. |
| transcriptHref | string | any text | Link to a transcript when the video has speech. |

In code, use `video` with `controls` and `preload="none"` and a `poster`, plus `track kind="captions"`, inside a `figure` with the
 title in the `figcaption`. Only the poster loads with the page, and nothing plays on its
 own. For a hosted video, load the player only when people press play.

#### Use cases
 How-to video Walk people through a process they need to see.
 Public address A short clip with a published transcript link.
 Office tour Show a place when words are not enough.

#### Layout
 16:9 slot The video area keeps a 16:9 aspect ratio at every width.
 Text under the video
Title and optional description sit in the body area with card padding.

 Mobile The component is full width; page margins stay 16px on a phone.

#### Copywriting
 Title Say what the video shows, not “Video 1”.
 Description One line on what people will learn or see.
 Transcript Link to a transcript when someone speaks.

#### Accessibility
 Keyboard interaction for the video player | Key | What it does |
| Tab | Moves into the video and its native controls. |
| Space or Enter | Play or pause when the video control has focus. |

-
 Use a title that names the video; it is the accessible name for the player.
-
 Provide WebVTT captions when someone speaks.
-
 Add a transcript link when speech is not fully covered by captions.
-
 Use preload="none" so video data does not load until play.
-
 Do not autoplay.
#### For developers
 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [NDS Video embed (Figma)](https://www.figma.com/design/y1z07EWwEqlBOcsh5jcBWo/NDS-Website?node-id=538-151324&m=dev) figma.com
- [WCAG 2.2: Audio-only and Video-only (Prerecorded), 1.2.1](https://www.w3.org/WAI/WCAG22/Understanding/audio-only-and-video-only-prerecorded.html) w3.org
- [WCAG 2.2: Captions (Prerecorded), 1.2.2](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html) w3.org

---

