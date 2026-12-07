# NDS Components: Actions & Feedback

Canonical markup contracts (`@nigerian-design-system/templates` v1.2.0), component specs (`@nigerian-design-system/component-spec` v1.2.0), multi-platform code examples (HTML, WordPress, React, PHP), token pairings, layout rules, and accessibility requirements.

**Included:** `button`, `link`, `alert`, `badge`, `toast`, `modal`

---

## button

**Description:** Button for actions; anchor variant for navigation.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `variant` | enum | true | `"primary"` | `primary`, `secondary`, `tertiary`, `outline`, `special` | false | Visual style |
| `size` | enum | true | `"md"` | `sm`, `md` | false | Padding and font size |
| `label` | string | true |  |  | false | Visible button text |
| `fullWidth` | boolean | false | `false` |  | false | Adds nds-button--full-width when true |
| `disabled` | boolean | false | `false` |  | false | Native disabled or aria-disabled on links |
| `href` | string | false |  |  | false | Link variant only |
| `ariaLabel` | string | false |  |  | true | Required for icon-only buttons; must not be set when a visible label is shown |

#### Canonical HTML Template (`button.html`)

```html
<!--
  NDS Button — canonical markup contract.
  Variants: primary | secondary | tertiary | outline | special
  Sizes: sm | md
  Modifiers: nds-button--full-width, nds-button--icon-only
  Use <button> for actions, <a> for navigation, type="submit" for forms.
  The icon, when present, is always TRAILING (after the label) and decorative (aria-hidden).
  An icon-only button has no visible text and REQUIRES aria-label.
  A button with a visible label must NOT also set aria-label.
  Links are never disabled with the `disabled` attribute; use aria-disabled="true" and tabindex="-1".
-->

<!-- @example action -->
<button
  type="button"
  class="nds-button nds-button--{{variant}} nds-button--{{size}}{{fullWidthClass}}"
  {{disabledAttr}}
>
  {{label}}
</button>
<!-- @end -->

<!-- @example action-icon -->
<button
  type="button"
  class="nds-button nds-button--{{variant}} nds-button--{{size}}{{fullWidthClass}}"
  {{disabledAttr}}
>
  {{label}}
  <svg class="nds-button__icon" aria-hidden="true" focusable="false" width="16" height="16">
    <use href="{{iconHref}}"></use>
  </svg>
</button>
<!-- @end -->

<!-- @example icon-only -->
<button
  type="button"
  class="nds-button nds-button--{{variant}} nds-button--{{size}} nds-button--icon-only"
  aria-label="{{ariaLabel}}"
  {{disabledAttr}}
>
  <svg class="nds-button__icon" aria-hidden="true" focusable="false" width="16" height="16">
    <use href="{{iconHref}}"></use>
  </svg>
</button>
<!-- @end -->

<!-- @example link -->
<a
  href="{{href}}"
  class="nds-button nds-button--{{variant}} nds-button--{{size}}{{fullWidthClass}}"
>
  {{label}}
</a>
<!-- @end -->

<!-- @example link-icon -->
<a
  href="{{href}}"
  class="nds-button nds-button--{{variant}} nds-button--{{size}}{{fullWidthClass}}"
>
  {{label}}
  <svg class="nds-button__icon" aria-hidden="true" focusable="false" width="16" height="16">
    <use href="{{iconHref}}"></use>
  </svg>
</a>
<!-- @end -->

<!-- @example link-disabled -->
<a
  class="nds-button nds-button--{{variant}} nds-button--{{size}}{{fullWidthClass}}"
  aria-disabled="true"
  tabindex="-1"
>
  {{label}}
</a>
<!-- @end -->

<!-- @example submit -->
<button
  type="submit"
  class="nds-button nds-button--{{variant}} nds-button--{{size}}{{fullWidthClass}}"
>
  {{label}}
</button>
<!-- @end -->

<!-- @example disabled -->
<button
  type="button"
  class="nds-button nds-button--{{variant}} nds-button--{{size}}"
  disabled
  aria-disabled="true"
>
  {{label}}
</button>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (Usage)
```html
<button class="nds-button nds-button--primary nds-button--md">
  Start your application
  <svg class="nds-button__icon" aria-hidden="true">...</svg>
</button>
```
#### Platform: wordpress (Add the Button block, or paste this markup into the Code editor)
```html
<!-- wp:nds/button {"type":"primary","size":"md","icon":true} -->
<a
  href="/apply"
  class="nds-button nds-button--primary nds-button--md"
>
  Start your application
  <svg class="nds-button__icon" aria-hidden="true" focusable="false" width="16" height="16">
    <use href="#nds-icon-arrow-right"></use>
  </svg>
</a>
<!-- /wp:nds/button -->
```
#### Platform: react (Usage)
```jsx
// Import the component
import { Button, ArrowRight } from "@nigerian-design-system/react";

// Use it
<Button variant="primary" size="md" icon={<ArrowRight />}>
  Start your application
</Button>
```
#### Platform: php (Usage)
```php
// Import the component
use NDS\Components\Button;

// Use it
echo Button::render([
    'variant' => 'primary',
    'size' => 'md',
    'label' => 'Start your application',
    'icon' => 'arrow-right',
]);
```

```scss
.nds-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--nds-spacing-100);
  min-height: var(--nds-spacing-500);
  padding: var(--nds-spacing-100) var(--nds-spacing-200);
  font-family: inherit;
  font-size: var(--nds-typography-label-medium-size);
  font-weight: var(--nds-typography-label-medium-weight);
  line-height: var(--nds-typography-label-medium-line-height);
  letter-spacing: var(--nds-typography-label-medium-letter-spacing);
  border-radius: var(--nds-radius-050);
  border: var(--nds-border-width-thin) solid transparent;
  cursor: pointer;
  text-decoration: none;
  transition:
    background-color var(--nds-motion-duration-normal),
    border-color var(--nds-motion-duration-normal),
    color var(--nds-motion-duration-normal);

  &--sm {
    min-height: var(--nds-spacing-400);
    padding: var(--nds-spacing-050) var(--nds-spacing-150);
  }

  &--md {
    min-height: var(--nds-spacing-500);
  }

  &--full-width {
    width: 100%;
  }

  &__icon {
    flex-shrink: 0;
    width: var(--nds-size-icon-sm);
    height: var(--nds-size-icon-sm);
    fill: currentColor;
  }

  &--icon-only {
    padding-inline: 0;

    &.nds-button--sm {
      width: var(--nds-spacing-400);
      min-width: var(--nds-spacing-400);
    }

    &.nds-button--md {
      width: var(--nds-spacing-500);
      min-width: var(--nds-spacing-500);
    }
  }

  &--primary {
    background-color: var(--nds-color-action-primary-default);
    color: var(--nds-color-action-primary-text);
    border-color: var(--nds-color-action-primary-border);

    &:hover:not(:disabled):not([aria-disabled='true']) {
      background-color: var(--nds-color-action-primary-hover);
      border-color: var(--nds-color-action-primary-hover);
    }

    &:active:not(:disabled):not([aria-disabled='true']) {
      background-color: var(--nds-color-action-primary-pressed);
      border-color: var(--nds-color-action-primary-pressed);
    }
  }

  &--secondary {
    background-color: var(--nds-color-action-secondary-default);
    color: var(--nds-color-action-secondary-text);
    border-color: var(--nds-color-action-secondary-border);

    &:hover:not(:disabled):not([aria-disabled='true']) {
      background-color: var(--nds-color-action-secondary-hover);
    }

    &:active:not(:disabled):not([aria-disabled='true']) {
      background-color: var(--nds-color-action-secondary-pressed);
    }
  }

  &--tertiary,
  &--outline {
    background-color: var(--nds-color-action-tertiary-default);
    color: var(--nds-color-action-tertiary-text);
    border-color: var(--nds-color-action-tertiary-border);

    &:hover:not(:disabled):not([aria-disabled='true']) {
      background-color: var(--nds-color-action-tertiary-hover);
      border-color: var(--nds-color-action-tertiary-border);
    }

    &:active:not(:disabled):not([aria-disabled='true']) {
      background-color: var(--nds-color-action-tertiary-pressed);
      border-color: var(--nds-color-action-tertiary-border);
    }
  }

  &--special {
    background-color: var(--nds-color-static-naija-red);
    color: var(--nds-color-text-white);
    border-color: var(--nds-color-static-naija-red);

    &:hover:not(:disabled):not([aria-disabled='true']) {
      filter: brightness(0.92);
    }

    &:active:not(:disabled):not([aria-disabled='true']) {
      filter: brightness(0.85);
    }
  }

  &:disabled,
  &[aria-disabled='true'] {
    background-color: var(--nds-color-action-primary-disabled);
    border-color: var(--nds-color-action-primary-disabled);
    color: var(--nds-color-text-disabled);
    cursor: not-allowed;
    pointer-events: none;
  }
}

