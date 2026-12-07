# NDS Components: Navigation & Page Chrome

Canonical markup contracts (`@nigerian-design-system/templates` v1.2.0), component specs (`@nigerian-design-system/component-spec` v1.2.0), multi-platform code examples (HTML, WordPress, React, PHP), token pairings, layout rules, and accessibility requirements.

**Included:** `banner`, `header`, `lockup`, `footer`, `breadcrumb`, `pagination`, `tabs`, `stepper`, `language-switcher`

---

## banner

**Description:** A full-width bar at the top of the page for site-wide announcements or to mark an official government site.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `message` | string | true |  |  | false | Required. What and when. 90 characters at most on mobile. |
| `type` | string | false | `"site-wide"` |  | false | site-wide for announcements; official to mark a government site. |
| `linkText` | string | false |  |  | false | Optional. Names a destination link. Pass linkHref with it. |
| `linkHref` | string | false |  |  | false | Where the site-wide link goes. |
| `knowText` | string | false |  |  | false | Official banner only. Link label. Defaults to “How you know”. |
| `knowHref` | string | false |  |  | false | Official banner only. Where the “How you know” link goes. |
| `showContact` | boolean | false | `false` |  | false | Official banner only. Adds phone and email on desktop. |

#### Canonical HTML Template (`banner.html`)

```html
<!--
  NDS Banner — canonical markup contract.
  Site-wide: section[aria-label="Site announcement"] before the header; dismiss always present.
  Official: section[aria-label="Official website"]; not dismissible.
  Do not use role="alert".
-->

<!-- @example site-wide-with-link -->
<section class="nds-banner nds-banner--site-wide" aria-label="Site announcement">
  <div class="nds-banner__inner">
    <div class="nds-banner__layout">
      <div class="nds-banner__content">
        <p class="nds-banner__message">{{message}}</p>
        <div class="nds-banner__link-row">
          <a class="nds-link nds-link--md nds-banner__link" href="{{linkHref}}">{{linkText}}</a>
        </div>
      </div>
      <button type="button" class="nds-banner__dismiss" aria-label="Dismiss announcement">
        <svg class="nds-banner__dismiss-icon" width="24" height="24" focusable="false" aria-hidden="true">
          <use href="#nds-icon-close"></use>
        </svg>
      </button>
    </div>
  </div>
</section>
<!-- @end -->

<!-- @example site-wide-no-link -->
<section class="nds-banner nds-banner--site-wide" aria-label="Site announcement">
  <div class="nds-banner__inner">
    <div class="nds-banner__layout">
      <div class="nds-banner__content">
        <p class="nds-banner__message">{{message}}</p>
      </div>
      <button type="button" class="nds-banner__dismiss" aria-label="Dismiss announcement">
        <svg class="nds-banner__dismiss-icon" width="24" height="24" focusable="false" aria-hidden="true">
          <use href="#nds-icon-close"></use>
        </svg>
      </button>
    </div>
  </div>
</section>
<!-- @end -->

<!-- @example site-wide-short -->
<section class="nds-banner nds-banner--site-wide nds-banner--short" aria-label="Site announcement">
  <div class="nds-banner__inner">
    <div class="nds-banner__layout">
      <div class="nds-banner__content">
        <p class="nds-banner__message">{{message}}</p>
      </div>
      <button type="button" class="nds-banner__dismiss" aria-label="Dismiss announcement">
        <svg class="nds-banner__dismiss-icon" width="24" height="24" focusable="false" aria-hidden="true">
          <use href="#nds-icon-close"></use>
        </svg>
      </button>
    </div>
  </div>
</section>
<!-- @end -->

<!-- @example official -->
<section class="nds-banner nds-banner--official" aria-label="Official website">
  <div class="nds-banner__inner">
    <div class="nds-banner__official">
      <svg class="nds-banner__official-icon" width="16" height="16" focusable="false" aria-hidden="true">
        <use href="#nds-icon-shield-check"></use>
      </svg>
      <p class="nds-banner__official-text">
        <span class="nds-banner__official-text--short">Official government website</span>
        <span class="nds-banner__official-text--full">An official website of the Federal Government of Nigeria</span>
      </p>
      <a class="nds-link" href="{{knowHref}}">{{knowText}}</a>
    </div>
  </div>
</section>
<!-- @end -->

<!-- @example official-contact -->
<section class="nds-banner nds-banner--official" aria-label="Official website">
  <div class="nds-banner__inner">
    <div class="nds-banner__official">
      <svg class="nds-banner__official-icon" width="16" height="16" focusable="false" aria-hidden="true">
        <use href="#nds-icon-shield-check"></use>
      </svg>
      <p class="nds-banner__official-text">
        <span class="nds-banner__official-text--short">Official government website</span>
        <span class="nds-banner__official-text--full">An official website of the Federal Government of Nigeria</span>
      </p>
      <a class="nds-link" href="{{knowHref}}">{{knowText}}</a>
      <div class="nds-banner__contact">
        <a class="nds-link" href="{{phoneHref}}">{{phoneText}}</a>
        <a class="nds-link" href="{{emailHref}}">{{emailText}}</a>
      </div>
    </div>
  </div>
</section>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (HTML)
```html
<section class="nds-banner nds-banner--site-wide" aria-label="Site announcement">
  <div class="nds-banner__inner">
    <div class="nds-banner__layout">
      <div class="nds-banner__content">
        <p class="nds-banner__message">
          Online services unavailable Saturday 8 November, 10pm to 2am.
        </p>
        <div class="nds-banner__link-row">
          <a class="nds-link nds-link--md nds-banner__link" href="/notice">
            Read the notice
          </a>
        </div>
      </div>
      <button type="button" class="nds-banner__dismiss" aria-label="Dismiss announcement">
        <svg class="nds-banner__dismiss-icon" width="24" height="24" focusable="false" aria-hidden="true">
          <use href="#nds-icon-close">
          </use>
        </svg>
      </button>
    </div>
  </div>
</section>
```
#### Platform: react (Usage)
```jsx
import { Banner } from "@nigerian-design-system/react";

<Banner
  type="site-wide"
  message="Online services unavailable Saturday 8 November, 10pm to 2am."
  linkText="Read the notice"
  linkHref="/notice"
/>
```
#### Platform: wordpress (WordPress)
```html
<!-- wp:nds/banner {} -->
<section class="nds-banner nds-banner--site-wide" aria-label="Site announcement">
  <div class="nds-banner__inner">
    <div class="nds-banner__layout">
      <div class="nds-banner__content">
        <p class="nds-banner__message">
          Online services unavailable Saturday 8 November, 10pm to 2am.
        </p>
        <div class="nds-banner__link-row">
          <a class="nds-link nds-link--md nds-banner__link" href="/notice">
            Read the notice
          </a>
        </div>
      </div>
      <button type="button" class="nds-banner__dismiss" aria-label="Dismiss announcement">
        <svg class="nds-banner__dismiss-icon" width="24" height="24" focusable="false" aria-hidden="true">
          <use href="#nds-icon-close">
          </use>
        </svg>
      </button>
    </div>
  </div>
</section>
<!-- /wp:nds/banner -->
```
#### Platform: php (Usage)
```php
use NDS\Components\Banner;

echo Banner::render([
  'type' => 'site-wide',
  'message' => 'Online services unavailable Saturday 8 November, 10pm to 2am.',
  'linkText' => 'Read the notice',
  'linkHref' => '/notice',
]);
```

```scss
.nds-banner {
  /* Figma Close Small is 24px in a 32px hit target (size-icon-md is 20px). */
  --nds-banner-dismiss-icon-size: var(--nds-spacing-300);
  --nds-banner-official-icon-size: var(--nds-spacing-200);

  box-sizing: border-box;
  width: 100%;
  margin: 0;

  &__inner {
    box-sizing: border-box;
    width: 100%;
    max-width: var(--nds-grid-container-max);
    margin-inline: auto;
    container-type: inline-size;
    container-name: nds-banner;
  }

  &__layout {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--nds-spacing-200);
  }

  &__content {
    flex: 1 1 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--nds-spacing-025);
    min-width: 0;
    overflow: hidden;
    margin: 0;
    padding: 0;
  }

  :where(p) {
    margin: 0;
  }

  &__message {
    margin: 0;
    padding: 0;
    width: 100%;
    font-size: var(--nds-typography-body-small-emphasized-size);
    font-weight: var(--nds-typography-body-small-emphasized-weight);
    line-height: var(--nds-typography-body-small-emphasized-line-height);
    letter-spacing: var(--nds-typography-body-small-emphasized-letter-spacing);
    color: inherit;
  }

  &__link-row {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
    margin: 0;
    padding-block: var(--nds-spacing-075);
    padding-inline: 0;
  }

  &__dismiss {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--nds-spacing-400);
    height: var(--nds-spacing-400);
    min-width: var(--nds-spacing-400);
    min-height: var(--nds-spacing-400);
    margin: 0;
    padding: 0;
    border: none;
    border-radius: var(--nds-radius-025);
    background: transparent;
    cursor: pointer;
    transition: background-color var(--nds-motion-duration-normal);

    &:focus {
      outline: none;
    }
  }

  &__dismiss-icon {
    display: block;
    width: var(--nds-banner-dismiss-icon-size);
    height: var(--nds-banner-dismiss-icon-size);
    fill: currentColor;
  }

  &--site-wide {
    background-color: var(--nds-color-static-naija-green);
    color: var(--nds-color-text-white);

    .nds-banner__message {
      color: var(--nds-color-text-white);
    }

    /* Mobile (Figma 375): spacing/150 block, 16px start, 8px end, row gap spacing/200 */
    .nds-banner__inner {
      padding-block: var(--nds-spacing-150);
      padding-inline: var(--nds-spacing-200) var(--nds-spacing-100);
    }

    .nds-banner__layout {
      align-items: flex-start;
      gap: var(--nds-spacing-200);
    }

    /* Desktop: spacing/075 block, spacing/200 inline — not grid-margin (32/64). */
    @container nds-banner (min-width: 48rem) {
      .nds-banner__inner {
        padding-block: var(--nds-spacing-075);
        padding-inline: var(--nds-spacing-200);
      }

      .nds-banner__content:has(.nds-banner__link-row) {
        flex-direction: row;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--nds-spacing-100);
      }

      .nds-banner__link-row {
        width: auto;
        padding-block: 0;
      }
    }

    .nds-banner__dismiss {
      color: var(--nds-color-text-white);

      &:hover {
        background: color-mix(in srgb, var(--nds-color-text-white) 12%, transparent);
      }

      &:focus-visible {
        outline: var(--nds-border-width-thick) solid transparent;
        box-shadow:
          0 0 0 var(--nds-border-width-thin) var(--nds-color-static-naija-green),
          0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
            var(--nds-color-text-white);
      }
    }

    /* Double root class so docs `.sl-markdown-content .not-content a.nds-link` cannot win. */
    &.nds-banner a.nds-link.nds-banner__link {
      color: var(--nds-color-text-white);
      font-size: var(--nds-typography-body-small-emphasized-size);
      line-height: var(--nds-typography-body-small-emphasized-line-height);
      letter-spacing: var(--nds-typography-body-small-emphasized-letter-spacing);
      font-weight: var(--nds-typography-body-small-emphasized-weight);
      text-decoration: underline;
      text-decoration-thickness: var(--nds-border-width-thin);
      text-underline-offset: var(--nds-spacing-050);

      &:hover {
        color: var(--nds-color-text-white);
        text-decoration-thickness: var(--nds-border-width-thick);
      }

      &:active,
      &:visited {
        color: var(--nds-color-text-white);
      }

      &:focus-visible {
        outline: var(--nds-border-width-thick) solid transparent;
        box-shadow:
          0 0 0 var(--nds-border-width-thin) var(--nds-color-static-naija-green),
          0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
            var(--nds-color-text-white);
        border-radius: var(--nds-radius-025);
      }
    }
  }

  /* Short messages stay vertically centred; padding matches the default site-wide variant. */
  &--site-wide.nds-banner--short {
    .nds-banner__layout {
      align-items: center;
    }
  }

  &--official {
    background-color: var(--nds-color-surface-container);
    color: var(--nds-color-text-primary);

    /* Mobile: spacing/100 block, spacing/200 inline */
    .nds-banner__inner {
      padding-block: var(--nds-spacing-100);
      padding-inline: var(--nds-spacing-200);
    }

    /* Desktop: spacing/100 block, spacing/500 (40px) inline — not grid-margin. */
    @container nds-banner (min-width: 48rem) {
      .nds-banner__inner {
        padding-block: var(--nds-spacing-100);
        padding-inline: var(--nds-spacing-500);
      }
    }
  }

  &__official {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--nds-spacing-100);
    margin: 0;
    padding: 0;
  }

  &__official-icon {
    flex-shrink: 0;
    display: block;
    width: var(--nds-banner-official-icon-size);
    height: var(--nds-banner-official-icon-size);
    color: var(--nds-color-static-naija-green);
    fill: currentColor;
  }

  &__official-text {
    margin: 0;
    padding: 0;
    /* Mobile: Label/small */
    font-size: var(--nds-typography-label-small-size);
    font-weight: var(--nds-typography-label-small-weight);
    line-height: var(--nds-typography-label-small-line-height);
    letter-spacing: var(--nds-typography-label-small-letter-spacing);
    color: var(--nds-color-text-primary);
  }

  &__official-text--full {
    display: none;
  }

  @container nds-banner (min-width: 48rem) {
    .nds-banner__official-text {
      font-size: var(--nds-typography-label-medium-size);
      font-weight: var(--nds-typography-label-medium-weight);
      line-height: var(--nds-typography-label-medium-line-height);
      letter-spacing: var(--nds-typography-label-medium-letter-spacing);
    }

    .nds-banner__official-text--short {
      display: none;
    }

    .nds-banner__official-text--full {
      display: inline;
    }
  }

  /* Official “How you know” matches label size (not nds-link--sm caption). */
  &--official a.nds-link {
    font-size: var(--nds-typography-label-small-size);
    font-weight: var(--nds-typography-label-small-weight);
    line-height: var(--nds-typography-label-small-line-height);
    letter-spacing: var(--nds-typography-label-small-letter-spacing);

    @container nds-banner (min-width: 48rem) {
      font-size: var(--nds-typography-label-medium-size);
      font-weight: var(--nds-typography-label-medium-weight);
      line-height: var(--nds-typography-label-medium-line-height);
      letter-spacing: var(--nds-typography-label-medium-letter-spacing);
    }
  }

  &__contact {
    display: none;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--nds-spacing-100);
    width: 100%;
    margin: 0;
    padding: 0;

    @media (min-width: 48rem) {
      display: inline-flex;
      width: auto;
      margin-inline-start: var(--nds-spacing-100);
    }
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Banner

# Banner
 A full-width bar at the very top of the page. The site-wide banner carries a short, time-bound
announcement for the whole site. The official banner tells people the site belongs to the Federal
Government.

 Updated 3 November 2026

#### Live example

 Banner
Reset

 Online services unavailable Saturday 8 November, 10pm to 2am.

 [Read the notice](/notice)

 Controls
Reset

 | Property | Control | What it does |
| Type | Site-wide Select an option Site-wide Official | Site-wide or official |
| Message | | What and when, in one line |
| Link text | | Names where the link goes |

 \n \n \n \n \n Online services unavailable Saturday 8 November, 10pm to 2am.\n

\n \n \n Read the notice\n \n
\n
\n \n \n \n
\n
\n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { Banner } from \"@nigerian-design-system/react\";\n\n ","lang":"jsx"}]},{"id":"wordpress","hint":"WordPress","steps":[{"code":" \n \n \n \n \n \n Online services unavailable Saturday 8 November, 10pm to 2am.\n

\n \n \n Read the notice\n \n
\n
\n \n \n \n
\n
\n \n ","lang":"html"}]},{"id":"php","hint":"Usage","steps":[{"code":"use NDS\\Components\\Banner;\n\necho Banner::render([\n 'type' => 'site-wide',\n 'message' => 'Online services unavailable Saturday 8 November, 10pm to 2am.',\n 'linkText' => 'Read the notice',\n 'linkHref' => '/notice',\n]);","lang":"php"}]}]"> Banner

 Copy HTML

 HTML

 ` Online services unavailable Saturday 8 November, 10pm to 2am. Read the notice `

 WordPress

 ` Online services unavailable Saturday 8 November, 10pm to 2am. Read the notice `

 Usage

 `import { Banner } from "@nigerian-design-system/react" ; `

 Usage

 `use NDS\Components\Banner; echo Banner::render([ 'type' => 'site-wide' , 'message' => 'Online services unavailable Saturday 8 November, 10pm to 2am.' , 'linkText' => 'Read the notice' , 'linkHref' => '/notice' , ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Use a banner for a time-bound message that affects the whole site: it affects more than one page or
service, has a start and an end, and fits in two lines on a phone. Every banner costs screen
height, so keep it short and remove it when it expires.

#### Use a banner for

- Scheduled maintenance that affects every service
- Office closures and public holidays
- A new service or policy change, for two weeks at most
#### Don’t use a banner for

- A problem on one page or form (use an alert)
- Feedback after an action (use a toast)
- Marketing, promotion or cookie choices

#### Types
 Site-wide or official.

 Online services unavailable Saturday 8 November, 10pm to 2am.

 [Read the notice](/notice)

#### Site-wide · with link
 A message and one link to the full notice. On mobile the link sits below the message.

 Offices closed Monday 1 December for the public holiday.

#### Site-wide · no link
 Turn the link off when the message says everything.

 Official government website
 An official website of the Federal Government of Nigeria

 [How you know](/how-you-know)

#### Official
 On every page, above the masthead. It can’t be dismissed.

 Offices closed Monday 1 December.

#### Site-wide · short
 One line, about 45 characters. Short messages give the most height back.

#### Specifications
 The properties of the nds-banner component. The same in HTML, WordPress and React.

 Banner properties | Property | Type | Possible values | Description |
| message | string | any text | Required. What and when, 90 characters at most on mobile. |
| type | string | site-wide default official | Site-wide is an announcement; official marks a government site. |
| linkText | string | any text | Optional. Names the destination. Pass linkHref with it. |
| showContact | boolean | false default true | Official banner only. Adds phone and email on desktop. |

In code, the site-wide banner is a ` ` before the header. The
 dismiss button is always there. A dismissed banner stays hidden for the visit and returns when the
 message changes. Don’t use `role="alert"`.

#### Tokens
 Banner tokens and contrast | Part | Token | Contrast on the page |
| Container | Naija Green · spacing/075 + spacing/200 (desktop) · spacing/150 + 16/8 (mobile) · content max grid/container-max 1200 | Border is decorative |
| Message | Body/small-emphasized · text/white | 5.8:1 |
| Link | nds-link, white and underlined | 5.8:1 |
| Dismiss (32px target) | icon/Close Small, 24px · text/white | 5.8:1 |
| Focus ring | border/focus on green, to be fixed | 1.3:1 |
| Official banner | surface/container · Label/small (mobile) · Label/medium (desktop) · spacing/500 inline on desktop · text/primary | 15.0:1 · link 4.7:1 |

#### Use cases

#### Do

 Online services unavailable Saturday 8 November, 10pm to 2am.

 [Read the notice](/notice)

 Keep it to one line where you can, with one link named by its destination.

#### Don’t

 Exciting news! We are delighted to announce that a brand new online service is now live. Visit today to learn more about everything it offers.

 [Read the notice](/notice)

 Don’t write long or promotional messages, or add a button. Link to a page instead.

#### Layout
 Where a banner sits and how much room it takes.

 Above the header At the very top of the page, above the official banner and the masthead.
 Not sticky Scrolls away with the page. It must not cover other content.
 One at a time Show only the most important site-wide banner.
 90 characters on mobile Aim for one line, about 45 characters. Up to 90 characters on mobile.
 Link below on mobile The link sits on its own row (32px), clear of the dismiss control.

#### Copywriting
 How to write banner messages.

 Say what and when Online services unavailable Saturday 8 November, 10pm to 2am.

 Front-load the change Start with what changes for people, not with “We are pleased to announce”.

 Name the link “Read the notice”, not “Click here”.
 One link at most The detail belongs on the page it links to.

 Set an end date Remove the banner when it expires.
 Plain words No hype, and sentence case.

#### Examples
 Banner copywriting examples | Write | Don’t write | Why |
| Online services unavailable Saturday 8 November, 10pm to 2am. | Scheduled maintenance | Says what and when. |
| Read the notice | Click here | Names the destination. |
| Offices closed Monday 1 December | Public holiday notice | Says what it means for people. |
| Apply for a passport online from 1 January | Exciting news! New service launched | Plain words, no hype. |
| Fees change on 1 March | FEES ARE CHANGING | Sentence case. |

#### Accessibility
 The site-wide banner is a labelled region at the top of the page. It never takes focus on load, and
it scrolls away with the page so it does not cover content. Keyboard users reach the link and dismiss
control after the skip link; screen readers hear the region name and dismiss label.

 Keyboard interaction for the banner | Key | What it does |
| Tab | Moves to the link, then the dismiss button, after the skip link. |
| Shift + Tab | Moves back. |
| Enter or Space | Follows the link or activates dismiss. |

-
 Site-wide: section with aria-label="Site announcement"; dismiss is labelled “Dismiss announcement” (WCAG 4.1.2).
-
 Don’t use role="alert" on load. Use role="status" only if the banner appears while someone is already on the page (WCAG 4.1.3).
-
 The banner region never takes focus (WCAG 2.4.11). It is not sticky.
-
 Message and link on Naija Green are 5.83:1 (WCAG 1.4.3). Links are underlined (WCAG 1.4.1).
-
 Dismiss target is 32px (WCAG 2.5.8). The focus ring on green is to be fixed; until then, use a white outline on green.
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Contrast (Minimum), 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) w3.org
- [WCAG 2.2: Status messages, 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) w3.org
- [NDS Link](/components/link/) This site
- [NDS Alert](/components/alert/) This site

---

## header

**Description:** Site masthead with organisation lockup, optional search, primary navigation, optional ReportGov control, and the Naija Green brand rule.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `device` | enum | false | `"desktop"` | `desktop`, `mobile` | false | Desktop shows inline navigation. Mobile uses a menu trigger and full-width rows. |
| `organisation` | object | true |  |  | false | Required. Composed lockup markup (see Lockup) linking to the site home page. |
| `search` | boolean | false | `true` |  | false | Optional. Desktop: search field in the identity row. Mobile: 44px search button in the nav row. |
| `showReportGov` | boolean | false | `true` |  | false | Optional. When true, shows the red ReportGov special button at the end of the nav row. |
| `navigation` | array | true |  |  | false | Required. Top-level sections. Each item has a label, href and optional subMenu. |
| `subMenu` | enum | false |  | `list`, `rich` | false | Per navigation item. List is a simple link list. Rich adds a short heading above the links. |
| `mobileMenu` | enum | false | `"drill-down"` | `drill-down`, `dropdown` | false | Mobile only. Drill-down pushes a full-screen panel per section. Dropdown opens sections in place. |
| `state` | enum | false | `"default"` | `default`, `loading` | false | Loading shows skeleton placeholders and aria-busy on the banner. |

#### Canonical HTML Template (`header.html`)

```html
<!--
  NDS Header — site masthead (role="banner").
  One per page: identity row (lockup + optional search), nav row (primary nav + optional ReportGov), 4px brand rule.
  Device: nds-header--desktop | nds-header--mobile on the root.
  Loading: nds-header--loading on the root (skeleton content in placeholders).
  Mobile menu pattern: nds-header--menu-drill-down | nds-header--menu-dropdown.
  Lockup, search field, navigation list and ReportGov control are composed via placeholders.
-->

<!-- @example desktop-with-search -->
<header class="nds-header{{rootClass}}{{loadingClass}}" role="banner">
  <div class="nds-header__inner">
    <div class="nds-header__identity-row">
      {{lockupHtml}}
      {{searchHtml}}
    </div>
    <div class="nds-header__divider" aria-hidden="true"></div>
    <div class="nds-header__nav-row">
      <nav class="nds-primary-nav" aria-label="Main">
        {{navigationHtml}}
      </nav>
      {{reportGovHtml}}
      {{navToolsHtml}}
    </div>
    <div class="nds-header__divider" aria-hidden="true"></div>
  </div>
  <div class="nds-header__brand-rule" aria-hidden="true"></div>
</header>
<!-- @end -->

<!-- @example desktop-without-search -->
<header class="nds-header{{rootClass}}{{loadingClass}}" role="banner">
  <div class="nds-header__inner">
    <div class="nds-header__identity-row">
      {{lockupHtml}}
      {{searchHtml}}
    </div>
    <div class="nds-header__divider" aria-hidden="true"></div>
    <div class="nds-header__nav-row">
      <nav class="nds-primary-nav" aria-label="Main">
        {{navigationHtml}}
      </nav>
      {{reportGovHtml}}
      {{navToolsHtml}}
    </div>
    <div class="nds-header__divider" aria-hidden="true"></div>
  </div>
  <div class="nds-header__brand-rule" aria-hidden="true"></div>
</header>
<!-- @end -->

<!-- @example mobile -->
<header class="nds-header{{rootClass}}{{loadingClass}}" role="banner">
  <div class="nds-header__inner">
    <div class="nds-header__identity-row">
      {{lockupHtml}}
      {{searchHtml}}
    </div>
    <div class="nds-header__divider" aria-hidden="true"></div>
    <div class="nds-header__nav-row">
      <nav class="nds-primary-nav" aria-label="Main">
        {{navigationHtml}}
      </nav>
      {{reportGovHtml}}
      {{navToolsHtml}}
    </div>
    <div class="nds-header__divider" aria-hidden="true"></div>
  </div>
  <div class="nds-header__brand-rule" aria-hidden="true"></div>
</header>
<!-- @end -->

<!-- @example loading -->
<header class="nds-header{{rootClass}}{{loadingClass}}" role="banner" aria-busy="true">
  <div class="nds-header__inner">
    <div class="nds-header__identity-row">
      {{lockupHtml}}
      {{searchHtml}}
    </div>
    <div class="nds-header__divider" aria-hidden="true"></div>
    <div class="nds-header__nav-row">
      <nav class="nds-primary-nav" aria-label="Main">
        {{navigationHtml}}
      </nav>
      {{reportGovHtml}}
      {{navToolsHtml}}
    </div>
    <div class="nds-header__divider" aria-hidden="true"></div>
  </div>
  <div class="nds-header__brand-rule" aria-hidden="true"></div>
</header>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (Core markup for this preview. Connect disclosure and mobile search buttons to your site’s interactions.)
```html
<header class="nds-header nds-header--desktop" role="banner">
  <div class="nds-header__inner">
    <div class="nds-header__identity-row">
      <a class="nds-lockup nds-lockup--ministry nds-lockup--desktop" href="/" aria-label="Federal Ministry of Communications, Innovation and Digital Economy, home">
        <img class="nds-lockup__coat-of-arms" src="/images/coat-of-arms.png" width="66" height="56" alt="">
        <span class="nds-lockup__divider" aria-hidden="true">
        </span>
        <span class="nds-lockup__text">
          <span class="nds-lockup__prefix">
            Federal Ministry of
          </span>
          <span class="nds-lockup__name">
            Communications, Innovation and Digital Economy
          </span>
        </span>
      </a>
      <div class="nds-header__search">
        <form class="nds-text-input nds-text-input--search" role="search" action="/search" method="get">
          <label class="nds-text-input__label nds-sr-only" for="header-site-search">
            Search website
          </label>
          <div class="nds-text-input__control-wrap">
            <input class="nds-text-input__control" type="search" id="header-site-search" name="q" placeholder="Search website" />
            <button type="submit" class="nds-text-input__search-action" aria-label="Search">
              <svg class="nds-text-input__search-icon" aria-hidden="true" focusable="false">
                <use href="#nds-icon-search">
                </use>
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
    <div class="nds-header__divider" aria-hidden="true">
    </div>
    <div class="nds-header__nav-row">
      <nav class="nds-primary-nav" aria-label="Main">
        <ul class="nds-primary-nav__list nds-primary-nav__list--desktop">
          <li class="nds-primary-nav__item">
            <a class="nds-primary-nav__link nds-primary-nav__link--current" href="/" aria-current="page">
              Home
            </a>
          </li>
          <li class="nds-primary-nav__item">
            <a class="nds-primary-nav__link" href="/services">
              Services
            </a>
          </li>
          <li class="nds-primary-nav__item">
            <a class="nds-primary-nav__link" href="/contact">
              Contact
            </a>
          </li>
        </ul>
      </nav>
      <a class="nds-button nds-button--special nds-button--sm" href="https://reportgov.ng/">
        ReportGov
      </a>
    </div>
    <div class="nds-header__divider" aria-hidden="true">
    </div>
  </div>
  <div class="nds-header__brand-rule" aria-hidden="true">
  </div>
</header>
```
#### Platform: wordpress (Use this dynamic block in the site template. Its content comes from WordPress Header settings, not the playground controls.)
```html
<!-- wp:nds/site-header /-->
```
#### Platform: react (Next React kit (unreleased). Import Header from @nigerian-design-system/react. Pass organisation details directly, or supply custom JSX with lockup instead.)
```jsx
<Header
  device="desktop"
  organisation={{ type: "ministry", name: "Communications, Innovation and Digital Economy", href: "/" }}
  navigationItems={[
    { label: "Home", href: "/", current: true },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ]}
  showSearch
  showReportGov
/>
```
#### Platform: php (Place this HTML outside PHP tags in your view. No PHP Header helper is required.)
```html
<header class="nds-header nds-header--desktop" role="banner">
  <div class="nds-header__inner">
    <div class="nds-header__identity-row">
      <a class="nds-lockup nds-lockup--ministry nds-lockup--desktop" href="/" aria-label="Federal Ministry of Communications, Innovation and Digital Economy, home">
        <img class="nds-lockup__coat-of-arms" src="/images/coat-of-arms.png" width="66" height="56" alt="">
        <span class="nds-lockup__divider" aria-hidden="true">
        </span>
        <span class="nds-lockup__text">
          <span class="nds-lockup__prefix">
            Federal Ministry of
          </span>
          <span class="nds-lockup__name">
            Communications, Innovation and Digital Economy
          </span>
        </span>
      </a>
      <div class="nds-header__search">
        <form class="nds-text-input nds-text-input--search" role="search" action="/search" method="get">
          <label class="nds-text-input__label nds-sr-only" for="header-site-search">
            Search website
          </label>
          <div class="nds-text-input__control-wrap">
            <input class="nds-text-input__control" type="search" id="header-site-search" name="q" placeholder="Search website" />
            <button type="submit" class="nds-text-input__search-action" aria-label="Search">
              <svg class="nds-text-input__search-icon" aria-hidden="true" focusable="false">
                <use href="#nds-icon-search">
                </use>
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
    <div class="nds-header__divider" aria-hidden="true">
    </div>
    <div class="nds-header__nav-row">
      <nav class="nds-primary-nav" aria-label="Main">
        <ul class="nds-primary-nav__list nds-primary-nav__list--desktop">
          <li class="nds-primary-nav__item">
            <a class="nds-primary-nav__link nds-primary-nav__link--current" href="/" aria-current="page">
              Home
            </a>
          </li>
          <li class="nds-primary-nav__item">
            <a class="nds-primary-nav__link" href="/services">
              Services
            </a>
          </li>
          <li class="nds-primary-nav__item">
            <a class="nds-primary-nav__link" href="/contact">
              Contact
            </a>
          </li>
        </ul>
      </nav>
      <a class="nds-button nds-button--special nds-button--sm" href="https://reportgov.ng/">
        ReportGov
      </a>
    </div>
    <div class="nds-header__divider" aria-hidden="true">
    </div>
  </div>
  <div class="nds-header__brand-rule" aria-hidden="true">
  </div>
</header>
```

```scss
.nds-header {
  box-sizing: border-box;
  width: 100%;
  margin: 0;
  background: var(--nds-color-surface-canvas);
  color: var(--nds-color-text-primary);

  &__inner {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: var(--nds-spacing-200);
    width: 100%;
    padding-block-start: var(--nds-spacing-200);
    padding-block-end: 0;
    background: var(--nds-color-surface-canvas);
  }

  &__divider {
    flex: none;
    width: 100%;
    height: 0;
    margin: 0;
    padding: 0;
    border: 0;
    border-block-end: var(--nds-border-width-thin) solid var(--nds-color-border-subtle);
    background: transparent;
  }

  &__identity-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--nds-spacing-200);
    width: 100%;
    background: var(--nds-color-surface-canvas);
  }

  &__nav-row {
    display: flex;
    flex-wrap: nowrap;
    align-items: stretch;
    justify-content: space-between;
    gap: var(--nds-spacing-200);
    width: 100%;
    background: var(--nds-color-surface-canvas);
  }

  &--desktop {
    .nds-header__inner {
      gap: 0;
    }

    .nds-header__identity-row {
      flex-wrap: nowrap;
      padding-block-end: var(--nds-spacing-200);
    }

    .nds-header__nav-row {
      gap: var(--nds-spacing-300);
    }

    .nds-primary-nav {
      display: flex;
      align-self: stretch;
    }

    .nds-primary-nav__list--desktop {
      flex: 1 1 auto;
    }

    .nds-header__nav-row > .nds-button {
      flex: none;
      align-self: center;
    }
  }

  &__brand-rule {
    /* Docs site header: no full-width green rule; current section uses nav bottom edge. */
    display: none;
  }

  &--mobile {
    --nds-header-mobile-nav-control-size: var(--nds-spacing-500);

    .nds-header__inner {
      gap: 0;
      padding-block: var(--nds-spacing-150);
    }

    .nds-header__identity-row {
      gap: var(--nds-spacing-150);
      padding-block-end: var(--nds-spacing-150);
    }

    .nds-header__nav-row {
      flex-direction: row;
      align-items: center;
      gap: var(--nds-spacing-150);
      padding-block: var(--nds-spacing-100);
    }

    .nds-primary-nav {
      display: flex;
      flex: 1 1 auto;
      align-items: center;
      min-width: 0;
    }

    .nds-header__search-trigger {
      width: var(--nds-header-mobile-nav-control-size);
      height: var(--nds-header-mobile-nav-control-size);
    }

    .nds-header__search-trigger-icon {
      width: var(--nds-size-icon-sm);
      height: var(--nds-size-icon-sm);
    }
  }

  &__search-trigger {
    box-sizing: border-box;
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: var(--nds-spacing-600);
    height: var(--nds-spacing-600);
    margin: 0;
    padding: 0;
    border: var(--nds-border-width-thin) solid var(--nds-color-border-default);
    border-radius: var(--nds-radius-050);
    background: var(--nds-color-surface-canvas);
    color: var(--nds-color-text-primary);
    cursor: pointer;

    &:focus-visible {
      outline: var(--nds-border-width-thick) solid var(--nds-color-border-focus);
      outline-offset: var(--nds-spacing-025);
    }
  }

  &__search-trigger-icon {
    display: block;
    width: var(--nds-size-icon-md);
    height: var(--nds-size-icon-md);
    fill: currentcolor;
  }

  &__search {
    flex: 1 1 auto;
    min-width: calc(20 * var(--nds-spacing-100));
    max-width: calc(40 * var(--nds-spacing-100));
    margin-inline-start: auto;
  }

  &__search .nds-text-input--search {
    width: 100%;
  }

  &--loading {
    .nds-header__skeleton {
      display: block;
      border-radius: var(--nds-radius-025);
      background-color: var(--nds-color-surface-muted);
    }

    .nds-header__lockup-loading {
      flex: 1 1 auto;
      min-width: 0;
      pointer-events: none;
      text-decoration: none;
      color: inherit;
    }

    .nds-header__lockup-loading .nds-header__skeleton-lines {
      display: flex;
      flex: 1 1 auto;
      flex-direction: column;
      gap: var(--nds-spacing-100);
      min-width: 0;
    }

    .nds-header__skeleton--line {
      height: var(--nds-spacing-150);

      &-short {
        width: calc(14 * var(--nds-spacing-100));
        max-width: 55%;
      }

      &-long {
        width: 100%;
        max-width: calc(36 * var(--nds-spacing-100));
      }

      &-medium {
        width: calc(22 * var(--nds-spacing-100));
        max-width: 75%;
      }
    }

    .nds-header__skeleton--search {
      flex: 1 1 auto;
      min-width: calc(20 * var(--nds-spacing-100));
      max-width: calc(40 * var(--nds-spacing-100));
      height: var(--nds-spacing-500);
      border-radius: var(--nds-radius-050);
    }

    .nds-header__skeleton-nav {
      display: flex;
      flex: 1 1 auto;
      flex-wrap: nowrap;
      align-items: center;
      gap: var(--nds-spacing-200);
      min-width: 0;
    }

    .nds-header__skeleton--nav-item {
      flex: none;
      height: var(--nds-spacing-300);
      border-radius: var(--nds-radius-100);

      &:nth-child(1) {
        width: calc(6 * var(--nds-spacing-100));
      }

      &:nth-child(2) {
        width: calc(9 * var(--nds-spacing-100));
      }

      &:nth-child(3) {
        width: calc(8 * var(--nds-spacing-100));
      }

      &:nth-child(4) {
        width: calc(16 * var(--nds-spacing-100));
      }

      &:nth-child(5) {
        width: calc(12 * var(--nds-spacing-100));
      }

      &:nth-child(6) {
        width: calc(10 * var(--nds-spacing-100));
      }

      &:nth-child(7) {
        width: calc(11 * var(--nds-spacing-100));
      }

      &:nth-child(8) {
        width: calc(7 * var(--nds-spacing-100));
      }
    }

    .nds-header__skeleton--reportgov {
      flex: none;
      width: calc(11 * var(--nds-spacing-100));
      height: var(--nds-spacing-400);
      border-radius: var(--nds-radius-050);
    }
  }

  &--demo-misuse .nds-header__identity-row {
    padding: var(--nds-spacing-150);
    border-radius: var(--nds-radius-050);
    background-color: var(--nds-color-action-primary-default);
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Header

# Header
 The header names the organisation and links to the main sections of its site. Keep it consistent
across pages so people can find their way around. Search and the ReportGov link are optional.

 Added 18 November 2026 · New

#### Live example

 Header

 [Federal Ministry of Communications, Innovation and Digital Economy](/)

 Search website

-
 [Home](/)

-
 [Services](/services)

-
 [Contact](/contact)

 [ReportGov](https://reportgov.ng/)

 Controls
Reset

 | Property | Control | What it does |
| Device | Desktop Select an option Desktop Mobile | Desktop shows inline navigation. Mobile uses a menu trigger and full-width rows. |
| Organisation | Ministry Select an option Ministry Agency | Required. Composed lockup markup (see Lockup) linking to the site home page. |
| Search | On Off | Optional. Desktop: search field in the identity row. Mobile: 44px search button in the nav row. |
| Show ReportGov | On Off | Optional. When true, shows the red ReportGov special button at the end of the nav row. |
| Navigation | Direct links Select an option Direct links Services with children | Required. Top-level sections. Each item has a label, href and optional subMenu. Both choices keep Home, Services and Contact. Choose whether Services has two child pages. |
| Sub-menu | List Select an option List Rich | Per navigation item. List is a simple link list. Rich adds a short heading above the links. Preview this on desktop with Services set to show child pages. |
| Mobile menu | Drill-down Select an option Drill-down Dropdown | Mobile only. Drill-down pushes a full-screen panel per section. Dropdown opens sections in place. |
| State | Default Select an option Default Loading | Loading shows skeleton placeholders and aria-busy on the banner. The loading example uses the desktop layout. |

 \n \n \n \n \n \n \n \n \n Federal Ministry of\n \n \n Communications, Innovation and Digital Economy\n \n \n \n \n \n \n Search website\n \n \n \n \n \n \n
\n \n
\n
\n \n
\n \n \n \n
- \n \n Home\n \n \n
- \n \n Services\n \n \n
- \n \n Contact\n \n \n \n \n \n ReportGov\n \n
\n \n
\n
\n \n
\n ","lang":"html"}]},{"id":"wordpress","hint":"Use this dynamic block in the site template. Its content comes from WordPress Header settings, not the playground controls.","steps":[{"code":" ","lang":"html"}]},{"id":"react","hint":"Next React kit (unreleased). Import Header from @nigerian-design-system/react. Pass organisation details directly, or supply custom JSX with lockup instead.","steps":[{"code":" ","lang":"jsx"}]},{"id":"php","hint":"Place this HTML outside PHP tags in your view. No PHP Header helper is required.","steps":[{"code":" \n \n \n \n \n \n \n \n \n Federal Ministry of\n \n \n Communications, Innovation and Digital Economy\n \n \n \n \n \n \n Search website\n \n \n \n \n \n \n
\n \n
\n
\n \n
\n \n \n \n
- \n \n Home\n \n \n
- \n \n Services\n \n \n
- \n \n Contact\n \n \n \n \n \n ReportGov\n \n
\n \n
\n
\n \n
\n ","lang":"html"}]}]"> Header

 Copy HTML

 Core markup for this preview. Connect disclosure and mobile search buttons to your site’s interactions.

 ` Federal Ministry of Communications, Innovation and Digital Economy Search website Home Services Contact ReportGov `

 Use this dynamic block in the site template. Its content comes from WordPress Header settings, not the playground controls.

 ` `

 Next React kit (unreleased). Import Header from @nigerian-design-system/react. Pass organisation details directly, or supply custom JSX with lockup instead.

 ` `

 Place this HTML outside PHP tags in your view. No PHP Header helper is required.

 ` Federal Ministry of Communications, Innovation and Digital Economy Search website Home Services Contact ReportGov `

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview

#### Use the header for

- Every page of every government site
- Showing whose site it is, linking to the home page
- Linking to the main sections of the site and offering site-wide search when available
#### Don’t use the header for

- Banners, adverts, social links or sign-in
- A second menu, or moving around inside one page
- Site-specific colours, images or fonts

#### Examples

Desktop examples are shown at 50%. Use the same header on every page of a site.

 [Federal Ministry of Communications, Innovation and Digital Economy](/)

 Search website

-
 [Home](/)

-
 [About us](/about)

-
 Services

- [Passports](/services/passports)

- [Visas and permits](/services/visas)

- [Citizenship](/services/citizenship)

- [Marriage registration](/services/marriage)

-
 Departments & agencies

- [Immigration service](/departments/immigration)

- [Citizenship](/departments/citizenship)

-
 News & media

 News & media

- [Press releases Official announcements](/news/press-releases)

- [Events Upcoming public events](/news/events)

-
 [Publications](/publications)

-
 [Contact](/contact)

 [ReportGov](https://reportgov.ng/)

#### Desktop · with search
 The lockup and search field share the identity row. Below them, ReportGov sits beside the main menu.

 [Federal Ministry of Communications, Innovation and Digital Economy](/)

-
 [Home](/)

-
 [About us](/about)

-
 Services

- [Passports](/services/passports)

- [Visas and permits](/services/visas)

- [Citizenship](/services/citizenship)

- [Marriage registration](/services/marriage)

-
 Departments & agencies

- [Immigration service](/departments/immigration)

- [Citizenship](/departments/citizenship)

-
 News & media

 News & media

- [Press releases Official announcements](/news/press-releases)

- [Events Upcoming public events](/news/events)

-
 [Publications](/publications)

-
 [Contact](/contact)

 [ReportGov](https://reportgov.ng/)

#### Desktop · without search
 Use this layout when the site does not offer search. Keep the lockup and primary navigation in their usual positions.

 [Federal Ministry of Communications, Innovation and Digital Economy](/)

 Menu

- [Home](/)

- [About us](/about)

- [Services](/services)

- [Publications](/publications)

- [Contact](/contact)

#### Mobile
 The lockup sits above the Menu button. The search button is beside the navigation. This example omits the optional ReportGov link.

#### Loading
 Skeleton blocks replace the name, search, menu and ReportGov at the same height. The coat of arms stays and never animates.

#### Primary navigation
 The main menu links to the site’s top-level sections. These examples illustrate open menu states;
the HTML template supplies the markup, not the interaction.

- [Home](/)

- [About us](/about)

-
 Services

- [Passports](/services/passports)

- [Visas and permits](/services/visas)

- [Citizenship](/services/citizenship)

- [Marriage registration](/services/marriage)

-
 Departments & agencies

-
 News & media

- [Publications](/publications)

- [Contact](/contact)

#### Sub-menu · List
 A simple list of links under a section button. Use it when link labels are enough to explain the destinations.

- [Home](/)

- [About us](/about)

-
 Services

- [Departments & agencies](/departments)

- [News & media](/news)

- [Publications](/publications)

- [Contact](/contact)

 Identity and travel

- [Passports Apply, renew or replace](/services/passports)

- [Visas and permits Enter, live or work in Nigeria](/services/visas)

- [Citizenship Apply to become a citizen](/services/citizenship)

 Civil registration

- [Marriage registration Book a registry wedding](/services/marriage)

- [Birth certificates Register a birth or get a copy](/services/birth)

 Help with an application

- [Track an application See where your application is](/services/track)

- [Fees and payments What it costs and how to pay](/services/fees)

 Most adults can renew online in about 20 minutes.

#### Sub-menu · Rich
 Add a short heading above related links. This design example groups destinations such as Passports and Visas under “Identity and travel”.

- [Home](/)

- [About the ministry](/about)

-
 Services

-
 Departments & agencies

-
 News & media

- [Publications](/publications)

-
 More

- [Projects and programmes](/projects)

- [Careers](/careers)

- [Frequently asked questions](/faq)

- [Contact](/contact)

#### More
 If you implement an overflow menu, keep the remaining links in their original order under More. The core template does not move items automatically.

 Close
 Menu

 Services

 Identity and travel

- [Passports](/services/passports)

- [Visas and permits](/services/visas)

- [Citizenship](/services/citizenship)

 Civil registration

- [Marriage registration](/services/marriage)

- [Birth certificates](/services/birth)

 Help with an application

- [Track an application](/services/track)

- [Fees and payments](/services/fees)

#### Mobile menu · drill-down
 A full-page overlay. Tapping a section replaces the list with its links and a “← Section” back row. Use for Rich sub-menus and long lists.

 Close
 Menu

- [Home](/)

- [About us](/about)

-
 Services

- [Passports](/services/passports)

- [Visas and permits](/services/visas)

- [Citizenship](/services/citizenship)

- [Marriage registration](/services/marriage)

-
 Departments & agencies

-
 News & media

- [Publications](/publications)

- [Contact](/contact)

#### Mobile menu · dropdown
 The section’s links open in place, indented under it. Use for short lists with no groups. Pick one style per site.

 Keep the top level short Five to seven items is a guide, not a minimum. A small site may only need Home, Services and
Contact. If important tasks disappear behind More, review the top-level sections.

 Home first, Contact last The sections people use most come next. Keep the same order on every page.

 One level of sub-menus A sub-menu never has its own sub-menu. In More, an item with a sub-menu becomes a link to its
section page.

 Open on click, not hover Use a button to open each sub-menu. Support click, tap, Enter and Space. Let Escape close the
panel and return focus to its button.

 Mark the current page Use the current-link style and `aria-current=“page”` only on the link to the page
being viewed. The underline distinguishes it without relying on colour alone.

#### Specifications
 These are the core design options. See [For developers](#for-developers) for how each platform
renders the header.

 Header properties | Core property | Type or allowed values | Default | Description | Next React kit (unreleased) |
| device | desktop · mobile | desktop | Desktop shows inline navigation. Mobile uses a menu trigger and full-width rows. | device: "desktop" | "mobile" |
| organisation | object | — | Required. Composed lockup markup (see Lockup) linking to the site home page. | organisation: HeaderOrganisation. Supply type and name; href defaults to /. A custom lockup slot takes precedence. |
| search | boolean | true | Optional. Desktop: search field in the identity row. Mobile: 44px search button in the nav row. | Pass showSearch for the default desktop field or mobile search button. |
| showReportGov | boolean | true | Optional. When true, shows the red ReportGov special button at the end of the nav row. | Pass showReportGov for the default link, or supply custom JSX with reportGov. |
| navigation | array | — | Required. Top-level sections. Each item has a label, href and optional subMenu. | Pass navigationItems directly to Header. A navigation slot or trusted navigationHtml overrides the items. |
| subMenu | list · rich | — | Per navigation item. List is a simple link list. Rich adds a short heading above the links. | Set subMenu on a navigation item, with type and links. Mobile flattens sub-links into the menu. |
| mobileMenu | drill-down · dropdown | drill-down | Mobile only. Drill-down pushes a full-screen panel per section. Dropdown opens sections in place. | mobileMenu: "drill-down" | "dropdown" on Header |
| state | default · loading | default | Loading shows skeleton placeholders and aria-busy on the banner. | loading: boolean. For skeletons, also supply placeholder content in the slots. |

The masthead is a ` `. Its navigation row contains
` `, followed by the optional ReportGov link and any
 navigation tools, such as the mobile search button. The specification calls for a 44px search
 button; the current stylesheet uses `--nds-spacing-500` (40px).

#### Tokens
 Header tokens and contrast | Part | Token | Contrast |
| Background | surface/canvas | — |
| Site name and menu items | Label/large · text/primary · items 48px tall | 17.6:1 |
| Current section | action/primary/default text and a 4px bar | 5.8:1 |
| Dividers | border/subtle · border/width/thin | Decoration |
| Brand rule | Present in the HTML template; hidden by the current core stylesheet | — |
| Side margins | grid/margin — set by the site layout, not the header CSS | — |
| ReportGov | nds-button Special · text/white on static/naija-red | 4.9:1 |

#### Use cases

#### Do

 [Federal Ministry of Communications, Innovation and Digital Economy](/)

 Search website

-
 [Home](/)

-
 [About us](/about)

-
 Services

- [Passports](/services/passports)

- [Visas and permits](/services/visas)

- [Citizenship](/services/citizenship)

- [Marriage registration](/services/marriage)

-
 Departments & agencies

- [Immigration service](/departments/immigration)

- [Citizenship](/departments/citizenship)

-
 News & media

 News & media

- [Press releases Official announcements](/news/press-releases)

- [Events Upcoming public events](/news/events)

-
 [Publications](/publications)

-
 [Contact](/contact)

 [ReportGov](https://reportgov.ng/)

 Put the organisation lockup first and the main navigation beneath it. Keep that order across pages.

#### Don’t

 [Federal Ministry of Communications, Innovation and Digital Economy](/)

 Search website

-
 [Home](/)

-
 [About us](/about)

-
 Services

- [Passports](/services/passports)

- [Visas and permits](/services/visas)

- [Citizenship](/services/citizenship)

- [Marriage registration](/services/marriage)

-
 Departments & agencies

- [Immigration service](/departments/immigration)

- [Citizenship](/departments/citizenship)

-
 News & media

 News & media

- [Press releases Official announcements](/news/press-releases)

- [Events Upcoming public events](/news/events)

-
 [Publications](/publications)

-
 [Contact](/contact)

 [ReportGov](https://reportgov.ng/)

 Don’t replace the header colours or add a background image behind the lockup and navigation.

#### Layout
 Where the header goes and what it holds.

 One masthead per page Put the identity row first and the navigation row beneath it. The template retains a decorative
rule after both rows, but the current stylesheet hides it.

 Identity top left The lockup always links to the home page. Never redraw it or change its colours.

 ReportGov beside the menu When included, put ReportGov after the primary navigation in the same row. Keep it outside the
menu list on desktop and mobile.

 Keep notices separate Place service alerts in the page outside the masthead.

 One at a time on mobile Opening the menu closes search, and opening search closes the menu.

#### Copywriting
 How to name the menu items and buttons.

 1 to 3 words In the words people use: “Passports”, not “Immigration Services Directorate”.

 Match the page Each item has the same name as the heading of the page it opens.

 Sentence case “News and media”, not “NEWS AND MEDIA”.

 Say what’s there Avoid “Miscellaneous”, “Other”, “Resources” and “Click here”.

 Put the state in words The mobile button says “Menu” when closed and “Close” when open.

 Name the home link The lockup link names the organisation, for example “Federal Ministry of Interior – home”.

#### Examples
 Header copywriting examples | Write | Don’t write | Why |
| Passports | Immigration Services Directorate | The words people use, not the organisation chart. |
| News and media | NEWS & MEDIA | Sentence case is easier to read. |
| About us | Miscellaneous | Says what’s on the page. |
| Menu, then Close | An icon with no words | The state is in the words, not just the icon. |
| All services | Click here for services | Makes sense on its own, as the first link in a sub-menu. |

#### Accessibility

Test these interactions after connecting the menu and search controls. Keyboard users should be
 able to reach every visible link and dismiss any panel they open.

 Keyboard interaction for the header | Key | What it does |
| Tab / Shift+Tab | Move between the home link, search and navigation controls in page order, skipping closed panels. |
| Enter | Follow a focused link or activate a focused button. |
| Space | Activate a focused button, such as a menu toggle. |
| Esc | Closes the open sub-menu or overlay and puts focus back on its button. |

-
 Use one site-wide banner landmark with a <nav aria-label="Main"> for the primary menu.
-
 Use aria-current="page" on the link to the current page and a visible indicator other than colour.
-
 Match each menu toggle’s aria-controls to its panel ID. Update aria-expanded and the panel’s visibility together.
-
 If a mobile panel is modal, keep focus inside until it closes. An inline dropdown must not trap focus.
-
 Give the search field a label and give an icon-only search button an accessible name.
-
 Set aria-busy="true" on the header while loading, hide decorative skeletons from screen readers and clear the busy state when ready.
-
 The coat of arms is decorative (alt=""), because the home link already names the organisation. See Lockup for logos and seals.
-
 Check target size and spacing for each link and button, including ReportGov when it is present.
#### For developers

- HTML and PHP: Use the HTML example as the masthead. A PHP template can embed the static HTML
directly. Connect the search form to your site and add handlers for any menu or search buttons.

- React (next release): Pass `organisation={{ type: 'agency', name: 'Immigration Service' }}`
directly to `Header`. It renders the existing lockup, sized for `device`, with an accessible home
link. For custom markup, pass `lockup` instead; it takes precedence over `organisation`.
The live example passes `navigationItems`, `showSearch` and `showReportGov` directly to `Header`.
In the published 1.0.0 kit, use the `lockup`, `navigation`, `search` and `reportGov` slots instead.
See the [React kit](/getting-started/react-kit/).

- WordPress: Insert the dynamic `nds/site-header` block. It renders from the site’s settings;
configure the header there rather than pasting the example HTML into the block.
 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WAI-ARIA APG: Disclosure navigation menu](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/) w3.org
- [WCAG 2.2: Consistent navigation (3.2.3)](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html) w3.org
- [MDN: The element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/nav) developer.mozilla.org

---

## lockup

**Description:** The coat of arms, or the organisation’s own logo, with the organisation’s name. It sits at the left of the header’s organisation bar, and at the top of the footer, and links to the home page.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `type` | enum | true |  | `ministry`, `agency`, `logo-with-name`, `seal-name`, `government-service` | false | Required. Comes from the WordPress setup answers, not picked per page. |
| `name` | string | true |  |  | false | Required. The full official name, without “Federal Ministry of” for ministries. |
| `logo` | object | false |  |  | false | Logo with name, Seal + name and Government service only. The organisation’s official file (src and alt). |
| `size` | enum | false | `"desktop"` | `desktop`, `mobile` | false | Set by the screen width. Mobile is 249px wide and the name wraps. |
| `href` | string | false | `"/"` |  | false | Optional. Defaults to "/", the site’s home page. |

#### Canonical HTML Template (`lockup.html`)

```html
<!--
  NDS Lockup — organisation identity linking home.
  Type (ministry | agency | logo-with-name | seal-name | government-service) from site setup.
  Size: nds-lockup--desktop (default) or nds-lockup--mobile.
  Ministry prefix is rendered as text; do not include “Federal Ministry of” in name.
  Coat of arms and seal are decorative (alt="") when the name is visible text beside them.
  Logo-with-name and government-service: name lives in the logo image alt only.
-->

<!-- @example ministry -->
<a class="nds-lockup nds-lockup--ministry{{sizeClass}}" href="{{href}}" aria-label="{{homeLabel}}">
  <img class="nds-lockup__coat-of-arms" src="{{coatOfArmsSrc}}" width="66" height="56" alt="">
  <span class="nds-lockup__divider" aria-hidden="true"></span>
  <span class="nds-lockup__text">
    <span class="nds-lockup__prefix">Federal Ministry of</span>
    <span class="nds-lockup__name">{{name}}</span>
  </span>
</a>
<!-- @end -->

<!-- @example agency -->
<a class="nds-lockup nds-lockup--agency{{sizeClass}}" href="{{href}}" aria-label="{{homeLabel}}">
  <img class="nds-lockup__coat-of-arms" src="{{coatOfArmsSrc}}" width="66" height="56" alt="">
  <span class="nds-lockup__divider" aria-hidden="true"></span>
  <span class="nds-lockup__text">
    <span class="nds-lockup__name">{{name}}</span>
  </span>
</a>
<!-- @end -->

<!-- @example logo-with-name -->
<a class="nds-lockup nds-lockup--logo-with-name{{sizeClass}}" href="{{href}}" aria-label="{{homeLabel}}">
  <img class="nds-lockup__coat-of-arms" src="{{coatOfArmsSrc}}" width="66" height="56" alt="">
  <span class="nds-lockup__divider" aria-hidden="true"></span>
  <img class="nds-lockup__logo" src="{{logoSrc}}" width="120" height="44" alt="{{logoAlt}}">
</a>
<!-- @end -->

<!-- @example seal-name -->
<a class="nds-lockup nds-lockup--seal-name{{sizeClass}}" href="{{href}}" aria-label="{{homeLabel}}">
  <img class="nds-lockup__seal" src="{{sealSrc}}" width="72" height="72" alt="">
  <span class="nds-lockup__text">
    <span class="nds-lockup__name">{{name}}</span>
  </span>
</a>
<!-- @end -->

<!-- @example government-service -->
<a class="nds-lockup nds-lockup--government-service{{sizeClass}}" href="{{href}}" aria-label="{{homeLabel}}">
  <img class="nds-lockup__logo" src="{{logoSrc}}" width="90" height="56" alt="{{logoAlt}}">
</a>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (HTML)
```html
<a class="nds-lockup nds-lockup--ministry nds-lockup--desktop" href="/" aria-label="Federal Ministry of Communications, Innovation and Digital Economy, home">
  <img class="nds-lockup__coat-of-arms" src="/images/coat-of-arms.png" width="66" height="56" alt="">
  <span class="nds-lockup__divider" aria-hidden="true">
  </span>
  <span class="nds-lockup__text">
    <span class="nds-lockup__prefix">
      Federal Ministry of
    </span>
    <span class="nds-lockup__name">
      Communications, Innovation and Digital Economy
    </span>
  </span>
</a>
```
#### Platform: react (Usage)
```jsx
import { Lockup } from "@nigerian-design-system/react";

<Lockup type="ministry" name="Interior" href="/" />
```
#### Platform: wordpress (Block)
```html
<!-- wp:nds/lockup {} -->
<a class="nds-lockup nds-lockup--ministry nds-lockup--desktop" href="/" aria-label="Federal Ministry of Communications, Innovation and Digital Economy, home">
  <img class="nds-lockup__coat-of-arms" src="/images/coat-of-arms.png" width="66" height="56" alt="">
  <span class="nds-lockup__divider" aria-hidden="true">
  </span>
  <span class="nds-lockup__text">
    <span class="nds-lockup__prefix">
      Federal Ministry of
    </span>
    <span class="nds-lockup__name">
      Communications, Innovation and Digital Economy
    </span>
  </span>
</a>
<!-- /wp:nds/lockup -->
```

```scss
/* Masthead lockup — typography sizes are an approved exception (masthead v3). Colours and spacing use tokens. */
.nds-lockup {
  --nds-lockup-gap: var(--nds-spacing-200);
  --nds-lockup-prefix-name-gap: var(--nds-spacing-050);
  --nds-lockup-name-max-width: calc(55 * var(--nds-spacing-100));
  --nds-lockup-coat-width: calc(8.25 * var(--nds-spacing-100));
  --nds-lockup-coat-height: calc(7 * var(--nds-spacing-100));
  --nds-lockup-divider-height: calc(6 * var(--nds-spacing-100));
  --nds-lockup-name-size: calc(2.75 * var(--nds-spacing-100));
  --nds-lockup-name-line-height: calc(2.875 * var(--nds-spacing-100));
  --nds-lockup-name-tracking: calc(-0.0825 * var(--nds-spacing-100));
  --nds-lockup-prefix-size: calc(1.25 * var(--nds-spacing-100));
  --nds-lockup-prefix-line-height: calc(1.5 * var(--nds-spacing-100));
  --nds-lockup-seal-size: calc(9 * var(--nds-spacing-100));
  --nds-lockup-logo-height: calc(5.5 * var(--nds-spacing-100));
  --nds-lockup-government-logo-height: calc(7 * var(--nds-spacing-100));

  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: var(--nds-lockup-gap);
  max-width: 100%;
  color: inherit;
  text-decoration: none;

  &:hover .nds-lockup__name {
    text-decoration: underline;
    text-decoration-thickness: var(--nds-border-width-thin);
    text-underline-offset: var(--nds-spacing-050);
  }

  &:focus {
    outline: none;
  }

  &:focus-visible {
    outline: var(--nds-border-width-thick) solid transparent;
    box-shadow:
      0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
      0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
        var(--nds-color-border-focus);
    border-radius: var(--nds-radius-025);
  }

  &--mobile {
    --nds-lockup-gap: var(--nds-spacing-150);
    --nds-lockup-name-max-width: calc(31.125 * var(--nds-spacing-100));
    --nds-lockup-coat-width: calc(5.875 * var(--nds-spacing-100));
    --nds-lockup-coat-height: calc(5 * var(--nds-spacing-100));
    --nds-lockup-divider-height: calc(4.5 * var(--nds-spacing-100));
    --nds-lockup-name-size: calc(2.125 * var(--nds-spacing-100));
    --nds-lockup-name-line-height: calc(2.375 * var(--nds-spacing-100));
    --nds-lockup-name-tracking: calc(-0.061875 * var(--nds-spacing-100));
    --nds-lockup-seal-size: calc(6.5 * var(--nds-spacing-100));
    --nds-lockup-logo-height: calc(3.75 * var(--nds-spacing-100));
    --nds-lockup-government-logo-height: calc(5 * var(--nds-spacing-100));
  }

  &--seal-name {
    --nds-lockup-name-max-width: calc(65 * var(--nds-spacing-100));
  }

  &__coat-of-arms {
    display: block;
    flex-shrink: 0;
    width: var(--nds-lockup-coat-width);
    height: var(--nds-lockup-coat-height);
    object-fit: contain;
  }

  &__divider {
    display: block;
    flex-shrink: 0;
    align-self: center;
    width: var(--nds-border-width-thin);
    height: var(--nds-lockup-divider-height);
    background-color: var(--nds-color-border-divider);
  }

  &__text {
    display: flex;
    flex-direction: column;
    gap: var(--nds-lockup-prefix-name-gap);
    min-width: 0;
  }

  &__prefix {
    margin: 0;
    font-size: var(--nds-lockup-prefix-size);
    font-weight: 700;
    line-height: var(--nds-lockup-prefix-line-height);
    text-transform: uppercase;
    color: var(--nds-color-text-secondary);
  }

  &__name {
    margin: 0;
    max-width: var(--nds-lockup-name-max-width);
    font-size: var(--nds-lockup-name-size);
    font-weight: 700;
    line-height: var(--nds-lockup-name-line-height);
    letter-spacing: var(--nds-lockup-name-tracking);
    color: var(--nds-color-text-primary);
    overflow-wrap: anywhere;
  }

  &__seal {
    display: block;
    flex-shrink: 0;
    width: var(--nds-lockup-seal-size);
    height: var(--nds-lockup-seal-size);
    object-fit: contain;
  }

  &__logo {
    display: block;
    flex-shrink: 0;
    width: auto;
    height: var(--nds-lockup-logo-height);
    object-fit: contain;
  }

  &--government-service .nds-lockup__logo {
    height: var(--nds-lockup-government-logo-height);
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Lockup

# Lockup
 The coat of arms, or the organisation’s own logo, with the organisation’s name. It sits at the left
of the header’s organisation bar, and at the top of the footer, and links to the home page.

 Added 16 November 2026 · New

#### Live example

 Lockup
Reset

 [Federal Ministry of Communications, Innovation and Digital Economy](/)

 Controls
Reset

 | Property | Control | What it does |
| Type | Ministry Select an option Ministry Agency Logo with name Seal + name Government service | Set by the site’s WordPress setup answers: Ministry, Agency, Logo with name, Seal + name or Government service. |
| Size | Desktop Mobile | Mobile is 249px wide, with a smaller name that wraps. |

 \n \n \n \n \n \n Federal Ministry of\n \n \n Communications, Innovation and Digital Economy\n \n \n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { Lockup } from \"@nigerian-design-system/react\";\n\n ","lang":"jsx"}]},{"id":"wordpress","hint":"Block","steps":[{"code":" \n \n \n \n \n \n \n Federal Ministry of\n \n \n Communications, Innovation and Digital Economy\n \n \n \n ","lang":"html"}]}]"> Lockup

 Copy HTML

 HTML

 ` Federal Ministry of Communications, Innovation and Digital Economy `

 Block

 ` Federal Ministry of Communications, Innovation and Digital Economy `

 Usage

 `import { Lockup } from "@nigerian-design-system/react" ; `

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Every government site shows whose site it is in the same way: the coat of arms or the organisation’s
logo, with its full name, at the top left of the header. Organisations don’t pick a type; their setup
answers decide it.

#### Use the lockup for

- The header’s organisation bar and the top of the footer
- Linking to the site’s home page
- Showing the organisation’s full official name
#### Don’t use the lockup for

- The page body, heroes or cards
- A redrawn, recoloured or animated coat of arms
- Acronyms on their own, taglines or coloured words

#### Types
 One type per organisation, chosen by the WordPress setup answers. Shown at full size.

 [Federal Ministry of Communications, Innovation and Digital Economy](/)

#### Ministry
 Every federal ministry. Coat of arms, a divider, “FEDERAL MINISTRY OF” and the ministry’s name.

 [Corporate Affairs Commission](/)

#### Agency
 Agencies without their own logo. Coat of arms, a divider and the agency’s name.

#### Logo with name
 Agencies whose logo already includes their name. Coat of arms, a divider and the full logo, 44px high.

 [Independent Corrupt Practices and Other Related Offences Commission](/)

#### Seal + name
 Agencies whose seal or logo has no name. The seal (72px) and the name. No coat of arms.

#### Government service
 Approved list only, such as NIPOST. The logo alone, 56px high; the parent ministry is named in the banner above.

#### Specifications
 The properties of the lockup. The same in HTML, WordPress and React.

 Lockup properties | Property | Type | Possible values | Description |
| type | string | "ministry" "agency" "logo-with-name" "seal-name" "government-service" | Required. Comes from the WordPress setup answers, not picked per page. |
| name | string | any text | Required. The full official name, without “Federal Ministry of” for ministries. |
| logo | object | src alt | Logo with name, Seal + name and Government service only. The organisation’s official file. |
| size | string | "desktop" "mobile" | Set by the screen width. Mobile is 249px wide and the name wraps. |
| href | string | any URL | Optional. Defaults to "/", the site’s home page. |

Typography is an approved exception: the lockup keeps the type from masthead v3 instead of
 Typography tokens. Colour, spacing and font family still use tokens.

#### Tokens
 Lockup tokens and contrast | Part | Token | Contrast on the page |
| Name | text/primary · Inter Bold 22/23, −3% (mobile 17/19) · font-family | 17.6:1 |
| Prefix | text/secondary · Inter Bold 10/12, capitals · font-family | 6.6:1 |
| Divider | border/divider · 1px, 48px tall (36px mobile) | Decoration |
| Gaps | spacing/200 desktop · spacing/150 mobile · spacing/050 prefix to name | — |
| Coat of arms | Full colour version · 66×56 desktop, 47×40 mobile | — |
| Seal and logos | Seal 72px / 52px · logos 44px / 30px high (56px / 40px for Government service) | — |

#### Use cases

#### Do
 [Federal Ministry of Communications, Innovation and Digital Economy](/)

Use the coat of arms component and write the name in full, in text/primary.

#### Don’t
 [Federal Ministry of MCIDE: Driving digital growth](/)

Don’t colour the name, shorten it to an acronym or add a tagline.

#### Layout
 Where the lockup goes and how big it is.

 Header and footer only
At the left of the header’s organisation bar, and at the top of the footer. Not in the page body,
 heroes or cards.

 Always links home
The whole lockup is one link to the site’s home page.

 Fixed sizes
Use the Desktop and Mobile sizes as they are. Never stretch or scale the parts separately.

 Name wraps, never shrinks
The name wraps at 440px (520px for Seal + name). Mobile is 249px wide.

 Official files only
Logos and seals come from the organisation’s own files, pasted as an image fill.

#### Copywriting
 How to write the organisation’s name.

 The full official name As the organisation writes it on official documents.

 Leave out “Federal Ministry of” The prefix adds it for ministries. Write “Interior”, not “Federal Ministry of Interior”.

 No acronyms on their own “Corporate Affairs Commission”, not “CAC”.

 No taglines The lockup names the organisation. Slogans go in the page content.

 No coloured words The name is text/primary. The prefix is text/secondary.

 Real text, not an image Type the name so it can be read, translated and zoomed. Only Logo with name uses an image.

#### Examples
 Lockup name copy examples | Write | Don’t write | Why |
| Interior | Federal Ministry of Interior | The prefix already says “Federal Ministry of”. |
| Corporate Affairs Commission | CAC | People may not know the acronym. |
| Communications, Innovation and Digital Economy | MCIDE: Driving digital growth | No acronym or tagline. |
| Independent Corrupt Practices and Other Related Offences Commission | ICPC | Write the full name, even when it’s long. It wraps. |
| Nigerian Postal Service (as the logo) | NIPOST typed next to the logo | Government service uses the logo alone. |

#### Accessibility
 The lockup is one link to the home page, named after the organisation.

 Keyboard interaction for the lockup | Key | What it does |
| Tab | Moves to the lockup link, the first link after the banner. |
| Enter | Follows the link to the home page. |

-
 One link to the home page, named after the organisation, for example “Federal Ministry of Interior, home”.
-
 The coat of arms is decorative (alt=""), and so is the seal in Seal + name, because the name is already written next to them.
-
 For Logo with name and Government service, the name is only in the logo, so the logo’s alt text is the full official name, for example “Nigerian Postal Service”, not “NIPOST”.
-
 The name is real text: 17.6:1 for the name and 6.5:1 for the prefix.
-
 The coat of arms never spins, pulses or animates, including while the page loads.
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Link purpose (2.4.4)](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html) w3.org
- [WCAG 2.2: Non-text content (1.1.1)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html) w3.org
- [Coat of arms](/foundations/coat-of-arms/) This site
- [Footer](/components/footer/) This site

---

## footer

**Description:** The last thing on every page. It says who runs the site and gives people a reliable place to find contact details, policies and the main sections.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `layout` | enum | false | `"columns"` | `columns`, `split`, `compact`, `two-tone` | false | Optional. Defaults to "columns". Only one layout per site. |
| `organisation` | object | true |  |  | false | name, logo and href for the identity lockup. Optional prefix for ministries. Optional parent link for agencies (Split). |
| `groups` | array | false |  |  | false | Optional on Compact. Up to 4 groups of up to 6 links, each with a heading. |
| `contact` | object | false |  |  | false | Optional. General enquiries email, phone and address — not a person. |
| `social` | array | false |  |  | false | Optional. Official accounts only: name and href. |
| `legal` | array | true |  |  | false | Required. Privacy policy, Cookie settings, Accessibility statement, Terms of use, Freedom of information. Cookie settings is a button. |
| `copyright` | string | true |  |  | false | Required. One line such as "© 2026 Organisation name". No "All rights reserved". |
| `size` | enum | false |  | `lg`, `xl`, `2xl`, `3xl` | false | Optional. Constrains the inner container width: "lg" (1024px), "xl" (1280px), "2xl" (1536px) or "3xl" (1792px). Omit for full width. |

#### Canonical HTML Template (`footer.html`)

```html
<!--
  NDS Footer — canonical markup contract.
  One <footer aria-label="Site footer"> per page (the contentinfo landmark).
  Layouts: columns (default), split, compact, two-tone (nds-footer--*).
  Identity links home. Groups are an <h2> plus a <ul> of links (up to 4 × 6).
  Contact is general enquiries only. Social links have text names; icons are aria-hidden.
  Cookie settings is a <button type="button" data-nds-cookie-settings>, styled as a link.
  Legal links and copyright appear in every layout. Nothing collapses on mobile.
-->

<!-- @example columns -->
<footer class="nds-footer" aria-label="Site footer">
  <div class="nds-footer__inner">
    <div class="nds-footer__identity-row">
      <a class="nds-footer__identity" href="/">
        <img class="nds-footer__logo" src="/images/coat-of-arms.png" alt="">
        <span class="nds-footer__name">
          <span class="nds-footer__name-prefix">Federal Ministry of</span>
          <span class="nds-footer__name-text">Communications, Innovation and Digital Economy</span>
        </span>
      </a>
      <div class="nds-footer__social">
        <p class="nds-footer__social-label">Follow us</p>
        <ul class="nds-footer__social-list">
          <li><a class="nds-footer__social-link" href="https://www.facebook.com/">
            <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-facebook"></use></svg>
            <span class="nds-sr-only">Facebook</span>
          </a></li>
          <li><a class="nds-footer__social-link" href="https://x.com/">
            <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-x"></use></svg>
            <span class="nds-sr-only">X</span>
          </a></li>
          <li><a class="nds-footer__social-link" href="https://www.instagram.com/">
            <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-instagram"></use></svg>
            <span class="nds-sr-only">Instagram</span>
          </a></li>
          <li><a class="nds-footer__social-link" href="https://www.linkedin.com/">
            <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-linkedin"></use></svg>
            <span class="nds-sr-only">LinkedIn</span>
          </a></li>
          <li><a class="nds-footer__social-link" href="https://www.youtube.com/">
            <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-youtube"></use></svg>
            <span class="nds-sr-only">YouTube</span>
          </a></li>
        </ul>
      </div>
    </div>
    <div class="nds-footer__body">
      <nav class="nds-footer__groups" aria-label="Footer">
        <div class="nds-footer__group">
          <h2 class="nds-footer__heading">Services</h2>
          <ul class="nds-footer__links">
            <li><a class="nds-footer__link" href="/services/passports">Passports</a></li>
            <li><a class="nds-footer__link" href="/services/visas">Visas and permits</a></li>
            <li><a class="nds-footer__link" href="/services/citizenship">Citizenship</a></li>
            <li><a class="nds-footer__link" href="/services/births-and-deaths">Births and deaths</a></li>
            <li><a class="nds-footer__link" href="/services/fees">Fees and payments</a></li>
          </ul>
        </div>
        <div class="nds-footer__group">
          <h2 class="nds-footer__heading">About us</h2>
          <ul class="nds-footer__links">
            <li><a class="nds-footer__link" href="/about">Who we are</a></li>
            <li><a class="nds-footer__link" href="/about/mandate">Our mandate</a></li>
            <li><a class="nds-footer__link" href="/about/leadership">Leadership</a></li>
            <li><a class="nds-footer__link" href="/about/agencies">Agencies</a></li>
            <li><a class="nds-footer__link" href="/careers">Careers</a></li>
          </ul>
        </div>
        <div class="nds-footer__group">
          <h2 class="nds-footer__heading">News and media</h2>
          <ul class="nds-footer__links">
            <li><a class="nds-footer__link" href="/news/press-releases">Press releases</a></li>
            <li><a class="nds-footer__link" href="/news/speeches">Speeches</a></li>
            <li><a class="nds-footer__link" href="/news/events">Events</a></li>
            <li><a class="nds-footer__link" href="/publications">Publications</a></li>
            <li><a class="nds-footer__link" href="/news/photos">Photo gallery</a></li>
          </ul>
        </div>
      </nav>
      <div class="nds-footer__contact">
        <h2 class="nds-footer__heading">Contact us</h2>
        <address class="nds-footer__address">
          <div class="nds-footer__contact-item">
            <svg class="nds-footer__contact-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-mail"></use></svg>
            <div class="nds-footer__contact-body">
              <p class="nds-footer__contact-label">Email</p>
              <a class="nds-footer__contact-value" href="mailto:info@fmic.gov.ng">info@fmic.gov.ng</a>
            </div>
          </div>
          <div class="nds-footer__contact-item">
            <svg class="nds-footer__contact-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-phone"></use></svg>
            <div class="nds-footer__contact-body">
              <p class="nds-footer__contact-label">Phone</p>
              <a class="nds-footer__contact-value" href="tel:+2348001234567">0800 123 4567</a>
            </div>
          </div>
          <div class="nds-footer__contact-item">
            <svg class="nds-footer__contact-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-map-pin"></use></svg>
            <div class="nds-footer__contact-body">
              <p class="nds-footer__contact-label">Address</p>
              <p class="nds-footer__contact-region">Federal Capital Territory</p>
              <p class="nds-footer__contact-value">Federal Secretariat, Phase 1<br>Shehu Shagari Way, Abuja</p>
            </div>
          </div>
        </address>
      </div>
    </div>
    <div class="nds-footer__legal">
      <ul class="nds-footer__legal-links">
        <li><a class="nds-footer__link" href="/privacy">Privacy policy</a></li>
        <li><button type="button" class="nds-footer__link" data-nds-cookie-settings>Cookie settings</button></li>
        <li><a class="nds-footer__link" href="/accessibility">Accessibility statement</a></li>
        <li><a class="nds-footer__link" href="/terms">Terms of use</a></li>
      </ul>
      <p class="nds-footer__copyright">© 2026 Federal Ministry of Communications, Innovation and Digital Economy</p>
    </div>
  </div>
</footer>
<!-- @end -->

<!-- @example split -->
<footer class="nds-footer nds-footer--split" aria-label="Site footer">
  <div class="nds-footer__inner">
    <div class="nds-footer__body">
      <div class="nds-footer__about">
        <a class="nds-footer__identity" href="/">
          <img class="nds-footer__logo" src="/images/coat-of-arms.png" alt="">
          <span class="nds-footer__name">
            <span class="nds-footer__name-text">Corporate Affairs Commission</span>
          </span>
        </a>
        <p class="nds-footer__parent">An agency of the <a class="nds-link nds-link--sm" href="https://fmiti.gov.ng">Federal Ministry of Industry, Trade and Investment</a></p>
        <div class="nds-footer__contact">
          <h2 class="nds-footer__heading nds-sr-only">Contact us</h2>
          <address class="nds-footer__address">
            <div class="nds-footer__contact-item">
              <svg class="nds-footer__contact-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-mail"></use></svg>
              <div class="nds-footer__contact-body">
                <p class="nds-footer__contact-label">Email</p>
                <a class="nds-footer__contact-value" href="mailto:info@cac.gov.ng">info@cac.gov.ng</a>
              </div>
            </div>
            <div class="nds-footer__contact-item">
              <svg class="nds-footer__contact-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-phone"></use></svg>
              <div class="nds-footer__contact-body">
                <p class="nds-footer__contact-label">Phone</p>
                <a class="nds-footer__contact-value" href="tel:+2348001234567">0800 123 4567</a>
              </div>
            </div>
            <div class="nds-footer__contact-item">
              <svg class="nds-footer__contact-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-map-pin"></use></svg>
              <div class="nds-footer__contact-body">
                <p class="nds-footer__contact-label">Address</p>
                <p class="nds-footer__contact-region">Federal Capital Territory</p>
                <p class="nds-footer__contact-value">Federal Secretariat, Phase 1<br>Shehu Shagari Way, Abuja</p>
              </div>
            </div>
          </address>
        </div>
        <div class="nds-footer__social">
          <ul class="nds-footer__social-list">
            <li><a class="nds-footer__social-link" href="https://www.facebook.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-facebook"></use></svg>
              <span class="nds-sr-only">Facebook</span>
            </a></li>
            <li><a class="nds-footer__social-link" href="https://x.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-x"></use></svg>
              <span class="nds-sr-only">X</span>
            </a></li>
            <li><a class="nds-footer__social-link" href="https://www.instagram.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-instagram"></use></svg>
              <span class="nds-sr-only">Instagram</span>
            </a></li>
            <li><a class="nds-footer__social-link" href="https://www.linkedin.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-linkedin"></use></svg>
              <span class="nds-sr-only">LinkedIn</span>
            </a></li>
            <li><a class="nds-footer__social-link" href="https://www.youtube.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-youtube"></use></svg>
              <span class="nds-sr-only">YouTube</span>
            </a></li>
          </ul>
        </div>
      </div>
      <nav class="nds-footer__groups" aria-label="Footer">
        <div class="nds-footer__group">
          <h2 class="nds-footer__heading">Services</h2>
          <ul class="nds-footer__links">
            <li><a class="nds-footer__link" href="/services/passports">Passports</a></li>
            <li><a class="nds-footer__link" href="/services/visas">Visas and permits</a></li>
            <li><a class="nds-footer__link" href="/services/citizenship">Citizenship</a></li>
            <li><a class="nds-footer__link" href="/services/births-and-deaths">Births and deaths</a></li>
            <li><a class="nds-footer__link" href="/services/fees">Fees and payments</a></li>
          </ul>
        </div>
        <div class="nds-footer__group">
          <h2 class="nds-footer__heading">About us</h2>
          <ul class="nds-footer__links">
            <li><a class="nds-footer__link" href="/about">Who we are</a></li>
            <li><a class="nds-footer__link" href="/about/mandate">Our mandate</a></li>
            <li><a class="nds-footer__link" href="/about/leadership">Leadership</a></li>
            <li><a class="nds-footer__link" href="/about/agencies">Agencies</a></li>
            <li><a class="nds-footer__link" href="/careers">Careers</a></li>
          </ul>
        </div>
        <div class="nds-footer__group">
          <h2 class="nds-footer__heading">News and media</h2>
          <ul class="nds-footer__links">
            <li><a class="nds-footer__link" href="/news/press-releases">Press releases</a></li>
            <li><a class="nds-footer__link" href="/news/speeches">Speeches</a></li>
            <li><a class="nds-footer__link" href="/news/events">Events</a></li>
            <li><a class="nds-footer__link" href="/publications">Publications</a></li>
            <li><a class="nds-footer__link" href="/news/photos">Photo gallery</a></li>
          </ul>
        </div>
      </nav>
    </div>
    <div class="nds-footer__legal">
      <ul class="nds-footer__legal-links">
        <li><a class="nds-footer__link" href="/privacy">Privacy policy</a></li>
        <li><button type="button" class="nds-footer__link" data-nds-cookie-settings>Cookie settings</button></li>
        <li><a class="nds-footer__link" href="/accessibility">Accessibility statement</a></li>
        <li><a class="nds-footer__link" href="/terms">Terms of use</a></li>
      </ul>
      <p class="nds-footer__copyright">© 2026 Corporate Affairs Commission</p>
    </div>
  </div>
</footer>
<!-- @end -->

<!-- @example compact -->
<footer class="nds-footer nds-footer--compact" aria-label="Site footer">
  <div class="nds-footer__inner">
    <div class="nds-footer__identity-row">
      <a class="nds-footer__identity" href="/">
        <img class="nds-footer__logo" src="/images/coat-of-arms.png" alt="">
        <span class="nds-footer__name">
          <span class="nds-footer__name-prefix">Federal Ministry of</span>
          <span class="nds-footer__name-text">Communications, Innovation and Digital Economy</span>
        </span>
      </a>
      <div class="nds-footer__social">
        <p class="nds-footer__social-label">Follow us</p>
        <ul class="nds-footer__social-list">
          <li><a class="nds-footer__social-link" href="https://www.facebook.com/">
            <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-facebook"></use></svg>
            <span class="nds-sr-only">Facebook</span>
          </a></li>
          <li><a class="nds-footer__social-link" href="https://x.com/">
            <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-x"></use></svg>
            <span class="nds-sr-only">X</span>
          </a></li>
          <li><a class="nds-footer__social-link" href="https://www.instagram.com/">
            <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-instagram"></use></svg>
            <span class="nds-sr-only">Instagram</span>
          </a></li>
          <li><a class="nds-footer__social-link" href="https://www.linkedin.com/">
            <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-linkedin"></use></svg>
            <span class="nds-sr-only">LinkedIn</span>
          </a></li>
          <li><a class="nds-footer__social-link" href="https://www.youtube.com/">
            <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-youtube"></use></svg>
            <span class="nds-sr-only">YouTube</span>
          </a></li>
        </ul>
      </div>
    </div>
    <div class="nds-footer__legal">
      <ul class="nds-footer__legal-links">
        <li><a class="nds-footer__link" href="/privacy">Privacy policy</a></li>
        <li><button type="button" class="nds-footer__link" data-nds-cookie-settings>Cookie settings</button></li>
        <li><a class="nds-footer__link" href="/accessibility">Accessibility statement</a></li>
        <li><a class="nds-footer__link" href="/terms">Terms of use</a></li>
      </ul>
      <p class="nds-footer__copyright">© 2026 Federal Ministry of Communications, Innovation and Digital Economy</p>
    </div>
  </div>
</footer>
<!-- @end -->

<!-- @example two-tone -->
<footer class="nds-footer nds-footer--two-tone" aria-label="Site footer">
  <div class="nds-footer__band">
    <div class="nds-footer__inner">
      <div class="nds-footer__body">
        <div class="nds-footer__contact">
          <h2 class="nds-footer__heading">Contact us</h2>
          <address class="nds-footer__address">
            <div class="nds-footer__contact-item">
              <svg class="nds-footer__contact-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-mail"></use></svg>
              <div class="nds-footer__contact-body">
                <p class="nds-footer__contact-label">Email</p>
                <a class="nds-footer__contact-value" href="mailto:info@fmic.gov.ng">info@fmic.gov.ng</a>
              </div>
            </div>
            <div class="nds-footer__contact-item">
              <svg class="nds-footer__contact-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-phone"></use></svg>
              <div class="nds-footer__contact-body">
                <p class="nds-footer__contact-label">Phone</p>
                <a class="nds-footer__contact-value" href="tel:+2348001234567">0800 123 4567</a>
              </div>
            </div>
            <div class="nds-footer__contact-item">
              <svg class="nds-footer__contact-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-map-pin"></use></svg>
              <div class="nds-footer__contact-body">
                <p class="nds-footer__contact-label">Address</p>
                <p class="nds-footer__contact-region">Federal Capital Territory</p>
                <p class="nds-footer__contact-value">Federal Secretariat, Phase 1<br>Shehu Shagari Way, Abuja</p>
              </div>
            </div>
          </address>
        </div>
        <nav class="nds-footer__groups" aria-label="Footer">
          <div class="nds-footer__group">
            <h2 class="nds-footer__heading">Services</h2>
            <ul class="nds-footer__links">
              <li><a class="nds-footer__link" href="/services/passports">Passports</a></li>
              <li><a class="nds-footer__link" href="/services/visas">Visas and permits</a></li>
              <li><a class="nds-footer__link" href="/services/citizenship">Citizenship</a></li>
              <li><a class="nds-footer__link" href="/services/births-and-deaths">Births and deaths</a></li>
              <li><a class="nds-footer__link" href="/services/fees">Fees and payments</a></li>
            </ul>
          </div>
          <div class="nds-footer__group">
            <h2 class="nds-footer__heading">About us</h2>
            <ul class="nds-footer__links">
              <li><a class="nds-footer__link" href="/about">Who we are</a></li>
              <li><a class="nds-footer__link" href="/about/mandate">Our mandate</a></li>
              <li><a class="nds-footer__link" href="/about/leadership">Leadership</a></li>
              <li><a class="nds-footer__link" href="/about/agencies">Agencies</a></li>
              <li><a class="nds-footer__link" href="/careers">Careers</a></li>
            </ul>
          </div>
          <div class="nds-footer__group">
            <h2 class="nds-footer__heading">News and media</h2>
            <ul class="nds-footer__links">
              <li><a class="nds-footer__link" href="/news/press-releases">Press releases</a></li>
              <li><a class="nds-footer__link" href="/news/speeches">Speeches</a></li>
              <li><a class="nds-footer__link" href="/news/events">Events</a></li>
              <li><a class="nds-footer__link" href="/publications">Publications</a></li>
              <li><a class="nds-footer__link" href="/news/photos">Photo gallery</a></li>
            </ul>
          </div>
        </nav>
      </div>
    </div>
  </div>
  <div class="nds-footer__band nds-footer__band--muted">
    <div class="nds-footer__inner">
      <div class="nds-footer__identity-row">
        <a class="nds-footer__identity" href="/">
          <img class="nds-footer__logo" src="/images/coat-of-arms.png" alt="">
          <span class="nds-footer__name">
            <span class="nds-footer__name-prefix">Federal Ministry of</span>
            <span class="nds-footer__name-text">Communications, Innovation and Digital Economy</span>
          </span>
        </a>
        <div class="nds-footer__social">
          <p class="nds-footer__social-label">Follow us</p>
          <ul class="nds-footer__social-list">
            <li><a class="nds-footer__social-link" href="https://www.facebook.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-facebook"></use></svg>
              <span class="nds-sr-only">Facebook</span>
            </a></li>
            <li><a class="nds-footer__social-link" href="https://x.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-x"></use></svg>
              <span class="nds-sr-only">X</span>
            </a></li>
            <li><a class="nds-footer__social-link" href="https://www.instagram.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-instagram"></use></svg>
              <span class="nds-sr-only">Instagram</span>
            </a></li>
            <li><a class="nds-footer__social-link" href="https://www.linkedin.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-linkedin"></use></svg>
              <span class="nds-sr-only">LinkedIn</span>
            </a></li>
            <li><a class="nds-footer__social-link" href="https://www.youtube.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true"><use href="#nds-icon-social-youtube"></use></svg>
              <span class="nds-sr-only">YouTube</span>
            </a></li>
          </ul>
        </div>
      </div>
      <div class="nds-footer__legal">
        <ul class="nds-footer__legal-links">
          <li><a class="nds-footer__link" href="/privacy">Privacy policy</a></li>
          <li><button type="button" class="nds-footer__link" data-nds-cookie-settings>Cookie settings</button></li>
          <li><a class="nds-footer__link" href="/accessibility">Accessibility statement</a></li>
          <li><a class="nds-footer__link" href="/terms">Terms of use</a></li>
        </ul>
        <p class="nds-footer__copyright">© 2026 Federal Ministry of Communications, Innovation and Digital Economy</p>
      </div>
    </div>
  </div>
</footer>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (One footer per page. Cookie settings is a button that reopens the cookie banner)
```html
<footer class="nds-footer" aria-label="Site footer">
  <div class="nds-footer__inner">
    <div class="nds-footer__identity-row">
      <a class="nds-footer__identity" href="/">
        <img class="nds-footer__logo" src="/images/coat-of-arms.png" alt="">
        <span class="nds-footer__name">
          <span class="nds-footer__name-prefix">
            Federal Ministry of
          </span>
          <span class="nds-footer__name-text">
            Communications, Innovation and Digital Economy
          </span>
        </span>
      </a>
      <div class="nds-footer__social">
        <p class="nds-footer__social-label">
          Follow us
        </p>
        <ul class="nds-footer__social-list">
          <li>
            <a class="nds-footer__social-link" href="https://www.facebook.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true">
                <use href="#nds-icon-social-facebook">
                </use>
              </svg>
              <span class="nds-sr-only">
                Facebook
              </span>
            </a>
          </li>
          <li>
            <a class="nds-footer__social-link" href="https://x.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true">
                <use href="#nds-icon-social-x">
                </use>
              </svg>
              <span class="nds-sr-only">
                X
              </span>
            </a>
          </li>
          <li>
            <a class="nds-footer__social-link" href="https://www.instagram.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true">
                <use href="#nds-icon-social-instagram">
                </use>
              </svg>
              <span class="nds-sr-only">
                Instagram
              </span>
            </a>
          </li>
          <li>
            <a class="nds-footer__social-link" href="https://www.linkedin.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true">
                <use href="#nds-icon-social-linkedin">
                </use>
              </svg>
              <span class="nds-sr-only">
                LinkedIn
              </span>
            </a>
          </li>
          <li>
            <a class="nds-footer__social-link" href="https://www.youtube.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true">
                <use href="#nds-icon-social-youtube">
                </use>
              </svg>
              <span class="nds-sr-only">
                YouTube
              </span>
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div class="nds-footer__body">
      <nav class="nds-footer__groups" aria-label="Footer">
        <div class="nds-footer__group">
          <h2 class="nds-footer__heading">
            Services
          </h2>
          <ul class="nds-footer__links">
            <li>
              <a class="nds-footer__link" href="/services/passports">
                Passports
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/services/visas">
                Visas and permits
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/services/citizenship">
                Citizenship
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/services/births-and-deaths">
                Births and deaths
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/services/fees">
                Fees and payments
              </a>
            </li>
          </ul>
        </div>
        <div class="nds-footer__group">
          <h2 class="nds-footer__heading">
            About us
          </h2>
          <ul class="nds-footer__links">
            <li>
              <a class="nds-footer__link" href="/about">
                Who we are
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/about/mandate">
                Our mandate
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/about/leadership">
                Leadership
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/about/agencies">
                Agencies
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/careers">
                Careers
              </a>
            </li>
          </ul>
        </div>
        <div class="nds-footer__group">
          <h2 class="nds-footer__heading">
            News and media
          </h2>
          <ul class="nds-footer__links">
            <li>
              <a class="nds-footer__link" href="/news/press-releases">
                Press releases
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/news/speeches">
                Speeches
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/news/events">
                Events
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/publications">
                Publications
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/news/photos">
                Photo gallery
              </a>
            </li>
          </ul>
        </div>
      </nav>
      <div class="nds-footer__contact">
        <h2 class="nds-footer__heading">
          Contact us
        </h2>
        <address class="nds-footer__address">
          <div class="nds-footer__contact-item">
            <svg class="nds-footer__contact-icon" width="20" height="20" focusable="false" aria-hidden="true">
              <use href="#nds-icon-mail">
              </use>
            </svg>
            <div class="nds-footer__contact-body">
              <p class="nds-footer__contact-label">
                Email
              </p>
              <a class="nds-footer__contact-value" href="mailto:info@fmcide.gov.ng">
                info@fmcide.gov.ng
              </a>
            </div>
          </div>
          <div class="nds-footer__contact-item">
            <svg class="nds-footer__contact-icon" width="20" height="20" focusable="false" aria-hidden="true">
              <use href="#nds-icon-phone">
              </use>
            </svg>
            <div class="nds-footer__contact-body">
              <p class="nds-footer__contact-label">
                Phone
              </p>
              <a class="nds-footer__contact-value" href="tel:+2348001234567">
                0800 123 4567
              </a>
            </div>
          </div>
          <div class="nds-footer__contact-item">
            <svg class="nds-footer__contact-icon" width="20" height="20" focusable="false" aria-hidden="true">
              <use href="#nds-icon-map-pin">
              </use>
            </svg>
            <div class="nds-footer__contact-body">
              <p class="nds-footer__contact-label">
                Address
              </p>
              <p class="nds-footer__contact-region">
                Federal Capital Territory
              </p>
              <p class="nds-footer__contact-value">
                Federal Secretariat, Phase 1
                <br>
                Shehu Shagari Way, Abuja
              </p>
            </div>
          </div>
        </address>
      </div>
    </div>
    <div class="nds-footer__legal">
      <ul class="nds-footer__legal-links">
        <li>
          <a class="nds-footer__link" href="/privacy">
            Privacy policy
          </a>
        </li>
        <li>
          <button type="button" class="nds-footer__link" data-nds-cookie-settings>
            Cookie settings
          </button>
        </li>
        <li>
          <a class="nds-footer__link" href="/accessibility">
            Accessibility statement
          </a>
        </li>
        <li>
          <a class="nds-footer__link" href="/terms">
            Terms of use
          </a>
        </li>
      </ul>
      <p class="nds-footer__copyright">
        © 2026 Federal Ministry of Communications, Innovation and Digital Economy
      </p>
    </div>
  </div>
</footer>
```
#### Platform: wordpress (Usage)
```html
<!-- wp:nds/footer {"layout":"columns"} -->
<footer class="nds-footer" aria-label="Site footer">
  <div class="nds-footer__inner">
    <div class="nds-footer__identity-row">
      <a class="nds-footer__identity" href="/">
        <img class="nds-footer__logo" src="/images/coat-of-arms.png" alt="">
        <span class="nds-footer__name">
          <span class="nds-footer__name-prefix">
            Federal Ministry of
          </span>
          <span class="nds-footer__name-text">
            Communications, Innovation and Digital Economy
          </span>
        </span>
      </a>
      <div class="nds-footer__social">
        <p class="nds-footer__social-label">
          Follow us
        </p>
        <ul class="nds-footer__social-list">
          <li>
            <a class="nds-footer__social-link" href="https://www.facebook.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true">
                <use href="#nds-icon-social-facebook">
                </use>
              </svg>
              <span class="nds-sr-only">
                Facebook
              </span>
            </a>
          </li>
          <li>
            <a class="nds-footer__social-link" href="https://x.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true">
                <use href="#nds-icon-social-x">
                </use>
              </svg>
              <span class="nds-sr-only">
                X
              </span>
            </a>
          </li>
          <li>
            <a class="nds-footer__social-link" href="https://www.instagram.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true">
                <use href="#nds-icon-social-instagram">
                </use>
              </svg>
              <span class="nds-sr-only">
                Instagram
              </span>
            </a>
          </li>
          <li>
            <a class="nds-footer__social-link" href="https://www.linkedin.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true">
                <use href="#nds-icon-social-linkedin">
                </use>
              </svg>
              <span class="nds-sr-only">
                LinkedIn
              </span>
            </a>
          </li>
          <li>
            <a class="nds-footer__social-link" href="https://www.youtube.com/">
              <svg class="nds-footer__social-icon" width="20" height="20" focusable="false" aria-hidden="true">
                <use href="#nds-icon-social-youtube">
                </use>
              </svg>
              <span class="nds-sr-only">
                YouTube
              </span>
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div class="nds-footer__body">
      <nav class="nds-footer__groups" aria-label="Footer">
        <div class="nds-footer__group">
          <h2 class="nds-footer__heading">
            Services
          </h2>
          <ul class="nds-footer__links">
            <li>
              <a class="nds-footer__link" href="/services/passports">
                Passports
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/services/visas">
                Visas and permits
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/services/citizenship">
                Citizenship
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/services/births-and-deaths">
                Births and deaths
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/services/fees">
                Fees and payments
              </a>
            </li>
          </ul>
        </div>
        <div class="nds-footer__group">
          <h2 class="nds-footer__heading">
            About us
          </h2>
          <ul class="nds-footer__links">
            <li>
              <a class="nds-footer__link" href="/about">
                Who we are
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/about/mandate">
                Our mandate
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/about/leadership">
                Leadership
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/about/agencies">
                Agencies
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/careers">
                Careers
              </a>
            </li>
          </ul>
        </div>
        <div class="nds-footer__group">
          <h2 class="nds-footer__heading">
            News and media
          </h2>
          <ul class="nds-footer__links">
            <li>
              <a class="nds-footer__link" href="/news/press-releases">
                Press releases
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/news/speeches">
                Speeches
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/news/events">
                Events
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/publications">
                Publications
              </a>
            </li>
            <li>
              <a class="nds-footer__link" href="/news/photos">
                Photo gallery
              </a>
            </li>
          </ul>
        </div>
      </nav>
      <div class="nds-footer__contact">
        <h2 class="nds-footer__heading">
          Contact us
        </h2>
        <address class="nds-footer__address">
          <div class="nds-footer__contact-item">
            <svg class="nds-footer__contact-icon" width="20" height="20" focusable="false" aria-hidden="true">
              <use href="#nds-icon-mail">
              </use>
            </svg>
            <div class="nds-footer__contact-body">
              <p class="nds-footer__contact-label">
                Email
              </p>
              <a class="nds-footer__contact-value" href="mailto:info@fmcide.gov.ng">
                info@fmcide.gov.ng
              </a>
            </div>
          </div>
          <div class="nds-footer__contact-item">
            <svg class="nds-footer__contact-icon" width="20" height="20" focusable="false" aria-hidden="true">
              <use href="#nds-icon-phone">
              </use>
            </svg>
            <div class="nds-footer__contact-body">
              <p class="nds-footer__contact-label">
                Phone
              </p>
              <a class="nds-footer__contact-value" href="tel:+2348001234567">
                0800 123 4567
              </a>
            </div>
          </div>
          <div class="nds-footer__contact-item">
            <svg class="nds-footer__contact-icon" width="20" height="20" focusable="false" aria-hidden="true">
              <use href="#nds-icon-map-pin">
              </use>
            </svg>
            <div class="nds-footer__contact-body">
              <p class="nds-footer__contact-label">
                Address
              </p>
              <p class="nds-footer__contact-region">
                Federal Capital Territory
              </p>
              <p class="nds-footer__contact-value">
                Federal Secretariat, Phase 1
                <br>
                Shehu Shagari Way, Abuja
              </p>
            </div>
          </div>
        </address>
      </div>
    </div>
    <div class="nds-footer__legal">
      <ul class="nds-footer__legal-links">
        <li>
          <a class="nds-footer__link" href="/privacy">
            Privacy policy
          </a>
        </li>
        <li>
          <button type="button" class="nds-footer__link" data-nds-cookie-settings>
            Cookie settings
          </button>
        </li>
        <li>
          <a class="nds-footer__link" href="/accessibility">
            Accessibility statement
          </a>
        </li>
        <li>
          <a class="nds-footer__link" href="/terms">
            Terms of use
          </a>
        </li>
      </ul>
      <p class="nds-footer__copyright">
        © 2026 Federal Ministry of Communications, Innovation and Digital Economy
      </p>
    </div>
  </div>
</footer>
<!-- /wp:nds/footer -->
```
#### Platform: react (Usage)
```jsx
import { Footer } from "@nigerian-design-system/react";

<Footer
  organisation={{ name: "Communications, Innovation and Digital Economy", href: "/", logoSrc: "/images/coat-of-arms.png", prefix: "Federal Ministry of" }}
  groups={[
    {
      heading: "Services",
      links: [
        { text: "Passports", href: "/services/passports" },
        { text: "Visas and permits", href: "/services/visas" },
        { text: "Citizenship", href: "/services/citizenship" },
        { text: "Births and deaths", href: "/services/births-and-deaths" },
        { text: "Fees and payments", href: "/services/fees" },
      ],
    },
    {
      heading: "About us",
      links: [
        { text: "Who we are", href: "/about" },
        { text: "Our mandate", href: "/about/mandate" },
        { text: "Leadership", href: "/about/leadership" },
        { text: "Agencies", href: "/about/agencies" },
        { text: "Careers", href: "/careers" },
      ],
    },
    {
      heading: "News and media",
      links: [
        { text: "Press releases", href: "/news/press-releases" },
        { text: "Speeches", href: "/news/speeches" },
        { text: "Events", href: "/news/events" },
        { text: "Publications", href: "/publications" },
        { text: "Photo gallery", href: "/news/photos" },
      ],
    }
  ]}
  contact={{ email: "info@fmcide.gov.ng", phone: { display: "0800 123 4567", tel: "+2348001234567" }, address: { region: "Federal Capital Territory", lines: ["Federal Secretariat, Phase 1", "Shehu Shagari Way, Abuja"] } }}
  social={[
    { name: "Facebook", href: "https://www.facebook.com/" },
    { name: "X", href: "https://x.com/" },
    { name: "Instagram", href: "https://www.instagram.com/" },
    { name: "LinkedIn", href: "https://www.linkedin.com/" },
    { name: "YouTube", href: "https://www.youtube.com/" }
  ]}
  legal={[ { text: "Privacy policy", href: "/privacy" },  { text: "Cookie settings", cookieSettings: true },  { text: "Accessibility statement", href: "/accessibility" },  { text: "Terms of use", href: "/terms" } ]}
  copyright="© 2026 Federal Ministry of Communications, Innovation and Digital Economy"
/>
```
#### Platform: php (Usage)
```php
use NDS\Components\Footer;

echo Footer::render([
  'organisation' => ['name' => 'Communications, Innovation and Digital Economy', 'href' => '/', 'logoSrc' => '/images/coat-of-arms.png', 'prefix' => 'Federal Ministry of'],
  'groups' => [
    [
      'heading' => 'Services',
      'links' => [
        ['text' => 'Passports', 'href' => '/services/passports'],
        ['text' => 'Visas and permits', 'href' => '/services/visas'],
        ['text' => 'Citizenship', 'href' => '/services/citizenship'],
        ['text' => 'Births and deaths', 'href' => '/services/births-and-deaths'],
        ['text' => 'Fees and payments', 'href' => '/services/fees'],
      ],
    ],
    [
      'heading' => 'About us',
      'links' => [
        ['text' => 'Who we are', 'href' => '/about'],
        ['text' => 'Our mandate', 'href' => '/about/mandate'],
        ['text' => 'Leadership', 'href' => '/about/leadership'],
        ['text' => 'Agencies', 'href' => '/about/agencies'],
        ['text' => 'Careers', 'href' => '/careers'],
      ],
    ],
    [
      'heading' => 'News and media',
      'links' => [
        ['text' => 'Press releases', 'href' => '/news/press-releases'],
        ['text' => 'Speeches', 'href' => '/news/speeches'],
        ['text' => 'Events', 'href' => '/news/events'],
        ['text' => 'Publications', 'href' => '/publications'],
        ['text' => 'Photo gallery', 'href' => '/news/photos'],
      ],
    ]
  ],
  'contact' => [
    'email' => 'info@fmcide.gov.ng',
    'phone' => ['display' => '0800 123 4567', 'tel' => '+2348001234567'],
    'address' => ['region' => 'Federal Capital Territory', 'lines' => [
        'Federal Secretariat, Phase 1',
        'Shehu Shagari Way, Abuja',
      ]],
  ],
  'social' => [
    ['name' => 'Facebook', 'href' => 'https://www.facebook.com/'],
    ['name' => 'X', 'href' => 'https://x.com/'],
    ['name' => 'Instagram', 'href' => 'https://www.instagram.com/'],
    ['name' => 'LinkedIn', 'href' => 'https://www.linkedin.com/'],
    ['name' => 'YouTube', 'href' => 'https://www.youtube.com/']
  ],
  'legal' => [ ['text' => 'Privacy policy', 'href' => '/privacy'], ['text' => 'Cookie settings', 'cookieSettings' => true], ['text' => 'Accessibility statement', 'href' => '/accessibility'], ['text' => 'Terms of use', 'href' => '/terms'] ],
  'copyright' => '© 2026 Federal Ministry of Communications, Innovation and Digital Economy',
]);
```

```scss
.nds-footer {
  --nds-footer-link-min-height: calc(var(--nds-spacing-500) + var(--nds-spacing-050));
  --nds-footer-social-size: calc(var(--nds-spacing-500) + var(--nds-spacing-050));
  --nds-footer-row-gap: var(--nds-spacing-400);
  --nds-footer-block-padding: var(--nds-spacing-600);
  --nds-footer-max-width: none;
  --nds-footer-padding-inline: calc(var(--nds-grid-margin));

  box-sizing: border-box;
  width: 100%;
  margin: 0;
  padding-block: var(--nds-footer-block-padding);
  border-block-start: var(--nds-border-width-thin) solid var(--nds-color-border-default);
  background: var(--nds-color-surface-subtle);
  color: var(--nds-color-text-primary);
  container-type: inline-size;
  container-name: nds-footer;

  &--size-lg {
    --nds-footer-max-width: calc(var(--nds-breakpoint-tablet) + var(--nds-spacing-800) * 4);
  }

  &--size-xl {
    --nds-footer-max-width: var(--nds-breakpoint-desktop);
  }

  &--size-2xl {
    --nds-footer-max-width: calc(var(--nds-breakpoint-desktop) + var(--nds-spacing-800) * 4);
  }

  &--size-3xl {
    --nds-footer-max-width: calc(var(--nds-breakpoint-desktop) + var(--nds-spacing-800) * 8);
  }

  @container nds-footer (min-width: 48rem) {
    --nds-footer-row-gap: var(--nds-spacing-600);
    --nds-footer-block-padding: var(--nds-spacing-800);
  }

  &__inner {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: var(--nds-footer-row-gap);
    width: 100%;
    max-width: var(--nds-footer-max-width);
    margin-inline: auto;
    padding-inline: var(--nds-footer-padding-inline);
  }

  &__band {
    box-sizing: border-box;
    width: 100%;
    padding-block: var(--nds-footer-block-padding);
    background: var(--nds-color-surface-subtle);

    &--muted {
      background: var(--nds-color-surface-muted);
      border-block-start: var(--nds-border-width-thin) solid var(--nds-color-border-default);
    }

    .nds-footer__inner {
      padding-block: 0;
    }
  }

  &__identity-row {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--nds-spacing-300);
    width: 100%;

    @container nds-footer (min-width: 48rem) {
      flex-direction: row;
      align-items: center;
    }
  }

  &__identity {
    display: inline-flex;
    align-items: center;
    gap: var(--nds-spacing-150);
    max-width: 100%;
    color: inherit;
    text-decoration: none;

    &:hover .nds-footer__name-text {
      text-decoration: underline;
      text-decoration-thickness: var(--nds-border-width-thin);
      text-underline-offset: var(--nds-spacing-050);
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--nds-border-width-thick) solid transparent;
      box-shadow:
        0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
        0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
          var(--nds-color-border-focus);
      border-radius: var(--nds-radius-025);
    }
  }

  &__logo {
    display: block;
    flex-shrink: 0;
    width: var(--nds-spacing-500);
    height: auto;
  }

  &__name {
    display: flex;
    flex-direction: column;
    gap: 0;
    min-width: 0;
  }

  &__name-prefix {
    margin: 0;
    font-size: var(--nds-typography-utility-overline-size);
    font-weight: var(--nds-typography-utility-overline-weight);
    line-height: var(--nds-typography-utility-overline-line-height);
    letter-spacing: var(--nds-typography-utility-overline-letter-spacing);
    text-transform: uppercase;
    color: var(--nds-color-text-secondary);
  }

  &__name-text {
    margin: 0;
    font-size: var(--nds-typography-title-small-size);
    font-weight: var(--nds-typography-title-small-weight);
    line-height: var(--nds-typography-title-small-line-height);
    letter-spacing: var(--nds-typography-title-small-letter-spacing);
    color: var(--nds-color-text-primary);
    overflow-wrap: anywhere;
  }

  &__parent {
    margin: 0;
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
    color: var(--nds-color-text-secondary);
  }

  &__social {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--nds-spacing-150);
  }

  &__social-label {
    margin: 0;
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
    color: var(--nds-color-text-secondary);
  }

  &__social-list {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--nds-spacing-100);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__social-link {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--nds-footer-social-size);
    height: var(--nds-footer-social-size);
    min-width: var(--nds-footer-social-size);
    min-height: var(--nds-footer-social-size);
    margin: 0;
    padding: 0;
    border: var(--nds-border-width-thin) solid var(--nds-color-border-default);
    border-radius: var(--nds-radius-050);
    background: var(--nds-color-surface-canvas);
    color: var(--nds-color-text-primary);
    text-decoration: none;

    &:hover {
      background: var(--nds-color-surface-muted);
    }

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
  }

  &__social-icon {
    display: block;
    width: var(--nds-size-icon-md);
    height: var(--nds-size-icon-md);
    fill: currentColor;
  }

  &__body {
    display: flex;
    flex-direction: column;
    gap: var(--nds-footer-row-gap);
    width: 100%;
  }

  &__groups {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--nds-spacing-300) var(--nds-spacing-400);
    width: 100%;
    margin: 0;
    padding: 0;
  }

  &__group {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    min-width: 0;
  }

  &__heading {
    margin: 0;
    font-size: var(--nds-typography-utility-overline-size);
    font-weight: var(--nds-typography-utility-overline-weight);
    line-height: var(--nds-typography-utility-overline-line-height);
    letter-spacing: var(--nds-typography-utility-overline-letter-spacing);
    text-transform: uppercase;
    color: var(--nds-color-text-secondary);
  }

  &__links {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__link {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    min-height: var(--nds-footer-link-min-height);
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    font-size: var(--nds-typography-label-large-size);
    font-weight: var(--nds-typography-label-large-weight);
    line-height: var(--nds-typography-label-large-line-height);
    letter-spacing: var(--nds-typography-label-large-letter-spacing);
    color: var(--nds-color-text-primary);
    text-decoration: none;
    text-align: start;
    cursor: pointer;

    &:hover {
      text-decoration: underline;
      text-decoration-thickness: var(--nds-border-width-thin);
      text-underline-offset: var(--nds-spacing-050);
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--nds-border-width-thick) solid transparent;
      box-shadow:
        0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
        0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
          var(--nds-color-border-focus);
      border-radius: var(--nds-radius-025);
    }
  }

  &__contact {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--nds-spacing-100);
    min-width: 0;
  }

  &__address {
    display: flex;
    flex-direction: column;
    gap: var(--nds-spacing-200);
    width: 100%;
    margin: 0;
    font-style: normal;
  }

  &__contact-item {
    display: flex;
    align-items: flex-start;
    gap: var(--nds-spacing-150);
    width: 100%;
  }

  &__contact-icon {
    flex-shrink: 0;
    display: block;
    width: var(--nds-size-icon-md);
    height: var(--nds-size-icon-md);
    margin-block-start: var(--nds-spacing-025);
    fill: currentColor;
    color: var(--nds-color-text-primary);
  }

  &__contact-body {
    display: flex;
    flex: 1 1 0;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--nds-spacing-025);
    min-width: 0;
    overflow-wrap: anywhere;
  }

  &__contact-label {
    margin: 0;
    font-size: var(--nds-typography-label-medium-size);
    font-weight: var(--nds-typography-weight-semibold);
    line-height: var(--nds-typography-label-medium-line-height);
    letter-spacing: var(--nds-typography-label-medium-letter-spacing);
    color: var(--nds-color-text-primary);
  }

  &__contact-region,
  &__contact-value {
    margin: 0;
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
    color: var(--nds-color-text-secondary);
  }

  a.nds-footer__contact-value {
    color: var(--nds-color-text-secondary);
    text-decoration: none;

    &:hover {
      text-decoration: underline;
      text-decoration-thickness: var(--nds-border-width-thin);
      text-underline-offset: var(--nds-spacing-050);
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--nds-border-width-thick) solid transparent;
      box-shadow:
        0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
        0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
          var(--nds-color-border-focus);
      border-radius: var(--nds-radius-025);
    }
  }

  &__legal {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--nds-spacing-200);
    width: 100%;
    padding-block-start: var(--nds-footer-row-gap);
    border-block-start: var(--nds-border-width-thin) solid var(--nds-color-border-default);
  }

  &__legal-links {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: var(--nds-spacing-100) var(--nds-spacing-300);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__copyright {
    margin: 0;
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
    color: var(--nds-color-text-secondary);
    text-align: center;
  }

  &__about {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--nds-spacing-300);
    min-width: 0;
  }

  @container nds-footer (min-width: 48rem) {
    &__body {
      flex-direction: row;
      align-items: flex-start;
    }

    &__groups {
      flex: 1 1 0;
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    &__body > &__contact {
      flex: 0 0 calc(25% - var(--nds-spacing-300));
    }

    /*
     * Figma Split: about ~43% (grows with the parent ministry line); groups take
     * the rest. Parent organisation stays on one row.
     */
    &--split &__body {
      justify-content: space-between;
      gap: var(--nds-spacing-800);
    }

    &--split &__about {
      flex: 0 0 auto;
      width: max-content;
      min-width: 43%;
    }

    &--split &__parent {
      /* Pull up toward the identity — Figma keeps this line tight under the name. */
      margin-block-start: calc(var(--nds-spacing-100) - var(--nds-spacing-300));
      white-space: nowrap;
    }

    &--split &__groups {
      flex: 1 1 0;
      min-width: 0;
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    &--two-tone &__body {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: var(--nds-spacing-400);
    }

    &--two-tone &__groups {
      display: contents;
    }

    &--two-tone &__body > &__contact {
      flex: none;
      width: auto;
    }
  }

  &--compact &__legal {
    padding-block-start: var(--nds-spacing-400);
  }

  &--two-tone {
    padding-block: 0;
    border-block-start: 0;
    background: transparent;

    .nds-footer__band:first-child {
      border-block-start: var(--nds-border-width-thin) solid var(--nds-color-border-default);
    }

    .nds-footer__band--muted .nds-footer__legal {
      border-block-start: 0;
      padding-block-start: 0;
    }
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Footer

# Footer
 The last thing on every page. It says who runs the site and gives people a reliable place to find
contact details, policies and the main sections.

 Added 11 Nov 2026 · New

#### Live example

 Footer
Reset

 [Federal Ministry of Communications, Innovation and Digital Economy](/)

 Follow us

- [Facebook](https://www.facebook.com/)

- [X](https://x.com/)

- [Instagram](https://www.instagram.com/)

- [LinkedIn](https://www.linkedin.com/)

- [YouTube](https://www.youtube.com/)

#### Services

- [Passports](/services/passports)

- [Visas and permits](/services/visas)

- [Citizenship](/services/citizenship)

- [Births and deaths](/services/births-and-deaths)

- [Fees and payments](/services/fees)

#### About us

- [Who we are](/about)

- [Our mandate](/about/mandate)

- [Leadership](/about/leadership)

- [Agencies](/about/agencies)

- [Careers](/careers)

#### News and media

- [Press releases](/news/press-releases)

- [Speeches](/news/speeches)

- [Events](/news/events)

- [Publications](/publications)

- [Photo gallery](/news/photos)

#### Contact us

 Email

 [info@fmcide.gov.ng](mailto:info@fmcide.gov.ng)

 Phone

 [0800 123 4567](tel:+2348001234567)

 Address

 Federal Capital Territory

 Federal Secretariat, Phase 1
Shehu Shagari Way, Abuja

- [Privacy policy](/privacy)

- Cookie settings

- [Accessibility statement](/accessibility)

- [Terms of use](/terms)

 © 2026 Federal Ministry of Communications, Innovation and Digital Economy

 Controls
Reset

 | Property | Control | What it does |
| Layout | Columns Select an option Columns Split Compact Two-tone | Columns is the default for ministries. Split, Compact or Two-tone for agencies and campaigns. Only one layout per site. |
| Device | Desktop Select an option Desktop Mobile | On Mobile, groups arrange in two columns, then contact, then legal. Nothing collapses. |
| Show social | On Select an option On Off | Official accounts only. Turn it off when there are none. |
| Size | Full width (default) Select an option Full width (default) lg (1024px) xl (1280px) 2xl (1536px) 3xl (1792px) | Constrains the inner container width ( lg , xl , 2xl or 3xl ). Omit for full width. |

 \n \n \n \n \n \n \n Federal Ministry of\n \n \n Communications, Innovation and Digital Economy\n \n \n \n \n \n Follow us\n

\n \n
- \n \n \n \n Facebook\n \n \n \n
- \n \n \n \n X\n \n \n \n
- \n \n \n \n Instagram\n \n \n \n
- \n \n \n \n LinkedIn\n \n \n \n
- \n \n \n \n YouTube\n \n \n \n \n
\n
\n \n \n \n
#### \n Services\n
\n \n
- \n \n Passports\n \n \n
- \n \n Visas and permits\n \n \n
- \n \n Citizenship\n \n \n
- \n \n Births and deaths\n \n \n
- \n \n Fees and payments\n \n \n \n
\n \n
#### \n About us\n
\n \n
- \n \n Who we are\n \n \n
- \n \n Our mandate\n \n \n
- \n \n Leadership\n \n \n
- \n \n Agencies\n \n \n
- \n \n Careers\n \n \n \n
\n \n
#### \n News and media\n
\n \n
- \n \n Press releases\n \n \n
- \n \n Speeches\n \n \n
- \n \n Events\n \n \n
- \n \n Publications\n \n \n
- \n \n Photo gallery\n \n \n \n
\n \n \n
#### \n Contact us\n
\n \n \n \n \n \n Email\n

\n \n info@fmcide.gov.ng\n \n
\n
\n \n \n \n \n Phone\n

\n \n 0800 123 4567\n \n
\n
\n \n \n \n \n Address\n

\n \n Federal Capital Territory\n

\n \n Federal Secretariat, Phase 1\n
\n Shehu Shagari Way, Abuja\n

\n
\n
\n \n
\n
\n \n \n
- \n \n Privacy policy\n \n \n
- \n \n Cookie settings\n \n \n
- \n \n Accessibility statement\n \n \n
- \n \n Terms of use\n \n \n \n \n © 2026 Federal Ministry of Communications, Innovation and Digital Economy\n

\n
\n
\n ","lang":"html"}]},{"id":"wordpress","hint":"Usage","steps":[{"code":" \n \n \n \n \n \n \n \n Federal Ministry of\n \n \n Communications, Innovation and Digital Economy\n \n \n \n \n \n Follow us\n

\n \n
- \n \n \n \n Facebook\n \n \n \n
- \n \n \n \n X\n \n \n \n
- \n \n \n \n Instagram\n \n \n \n
- \n \n \n \n LinkedIn\n \n \n \n
- \n \n \n \n YouTube\n \n \n \n \n
\n
\n \n \n \n
#### \n Services\n
\n \n
- \n \n Passports\n \n \n
- \n \n Visas and permits\n \n \n
- \n \n Citizenship\n \n \n
- \n \n Births and deaths\n \n \n
- \n \n Fees and payments\n \n \n \n
\n \n
#### \n About us\n
\n \n
- \n \n Who we are\n \n \n
- \n \n Our mandate\n \n \n
- \n \n Leadership\n \n \n
- \n \n Agencies\n \n \n
- \n \n Careers\n \n \n \n
\n \n
#### \n News and media\n
\n \n
- \n \n Press releases\n \n \n
- \n \n Speeches\n \n \n
- \n \n Events\n \n \n
- \n \n Publications\n \n \n
- \n \n Photo gallery\n \n \n \n
\n \n \n
#### \n Contact us\n
\n \n \n \n \n \n Email\n

\n \n info@fmcide.gov.ng\n \n
\n
\n \n \n \n \n Phone\n

\n \n 0800 123 4567\n \n
\n
\n \n \n \n \n Address\n

\n \n Federal Capital Territory\n

\n \n Federal Secretariat, Phase 1\n
\n Shehu Shagari Way, Abuja\n

\n
\n
\n \n
\n
\n \n \n
- \n \n Privacy policy\n \n \n
- \n \n Cookie settings\n \n \n
- \n \n Accessibility statement\n \n \n
- \n \n Terms of use\n \n \n \n \n © 2026 Federal Ministry of Communications, Innovation and Digital Economy\n

\n
\n
\n \n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { Footer } from \"@nigerian-design-system/react\";\n\n ","lang":"jsx"}]},{"id":"php","hint":"Usage","steps":[{"code":"use NDS\\Components\\Footer;\n\necho Footer::render([\n 'organisation' => ['name' => 'Communications, Innovation and Digital Economy', 'href' => '/', 'logoSrc' => '/images/coat-of-arms.png', 'prefix' => 'Federal Ministry of'],\n 'groups' => [\n [\n 'heading' => 'Services',\n 'links' => [\n ['text' => 'Passports', 'href' => '/services/passports'],\n ['text' => 'Visas and permits', 'href' => '/services/visas'],\n ['text' => 'Citizenship', 'href' => '/services/citizenship'],\n ['text' => 'Births and deaths', 'href' => '/services/births-and-deaths'],\n ['text' => 'Fees and payments', 'href' => '/services/fees'],\n ],\n ],\n [\n 'heading' => 'About us',\n 'links' => [\n ['text' => 'Who we are', 'href' => '/about'],\n ['text' => 'Our mandate', 'href' => '/about/mandate'],\n ['text' => 'Leadership', 'href' => '/about/leadership'],\n ['text' => 'Agencies', 'href' => '/about/agencies'],\n ['text' => 'Careers', 'href' => '/careers'],\n ],\n ],\n [\n 'heading' => 'News and media',\n 'links' => [\n ['text' => 'Press releases', 'href' => '/news/press-releases'],\n ['text' => 'Speeches', 'href' => '/news/speeches'],\n ['text' => 'Events', 'href' => '/news/events'],\n ['text' => 'Publications', 'href' => '/publications'],\n ['text' => 'Photo gallery', 'href' => '/news/photos'],\n ],\n ]\n ],\n 'contact' => [\n 'email' => 'info@fmcide.gov.ng',\n 'phone' => ['display' => '0800 123 4567', 'tel' => '+2348001234567'],\n 'address' => ['region' => 'Federal Capital Territory', 'lines' => [\n 'Federal Secretariat, Phase 1',\n 'Shehu Shagari Way, Abuja',\n ]],\n ],\n 'social' => [\n ['name' => 'Facebook', 'href' => 'https://www.facebook.com/'],\n ['name' => 'X', 'href' => 'https://x.com/'],\n ['name' => 'Instagram', 'href' => 'https://www.instagram.com/'],\n ['name' => 'LinkedIn', 'href' => 'https://www.linkedin.com/'],\n ['name' => 'YouTube', 'href' => 'https://www.youtube.com/']\n ],\n 'legal' => [ ['text' => 'Privacy policy', 'href' => '/privacy'], ['text' => 'Cookie settings', 'cookieSettings' => true], ['text' => 'Accessibility statement', 'href' => '/accessibility'], ['text' => 'Terms of use', 'href' => '/terms'] ],\n 'copyright' => '© 2026 Federal Ministry of Communications, Innovation and Digital Economy',\n]);","lang":"php"}]}]"> Footer

 Copy HTML

 One footer per page. Cookie settings is a button that reopens the cookie banner

 ` Federal Ministry of Communications, Innovation and Digital Economy Follow us Facebook X Instagram LinkedIn YouTube Services Passports Visas and permits Citizenship Births and deaths Fees and payments About us Who we are Our mandate Leadership Agencies Careers News and media Press releases Speeches Events Publications Photo gallery Contact us Email info@fmcide.gov.ng Phone 0800 123 4567 Address Federal Capital Territory Federal Secretariat, Phase 1 Shehu Shagari Way, Abuja Privacy policy Cookie settings Accessibility statement Terms of use © 2026 Federal Ministry of Communications, Innovation and Digital Economy `

 Usage

 ` Federal Ministry of Communications, Innovation and Digital Economy Follow us Facebook X Instagram LinkedIn YouTube Services Passports Visas and permits Citizenship Births and deaths Fees and payments About us Who we are Our mandate Leadership Agencies Careers News and media Press releases Speeches Events Publications Photo gallery Contact us Email info@fmcide.gov.ng Phone 0800 123 4567 Address Federal Capital Territory Federal Secretariat, Phase 1 Shehu Shagari Way, Abuja Privacy policy Cookie settings Accessibility statement Terms of use © 2026 Federal Ministry of Communications, Innovation and Digital Economy `

 Usage

 `import { Footer } from "@nigerian-design-system/react" ; `

 Usage

 `use NDS\Components\Footer; echo Footer::render([ 'organisation' => [ 'name' => 'Communications, Innovation and Digital Economy' , 'href' => '/' , 'logoSrc' => '/images/coat-of-arms.png' , 'prefix' => 'Federal Ministry of' ], 'groups' => [ [ 'heading' => 'Services' , 'links' => [ [ 'text' => 'Passports' , 'href' => '/services/passports' ], [ 'text' => 'Visas and permits' , 'href' => '/services/visas' ], [ 'text' => 'Citizenship' , 'href' => '/services/citizenship' ], [ 'text' => 'Births and deaths' , 'href' => '/services/births-and-deaths' ], [ 'text' => 'Fees and payments' , 'href' => '/services/fees' ], ], ], [ 'heading' => 'About us' , 'links' => [ [ 'text' => 'Who we are' , 'href' => '/about' ], [ 'text' => 'Our mandate' , 'href' => '/about/mandate' ], [ 'text' => 'Leadership' , 'href' => '/about/leadership' ], [ 'text' => 'Agencies' , 'href' => '/about/agencies' ], [ 'text' => 'Careers' , 'href' => '/careers' ], ], ], [ 'heading' => 'News and media' , 'links' => [ [ 'text' => 'Press releases' , 'href' => '/news/press-releases' ], [ 'text' => 'Speeches' , 'href' => '/news/speeches' ], [ 'text' => 'Events' , 'href' => '/news/events' ], [ 'text' => 'Publications' , 'href' => '/publications' ], [ 'text' => 'Photo gallery' , 'href' => '/news/photos' ], ], ] ], 'contact' => [ 'email' => 'info@fmcide.gov.ng' , 'phone' => [ 'display' => '0800 123 4567' , 'tel' => '+2348001234567' ], 'address' => [ 'region' => 'Federal Capital Territory' , 'lines' => [ 'Federal Secretariat, Phase 1' , 'Shehu Shagari Way, Abuja' , ]], ], 'social' => [ [ 'name' => 'Facebook' , 'href' => 'https://www.facebook.com/' ], [ 'name' => 'X' , 'href' => 'https://x.com/' ], [ 'name' => 'Instagram' , 'href' => 'https://www.instagram.com/' ], [ 'name' => 'LinkedIn' , 'href' => 'https://www.linkedin.com/' ], [ 'name' => 'YouTube' , 'href' => 'https://www.youtube.com/' ] ], 'legal' => [ [ 'text' => 'Privacy policy' , 'href' => '/privacy' ], [ 'text' => 'Cookie settings' , 'cookieSettings' => true], [ 'text' => 'Accessibility statement' , 'href' => '/accessibility' ], [ 'text' => 'Terms of use' , 'href' => '/terms' ] ], 'copyright' => '© 2026 Federal Ministry of Communications, Innovation and Digital Economy' , ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Every NDS site ends with the same footer structure: the identity, the main sections, contact details,
and the legal links and copyright. People learn where to look, and find it in the same place on every
site.

#### Use the footer for

- Every page of every NDS site
- Contact details, policies and the main sections
- Official social media accounts
#### Don’t use the footer for

- A copy of the whole menu (up to 4 groups of 6)
- Staff names, personal emails or mobile numbers
- A second, different footer for one site

#### Examples
 Four layouts. Pick one for the whole site.

 [Federal Ministry of Communications, Innovation and Digital Economy](/)

 Follow us

- [Facebook](https://www.facebook.com/)

- [X](https://x.com/)

- [Instagram](https://www.instagram.com/)

- [LinkedIn](https://www.linkedin.com/)

- [YouTube](https://www.youtube.com/)

#### Services

- [Passports](/services/passports)

- [Visas and permits](/services/visas)

- [Citizenship](/services/citizenship)

- [Births and deaths](/services/births-and-deaths)

- [Fees and payments](/services/fees)

#### About us

- [Who we are](/about)

- [Our mandate](/about/mandate)

- [Leadership](/about/leadership)

- [Agencies](/about/agencies)

- [Careers](/careers)

#### News and media

- [Press releases](/news/press-releases)

- [Speeches](/news/speeches)

- [Events](/news/events)

- [Publications](/publications)

- [Photo gallery](/news/photos)

#### Contact us

 Email

 [info@fmcide.gov.ng](mailto:info@fmcide.gov.ng)

 Phone

 [0800 123 4567](tel:+2348001234567)

 Address

 Federal Capital Territory

 Federal Secretariat, Phase 1
Shehu Shagari Way, Abuja

- [Privacy policy](/privacy)

- Cookie settings

- [Accessibility statement](/accessibility)

- [Terms of use](/terms)

 © 2026 Federal Ministry of Communications, Innovation and Digital Economy

#### Columns
 The default for ministries. Identity, social, four columns and the legal row.

 [Corporate Affairs Commission](/)
 An agency of the [Federal Ministry of Industry, Trade and Investment](https://fmiti.gov.ng)

#### Contact us

 Email

 [info@fmcide.gov.ng](mailto:info@fmcide.gov.ng)

 Phone

 [0800 123 4567](tel:+2348001234567)

 Address

 Federal Capital Territory

 Federal Secretariat, Phase 1
Shehu Shagari Way, Abuja

- [Facebook](https://www.facebook.com/)

- [X](https://x.com/)

- [Instagram](https://www.instagram.com/)

- [LinkedIn](https://www.linkedin.com/)

- [YouTube](https://www.youtube.com/)

#### Services

- [Passports](/services/passports)

- [Visas and permits](/services/visas)

- [Citizenship](/services/citizenship)

- [Births and deaths](/services/births-and-deaths)

- [Fees and payments](/services/fees)

#### About us

- [Who we are](/about)

- [Our mandate](/about/mandate)

- [Leadership](/about/leadership)

- [Agencies](/about/agencies)

- [Careers](/careers)

#### News and media

- [Press releases](/news/press-releases)

- [Speeches](/news/speeches)

- [Events](/news/events)

- [Publications](/publications)

- [Photo gallery](/news/photos)

- [Privacy policy](/privacy)

- Cookie settings

- [Accessibility statement](/accessibility)

- [Terms of use](/terms)

 © 2026 Corporate Affairs Commission

#### Split
 Identity, parent ministry and contact on the left; three link groups on the right. For agencies.

 [Federal Ministry of Communications, Innovation and Digital Economy](/)

 Follow us

- [Facebook](https://www.facebook.com/)

- [X](https://x.com/)

- [Instagram](https://www.instagram.com/)

- [LinkedIn](https://www.linkedin.com/)

- [YouTube](https://www.youtube.com/)

- [Privacy policy](/privacy)

- Cookie settings

- [Accessibility statement](/accessibility)

- [Terms of use](/terms)

 © 2026 Federal Ministry of Communications, Innovation and Digital Economy

#### Compact
 Identity, social and the legal row only. For small agencies and campaign sites.

#### Contact us

 Email

 [info@fmcide.gov.ng](mailto:info@fmcide.gov.ng)

 Phone

 [0800 123 4567](tel:+2348001234567)

 Address

 Federal Capital Territory

 Federal Secretariat, Phase 1
Shehu Shagari Way, Abuja

#### Services

- [Passports](/services/passports)

- [Visas and permits](/services/visas)

- [Citizenship](/services/citizenship)

- [Births and deaths](/services/births-and-deaths)

- [Fees and payments](/services/fees)

#### About us

- [Who we are](/about)

- [Our mandate](/about/mandate)

- [Leadership](/about/leadership)

- [Agencies](/about/agencies)

- [Careers](/careers)

#### News and media

- [Press releases](/news/press-releases)

- [Speeches](/news/speeches)

- [Events](/news/events)

- [Publications](/publications)

- [Photo gallery](/news/photos)

 [Federal Ministry of Communications, Innovation and Digital Economy](/)

 Follow us

- [Facebook](https://www.facebook.com/)

- [X](https://x.com/)

- [Instagram](https://www.instagram.com/)

- [LinkedIn](https://www.linkedin.com/)

- [YouTube](https://www.youtube.com/)

- [Privacy policy](/privacy)

- Cookie settings

- [Accessibility statement](/accessibility)

- [Terms of use](/terms)

 © 2026 Federal Ministry of Communications, Innovation and Digital Economy

#### Two-tone
 Two bands: contact and groups on surface/subtle; identity, social and legal on surface/muted.

#### Specifications
 The properties of the footer. The same in HTML and React.

 Footer properties | Property | Type | Possible values | Description |
| layout | string | "columns" "split" "compact" "two-tone" | Optional. Defaults to "columns". Only one layout per site. |
| organisation | object | name logo href | Required. The Masthead/Lockup, linking to the home page. |
| groups | array | heading + links | Optional on Compact. Up to 4 groups of up to 6 links. |
| contact | object | email phone address | Optional. General inquiries details, not a specific person. |
| social | array | name + href | Optional. Official accounts only. |
| legal | array | text + href | Required. Privacy policy, Cookie settings, Accessibility statement, Terms of use, Freedom of information. |
| copyright | string | "© 2026 Organisation name" | Required. Must not include "All rights reserved". |
| size | string | "lg" "xl" "2xl" "3xl" | Optional. Constrains the inner container width (lg: 1024px, xl: 1280px, 2xl: 1536px, 3xl: 1792px). Omit for full width. |

One ` ` per page (the contentinfo landmark). Each
 group is an ` ` plus a ` ` of links. Links match the primary
 navigation style and are not underlined. Social links have text names; their icons are
`aria-hidden`. Cookie settings is a ` ` styled as a link that
 reopens the cookie banner. Nothing is hidden on mobile.

#### Tokens
 Footer tokens and contrast | Part | Token | Contrast on the page |
| Background | surface/subtle (Two-tone adds surface/muted) | — |
| Links | Label/large · text/primary · 44px rows (Navigation item) | 17.2:1 |
| Group headings | Utility/overline · text/secondary | 6.4:1 |
| Copyright and “Follow us” | text/secondary | 6.4:1 |
| Dividers | border/default at border/width/thin, on the top edge and above the legal row | Decorative |
| Side padding | grid/margin (Desktop: 64, Mobile: 16) | — |
| Spacing | spacing/800 and spacing/600 top and bottom · spacing/600 between rows (spacing/400 on mobile) · spacing/400 between columns | — |

#### Use cases

#### Do

 [Federal Ministry of Communications, Innovation and Digital Economy](/)

 Follow us

- [Facebook](https://www.facebook.com/)

- [X](https://x.com/)

- [Instagram](https://www.instagram.com/)

- [LinkedIn](https://www.linkedin.com/)

- [YouTube](https://www.youtube.com/)

- [Privacy policy](/privacy)

- Cookie settings

- [Accessibility statement](/accessibility)

- [Terms of use](/terms)

 © 2026 Federal Ministry of Communications, Innovation and Digital Economy

 Keep the legal links in the same place and order on every site. On mobile, show everything; nothing collapses.

#### Don’t

 [Federal Ministry of Communications, Innovation and Digital Economy](/)

 Follow us

- [Facebook](https://www.facebook.com/)

- [X](https://x.com/)

- [Instagram](https://www.instagram.com/)

- [LinkedIn](https://www.linkedin.com/)

- [YouTube](https://www.youtube.com/)

- [Privacy policy](/privacy)

- Cookie settings

- [Accessibility statement](/accessibility)

- [Terms of use](/terms)

 © 2026 Federal Ministry of Communications, Innovation and Digital Economy

 Don’t hide the privacy or accessibility link inside a group, list staff names or personal numbers, or make a different footer for one site.

#### Layout
 Where the footer goes and what it holds.

 Last on every page One footer element per page. Full width.
 One layout per site Use the same layout on every page.
 Up to 4 groups of 6 links Main sections, not a full sitemap.

 Legal row and copyright in every layout The same links, in the same order, on every site.

 Nothing collapses on mobile No accordions. Groups in two columns, then contact, then legal.

#### Copywriting
 How to write the footer.

 Name groups plainly “Services”, “About us”, “News and media”.

 Use the general contact details The enquiries line and email, not a person.

 Copyright in one line “© 2026 Corporate Affairs Commission”. No “All rights reserved”.

 Same legal links everywhere Privacy policy, Cookie settings, Accessibility statement, Terms of use, Freedom of information.

 Name social links “Facebook”, not just an icon.
 Link the parent ministry “An agency of the Federal Ministry of Industry, Trade and Investment”.

#### Examples
 Footer copywriting examples | Write | Don’t write | Why |
| © 2026 Corporate Affairs Commission | © 2026 CAC. All rights reserved. | The full name, with no extra wording. |
| Accessibility statement | Accessibility | The same words on every site. |
| The general enquiries email | A staff member’s email | People must still reach it when staff change. |
| Services · About us · News and media | Quick links | Say what is in the group. |
| Facebook | An icon with no name | Every link needs a text name. |

#### Accessibility
 The footer is the contentinfo landmark. Every link is a 44px row, and nothing is hidden on mobile.

 Keyboard interaction for the footer | Key | What it does |
| Tab | Moves through the footer in reading order: identity, social, groups, contact, legal. |
| Shift + Tab | Moves back. |
| Enter | Follows a link. On Cookie settings, reopens the cookie banner. |

-
 One <footer aria-label="Site footer"> per page, the contentinfo landmark (WCAG 1.3.1).
-
 Links aren’t underlined, so each sits in a labelled list and has hover and focus states (WCAG 1.4.1, 2.4.7).
-
 Social links have text names; their icons are aria-hidden (WCAG 1.1.1, 4.1.2).
-
 Every link is a 44px row; social links are 44×44 (WCAG 2.5.8).
-
 Links 17.2:1; headings and copyright 6.4:1 on surface/subtle (WCAG 1.4.3).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WAI-ARIA 1.2: contentinfo role](https://www.w3.org/TR/wai-aria-1.2/#contentinfo) w3.org
- [WCAG 2.2: Understanding 3.2.3 Consistent navigation](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html) w3.org
- [NDS Contact block](/components/contact-block/) This site

---

## breadcrumb

**Description:** Shows where a page sits in the site, so people can go back up a level.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `items` | array | true |  |  | false | One link per level (text + href), from Home to the parent page, in order. |
| `current` | string | true |  |  | false | The page you are on. Shown last, as text, not a link. |
| `collapse` | enum | false | `"auto"` | `auto`, `never` | false | auto collapses to Home › … › Current when the trail has more than 4 steps or would wrap. |
| `mobile` | enum | false | `"parent"` | `trail`, `parent` | false | parent shows one ‹ Parent link on small screens; trail keeps the full trail. |

#### Canonical HTML Template (`breadcrumb.html`)

```html
<!--
  NDS Breadcrumb — canonical markup contract.
  <nav aria-label="Breadcrumb"> with an <ol>, one <li> per step, Home first.
  The current page is the last <li aria-current="page">, as text, never a link.
  Separators are drawn in CSS and never read out.
  The last link carries nds-breadcrumb__item--parent. Below 48rem only that link shows, as a
  ‹ Parent link with a 48px tap area. Add nds-breadcrumb--mobile-trail to keep the full trail,
  or nds-breadcrumb--parent to show the parent link on every screen.
  Collapsed (more than 4 steps, or the trail would wrap): Home › … › Current. The … button
  reveals the hidden levels in place: remove `hidden` from them, hide the button's <li>, set
  aria-expanded="true" and move focus to the first revealed link.
-->

<!-- @example default -->
<nav class="nds-breadcrumb" aria-label="Breadcrumb">
  <ol class="nds-breadcrumb__list">
    <li class="nds-breadcrumb__item"><a class="nds-breadcrumb__link" href="{{homeHref}}">{{homeLabel}}</a></li>
    <li class="nds-breadcrumb__item"><a class="nds-breadcrumb__link" href="{{sectionHref}}">{{sectionLabel}}</a></li>
    <li class="nds-breadcrumb__item nds-breadcrumb__item--parent"><a class="nds-breadcrumb__link" href="{{parentHref}}">{{parentLabel}}</a></li>
    <li class="nds-breadcrumb__item nds-breadcrumb__item--current" aria-current="page">{{current}}</li>
  </ol>
</nav>
<!-- @end -->

<!-- @example collapsed -->
<nav class="nds-breadcrumb nds-breadcrumb--collapsed" aria-label="Breadcrumb">
  <ol class="nds-breadcrumb__list">
    <li class="nds-breadcrumb__item"><a class="nds-breadcrumb__link" href="{{homeHref}}">{{homeLabel}}</a></li>
    <li class="nds-breadcrumb__item nds-breadcrumb__item--toggle"><button type="button" class="nds-breadcrumb__toggle" aria-label="Show all breadcrumb levels" aria-expanded="false">…</button></li>
    <li class="nds-breadcrumb__item" hidden><a class="nds-breadcrumb__link" href="{{sectionHref}}">{{sectionLabel}}</a></li>
    <li class="nds-breadcrumb__item" hidden><a class="nds-breadcrumb__link" href="{{topicHref}}">{{topicLabel}}</a></li>
    <li class="nds-breadcrumb__item nds-breadcrumb__item--parent" hidden><a class="nds-breadcrumb__link" href="{{parentHref}}">{{parentLabel}}</a></li>
    <li class="nds-breadcrumb__item nds-breadcrumb__item--current" aria-current="page">{{current}}</li>
  </ol>
</nav>
<!-- @end -->

<!-- @example mobile-parent -->
<nav class="nds-breadcrumb nds-breadcrumb--parent" aria-label="Breadcrumb">
  <ol class="nds-breadcrumb__list">
    <li class="nds-breadcrumb__item"><a class="nds-breadcrumb__link" href="{{homeHref}}">{{homeLabel}}</a></li>
    <li class="nds-breadcrumb__item"><a class="nds-breadcrumb__link" href="{{sectionHref}}">{{sectionLabel}}</a></li>
    <li class="nds-breadcrumb__item nds-breadcrumb__item--parent"><a class="nds-breadcrumb__link" href="{{parentHref}}">{{parentLabel}}</a></li>
    <li class="nds-breadcrumb__item nds-breadcrumb__item--current" aria-current="page">{{current}}</li>
  </ol>
</nav>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (Paste this markup under the header, above the page heading)
```html
<nav class="nds-breadcrumb" aria-label="Breadcrumb">
  <ol class="nds-breadcrumb__list">
    <li class="nds-breadcrumb__item">
      <a class="nds-breadcrumb__link" href="/">
        Home
      </a>
    </li>
    <li class="nds-breadcrumb__item">
      <a class="nds-breadcrumb__link" href="/services">
        Services
      </a>
    </li>
    <li class="nds-breadcrumb__item nds-breadcrumb__item--parent">
      <a class="nds-breadcrumb__link" href="/services/births-and-deaths">
        Births and deaths
      </a>
    </li>
    <li class="nds-breadcrumb__item nds-breadcrumb__item--current" aria-current="page">
      Request a copy of a birth certificate
    </li>
  </ol>
</nav>
```
#### Platform: wordpress (Usage)
```html
<!-- wp:nds/breadcrumb {} -->
<nav class="nds-breadcrumb" aria-label="Breadcrumb">
  <ol class="nds-breadcrumb__list">
    <li class="nds-breadcrumb__item">
      <a class="nds-breadcrumb__link" href="/">
        Home
      </a>
    </li>
    <li class="nds-breadcrumb__item">
      <a class="nds-breadcrumb__link" href="/services">
        Services
      </a>
    </li>
    <li class="nds-breadcrumb__item nds-breadcrumb__item--parent">
      <a class="nds-breadcrumb__link" href="/services/births-and-deaths">
        Births and deaths
      </a>
    </li>
    <li class="nds-breadcrumb__item nds-breadcrumb__item--current" aria-current="page">
      Request a copy of a birth certificate
    </li>
  </ol>
</nav>
<!-- /wp:nds/breadcrumb -->
```
#### Platform: react (Usage)
```jsx
import { Breadcrumb } from "@nigerian-design-system/react";

<Breadcrumb
  items={[
    { text: "Home", href: "/" },
    { text: "Services", href: "/services" },
    { text: "Births and deaths", href: "/services/births-and-deaths" },
  ]}
  current="Request a copy of a birth certificate"
/>
```
#### Platform: php (Usage)
```php
use NDS\Components\Breadcrumb;

echo Breadcrumb::render([
  'items' => [
    ['text' => 'Home', 'href' => '/'],
    ['text' => 'Services', 'href' => '/services'],
    ['text' => 'Births and deaths', 'href' => '/services/births-and-deaths'],
  ],
  'current' => 'Request a copy of a birth certificate',
]);
```

```scss
// Same path as packages/icons/src/caret.svg (points down); rotated for right and left.
$caret: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'%3E%3Cpath d='M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z'/%3E%3C/svg%3E");

@mixin caret($size, $angle) {
  content: '';
  flex-shrink: 0;
  width: $size;
  height: $size;
  background-color: currentColor;
  mask: $caret center / contain no-repeat;
  transform: rotate($angle);

  @media (forced-colors: active) {
    background-color: CanvasText;
  }
}

@mixin focus-ring {
  outline: var(--nds-border-width-thick) solid transparent;
  box-shadow:
    0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
    0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
      var(--nds-color-border-focus);
}

@mixin trail-view {
  .nds-breadcrumb__item {
    display: inline-flex;
    padding-block: var(--nds-spacing-050);
  }

  .nds-breadcrumb__item[hidden],
  .nds-breadcrumb__item--parent[hidden] {
    display: none;
  }

  .nds-breadcrumb__item--parent:not(:last-child)::after {
    @include caret(var(--nds-spacing-150), -90deg);
  }

  .nds-breadcrumb__item--parent .nds-breadcrumb__link {
    display: inline;
    gap: 0;
    min-height: 0;
    color: inherit;
    font-size: inherit;
    font-weight: inherit;
    line-height: inherit;
    letter-spacing: inherit;

    &::before {
      content: none;
    }
  }
}

@mixin parent-view {
  .nds-breadcrumb__item {
    display: none;
  }

  .nds-breadcrumb__item--parent,
  .nds-breadcrumb__item--parent[hidden] {
    display: inline-flex;
    padding-block: 0;
  }

  .nds-breadcrumb__item--parent:not(:last-child)::after {
    content: none;
  }

  .nds-breadcrumb__item--parent .nds-breadcrumb__link {
    display: inline-flex;
    align-items: center;
    gap: var(--nds-spacing-050);
    min-height: var(--nds-spacing-600);
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-label-small-size);
    font-weight: var(--nds-typography-label-small-weight);
    line-height: var(--nds-typography-label-small-line-height);
    letter-spacing: var(--nds-typography-label-small-letter-spacing);

    &::before {
      @include caret(var(--nds-size-icon-sm), 90deg);
    }
  }
}

.nds-breadcrumb {
  font-family: inherit;

  &__list {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0 var(--nds-spacing-100);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__item {
    display: inline-flex;
    align-items: center;
    gap: var(--nds-spacing-100);
    margin: 0;
    padding-block: var(--nds-spacing-050);
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-utility-caption-size);
    font-weight: var(--nds-typography-utility-caption-weight);
    line-height: var(--nds-typography-utility-caption-line-height);
    letter-spacing: var(--nds-typography-utility-caption-letter-spacing);

    &:not(:last-child)::after {
      @include caret(var(--nds-spacing-150), -90deg);
    }

    &[hidden] {
      display: none;
    }
  }

  &__item--current {
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-label-small-size);
    font-weight: var(--nds-typography-label-small-weight);
    line-height: var(--nds-typography-label-small-line-height);
    letter-spacing: var(--nds-typography-label-small-letter-spacing);
  }

  &__link {
    border-radius: var(--nds-radius-050);
    color: inherit;
    text-decoration: none;
    text-decoration-thickness: var(--nds-border-width-thin);
    text-underline-offset: var(--nds-spacing-050);
    transition: color var(--nds-motion-duration-normal);

    &:hover {
      color: var(--nds-color-text-primary);
      text-decoration: underline;
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      @include focus-ring;
    }
  }

  &__toggle {
    margin: 0;
    padding: 0 var(--nds-spacing-050);
    border: 0;
    border-radius: var(--nds-radius-050);
    background: transparent;
    color: inherit;
    font-family: inherit;
    font-size: var(--nds-typography-label-small-size);
    font-weight: var(--nds-typography-label-small-weight);
    line-height: var(--nds-typography-label-small-line-height);
    letter-spacing: var(--nds-typography-label-small-letter-spacing);
    cursor: pointer;
    transition: color var(--nds-motion-duration-normal);

    &:hover {
      color: var(--nds-color-text-primary);
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      @include focus-ring;
    }
  }

  // Small screens show one parent link. Wider screens show the trail, unless parent is chosen.
  &:not(&--mobile-trail),
  &--parent {
    @include parent-view;
  }

  @media (min-width: 48rem) {
    &:not(&--parent) {
      @include trail-view;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .nds-breadcrumb__link,
  .nds-breadcrumb__toggle {
    transition: none;
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Breadcrumb

# Breadcrumb
 Shows where a page sits in the site, so people can go back up a level.

 Added 11 Nov 2026 · New

#### Live example

 Breadcrumb
Reset

- [Home](/)

- [Services](/services)

- [Births and deaths](/services/births-and-deaths)

- Request a copy of a birth certificate

 Controls
Reset

 | Property | Control | What it does |
| Variant | Default Select an option Default Collapsed Mobile parent | Full trail. Collapsed: Home › … › Current. Mobile parent: one ‹ Parent link. |
| Current page | | The page you are on. Shown last, not a link. |
| Links | | One per level, from Home to the parent page, separated by commas. |

 \n \n
- \n \n Home\n \n \n
- \n \n Services\n \n \n
- \n \n Births and deaths\n \n \n
- \n Request a copy of a birth certificate\n \n \n ","lang":"html"}]},{"id":"wordpress","hint":"Usage","steps":[{"code":" \n \n \n
- \n \n Home\n \n \n
- \n \n Services\n \n \n
- \n \n Births and deaths\n \n \n
- \n Request a copy of a birth certificate\n \n \n \n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { Breadcrumb } from \"@nigerian-design-system/react\";\n\n ","lang":"jsx"}]},{"id":"php","hint":"Usage","steps":[{"code":"use NDS\\Components\\Breadcrumb;\n\necho Breadcrumb::render([\n 'items' => [\n ['text' => 'Home', 'href' => '/'],\n ['text' => 'Services', 'href' => '/services'],\n ['text' => 'Births and deaths', 'href' => '/services/births-and-deaths'],\n ],\n 'current' => 'Request a copy of a birth certificate',\n]);","lang":"php"}]}]"> Breadcrumb

 Copy HTML

 Paste this markup under the header, above the page heading

 ` Home Services Births and deaths Request a copy of a birth certificate `

 Usage

 ` Home Services Births and deaths Request a copy of a birth certificate `

 Usage

 `import { Breadcrumb } from "@nigerian-design-system/react" ; `

 Usage

 `use NDS\Components\Breadcrumb; echo Breadcrumb::render([ 'items' => [ [ 'text' => 'Home' , 'href' => '/' ], [ 'text' => 'Services' , 'href' => '/services' ], [ 'text' => 'Births and deaths' , 'href' => '/services/births-and-deaths' ], ], 'current' => 'Request a copy of a birth certificate' , ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Put a breadcrumb under the header and above the page heading. It shows the trail of pages from Home to the one people are on, so they can see where they are and go back up a level.

#### Use a breadcrumb for

- Sites more than two levels deep
- Pages people often reach from search
- Pages with one clear parent page
#### Don’t use a breadcrumb for

- Sites one or two levels deep (a header link is enough)
- Steps in a form or service (use a back link)
- The home page

#### Examples
 Three versions. Show the full trail when it fits, collapse it when it doesn’t, and use one parent link on mobile.

- [Home](/)

- [Services](/services)

- [Births and deaths](/services/births-and-deaths)

- Request a copy of a birth certificate

#### Default
 The full trail, when it has 4 steps or fewer and fits on one line.

- [Home](/)

- …

- [Services](/services)

- [Births and deaths](/services/births-and-deaths)

- [Birth certificates](/services/births-and-deaths/birth-certificates)

- Request a copy of a birth certificate

#### Collapsed
 Home › … › Current, when the trail is longer or would wrap. … shows the hidden levels.

- [Home](/)

- [Services](/services)

- [Births and deaths](/services/births-and-deaths)

- Request a copy of a birth certificate

#### Mobile parent
 One ‹ Parent link with a 48px tap area. Best on mobile, where people mostly go up one level.

#### Specifications
 The properties of the breadcrumb. The same in HTML and React.

 Breadcrumb properties | Property | Type | Possible values | Description |
| items | array | text + href | Required. One link per level, from Home to the parent page, in order. |
| current | string | page title | Required. The page you are on. Shown last, as text, not a link. |
| collapse | string | "auto" default "never" | Optional. "auto" collapses to Home › … › Current when the trail has more than 4 steps or would wrap. Defaults to "auto". |
| mobile | string | "trail" "parent" default | Optional. "parent" shows one ‹ Parent link on small screens. Defaults to "parent". |

In code, the breadcrumb is a ` ` with an ` `, one ` ` per step. The current page is ` `, as text. Separators are drawn in CSS and
 never read out. The … is a ` ` that
 reveals the hidden levels in place.

#### Tokens
 Breadcrumb tokens and contrast | Part | Token | Contrast on the page |
| Links | Utility/caption (12px) · text/secondary. Hover: text/primary, underlined | 6.6:1 |
| Current page | Label/small (12px, Medium) · text/primary | 17.6:1 |
| Separator | icon/caret right, 12px (spacing/150) · text/secondary. Decoration only | 6.6:1 |
| … button | Utility/caption · text/secondary · radius/050 | 6.6:1 |
| Spacing | spacing/100 between steps · spacing/050 above and below each step | — |
| Focus | Focus ring (border/focus) · radius/050, keyboard focus only | — |
| Mobile parent | Label/small · 48px tap area (spacing/600) | 17.6:1 |

#### Use cases

#### Do

- [Home](/)

- …

- [Services](/services)

- [Births and deaths](/services/births-and-deaths)

- [Birth certificates](/services/births-and-deaths/birth-certificates)

- Request a copy of a birth certificate

 Collapse a long trail to Home › … › Current. Home stays first and the current page last.

#### Don’t

- [Home](/)

- [Services](/services)

- [Births and deaths](/services/births-and-deaths)

- Request a copy of a birth certificate

 Don’t use a breadcrumb inside a step-by-step form. It shows where a page lives, not where someone has been. Use a back link to the previous step.

#### Layout
 Where the breadcrumb goes and how it behaves.

 Under the header, above the heading After the skip link and the header, before the page heading and main content.

 Full trail up to 4 steps When it fits on one line.
 Collapse longer trails Home › … › Current, on any screen. … shows the hidden levels in place.

 One parent link on mobile ‹ Parent with a 48px tap area, when people mostly go up one level.

 Home first, current page last Always, including when the trail is collapsed.

#### Copywriting
 How to write the links in the trail.

 Call it “Home” Not the site name, and not a house icon on its own.

 Use the page titles Each link is the title of the page it goes to.

 Shorten in the metadata Shorten very long titles in the page metadata, not in the trail.

 Same trail every time However people arrived at the page.
 One place per page If a page sits in two places, pick the main one.

 “…” means hidden levels Never use it to cut a page title short.

#### Examples
 Breadcrumb copywriting examples | Write | Don’t write | Why |
| Home | Corporate Affairs Commission | Short, and the same on every government site. |
| Births and deaths | Births, deaths and… | Never cut a title with “…”. |
| Request a copy of a birth certificate (text) | Request a copy of a birth certificate (link) | The current page is text. A link to it would go nowhere. |
| ‹ Births and deaths | ‹ Back | Say where the link goes. |
| Services | Click here for services | Use the title of the page. |

#### Accessibility
 The breadcrumb is a named navigation landmark with an ordered list, so screen readers say how deep the page is.

 Keyboard interaction for the breadcrumb | Key | What it does |
| Tab | Moves through the links and the … button, left to right. The current page and separators are skipped. |
| Shift + Tab | Moves back. |
| Enter | Follows a link. On …, shows the hidden levels and moves focus to the first one. |

-
 <nav aria-label="Breadcrumb"> names the landmark, so it isn’t confused with the main menu (WCAG 1.3.1, 2.4.8).
-
 The current page has aria-current="page" and is not a link (WCAG 1.3.1, 4.1.2).
-
 The … button has aria-expanded and an accessible name, “Show all breadcrumb levels” (WCAG 4.1.2).
-
 The current page isn’t marked by colour alone: it’s last, Medium weight and not a link (WCAG 1.4.1).
-
 Links 6.6:1 and current page 17.6:1 on white. Focus ring on keyboard focus only (WCAG 1.4.3, 2.4.7).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WAI-ARIA Authoring Practices: Breadcrumb](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/) w3.org
- [WCAG 2.2: Location, 2.4.8](https://www.w3.org/WAI/WCAG22/Understanding/location.html) w3.org
- [NDS Link](/components/link/) This site

---

## pagination

**Description:** Lets people move through a long list that is split into pages, such as search results, news or publications.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `currentPage` | number | true |  |  | false | The page shown, from 1 to totalPages. Filled and marked aria-current="page". |
| `totalPages` | number | true |  |  | false | 1 or more. Hide pagination when there is only one page. |
| `type` | enum | false | `"numbered"` | `numbered`, `prev-next`, `table` | false | numbered shows page numbers; prev-next shows “Page 7 of 20” between the links; table adds a count and rows per page under a data table. |
| `hrefTemplate` | string | true | `"?page={n}"` |  | false | Keeps the page in the URL, so links and the back button work. {n} is the page number. |
| `rowsPerPage` | enum | false | `"10"` | `10`, `25`, `50`, `100` | false | Table only. Changing it goes back to page 1 and keeps the sort. |
| `totalItems` | number | false |  |  | false | Table only. Rows in the whole list, for the count (“61–70 of 200”). totalPages is worked out from it and rowsPerPage. |

#### Canonical HTML Template (`pagination.html`)

```html
<!--
  NDS Pagination — canonical markup contract.
  <nav aria-label="Pagination"> after the list it controls, with a <ul>. Give a second pager on
  the same page a different label.
  Each page is <a href aria-label="Page n">. The current page adds aria-current="page".
  Previous and Next use rel="prev" and rel="next". Leave Previous out on page 1 and Next on the
  last page; never show them disabled. Arrows come from the icon sprite (#nds-icon-arrow-left,
  #nds-icon-arrow-right) and are decorative.
  The ellipsis is <li aria-hidden="true">, for gaps of 2 or more pages. With 7 pages or fewer,
  show every number.
  Desktop shows the first page, one page either side of the current one and the last page.
  Below 48rem, items with nds-pagination__item--desktop hide, items with
  nds-pagination__item--mobile show, and the words Previous and Next are visually hidden but
  still read. nds-pagination--compact uses that layout on every screen (Table always does).
  Table: the count is a polite live region. Changing rows per page goes back to page 1 and keeps
  the sort; core ships no script, so submit the choice or handle it in your app.
-->

<!-- @example numbered -->
<nav class="nds-pagination" aria-label="Pagination">
  <ul class="nds-pagination__list">
    <li class="nds-pagination__item"><a class="nds-pagination__link nds-pagination__link--prev" href="{{hrefPrefix}}6" rel="prev"><svg class="nds-pagination__icon" aria-hidden="true" focusable="false"><use href="#nds-icon-arrow-left"></use></svg><span class="nds-pagination__label">Previous</span></a></li>
    <li class="nds-pagination__item"><a class="nds-pagination__link" href="{{hrefPrefix}}1" aria-label="Page 1">1</a></li>
    <li class="nds-pagination__item nds-pagination__item--ellipsis" aria-hidden="true">…</li>
    <li class="nds-pagination__item nds-pagination__item--desktop"><a class="nds-pagination__link" href="{{hrefPrefix}}6" aria-label="Page 6">6</a></li>
    <li class="nds-pagination__item"><a class="nds-pagination__link" href="{{hrefPrefix}}7" aria-label="Page 7" aria-current="page">7</a></li>
    <li class="nds-pagination__item nds-pagination__item--desktop"><a class="nds-pagination__link" href="{{hrefPrefix}}8" aria-label="Page 8">8</a></li>
    <li class="nds-pagination__item nds-pagination__item--ellipsis" aria-hidden="true">…</li>
    <li class="nds-pagination__item"><a class="nds-pagination__link" href="{{hrefPrefix}}20" aria-label="Page 20">20</a></li>
    <li class="nds-pagination__item"><a class="nds-pagination__link nds-pagination__link--next" href="{{hrefPrefix}}8" rel="next"><span class="nds-pagination__label">Next</span><svg class="nds-pagination__icon" aria-hidden="true" focusable="false"><use href="#nds-icon-arrow-right"></use></svg></a></li>
  </ul>
</nav>
<!-- @end -->

<!-- @example numbered-first -->
<nav class="nds-pagination" aria-label="Pagination">
  <ul class="nds-pagination__list">
    <li class="nds-pagination__item"><a class="nds-pagination__link" href="{{hrefPrefix}}1" aria-label="Page 1" aria-current="page">1</a></li>
    <li class="nds-pagination__item nds-pagination__item--desktop"><a class="nds-pagination__link" href="{{hrefPrefix}}2" aria-label="Page 2">2</a></li>
    <li class="nds-pagination__item nds-pagination__item--desktop"><a class="nds-pagination__link" href="{{hrefPrefix}}3" aria-label="Page 3">3</a></li>
    <li class="nds-pagination__item nds-pagination__item--desktop"><a class="nds-pagination__link" href="{{hrefPrefix}}4" aria-label="Page 4">4</a></li>
    <li class="nds-pagination__item nds-pagination__item--mobile nds-pagination__item--ellipsis" aria-hidden="true">…</li>
    <li class="nds-pagination__item"><a class="nds-pagination__link" href="{{hrefPrefix}}5" aria-label="Page 5">5</a></li>
    <li class="nds-pagination__item"><a class="nds-pagination__link nds-pagination__link--next" href="{{hrefPrefix}}2" rel="next"><span class="nds-pagination__label">Next</span><svg class="nds-pagination__icon" aria-hidden="true" focusable="false"><use href="#nds-icon-arrow-right"></use></svg></a></li>
  </ul>
</nav>
<!-- @end -->

<!-- @example prev-next -->
<nav class="nds-pagination nds-pagination--prev-next" aria-label="Pagination">
  <ul class="nds-pagination__list">
    <li class="nds-pagination__item"><a class="nds-pagination__link nds-pagination__link--prev" href="{{hrefPrefix}}6" rel="prev"><svg class="nds-pagination__icon" aria-hidden="true" focusable="false"><use href="#nds-icon-arrow-left"></use></svg><span class="nds-pagination__label">Previous</span></a></li>
    <li class="nds-pagination__item nds-pagination__item--status">Page 7 of 20</li>
    <li class="nds-pagination__item"><a class="nds-pagination__link nds-pagination__link--next" href="{{hrefPrefix}}8" rel="next"><span class="nds-pagination__label">Next</span><svg class="nds-pagination__icon" aria-hidden="true" focusable="false"><use href="#nds-icon-arrow-right"></use></svg></a></li>
  </ul>
</nav>
<!-- @end -->

<!-- @example table -->
<nav class="nds-pagination nds-pagination--table nds-pagination--compact" aria-label="Pagination">
  <div class="nds-pagination__summary">
    <p class="nds-pagination__count" aria-live="polite">61–70 of 200</p>
    <div class="nds-pagination__rows">
      <label class="nds-pagination__rows-label" for="{{rowsId}}">Rows per page</label>
      <div class="nds-select nds-pagination__rows-select">
        <div class="nds-select__control-wrap">
          <select class="nds-select__control" id="{{rowsId}}" name="rows">
            <option value="10" selected>10</option>
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
          <span class="nds-select__icon" aria-hidden="true"><svg class="nds-select__icon-svg" focusable="false"><use href="#nds-icon-caret"></use></svg></span>
        </div>
      </div>
    </div>
  </div>
  <ul class="nds-pagination__list">
    <li class="nds-pagination__item"><a class="nds-pagination__link nds-pagination__link--prev" href="{{hrefPrefix}}6" rel="prev"><svg class="nds-pagination__icon" aria-hidden="true" focusable="false"><use href="#nds-icon-arrow-left"></use></svg><span class="nds-pagination__label">Previous</span></a></li>
    <li class="nds-pagination__item"><a class="nds-pagination__link" href="{{hrefPrefix}}1" aria-label="Page 1">1</a></li>
    <li class="nds-pagination__item nds-pagination__item--ellipsis" aria-hidden="true">…</li>
    <li class="nds-pagination__item nds-pagination__item--desktop"><a class="nds-pagination__link" href="{{hrefPrefix}}6" aria-label="Page 6">6</a></li>
    <li class="nds-pagination__item"><a class="nds-pagination__link" href="{{hrefPrefix}}7" aria-label="Page 7" aria-current="page">7</a></li>
    <li class="nds-pagination__item nds-pagination__item--desktop"><a class="nds-pagination__link" href="{{hrefPrefix}}8" aria-label="Page 8">8</a></li>
    <li class="nds-pagination__item nds-pagination__item--ellipsis" aria-hidden="true">…</li>
    <li class="nds-pagination__item"><a class="nds-pagination__link" href="{{hrefPrefix}}20" aria-label="Page 20">20</a></li>
    <li class="nds-pagination__item"><a class="nds-pagination__link nds-pagination__link--next" href="{{hrefPrefix}}8" rel="next"><span class="nds-pagination__label">Next</span><svg class="nds-pagination__icon" aria-hidden="true" focusable="false"><use href="#nds-icon-arrow-right"></use></svg></a></li>
  </ul>
</nav>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (Paste this markup after the list, left aligned with it)
```html
<nav class="nds-pagination" aria-label="Pagination">
  <ul class="nds-pagination__list">
    <li class="nds-pagination__item">
      <a class="nds-pagination__link nds-pagination__link--prev" href="?page=6" rel="prev">
        <svg class="nds-pagination__icon" aria-hidden="true" focusable="false">
          <use href="#nds-icon-arrow-left">
          </use>
        </svg>
        <span class="nds-pagination__label">
          Previous
        </span>
      </a>
    </li>
    <li class="nds-pagination__item">
      <a class="nds-pagination__link" href="?page=1" aria-label="Page 1">
        1
      </a>
    </li>
    <li class="nds-pagination__item nds-pagination__item--ellipsis" aria-hidden="true">
      …
    </li>
    <li class="nds-pagination__item nds-pagination__item--desktop">
      <a class="nds-pagination__link" href="?page=6" aria-label="Page 6">
        6
      </a>
    </li>
    <li class="nds-pagination__item">
      <a class="nds-pagination__link" href="?page=7" aria-label="Page 7" aria-current="page">
        7
      </a>
    </li>
    <li class="nds-pagination__item nds-pagination__item--desktop">
      <a class="nds-pagination__link" href="?page=8" aria-label="Page 8">
        8
      </a>
    </li>
    <li class="nds-pagination__item nds-pagination__item--ellipsis" aria-hidden="true">
      …
    </li>
    <li class="nds-pagination__item">
      <a class="nds-pagination__link" href="?page=20" aria-label="Page 20">
        20
      </a>
    </li>
    <li class="nds-pagination__item">
      <a class="nds-pagination__link nds-pagination__link--next" href="?page=8" rel="next">
        <span class="nds-pagination__label">
          Next
        </span>
        <svg class="nds-pagination__icon" aria-hidden="true" focusable="false">
          <use href="#nds-icon-arrow-right">
          </use>
        </svg>
      </a>
    </li>
  </ul>
</nav>
```
#### Platform: wordpress (Usage)
```html
<!-- wp:nds/pagination {} -->
<nav class="nds-pagination" aria-label="Pagination">
  <ul class="nds-pagination__list">
    <li class="nds-pagination__item">
      <a class="nds-pagination__link nds-pagination__link--prev" href="?page=6" rel="prev">
        <svg class="nds-pagination__icon" aria-hidden="true" focusable="false">
          <use href="#nds-icon-arrow-left">
          </use>
        </svg>
        <span class="nds-pagination__label">
          Previous
        </span>
      </a>
    </li>
    <li class="nds-pagination__item">
      <a class="nds-pagination__link" href="?page=1" aria-label="Page 1">
        1
      </a>
    </li>
    <li class="nds-pagination__item nds-pagination__item--ellipsis" aria-hidden="true">
      …
    </li>
    <li class="nds-pagination__item nds-pagination__item--desktop">
      <a class="nds-pagination__link" href="?page=6" aria-label="Page 6">
        6
      </a>
    </li>
    <li class="nds-pagination__item">
      <a class="nds-pagination__link" href="?page=7" aria-label="Page 7" aria-current="page">
        7
      </a>
    </li>
    <li class="nds-pagination__item nds-pagination__item--desktop">
      <a class="nds-pagination__link" href="?page=8" aria-label="Page 8">
        8
      </a>
    </li>
    <li class="nds-pagination__item nds-pagination__item--ellipsis" aria-hidden="true">
      …
    </li>
    <li class="nds-pagination__item">
      <a class="nds-pagination__link" href="?page=20" aria-label="Page 20">
        20
      </a>
    </li>
    <li class="nds-pagination__item">
      <a class="nds-pagination__link nds-pagination__link--next" href="?page=8" rel="next">
        <span class="nds-pagination__label">
          Next
        </span>
        <svg class="nds-pagination__icon" aria-hidden="true" focusable="false">
          <use href="#nds-icon-arrow-right">
          </use>
        </svg>
      </a>
    </li>
  </ul>
</nav>
<!-- /wp:nds/pagination -->
```
#### Platform: react (Usage)
```jsx
import { Pagination } from "@nigerian-design-system/react";

<Pagination
  currentPage={7}
  totalPages={20}
  hrefTemplate="?page={n}"
/>
```
#### Platform: php (Usage)
```php
use NDS\Components\Pagination;

echo Pagination::render([
  'currentPage' => 7,
  'totalPages' => 20,
  'hrefTemplate' => '?page={n}',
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

@mixin visually-hidden {
  position: absolute;
  width: var(--nds-border-width-thin);
  height: var(--nds-border-width-thin);
  margin: calc(-1 * var(--nds-border-width-thin));
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

@mixin compact-view {
  .nds-pagination__item--desktop {
    display: none;
  }

  .nds-pagination__item--mobile {
    display: inline-flex;
  }

  &:not(.nds-pagination--prev-next) .nds-pagination__label {
    @include visually-hidden;
  }
}

.nds-pagination {
  font-family: inherit;

  &__list {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--nds-spacing-050);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__item {
    display: inline-flex;
    align-items: center;
    margin: 0;
  }

  &__item--ellipsis {
    justify-content: center;
    min-height: var(--nds-spacing-500);
    padding-inline: var(--nds-spacing-050);
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
  }

  &__item--status {
    padding-inline: var(--nds-spacing-100);
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  &__link {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--nds-spacing-100);
    box-sizing: border-box;
    min-width: calc(var(--nds-spacing-500) + var(--nds-spacing-050));
    min-height: calc(var(--nds-spacing-500) + var(--nds-spacing-050));
    padding-inline: var(--nds-spacing-150);
    border-radius: var(--nds-radius-050);
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
    text-decoration: none;
    text-decoration-thickness: var(--nds-border-width-thin);
    text-underline-offset: var(--nds-spacing-050);
    transition: background-color var(--nds-motion-duration-normal);

    &:hover {
      background-color: var(--nds-color-action-tertiary-hover);
      text-decoration: underline;
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      @include focus-ring;
    }

    &[aria-current='page'] {
      background-color: var(--nds-color-action-primary-subtle);
      color: var(--nds-color-brand-900);
      font-size: var(--nds-typography-body-medium-emphasized-size);
      font-weight: var(--nds-typography-body-medium-emphasized-weight);
      line-height: var(--nds-typography-body-medium-emphasized-line-height);
      letter-spacing: var(--nds-typography-body-medium-emphasized-letter-spacing);
    }

    @media (forced-colors: active) {
      &[aria-current='page'] {
        outline: var(--nds-border-width-thin) solid CanvasText;
      }
    }
  }

  &__icon {
    flex-shrink: 0;
    width: var(--nds-size-icon-md);
    height: var(--nds-size-icon-md);
    fill: currentColor;
  }

  &--table {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--nds-spacing-200) var(--nds-spacing-300);

    .nds-pagination__summary {
      flex-basis: 100%;
    }
  }

  &__summary {
    display: flex;
    flex: 1 1 auto;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--nds-spacing-100) var(--nds-spacing-300);
  }

  &__count {
    margin: 0;
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  &__rows {
    display: inline-flex;
    align-items: center;
    gap: var(--nds-spacing-100);
  }

  &__rows-label {
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
    white-space: nowrap;
  }

  &__rows-select {
    width: calc(11 * var(--nds-spacing-100));
  }

  // Small screens show the compact pager. Wider screens add the pages either side and the words.
  @include compact-view;

  @media (min-width: 48rem) {
    &:not(&--compact) {
      .nds-pagination__item--desktop {
        display: inline-flex;
      }

      .nds-pagination__item--mobile {
        display: none;
      }

      .nds-pagination__label {
        position: static;
        width: auto;
        height: auto;
        margin: 0;
        overflow: visible;
        clip: auto;
        white-space: normal;
      }
    }

    &__link {
      min-width: var(--nds-spacing-500);
      min-height: var(--nds-spacing-500);
    }

    &--table &__summary {
      flex-basis: auto;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .nds-pagination__link {
    transition: none;
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Pagination

# Pagination
 Lets people move through a long list that is split into pages, such as search results, news or publications.

 Added 11 Nov 2026 · New

#### Live example

 Pagination
Reset

-

---

## tabs

**Description:** Splits related content on one page into panels that people switch between, without leaving the page.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `tabs` | array | true |  |  | false | 2 to 5 tabs, in order, each with a label and content. Each panel starts with a heading that repeats its label. |
| `selected` | number | false | `0` |  | false | The open tab, from 0 to (tabs − 1). Defaults to 0, the first tab. |
| `label` | string | true |  |  | true | The aria-label for the tab list. Says what the tabs are about. |
| `activation` | enum | false | `"automatic"` | `automatic`, `manual` | false | automatic opens a tab as the arrow keys reach it; manual moves focus only, and Enter or Space opens it. Use manual if panels are slow to load. |

#### Canonical HTML Template (`tabs.html`)

```html
<!--
  NDS Tabs — canonical markup contract.
  Render the stacked example from the server: every panel shows in order under its own heading,
  with no hidden attributes. That is what people get without JavaScript and in print.
  The script (or a client-side library) then adds nds-tabs--enhanced, which shows the tab list,
  and puts the hidden attribute on every panel except the open one. The default and more
  examples are what the page looks like after that.
  The row is role="tablist" with an aria-label that says what the tabs are about. Each tab is
  <button type="button" role="tab" aria-selected aria-controls>. Only the open tab has
  tabindex="0"; the others have tabindex="-1" (roving tabindex). Left and Right move between
  tabs and wrap; Home and End go to the first and last. With automatic activation a tab opens as
  focus reaches it; with manual activation Enter or Space opens it.
  Each panel is role="tabpanel" with aria-labelledby and tabindex="0", and starts with a heading
  that repeats the tab label. Use the heading level that fits the page.
  More (optional): when the tabs do not fit, the ones that don't fit get the hidden attribute and
  are listed in the More menu. More sits after the tablist, not inside it: a <button
  aria-haspopup="true" aria-expanded aria-controls> and a role="menu" of role="menuitem" buttons.
  A tab chosen from the menu swaps into the last visible slot, next to More. More always says
  “More”. Hide the whole nds-tabs__more element when every tab fits. The caret comes from the
  icon sprite (#nds-icon-caret) and is decorative.
-->

<!-- @example default -->
<div class="nds-tabs nds-tabs--enhanced">
  <div class="nds-tabs__bar">
    <div class="nds-tabs__list" role="tablist" aria-label="{{label}}">
      <button type="button" class="nds-tabs__tab" role="tab" id="{{idPrefix}}-tab-1" aria-selected="true" aria-controls="{{idPrefix}}-panel-1" tabindex="0">Overview</button>
      <button type="button" class="nds-tabs__tab" role="tab" id="{{idPrefix}}-tab-2" aria-selected="false" aria-controls="{{idPrefix}}-panel-2" tabindex="-1">Who can apply</button>
      <button type="button" class="nds-tabs__tab" role="tab" id="{{idPrefix}}-tab-3" aria-selected="false" aria-controls="{{idPrefix}}-panel-3" tabindex="-1">What you need</button>
      <button type="button" class="nds-tabs__tab" role="tab" id="{{idPrefix}}-tab-4" aria-selected="false" aria-controls="{{idPrefix}}-panel-4" tabindex="-1">Fees</button>
    </div>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="{{idPrefix}}-panel-1" aria-labelledby="{{idPrefix}}-tab-1" tabindex="0">
    <h2 class="nds-tabs__heading">Overview</h2>
    <p>Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken.</p>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="{{idPrefix}}-panel-2" aria-labelledby="{{idPrefix}}-tab-2" tabindex="0" hidden>
    <h2 class="nds-tabs__heading">Who can apply</h2>
    <p>Any Nigerian citizen can apply. A parent or guardian applies for children under 18.</p>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="{{idPrefix}}-panel-3" aria-labelledby="{{idPrefix}}-tab-3" tabindex="0" hidden>
    <h2 class="nds-tabs__heading">What you need</h2>
    <p>Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing.</p>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="{{idPrefix}}-panel-4" aria-labelledby="{{idPrefix}}-tab-4" tabindex="0" hidden>
    <h2 class="nds-tabs__heading">Fees</h2>
    <p>The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment.</p>
  </div>
</div>
<!-- @end -->

<!-- @example more -->
<div class="nds-tabs nds-tabs--enhanced">
  <div class="nds-tabs__bar">
    <div class="nds-tabs__list" role="tablist" aria-label="{{label}}">
      <button type="button" class="nds-tabs__tab" role="tab" id="{{idPrefix}}-tab-1" aria-selected="true" aria-controls="{{idPrefix}}-panel-1" tabindex="0">Overview</button>
      <button type="button" class="nds-tabs__tab" role="tab" id="{{idPrefix}}-tab-2" aria-selected="false" aria-controls="{{idPrefix}}-panel-2" tabindex="-1">Who can apply</button>
      <button type="button" class="nds-tabs__tab" role="tab" id="{{idPrefix}}-tab-3" aria-selected="false" aria-controls="{{idPrefix}}-panel-3" tabindex="-1" hidden>What you need</button>
      <button type="button" class="nds-tabs__tab" role="tab" id="{{idPrefix}}-tab-4" aria-selected="false" aria-controls="{{idPrefix}}-panel-4" tabindex="-1" hidden>Fees</button>
    </div>
    <div class="nds-tabs__more">
      <button type="button" class="nds-tabs__more-button" id="{{idPrefix}}-more" aria-haspopup="true" aria-expanded="false" aria-controls="{{idPrefix}}-more-menu">More<svg class="nds-tabs__more-icon" aria-hidden="true" focusable="false"><use href="#nds-icon-caret"></use></svg></button>
      <ul class="nds-tabs__menu" id="{{idPrefix}}-more-menu" role="menu" aria-labelledby="{{idPrefix}}-more" hidden>
        <li class="nds-tabs__menu-entry" role="none"><button type="button" class="nds-tabs__menu-item" role="menuitem" tabindex="-1" aria-controls="{{idPrefix}}-panel-3">What you need</button></li>
        <li class="nds-tabs__menu-entry" role="none"><button type="button" class="nds-tabs__menu-item" role="menuitem" tabindex="-1" aria-controls="{{idPrefix}}-panel-4">Fees</button></li>
      </ul>
    </div>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="{{idPrefix}}-panel-1" aria-labelledby="{{idPrefix}}-tab-1" tabindex="0">
    <h2 class="nds-tabs__heading">Overview</h2>
    <p>Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken.</p>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="{{idPrefix}}-panel-2" aria-labelledby="{{idPrefix}}-tab-2" tabindex="0" hidden>
    <h2 class="nds-tabs__heading">Who can apply</h2>
    <p>Any Nigerian citizen can apply. A parent or guardian applies for children under 18.</p>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="{{idPrefix}}-panel-3" aria-labelledby="{{idPrefix}}-tab-3" tabindex="0" hidden>
    <h2 class="nds-tabs__heading">What you need</h2>
    <p>Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing.</p>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="{{idPrefix}}-panel-4" aria-labelledby="{{idPrefix}}-tab-4" tabindex="0" hidden>
    <h2 class="nds-tabs__heading">Fees</h2>
    <p>The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment.</p>
  </div>
</div>
<!-- @end -->

<!-- @example stacked -->
<div class="nds-tabs">
  <div class="nds-tabs__bar">
    <div class="nds-tabs__list" role="tablist" aria-label="{{label}}">
      <button type="button" class="nds-tabs__tab" role="tab" id="{{idPrefix}}-tab-1" aria-selected="true" aria-controls="{{idPrefix}}-panel-1" tabindex="0">Overview</button>
      <button type="button" class="nds-tabs__tab" role="tab" id="{{idPrefix}}-tab-2" aria-selected="false" aria-controls="{{idPrefix}}-panel-2" tabindex="-1">Who can apply</button>
      <button type="button" class="nds-tabs__tab" role="tab" id="{{idPrefix}}-tab-3" aria-selected="false" aria-controls="{{idPrefix}}-panel-3" tabindex="-1">What you need</button>
      <button type="button" class="nds-tabs__tab" role="tab" id="{{idPrefix}}-tab-4" aria-selected="false" aria-controls="{{idPrefix}}-panel-4" tabindex="-1">Fees</button>
    </div>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="{{idPrefix}}-panel-1" aria-labelledby="{{idPrefix}}-tab-1" tabindex="0">
    <h2 class="nds-tabs__heading">Overview</h2>
    <p>Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken.</p>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="{{idPrefix}}-panel-2" aria-labelledby="{{idPrefix}}-tab-2" tabindex="0">
    <h2 class="nds-tabs__heading">Who can apply</h2>
    <p>Any Nigerian citizen can apply. A parent or guardian applies for children under 18.</p>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="{{idPrefix}}-panel-3" aria-labelledby="{{idPrefix}}-tab-3" tabindex="0">
    <h2 class="nds-tabs__heading">What you need</h2>
    <p>Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing.</p>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="{{idPrefix}}-panel-4" aria-labelledby="{{idPrefix}}-tab-4" tabindex="0">
    <h2 class="nds-tabs__heading">Fees</h2>
    <p>The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment.</p>
  </div>
</div>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (The page after your script runs. Render it without nds-tabs--enhanced and without hidden, and every panel shows in order)
```html
<div class="nds-tabs nds-tabs--enhanced">
  <div class="nds-tabs__bar">
    <div class="nds-tabs__list" role="tablist" aria-label="Passport application">
      <button type="button" class="nds-tabs__tab" role="tab" id="tabs-tab-1" aria-selected="true" aria-controls="tabs-panel-1" tabindex="0">
        Overview
      </button>
      <button type="button" class="nds-tabs__tab" role="tab" id="tabs-tab-2" aria-selected="false" aria-controls="tabs-panel-2" tabindex="-1">
        Who can apply
      </button>
      <button type="button" class="nds-tabs__tab" role="tab" id="tabs-tab-3" aria-selected="false" aria-controls="tabs-panel-3" tabindex="-1">
        What you need
      </button>
      <button type="button" class="nds-tabs__tab" role="tab" id="tabs-tab-4" aria-selected="false" aria-controls="tabs-panel-4" tabindex="-1">
        Fees
      </button>
    </div>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="tabs-panel-1" aria-labelledby="tabs-tab-1" tabindex="0">
    <h2 class="nds-tabs__heading">
      Overview
    </h2>
    <p>
      Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken.
    </p>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="tabs-panel-2" aria-labelledby="tabs-tab-2" tabindex="0" hidden>
    <h2 class="nds-tabs__heading">
      Who can apply
    </h2>
    <p>
      Any Nigerian citizen can apply. A parent or guardian applies for children under 18.
    </p>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="tabs-panel-3" aria-labelledby="tabs-tab-3" tabindex="0" hidden>
    <h2 class="nds-tabs__heading">
      What you need
    </h2>
    <p>
      Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing.
    </p>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="tabs-panel-4" aria-labelledby="tabs-tab-4" tabindex="0" hidden>
    <h2 class="nds-tabs__heading">
      Fees
    </h2>
    <p>
      The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment.
    </p>
  </div>
</div>
```
#### Platform: wordpress (Usage)
```html
<!-- wp:nds/tabs {} -->
<div class="nds-tabs nds-tabs--enhanced">
  <div class="nds-tabs__bar">
    <div class="nds-tabs__list" role="tablist" aria-label="Passport application">
      <button type="button" class="nds-tabs__tab" role="tab" id="tabs-tab-1" aria-selected="true" aria-controls="tabs-panel-1" tabindex="0">
        Overview
      </button>
      <button type="button" class="nds-tabs__tab" role="tab" id="tabs-tab-2" aria-selected="false" aria-controls="tabs-panel-2" tabindex="-1">
        Who can apply
      </button>
      <button type="button" class="nds-tabs__tab" role="tab" id="tabs-tab-3" aria-selected="false" aria-controls="tabs-panel-3" tabindex="-1">
        What you need
      </button>
      <button type="button" class="nds-tabs__tab" role="tab" id="tabs-tab-4" aria-selected="false" aria-controls="tabs-panel-4" tabindex="-1">
        Fees
      </button>
    </div>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="tabs-panel-1" aria-labelledby="tabs-tab-1" tabindex="0">
    <h2 class="nds-tabs__heading">
      Overview
    </h2>
    <p>
      Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken.
    </p>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="tabs-panel-2" aria-labelledby="tabs-tab-2" tabindex="0" hidden>
    <h2 class="nds-tabs__heading">
      Who can apply
    </h2>
    <p>
      Any Nigerian citizen can apply. A parent or guardian applies for children under 18.
    </p>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="tabs-panel-3" aria-labelledby="tabs-tab-3" tabindex="0" hidden>
    <h2 class="nds-tabs__heading">
      What you need
    </h2>
    <p>
      Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing.
    </p>
  </div>
  <div class="nds-tabs__panel" role="tabpanel" id="tabs-panel-4" aria-labelledby="tabs-tab-4" tabindex="0" hidden>
    <h2 class="nds-tabs__heading">
      Fees
    </h2>
    <p>
      The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment.
    </p>
  </div>
</div>
<!-- /wp:nds/tabs -->
```
#### Platform: react (Usage)
```jsx
import { Tabs } from "@nigerian-design-system/react";

<Tabs
  label="Passport application"
  tabs={[
    { label: "Overview", content: <p>Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken.</p> },
    { label: "Who can apply", content: <p>Any Nigerian citizen can apply. A parent or guardian applies for children under 18.</p> },
    { label: "What you need", content: <p>Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing.</p> },
    { label: "Fees", content: <p>The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment.</p> },
  ]}
/>
```
#### Platform: php (Usage)
```php
use NDS\Components\Tabs;

echo Tabs::render([
  'label' => 'Passport application',
  'tabs' => [
    ['label' => 'Overview', 'content' => '<p>Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken.</p>'],
    ['label' => 'Who can apply', 'content' => '<p>Any Nigerian citizen can apply. A parent or guardian applies for children under 18.</p>'],
    ['label' => 'What you need', 'content' => '<p>Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing.</p>'],
    ['label' => 'Fees', 'content' => '<p>The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment.</p>'],
  ],
]);
```

```scss
@mixin inset-focus-ring {
  outline: var(--nds-border-width-thick) solid transparent;
  box-shadow:
    inset 0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
    inset 0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
      var(--nds-color-border-focus);
}

@mixin stacked-panels {
  .nds-tabs__bar {
    display: none;
  }

  .nds-tabs__panel[hidden] {
    display: block;
  }

  .nds-tabs__bar + .nds-tabs__panel {
    padding-block-start: 0;
  }
}

.nds-tabs {
  font-family: inherit;

  &__bar {
    position: relative;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    border-block-end: var(--nds-border-width-thin) solid var(--nds-color-border-divider);
  }

  &__list {
    display: flex;
    flex-wrap: nowrap;
    align-items: flex-start;
    min-width: 0;
  }

  &__tab {
    position: relative;
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    box-sizing: border-box;
    margin: 0;
    padding: var(--nds-spacing-150) var(--nds-spacing-200)
      calc(var(--nds-spacing-150) + var(--nds-spacing-050));
    border: 0;
    border-radius: var(--nds-radius-050) var(--nds-radius-050) 0 0;
    background: transparent;
    color: var(--nds-color-text-secondary);
    font-family: inherit;
    font-size: var(--nds-typography-label-medium-size);
    font-weight: var(--nds-typography-label-medium-weight);
    line-height: var(--nds-typography-label-medium-line-height);
    letter-spacing: var(--nds-typography-label-medium-letter-spacing);
    white-space: nowrap;
    cursor: pointer;
    transition: background-color var(--nds-motion-duration-normal);

    // The bar, not the colour, shows which tab is open.
    &::after {
      content: '';
      position: absolute;
      inset-inline: 0;
      inset-block-end: 0;
      height: var(--nds-spacing-050);
      background-color: transparent;
    }

    &:hover {
      background-color: var(--nds-color-action-tertiary-hover);
    }

    &:focus-visible {
      z-index: 1;
    }

    &[aria-selected='true'] {
      color: var(--nds-color-text-primary);

      &::after {
        background-color: var(--nds-color-action-primary-default);
      }
    }

    &[hidden] {
      display: none;
    }

    @media (forced-colors: active) {
      &[aria-selected='true']::after {
        background-color: CanvasText;
      }
    }
  }

  &__more {
    position: relative;
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: var(--nds-spacing-050);
    min-height: calc(var(--nds-spacing-500) + var(--nds-spacing-050));

    // Short divider between the visible tabs and More.
    &::before {
      content: '';
      width: var(--nds-border-width-thin);
      height: var(--nds-spacing-300);
      background-color: var(--nds-color-border-default);
    }

    &[hidden] {
      display: none;
    }
  }

  &__more-button {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    gap: var(--nds-spacing-075);
    margin: 0;
    padding: var(--nds-spacing-050) var(--nds-spacing-100);
    border: 0;
    border-radius: var(--nds-radius-050);
    background: transparent;
    color: var(--nds-color-text-primary);
    font-family: inherit;
    font-size: var(--nds-typography-label-medium-size);
    font-weight: var(--nds-typography-label-medium-weight);
    line-height: var(--nds-typography-label-medium-line-height);
    letter-spacing: var(--nds-typography-label-medium-letter-spacing);
    white-space: nowrap;
    cursor: pointer;

    &:hover,
    &[aria-expanded='true'] {
      background-color: var(--nds-color-surface-container);
    }
  }

  &__more-icon {
    flex-shrink: 0;
    width: var(--nds-size-icon-sm);
    height: var(--nds-size-icon-sm);
    fill: currentColor;
    transition: transform var(--nds-motion-duration-normal);
  }

  &__more-button[aria-expanded='true'] &__more-icon {
    transform: rotate(180deg);
  }

  &__menu {
    position: absolute;
    z-index: 2;
    inset-block-start: calc(100% + var(--nds-spacing-050));
    inset-inline-end: 0;
    box-sizing: border-box;
    min-width: calc(20 * var(--nds-spacing-100));
    margin: 0;
    padding: var(--nds-spacing-050) 0;
    border: var(--nds-border-width-thin) solid var(--nds-color-border-default);
    border-radius: var(--nds-radius-100);
    background-color: var(--nds-color-surface-canvas);
    box-shadow: 0 var(--nds-spacing-050) var(--nds-spacing-200) 0 var(--nds-color-border-subtle);
    list-style: none;

    &[hidden] {
      display: none;
    }
  }

  &__menu-entry {
    margin: 0;
  }

  &__menu-item {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    width: 100%;
    min-height: var(--nds-spacing-500);
    margin: 0;
    padding: 0 var(--nds-spacing-150);
    border: 0;
    border-radius: 0;
    background: transparent;
    color: var(--nds-color-text-primary);
    font-family: inherit;
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
    text-align: start;
    white-space: nowrap;
    cursor: pointer;

    &:hover {
      background-color: var(--nds-color-surface-muted);
    }

    &:focus-visible {
      @include inset-focus-ring;
    }
  }

  &__panel {
    padding-block-start: var(--nds-spacing-400);
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);

    > * {
      margin-block: 0;
    }

    > * + * {
      margin-block-start: var(--nds-spacing-200);
    }

    &[hidden] {
      display: none;
    }
  }

  &__heading {
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-title-large-size);
    font-weight: var(--nds-typography-title-large-weight);
    line-height: var(--nds-typography-title-large-line-height);
    letter-spacing: var(--nds-typography-title-large-letter-spacing);
  }

  // Without the script, every panel shows in order under its own heading.
  &:not(&--enhanced) {
    @include stacked-panels;
  }
}

@media print {
  .nds-tabs {
    @include stacked-panels;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nds-tabs__tab,
  .nds-tabs__more-icon {
    transition: none;
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Tabs

# Tabs
 Splits related content on one page into panels that people switch between, without leaving the page.

 Added 11 Nov 2026 · New

#### Live example

 Tabs
Reset

 Overview
 Who can apply
 What you need
 Fees

#### Overview

 Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken.

#### Who can apply

 Any Nigerian citizen can apply. A parent or guardian applies for children under 18.

#### What you need

 Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing.

#### Fees

 The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment.

 Controls
Reset

 | Property | Control | What it does |
| Device | Desktop Select an option Desktop Mobile | Mobile shows the tabs that fit, then More, which opens a menu of the rest. |
| Tabs | Overview · Who can apply · What you need · Fees Select an option Overview · Who can apply Overview · Who can apply · What you need Overview · Who can apply · What you need · Fees Overview · Who can apply · What you need · Fees · How to apply | 2 to 5 short labels, in order. |
| Selected tab | Overview Select an option Overview Who can apply What you need Fees How to apply | Exactly one is selected. The first is selected when the page loads. |

 \n \n \n \n Overview\n \n \n Who can apply\n \n \n What you need\n \n \n Fees\n \n
\n
\n \n
#### \n Overview\n
\n \n Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken.\n

\n
\n \n
#### \n Who can apply\n
\n \n Any Nigerian citizen can apply. A parent or guardian applies for children under 18.\n

\n
\n \n
#### \n What you need\n
\n \n Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing.\n

\n
\n \n
#### \n Fees\n
\n \n The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment.\n

\n
\n
","lang":"html"}]},{"id":"wordpress","hint":"Usage","steps":[{"code":" \n \n \n \n \n Overview\n \n \n Who can apply\n \n \n What you need\n \n \n Fees\n \n
\n
\n \n
#### \n Overview\n
\n \n Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken.\n

\n
\n \n
#### \n Who can apply\n
\n \n Any Nigerian citizen can apply. A parent or guardian applies for children under 18.\n

\n
\n \n
#### \n What you need\n
\n \n Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing.\n

\n
\n \n
#### \n Fees\n
\n \n The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment.\n

\n
\n
\n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { Tabs } from \"@nigerian-design-system/react\";\n\n Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken.

 },\n { label: \"Who can apply\", content: Any Nigerian citizen can apply. A parent or guardian applies for children under 18.

 },\n { label: \"What you need\", content: Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing.

 },\n { label: \"Fees\", content: The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment.

 },\n ]}\n/>","lang":"jsx"}]},{"id":"php","hint":"Usage","steps":[{"code":"use NDS\\Components\\Tabs;\n\necho Tabs::render([\n 'label' => 'Passport application',\n 'tabs' => [\n ['label' => 'Overview', 'content' => ' Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken.

'],\n ['label' => 'Who can apply', 'content' => ' Any Nigerian citizen can apply. A parent or guardian applies for children under 18.

'],\n ['label' => 'What you need', 'content' => ' Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing.

'],\n ['label' => 'Fees', 'content' => ' The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment.

'],\n ],\n]);","lang":"php"}]}]"> Tabs

 Copy HTML

 The page after your script runs. Render it without nds-tabs--enhanced and without hidden, and every panel shows in order

 ` Overview Who can apply What you need Fees Overview Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken. Who can apply Any Nigerian citizen can apply. A parent or guardian applies for children under 18. What you need Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing. Fees The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment. `

 Usage

 ` Overview Who can apply What you need Fees Overview Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken. Who can apply Any Nigerian citizen can apply. A parent or guardian applies for children under 18. What you need Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing. Fees The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment. `

 Usage

 `import { Tabs } from "@nigerian-design-system/react" ; Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken. } , { label: "Who can apply", content: Any Nigerian citizen can apply. A parent or guardian applies for children under 18. } , { label: "What you need", content: Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing. } , { label: "Fees", content: The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment. } , ]} />`

 Usage

 `use NDS\Components\Tabs; echo Tabs::render([ 'label' => 'Passport application' , 'tabs' => [ [ 'label' => 'Overview' , 'content' => ' Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken. ' ], [ 'label' => 'Who can apply' , 'content' => ' Any Nigerian citizen can apply. A parent or guardian applies for children under 18. ' ], [ 'label' => 'What you need' , 'content' => ' Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing. ' ], [ 'label' => 'Fees' , 'content' => ' The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment. ' ], ], ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Use tabs to split related content on one page into a few panels. People switch panels without leaving the page, and most only need one of them.

#### Use tabs for

- Content in 2 to 5 clear, separate parts
- Parts people don’t need to compare side by side
- Parts with short, obvious labels
#### Don’t use tabs for

- Content people need to read in order (use headings)
- Steps in a process, or a form split across tabs
- Page navigation (tabs never change the URL)

#### Examples
 Two versions. Without JavaScript, and in print, every panel shows in order under its own heading.

 Overview
 Who can apply
 What you need
 Fees

#### Overview

 Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken.

#### Who can apply

 Any Nigerian citizen can apply. A parent or guardian applies for children under 18.

#### What you need

 Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing.

#### Fees

 The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment.

#### Desktop
 A tab list over one panel. Up to 5 tabs, left aligned, never wrapping.

 Overview
 Who can apply
 What you need
 Fees

 More

- What you need

- Fees

#### Overview

 Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken.

#### Who can apply

 Any Nigerian citizen can apply. A parent or guardian applies for children under 18.

#### What you need

 Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing.

#### Fees

 The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment.

#### Mobile
 The tabs that fit, then More. More opens a menu of the rest; a tab chosen there swaps into the slot next to More.

#### Specifications
 The properties of tabs. The same in HTML and React.

 Tabs properties | Property | Type | Possible values | Description |
| tabs | array | label + content | Required. 2 to 5 tabs, in order. Each panel starts with a heading that repeats its label. |
| selected | number | 0 – (tabs − 1) | Optional. Defaults to 0, the first tab. |
| label | string | text | Required. The aria-label for the tab list. Says what the tabs are about. |
| activation | string | "automatic" "manual" | Optional. Use "manual" if panels are slow to load: arrows move focus, Enter opens. Defaults to "automatic". |

In code, the row is `role="tablist"` with an aria-label. Each tab is ` `; only the
 selected tab has `tabindex="0"`. Each panel is `role="tabpanel" aria-labelledby tabindex="0"`, and hidden panels
 use the `hidden` attribute. Without JavaScript every panel shows in order under its
 heading. On small screens, More is a separate ` ` after the tablist, not a
 tab.

#### Tokens
 Tabs tokens and contrast | Part | Token | Contrast on the page |
| Unselected tab | Label/medium · text/secondary | 6.6:1 |
| Selected tab | Label/medium · text/primary · 4px action/primary/default bar (spacing/050) | 17.6:1 · bar 5.8:1 |
| Divider line | border/divider at border/width/thin | Decorative |
| Hover | action/tertiary/hover tint · radius/050 top corners | — |
| Tab size | spacing/200 × spacing/150 padding, at least 48px tall | — |
| Panel | spacing/400 below the list and between stacked sections | — |
| Focus | Input Keyboard Focus effect | — |

#### Use cases

#### Do

 Overview
 Who can apply
 What you need
 Fees

 More

- What you need

- Fees

#### Overview

 Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken.

#### Who can apply

 Any Nigerian citizen can apply. A parent or guardian applies for children under 18.

#### What you need

 Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing.

#### Fees

 The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment.

 On small screens, show the tabs that fit and put the rest behind More. Start every panel with a heading that matches its tab.

#### Don’t

 Overview
 Who can apply
 What you need
 Fees
 How to apply
 Contact us

#### Overview

 Use this service to apply for a new Nigerian passport or renew one that has expired. It takes about 20 minutes, and you will need to book an appointment to have your photo and fingerprints taken.

#### Who can apply

 Any Nigerian citizen can apply. A parent or guardian applies for children under 18.

#### What you need

 Your National Identification Number (NIN), a recent photo, and your old passport if you are renewing.

#### Fees

 The fee depends on the number of pages and how long the passport is valid. You pay online when you book your appointment.

#### How to apply

 Fill in the form online, pay the fee and book an appointment at a passport office near you.

#### Contact us

 Call or email the passport office if you have a question about your application.

 Don’t wrap tabs onto two lines, nest tabs, or use tabs to move between pages. If only one tab fits before More, use headings instead.

#### Layout
 Where tabs go and how they behave.

 Left aligned, on a divider line Up to 5 tabs. The row never wraps.
 Each tab at least 48px tall Label/medium, one or two words.
 Panel below the list spacing/400 below, starting with a heading that repeats the tab label.

 More on small screens The tabs that fit, then More at the right end, after a short divider.

 Without JavaScript or in print Every panel shows in order, under its own heading.

#### Copywriting
 How to write tab labels.

 One or two words “Fees”, “Who can apply”.
 Keep labels the same kind All nouns, or all questions, not a mix.
 Start each panel with a heading Using the same words as the tab.
 Name the tab list The aria-label says what the tabs are about.
 Icons beside, not instead Never an icon on its own.
 More always says “More” Even when a hidden tab is open.

#### Examples
 Tabs copywriting examples | Write | Don’t write | Why |
| Fees | Click here for fees | Short labels fit and scan. |
| Who can apply | Eligibility criteria and requirements | One or two words. |
| Overview · What you need · Fees | Overview · What do I need? · Costs | Keep labels the same kind. |
| Panel starts with “Fees” | Panel with no heading | Stacked panels still read in order. |
| More | Other tabs | Always the same word. |

#### Accessibility
 Tabs follow the WAI-ARIA tabs pattern: only the selected tab is in the tab order, and the arrow keys move between tabs.

 Keyboard interaction for tabs | Key | What it does |
| Tab | Moves to the selected tab, then on to its panel. It doesn’t visit the other tabs. |
| ← / → | Moves to the previous or next tab and opens its panel. Wraps from last to first. |
| Enter / Space | With manual activation, opens the focused tab. On More, opens the menu. |

-
 role="tablist", "tab" and "tabpanel", linked with aria-controls and aria-labelledby (WCAG 1.3.1, 4.1.2).
-
 Roving tabindex: only the selected tab can be focused, and arrows move between tabs (WCAG 2.1.1, 2.4.3).
-
 The selected tab has a 4px bar as well as darker text, not colour alone (WCAG 1.4.1).
-
 Without JavaScript and in print, every panel shows under its heading, so nothing is hidden (WCAG 1.3.2).
-
 Labels 6.6:1 and 17.6:1, bar 5.8:1. Tabs are at least 48px tall (WCAG 1.4.3, 1.4.11, 2.5.8).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WAI-ARIA Authoring Practices: Tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) w3.org
- [WCAG 2.2: Understanding 1.3.2 Meaningful sequence](https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html) w3.org
- [NDS Language switcher (More menu)](/components/language-switcher/) This site

---

## stepper

**Description:** Shows how many steps a task has, where someone is, and what is left.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `layout` | enum | true |  | `inline`, `stacked`, `vertical`, `compact` | false | How the steps are laid out. Use compact for progress on mobile. |
| `label` | string | true |  |  | false | Names the list for screen readers, like “Progress” or “How it works”. |
| `currentStep` | number | false |  |  | false | The step people are on. Earlier steps show as done. Leave empty for an explainer. |
| `steps` | array | true |  |  | false | Three to five steps. Each has a label and, for stacked and vertical, an optional description. |

#### Canonical HTML Template (`stepper.html`)

```html
<!--
  NDS Stepper — canonical markup contract.
  Ordered list; steps are not links. aria-current="step" on the current step in a flow.
  Done steps start with visually hidden "Completed:"; error steps with "There's a problem:".
-->

<!-- @example inline-progress -->
<ol class="nds-stepper nds-stepper--inline" aria-label="Progress">
  <li class="nds-stepper__step nds-stepper__step--complete">
    <span class="nds-sr-only">Completed: </span>
    <span class="nds-stepper__marker" aria-hidden="true"
      ><svg class="nds-stepper__icon" focusable="false"
        ><use href="#nds-icon-check"></use></svg
    ></span>
    <span class="nds-stepper__label">Check the name</span>
  </li>
  <li class="nds-stepper__step nds-stepper__step--current" aria-current="step">
    <span class="nds-stepper__marker" aria-hidden="true"
      ><span class="nds-stepper__number">2</span></span
    >
    <span class="nds-stepper__label">Fill in the form</span>
  </li>
  <li class="nds-stepper__step nds-stepper__step--upcoming">
    <span class="nds-stepper__marker" aria-hidden="true"
      ><span class="nds-stepper__number">3</span></span
    >
    <span class="nds-stepper__label">Pay the fee</span>
  </li>
  <li class="nds-stepper__step nds-stepper__step--upcoming">
    <span class="nds-stepper__marker" aria-hidden="true"
      ><span class="nds-stepper__number">4</span></span
    >
    <span class="nds-stepper__label">Get your certificate</span>
  </li>
</ol>
<!-- @end -->

<!-- @example inline-explainer -->
<ol class="nds-stepper nds-stepper--inline nds-stepper--explainer" aria-label="How it works">
  <li class="nds-stepper__step nds-stepper__step--static">
    <span class="nds-stepper__marker" aria-hidden="true"
      ><span class="nds-stepper__number">1</span></span
    >
    <span class="nds-stepper__label">Check the name</span>
  </li>
  <li class="nds-stepper__step nds-stepper__step--static">
    <span class="nds-stepper__marker" aria-hidden="true"
      ><span class="nds-stepper__number">2</span></span
    >
    <span class="nds-stepper__label">Fill in the form</span>
  </li>
  <li class="nds-stepper__step nds-stepper__step--static">
    <span class="nds-stepper__marker" aria-hidden="true"
      ><span class="nds-stepper__number">3</span></span
    >
    <span class="nds-stepper__label">Pay the fee</span>
  </li>
</ol>
<!-- @end -->

<!-- @example stacked-explainer -->
<ol class="nds-stepper nds-stepper--stacked nds-stepper--explainer" aria-label="How it works">
  <li class="nds-stepper__step nds-stepper__step--static">
    <div class="nds-stepper__marker-row">
      <span class="nds-stepper__marker" aria-hidden="true"
        ><span class="nds-stepper__number">1</span></span
      >
      <span class="nds-stepper__connector" aria-hidden="true"></span>
    </div>
    <span class="nds-stepper__text">
      <span class="nds-stepper__label">Check the name</span>
      <span class="nds-stepper__description"
        >Search the register to see if the name is free.</span
      >
    </span>
  </li>
  <li class="nds-stepper__step nds-stepper__step--static">
    <div class="nds-stepper__marker-row">
      <span class="nds-stepper__marker" aria-hidden="true"
        ><span class="nds-stepper__number">2</span></span
      >
      <span class="nds-stepper__connector" aria-hidden="true"></span>
    </div>
    <span class="nds-stepper__text">
      <span class="nds-stepper__label">Fill in the form</span>
      <span class="nds-stepper__description">Add owners, directors and your address.</span>
    </span>
  </li>
  <li class="nds-stepper__step nds-stepper__step--static">
    <div class="nds-stepper__marker-row">
      <span class="nds-stepper__marker" aria-hidden="true"
        ><span class="nds-stepper__number">3</span></span
      >
      <span class="nds-stepper__connector" aria-hidden="true"></span>
    </div>
    <span class="nds-stepper__text">
      <span class="nds-stepper__label">Pay the fee</span>
      <span class="nds-stepper__description">Pay online with a card or bank transfer.</span>
    </span>
  </li>
  <li class="nds-stepper__step nds-stepper__step--static">
    <div class="nds-stepper__marker-row">
      <span class="nds-stepper__marker" aria-hidden="true"
        ><span class="nds-stepper__number">4</span></span
      >
    </div>
    <span class="nds-stepper__text">
      <span class="nds-stepper__label">Get your certificate</span>
      <span class="nds-stepper__description">Download it as soon as it’s approved.</span>
    </span>
  </li>
</ol>
<!-- @end -->

<!-- @example vertical-progress -->
<ol class="nds-stepper nds-stepper--vertical" aria-label="Progress">
  <li class="nds-stepper__step nds-stepper__step--complete">
    <span class="nds-sr-only">Completed: </span>
    <div class="nds-stepper__marker-column">
      <span class="nds-stepper__marker" aria-hidden="true"
        ><svg class="nds-stepper__icon" focusable="false"
          ><use href="#nds-icon-check"></use></svg
      ></span>
      <span class="nds-stepper__connector" aria-hidden="true"></span>
    </div>
    <span class="nds-stepper__text">
      <span class="nds-stepper__label">Check the name</span>
      <span class="nds-stepper__description"
        >Search the register to see if the name is free.</span
      >
    </span>
  </li>
  <li class="nds-stepper__step nds-stepper__step--current" aria-current="step">
    <div class="nds-stepper__marker-column">
      <span class="nds-stepper__marker" aria-hidden="true"
        ><span class="nds-stepper__number">2</span></span
      >
      <span class="nds-stepper__connector" aria-hidden="true"></span>
    </div>
    <span class="nds-stepper__text">
      <span class="nds-stepper__label">Fill in the form</span>
      <span class="nds-stepper__description">Add owners, directors and your address.</span>
    </span>
  </li>
  <li class="nds-stepper__step nds-stepper__step--upcoming">
    <div class="nds-stepper__marker-column">
      <span class="nds-stepper__marker" aria-hidden="true"
        ><span class="nds-stepper__number">3</span></span
      >
      <span class="nds-stepper__connector" aria-hidden="true"></span>
    </div>
    <span class="nds-stepper__text">
      <span class="nds-stepper__label">Pay the fee</span>
      <span class="nds-stepper__description">Pay online with a card or bank transfer.</span>
    </span>
  </li>
  <li class="nds-stepper__step nds-stepper__step--upcoming">
    <div class="nds-stepper__marker-column">
      <span class="nds-stepper__marker" aria-hidden="true"
        ><span class="nds-stepper__number">4</span></span
      >
    </div>
    <span class="nds-stepper__text">
      <span class="nds-stepper__label">Get your certificate</span>
      <span class="nds-stepper__description">Download it as soon as it’s approved.</span>
    </span>
  </li>
</ol>
<!-- @end -->

<!-- @example vertical-explainer -->
<ol class="nds-stepper nds-stepper--vertical nds-stepper--explainer" aria-label="How it works">
  <li class="nds-stepper__step nds-stepper__step--static">
    <div class="nds-stepper__marker-column">
      <span class="nds-stepper__marker" aria-hidden="true"
        ><span class="nds-stepper__number">1</span></span
      >
      <span class="nds-stepper__connector" aria-hidden="true"></span>
    </div>
    <span class="nds-stepper__text">
      <span class="nds-stepper__label">Check the name</span>
      <span class="nds-stepper__description"
        >Search the register to see if the name is free.</span
      >
    </span>
  </li>
  <li class="nds-stepper__step nds-stepper__step--static">
    <div class="nds-stepper__marker-column">
      <span class="nds-stepper__marker" aria-hidden="true"
        ><span class="nds-stepper__number">2</span></span
      >
      <span class="nds-stepper__connector" aria-hidden="true"></span>
    </div>
    <span class="nds-stepper__text">
      <span class="nds-stepper__label">Fill in the form</span>
      <span class="nds-stepper__description">Add owners, directors and your address.</span>
    </span>
  </li>
  <li class="nds-stepper__step nds-stepper__step--static">
    <div class="nds-stepper__marker-column">
      <span class="nds-stepper__marker" aria-hidden="true"
        ><span class="nds-stepper__number">3</span></span
      >
    </div>
    <span class="nds-stepper__text">
      <span class="nds-stepper__label">Pay the fee</span>
      <span class="nds-stepper__description">Pay online with a card or bank transfer.</span>
    </span>
  </li>
</ol>
<!-- @end -->

<!-- @example compact -->
<div
  class="nds-stepper nds-stepper--compact"
  aria-label="Progress"
  style="--nds-stepper-progress: 0.5"
>
  <p class="nds-stepper__status">Step 2 of 4</p>
  <p class="nds-stepper__label">Fill in the form</p>
  <div class="nds-stepper__progress" aria-hidden="true">
    <div class="nds-stepper__progress-fill"></div>
  </div>
</div>
<!-- @end -->

<!-- @example inline-error -->
<ol class="nds-stepper nds-stepper--inline" aria-label="Progress">
  <li class="nds-stepper__step nds-stepper__step--complete">
    <span class="nds-sr-only">Completed: </span>
    <span class="nds-stepper__marker" aria-hidden="true"
      ><svg class="nds-stepper__icon" focusable="false"
        ><use href="#nds-icon-check"></use></svg
    ></span>
    <span class="nds-stepper__label">Verify key</span>
  </li>
  <li class="nds-stepper__step nds-stepper__step--error" aria-current="step">
    <span class="nds-sr-only">There’s a problem: </span>
    <span class="nds-stepper__marker" aria-hidden="true"
      ><svg class="nds-stepper__icon" focusable="false"
        ><use href="#nds-icon-error"></use></svg
    ></span>
    <span class="nds-stepper__label">Your organisation</span>
  </li>
  <li class="nds-stepper__step nds-stepper__step--upcoming">
    <span class="nds-stepper__marker" aria-hidden="true"
      ><span class="nds-stepper__number">3</span></span
    >
    <span class="nds-stepper__label">Finish</span>
  </li>
</ol>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (HTML)
```html
<ol class="nds-stepper nds-stepper--inline" aria-label="Progress">
  <li class="nds-stepper__step nds-stepper__step--complete">
    <span class="nds-sr-only">
      Completed:
    </span>
    <span class="nds-stepper__marker" aria-hidden="true">
      <svg class="nds-stepper__icon" focusable="false">
        <use href="#nds-icon-check">
        </use>
      </svg>
    </span>
    <span class="nds-stepper__label">
      Check the name
    </span>
  </li>
  <li class="nds-stepper__step nds-stepper__step--current" aria-current="step">
    <span class="nds-stepper__marker" aria-hidden="true">
      <span class="nds-stepper__number">
        2
      </span>
    </span>
    <span class="nds-stepper__label">
      Fill in the form
    </span>
  </li>
  <li class="nds-stepper__step nds-stepper__step--upcoming">
    <span class="nds-stepper__marker" aria-hidden="true">
      <span class="nds-stepper__number">
        3
      </span>
    </span>
    <span class="nds-stepper__label">
      Pay the fee
    </span>
  </li>
  <li class="nds-stepper__step nds-stepper__step--upcoming">
    <span class="nds-stepper__marker" aria-hidden="true">
      <span class="nds-stepper__number">
        4
      </span>
    </span>
    <span class="nds-stepper__label">
      Get your certificate
    </span>
  </li>
</ol>
```

```scss
.nds-stepper {
  --nds-stepper-marker-size: var(--nds-spacing-300);
  --nds-stepper-connector-size: var(--nds-border-width-thick);
  --nds-stepper-inline-gap: var(--nds-spacing-150);
  --nds-stepper-connector-length: var(--nds-spacing-600);
  --nds-stepper-marker-gap: var(--nds-spacing-200);
  --nds-stepper-text-gap: var(--nds-spacing-100);
  --nds-stepper-progress: 0;

  box-sizing: border-box;
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: inherit;
  color: var(--nds-color-text-primary);

  &__step {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    display: flex;
    align-items: center;
    min-width: 0;
    gap: var(--nds-stepper-marker-gap);
  }

  &__marker-row,
  &__marker-column {
    box-sizing: border-box;
    display: flex;
    flex-shrink: 0;
  }

  &__marker-row {
    align-self: stretch;
    align-items: center;
    gap: var(--nds-stepper-marker-gap);
    width: 100%;
  }

  &__marker-column {
    flex-direction: column;
    align-items: center;
    align-self: stretch;
    gap: var(--nds-spacing-050);
  }

  &__connector {
    box-sizing: border-box;
    flex: 1 1 0;
    background-color: var(--nds-color-border-default);
  }

  &__marker-row &__connector {
    height: var(--nds-stepper-connector-size);
    min-height: var(--nds-stepper-connector-size);
  }

  &__marker-column &__connector {
    width: var(--nds-stepper-connector-size);
    min-width: var(--nds-stepper-connector-size);
  }

  &__step--complete &__connector {
    background-color: var(--nds-color-action-primary-border);
  }

  &__marker {
    box-sizing: border-box;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--nds-stepper-marker-size);
    height: var(--nds-stepper-marker-size);
    border-radius: 50%;
    border: var(--nds-stepper-connector-size) solid transparent;
    background-color: var(--nds-color-surface-canvas);
  }

  &__number {
    font-size: var(--nds-typography-label-small-emphasized-size);
    font-weight: var(--nds-typography-label-small-emphasized-weight);
    line-height: var(--nds-typography-label-small-emphasized-line-height);
    letter-spacing: var(--nds-typography-label-small-emphasized-letter-spacing);
  }

  &__icon {
    width: var(--nds-typography-label-medium-size);
    height: var(--nds-typography-label-medium-size);
    fill: currentcolor;
  }

  &__label {
    font-size: var(--nds-typography-label-medium-size);
    font-weight: var(--nds-typography-label-medium-weight);
    line-height: var(--nds-typography-label-medium-line-height);
    letter-spacing: var(--nds-typography-label-medium-letter-spacing);
    color: var(--nds-color-text-secondary);
  }

  &__description {
    display: block;
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
    color: var(--nds-color-text-secondary);
  }

  &__text {
    display: flex;
    flex-direction: column;
    min-width: 0;
    gap: var(--nds-stepper-text-gap);
  }

  &__step--complete &__marker {
    border-color: transparent;
    background-color: var(--nds-color-action-primary-default);
    color: var(--nds-color-action-primary-text);
  }

  &__step--current &__marker {
    border-color: var(--nds-color-action-primary-border);
    background-color: var(--nds-color-surface-canvas);
    color: var(--nds-color-text-primary);
  }

  &__step--complete &__label {
    color: var(--nds-color-text-primary);
  }

  &__step--current &__label {
    font-weight: var(--nds-typography-label-medium-emphasized-weight);
    color: var(--nds-color-text-primary);
  }

  &__step--error &__label {
    font-weight: var(--nds-typography-label-medium-emphasized-weight);
    color: var(--nds-color-text-primary);
  }

  &__step--upcoming &__marker {
    border-color: var(--nds-color-border-strong);
    background-color: var(--nds-color-surface-canvas);
    color: var(--nds-color-text-secondary);
  }

  &__step--static &__marker {
    border-color: transparent;
    background-color: var(--nds-color-text-primary);
    color: var(--nds-color-text-white);
  }

  &__step--static &__label {
    color: var(--nds-color-text-primary);
  }

  &__step--error &__marker {
    border-color: transparent;
    background-color: transparent;
    color: var(--nds-color-status-error-surface);
  }

  &__step--error &__icon {
    width: var(--nds-stepper-marker-size);
    height: var(--nds-stepper-marker-size);
  }

  &--inline {
    display: inline-flex;
    flex-wrap: nowrap;
    align-items: center;
    justify-content: flex-start;
    gap: var(--nds-stepper-inline-gap);
    width: max-content;
    max-width: 100%;
  }

  &--inline &__step {
    flex: 0 0 auto;
    gap: var(--nds-spacing-100);
    min-width: 0;
  }

  &--inline &__step--upcoming &__label {
    color: var(--nds-color-text-secondary);
  }

  &--inline &__step:not(:last-child)::after {
    content: '';
    align-self: center;
    flex: 0 0 var(--nds-stepper-connector-length);
    width: var(--nds-stepper-connector-length);
    height: var(--nds-stepper-connector-size);
    background-color: var(--nds-color-border-default);
  }

  &--inline &__step--complete:not(:last-child)::after {
    background-color: var(--nds-color-action-primary-border);
  }

  &--inline &__step--error:not(:last-child)::after {
    background-color: var(--nds-color-border-default);
  }

  &--stacked,
  &--vertical {
    --nds-stepper-marker-size: var(--nds-spacing-400);
  }

  &--stacked &__number,
  &--vertical &__number {
    font-size: var(--nds-typography-label-medium-emphasized-size);
    font-weight: var(--nds-typography-label-medium-emphasized-weight);
    line-height: var(--nds-typography-label-medium-emphasized-line-height);
    letter-spacing: var(--nds-typography-label-medium-emphasized-letter-spacing);
  }

  &--stacked &__icon,
  &--vertical &__icon {
    width: var(--nds-typography-title-small-size);
    height: var(--nds-typography-title-small-size);
  }

  &--stacked &__label,
  &--vertical &__label {
    font-size: var(--nds-typography-title-small-size);
    font-weight: var(--nds-typography-title-small-weight);
    line-height: var(--nds-typography-title-small-line-height);
    letter-spacing: var(--nds-typography-title-small-letter-spacing);
    color: var(--nds-color-text-primary);
  }

  &--stacked {
    display: inline-flex;
    flex-wrap: nowrap;
    align-items: flex-start;
    justify-content: flex-start;
    width: 100%;
    max-width: 100%;
    gap: 0;
  }

  &--stacked &__step {
    flex: 1 1 0;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--nds-stepper-marker-gap);
    min-width: 0;
  }

  &--stacked &__text {
    align-self: stretch;
    padding-inline-end: var(--nds-spacing-300);
  }

  &--vertical {
    display: inline-flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    width: max-content;
    max-width: 100%;
    gap: 0;
  }

  &--vertical &__step {
    align-self: stretch;
    align-items: flex-start;
    gap: var(--nds-stepper-marker-gap);
  }

  &--vertical &__text {
    flex: 1 1 0;
    padding-block-start: var(--nds-spacing-050);
    padding-block-end: var(--nds-spacing-400);
    gap: var(--nds-spacing-100);
  }

  &--vertical &__step--upcoming &__label {
    color: var(--nds-color-text-secondary);
  }

  &--compact {
    display: inline-flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--nds-spacing-100);
    text-align: start;
    width: 100%;
    max-width: 21.4375rem;
  }

  &__status {
    margin: 0;
    align-self: stretch;
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-weight-regular);
    line-height: var(--nds-typography-body-small-line-height);
    color: var(--nds-color-text-secondary);
  }

  &--compact &__label {
    margin: 0;
    align-self: stretch;
    font-size: var(--nds-typography-title-small-size);
    font-weight: var(--nds-typography-title-small-weight);
    line-height: var(--nds-typography-title-small-line-height);
    color: var(--nds-color-text-primary);
  }

  &__progress {
    margin: 0;
    align-self: stretch;
    width: 100%;
    height: var(--nds-spacing-050);
    border-radius: var(--nds-radius-025);
    background-color: var(--nds-color-surface-muted);
    overflow: hidden;
  }

  &__progress-fill {
    margin: 0;
    height: 100%;
    width: calc(var(--nds-stepper-progress) * 100%);
    background-color: var(--nds-color-action-primary-default);
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Stepper

# Stepper
 Use a stepper when a task is split over several pages, so people can see how many steps there are
and how far they’ve got.

 Added 23 Nov 2026 · New

#### Live example

 Stepper
Reset

- Completed: Check the name

- 2 Fill in the form

- 3 Pay the fee

- 4 Get your certificate

 Controls
Reset

 | Property | Control | What it does |
| Layout | Inline Select an option Inline Stacked Vertical Compact | Inline, Stacked, Vertical or Compact. Use Compact for progress on mobile. |
| Steps | | Three to five steps in the flow. |
| Current step | 2 Select an option Explainer (no step) 1 2 3 4 5 | The step people are on. Leave empty for an explainer without progress states. |

 \n
- \n \n Completed:\n \n \n \n \n \n Check the name\n \n \n
- \n \n \n 2\n \n \n \n Fill in the form\n \n \n
- \n \n \n 3\n \n \n \n Pay the fee\n \n \n
- \n \n \n 4\n \n \n \n Get your certificate\n \n \n ","lang":"html"}]}]"> Stepper

 Copy HTML

 HTML

 ` Completed: Check the name 2 Fill in the form 3 Pay the fee 4 Get your certificate `

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Use a stepper when a task is split over several pages, so people can see how many steps there are and
how far they’ve got. Without a current step, it explains a short process as numbered steps.

#### Use a stepper for

- A task split over 3 to 5 pages, like setting up a site
- Showing where someone is, and what’s left
- A short “How it works” explainer
#### Don’t use a stepper for

- A one-page form (there are no steps to show)
- More than 5 steps (group them or split the task)
- Moving between unrelated pages (use tabs or links)

#### Variants
 Four layouts. Inline and Compact show progress; Stacked (explainers only) and Vertical add a
description to each step. Any step can show an error.

- Completed: Check the name

- 2 Fill in the form

- 3 Pay the fee

#### Inline · progress
 For a flow on desktop. Keep labels to 1–3 words.

- Completed: Verify key

- There’s a problem: Your organisation

- 3 Finish

#### Step with a problem
 Set the step’s State to Error when its page has an error, so people can see where the problem is.

- 1
 Check the name Search the register to see if the name is free.

- 2
 Fill in the form Add owners, directors and your address.

- 3
 Pay the fee Pay online with a card or bank transfer.

- 4
 Get your certificate Download it as soon as it’s approved.

#### Stacked · explainer
 For a “How it works” section on desktop: title and description under each number.

- Completed:
 Check the name Search the register to see if the name is free.

- 2
 Fill in the form Add owners, directors and your address.

- 3
 Pay the fee Pay online with a card or bank transfer.

- 4
 Get your certificate Download it as soon as it’s approved.

#### Vertical · progress
 Shows progress with a short description under each step.

- 1
 Check the name Search the register to see if the name is free.

- 2
 Fill in the form Add owners, directors and your address.

- 3
 Pay the fee Pay online with a card or bank transfer.

#### Vertical · explainer
 How to apply: no progress states, only numbered steps.

 Step 2 of 4

 Fill in the form

#### Compact
 Progress on mobile: “Step 2 of 4” with a bar.

#### Specifications
 The properties of the stepper. The same in HTML, WordPress and React.

 Stepper properties | Property | Type | Possible values | Description |
| layout | string | inline stacked vertical compact | How the steps are laid out. Use compact for progress on mobile. |
| steps | array | 3 to 5 items | Each step has a label and, for stacked and vertical, an optional description. |
| currentStep | number | 1–5, or empty | The step people are on. Earlier steps show as done. Leave empty for an explainer. |
| label | string | any text | Names the list for screen readers, like “Progress” or “How it works”. |

In code, the stepper is an ` `. In a flow, the current step has `aria-current="step"`, done steps start with hidden text “Completed:” and a step with an
 error starts with “There’s a problem:”. Steps are not links: people move with Continue and Back.

#### Tokens
 Stepper tokens and contrast | Part | Token | Contrast on the page |
| Done marker | action/primary/default fill · icon/Check in text/white | Meets 3:1 against the page |
| Current marker | action/primary/border, 2px (border/width/thick) · number in text/primary | Meets 3:1 against the page |
| Upcoming marker | border/strong, 2px · number and label in text/secondary | 6.6:1 |
| Labels | Label/medium (Inline), Label/medium-emphasized for the current step · Title/small (Stacked, Vertical) · Body/medium for descriptions | 17.6:1 |
| Connector | action/primary/border when done, border/default otherwise · 2px | Decorative |
| Spacing | 12px between inline steps · 16px from marker to text · 8px between title and description | — |

#### Use cases

#### Do
 Step 2 of 3

 Your organisation

 On small screens, use Compact: it says which step people are on and how far they’ve got in one line.

#### Don’t

- Completed: Verify key

- 2 Your organisation

- 3 Finish

 Don’t squeeze the Inline layout onto a small screen. Labels get cut off and the steps stop making sense.

#### Layout
 Where the stepper sits on a page.

 Above the page heading In a flow, put it under the header and above the H1 of every step.

 Same place on every step So people see it change as they move through the task.

 Compact on mobile Switch Inline to Compact below 768px. Stacked switches to Vertical.

 Explainers fill the content width Stacked columns share the width equally.

 No more than 5 steps Group related questions into one step, or split the task.

#### Copywriting
 How to write step labels and descriptions.

 Name the step, not the action “Your organisation”, not “Enter details”.

 Match the page heading The step label and the H1 of that page use the same words.

 1–3 words in Inline Longer labels belong in Stacked or Vertical.

 Sentence case “Choose a template”, not “Choose A Template”.

 Descriptions say what happens One sentence, in explainers only.

 Say where people are Compact reads “Step 2 of 4”.

#### Examples
 Stepper copywriting examples | Write | Don’t write | Why |
| Your organisation | Step 2 | Says what the step is. |
| Verify key | Enter Your License Key Here | Short, sentence case. |
| Check the name | Name availability verification | Plain words. |
| Step 2 of 4 | 2/4 | Easier to read and hear. |
| Get your certificate | Completion | Specific. |

#### Accessibility

People must know how many steps there are, which one they’re on and which are done, without relying
 on colour.

 Keyboard interaction for the stepper | Key | What it does |
| Tab | The stepper has no controls of its own. Tab moves on to the form on the page. |
| Shift + Tab | Moves back. |
| Enter or Space | Not used. People move between steps with the Continue and Back buttons. |

-
 The steps are an ordered list, so screen readers announce how many there are (WCAG 1.3.1).
-
 The current step has <code>aria-current="step"</code> (WCAG 4.1.2).
-
 Done steps say “Completed” in hidden text, not only with a check icon (WCAG 1.1.1, 1.4.1).
-
 The page title also names the step: “Your organisation – Step 2 of 3” (WCAG 2.4.2).
-
 Markers and connectors meet 3:1 against the page (WCAG 1.4.11).
-
 A step with an error says “There’s a problem” in hidden text, not only with the red icon (WCAG 1.4.1).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Info and Relationships, 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) w3.org
- [WCAG 2.2: Non-text Contrast, 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) w3.org
- [WCAG 2.2: Page Titled, 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html) w3.org

---

## language-switcher

**Description:** Lets people move to another language version of the site. The trigger shows the current language; the menu lists every locale the site offers.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `current` | string | true |  |  | false | BCP 47 language code for the page in view (for example en). The trigger shows its display name. |
| `languages` | array | true |  |  | false | Each entry has name, lang, and href. English first, then the rest in alphabetical order of their own names. |
| `navLabel` | string | false | `"Language"` |  | false | Accessible name on the nav landmark. |
| `menuHeader` | string | false |  |  | false | Optional visible header above the list. The menu has no header by default. |

#### Canonical HTML Template (`language-switcher.html`)

```html
<!--
  NDS Language switcher — canonical markup contract.
  Navigation landmark with a button trigger and a plain list of locale links (Form/Select menu styles).
  The button uses aria-expanded and aria-controls. Each link has lang and hreflang, and the current
  language has aria-current="true". The list is not a listbox: the options are links, so they carry
  no listbox or option roles. Close the menu on Escape (focus returns to the button), on Tab out,
  on a click outside, and after a language is picked.
  The menu has no header; menuHeaderHtml stays empty unless a site adds one.
  Globe and caret use the icon sprite (#nds-icon-globe, #nds-icon-caret, #nds-icon-check on chosen option).
-->

<!-- @example default -->
<nav class="{{rootClass}}{{sizeClass}}" aria-label="{{navLabel}}">
  <div class="nds-language-switcher__inner">
    <button
      type="button"
      class="nds-language-switcher__trigger"
      id="{{triggerId}}"
      aria-expanded="{{ariaExpanded}}"
      aria-controls="{{menuId}}"
      aria-label="{{triggerAccessibleName}}"
    >
      <span class="nds-language-switcher__icon" aria-hidden="true">
        <svg class="nds-language-switcher__icon-svg" focusable="false">
          <use href="#nds-icon-globe"></use>
        </svg>
      </span>
      <span class="nds-language-switcher__current">{{currentLabel}}</span>
      <span class="nds-language-switcher__caret" aria-hidden="true">
        <svg class="nds-language-switcher__caret-svg" focusable="false">
          <use href="#nds-icon-caret"></use>
        </svg>
      </span>
    </button>
    <div class="nds-select__menu nds-language-switcher__menu" id="{{menuId}}"{{menuHiddenAttr}}>
      {{menuHeaderHtml}}
      <ul class="nds-select__menu-list nds-language-switcher__list">
        {{languagesListHtml}}
      </ul>
    </div>
  </div>
</nav>
<!-- @end -->

<!-- @example open -->
<nav class="{{rootClass}}{{sizeClass}}" aria-label="{{navLabel}}">
  <div class="nds-language-switcher__inner">
    <button
      type="button"
      class="nds-language-switcher__trigger"
      id="{{triggerId}}"
      aria-expanded="{{ariaExpanded}}"
      aria-controls="{{menuId}}"
      aria-label="{{triggerAccessibleName}}"
    >
      <span class="nds-language-switcher__icon" aria-hidden="true">
        <svg class="nds-language-switcher__icon-svg" focusable="false">
          <use href="#nds-icon-globe"></use>
        </svg>
      </span>
      <span class="nds-language-switcher__current">{{currentLabel}}</span>
      <span class="nds-language-switcher__caret" aria-hidden="true">
        <svg class="nds-language-switcher__caret-svg" focusable="false">
          <use href="#nds-icon-caret"></use>
        </svg>
      </span>
    </button>
    <div class="nds-select__menu nds-language-switcher__menu" id="{{menuId}}"{{menuHiddenAttr}}>
      {{menuHeaderHtml}}
      <ul class="nds-select__menu-list nds-language-switcher__list">
        {{languagesListHtml}}
      </ul>
    </div>
  </div>
</nav>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (HTML)
```html
<nav class="nds-language-switcher nds-language-switcher--desktop" aria-label="Language">
  <div class="nds-language-switcher__inner">
    <button type="button" class="nds-language-switcher__trigger" id="language-switcher-trigger" aria-expanded="false" aria-controls="language-switcher-menu" aria-label="Language: English" >
      <span class="nds-language-switcher__icon" aria-hidden="true">
        <svg class="nds-language-switcher__icon-svg" focusable="false">
          <use href="#nds-icon-globe">
          </use>
        </svg>
      </span>
      <span class="nds-language-switcher__current">
        English
      </span>
      <span class="nds-language-switcher__caret" aria-hidden="true">
        <svg class="nds-language-switcher__caret-svg" focusable="false">
          <use href="#nds-icon-caret">
          </use>
        </svg>
      </span>
    </button>
    <div class="nds-select__menu nds-language-switcher__menu" id="language-switcher-menu" hidden>
      <ul class="nds-select__menu-list nds-language-switcher__list">
        <li class="nds-language-switcher__item">
          <a class="nds-select__menu-option nds-select__menu-option--chosen" href="/en/" lang="en" hreflang="en" aria-current="true">
            <span class="nds-select__menu-option-label">
              English
            </span>
            <svg class="nds-select__menu-option-check" aria-hidden="true" focusable="false">
              <use href="#nds-icon-check">
              </use>
            </svg>
          </a>
        </li>
        <li class="nds-language-switcher__item">
          <a class="nds-select__menu-option" href="/ha/" lang="ha" hreflang="ha">
            <span class="nds-select__menu-option-label">
              Hausa
            </span>
          </a>
        </li>
        <li class="nds-language-switcher__item">
          <a class="nds-select__menu-option" href="/ig/" lang="ig" hreflang="ig">
            <span class="nds-select__menu-option-label">
              Igbo
            </span>
          </a>
        </li>
        <li class="nds-language-switcher__item">
          <a class="nds-select__menu-option" href="/yo/" lang="yo" hreflang="yo">
            <span class="nds-select__menu-option-label">
              Yorùbá
            </span>
          </a>
        </li>
      </ul>
    </div>
  </div>
</nav>
```
#### Platform: react (Usage)
```jsx
import { LanguageSwitcher } from "@nigerian-design-system/react";

<LanguageSwitcher current="en" languages={languages} />
```
#### Platform: wordpress (Block)
```html
<!-- wp:nds/language-switcher {} -->
<nav class="nds-language-switcher nds-language-switcher--desktop" aria-label="Language">
  <div class="nds-language-switcher__inner">
    <button type="button" class="nds-language-switcher__trigger" id="language-switcher-trigger" aria-expanded="false" aria-controls="language-switcher-menu" aria-label="Language: English" >
      <span class="nds-language-switcher__icon" aria-hidden="true">
        <svg class="nds-language-switcher__icon-svg" focusable="false">
          <use href="#nds-icon-globe">
          </use>
        </svg>
      </span>
      <span class="nds-language-switcher__current">
        English
      </span>
      <span class="nds-language-switcher__caret" aria-hidden="true">
        <svg class="nds-language-switcher__caret-svg" focusable="false">
          <use href="#nds-icon-caret">
          </use>
        </svg>
      </span>
    </button>
    <div class="nds-select__menu nds-language-switcher__menu" id="language-switcher-menu" hidden>
      <ul class="nds-select__menu-list nds-language-switcher__list">
        <li class="nds-language-switcher__item">
          <a class="nds-select__menu-option nds-select__menu-option--chosen" href="/en/" lang="en" hreflang="en" aria-current="true">
            <span class="nds-select__menu-option-label">
              English
            </span>
            <svg class="nds-select__menu-option-check" aria-hidden="true" focusable="false">
              <use href="#nds-icon-check">
              </use>
            </svg>
          </a>
        </li>
        <li class="nds-language-switcher__item">
          <a class="nds-select__menu-option" href="/ha/" lang="ha" hreflang="ha">
            <span class="nds-select__menu-option-label">
              Hausa
            </span>
          </a>
        </li>
        <li class="nds-language-switcher__item">
          <a class="nds-select__menu-option" href="/ig/" lang="ig" hreflang="ig">
            <span class="nds-select__menu-option-label">
              Igbo
            </span>
          </a>
        </li>
        <li class="nds-language-switcher__item">
          <a class="nds-select__menu-option" href="/yo/" lang="yo" hreflang="yo">
            <span class="nds-select__menu-option-label">
              Yorùbá
            </span>
          </a>
        </li>
      </ul>
    </div>
  </div>
</nav>
<!-- /wp:nds/language-switcher -->
```

```scss
.nds-language-switcher {
  position: relative;
  display: inline-flex;
  font-family: inherit;

  &__inner {
    position: relative;
    display: inline-flex;
  }

  &__trigger {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--nds-spacing-075);
    min-height: calc(var(--nds-spacing-250) + var(--nds-spacing-100));
    margin: 0;
    padding: var(--nds-spacing-050) var(--nds-spacing-100);
    border: 0;
    border-radius: var(--nds-radius-050);
    background: transparent;
    color: var(--nds-color-text-primary);
    font-family: inherit;
    font-size: var(--nds-typography-label-medium-size);
    font-weight: var(--nds-typography-label-medium-weight);
    line-height: var(--nds-typography-label-medium-line-height);
    letter-spacing: var(--nds-typography-label-medium-letter-spacing);
    cursor: pointer;
  }

  /* 44px touch target on mobile. */
  &--mobile &__trigger {
    min-height: calc(var(--nds-spacing-500) + var(--nds-spacing-050));
    padding-inline: var(--nds-spacing-150);
  }

  &__icon,
  &__caret {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: var(--nds-size-icon-sm);
    height: var(--nds-size-icon-sm);
    color: inherit;
  }

  &__icon-svg,
  &__caret-svg {
    width: 100%;
    height: 100%;
    fill: currentColor;
  }

  &__caret-svg {
    transition: transform 0.15s ease;
  }

  &__current {
    white-space: nowrap;
  }

  &__trigger:hover {
    background-color: var(--nds-color-surface-container);
  }

  &__trigger:hover &__current {
    text-decoration: underline;
    text-underline-offset: var(--nds-spacing-025);
  }

  &__trigger:focus-visible {
    background-color: var(--nds-color-surface-container);
  }

  &--open &__trigger,
  &__trigger[aria-expanded='true'] {
    background-color: var(--nds-color-surface-container);
  }

  &--open &__caret-svg,
  &__trigger[aria-expanded='true'] &__caret-svg {
    transform: rotate(180deg);
  }

  &--demo-hover &__trigger {
    background-color: var(--nds-color-surface-container);
  }

  &--demo-hover &__current {
    text-decoration: underline;
    text-underline-offset: var(--nds-spacing-025);
  }

  &--demo-focus &__trigger {
    background-color: var(--nds-color-surface-container);
    outline: var(--nds-border-width-thick) solid transparent;
    box-shadow:
      0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
      0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
        var(--nds-color-border-focus);
  }

  /* Form/Dropdown menu: 4px below the button, right edges aligned, no shadow. The menu floats
     over the page, so it must be absolute (nds-select__menu alone is relative). */
  &__menu.nds-select__menu {
    position: absolute;
    z-index: 2;
    top: calc(100% + var(--nds-spacing-050));
    right: 0;
    width: calc(30 * var(--nds-spacing-100));
    margin-block-start: 0;
    border-color: var(--nds-color-border-default);
    border-radius: var(--nds-radius-050);
    box-shadow: none;
  }

  &__menu[hidden] {
    display: none;
  }

  &__item {
    margin: 0;
  }

  a.nds-select__menu-option {
    box-sizing: border-box;
    text-decoration: none;
    cursor: pointer;
  }

  a.nds-select__menu-option:hover {
    background-color: var(--nds-color-surface-muted);
  }

  a.nds-select__menu-option:focus-visible {
    outline: var(--nds-border-width-thick) solid transparent;
    box-shadow:
      inset 0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
      inset 0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
        var(--nds-color-border-focus);
  }
}

@media (prefers-reduced-motion: reduce) {
  .nds-language-switcher__caret-svg {
    transition: none;
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Language switcher

# Language switcher
 Lets people read the site in the language they understand best. It sits at the right of the
masthead pre-header and opens a short list of links to the same page in the other languages.

 Updated 3 November 2026

#### Live example

 Language switcher
Reset

 English

- [English](#)
- [Hausa](#)
- [Igbo](#)
- [Yorùbá](#)

 Controls
Reset

 | Property | Control | What it does |
| State | Default Select an option Default Open Focused | Default, open or focused |
| Size | Desktop Mobile | 28px trigger on desktop, 44px on mobile |
| Current language | | The page’s language, in its own name |

 \n \n \n \n \n \n \n English\n \n \n \n \n \n \n \n
- \n \n \n English\n \n \n \n \n
- \n \n \n Hausa\n \n \n \n
- \n \n \n Igbo\n \n \n \n
- \n \n \n Yorùbá\n \n \n \n \n
\n
\n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { LanguageSwitcher } from \"@nigerian-design-system/react\";\n\n ","lang":"jsx"}]},{"id":"wordpress","hint":"Block","steps":[{"code":" \n \n \n \n \n \n \n \n English\n \n \n \n \n \n \n \n
- \n \n \n English\n \n \n \n \n
- \n \n \n Hausa\n \n \n \n
- \n \n \n Igbo\n \n \n \n
- \n \n \n Yorùbá\n \n \n \n \n
\n
\n \n ","lang":"html"}]}]"> Language switcher

 Copy HTML

 HTML

 ` English English Hausa Igbo Yorùbá `

 Block

 ` English English Hausa Igbo Yorùbá `

 Usage

 `import { LanguageSwitcher } from "@nigerian-design-system/react" ; `

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Use it on any NDS site that is published in more than one language. It belongs on the right of the
masthead pre-header, on every page, so people find it before they have to read anything else.

#### Use the language switcher for

- Moving to the same page in another language the site offers
- Showing which language the page is in now
- Every page of a site with two or more languages
#### Don’t use the language switcher for

- A site that only has English (hide it)
- Choosing a language for a form answer or download (use a select or radios)
- A second switcher in the page body or footer

#### States
 The trigger’s states. The menu uses the shared dropdown option states.

 English

- [English](/en/)
- [Hausa](/ha/)
- [Igbo](/ig/)
- [Yorùbá](/yo/)

#### Default
 No background: the globe, the current language and a caret.

 English

- [English](/en/)
- [Hausa](/ha/)
- [Igbo](/ig/)
- [Yorùbá](/yo/)

#### Hover
 surface/container behind it, and the text underlined.

 English

- [English](/en/)
- [Hausa](/ha/)
- [Igbo](/ig/)
- [Yorùbá](/yo/)

#### Focused
 1px white gap and a border/focus ring. Never removed.

 English

- [English](/en/)
- [Hausa](/ha/)
- [Igbo](/ig/)
- [Yorùbá](/yo/)

#### Open
 The background stays, the caret turns up and the menu opens below.

#### Specifications
 The properties of the language switcher. The same in HTML and React. In WordPress, the theme adds it.

 Language switcher properties | Property | Type | Possible values | Description |
| current | string | en · ha · ig · yo | The page’s language. The trigger shows it in its own name. |
| languages | array | name + lang + href | Only the languages the site has: English first, then the rest in alphabetical order of their own names. |
| label | string | any text | The accessible name of the nav. Defaults to “Language”. |

In code: ` ` with a ` ` and a ` ` of links. Each
 link has `lang` and `hreflang`; the current one has `aria-current="true"`. The globe and caret are `aria-hidden`.

#### Tokens
 Language switcher tokens and contrast | Part | Token | Contrast on the page |
| Trigger text | Label/medium · text/primary | 17.6:1 |
| Globe and caret (16px) | icon/globe · icon/caret · size/icon/sm · text/primary | 17.6:1 |
| Hover and open | surface/container behind the trigger, plus an underline on hover | — |
| Focus ring | border/focus with a 1px surface/canvas gap | 4.5:1 |
| Trigger size · corners | 28px desktop, 44px mobile · spacing/050 to spacing/150 · radius/050 | — |
| Menu | Form/Dropdown menu: surface/canvas, 1px border/default, radius/050, no shadow and no header. 4px below the button, right edges aligned. 240px wide: the one exception to the dropdown width, because it hangs from a button instead of a field | Border is decorative |
| Options | Form/Dropdown option: Body/medium, 40px rows. Selected adds medium text and a check | 17.6:1 |

#### Use cases

#### Do

 English

- [English](/en/)
- [Hausa](/ha/)
- [Igbo](/ig/)
- [Yorùbá](/yo/)

Write each language in its own name, with English first.

#### Don’t

 EN

- [English](/en/)
- [Hausa](/ha/)
- [Igbo](/ig/)
- [Yorùbá](/yo/)

Don’t use codes like EN or HA, or flags. They mean nothing to many readers.

#### Layout
 Where the switcher sits and how much room it takes.

 Right of the pre-header
On every page, on the right of the masthead pre-header, next to the contact details.

 Desktop: 28px
At 768px and wider. The menu opens below, right-aligned to the trigger.

 Mobile: 44px
Under 768px. It stays visible in the pre-header, not hidden in the menu.

 Menu 240px
40px option rows on every screen, the same as the Text input dropdown.

 One per site
Don’t add a second switcher in the page body or footer.

#### Copywriting
 How to name and order the languages.

 Own name English, Hausa, Igbo, Yorùbá: each in its own language and spelling.

 One line No English translation underneath.
 No flags or codes A flag is a country, not a language. EN or HA mean nothing to many readers.

 English first Then the others in alphabetical order of their own names.

 Only real languages The list comes from the translation plugin. A site with only English hides the switcher.

 Same order everywhere On every page and every site.

#### Examples
 Language switcher copywriting examples | Write | Don’t write | Why |
| Yorùbá | Yoruba | Its own name, with tone marks. |
| Hausa | HA | A code means nothing to many readers. |
| English | UK flag and English | Flags stand for countries, not languages. |
| Igbo | Igbo language | Just the name. |
| Language: English | Change language | The button’s accessible name says the current language. |

#### Accessibility
 The switcher is a button that opens a list of links, one per language.

 Keyboard interaction for the language switcher | Key | What it does |
| Tab | Reaches the trigger. When open, moves through the language links; tabbing past the last link closes the menu. |
| Esc | Closes the menu and returns focus to the trigger. |
| Enter or Space | Opens and closes the menu. On a link, Enter goes to that language. |

-
 The button’s name says the current language, like “Language: English” (WCAG 4.1.2).
-
 Every option has lang and hreflang; the current one has aria-current (WCAG 3.1.2).
-
 The language only changes on Enter or a click, never by moving through the list (WCAG 3.2.2).
-
 Trigger 28px on desktop and 44px on mobile; options 40px (WCAG 2.5.8).
-
 Focus ring 4.5:1 and never hidden; text 17.6:1; Selected also shows a check and medium text (WCAG 2.4.7, 1.4.1).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Language of parts, 3.1.2](https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html) w3.org
- [WCAG 2.2: On input, 3.2.2](https://www.w3.org/WAI/WCAG22/Understanding/on-input.html) w3.org
- [WAI-ARIA Authoring Practices: Disclosure](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) w3.org
- [NDS Text input](/components/text-input/) This site

---