a.nds-button {
  &:hover {
    text-decoration: none;
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Button

# Button
 Buttons let people do something: start a service, send a form or save their progress.

 Updated 2 November 2026

#### Live example

 Button

 Start your application

 Controls
Reset

 | Property | Control | What it does |
| Type | Primary Select an option Primary Secondary Tertiary Outline Special | How important the action is |
| Size | sm md | Height and padding |
| Icon | None With icon Icon only | Adds an icon |
| State | Default Select an option Default Hover Pressed Focus Disabled | Preview hover, pressed, focus, disabled |
| Label | | The button text |

 \n Start your application\n \n ","lang":"html"}]},{"id":"wordpress","hint":"Add the Button block, or paste this markup into the Code editor","steps":[{"code":" \n \n Start your application\n \n \n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"// Import the component\nimport { Button, ArrowRight } from \"@nigerian-design-system/react\";\n\n// Use it\n }>\n Start your application\n ","lang":"jsx"}]},{"id":"php","hint":"Usage","steps":[{"code":"// Import the component\nuse NDS\\Components\\Button;\n\n// Use it\necho Button::render([\n 'variant' => 'primary',\n 'size' => 'md',\n 'label' => 'Start your application',\n 'icon' => 'arrow-right',\n]);","lang":"php"}]}]"> Button

 Copy HTML

 Usage

 ` Start your application ... `

 Add the Button block, or paste this markup into the Code editor

 ` Start your application `

 Usage

 `// Import the component import { Button, ArrowRight } from "@nigerian-design-system/react" ; // Use it } > Start your application `

 Usage

 `// Import the component use NDS\Components\Button; // Use it echo Button::render([ 'variant' => 'primary' , 'size' => 'md' , 'label' => 'Start your application' , 'icon' => 'arrow-right' , ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 A button lets people do something: start a service, send a form or save their progress.

 It’s the most common way people move forward on a government website.

#### Use a button to

- Start or submit something
- Save, confirm or continue
- Open a dialog on the same page
#### Don’t use a button to

- Go to another page (use a link)
- Show more text (use an accordion)
- Decorate a heading

#### Variants
 Use one primary button per page. Everything else steps down from it.

-
 Continue

 Primary

 The main thing to do on the page.

-
 Save as draft

 Secondary

 A second action next to a primary one.

-
 Cancel

 Tertiary

 Less important actions, like Cancel or Back.

-
 ReportGov

 Special

 Only for ReportGov in the masthead.

-

 Icon-only

 A compact action with a well-known icon, like search or next page. Always needs an accessible name.

#### Specifications
 The properties developers set on the button: what each one is, its type and the values it accepts. The same in HTML, WordPress and React.

 Button properties | Property | Type | Possible values | Description |
| type | string | primary default secondary tertiary icon-only special | How important the action is. Use one primary button per page. |
| size | string | sm md default | Height and padding of the button. |
| icon | string | none default with-icon | Shows an icon after the label. For an icon on its own, use type icon-only. |
| iconName | string | arrow-right default any NDS icon name | Which icon to show. Used when icon isn’t none. |
| label | string | any text | The button text. Required. For icon-only buttons it becomes the accessible name. |
| disabled | boolean | false default true | Turns the button off. Prefer an enabled button and an error message on submit, so people can see what to fix. |

Hover, focus and pressed are states the browser handles, not properties you set.

#### Use cases

#### Do

 Save for later

 Continue

 One primary action, placed last, with a supporting action before it.

#### Don’t

 Continue

 Save

 Two primary buttons side by side. People won’t know which one matters.

#### Pairing and placement
 How buttons sit together. The same order and spacing on every site make services quicker to use.

 Order On desktop, right-align the buttons with the main action last: tertiary, secondary, then primary.
On mobile, stack them full width with the primary on top.

 Spacing 12px between buttons, in a row or a stack.

 One primary Only one primary in a group. If two actions matter equally, use secondary and tertiary.

 Dialogs Use secondary and tertiary buttons only.

 ReportGov Never next to a submit button, so people can’t file a complaint by mistake.

 Desktop
 Cancel

 Save draft

 Continue

 Right-aligned, main action last.

 Mobile
 Continue

 Save draft

 Cancel

 Stacked full width, primary on top.

#### Copywriting
 The label is the instruction. People should know what happens before they press.

 Start with a verb “Start your application”, “Save and come back later”. Not “Application” or “OK”.

 Say what happens “Send application” is clearer than “Submit” or “Continue” on its own.

 Keep it short A few words. The button grows with the label, so long lines wrap on small screens.

 Icon-only Only hide the label when the icon is unmistakable, and always add an accessible name.

#### Accessibility
 Built on a native ` ` element, so it works with keyboards, screen readers and browser defaults like submit on Enter in a form.

 Keyboard interaction for buttons | Key | What it does |
| Enter | Activates the button. |
| Space | Activates the button when it has focus. |
| Tab | Moves focus to the next control. |

-
 Use a button for actions on the page and a link for going somewhere else, even when they look the same.
-
 Button text passes WCAG 2.2 AA contrast: 5.8:1 on primary, 14.3:1 on secondary and 16.3:1 on tertiary.
-
 Keyboard focus shows a visible ring. border/focus is 4.5:1 on the page.
-
 The smallest button is 32px high, above the 24px minimum target size (WCAG 2.5.8).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Name, Role, Value, 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) w3.org
- [WCAG 2.2: Focus Visible, 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) w3.org
- [WCAG 2.2: Target Size (Minimum), 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) w3.org
- [WCAG 2.2: Contrast (minimum), 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) w3.org
- [WAI-ARIA Authoring Practices: Button Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/) w3.org

---

## link

**Description:** Text link for navigation within or between pages.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `size` | enum | true | `"md"` | `sm`, `md`, `lg` | false | Text size: 12/16, 14/20 or 16/20 |
| `label` | string | true |  |  | false | Visible link text |
| `href` | string | true |  |  | false | Destination URL or path |

#### Canonical HTML Template (`link.html`)

```html
<!--
  NDS Link — canonical markup contract.
  Sizes: sm | md | lg
  Use a real <a href>. Underline stays on in every state.
  Optional nds-link--standalone for lists and back links (24px tap target).
-->

<!-- @example default -->
<a href="{{href}}" class="nds-link nds-link--{{size}}">{{label}}</a>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (Usage)
```html
<a href="/applications/status" class="nds-link">Check your application status</a>
```
#### Platform: wordpress (Add the NDS Link block, or paste this markup into the Code editor)
```html
<!-- wp:nds/link {"size":"md"} -->
<a href="/applications/status" class="nds-link">Check your application status</a>
<!-- /wp:nds/link -->
```
#### Platform: react (Usage)
```jsx
// Import the component
import { Link } from "@nigerian-design-system/react";

// Use it
<Link href="/applications/status" size="md">
  Check your application status
</Link>
```
#### Platform: php (Usage)
```php
// Import the component
use NDS\Components\Link;

// Use it
echo Link::render([
    'href' => '/applications/status',
    'size' => 'md',
    'label' => 'Check your application status',
]);
```

```scss
.nds-link {
  display: inline;
  font-family: inherit;
  font-weight: var(--nds-typography-weight-medium);
  color: var(--nds-color-action-primary-default);
  text-decoration: underline;
  text-decoration-thickness: var(--nds-border-width-thin);
  text-underline-offset: var(--nds-spacing-050);
  cursor: pointer;
  transition: color var(--nds-motion-duration-normal);

  /* LVHA: :visited before :hover/:active so hover/pressed stay visible on visited links. */
  &:visited {
    color: var(--nds-color-text-muted);
  }

  &:hover {
    color: var(--nds-color-action-primary-hover);
  }

  &:active {
    color: var(--nds-color-action-primary-pressed);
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

  &--sm {
    font-size: var(--nds-typography-utility-caption-size);
    line-height: var(--nds-typography-utility-caption-line-height);
    letter-spacing: var(--nds-typography-utility-caption-letter-spacing);
  }

  &--md {
    font-size: var(--nds-typography-body-small-size);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  &--lg {
    font-size: var(--nds-typography-body-medium-size);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
  }

  &--standalone {
    display: inline-block;

    &.nds-link--sm {
      padding-block: var(--nds-spacing-100);
    }

    &.nds-link--md,
    &.nds-link--lg {
      padding-block: var(--nds-spacing-050);
    }
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Link

# Link
 Links take people to another page, a place on the same page or another site. They sit inside a sentence or on their own, and keep their underline in every state.

 Updated 2 November 2026

#### Live example

 Link
Reset

 [Check your application status](/applications/status)
 Controls Reset
 | Property | Control | What it does |
| Size | sm md lg | Text size: 12, 14 or 16px |
| State | Default Select an option Default Hover Focused Pressed Visited | Preview hover, focus, pressed, visited |
| Label | | The link text |

 Check your application status ","lang":"html"}]},{"id":"wordpress","hint":"Add the NDS Link block, or paste this markup into the Code editor","steps":[{"code":" \n Check your application status \n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"// Import the component\nimport { Link } from \"@nigerian-design-system/react\";\n\n// Use it\n
- \n Check your application status\n ","lang":"jsx"}]},{"id":"php","hint":"Usage","steps":[{"code":"// Import the component\nuse NDS\\Components\\Link;\n\n// Use it\necho Link::render([\n 'href' => '/applications/status',\n 'size' => 'md',\n 'label' => 'Check your application status',\n]);","lang":"php"}]}]"> Link

 Copy HTML

 Usage

 ` Check your application status `

 Add the NDS Link block, or paste this markup into the Code editor

 ` Check your application status `

 Usage

 `// Import the component import { Link } from "@nigerian-design-system/react" ; // Use it Check your application status `

 Usage

 `// Import the component use NDS\Components\Link; // Use it echo Link::render([ 'href' => '/applications/status' , 'size' => 'md' , 'label' => 'Check your application status' , ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 A link takes people somewhere: to another page, to a place on the same page, or to another site. If the control does something on the page, use a button.

#### Use a link to

- Go to another page
- Go to a place on the same page
- Go to another website
#### Don’t use a link to

- Submit a form, open a dialog or menu, or change the page (use a button)
- Show an icon (use a tertiary button)
- Take people to one item with a title, summary and image (use a clickable card)

#### Inline and standalone
 Two ways to use the same component, not separate variants or states. Both keep the underline, so they can be found without colour.

Read the [Check your application status](/applications/status) before you apply.

#### Inline
 Inside a sentence. It wraps onto the next line with the text.

 [Check your application status](/applications/status)[View all services](/services)[Back to home](/)

#### Standalone
 On its own: back links, resource lists and card footers. No icons.

#### Specifications
 The properties the nds-link component has. The same in HTML, WordPress and React.

 Link properties | Property | Type | Possible values | Description |
| size | string | sm md default lg | Text size: 12/16, 14/20 or 16/20. Match the text around the link. |
| state | string | default default hover focused pressed visited | For design and QA. In code they come from :hover, :focus-visible, :active and :visited. |
| underline | fixed | always on | Always on, in every state and size, 3px below the text. People find links by the underline, not the colour. |

In code, write a real ` `. For a link that opens a new tab, say so in the
 link text and add `rel="noopener noreferrer"`.

#### Tokens
 Link colour tokens and contrast | State | Token | Contrast on the page |
| Default | action/primary/default | 5.8:1 |
| Hover | action/primary/hover | 8.0:1 |
| Focused | action/primary/hover, with a border/focus ring | 8.0:1 · ring 4.5:1 |
| Pressed | action/primary/pressed | 10.9:1 |
| Visited | text/muted | 6.6:1 |

#### Use cases

#### Do
 [Check your application status](/applications/status)
 Link text says where it goes, so it makes sense on its own.

#### Don’t
 [Click here](/applications/status)
 “Click here” doesn’t say where it goes. Screen reader users often hear links as a list, out of context.

#### Placement
 Where links sit and how much room they need.

 Wrap with the text Inline links wrap onto the next line with the sentence. Don’t force them onto one line.

 Make standalone links easy to tap Give them 24px of height: add 4px above and below for Md and Lg, 8px for Sm.

 Match the text size Md is the default. Md next to 14px text, Lg next to 16px (proposed).

 No icons A link is text and an underline. When an action needs an icon, use a tertiary button.

 Space links apart Don’t put two links next to each other with no space. Leave space or a separator.

#### Copywriting
 How to write link text. Clear words help everyone, especially people using screen readers, who often hear links as a list.

 Say where it goes Use the name of the page or the thing people will get.

 Make sense on its own The link text alone should say where it goes, without the sentence around it.

 Don’t write “click here” Or “read more” and “learn more”. If the design needs short text, add hidden context for screen
readers: “Learn more about fees”.

 No bare URLs Write the name of the page, not [www.example.gov.ng](http://www.example.gov.ng).

 Say if it opens a new tab Add “(opens in a new tab)” to the link text.

 Use sentence case Capitalise only the first word and names.

#### Examples
 Link copy examples | Write | Don’t write | Why |
| Apply for a driver’s licence | Click here | Says where the link goes. |
| Fees for registration | Read more | Makes sense when read out of context. |
| Visit the CAC website (opens in a new tab) | www.cac.gov.ng | Names the site and warns about the new tab. |
| Guidance on choosing a name | Learn more | Names the page people will land on. |

#### Accessibility
 Built on a real ` ` element, so it works with keyboards, screen readers and browser features like open in new tab.

 Keyboard interaction for links | Key | What it does |
| Enter | Follows the link. |
| Space | Does nothing. Space belongs to buttons and scrolls the page. |
| Tab | Moves focus to the next link or control. |

-
 The underline stays in every state, so links aren’t shown by colour alone (WCAG 1.4.1).
-
 Link text meets WCAG 2.2 AA contrast: 5.6:1 by default and 6.6:1 when visited.
-
 Keyboard focus shows a ring in border/focus (4.5:1).
-
 Standalone links have at least 24px of tap area, with space above and below (WCAG 2.5.8).
-
 Link text says where it goes, or the sentence around it does (WCAG 2.4.4).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Link purpose (in context), 2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html) w3.org
- [WCAG 2.2: Use of colour, 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) w3.org

---

## alert

**Description:** Shows a message about the page or form people are on.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `status` | enum | true | `"info"` | `info`, `success`, `warning`, `error` | false | What the message means. Sets strip, background and border colours. |
| `layout` | enum | false | `"default"` | `default`, `compact` | false | Compact has 8px padding for one-line messages. |
| `title` | string | false |  |  | false | Optional summary; with a list, say how many problems. |
| `message` | string | false |  |  | false | One or two sentences. Say what to do next. |
| `reference` | string | false |  |  | false | Optional reference number shown large. |
| `role` | enum | true |  | `status`, `alert` | true | alert for error and warning; status for info and success |

#### Canonical HTML Template (`alert.html`)

```html
<!--
  NDS Alert — canonical markup contract.
  status: info | success | warning | error
  layout: default | compact (nds-alert--compact)
  role="alert" for error and warning; role="status" for info and success.
  Start with nds-sr-only status words unless a title is present.
-->

<!-- @example info -->
<div class="nds-alert nds-alert--info nds-alert--default" role="status">
  <div class="nds-alert__inner">
    <span class="nds-sr-only">Information: </span>
    <p class="nds-alert__message">{{message}}</p>
  </div>
</div>
<!-- @end -->

<!-- @example success -->
<div class="nds-alert nds-alert--success nds-alert--default" role="status">
  <div class="nds-alert__inner">
    <p class="nds-alert__title">{{title}}</p>
    <p class="nds-alert__message">{{message}}</p>
    <p class="nds-alert__reference">{{reference}}</p>
  </div>
</div>
<!-- @end -->

<!-- @example warning -->
<div class="nds-alert nds-alert--warning nds-alert--default" role="alert">
  <div class="nds-alert__inner">
    <span class="nds-sr-only">Warning: </span>
    <p class="nds-alert__message">{{message}}</p>
  </div>
</div>
<!-- @end -->

<!-- @example error -->
<div class="nds-alert nds-alert--error nds-alert--default" role="alert">
  <div class="nds-alert__inner">
    <p class="nds-alert__title">{{title}}</p>
    <p class="nds-alert__message">{{message}}</p>
  </div>
</div>
<!-- @end -->

<!-- @example error-problems -->
<div class="nds-alert nds-alert--error nds-alert--default" role="alert">
  <div class="nds-alert__inner">
    <p class="nds-alert__title">{{title}}</p>
    <ul class="nds-alert__list">
      <li>
        <a class="nds-link nds-link--md" href="#last-name">Enter your last name</a>
      </li>
      <li>
        <a class="nds-link nds-link--md" href="#email">Enter an email address in the correct format</a>
      </li>
    </ul>
  </div>
</div>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (Usage)
```html
<div class="nds-alert nds-alert--error nds-alert--default" role="alert">
  <div class="nds-alert__inner">
    <p class="nds-alert__title">
      There is a problem
    </p>
    <p class="nds-alert__message">
      The selected file must be smaller than 5MB
    </p>
  </div>
</div>
```
#### Platform: wordpress (Add the NDS Alert block, or paste this markup into the Code editor)
```html
<!-- wp:nds/alert {} -->
<div class="nds-alert nds-alert--error nds-alert--default" role="alert">
  <div class="nds-alert__inner">
    <p class="nds-alert__title">
      There is a problem
    </p>
    <p class="nds-alert__message">
      The selected file must be smaller than 5MB
    </p>
  </div>
</div>
<!-- /wp:nds/alert -->
```
#### Platform: react (Usage)
```jsx
import { Alert } from "@nigerian-design-system/react";

<Alert
  status="error"
  title="There is a problem"
  message="The selected file must be smaller than 5MB"
/>
```
#### Platform: php (Usage)
```php
use NDS\Components\Alert;

echo Alert::render([
  'status' => 'error',
  'title' => 'There is a problem',
  'message' => 'The selected file must be smaller than 5MB',
]);
```

```scss
.nds-alert {
  margin: 0;
  border-radius: var(--nds-radius-050);
  border-inline-start: var(--nds-spacing-100) solid transparent;
  color: var(--nds-color-text-primary);
  font-size: var(--nds-typography-body-small-size);
  line-height: var(--nds-typography-body-small-line-height);

  &__inner {
    display: flex;
    flex-direction: column;
    gap: var(--nds-spacing-100);
    padding: var(--nds-spacing-200);
    border: var(--nds-border-width-thin) solid transparent;
    border-inline-start: none;
    border-radius: 0 var(--nds-radius-050) var(--nds-radius-050) 0;
    background-color: transparent;
  }

  &__title {
    margin: 0;
    font-size: var(--nds-typography-body-medium-emphasized-size);
    font-weight: var(--nds-typography-body-medium-emphasized-weight);
    line-height: var(--nds-typography-body-medium-emphasized-line-height);
    letter-spacing: var(--nds-typography-body-medium-emphasized-letter-spacing);
    color: var(--nds-color-text-primary);
  }

  &__message {
    margin: 0;
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
    color: var(--nds-color-text-primary);
  }

  &__reference {
    margin: 0;
    font-size: var(--nds-typography-title-medium-size);
    font-weight: var(--nds-typography-title-medium-weight);
    line-height: var(--nds-typography-title-medium-line-height);
    letter-spacing: var(--nds-typography-title-medium-letter-spacing);
    color: var(--nds-color-text-primary);
  }

  &__list {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: var(--nds-spacing-050);
  }

  &__list li {
    margin: 0;
  }

  &__list .nds-link {
    font-weight: var(--nds-typography-body-small-weight);
    color: var(--nds-color-text-primary);
    text-decoration: underline;
    text-decoration-thickness: var(--nds-border-width-thin);
    text-underline-offset: var(--nds-spacing-050);

    &:visited,
    &:hover,
    &:active {
      color: var(--nds-color-text-primary);
    }
  }

  &__action {
    margin: 0;
  }

  &--compact &__inner {
    padding: var(--nds-spacing-100);
    gap: var(--nds-spacing-050);
  }

  &--info {
    border-inline-start-color: var(--nds-color-status-info-surface);

    .nds-alert__inner {
      background-color: var(--nds-color-status-info-bg);
      border-color: var(--nds-color-status-info-border);
    }
  }

  &--success {
    border-inline-start-color: var(--nds-color-status-success-surface);

    .nds-alert__inner {
      background-color: var(--nds-color-status-success-bg);
      border-color: var(--nds-color-status-success-border);
    }
  }

  &--warning {
    border-inline-start-color: var(--nds-color-status-warning-surface);

    .nds-alert__inner {
      background-color: var(--nds-color-status-warning-bg);
      border-color: var(--nds-color-status-warning-border);
    }
  }

  &--error,
  &--danger {
    border-inline-start-color: var(--nds-color-status-error-surface);

    .nds-alert__inner {
      background-color: var(--nds-color-status-error-bg);
      border-color: var(--nds-color-status-error-border);
    }
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Alert

# Alert
 Shows a message about the page or form people are on: a result, a problem or a heads-up. It stays
in the page until the situation changes.

 Updated 3 November 2026

#### Live example

 Alert
Reset

 There is a problem

 The selected file must be smaller than 5MB

 Controls
Reset

 | Property | Control | What it does |
| Status | Error Select an option Info Success Warning Error | Info, success, warning or error |
| Layout | Default Compact | Compact for one-line messages |
| Title | On Off | Says what happened in a few words |
| Message | | What happened and what to do |

 \n \n \n There is a problem\n

\n \n The selected file must be smaller than 5MB\n

\n
\n
","lang":"html"}]},{"id":"wordpress","hint":"Add the NDS Alert block, or paste this markup into the Code editor","steps":[{"code":" \n \n \n \n There is a problem\n

\n \n The selected file must be smaller than 5MB\n

\n
\n
\n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { Alert } from \"@nigerian-design-system/react\";\n\n ","lang":"jsx"}]},{"id":"php","hint":"Usage","steps":[{"code":"use NDS\\Components\\Alert;\n\necho Alert::render([\n 'status' => 'error',\n 'title' => 'There is a problem',\n 'message' => 'The selected file must be smaller than 5MB',\n]);","lang":"php"}]}]"> Alert

 Copy HTML

 Usage

 ` There is a problem The selected file must be smaller than 5MB `

 Add the NDS Alert block, or paste this markup into the Code editor

 ` There is a problem The selected file must be smaller than 5MB `

 Usage

 `import { Alert } from "@nigerian-design-system/react" ; `

 Usage

 `use NDS\Components\Alert; echo Alert::render([ 'status' => 'error' , 'title' => 'There is a problem' , 'message' => 'The selected file must be smaller than 5MB' , ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 An alert sits in the page next to the content it describes and stays until the situation changes.
Four statuses tell people how much the message matters.

#### Use an alert for

- A message about this page or form that people must still see
- Problems after a failed submit, with a list linking to each field
- A confirmation with a reference number or a next step
#### Don’t use an alert for

- Passing feedback like “Saved” or “Copied” (use a toast)
- A notice for the whole site, like planned downtime (use a banner)
- Long explanations or legal text (use page content)

#### Statuses
 Pick the status from what the message means, and use the same status for the same meaning across a
service.

 Information:
 Online renewals will be unavailable on Saturday.

#### Info
 Neutral updates and things people should know.

 Request sent!

 Your reference number:

 BC-2026-04817

#### Success
 Something completed. Keep any reference number on the page.

 Warning:
 Your session will end in 5 minutes.

#### Warning
 Needs attention soon, but doesn’t block people.

 There is a problem

 The selected file must be smaller than 5MB

#### Error
 Something failed or must be fixed. Say what to do.

#### Specifications
 The properties of the nds-alert component. The same in HTML, WordPress and React.

 Alert properties | Property | Type | Possible values | Description |
| status | string | info default success warning error | What the message means. Sets the strip, background and border colours. |
| layout | string | default default compact | Compact has 8px padding, for one-line messages. |
| title | string | any text | Optional. Says what happened in a few words. With a list, say how many problems. |
| message | string | any text | One or two sentences. Say what to do next. |
| list | array | none default problems | Optional. One link per problem, each going to its field. |
| reference | string | none default any text | Optional. Shows a reference number large, so people can note it down. |
| link | object | none default text + href | Optional. One nds-link for the next step. |

In code, an alert added after the page loads uses `role="alert"` (error, warning) or `role="status"` (success, info). Start with a visually hidden “Error:”, “Warning:”,
 “Success:” or “Information:” unless the title says it.

#### Tokens
 Alert tokens and contrast | Part | Token | Contrast on the page |
| Strip (6px) | status/info · success · warning · error /surface | Info 5.6:1 · Success 5.8:1 · Warning 4.9:1 · Error 4.9:1 |
| Background | status/… /bg | — |
| Border (top, right, bottom) | status/… /border, 1px | Decorative |
| Title, message, list | text/primary on status/… /bg | 15.9:1 or more |
| Link | nds-link (status/info/surface) | 5.0:1 on success |
| Padding · corners | 16px (8px compact) · radius/050 | — |

#### Use cases

#### Do

 There were 2 problems

- [Enter your last name](#last-name)

- [Enter an email address in the correct format](#email)

 After a failed submit, say how many problems and link each one to its field.

#### Don’t

 Success:
 Your changes have been saved.

 Don’t use an alert for passing feedback like “Saved”. Use a toast, which disappears on its own.

#### Layout
 Where an alert goes and how much room it takes.

 Above what it describes
At the top of the form or section it relates to, below the heading.

 Full column width
Match the width of the content under it, so it lines up with the fields.

 One at a time
Show one alert per place. Combine messages instead of stacking several.

 16px padding
8px for one-line compact alerts. 4px corners.

 Short
One or two sentences, or a short list. Link to longer detail.

#### Copywriting
 How to write alert text. Say what happened and what to do, in plain words.

 Say what happened and what to do “The selected file must be smaller than 5MB.”

 Put the status in words The title or a hidden status word says it. Never rely on the colour.

 Count the problems With a list: “There were 2 problems with your registration”.

 Link each problem Each list item goes to its field, with the same words as the field’s error.

 Keep it short One or two sentences. Link to the full detail.

 Same status, same meaning A saved record is Success everywhere in the service.

#### Examples
 Alert copywriting examples | Write | Don’t write | Why |
| The selected file must be smaller than 5MB | Upload failed | Says what to fix. |
| There were 2 problems with your registration | Errors occurred | Says how many. |
| Request sent! Your reference number: BC-2026-04817 | Success! | Gives people what they need next. |
| Your session will end in 5 minutes | Warning: timeout | Plain words and a time. |
| Online renewals will be unavailable on Saturday | Scheduled maintenance | Says what and when. |

#### Accessibility
 People have to notice an alert, so the status is in the words, never only in the colour.

 Keyboard interaction for alerts | Key | What it does |
| Tab | Reaches the link in the alert, in reading order. The alert itself isn’t a Tab stop. |
| Shift + Tab | Moves back. |
| Enter | Follows the link. |

-
 The status is in the words: the title or a hidden status word (WCAG 1.4.1).
-
 Alerts added after the page loads are announced with role="alert" or role="status" (WCAG 4.1.3).
-
 After a failed submit, focus moves to the alert so people land on the list of problems.
-
 Text on every status background is 15.9:1 or more (WCAG 1.4.3).
-
 Every status strip is 3:1 or more against the page (WCAG 1.4.11), and it is never the only cue.
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Status messages, 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) w3.org
- [WCAG 2.2: Use of colour, 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) w3.org

---

## badge

**Description:** A compact label for status, category, or count. Dismissible badges remove a filter.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `label` | string | true |  |  | false | One or two words, sentence case. |
| `type` | enum | false | `"standard"` | `standard`, `dismissible`, `numeric` | false | Dismissible adds a remove button. |
| `variant` | enum | false | `"neutral"` | `neutral`, `info`, `success`, `warning`, `error` | false | Same variant for the same status everywhere. |
| `icon` | boolean | false | `false` |  | false | Leading icon on standard badges only, not numeric. |
| `removeLabel` | string | false |  |  | false | Dismissible only. Accessible name for remove, e.g. Remove Lagos filter. |
| `countLabel` | string | false |  |  | false | Numeric only. Visually hidden text for what the number counts. |

#### Canonical HTML Template (`badge.html`)

```html
<!--
  NDS Badge — canonical markup contract.
  Standard and numeric: plain span, not focusable.
  Dismissible: button with aria-label naming what it removes.
  Numeric: count plus visually hidden countLabel.
-->

<!-- @example standard-success -->
<span class="nds-badge nds-badge--standard nds-badge--success">
  <span class="nds-badge__label">{{label}}</span>
</span>
<!-- @end -->

<!-- @example dismissible-neutral -->
<span class="nds-badge nds-badge--dismissible nds-badge--neutral">
  <span class="nds-badge__label">{{label}}</span>
  <button type="button" class="nds-badge__remove" aria-label="{{removeLabel}}">
    <svg class="nds-badge__remove-icon" width="16" height="16" focusable="false" aria-hidden="true">
      <use href="#nds-icon-close"></use>
    </svg>
  </button>
</span>
<!-- @end -->

<!-- @example numeric-info -->
<span class="nds-badge nds-badge--numeric nds-badge--info">
  <span class="nds-badge__count" aria-hidden="true">{{label}}</span>
  <span class="nds-sr-only">{{countLabel}}</span>
</span>
<!-- @end -->

<!-- @example numeric-error -->
<span class="nds-badge nds-badge--numeric nds-badge--error">
  <span class="nds-badge__count" aria-hidden="true">{{label}}</span>
  <span class="nds-sr-only">{{countLabel}}</span>
</span>
<!-- @end -->

<!-- @example standard-warning-icon -->
<span class="nds-badge nds-badge--standard nds-badge--warning nds-badge--with-icon">
  <svg class="nds-badge__icon" width="16" height="16" focusable="false" aria-hidden="true">
    <use href="#nds-icon-info"></use>
  </svg>
  <span class="nds-badge__label">{{label}}</span>
</span>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (Paste this markup beside the item the badge describes)
```html
<span class="nds-badge nds-badge--standard nds-badge--success">
  <span class="nds-badge__label">
    Approved
  </span>
</span>
```
#### Platform: wordpress (Usage)
```html
<!-- wp:nds/badge {} -->
<span class="nds-badge nds-badge--standard nds-badge--success">
  <span class="nds-badge__label">
    Approved
  </span>
</span>
<!-- /wp:nds/badge -->
```
#### Platform: react (Usage)
```jsx
import { Badge } from "@nigerian-design-system/react";

<Badge
  label="Approved"
  variant="success"
/>
```
#### Platform: php (Usage)
```php
use NDS\Components\Badge;

echo Badge::render([
  'label' => 'Approved',
  'variant' => 'success',
]);
```

```scss
.nds-badge {
  --nds-badge-icon-size: var(--nds-size-icon-sm);

  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  max-width: 100%;
  vertical-align: middle;
  gap: var(--nds-spacing-050);
  min-height: var(--nds-spacing-300);
  padding-block: var(--nds-spacing-050);
  padding-inline: var(--nds-spacing-100);
  border: var(--nds-border-width-thin) solid transparent;
  border-radius: var(--nds-radius-050);
  font-family: inherit;
  color: inherit;

  &__label,
  &__count {
    display: block;
    margin: 0;
    padding: 0;
    font-size: var(--nds-typography-label-small-size);
    font-weight: var(--nds-typography-label-small-weight);
    line-height: var(--nds-typography-label-small-line-height);
    letter-spacing: var(--nds-typography-label-small-letter-spacing);
    white-space: nowrap;
  }

  &__icon,
  &__remove-icon {
    display: block;
    flex-shrink: 0;
    width: var(--nds-badge-icon-size);
    height: var(--nds-badge-icon-size);
    fill: currentColor;
  }

  &__remove {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--nds-spacing-300);
    height: var(--nds-spacing-300);
    margin: 0;
    padding: 0;
    border: none;
    border-radius: var(--nds-radius-025);
    background: transparent;
    color: inherit;
    cursor: pointer;
    transition: background-color var(--nds-motion-duration-normal);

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

  &--with-icon {
    gap: var(--nds-spacing-025);
    padding-block: var(--nds-spacing-050);
    padding-inline: var(--nds-spacing-050) var(--nds-spacing-100);
  }

  &--dismissible {
    padding-inline: var(--nds-spacing-100) var(--nds-spacing-050);
  }

  &--numeric {
    gap: var(--nds-spacing-025);
    padding: var(--nds-spacing-050);
  }

  &--neutral {
    background-color: var(--nds-color-action-tertiary-default);
    border-color: var(--nds-color-action-tertiary-border);
    color: var(--nds-color-text-secondary);
  }

  &--info {
    background-color: var(--nds-color-status-info-bg);
    border-color: var(--nds-color-status-info-border);
    color: var(--nds-color-status-info-surface);
  }

  &--success {
    background-color: var(--nds-color-status-success-bg);
    border-color: var(--nds-color-status-success-border);
    color: var(--nds-color-status-success-surface);
  }

  &--warning {
    background-color: var(--nds-color-status-warning-bg);
    border-color: var(--nds-color-status-warning-border);
    color: var(--nds-color-status-warning-surface);
  }

  &--warning.nds-badge--with-icon {
    color: var(--nds-color-status-warning-surface);
  }

  &--error {
    background-color: var(--nds-color-status-error-bg);
    border-color: var(--nds-color-status-error-border);
    color: var(--nds-color-status-error-surface);
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Badge

# Badge
 A compact label that shows the status of an item, tags content with a category, or shows a count.
People can remove a dismissible badge, like a filter they applied.

 Updated 3 November 2026

#### Live example

 Badge
Reset

 Approved

 Controls
Reset

 | Property | Control | What it does |
| Type | Standard Select an option Standard Dismissible Numeric | Standard, dismissible, numeric or icon |
| Label | | One or two words |
| Variant | Success Select an option Neutral Info Success Warning Error | Matches the meaning |
| Icon | Off On | Leading icon on standard badges |

 \n \n Approved\n \n ","lang":"html"}]},{"id":"wordpress","hint":"Usage","steps":[{"code":" \n \n \n Approved\n \n \n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { Badge } from \"@nigerian-design-system/react\";\n\n ","lang":"jsx"}]},{"id":"php","hint":"Usage","steps":[{"code":"use NDS\\Components\\Badge;\n\necho Badge::render([\n 'label' => 'Approved',\n 'variant' => 'success',\n]);","lang":"php"}]}]"> Badge

 Copy HTML

 Paste this markup beside the item the badge describes

 ` Approved `

 Usage

 ` Approved `

 Usage

 `import { Badge } from "@nigerian-design-system/react" ; `

 Usage

 `use NDS\Components\Badge; echo Badge::render([ 'label' => 'Approved' , 'variant' => 'success' , ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Use a badge to label an item with its status or category, to show a count, or to show a filter
people can remove. The words carry the meaning, and the colour backs them up.

#### Use a badge for

- A status or category, like “Approved” or “Pending review”
- A count, like unread notifications
- A filter people can remove (dismissible)
#### Don’t use a badge for

- A sentence or message (use an alert, toast or banner)
- An action (use a button or link)
- Decoration, or a colour with no words

#### Types and variants
 Type changes how the badge is built; variant changes the colour. Every type comes in neutral, info,
success, warning and error.

 Approved

#### Standard
 A plain label. The words carry the meaning.

 Lagos

#### Dismissible
 A close button removes it. The only type people interact with.

 3
 unread notifications

#### Numeric
 A number only. Say what is counted in nearby text.

 Pending review

#### Icon
 A leading icon adds shape as a second cue, for statuses people mustn’t miss.

#### Specifications
 The properties of the badge. The same in HTML, WordPress and React.

 Badge properties | Property | Type | Possible values | Description |
| label | string | any text | Required. One or two words, in sentence case. |
| type | string | standard default dismissible numeric | Dismissible adds a remove button. |
| variant | string | neutral default info success warning error | Same variant for the same status everywhere. |
| icon | boolean | false default true | Adds a 24px leading icon. Not on numeric badges. |

In code, standard and numeric badges are a plain ` ` and are not focusable.
 Dismissible adds a ` ` with an `aria-label` that names what it removes, like `aria-label="Remove Lagos filter"`. For numeric badges, include visually
 hidden text that says what is counted.

#### Tokens
 Badge tokens and contrast | Part | Token | Contrast on the page |
| Container | status/{variant}/bg · status/{variant}/border 1px · radius/050 4px · spacing/050 4px | Border is decorative |
| Label | Label/small · status/{variant}/surface | 4.65:1 to 6.41:1 |
| Neutral | action/tertiary/default · text/secondary · action/tertiary/border | 6.4:1 |
| Close icon | icon/Close Small, 16px in a 24px target, in the label colour | 4.65:1 or more |
| Warning | status/warning/bg · color/yellow/700 (primitive) | 4.75:1 |
| Leading icon | icon/Info Small, 16px, in the label colour | 4.75:1 on warning/bg |

#### Use cases

#### Do

 Approved

 Use words that say the status, and the same variant for the same status everywhere.

#### Don’t

 Click to submit your application

 Don’t use a badge as a button or for a sentence. Use a button, link or alert.

#### Layout
 How badges sit beside content and how much room they take.

 24px tall spacing/050 padding above and below the label. Icon types have no vertical padding.
 8px between badges Wrap onto the next line when they run out of room.
 Beside what it describes Never inside a sentence or inline string.
 12px label Label/small on every screen. Do not scale it down.
 A few at most More than a few in a row is noise. Use a table column instead.

#### Copywriting
 How to write badge labels.

 Say the status “Pending review”, not just a colour.
 One or two words Anything longer belongs in a message.
 Sentence case “Pending review”, not “PENDING REVIEW”.
 Same word, same status Pick “Approved” or “Accepted”, not both.

 Counts are numbers only Say what is counted in nearby text.

 Name what it removes The remove button says “Remove Lagos filter”.

#### Examples
 Badge copywriting examples | Write | Don’t write | Why |
| Pending review | A colour with no words | Say the status. |
| Approved | PENDING REVIEW | Sentence case. |
| Remove Lagos filter | Remove | Name what it removes. |
| 3 | 3 unread | Counts are numbers only. |
| Accepted | Approved and Accepted for the same status | Same word, same status. |

#### Accessibility
 Badges are mostly text. Only dismissible badges are interactive controls.

 Keyboard interaction for dismissible badges | Key | What it does |
| Tab | Moves to the remove button on a dismissible badge. Standard and numeric badges aren’t focusable. |
| Shift + Tab | Moves back. |
| Enter or Space | Removes the badge. Focus moves to the next badge, or to the filter area if it was the last. |

-
 Standard and numeric badges are plain text, with no role (WCAG 1.3.1).
-
 The remove button is labelled with what it removes, like “Remove Lagos filter” (WCAG 4.1.2, 2.4.6).
-
 The label always says the status, so colour is never the only signal (WCAG 1.4.1).
-
 Labels are 4.65:1 to 6.41:1 on their fills (WCAG 1.4.3).
-
 The close icon sits in a 24px target, the minimum size (WCAG 2.5.8).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Info and relationships, 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) w3.org
- [WCAG 2.2: Use of colour, 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) w3.org
- [WCAG 2.2: Contrast (Minimum), 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) w3.org
- [WCAG 2.2: Target size (Minimum), 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) w3.org

---

## toast

**Description:** A short, temporary message that confirms an action or reports a change.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `state` | enum | true | `"info"` | `info`, `success`, `warning`, `error` | false | What the message means. Sets the icon and its colour. Error uses a status/error disc and icon/exclamation (not the Fill error icon). |
| `title` | string | false |  |  | false | Optional. A few words. Leave it out for a one-line message. |
| `message` | string | true |  |  | false | One or two sentences. For problems, say what to do next. |
| `role` | enum | true |  | `status`, `alert` | true | alert for error and warning; status for info and success |

#### Canonical HTML Template (`toast.html`)

```html
<!--
  NDS Toast — canonical markup contract.
  state: info | success | warning | error
  role="alert" for error and warning; role="status" for info and success.
  Start with nds-sr-only state words when there is no title.
  Status icons: Fill shapes (info, success, warning). Error: status/error disc + icon/exclamation (text/white).
-->

<!-- @example success -->
<div class="nds-toast nds-toast--success" role="status">
  <div class="nds-toast__inner">
    <div class="nds-toast__leading">
      <svg class="nds-toast__status-icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-success"></use>
      </svg>
    </div>
    <div class="nds-toast__content">
      <p class="nds-toast__title">{{title}}</p>
      <p class="nds-toast__message">{{message}}</p>
    </div>
    <button type="button" class="nds-toast__close" aria-label="Close notification">
      <svg class="nds-toast__icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-close"></use>
      </svg>
    </button>
  </div>
</div>
<!-- @end -->

<!-- @example success-message-only -->
<div class="nds-toast nds-toast--success" role="status">
  <div class="nds-toast__inner">
    <div class="nds-toast__leading">
      <svg class="nds-toast__status-icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-success"></use>
      </svg>
    </div>
    <div class="nds-toast__content">
      <span class="nds-sr-only">Success: </span>
      <p class="nds-toast__message">{{message}}</p>
    </div>
    <button type="button" class="nds-toast__close" aria-label="Close notification">
      <svg class="nds-toast__icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-close"></use>
      </svg>
    </button>
  </div>
</div>
<!-- @end -->

<!-- @example info -->
<div class="nds-toast nds-toast--info" role="status">
  <div class="nds-toast__inner">
    <div class="nds-toast__leading">
      <svg class="nds-toast__status-icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-info"></use>
      </svg>
    </div>
    <div class="nds-toast__content">
      <p class="nds-toast__title">{{title}}</p>
      <p class="nds-toast__message">{{message}}</p>
    </div>
    <button type="button" class="nds-toast__close" aria-label="Close notification">
      <svg class="nds-toast__icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-close"></use>
      </svg>
    </button>
  </div>
</div>
<!-- @end -->

<!-- @example warning -->
<div class="nds-toast nds-toast--warning" role="alert">
  <div class="nds-toast__inner">
    <div class="nds-toast__leading">
      <svg class="nds-toast__status-icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-warning"></use>
      </svg>
    </div>
    <div class="nds-toast__content">
      <p class="nds-toast__title">{{title}}</p>
      <p class="nds-toast__message">{{message}}</p>
    </div>
    <button type="button" class="nds-toast__close" aria-label="Close notification">
      <svg class="nds-toast__icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-close"></use>
      </svg>
    </button>
  </div>
</div>
<!-- @end -->

<!-- @example error -->
<div class="nds-toast nds-toast--error" role="alert">
  <div class="nds-toast__inner">
    <div class="nds-toast__leading">
      <span class="nds-toast__status-icon" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" focusable="false" aria-hidden="true">
          <path d="M10 5.5v5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <circle cx="10" cy="14.5" r="1" fill="currentColor"/>
        </svg>
      </span>
    </div>
    <div class="nds-toast__content">
      <p class="nds-toast__title">{{title}}</p>
      <p class="nds-toast__message">{{message}}</p>
    </div>
    <button type="button" class="nds-toast__close" aria-label="Close notification">
      <svg class="nds-toast__icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-close"></use>
      </svg>
    </button>
  </div>
</div>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (Add the Toast block, or paste this markup into the Code editor)
```html
<div class="nds-toast nds-toast--success" role="status">
  <div class="nds-toast__inner">
    <div class="nds-toast__leading">
      <svg class="nds-toast__status-icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-success">
        </use>
      </svg>
    </div>
    <div class="nds-toast__content">
      <p class="nds-toast__title">
        Changes saved
      </p>
      <p class="nds-toast__message">
        Your profile details have been updated.
      </p>
    </div>
    <button type="button" class="nds-toast__close" aria-label="Close notification">
      <svg class="nds-toast__icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-close">
        </use>
      </svg>
    </button>
  </div>
</div>
```
#### Platform: wordpress (Usage)
```html
<!-- wp:nds/toast {} -->
<div class="nds-toast nds-toast--success" role="status">
  <div class="nds-toast__inner">
    <div class="nds-toast__leading">
      <svg class="nds-toast__status-icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-success">
        </use>
      </svg>
    </div>
    <div class="nds-toast__content">
      <p class="nds-toast__title">
        Changes saved
      </p>
      <p class="nds-toast__message">
        Your profile details have been updated.
      </p>
    </div>
    <button type="button" class="nds-toast__close" aria-label="Close notification">
      <svg class="nds-toast__icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-close">
        </use>
      </svg>
    </button>
  </div>
</div>
<!-- /wp:nds/toast -->
```
#### Platform: react (Usage)
```jsx
import { Toast } from "@nigerian-design-system/react";

<Toast
  state="success"
  title="Changes saved"
  message="Your profile details have been updated."
/>
```
#### Platform: php (Usage)
```php
use NDS\Components\Toast;

echo Toast::render([
  'state' => 'success',
  'title' => 'Changes saved',
  'message' => 'Your profile details have been updated.',
]);
```

```scss
.nds-toast {
  --nds-toast-status-icon-size: var(--nds-size-icon-md);
  --nds-toast-close-icon-size: var(--nds-size-icon-md);
  --nds-toast-status-column-size: var(--nds-spacing-300);
  /* Error: span.nds-toast__status-icon + nested icon/exclamation (not Fill #nds-icon-error). */
  --nds-toast-error-disc-size: var(--nds-size-icon-sm);
  --nds-toast-error-glyph-size: var(--nds-spacing-150);

  box-sizing: border-box;
  width: 100%;
  max-width: calc(50 * var(--nds-spacing-100));
  margin: 0;
  color: var(--nds-color-text-primary);
  font-size: var(--nds-typography-body-small-size);
  line-height: var(--nds-typography-body-small-line-height);

  /* Figma: 400px row — 24px vertical padding, 12px horizontal, 12px gap, top-aligned */
  &__inner {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: var(--nds-spacing-150);
    padding: var(--nds-spacing-300) var(--nds-spacing-150);
    background: var(--nds-color-surface-canvas);
    border: var(--nds-border-width-thin) solid var(--nds-color-border-subtle);
    border-radius: var(--nds-radius-050);
    box-shadow:
      0 2px 4px -1px color-mix(in srgb, var(--nds-color-static-black) 2%, transparent),
      0 5px 13px -5px color-mix(in srgb, var(--nds-color-static-black) 5%, transparent);
  }

  /* 24px column; 20px Fill icon inset ~2px from top/start (Figma ~19.5px) */
  &__leading {
    flex-shrink: 0;
    align-self: stretch;
    display: flex;
    align-items: flex-start;
    justify-content: flex-start;
    width: var(--nds-toast-status-column-size);
    margin: 0;
    padding: 0;
  }

  &__status-icon {
    flex-shrink: 0;
    width: var(--nds-toast-status-icon-size);
    height: var(--nds-toast-status-icon-size);
    margin-block-start: var(--nds-spacing-025);
    margin-inline-start: var(--nds-spacing-025);
  }

  svg.nds-toast__status-icon {
    display: block;
    fill: currentColor;
  }

  &__content {
    flex: 1 1 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: var(--nds-spacing-050);
    min-width: 0;
    margin: 0;
    padding: 0;
  }

  &__icon {
    display: block;
    width: var(--nds-toast-close-icon-size);
    height: var(--nds-toast-close-icon-size);
    fill: currentColor;
  }

  &__title {
    margin: 0;
    padding: 0;
    width: 100%;
    font-size: var(--nds-typography-label-medium-size);
    font-weight: var(--nds-typography-label-medium-weight);
    line-height: var(--nds-typography-label-medium-line-height);
    letter-spacing: var(--nds-typography-label-medium-letter-spacing);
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

  &__close {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--nds-toast-close-icon-size);
    height: var(--nds-toast-close-icon-size);
    min-width: var(--nds-spacing-300);
    min-height: var(--nds-spacing-300);
    margin: 0;
    padding: 0;
    border: none;
    border-radius: var(--nds-radius-025);
    background: transparent;
    color: var(--nds-color-text-primary);
    cursor: pointer;
    transition: background-color var(--nds-motion-duration-normal);

    .nds-toast__icon {
      width: var(--nds-toast-close-icon-size);
      height: var(--nds-toast-close-icon-size);
    }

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

  &--info svg.nds-toast__status-icon {
    color: var(--nds-color-status-info-surface);
  }

  &--success svg.nds-toast__status-icon {
    color: var(--nds-color-status-success-surface);
  }

  &--warning svg.nds-toast__status-icon {
    color: var(--nds-color-status-warning-surface);
  }

  &--error &__status-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: var(--nds-toast-error-disc-size);
    height: var(--nds-toast-error-disc-size);
    border-radius: 50%;
    background-color: var(--nds-color-status-error-surface);
    color: var(--nds-color-text-white);

    svg {
      display: block;
      width: var(--nds-toast-error-glyph-size);
      height: var(--nds-toast-error-glyph-size);
      flex-shrink: 0;
    }
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Toast

# Toast
 A short, temporary message that confirms an action or reports a change, without taking people away
from what they’re doing.

 Updated 3 November 2026

#### Live example

 Toast
Reset

 Changes saved

 Your profile details have been updated.

 Controls
Reset

 | Property | Control | What it does |
| State | Success Select an option Info Success Warning Error | Info, success, warning or error |
| Show title | On Off | Turn off for a one-line message |
| Message | | What happened, in one or two sentences |

 \n \n \n \n
\n \n \n Changes saved\n

\n \n Your profile details have been updated.\n

\n
\n \n \n \n
\n
","lang":"html"}]},{"id":"wordpress","hint":"Usage","steps":[{"code":" \n \n \n \n \n
\n \n \n Changes saved\n

\n \n Your profile details have been updated.\n

\n
\n \n \n \n
\n
\n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { Toast } from \"@nigerian-design-system/react\";\n\n ","lang":"jsx"}]},{"id":"php","hint":"Usage","steps":[{"code":"use NDS\\Components\\Toast;\n\necho Toast::render([\n 'state' => 'success',\n 'title' => 'Changes saved',\n 'message' => 'Your profile details have been updated.',\n]);","lang":"php"}]}]"> Toast

 Copy HTML

 Add the Toast block, or paste this markup into the Code editor

 ` Changes saved Your profile details have been updated. `

 Usage

 ` Changes saved Your profile details have been updated. `

 Usage

 `import { Toast } from "@nigerian-design-system/react" ; `

 Usage

 `use NDS\Components\Toast; echo Toast::render([ 'state' => 'success' , 'title' => 'Changes saved' , 'message' => 'Your profile details have been updated.' , ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 A toast is a short message about something that just happened. It appears above the page at the top
right and people can carry on without acting on it. Four states tell people what kind of message it
is.

#### Use a toast for

- Feedback on something people just did: saved, copied, sent
- A neutral update they may want to know about
- An action that failed and can be tried again, like an upload
#### Don’t use a toast for

- Problems in a form people must fix (use an alert)
- A notice for the whole site, like planned downtime (use a banner)
- Anything people must read or act on, like payments or deadlines (use an alert or the page)

#### States
 Pick the state from what the message means, and use the same state for the same meaning across a
service.

 Service update

 Online renewals will be unavailable on Saturday.

#### Info
 A neutral update people may want to know about.

 Changes saved

 Your profile details have been updated.

#### Success
 Something people just did worked.

 Connection is slow

 Some changes may take longer to save.

#### Warning
 Something to watch that doesn’t block people.

 Upload failed

 We couldn’t upload your file. Check your connection and try again.

#### Error
 Something failed. Say what to do next.

#### Specifications
 The properties of the nds-toast component. The same in HTML, WordPress and React.

 Toast properties | Property | Type | Possible values | Description |
| state | string | info default success warning error | What the message means. Sets the icon and its colour. |
| title | string | any text | Optional. A few words. Leave it out for a one-line message. |
| message | string | any text | One or two sentences. For problems, say what to do next. |

In code, add the toast to a live region that is already on the page: `role="status"` for
 success and info, `role="alert"` for warning and error. Start the text with a visually
 hidden “Success:”, “Information:”, “Warning:” or “Error:”. The close button is a ` ` with `aria-label="Close notification"`.

#### Tokens
 Toast tokens and contrast | Part | Token | Contrast on the page |
| Container | surface/canvas · border/subtle · 1px · radius/050 | Border is decorative |
| Status icon | info · success · warning: 20px Fill /surface · error: 16px status/error/surface disc + 12px icon/exclamation (text/white) | Info 5.6:1 · Success 5.8:1 · Warning 4.9:1 · Error disc 4.9:1 · Exclamation 4.5:1 |
| Title | Label/medium · text/primary | 17.6:1 |
| Message | Body/small · text/secondary | 6.6:1 |
| Close icon (20px) | icon/close · text/primary | 17.6:1 |
| Padding · gaps | spacing/300 24px (top, bottom) · spacing/150 12px (sides, column gap) · spacing/050 4px (title to message) | — |
| Shadow | Not a style yet: y 2, blur 4, spread -1 at 2% · y 5, blur 13, spread -5 at 5% | — |

#### Use cases

#### Do

 Success:
 Your reference number has been copied.

 Confirm something people just did, in a few words.

#### Don’t

 There were 2 problems

 Enter your last name and a valid email address.

 Don’t put form errors in a toast. It disappears before people fix them. Use an alert above the form.

#### Layout
 Where a toast appears and how much room it takes.

 Top right
About 16px in from the top and right edge of the page, above the content.

 Never over the task
Don’t cover the field, link or button someone is using.

 One at a time
Show a single toast. If several things happen together, say them in one message.

 400px wide
24px padding above and below, 12px at the sides. 4px corners.

 Narrow screens
Fill the width between the 16px page margins, at the top (proposed).

#### Copywriting
 How to write toast text. Say what happened and, for problems, what to do, in plain words.

 Say what happened “Changes saved”, not “Success!”.
 Put the state in words A hidden state word or the title says it. Never rely on the icon or colour.

 Say what to do next For errors: “We couldn’t upload your file. Check your connection and try again.”

 Nothing critical Anything people must read or act on goes in an alert or on the page.

 Keep it short A title and one or two sentences. People see it for a few seconds.

 Same state, same meaning A saved record is Success everywhere in the service.

#### Examples
 Toast copywriting examples | Write | Don’t write | Why |
| Changes saved | Success! | Says what worked. |
| Your reference number has been copied | Copied to clipboard successfully | Shorter, and says what was copied. |
| We couldn’t upload your file. Check your connection and try again | Error 500 | Says what failed and what to do. |
| Connection is slow. Some changes may take longer to save | Network issue detected | Plain words, and what it means for people. |
| Online renewals will be unavailable on Saturday | Scheduled maintenance | Says what and when. |

#### Accessibility
 A toast appears without people asking for it, so it is announced and never takes focus.

 Keyboard interaction for toasts | Key | What it does |
| Tab | Reaches the close button in reading order. The toast itself isn’t a Tab stop. |
| Shift + Tab | Moves back. |
| Enter or Space | Closes the toast. |

-
 The state is in the words: a hidden “Success:”, “Information:”, “Warning:” or “Error:” starts the text (WCAG 1.4.1).
-
 Toasts are announced with role="status" (success, info) or role="alert" (warning, error) (WCAG 4.1.3).
-
 A toast never moves focus and never covers what people are using (WCAG 2.4.11).
-
 The close button has at least a 24 × 24 click area (WCAG 2.5.8). Warnings and errors never close on their own (WCAG 2.2.1).
-
 Title 17.6:1 and message 6.6:1 on the toast. Every status icon is 3:1 or more (WCAG 1.4.3, 1.4.11).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Status messages, 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) w3.org
- [WCAG 2.2: Use of colour, 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) w3.org
- [WCAG 2.2: Focus not obscured (Minimum), 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) w3.org

---

## modal

**Description:** A panel over a dimmed page for one focused task: a decision people must make, or a notice they must see.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `type` | enum | true | `"dialog"` | `dialog`, `alert` | false | Dialog asks for a decision and has footer buttons. Alert gives a notice. |
| `title` | string | false |  |  | false | Names the modal. Shown in the header. |
| `showTitle` | boolean | false | `true` |  | false | Off when the content speaks for itself. Then give the modal an aria-label. |
| `showCancel` | boolean | false | `true` |  | false | Dialog only. Shows Cancel next to the main action. |
| `confirmLabel` | string | false | `"Agree"` |  | false | The main action, for example Submit. Never OK. |
| `cancelLabel` | string | false | `"Disagree"` |  | false | Dialog only. The secondary action. |
| `ariaLabel` | string | false |  |  | true | Names the modal when showTitle is false. |

#### Canonical HTML Template (`modal.html`)

```html
<!--
  NDS Modal — canonical markup contract.
  Use the native <dialog> element with showModal(). While open, mark the page inert.
  type: dialog (footer actions) | alert (notice, dismiss only)
  Icon sprite: close button uses #nds-icon-close.
-->

<!-- @example dialog-default -->
<div class="nds-modal-host{{hostModifierClasses}}">
  <div class="nds-modal-scrim" aria-hidden="true"></div>
  <dialog
    class="nds-modal nds-modal--dialog{{dialogModifierClasses}}"
    open
    {{labelledByAttr}}{{ariaLabelAttr}}
    aria-modal="true"
  >
    <div class="nds-modal__panel">
      <header class="nds-modal__header">
        {{titleRow}}
        <button type="button" class="nds-modal__close" aria-label="Close">
          <svg class="nds-modal__close-icon" width="20" height="20" focusable="false" aria-hidden="true">
            <use href="#nds-icon-close"></use>
          </svg>
        </button>
      </header>
      <div class="nds-modal__body">
        <div class="nds-modal__content">
          {{bodyBlock}}
        </div>
      </div>
      <footer class="nds-modal__footer">
        <div class="nds-modal__footer-actions">
          {{cancelButton}}
          {{confirmButton}}
        </div>
      </footer>
    </div>
  </dialog>
</div>
<!-- @end -->

<!-- @example dialog-mobile -->
<div class="nds-modal-host nds-modal-host--mobile{{hostModifierClasses}}">
  <div class="nds-modal-scrim" aria-hidden="true"></div>
  <dialog
    class="nds-modal nds-modal--dialog{{dialogModifierClasses}}"
    open
    {{labelledByAttr}}{{ariaLabelAttr}}
    aria-modal="true"
  >
    <div class="nds-modal__panel">
      <header class="nds-modal__header">
        {{titleRow}}
        <button type="button" class="nds-modal__close" aria-label="Close">
          <svg class="nds-modal__close-icon" width="20" height="20" focusable="false" aria-hidden="true">
            <use href="#nds-icon-close"></use>
          </svg>
        </button>
      </header>
      <div class="nds-modal__body">
        <div class="nds-modal__content">
          {{bodyBlock}}
        </div>
      </div>
      <footer class="nds-modal__footer">
        <div class="nds-modal__footer-actions">
          {{cancelButton}}
          {{confirmButton}}
        </div>
      </footer>
    </div>
  </dialog>
</div>
<!-- @end -->

<!-- @example alert-default -->
<div class="nds-modal-host{{hostModifierClasses}}">
  <div class="nds-modal-scrim" aria-hidden="true"></div>
  <dialog
    class="nds-modal nds-modal--alert{{dialogModifierClasses}}"
    open
    {{labelledByAttr}}{{ariaLabelAttr}}
    aria-modal="true"
  >
    <div class="nds-modal__panel">
      <header class="nds-modal__header">
        {{titleRow}}
        <button type="button" class="nds-modal__close" aria-label="Close">
          <svg class="nds-modal__close-icon" width="20" height="20" focusable="false" aria-hidden="true">
            <use href="#nds-icon-close"></use>
          </svg>
        </button>
      </header>
      <div class="nds-modal__body">
        <div class="nds-modal__content">
          {{bodyBlock}}
        </div>
      </div>
    </div>
  </dialog>
</div>
<!-- @end -->

<!-- @example alert-no-title -->
<div class="nds-modal-host{{hostModifierClasses}}">
  <div class="nds-modal-scrim" aria-hidden="true"></div>
  <dialog
    class="nds-modal nds-modal--alert{{dialogModifierClasses}}"
    open
    {{labelledByAttr}}{{ariaLabelAttr}}
    aria-modal="true"
  >
    <div class="nds-modal__panel">
      <header class="nds-modal__header nds-modal__header--titleless">
        <button type="button" class="nds-modal__close" aria-label="Close">
          <svg class="nds-modal__close-icon" width="20" height="20" focusable="false" aria-hidden="true">
            <use href="#nds-icon-close"></use>
          </svg>
        </button>
      </header>
      <div class="nds-modal__body">
        <div class="nds-modal__content">
          {{bodyBlock}}
        </div>
      </div>
    </div>
  </dialog>
</div>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (Copy and paste)
```html
<div class="nds-modal-host">
  <div class="nds-modal-scrim" aria-hidden="true"></div>
  <dialog
    class="nds-modal nds-modal--dialog"
    open
     aria-labelledby="modal-demo-title"
    aria-modal="true"
  >
    <div class="nds-modal__panel">
      <header class="nds-modal__header">
        <div class="nds-modal__title-row"><h2 class="nds-modal__title" id="modal-demo-title">Submit your application?</h2></div>
        <button type="button" class="nds-modal__close" aria-label="Close">
          <svg class="nds-modal__close-icon" width="20" height="20" focusable="false" aria-hidden="true">
            <use href="#nds-icon-close"></use>
          </svg>
        </button>
      </header>
      <div class="nds-modal__body">
        <div class="nds-modal__content">
          <div class="nds-modal__slot">
            <div class="nds-checkbox">
          <input class="nds-checkbox__input" type="checkbox" id="modal-demo-confirm" name="modal-demo-confirm" value="1" />
          <label class="nds-checkbox__label" for="modal-demo-confirm">
            <span class="nds-checkbox__control" aria-hidden="true"></span>
            <span class="nds-checkbox__text">I confirm the details are correct</span>
          </label>
        </div>
          </div>
        </div>
      </div>
      <footer class="nds-modal__footer">
        <div class="nds-modal__footer-actions">
          <button type="button" class="nds-button nds-button--tertiary nds-button--sm">Disagree</button>
          <button type="button" class="nds-button nds-button--primary nds-button--sm">Agree</button>
        </div>
      </footer>
    </div>
  </dialog>
</div>
```
#### Platform: wordpress (Wire with your theme or block — the Kit does not ship a modal block yet.)
```html
<!-- wp:html -->
<div class="nds-modal-host">
  <div class="nds-modal-scrim" aria-hidden="true"></div>
  <dialog
    class="nds-modal nds-modal--dialog"
    open
     aria-labelledby="modal-demo-title"
    aria-modal="true"
  >
    <div class="nds-modal__panel">
      <header class="nds-modal__header">
        <div class="nds-modal__title-row"><h2 class="nds-modal__title" id="modal-demo-title">Submit your application?</h2></div>
        <button type="button" class="nds-modal__close" aria-label="Close">
          <svg class="nds-modal__close-icon" width="20" height="20" focusable="false" aria-hidden="true">
            <use href="#nds-icon-close"></use>
          </svg>
        </button>
      </header>
      <div class="nds-modal__body">
        <div class="nds-modal__content">
          <div class="nds-modal__slot">
            <div class="nds-checkbox">
          <input class="nds-checkbox__input" type="checkbox" id="modal-demo-confirm" name="modal-demo-confirm" value="1" />
          <label class="nds-checkbox__label" for="modal-demo-confirm">
            <span class="nds-checkbox__control" aria-hidden="true"></span>
            <span class="nds-checkbox__text">I confirm the details are correct</span>
          </label>
        </div>
          </div>
        </div>
      </div>
      <footer class="nds-modal__footer">
        <div class="nds-modal__footer-actions">
          <button type="button" class="nds-button nds-button--tertiary nds-button--sm">Disagree</button>
          <button type="button" class="nds-button nds-button--primary nds-button--sm">Agree</button>
        </div>
      </footer>
    </div>
  </dialog>
</div>
<!-- /wp:html -->
```
#### Platform: react (Use the native dialog ref with showModal(). Mark the page inert while open.)
```jsx
import { Modal } from "@nigerian-design-system/react";

<Modal
  type="dialog"
  title="Submit your application?"
  showTitle={true}
  confirmLabel="Agree"
  showCancel={true}
>
  {/* Your content */}
</Modal>
```

```scss
.nds-modal-host {
  position: relative;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: calc(24 * var(--nds-spacing-100));
  padding: var(--nds-spacing-200);
}

/* Docs and Figma previews: panel only on a light stage — no scrim or viewport chrome. */
.nds-modal-host--preview {
  min-height: 0;
  padding: 0;

  .nds-modal-scrim {
    display: none;
  }

  .nds-modal {
    width: 100%;
    max-width: calc(51.75 * var(--nds-spacing-100));
  }

  &.nds-modal-host--mobile .nds-modal {
    max-width: calc(37.5 * var(--nds-spacing-100));
  }

  .nds-modal__panel {
    width: 100%;
  }
}

.nds-modal-scrim {
  position: absolute;
  inset: 0;
  background-color: color-mix(in srgb, var(--nds-color-static-black) 50%, transparent);
  pointer-events: none;
}

.nds-modal {
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  width: auto;
  max-width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;

  &::backdrop {
    display: none;
  }
}

.nds-modal__panel {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: calc(51.75 * var(--nds-spacing-100));
  max-width: 100%;
  overflow: hidden;
  border: var(--nds-border-width-thin) solid var(--nds-color-border-subtle);
  border-radius: var(--nds-radius-100);
  background-color: var(--nds-color-surface-canvas);
}

.nds-modal-host--mobile .nds-modal__panel {
  width: calc(37.5 * var(--nds-spacing-100));
}

.nds-modal__header {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: var(--nds-spacing-300);
  padding: var(--nds-spacing-200) var(--nds-spacing-100) var(--nds-spacing-150)
    var(--nds-spacing-200);
}

.nds-modal__header--titleless {
  justify-content: flex-end;
  padding-block-end: var(--nds-spacing-100);
}

.nds-modal__title-row {
  flex: 1 1 auto;
  min-width: 0;
}

.nds-modal__title {
  margin: 0;
  color: var(--nds-color-text-primary);
  font-size: var(--nds-typography-title-medium-size);
  font-weight: var(--nds-typography-title-medium-weight);
  line-height: var(--nds-typography-title-medium-line-height);
  letter-spacing: var(--nds-typography-title-medium-letter-spacing);
}

.nds-modal__close {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: var(--nds-spacing-300);
  height: var(--nds-spacing-300);
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--nds-radius-050);
  background: transparent;
  color: var(--nds-color-text-primary);
  cursor: pointer;
}

.nds-modal__close-icon {
  width: var(--nds-size-icon-md);
  height: var(--nds-size-icon-md);
  fill: currentColor;
}

.nds-modal__body {
  box-sizing: border-box;
  align-self: stretch;
  padding-inline: var(--nds-spacing-200);
  overflow: hidden;
}

.nds-modal--alert .nds-modal__body {
  padding-block-end: var(--nds-spacing-200);
}

.nds-modal__content {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  align-self: stretch;
  overflow: hidden;
}

.nds-modal__slot {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  align-self: stretch;
  gap: calc(1.25 * var(--nds-spacing-100));
}

.nds-modal__slot .nds-checkbox__label {
  color: var(--nds-color-text-secondary);
  font-size: var(--nds-typography-body-small-size);
  font-weight: var(--nds-typography-body-small-weight);
  line-height: var(--nds-typography-body-small-line-height);
  letter-spacing: var(--nds-typography-body-small-letter-spacing);
}

.nds-modal__text {
  align-self: stretch;
  margin: 0;
  color: var(--nds-color-text-secondary);
  font-size: var(--nds-typography-body-small-size);
  font-weight: var(--nds-typography-body-small-weight);
  line-height: var(--nds-typography-body-small-line-height);
  letter-spacing: var(--nds-typography-body-small-letter-spacing);
}

.nds-modal__media {
  width: 100%;
  aspect-ratio: 1;
  border-radius: var(--nds-radius-050);
  background-color: var(--nds-color-surface-muted);
}

.nds-modal__footer {
  padding: var(--nds-spacing-200);
}

.nds-modal__footer-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  justify-content: flex-end;
  gap: var(--nds-spacing-200);
}

.nds-modal-host--mobile .nds-modal__footer-actions {
  flex-direction: row;
  justify-content: stretch;
  width: 100%;
}

.nds-modal-host--mobile .nds-modal__footer-actions .nds-button {
  flex: 1 1 calc(50% - var(--nds-spacing-050));
  min-width: 0;
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Modal

# Modal
 A panel over a dimmed page for one focused task: a decision people must make, or a notice they must
see.

 Updated 24 November 2026

#### Live example

 Modal
Reset

#### Submit your application?

 Check your details before you continue. You cannot change them after you submit.

 I confirm the details are correct

 Disagree
 Agree

 Controls
Reset

 | Property | Control | What it does |
| Type | Dialog Select an option Dialog Alert | Dialog asks for a decision. Alert gives a notice. |
| Screen | Desktop Select an option Desktop Mobile | 414 wide on desktop, 300 on mobile |
| Title | | Names the modal. Shown in the header. |
| Show title | On Off | Off when the content speaks for itself. |
| Cancel button | On Off | Dialog only. Shows Cancel next to the main action. |

 \n
\n \n \n \n
#### Submit your application?

\n \n \n \n \n \n \n \n \n \n \n \n I confirm the details are correct \n \n
\n
\n
\n
\n \n \n Disagree \n Agree \n
\n \n
\n \n
","lang":"html"}]},{"id":"wordpress","hint":"Wire with your theme or block — the Kit does not ship a modal block yet.","steps":[{"code":" \n \n
\n \n \n \n
#### Submit your application?

\n \n \n \n \n \n \n \n \n \n \n \n I confirm the details are correct \n \n
\n
\n
\n
\n \n \n Disagree \n Agree \n
\n \n
\n \n
\n ","lang":"html"}]},{"id":"react","hint":"Use the native dialog ref with showModal(). Mark the page inert while open.","steps":[{"code":"import { Modal } from \"@nigerian-design-system/react\";\n\n \n {/* Your content */}\n ","lang":"jsx"}]}]"> Modal

 Copy HTML

 Copy and paste

 ` Submit your application? I confirm the details are correct Disagree Agree `

 Wire with your theme or block — the Kit does not ship a modal block yet.

 ` Submit your application? I confirm the details are correct Disagree Agree `

 Use the native dialog ref with showModal(). Mark the page inert while open.

 `import { Modal } from "@nigerian-design-system/react" ; {/* Your content */} `

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 A modal takes focus to show content worth leaving the page for. Use it sparingly and keep it short.

#### Use a modal for

- A decision that needs an answer, such as confirming a submission
- A notice people must see, such as a changed deadline
- Short terms people must read before they continue
#### Don’t use a modal for

- Feedback after an action, like “saved”. Use a toast
- Marketing, newsletter sign-ups or surveys
- Long forms, or content that needs scrolling

#### Variants and states
 Dialog and Alert types, with desktop and mobile widths.

#### Submit your application?

 Check your details before you continue. You cannot change them after you submit.

 I confirm the details are correct

 Disagree
 Agree

#### Dialog
 A decision people must make. Confirm, and an optional Cancel, in the footer.

#### Terms of service

 By continuing you confirm that the information you gave is correct and complete. Giving false information is an offence under the law.

 We use your details only to process this application and to contact you about it. We do not share them with other organisations unless the law requires it.

 You can ask to see or correct your details at any time by contacting the office. Corrections take up to five working days.

 Fees are not refundable once the application has been processed. Keep your receipt and reference number safe, because you will need them for any follow-up.

 If you close this window now, nothing is saved and you will start again the next time you apply.

 Read the full terms on the services page before you continue. If something is unclear, call the helpline or visit an office before you submit.

 Disagree
 Agree

#### Dialog · long content
 The panel grows with its content. Scrolling isn’t designed yet, so keep it short.

#### Application received

 Your application has been received. We will send a confirmation to your email address.

#### Alert
 A notice people only need to know. A message and the dismiss button. No footer.

#### Alert · title off
 When the content speaks for itself, such as an image. Name it with aria-label.

#### Submit your application?

 Check your details before you continue. You cannot change them after you submit.

 I confirm the details are correct

 Disagree
 Agree

#### Mobile · Dialog
 300 wide. The footer buttons fill the width.

#### Mobile · Alert · title off
 300 wide. The dismiss button stays on the right.

#### Specifications
 The properties of the nds-modal component. The same in HTML, WordPress and React.

 Modal properties | Property | Type | Possible values | Description |
| type | string | dialog default alert | Dialog asks for a decision and has footer buttons. Alert gives a notice. |
| title | string | any text | Names the modal. Shown in the header. |
| showTitle | boolean | true, false | Off when the content speaks for itself. Then give the modal an aria-label. |
| showCancel | boolean | true, false | Dialog only. Shows Cancel next to the main action. |
| confirmLabel | string | any text | The main action, for example Submit. Never OK. |
| onClose | function | — | Runs on the dismiss button, Escape and Cancel. Escape never confirms. |

Use the native ` ` element with `showModal()`. While the modal is
 open, mark the rest of the page `inert`.

#### Tokens
 Modal tokens and contrast | Part | Token | Contrast on the page |
| Panel | surface/canvas · border/subtle · 1px · radius/100 | 414 wide on web, 300 on mobile |
| Title | text/primary · Title/medium | 17.63:1 on surface/canvas |
| Body text | text/secondary | 6.57:1 on surface/canvas |
| Spacing | spacing/200 · spacing/150 · spacing/100 · spacing/300 | Header, body and footer padding, and the gap between buttons |
| Focus ring | border/focus | 2.95:1, just under 3:1. The token needs darkening |
| Scrim (proposed) | Black at 50% | Not built yet. Needs a new overlay token |

#### Use cases

#### Do

#### Submit your application?

 Check your details before you continue. You cannot change them after you submit.

 I confirm the details are correct

 Cancel
 Submit

 Name the choice: “Submit” and “Cancel”, not “OK” and “No”. Return focus to the button that opened the modal.

#### Don’t

#### Application received

 Your application has been received. We will send a confirmation to your email address.

 Don’t open a modal from a modal, or use one for marketing. One layer at a time, only for what matters now.

#### Layout
 Where the modal sits and how much room it takes.

 Centred over a dimmed page Uses a scrim. The rest of the page is inert while the modal is open.

 414 wide on web, 300 on mobile Height grows with content. Keep it short — scrolling is not designed yet.

 Footer buttons on the right On mobile they fill the width.

 One at a time Do not open a modal from a modal.

 Keep it short Long content belongs on a page, not in a modal.

#### Copywriting
 How to write the title, content and buttons.

 The title asks or tells “Submit your application?” or “Deadline changed”.

 Name the action “Submit” and “Cancel”, not “OK” and “No”.

 Say what happens next “You cannot change your details after you submit.”

 Sentence case “Reject request”, not “Reject Request”.
 One message One question or one notice per modal.
 Say if a box must be ticked If people must tick a box to continue, say so in the text.

 Modal copy examples | Write | Don’t write | Why |
| Submit your application? | Are you sure? | Says what will happen. |
| Submit | OK | Names the action. |
| Cancel | No | Clear about what it does. |
| Deadline changed | Important notice! | Plain words, no shouting. |
| Reject request | Reject Request | Sentence case. |
#### Accessibility
 Focus moves in when the modal opens. The page behind is inert until it closes.

 Keyboard interaction for modals | Key | What it does |
| Tab | Moves focus to the next control inside the panel. Wrap at the end. |
| Shift + Tab | Moves focus to the previous control. Wrap at the start. |
| Enter or Space | Activates the focused button. |
| Escape | Closes the modal. Always cancels — never confirms. |

-
 When the modal opens, focus moves inside. When it closes, focus returns to what opened it.
-
 While open, the page behind is inert: unreachable by keyboard, pointer, touch or screen readers.
-
 With a visible title, link it with aria-labelledby. With title off, use aria-label on the dialog.
-
 The dismiss control is a button with aria-label="Close". Every modal has one.
-
 Dialogs do not close when people click the scrim. Alerts may close from the scrim when nothing is lost.
-
 Every interactive control shows a visible focus ring. Never remove it.
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [Dialog (Modal) pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) w3.org
- [Alert and message dialogs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/) w3.org
- [Understanding 2.4.3 Focus Order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html) w3.org
- [Toast, for messages that need no response](/components/toast/) This site

---

