# NDS Components: Forms, Inputs & Validation

Canonical markup contracts (`@nigerian-design-system/templates` v1.2.0), component specs (`@nigerian-design-system/component-spec` v1.2.0), multi-platform code examples (HTML, WordPress, React, PHP), token pairings, layout rules, and accessibility requirements.

**Included:** `form-field`, `text-input`, `textarea`, `select`, `combo-box`, `checkbox`, `radio`, `toggle`, `search-field`, `input-group`, `date-input`, `file-upload`, `error-summary`

---

## Form Field (Shared Label / Hint / Error / Legend Anatomy)

- [Components](/components/)
- Form field

# Form field
 The parts around every question: a label, an optional hint, an error message after a failed
submit, and a legend for groups. They look and behave the same on every field.

 Updated 3 November 2026

### Live example

 Form field

 First name
 *

 As it appears on your ID

 Controls
Reset

 | Property | Control | What it does |
| Label | | What to enter, in a few words |
| Required | On Off | Adds a red *. Off shows “(optional)” |
| Hint | | Help most people need to answer |

 \n \n \n First name\n \n \n *\n \n
\n \n \n
\n \n As it appears on your ID\n

\n
","lang":"html"}]},{"id":"wordpress","hint":"WordPress","steps":[{"code":" \n \n \n \n First name\n \n \n *\n \n
\n \n \n
\n \n As it appears on your ID\n

\n
\n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"// Import the component\nimport { TextInput } from \"@nigerian-design-system/react\";\n// Use it\n ","lang":"jsx"}]},{"id":"php","hint":"Usage","steps":[{"code":"// Import the component\nuse NDS\\Components\\TextInput;\n// Use it\necho TextInput::render([\n 'label' => 'First name',\n 'hint' => 'As it appears on your ID',\n 'required' => true,\n]);","lang":"php"}]}]"> Form field

 Copy HTML

 Usage

 ` First name * As it appears on your ID `

 WordPress

 ` First name * As it appears on your ID `

 Usage

 `// Import the component import { TextInput } from "@nigerian-design-system/react" ; // Use it `

 Usage

 `// Import the component use NDS\Components\TextInput; // Use it echo TextInput::render([ 'label' => 'First name' , 'hint' => 'As it appears on your ID' , 'required' => true, ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

### Overview
 Every question has a label. Add a hint only when most people need help, and show an error only
after a submit fails: it takes the hint’s place, below the control.

### Use these parts for

- A label on every field, always visible
- A hint with a format, where to find a number, or why we ask
- A legend that asks the question for a group
### Don’t use

- Placeholder text instead of a label
- Errors before people have answered
- A legend for a single field (its label does that)

### Parts
 Each part is its own component. The field components already include them.

 First name
 *

### Label
 Says what to enter. A red * when required, or “(optional)”.

 As it appears on your ID

### Hint
 Help most people need. Body/small in text/secondary.

 Error: Enter your first name

### Error message
 Icon and text in status/error/surface. Takes the hint’s place.

 How would you like to be contacted?
 *

### Legend
 The question for a group. Headline/small when it is the page’s only question.

### Specifications
 The properties every field shares. The same in HTML, WordPress and React.

 Form field properties | Property | Type | Possible values | Description |
| label | string | any text | Required. What to enter, in a few words. No colon. |
| required | boolean | true default false | Adds a red * (hidden from screen readers) and the required attribute. False shows “(optional)”. |
| hint | string | any text | Optional. Linked to the field with aria-describedby . |
| error | string | any text | Shown after a failed submit, in place of the hint. Adds aria-invalid and a hidden “Error:”. |

In code, the label’s `for` matches the input’s `id`. The input gets `aria-describedby` with the hint and error ids, and `aria-invalid="true"`
in an error. For groups, use a ` ` with a ` `
and put the ids on the fieldset.

### Tokens
 Form field tokens and contrast | Part | Token | Contrast on the page |
| Label | Body/medium-emphasized · text/secondary | 6.6:1 |
| Required * | status/error/surface, 4px after the label (spacing/050). Hidden from screen readers | 4.9:1 |
| “(optional)” | Body/medium · text/secondary | 6.6:1 |
| Hint | Body/small · text/secondary | 6.6:1 |
| Error message | icon/error 20px · Body/small-emphasized · status/error/surface | 4.9:1 |
| Legend | Title/small · text/primary (Headline/small as a page heading) | 17.6:1 |
| Spacing | spacing/100 8px inside a field · spacing/300 24px in a fieldset · spacing/400 32px between fields | — |

### Use cases

### Do

 First name
 *

 As it appears on your ID

 Keep the label above the field, and add a hint only when people need it.

### Don’t

 First name
 *
 (optional)

 Don’t show * and “(optional)” on the same field. Required gets *, optional says so.

### Layout
 How the parts sit around a field.

 Label, control, message
The order never changes. The hint or the error sits below the control.

 8px inside a field
spacing/100 between the label, the control and the hint or error.

 32px between fields
spacing/400 between questions; 24px (spacing/300) inside a fieldset.

 Required note
“Fields marked * are required” under the heading of any form with required fields.

 16px typed text
Body/medium in fields on every screen, so phones don’t zoom in. Hints and errors are 14px.

### Copywriting
 How to write labels, hints and errors.

 Short labels “First name”, not “Please enter your first name:”.
 No colons Labels don’t end with a colon.
 Hints help, not repeat A format or where to find a number, not the label again.

 Errors say how to fix “Enter your first name”, not “This field is required”.

 Required or optional Required gets *, optional says “(optional)”. Never both.

 Same words in the summary The error under the field matches the error summary.

### Examples
 Form field copywriting examples | Write | Don’t write | Why |
| First name | Please enter your first name: | Short, no colon. |
| Like 0803 123 4567 | Enter your phone number | Shows the format, not the label again. |
| Enter your first name | This field is required | Says how to fix it. |
| Email address (optional) | Email address * (optional) | Never both. |
| Date of birth must be in the past | Invalid date | Says what is wrong. |

### Accessibility
 Every visible relationship has one in code too, so screen reader users don’t lose it.

 Keyboard interaction for form fields | Key | What it does |
| Tab | Moves to the field. Labels and legends aren’t Tab stops. |
| Shift + Tab | Moves back. |
| Click a label | Moves focus to its field, or ticks a checkbox or radio. |

-
 The label’s for matches the input’s id, and its visible text is the accessible name (WCAG 1.3.1, 2.5.3).
-
 The hint and error are linked with aria-describedby (WCAG 1.3.1, 3.3.2).
-
 Errors start with a hidden “Error:”, set aria-invalid, and use an icon and text (WCAG 3.3.1, 1.4.1).
-
 The * is hidden from screen readers; the input has the required attribute (WCAG 3.3.2).
-
 Label and hint 6.6:1, error 4.9:1, legend 17.6:1 (WCAG 1.4.3).
### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

### References

- [WCAG 2.2: Info and relationships, 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) w3.org
- [WCAG 2.2: Labels or instructions, 3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) w3.org
- [WCAG 2.2: Error identification, 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) w3.org
- [NDS Error summary](/components/error-summary/) This site

---

## text-input

**Description:** Single-line text field with label, optional hint, phone prefix, search affordance, and error message.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `fieldType` | enum | false | `"text"` | `text`, `phone`, `search` | false | Text for most answers. Phone shows a fixed +234 prefix. Search has no visible label. |
| `label` | string | true |  |  | false | Visible field label; associated with the input via for/id |
| `inputId` | string | true |  |  | false | Stable id linking label and control |
| `name` | string | true |  |  | false | Form name attribute |
| `value` | string | false | `""` |  | false | Current value |
| `placeholder` | string | false | `""` |  | false | Placeholder text when empty |
| `hint` | string | false | `""` |  | false | Supporting hint below the control |
| `errorMessage` | string | false | `""` |  | false | When set, field is in error state with aria-invalid |
| `disabled` | boolean | false | `false` |  | false | Native disabled state |
| `required` | boolean | false | `false` |  | false | Required field; shows asterisk in label row |
| `optional` | boolean | false | `false` |  | false | Optional field; shows (optional) in label row |
| `autocomplete` | string | false | `""` |  | false | Autocomplete token when needed |
| `type` | enum | false | `"text"` | `text`, `email`, `tel`, `password`, `number`, `search`, `url` | false | Native input type (text fields only; phone and search use dedicated examples) |

#### Canonical HTML Template (`text-input.html`)

```html
<!--
  NDS Text input — canonical markup contract.
  Wrap label, optional hint, control, and optional error in .nds-text-input.
  Use aria-describedby for hint and/or error; aria-invalid="true" when in error.
  Error text uses role="alert" and replaces the hint in the accessibility tree when both exist.
  Phone fields use .nds-text-input--phone with a visible +234 prefix (not part of the value).
  Search fields use .nds-text-input--search with no visible label; set aria-label on the input.
-->

<!-- @example default -->
<div class="nds-text-input">
  <div class="nds-text-input__label-row">
    <label class="nds-text-input__label" for="{{inputId}}">{{label}}</label>
  </div>
  <div class="nds-text-input__control-wrap">
    <input
      class="nds-text-input__control"
      type="{{type}}"
      id="{{inputId}}"
      name="{{name}}"{{valueAttr}}{{placeholderAttr}}{{autocompleteAttr}}{{requiredAttr}}{{disabledAttr}}
    />
  </div>
</div>
<!-- @end -->

<!-- @example required -->
<div class="nds-text-input">
  <div class="nds-text-input__label-row">
    <label class="nds-text-input__label" for="{{inputId}}">{{label}}</label>
    <span class="nds-text-input__required" aria-hidden="true">*</span>
  </div>
  <div class="nds-text-input__control-wrap">
    <input
      class="nds-text-input__control"
      type="{{type}}"
      id="{{inputId}}"
      name="{{name}}"{{valueAttr}}{{placeholderAttr}}{{autocompleteAttr}}{{requiredAttr}}{{disabledAttr}}
    />
  </div>
</div>
<!-- @end -->

<!-- @example optional -->
<div class="nds-text-input">
  <div class="nds-text-input__label-row">
    <label class="nds-text-input__label" for="{{inputId}}">{{label}}</label>
    <span class="nds-text-input__optional">(optional)</span>
  </div>
  <div class="nds-text-input__control-wrap">
    <input
      class="nds-text-input__control"
      type="{{type}}"
      id="{{inputId}}"
      name="{{name}}"{{valueAttr}}{{placeholderAttr}}{{autocompleteAttr}}{{disabledAttr}}
    />
  </div>
</div>
<!-- @end -->

<!-- @example with-hint -->
<div class="nds-text-input">
  <div class="nds-text-input__label-row">
    <label class="nds-text-input__label" for="{{inputId}}">{{label}}</label>{{requiredMarker}}
  </div>
  <div class="nds-text-input__control-wrap">
    <input
      class="nds-text-input__control"
      type="{{type}}"
      id="{{inputId}}"
      name="{{name}}"
      aria-describedby="{{hintId}}"{{valueAttr}}{{placeholderAttr}}{{autocompleteAttr}}{{requiredAttr}}{{disabledAttr}}
    />
  </div>
  <p class="nds-text-input__hint" id="{{hintId}}">{{hint}}</p>
</div>
<!-- @end -->

<!-- @example with-placeholder -->
<div class="nds-text-input">
  <div class="nds-text-input__label-row">
    <label class="nds-text-input__label" for="{{inputId}}">{{label}}</label>
  </div>
  <div class="nds-text-input__control-wrap">
    <input
      class="nds-text-input__control"
      type="{{type}}"
      id="{{inputId}}"
      name="{{name}}"{{placeholderAttr}}{{autocompleteAttr}}{{requiredAttr}}{{disabledAttr}}
    />
  </div>
</div>
<!-- @end -->

<!-- @example with-value -->
<div class="nds-text-input">
  <div class="nds-text-input__label-row">
    <label class="nds-text-input__label" for="{{inputId}}">{{label}}</label>
  </div>
  <div class="nds-text-input__control-wrap">
    <input
      class="nds-text-input__control"
      type="{{type}}"
      id="{{inputId}}"
      name="{{name}}"{{valueAttr}}{{autocompleteAttr}}{{requiredAttr}}{{disabledAttr}}
    />
  </div>
</div>
<!-- @end -->

<!-- @example phone -->
<div class="nds-text-input nds-text-input--phone">
  <div class="nds-text-input__label-row">
    <label class="nds-text-input__label" for="{{inputId}}">{{label}}</label>{{requiredMarker}}
  </div>
  <div class="nds-text-input__control-wrap">
    <span class="nds-text-input__prefix" aria-hidden="true">+234</span>
    <input
      class="nds-text-input__control"
      type="tel"
      id="{{inputId}}"
      name="{{name}}"
      inputmode="numeric"
      autocomplete="tel-national"{{valueAttr}}{{ariaDescribedbyAttr}}{{requiredAttr}}{{disabledAttr}}
    />
  </div>{{hintBlock}}
</div>
<!-- @end -->

<!-- @example without-label -->
<div class="nds-text-input">
  <div class="nds-text-input__control-wrap">
    <input
      class="nds-text-input__control"
      type="{{type}}"
      id="{{inputId}}"
      name="{{name}}"{{placeholderAttr}}{{disabledAttr}}
    />
  </div>
</div>
<!-- @end -->

<!-- @example search -->
<form class="nds-text-input nds-text-input--search" role="search" action="/search" method="get">
  <label class="nds-text-input__label nds-sr-only" for="{{inputId}}">{{searchLabel}}</label>
  <div class="nds-text-input__control-wrap">
    <input
      class="nds-text-input__control"
      type="search"
      id="{{inputId}}"
      name="{{name}}"{{placeholderAttr}}{{disabledAttr}}
    />
    <button type="submit" class="nds-text-input__search-action" aria-label="{{searchButtonLabel}}"{{disabledAttr}}>
      <svg class="nds-text-input__search-icon" aria-hidden="true" focusable="false">
        <use href="{{searchIconHref}}"></use>
      </svg>
    </button>
  </div>
</form>
<!-- @end -->

<!-- @example error -->
<div class="nds-text-input nds-text-input--error">
  <div class="nds-text-input__label-row">
    <label class="nds-text-input__label" for="{{inputId}}">{{label}}</label>{{requiredMarker}}
  </div>
  <div class="nds-text-input__control-wrap">
    <input
      class="nds-text-input__control"
      type="{{type}}"
      id="{{inputId}}"
      name="{{name}}"
      aria-invalid="true"
      aria-describedby="{{errorId}}"{{valueAttr}}{{placeholderAttr}}{{autocompleteAttr}}{{requiredAttr}}{{disabledAttr}}
    />
  </div>
  <p class="nds-text-input__error" id="{{errorId}}" role="alert">{{errorMessage}}</p>
</div>
<!-- @end -->

<!-- @example disabled -->
<div class="nds-text-input nds-text-input--disabled">
  <div class="nds-text-input__label-row">
    <label class="nds-text-input__label" for="{{inputId}}">{{label}}</label>
  </div>
  <div class="nds-text-input__control-wrap">
    <input
      class="nds-text-input__control"
      type="{{type}}"
      id="{{inputId}}"
      name="{{name}}"{{valueAttr}}{{disabledAttr}}
    />
  </div>
</div>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (Usage)
```html
<div class="nds-text-input">
  <div class="nds-text-input__label-row">
    <label class="nds-text-input__label" for="first-name">
      First name
    </label>
    <span class="nds-text-input__required" aria-hidden="true">
      *
    </span>
  </div>
  <div class="nds-text-input__control-wrap">
    <input class="nds-text-input__control" type="text" id="first-name" name="first-name" aria-describedby="first-name-hint" value="Ada" required />
  </div>
  <p class="nds-text-input__hint" id="first-name-hint">
    As it appears on your ID
  </p>
</div>
```
#### Platform: wordpress (WordPress)
```html
<!-- wp:nds/text-input {"type":"text"} -->
<div class="nds-text-input">
  <div class="nds-text-input__label-row">
    <label class="nds-text-input__label" for="first-name">
      First name
    </label>
    <span class="nds-text-input__required" aria-hidden="true">
      *
    </span>
  </div>
  <div class="nds-text-input__control-wrap">
    <input class="nds-text-input__control" type="text" id="first-name" name="first-name" aria-describedby="first-name-hint" value="Ada" required />
  </div>
  <p class="nds-text-input__hint" id="first-name-hint">
    As it appears on your ID
  </p>
</div>
<!-- /wp:nds/text-input -->
```
#### Platform: react (Usage)
```jsx
// Import the component
import { TextInput } from "@nigerian-design-system/react";
// Use it
<TextInput
  label="First name"
  hint="As it appears on your ID"
  value="Ada"
  required
/>
```
#### Platform: php (Usage)
```php
// Import the component
use NDS\Components\TextInput;
// Use it
echo TextInput::render([
    'label' => 'First name',
    'hint' => 'As it appears on your ID',
    'required' => true,
]);
```

```scss
@use 'form-field-border' as form-border;

.nds-text-input {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--nds-spacing-100);
  max-width: 100%;
  font-family: inherit;

  &__label-row {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: var(--nds-spacing-050);
    margin: 0;
  }

  &__label {
    margin: 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-medium-emphasized-size);
    font-weight: var(--nds-typography-body-medium-emphasized-weight);
    line-height: var(--nds-typography-body-medium-emphasized-line-height);
    letter-spacing: var(--nds-typography-body-medium-emphasized-letter-spacing);
  }

  &__required {
    color: var(--nds-color-status-error-surface);
    font-size: var(--nds-typography-body-medium-emphasized-size);
    font-weight: var(--nds-typography-body-medium-emphasized-weight);
    line-height: var(--nds-typography-body-medium-emphasized-line-height);
    letter-spacing: var(--nds-typography-body-medium-emphasized-letter-spacing);
  }

  &__optional {
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
  }

  &__hint {
    margin: 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  &__error {
    margin: 0;
    color: var(--nds-color-status-error-surface);
    font-size: var(--nds-typography-body-small-emphasized-size);
    font-weight: var(--nds-typography-body-small-emphasized-weight);
    line-height: var(--nds-typography-body-small-emphasized-line-height);
    letter-spacing: var(--nds-typography-body-small-emphasized-letter-spacing);
  }

  &__control-wrap {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    min-height: var(--nds-spacing-500);
    height: var(--nds-spacing-500);
    @include form-border.nds-form-control-wrap-border-default();
    border-radius: var(--nds-radius-050);
    background-color: var(--nds-color-surface-canvas);
    overflow: hidden;
  }

  &__prefix {
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    padding-inline: var(--nds-spacing-150);
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
  }

  &__control {
    box-sizing: border-box;
    flex: 1 1 auto;
    width: 100%;
    min-width: 0;
    min-height: 0;
    height: 100%;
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

    &::placeholder {
      color: var(--nds-color-text-secondary);
      opacity: 1;
    }

    &:disabled {
      color: var(--nds-color-text-disabled);
      cursor: not-allowed;
    }
  }

  /* Phone type (Figma): 12px inset, 8px between +234 and the number. */
  &--phone &__control-wrap {
    align-items: center;
    gap: var(--nds-spacing-100);
    padding-inline: var(--nds-spacing-150);
  }

  &--phone &__prefix {
    padding: 0;
  }

  &--phone &__control {
    flex: 1 1 auto;
    width: auto;
    min-width: 0;
    padding: 0;
  }

  &--search {
    margin: 0;
    padding: 0;
    border: 0;
    min-width: 0;
  }

  &--search &__control-wrap {
    padding-inline: 0;
    align-items: stretch;
  }

  &--search &__control {
    padding-inline: var(--nds-spacing-150) var(--nds-spacing-100);

    &::-webkit-search-decoration,
    &::-webkit-search-cancel-button,
    &::-webkit-search-results-button,
    &::-webkit-search-results-decoration {
      -webkit-appearance: none;
      appearance: none;
      display: none;
    }

    &::placeholder {
      color: var(--nds-color-text-muted);
    }
  }

  &__clear {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    align-self: center;
    width: var(--nds-spacing-400);
    height: var(--nds-spacing-400);
    margin: 0;
    margin-inline-end: var(--nds-spacing-050);
    padding: 0;
    border: 0;
    border-radius: var(--nds-radius-050);
    background: transparent;
    color: var(--nds-color-text-secondary);
    cursor: pointer;

    &:hover {
      color: var(--nds-color-text-primary);
    }

    &:focus-visible {
      outline: var(--nds-border-width-thick) solid var(--nds-color-border-focus);
      outline-offset: var(--nds-border-width-thin);
    }
  }

  &__clear-icon {
    width: var(--nds-size-icon-sm);
    height: var(--nds-size-icon-sm);
    fill: currentColor;
  }

  &__search-action {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: var(--nds-spacing-500);
    min-height: var(--nds-spacing-500);
    margin: 0;
    padding: 0;
    border: 0;
    border-inline-start: var(--nds-border-width-thin) solid var(--nds-color-border-strong);
    background-color: var(--nds-color-surface-muted);
    color: var(--nds-color-text-primary);
    cursor: pointer;

    &:disabled {
      color: var(--nds-color-text-disabled);
      background-color: var(--nds-color-surface-muted);
      border-inline-start-color: var(--nds-color-border-subtle);
      cursor: not-allowed;
    }
  }

  &__search-icon {
    width: var(--nds-size-icon-md);
    height: var(--nds-size-icon-md);
    fill: currentColor;
  }

  /* Active / focused search: primary submit affordance. */
  &--search.nds-text-input--active:not(&--disabled) &__search-action,
  &--search:not(&--disabled) &__control-wrap:has(&__control:focus) &__search-action {
    background-color: var(--nds-color-action-primary-default);
    color: var(--nds-color-action-primary-text);
    border-inline-start-color: var(--nds-color-action-primary-default);
  }

  &:not(&--disabled):not(&--error) &__control-wrap:hover {
    @include form-border.nds-form-control-wrap-border-hover();
  }

  /* Active = 2px inset stroke (Figma). Suppress the global border/focus ring. */
  &:not(&--disabled):not(&--error) &__control:focus,
  &:not(&--disabled):not(&--error) &__control:focus-visible {
    outline: var(--nds-border-width-thick) solid transparent;
    box-shadow: none;
  }

  &:not(&--disabled):not(&--error) &__control-wrap:has(&__control:focus) {
    @include form-border.nds-form-control-wrap-border-active();
  }

  &--active:not(&--disabled):not(&--error) &__control-wrap {
    @include form-border.nds-form-control-wrap-border-active();
  }

  &--error &__control-wrap {
    @include form-border.nds-form-control-wrap-border-error();
  }

  &--error &__control:focus,
  &--error &__control:focus-visible {
    outline: var(--nds-border-width-thick) solid transparent;
    box-shadow: none;
  }

  &--error &__control-wrap:has(&__control:focus) {
    @include form-border.nds-form-control-wrap-border-error-active();
  }

  &--disabled &__label,
  &--disabled &__optional {
    color: var(--nds-color-text-disabled);
  }

  &--disabled &__control-wrap {
    @include form-border.nds-form-control-wrap-border-disabled();
    background-color: var(--nds-color-surface-muted);
  }

  &--disabled &__prefix {
    color: var(--nds-color-text-disabled);
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Text input

# Text input
 Lets people type a short answer on one line, such as a name, an email address, a phone number or a
reference number.

 Updated 2 November 2026

#### Live example

 Text input
Reset

 First name
 *

 As it appears on your ID

 Controls
Reset

 | Property | Control | What it does |
| Type | Text Phone | Text for most answers. Phone adds +234 |
| State | Default Select an option Default Hover Active Error Disabled | Default, hover, active (focused), error, disabled |
| Hint | On Off | Help text under the label |
| Required | On Off | Asterisk in the label row and native required |
| Label | | The question people answer |

 \n \n \n First name\n \n \n *\n \n
\n \n \n
\n \n As it appears on your ID\n

\n
","lang":"html"}]},{"id":"wordpress","hint":"WordPress","steps":[{"code":" \n \n \n \n First name\n \n \n *\n \n
\n \n \n
\n \n As it appears on your ID\n

\n
\n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"// Import the component\nimport { TextInput } from \"@nigerian-design-system/react\";\n// Use it\n ","lang":"jsx"}]},{"id":"php","hint":"Usage","steps":[{"code":"// Import the component\nuse NDS\\Components\\TextInput;\n// Use it\necho TextInput::render([\n 'label' => 'First name',\n 'hint' => 'As it appears on your ID',\n 'required' => true,\n]);","lang":"php"}]}]"> Text input

 Copy HTML

 Usage

 ` First name * As it appears on your ID `

 WordPress

 ` First name * As it appears on your ID `

 Usage

 `// Import the component import { TextInput } from "@nigerian-design-system/react" ; // Use it `

 Usage

 `// Import the component use NDS\Components\TextInput; // Use it echo TextInput::render([ 'label' => 'First name' , 'hint' => 'As it appears on your ID' , 'required' => true, ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 A text input lets people type a short answer on one line. Every field has a visible label, and a hint
only when most people need help to answer.

#### Use a text input for

- A short answer on one line, like a name or an email address
- A Nigerian phone number (Phone type)
- Searching the site or a list of services (Search field)
#### Don’t use a text input for

- Answers longer than one line (use a textarea)
- A choice from a list (use radios, a select or a combo box)
- A person’s name in one “Full name” box (use an input group)

#### Types
 Four components share the same field style. Pick the one that fits the answer.

 First name
 *

 As it appears on your ID

#### Text
 Names, email addresses, reference numbers and NIN. Set the input type and autocomplete for each question.

 Phone number
 *

 +234

 We’ll only call if we need to ask about your message

#### Phone
 Nigerian phone numbers. +234 is shown, so people type 10 digits.

 Search website

#### Search field
 Site or service search. No visible label: the placeholder says what it searches.

 Your name
 As it appears on your NIN slip

 First name
 *

 Middle name
 (optional)

 Last name
 *

#### Input group
 One question in several fields, like First, Middle (optional) and Last name.

#### Specifications
 The properties of Form/Input field. The same in HTML, WordPress and React.

 Text input properties | Property | Type | Possible values | Description |
| type | string | text default phone | Text for most answers. Phone shows a fixed +234 prefix, so people type 10 digits. |
| state | string | default default active error disabled | Active is the field in use: a 2px border/dark (not the keyboard focus ring). Error shows the error message and a red border. Avoid disabled where you can. |
| showLabel | boolean | true default false | Always on for form fields. The label says what to enter. |
| showHint | boolean | true default false | Help text under the control. Only when most people need it. |
| required | boolean | false default true | Shows an asterisk in the label row and sets the native required attribute. Use optional instead for “(optional)” when the field is not mandatory. |

In code, use ` ` with the visible label, `aria-describedby`
for the hint or error, and `aria-invalid="true"` in an error. Set `type` and `autocomplete` for each question.

#### Tokens
 Text input tokens and contrast | Part | Token | Contrast on the page |
| Border | border/strong, 1px | 4.2:1 |
| Border when active | border/dark, 2px | 14.3:1 |
| Border in an error | status/error/surface, 1px (2px when active) | 4.9:1 |
| Typed text | text/primary, Body/medium (16px) | 17.6:1 |
| Disabled | surface/muted fill, border/subtle, text/disabled | Exempt |
| Corners · height · side padding | radius/050 (4px) · spacing/500 (40px tall) · spacing/150 (12px sides) | — |

#### Use cases

#### Do

 Phone number
 *

 +234

 We’ll only call if we need to ask about your message

 Size the field to the answer. A phone number field looks short, so people know what’s expected.

#### Don’t

 Don’t use placeholder text as a label. It disappears when people type and is too light to read.

#### Layout
 How fields are spaced and sized on a form.

 8px inside a field Between the label, the field and the hint or error.
 32px between fields Between questions. 24px between the fields inside an input group.
 Size fields to the answer Short answers like a phone number or NIN get short fields. On desktop the form sits in 6 of 12 columns.
 Full width on mobile Every field fills the width and is 40px tall, above the 24px minimum target.
 16px typed text Keep the typed text at 16px on every screen. It stops iPhones zooming into the field.

#### Copywriting
 How to write labels, hints and error messages. Clear words help everyone fill in a form first time.

 Say what to enter Use a short noun phrase: “Email address”, not “Please enter your email”.

 Mark optional fields Put “(optional)” in the label. Don’t mark required fields with words.

 Only add a hint when it helps A format, or where to find a number. Not a repeat of the label.

 Say how to fix an error “Enter your first name”, not “Invalid input”. Keep what people typed.

 Don’t use placeholders Placeholder text disappears and is too light. Search is the only exception.

 Ask for names in parts First, Middle (optional) and Last name. Never one “Full name” box.

#### Examples
 Text input copywriting examples | Write | Don’t write | Why |
| Email address | Please enter your email address here | Short, and says what to enter. |
| Middle name (optional) | Middle name | Says it can be left blank. |
| Enter your first name | Invalid input | Says how to fix it. |
| Enter a phone number, like 803 123 4567 | Phone number is wrong | Shows a format that works. |
| First name · Last name | Full name | Official forms ask for names in parts. |

#### Accessibility
 Built on native ` ` elements with a visible ` `, so it
works with keyboards, screen readers and browser autofill.

 Keyboard interaction for text inputs | Key | What it does |
| Tab | Moves to the next field, in the order they appear. |
| Shift + Tab | Moves back to the previous field. |
| Enter | Submits the form. In a search field, runs the search. |

-
 Every field has a visible label linked with for/id (WCAG 1.3.1, 3.3.2).
-
 Hints and errors are read with the label, using aria-describedby. Errors use words and a red border, not colour alone.
-
 The field border is 4.2:1 and goes 2px when active, so it stands out (WCAG 1.4.11).
-
 Fields are 40px tall, above the 24px minimum target (WCAG 2.5.8).
-
 Type and autocomplete are set, so phones show the right keyboard and browsers can fill answers (WCAG 1.3.5).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Labels or instructions, 3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) w3.org
- [WCAG 2.2: Identify input purpose, 1.3.5](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html) w3.org

---

## textarea

**Description:** Multi-line text field for messages, complaints, and descriptions with optional character limit.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `label` | string | true |  |  | false | Visible field label; associated with the textarea via for/id |
| `textareaId` | string | true |  |  | false | Stable id linking label and control |
| `name` | string | true |  |  | false | Form name attribute |
| `value` | string | false | `""` |  | false | Current value |
| `hint` | string | false | `""` |  | false | Supporting hint or character countdown below the control |
| `errorMessage` | string | false | `""` |  | false | When set, field is in error state with aria-invalid |
| `rows` | number | false | `5` |  | false | Starting height in lines (default 5, 136px) |
| `maxLength` | number | false | `0` |  | false | Optional character limit |
| `disabled` | boolean | false | `false` |  | false | Native disabled state |
| `required` | boolean | false | `false` |  | false | Required field; shows asterisk in label row |
| `optional` | boolean | false | `false` |  | false | Optional field; shows (optional) in label row |

#### Canonical HTML Template (`textarea.html`)

```html
<!--
  NDS Textarea — canonical markup contract.
  Order: label row, control, hint (below the field), error.
  Use aria-describedby for hint, countdown or error; aria-invalid="true" when in error.
  Announce character countdown with aria-live="polite" on the hint element.
  Default rows="5" (136px). Use CSS resize: vertical on .nds-textarea__control.
-->

<!-- @example default -->
<div class="{{rootClass}}">
  <div class="nds-textarea__label-row">
    <label class="nds-textarea__label" for="{{textareaId}}">{{label}}</label>{{optionalSpan}}{{requiredMarker}}
  </div>
  <textarea
    class="nds-textarea__control"
    id="{{textareaId}}"
    name="{{name}}"{{rowsAttr}}{{maxLengthAttr}}{{requiredAttr}}{{disabledAttr}}{{ariaDescribedByAttr}}{{ariaInvalidAttr}}
  >{{valueContent}}</textarea>{{hintBlock}}{{errorBlock}}
</div>
<!-- @end -->

<!-- @example optional -->
<div class="{{rootClass}}">
  <div class="nds-textarea__label-row">
    <label class="nds-textarea__label" for="{{textareaId}}">{{label}}</label>{{optionalSpan}}{{requiredMarker}}
  </div>
  <textarea
    class="nds-textarea__control"
    id="{{textareaId}}"
    name="{{name}}"{{rowsAttr}}{{maxLengthAttr}}{{requiredAttr}}{{disabledAttr}}{{ariaDescribedByAttr}}{{ariaInvalidAttr}}
  >{{valueContent}}</textarea>{{hintBlock}}{{errorBlock}}
</div>
<!-- @end -->

<!-- @example with-hint -->
<div class="{{rootClass}}">
  <div class="nds-textarea__label-row">
    <label class="nds-textarea__label" for="{{textareaId}}">{{label}}</label>{{optionalSpan}}{{requiredMarker}}
  </div>
  <textarea
    class="nds-textarea__control"
    id="{{textareaId}}"
    name="{{name}}"{{rowsAttr}}{{maxLengthAttr}}{{requiredAttr}}{{disabledAttr}}{{ariaDescribedByAttr}}{{ariaInvalidAttr}}
  >{{valueContent}}</textarea>{{hintBlock}}{{errorBlock}}
</div>
<!-- @end -->

<!-- @example character-count -->
<div class="{{rootClass}}">
  <div class="nds-textarea__label-row">
    <label class="nds-textarea__label" for="{{textareaId}}">{{label}}</label>{{optionalSpan}}{{requiredMarker}}
  </div>
  <textarea
    class="nds-textarea__control"
    id="{{textareaId}}"
    name="{{name}}"{{rowsAttr}}{{maxLengthAttr}}{{requiredAttr}}{{disabledAttr}}{{ariaDescribedByAttr}}{{ariaInvalidAttr}}
  >{{valueContent}}</textarea>{{hintBlock}}{{errorBlock}}
</div>
<!-- @end -->

<!-- @example error -->
<div class="{{rootClass}}">
  <div class="nds-textarea__label-row">
    <label class="nds-textarea__label" for="{{textareaId}}">{{label}}</label>{{optionalSpan}}{{requiredMarker}}
  </div>
  <textarea
    class="nds-textarea__control"
    id="{{textareaId}}"
    name="{{name}}"{{rowsAttr}}{{maxLengthAttr}}{{requiredAttr}}{{disabledAttr}}{{ariaDescribedByAttr}}{{ariaInvalidAttr}}
  >{{valueContent}}</textarea>{{hintBlock}}{{errorBlock}}
</div>
<!-- @end -->

<!-- @example disabled -->
<div class="{{rootClass}}">
  <div class="nds-textarea__label-row">
    <label class="nds-textarea__label" for="{{textareaId}}">{{label}}</label>{{optionalSpan}}{{requiredMarker}}
  </div>
  <textarea
    class="nds-textarea__control"
    id="{{textareaId}}"
    name="{{name}}"{{rowsAttr}}{{maxLengthAttr}}{{requiredAttr}}{{disabledAttr}}{{ariaDescribedByAttr}}{{ariaInvalidAttr}}
  >{{valueContent}}</textarea>{{hintBlock}}{{errorBlock}}
</div>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (Usage)
```html
<div class="nds-textarea">
  <div class="nds-textarea__label-row">
    <label class="nds-textarea__label" for="your-message">
      Your message
    </label>
    <span class="nds-textarea__required" aria-hidden="true">
      *
    </span>
  </div>
  <textarea class="nds-textarea__control" id="your-message" name="your-message" rows="5" required aria-describedby="your-message-hint" >
    I'd like to know the opening hours of the Ikeja office.
  </textarea>
  <p class="nds-textarea__hint" id="your-message-hint">
    Don't include your NIN, BVN or bank details
  </p>
</div>
```
#### Platform: wordpress (WordPress)
```html
<!-- wp:nds/textarea {"rows":5} -->
<div class="nds-textarea">
  <div class="nds-textarea__label-row">
    <label class="nds-textarea__label" for="your-message">
      Your message
    </label>
    <span class="nds-textarea__required" aria-hidden="true">
      *
    </span>
  </div>
  <textarea class="nds-textarea__control" id="your-message" name="your-message" rows="5" required aria-describedby="your-message-hint" >
    I'd like to know the opening hours of the Ikeja office.
  </textarea>
  <p class="nds-textarea__hint" id="your-message-hint">
    Don't include your NIN, BVN or bank details
  </p>
</div>
<!-- /wp:nds/textarea -->
```
#### Platform: react (Usage)
```jsx
// Import the component
import { Textarea } from "@nigerian-design-system/react";
// Use it
<Textarea
  label="Your message"
  hint="Don't include your NIN, BVN or bank details"
  value="I'd like to know the opening hours of the Ikeja office."
  required
/>
```
#### Platform: php (Usage)
```php
// Import the component
use NDS\Components\Textarea;
// Use it
echo Textarea::render([
    'label' => 'Your message',
    'hint' => 'Don\'t include your NIN, BVN or bank details',
    'value' => 'I\'d like to know the opening hours of the Ikeja office.',
    'required' => true,
]);
```

```scss
@use 'form-field-border' as form-border;

.nds-textarea {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--nds-spacing-100);
  max-width: 100%;
  font-family: inherit;

  &__label-row {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: var(--nds-spacing-050);
    margin: 0;
  }

  &__label {
    margin: 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-medium-emphasized-size);
    font-weight: var(--nds-typography-body-medium-emphasized-weight);
    line-height: var(--nds-typography-body-medium-emphasized-line-height);
    letter-spacing: var(--nds-typography-body-medium-emphasized-letter-spacing);
  }

  &__required {
    color: var(--nds-color-status-error-surface);
    font-size: var(--nds-typography-body-medium-emphasized-size);
    font-weight: var(--nds-typography-body-medium-emphasized-weight);
    line-height: var(--nds-typography-body-medium-emphasized-line-height);
    letter-spacing: var(--nds-typography-body-medium-emphasized-letter-spacing);
  }

  &__optional {
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
  }

  &__hint {
    margin: 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  &__error {
    margin: 0;
    color: var(--nds-color-status-error-surface);
    font-size: var(--nds-typography-body-small-emphasized-size);
    font-weight: var(--nds-typography-body-small-emphasized-weight);
    line-height: var(--nds-typography-body-small-emphasized-line-height);
    letter-spacing: var(--nds-typography-body-small-emphasized-letter-spacing);
  }

  &__control {
    box-sizing: border-box;
    display: block;
    width: 100%;
    min-width: 0;
    min-height: calc(
      5 * var(--nds-typography-body-medium-line-height) + 2 * var(--nds-spacing-100)
    );
    max-height: calc(
      12 * var(--nds-typography-body-medium-line-height) + 2 * var(--nds-spacing-100)
    );
    margin: 0;
    padding: var(--nds-spacing-100) var(--nds-spacing-150);
    @include form-border.nds-form-control-wrap-border-default();
    border-radius: var(--nds-radius-050);
    background-color: var(--nds-color-surface-canvas);
    color: var(--nds-color-text-primary);
    font-family: inherit;
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
    resize: vertical;
    vertical-align: top;

    &::placeholder {
      color: var(--nds-color-text-secondary);
      opacity: 1;
    }

    &:disabled {
      color: var(--nds-color-text-disabled);
      cursor: not-allowed;
    }
  }

  &:not(&--disabled):not(&--error) &__control:hover {
    @include form-border.nds-form-control-wrap-border-hover();
  }

  /* Active = 2px inset stroke (Figma). Suppress the global border/focus ring. */
  &:not(&--disabled):not(&--error) &__control:focus,
  &:not(&--disabled):not(&--error) &__control:focus-visible {
    outline: var(--nds-border-width-thick) solid transparent;
    box-shadow: none;
    @include form-border.nds-form-control-wrap-border-active();
  }

  &--active:not(&--disabled):not(&--error) &__control {
    @include form-border.nds-form-control-wrap-border-active();
  }

  &--error &__control {
    @include form-border.nds-form-control-wrap-border-error();
  }

  &--error &__control:focus,
  &--error &__control:focus-visible {
    outline: var(--nds-border-width-thick) solid transparent;
    box-shadow: none;
    @include form-border.nds-form-control-wrap-border-error-active();
  }

  &--disabled &__label,
  &--disabled &__optional {
    color: var(--nds-color-text-disabled);
  }

  &--disabled &__control {
    @include form-border.nds-form-control-wrap-border-disabled();
    background-color: var(--nds-color-surface-muted);
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Textarea

# Textarea
 Lets people type a longer answer over several lines, such as a message, a complaint or a
description.

 Updated 2 November 2026

#### Live example

 Textarea
Reset

 Your message
 *

 I'd like to know the opening hours of the Ikeja office.
 Don't include your NIN, BVN or bank details

 Controls
Reset

 | Property | Control | What it does |
| State | Default Select an option Default Hover Active Error Disabled | Default, hover, active (focused), error, disabled |
| Hint | On Off | Help text under the label |
| Required | On Off | Asterisk in the label row and native required |
| Label | | The question people answer |

 \n \n \n Your message\n \n \n *\n \n
\n \n I'd like to know the opening hours of the Ikeja office.\n \n \n Don't include your NIN, BVN or bank details\n

\n
","lang":"html"}]},{"id":"wordpress","hint":"WordPress","steps":[{"code":" \n \n \n \n Your message\n \n \n *\n \n
\n \n I'd like to know the opening hours of the Ikeja office.\n \n \n Don't include your NIN, BVN or bank details\n

\n
\n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"// Import the component\nimport { Textarea } from \"@nigerian-design-system/react\";\n// Use it\n ","lang":"jsx"}]},{"id":"php","hint":"Usage","steps":[{"code":"// Import the component\nuse NDS\\Components\\Textarea;\n// Use it\necho Textarea::render([\n 'label' => 'Your message',\n 'hint' => 'Don\\'t include your NIN, BVN or bank details',\n 'value' => 'I\\'d like to know the opening hours of the Ikeja office.',\n 'required' => true,\n]);","lang":"php"}]}]"> Textarea

 Copy HTML

 Usage

 ` Your message * I'd like to know the opening hours of the Ikeja office. Don't include your NIN, BVN or bank details `

 WordPress

 ` Your message * I'd like to know the opening hours of the Ikeja office. Don't include your NIN, BVN or bank details `

 Usage

 `// Import the component import { Textarea } from "@nigerian-design-system/react" ; // Use it `

 Usage

 `// Import the component use NDS\Components\Textarea; // Use it echo Textarea::render([ 'label' => 'Your message' , 'hint' => 'Don\'t include your NIN, BVN or bank details' , 'value' => 'I\'d like to know the opening hours of the Ikeja office.' , 'required' => true, ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 A textarea lets people write an answer that runs over several lines. It starts 5 lines tall and people can make it taller.

#### Use a textarea for

- A message, a complaint or a description
- Any answer that may run past one line
- Free text with a character limit, shown in the hint
#### Don’t use a textarea for

- Short answers like a name, email or phone number (use a text input)
- A choice from a list (use radios, a select or a combo box)
- Collecting NIN, BVN or bank details in free text

#### States and limits
 A textarea starts 5 lines tall. With a character limit, the hint says so and counts down as people type.

 Your message
 *

 I'd like to know the opening hours of the Ikeja office.
 Don't include your NIN, BVN or bank details

#### Default
 Starts 5 lines tall (136px). People drag the corner to make it taller, up and down only.

 Your message
 *

 I'd like to know the opening hours of the Ikeja office.
 Don't include your NIN, BVN or bank details

#### Active
 2px border/dark while people type.

 Your message
 *

 I'd like to know the opening hours of the Ikeja office.
 Enter your message

#### Error
 The error message takes the hint’s place and the border turns red.

 Your message
 *

 I'd like to know the opening hours of the Ikeja office.
 You have 446 characters remaining

#### With a character limit
 The hint says the limit and counts down: “You have 446 characters remaining”.

#### Specifications
 The properties of Form/Textarea field. The same in HTML, WordPress and React.

 Textarea properties | Property | Type | Possible values | Description |
| state | string | default default active error disabled | Active is the field in use: a 2px border/dark (not the keyboard focus ring). Error shows the message and a red border. Avoid disabled. |
| showHint | boolean | true default false | Help text under the label. Use it to say any character limit. |
| required | boolean | false default true | Shows an asterisk in the label row and sets the native required attribute. Use optional instead for “(optional)” when the field is not mandatory. |
| rows | number | 5 default | Starting height: 5 lines (136px). People can drag it taller; it scrolls after about 12 lines. |
| maxLength | number | none default any number | Optional limit. Say it in the hint and count down as people type. |

In code, use a ` ` with a ` `, CSS `resize: vertical`, and `aria-describedby` for the hint, countdown or error.
 Announce the countdown with `aria-live="polite"`.

#### Tokens
 Textarea tokens and contrast | Part | Token | Contrast on the page |
| Border | border/strong, 1px | 4.2:1 |
| Border when active | border/dark, 2px | 14.3:1 |
| Border in an error | status/error/surface, 1px (2px when active) | 4.9:1 |
| Typed text | text/primary, Body/medium (16px) | 17.6:1 |
| Disabled | surface/muted fill, border/subtle, text/disabled | Exempt |
| Size | 136px tall (5 lines) to about 304px, then it scrolls; radius/050 | — |

#### Use cases

#### Do

 Your message
 *

 I'd like to know the opening hours of the Ikeja office.
 Don't include your NIN, BVN or bank details

 Use the hint to say what not to include, or the limit. People see it before they start writing.

#### Don’t

 Phone number
 *

 0803 123 4567

 Don’t use a textarea for a short answer. A big box tells people to write a lot.

#### Layout
 How the textarea is sized and how it grows.

 Start at 5 lines 136px tall: 5 lines of 24px plus 8px padding top and bottom.
 Grow up and down only People drag the corner handle to make it taller. Never wider.
 Scroll after about 12 lines At about 304px the box stops growing and scrolls inside.
 Fill the form column On desktop it spans the 6 of 12 column form. On mobile it fills the width.
 16px typed text Keep the typed text at 16px on every screen, so iPhones don’t zoom in.

#### Copywriting
 How to write the label, the hint and the messages.

 Say what to write “Your message”, “What happened?”, “Describe the problem”.

 Say the limit up front Put it in the hint: “You can enter up to 500 characters”.

 Count down as people type “You have 446 characters remaining”, then “You have 20 characters too many”.

 Warn about sensitive details “Don’t include your NIN, BVN or bank details”.

 Say how to fix an error “Enter your message”, or “Your message must be 500 characters or fewer”.

 Keep what people wrote After an error, keep the text so they only fix what’s wrong.

#### Examples
 Textarea copywriting examples | Write | Don’t write | Why |
| Your message | Comments | Says what to write. |
| You can enter up to 500 characters | Max 500 chars | Plain words, before people start. |
| You have 20 characters too many | Too long | Says by how much. |
| Enter your message | This field is required | Says what to do. |
| Don’t include your NIN, BVN or bank details | No sensitive info | Names exactly what to leave out. |

#### Accessibility
 Built on a native ` ` with a visible ` `, so it
works with keyboards, screen readers and voice input.

 Keyboard interaction for textareas | Key | What it does |
| Tab | Moves out of the textarea. It never adds a tab character. |
| Shift + Tab | Moves back to the previous field. |
| Enter | Adds a new line. It never submits the form. |

-
 The textarea has a visible label linked with for/id (WCAG 1.3.1, 3.3.2).
-
 The character countdown is announced politely, without moving focus (WCAG 4.1.3).
-
 The border is 4.2:1 and goes 2px when active (WCAG 1.4.11).
-
 Text stays readable when zoomed to 200%; the box grows taller, never wider (WCAG 1.4.4, 1.4.10).
-
 Errors use words and a red border, not colour alone (WCAG 1.4.1, 3.3.1).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Status messages, 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) w3.org

---

## select

**Description:** Single-choice dropdown for lists such as state, LGA, or service category.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `label` | string | true |  |  | false | Visible field label; associated with the select via for/id |
| `labelId` | string | true |  |  | false | Stable id on the label for aria-labelledby when needed |
| `selectId` | string | true |  |  | false | Stable id linking label and control |
| `name` | string | true |  |  | false | Form name attribute |
| `optionsHtml` | string | true |  |  | false | HTML for option elements inside the select |
| `hint` | string | false | `""` |  | false | Supporting hint below the field |
| `optionalText` | string | false | `""` |  | false | Optional marker beside the label, e.g. (optional) |
| `errorMessage` | string | false | `""` |  | false | Error text when validation fails |

#### Canonical HTML Template (`select.html`)

```html
<!--
  NDS Select — canonical markup contract.
  Order: label row, control, hint (below the field), error.
  Use aria-describedby for hint and/or error; aria-invalid="true" when in error.
  Error text uses role="alert". Chevron is decorative; load #nds-icon-caret from the icon sprite.
-->

<!-- @example default -->
<div class="{{rootClass}}">
  <div class="nds-select__label-row">
    <label class="nds-select__label" id="{{labelId}}" for="{{selectId}}">{{label}}{{optionalSpan}}</label>{{requiredMarker}}
  </div>
  <div class="nds-select__control-wrap">
    <select
      class="nds-select__control"
      id="{{selectId}}"
      name="{{name}}"{{autocompleteAttr}}{{requiredAttr}}{{disabledAttr}}{{ariaDescribedByAttr}}{{ariaInvalidAttr}}
    >
      {{optionsHtml}}
    </select>
    <span class="nds-select__icon" aria-hidden="true">
      <svg class="nds-select__icon-svg" focusable="false">
        <use href="#nds-icon-caret"></use>
      </svg>
    </span>
  </div>{{hintBlock}}{{errorBlock}}
</div>
<!-- @end -->

<!-- @example optional -->
<div class="{{rootClass}}">
  <div class="nds-select__label-row">
    <label class="nds-select__label" id="{{labelId}}" for="{{selectId}}">{{label}}{{optionalSpan}}</label>{{requiredMarker}}
  </div>
  <div class="nds-select__control-wrap">
    <select
      class="nds-select__control"
      id="{{selectId}}"
      name="{{name}}"{{autocompleteAttr}}{{requiredAttr}}{{disabledAttr}}{{ariaDescribedByAttr}}{{ariaInvalidAttr}}
    >
      {{optionsHtml}}
    </select>
    <span class="nds-select__icon" aria-hidden="true">
      <svg class="nds-select__icon-svg" focusable="false">
        <use href="#nds-icon-caret"></use>
      </svg>
    </span>
  </div>{{hintBlock}}{{errorBlock}}
</div>
<!-- @end -->

<!-- @example with-value -->
<div class="{{rootClass}}">
  <div class="nds-select__label-row">
    <label class="nds-select__label" id="{{labelId}}" for="{{selectId}}">{{label}}{{optionalSpan}}</label>{{requiredMarker}}
  </div>
  <div class="nds-select__control-wrap">
    <select
      class="nds-select__control"
      id="{{selectId}}"
      name="{{name}}"{{autocompleteAttr}}{{requiredAttr}}{{disabledAttr}}{{ariaDescribedByAttr}}{{ariaInvalidAttr}}
    >
      {{optionsHtml}}
    </select>
    <span class="nds-select__icon" aria-hidden="true">
      <svg class="nds-select__icon-svg" focusable="false">
        <use href="#nds-icon-caret"></use>
      </svg>
    </span>
  </div>{{hintBlock}}{{errorBlock}}
</div>
<!-- @end -->

<!-- @example with-hint -->
<div class="{{rootClass}}">
  <div class="nds-select__label-row">
    <label class="nds-select__label" id="{{labelId}}" for="{{selectId}}">{{label}}{{optionalSpan}}</label>{{requiredMarker}}
  </div>
  <div class="nds-select__control-wrap">
    <select
      class="nds-select__control"
      id="{{selectId}}"
      name="{{name}}"{{autocompleteAttr}}{{requiredAttr}}{{disabledAttr}}{{ariaDescribedByAttr}}{{ariaInvalidAttr}}
    >
      {{optionsHtml}}
    </select>
    <span class="nds-select__icon" aria-hidden="true">
      <svg class="nds-select__icon-svg" focusable="false">
        <use href="#nds-icon-caret"></use>
      </svg>
    </span>
  </div>{{hintBlock}}{{errorBlock}}
</div>
<!-- @end -->

<!-- @example error -->
<div class="{{rootClass}}">
  <div class="nds-select__label-row">
    <label class="nds-select__label" id="{{labelId}}" for="{{selectId}}">{{label}}{{optionalSpan}}</label>{{requiredMarker}}
  </div>
  <div class="nds-select__control-wrap">
    <select
      class="nds-select__control"
      id="{{selectId}}"
      name="{{name}}"{{autocompleteAttr}}{{requiredAttr}}{{disabledAttr}}{{ariaDescribedByAttr}}{{ariaInvalidAttr}}
    >
      {{optionsHtml}}
    </select>
    <span class="nds-select__icon" aria-hidden="true">
      <svg class="nds-select__icon-svg" focusable="false">
        <use href="#nds-icon-caret"></use>
      </svg>
    </span>
  </div>{{hintBlock}}{{errorBlock}}
</div>
<!-- @end -->

<!-- @example disabled -->
<div class="{{rootClass}}">
  <div class="nds-select__label-row">
    <label class="nds-select__label" id="{{labelId}}" for="{{selectId}}">{{label}}{{optionalSpan}}</label>{{requiredMarker}}
  </div>
  <div class="nds-select__control-wrap">
    <select
      class="nds-select__control"
      id="{{selectId}}"
      name="{{name}}"{{autocompleteAttr}}{{requiredAttr}}{{disabledAttr}}{{ariaDescribedByAttr}}{{ariaInvalidAttr}}
    >
      {{optionsHtml}}
    </select>
    <span class="nds-select__icon" aria-hidden="true">
      <svg class="nds-select__icon-svg" focusable="false">
        <use href="#nds-icon-caret"></use>
      </svg>
    </span>
  </div>{{hintBlock}}{{errorBlock}}
</div>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (Usage)
```html
<div class="nds-select">
  <div class="nds-select__label-row">
    <label class="nds-select__label" id="state-label" for="state">
      State
    </label>
    <span class="nds-select__required" aria-hidden="true">
      *
    </span>
  </div>
  <div class="nds-select__control-wrap">
    <select class="nds-select__control" id="state" name="state" required aria-describedby="state-hint" >
      <option value="">
        Select a state
      </option>
      <option value="lagos" selected>
        Lagos
      </option>
      <option value="abuja">
        Federal Capital Territory
      </option>
      <option value="kano">
        Kano
      </option>
      <option value="rivers">
        Rivers
      </option>
    </select>
    <span class="nds-select__icon" aria-hidden="true">
      <svg class="nds-select__icon-svg" focusable="false">
        <use href="#nds-icon-caret">
        </use>
      </svg>
    </span>
  </div>
  <p class="nds-select__hint" id="state-hint">
    Where you live, so we can send your message to the right office.
  </p>
</div>
```
#### Platform: wordpress (WordPress)
```html
<!-- wp:nds/select {"label":"State"} -->
<div class="nds-select">
  <div class="nds-select__label-row">
    <label class="nds-select__label" id="state-label" for="state">
      State
    </label>
    <span class="nds-select__required" aria-hidden="true">
      *
    </span>
  </div>
  <div class="nds-select__control-wrap">
    <select class="nds-select__control" id="state" name="state" required aria-describedby="state-hint" >
      <option value="">
        Select a state
      </option>
      <option value="lagos" selected>
        Lagos
      </option>
      <option value="abuja">
        Federal Capital Territory
      </option>
      <option value="kano">
        Kano
      </option>
      <option value="rivers">
        Rivers
      </option>
    </select>
    <span class="nds-select__icon" aria-hidden="true">
      <svg class="nds-select__icon-svg" focusable="false">
        <use href="#nds-icon-caret">
        </use>
      </svg>
    </span>
  </div>
  <p class="nds-select__hint" id="state-hint">
    Where you live, so we can send your message to the right office.
  </p>
</div>
<!-- /wp:nds/select -->
```
#### Platform: react (Usage)
```jsx
// Import the component
import { Select } from "@nigerian-design-system/react";
// Use it
<Select
  label="State"
  hint="Where you live, so we can send your message to the right office."
  required
/>
```
#### Platform: php (Usage)
```php
// Import the component
use NDS\Components\Select;
// Use it
echo Select::render([
    'label' => 'State',
    'hint' => 'Where you live, so we can send your message to the right office.',
    'required' => true,
]);
```

```scss
@use 'form-field-border' as form-border;

.nds-select {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--nds-spacing-100);
  max-width: 100%;
  font-family: inherit;

  &__label-row {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: var(--nds-spacing-050);
    margin: 0;
  }

  &__label {
    margin: 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-medium-emphasized-size);
    font-weight: var(--nds-typography-body-medium-emphasized-weight);
    line-height: var(--nds-typography-body-medium-emphasized-line-height);
    letter-spacing: var(--nds-typography-body-medium-emphasized-letter-spacing);
  }

  &__required {
    color: var(--nds-color-status-error-surface);
    font-size: var(--nds-typography-body-medium-emphasized-size);
    font-weight: var(--nds-typography-body-medium-emphasized-weight);
    line-height: var(--nds-typography-body-medium-emphasized-line-height);
    letter-spacing: var(--nds-typography-body-medium-emphasized-letter-spacing);
  }

  &__optional {
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
  }

  &__hint {
    margin: 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  &__error {
    margin: 0;
    color: var(--nds-color-status-error-surface);
    font-size: var(--nds-typography-body-small-emphasized-size);
    font-weight: var(--nds-typography-body-small-emphasized-weight);
    line-height: var(--nds-typography-body-small-emphasized-line-height);
    letter-spacing: var(--nds-typography-body-small-emphasized-letter-spacing);
  }

  &__control-wrap {
    position: relative;
    display: flex;
    align-items: center;
    box-sizing: border-box;
    width: 100%;
    min-height: var(--nds-spacing-500);
    height: var(--nds-spacing-500);
    @include form-border.nds-form-control-wrap-border-default();
    border-radius: var(--nds-radius-050);
    background-color: var(--nds-color-surface-canvas);
  }

  &--open &__control-wrap,
  &__control-wrap--open {
    @include form-border.nds-form-control-wrap-border-active();
  }

  &__control {
    box-sizing: border-box;
    flex: 1 1 auto;
    width: 100%;
    min-width: 0;
    min-height: 0;
    height: 100%;
    margin: 0;
    padding-block: 0;
    padding-inline: var(--nds-spacing-150)
      calc(var(--nds-spacing-150) + var(--nds-size-icon-md) + var(--nds-spacing-100));
    border: 0;
    border-radius: var(--nds-radius-050);
    background: transparent;
    color: var(--nds-color-text-primary);
    font-family: inherit;
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
    appearance: none;
    cursor: pointer;

    &:disabled {
      color: var(--nds-color-text-disabled);
      cursor: not-allowed;
    }

    option {
      color: var(--nds-color-text-primary);
    }

    option[value=''] {
      color: var(--nds-color-text-secondary);
    }
  }

  &__trigger {
    box-sizing: border-box;
    flex: 1 1 auto;
    width: 100%;
    min-width: 0;
    min-height: 0;
    height: 100%;
    margin: 0;
    padding-block: 0;
    padding-inline: var(--nds-spacing-150)
      calc(var(--nds-spacing-150) + var(--nds-size-icon-md) + var(--nds-spacing-100));
    border: 0;
    border-radius: var(--nds-radius-050);
    background: transparent;
    color: var(--nds-color-text-primary);
    font-family: inherit;
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
    text-align: start;
    cursor: pointer;

    &:focus,
    &:focus-visible {
      outline: var(--nds-border-width-thick) solid transparent;
      box-shadow: none;
    }
  }

  &__icon {
    position: absolute;
    inset-inline-end: var(--nds-spacing-150);
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: var(--nds-size-icon-md);
    height: var(--nds-size-icon-md);
    color: var(--nds-color-text-primary);
    pointer-events: none;
  }

  &__icon-svg {
    width: 100%;
    height: 100%;
    fill: currentColor;
    transition: transform 0.15s ease;
  }

  &--open &__icon-svg {
    transform: rotate(180deg);
  }

  &--open > &__hint {
    display: none;
  }

  &__menu {
    position: relative;
    z-index: 1;
    box-sizing: border-box;
    width: 100%;
    margin-block-start: var(--nds-spacing-100);
    border: var(--nds-border-width-thin) solid var(--nds-color-border-strong);
    border-radius: var(--nds-radius-050);
    background-color: var(--nds-color-surface-canvas);
    overflow: hidden;

    &:has(> .nds-combo-box__empty) {
      padding-block: var(--nds-spacing-050);
    }
  }

  /* Placeholder row — muted fill only; no divider under it (Figma Form/Select list). */
  &__menu-header {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    min-height: var(--nds-spacing-500);
    margin: 0;
    padding-inline: var(--nds-spacing-150);
    background-color: var(--nds-color-surface-muted);
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
  }

  &__menu-list {
    max-height: calc(6 * var(--nds-spacing-500) + var(--nds-spacing-500) / 2);
    margin: 0;
    padding: 0;
    list-style: none;
    overflow-y: auto;
    scrollbar-color: var(--nds-color-text-muted) var(--nds-color-surface-muted);
    scrollbar-width: thin;
  }

  &__menu-option {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--nds-spacing-150);
    box-sizing: border-box;
    width: 100%;
    min-height: var(--nds-spacing-500);
    margin: 0;
    padding-inline: var(--nds-spacing-150);
    border-radius: 0;
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
    cursor: default;
  }

  &__menu-option--focused {
    background-color: var(--nds-color-surface-container);
  }

  /* Chosen is the check + weight — never a focus ring on the selected option. */
  &__menu-option--chosen.nds-select__menu-option--focused {
    background-color: transparent;
  }

  &__menu-option--chosen {
    font-weight: var(--nds-typography-body-medium-emphasized-weight);
  }

  &__menu-option-label {
    flex: 1 1 auto;
    min-width: 0;
  }

  &__menu-option-check {
    flex-shrink: 0;
    width: var(--nds-size-icon-md);
    height: var(--nds-size-icon-md);
    visibility: hidden;
    fill: var(--nds-color-action-primary-default);
  }

  &__menu-option--chosen &__menu-option-check,
  &__menu-option--chosen .nds-select__menu-option-check {
    visibility: visible;
  }

  &:not(&--disabled):not(&--error) &__control-wrap:hover {
    @include form-border.nds-form-control-wrap-border-hover();
  }

  /* Active = 2px inset stroke (Figma). Suppress the global border/focus ring. */
  &:not(&--disabled):not(&--error) &__control:focus,
  &:not(&--disabled):not(&--error) &__control:focus-visible,
  &:not(&--disabled):not(&--error) &__trigger:focus,
  &:not(&--disabled):not(&--error) &__trigger:focus-visible {
    outline: var(--nds-border-width-thick) solid transparent;
    box-shadow: none;
  }

  &:not(&--disabled):not(&--error) &__control-wrap:has(&__control:focus),
  &:not(&--disabled):not(&--error) &__control-wrap:has(&__trigger:focus) {
    @include form-border.nds-form-control-wrap-border-active();
  }

  &--active:not(&--disabled):not(&--error) &__control-wrap {
    @include form-border.nds-form-control-wrap-border-active();
  }

  &--error &__control-wrap {
    @include form-border.nds-form-control-wrap-border-error();
  }

  &--error &__control:focus,
  &--error &__control:focus-visible,
  &--error &__trigger:focus,
  &--error &__trigger:focus-visible {
    outline: var(--nds-border-width-thick) solid transparent;
    box-shadow: none;
  }

  &--error &__control-wrap:has(&__control:focus),
  &--error &__control-wrap:has(&__trigger:focus) {
    @include form-border.nds-form-control-wrap-border-error-active();
  }

  &--disabled &__label,
  &--disabled &__optional {
    color: var(--nds-color-text-disabled);
  }

  &--disabled &__control-wrap {
    @include form-border.nds-form-control-wrap-border-disabled();
    background-color: var(--nds-color-surface-muted);
  }

  &--disabled &__icon {
    color: var(--nds-color-text-disabled);
  }

  &--disabled &__trigger {
    color: var(--nds-color-text-disabled);
    cursor: not-allowed;
  }
}

.nds-combo-box {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--nds-spacing-100);
  max-width: 100%;
  font-family: inherit;

  &__label-row {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: var(--nds-spacing-050);
    margin: 0;
  }

  &__label {
    margin: 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-medium-emphasized-size);
    font-weight: var(--nds-typography-body-medium-emphasized-weight);
    line-height: var(--nds-typography-body-medium-emphasized-line-height);
    letter-spacing: var(--nds-typography-body-medium-emphasized-letter-spacing);
  }

  &__required {
    color: var(--nds-color-status-error-surface);
    font-size: var(--nds-typography-body-medium-emphasized-size);
    font-weight: var(--nds-typography-body-medium-emphasized-weight);
    line-height: var(--nds-typography-body-medium-emphasized-line-height);
    letter-spacing: var(--nds-typography-body-medium-emphasized-letter-spacing);
  }

  &__hint {
    margin: 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  &__control-wrap {
    position: relative;
    display: flex;
    align-items: center;
    box-sizing: border-box;
    width: 100%;
    min-height: var(--nds-spacing-500);
    height: var(--nds-spacing-500);
    @include form-border.nds-form-control-wrap-border-default();
    border-radius: var(--nds-radius-050);
    background-color: var(--nds-color-surface-canvas);
  }

  &--open &__control-wrap,
  &--focus &__control-wrap,
  &__control-wrap--focused {
    @include form-border.nds-form-control-wrap-border-active();
  }

  &__control:focus,
  &__control:focus-visible {
    outline: var(--nds-border-width-thick) solid transparent;
    box-shadow: none;
  }

  &__control {
    box-sizing: border-box;
    flex: 1 1 auto;
    width: 100%;
    min-width: 0;
    min-height: 0;
    height: 100%;
    margin: 0;
    padding-block: 0;
    padding-inline: var(--nds-spacing-150)
      calc(var(--nds-spacing-150) + var(--nds-size-icon-md) + var(--nds-spacing-100));
    border: 0;
    border-radius: var(--nds-radius-050);
    background: transparent;
    color: var(--nds-color-text-primary);
    font-family: inherit;
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
  }

  &__icon {
    position: absolute;
    inset-inline-end: var(--nds-spacing-150);
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: var(--nds-size-icon-md);
    height: var(--nds-size-icon-md);
    color: var(--nds-color-text-primary);
    pointer-events: none;
  }

  &__icon-svg {
    width: 100%;
    height: 100%;
    fill: currentColor;
    transition: transform 0.15s ease;
  }

  &--open &__icon-svg {
    transform: rotate(180deg);
  }

  &--open > &__hint {
    display: none;
  }

  .nds-select__menu {
    margin-block-start: var(--nds-spacing-050);
  }

  &__empty {
    padding: var(--nds-spacing-100) var(--nds-spacing-150);
  }

  &__empty-title {
    margin: 0;
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-emphasized-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
  }

  &__empty-hint {
    margin: var(--nds-spacing-050) 0 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  &__error {
    display: flex;
    align-items: flex-start;
    gap: var(--nds-spacing-100);
    margin: 0;
    color: var(--nds-color-status-error-surface);
    font-size: var(--nds-typography-body-small-emphasized-size);
    font-weight: var(--nds-typography-body-small-emphasized-weight);
    line-height: var(--nds-typography-body-small-emphasized-line-height);
    letter-spacing: var(--nds-typography-body-small-emphasized-letter-spacing);
  }

  &__error-icon {
    flex-shrink: 0;
    width: var(--nds-size-icon-sm);
    height: var(--nds-size-icon-sm);
    margin-block-start: 0.125rem;
    fill: currentColor;
  }

  &--error &__control-wrap {
    @include form-border.nds-form-control-wrap-border-error();
  }

  &--error.nds-combo-box--focus &__control-wrap,
  &--error.nds-combo-box--open &__control-wrap {
    @include form-border.nds-form-control-wrap-border-error-active();
  }

  &--disabled &__control-wrap {
    @include form-border.nds-form-control-wrap-border-disabled();
    background-color: var(--nds-color-surface-muted);
  }

  &--disabled &__control {
    color: var(--nds-color-text-disabled);
    cursor: not-allowed;
  }

  &--disabled &__icon {
    color: var(--nds-color-text-disabled);
  }

  &--disabled &__label {
    color: var(--nds-color-text-disabled);
  }
}

@media (prefers-reduced-motion: reduce) {
  .nds-select__icon-svg,
  .nds-combo-box__icon-svg {
    transition: none;
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Select

# Select
 Lets people pick one option from a list, such as state, local government area or service category.

 Updated 3 November 2026

#### Live example

 Select
Reset

 State
 *

 Lagos

 Where you live, so we can send your message to the right office.

 Controls
Reset

 | Property | Control | What it does |
| State | Default Select a state Default Hover Open Active Error Disabled | Default, open, active, error, disabled |
| Hint | On Off | Help text under the label |
| Required | On Off | Asterisk in the label row and native required |
| Label | | The question people answer |

 \n \n \n State\n \n \n *\n \n
\n \n \n \n Select a state\n \n \n Lagos\n \n \n Federal Capital Territory\n \n \n Kano\n \n \n Rivers\n \n \n \n \n \n
\n \n Where you live, so we can send your message to the right office.\n

\n
","lang":"html"}]},{"id":"wordpress","hint":"WordPress","steps":[{"code":" \n \n \n \n State\n \n \n *\n \n
\n \n \n \n Select a state\n \n \n Lagos\n \n \n Federal Capital Territory\n \n \n Kano\n \n \n Rivers\n \n \n \n \n \n
\n \n Where you live, so we can send your message to the right office.\n

\n
\n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"// Import the component\nimport { Select } from \"@nigerian-design-system/react\";\n// Use it\n ","lang":"jsx"}]},{"id":"php","hint":"Usage","steps":[{"code":"// Import the component\nuse NDS\\Components\\Select;\n// Use it\necho Select::render([\n 'label' => 'State',\n 'hint' => 'Where you live, so we can send your message to the right office.',\n 'required' => true,\n]);","lang":"php"}]}]"> Select

 Copy HTML

 Usage

 ` State * Select a state Lagos Federal Capital Territory Kano Rivers Where you live, so we can send your message to the right office. `

 WordPress

 ` State * Select a state Lagos Federal Capital Territory Kano Rivers Where you live, so we can send your message to the right office. `

 Usage

 `// Import the component import { Select } from "@nigerian-design-system/react" ; // Use it `

 Usage

 `// Import the component use NDS\Components\Select; // Use it echo Select::render([ 'label' => 'State' , 'hint' => 'Where you live, so we can send your message to the right office.' , 'required' => true, ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Use a select for a short list people can scan in a native menu. For long lists people type to
filter, use the [Combo box](/components/combo-box/). Every field has a visible label, and a hint only
when most people need help to answer.

#### Use a select for

- State when the list is short enough for a native menu (about 7 to 15 options)
- Service category or department from a fixed catalogue
- Any fixed list people can scan without typing
#### Don’t use a select for

- Yes or no, or two or three options everyone should see (use radio buttons)
- Long lists people filter by typing (use a combo box)
- Answers people type from scratch (use a text input)

#### Types

 State
 *

 Lagos

 Where you live, so we can send your message to the right office.

#### Select
 A native select for about 7 to 15 known options. The first option, 'Select a state', has no value.

 State
 *

 Lagos

 Select a state

- Kano

- Lagos

- Ogun

#### Select, open
 On desktop the browser opens a list like this. On phones the phone opens its own picker.

#### Specifications
 The properties of Form/Select field and Form/Combo box. The same in HTML, WordPress and React.

 Select properties | Property | Type | Possible values | Description |
| select · state | string | default default open active error disabled | Active is the field in use: a 2px border/dark (not the keyboard focus ring). Open shows the list. On phones, the native OS picker opens. Error shows the message and a red border. |
| required | boolean | false default true | Shows an asterisk in the label row and sets the native required attribute on the control. Use optional text beside the label when the field is not mandatory. |
| options | array | label + value | The list of choices. The first option is “Select a …” with no value so it fails validation until someone picks. |

In code, use a native ` ` with ` `. For long
 filterable lists, see the [Combo box](/components/combo-box/) page.

#### Tokens
 Select tokens and contrast | Part | Token | Contrast on the page |
| Field border | border/strong, 1px · border/dark, 2px when active | 4.2:1 · 14.3:1 |
| Error border | status/error/surface | 4.9:1 |
| Menu | surface/canvas · border/default · radius/050 · header band surface/muted + divider | — |
| Option | spacing/500 (40px tall) · border/dark 2px on keyboard focus | 14.3:1 |
| Chosen option | Semi bold · action/primary/default check icon | 5.8:1 |
| Scrollbar thumb | text/muted on surface/muted | 6.1:1 |

#### Use cases

#### Do

 State
 *

 Lagos

 Select a state

- Kano

- Lagos

- Ogun

 Use a select for about 7 to 15 known options people can scan in a menu.

#### Don’t

 Do you have a NIN?
 *

 Yes

 Don’t use a select for yes or no. Two radios are quicker and show both answers at once.

#### Layout
 How the field and its menu are sized and placed.

 Menu under the field The menu opens 4px below the field, the same width as the field. It never covers the field.
 6 options, then scroll Show six options at once. Cut the seventh in half so people know they can scroll.
 40px options Every option is 40px tall, so it is easy to tap.
 Phone pickers stay On phones, keep the native picker. Do not replace it with a custom web menu.
 Width fits the longest option On desktop and tablet, size the field to the longest option. On mobile, fill the width.

#### Copywriting
 How to write the label, the options and the messages.

 Say what to choose “State”, “Topic”, “Local government area”.

 Start with “Select a…” The first select option has no value: “Select a state”.

 Order options clearly Alphabetical for states and LGAs. Most common first only when you have evidence.

 Keep options short A few words each, so the menu is easy to scan.

 Say how to fix an error “Select the state you live in”, not “Invalid selection”.

 Help when nothing matches “No matches for ‘Ikx’. Check the spelling, or type fewer letters.”

#### Examples
 Select copywriting examples | Write | Don’t write | Why |
| Select a state | -- Please select -- | Says what to do in plain words. |
| Select the state you live in | Invalid selection | Says how to fix it. |
| No matches for "Ikx" | No data | Says what happened and what to try. |
| Local government area | LGA (select one) | Spells it out; the field shows it’s one choice. |
| Abia, Adamawa, Akwa Ibom … | Lagos, Abuja, then the rest | Alphabetical, so people can find their state. |

#### Accessibility
 Selects use native ` ` and ` ` elements. Combo boxes
follow the WAI-ARIA combobox pattern with a visible ` `.

 Keyboard interaction for selects and combo boxes | Key | What it does |
| Space or Alt + ↓ | Opens the list. |
| ↑ / ↓ | Moves through options. |
| Enter | Selects the option and closes the list. |
| Esc | Closes the list. On a combo box, Esc again clears the text. |
| Typing | Select: jumps to the first option starting with that letter. Combo box: filters the list. |
| Tab | Closes the list and moves to the next field. |

-
 Every field has a visible label linked with for/id (WCAG 1.3.1, 3.3.2).
-
 Combo boxes announce how many results match in a polite live region (WCAG 4.1.3).
-
 The menu never covers the field and closes on Esc (WCAG 1.4.13).
-
 Options are 40px tall, above the 24px minimum target (WCAG 2.5.8).
-
 The chosen option uses a check icon, not colour alone (WCAG 1.4.1).
-
 The field border is 4.2:1 and goes 2px when active (WCAG 1.4.11).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Labels or instructions, 3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) w3.org
- [WAI-ARIA APG: Combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) w3.org

---

## combo-box

**Description:** Text field with a filterable list for long catalogues such as LGAs, countries or ministries.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `state` | enum | false | `"default"` | `default`, `filled`, `focus`, `open`, `disabled` | false | Open shows the list. It scrolls after 6 options, with a visible scrollbar. |
| `error` | boolean | false | `false` |  | false | Shows the error message and a red border. |
| `options` | array | true |  |  | false | The full list. Only these values are accepted. Each item is { value, label }. |

#### Canonical HTML Template (`combo-box.html`)

```html
<!--
  NDS Combo box — canonical markup contract.
  WAI-ARIA combobox: input role="combobox" with aria-expanded, aria-controls, aria-autocomplete="list"
  and a ul role="listbox". Announce match counts with aria-live="polite".
  The list reuses .nds-select__menu / .nds-select__menu-list option styles.
  Chevron: #nds-icon-caret. Error icon: #nds-icon-error.
-->

<!-- @example default -->
<div class="{{rootClass}}">
  <div class="nds-combo-box__label-row">
    <label class="nds-combo-box__label" for="{{inputId}}">{{label}}</label>
    <span class="nds-combo-box__required" aria-hidden="true">*</span>
  </div>
  <div class="nds-combo-box__control-wrap">
    <input
      class="nds-combo-box__control"
      id="{{inputId}}"
      type="text"
      role="combobox"
      autocomplete="off"
      aria-autocomplete="list"
      aria-expanded="{{expanded}}"
      aria-controls="{{listboxId}}"{{ariaDescribedByAttr}}{{ariaInvalidAttr}}{{disabledAttr}}{{valueAttr}}
    />
    <span class="nds-combo-box__icon" aria-hidden="true">
      <svg class="nds-combo-box__icon-svg" focusable="false">
        <use href="#nds-icon-caret"></use>
      </svg>
    </span>
  </div>{{menuBlock}}{{hintBlock}}{{errorBlock}}{{liveBlock}}
</div>
<!-- @end -->

<!-- @example open -->
<div class="{{rootClass}}">
  <div class="nds-combo-box__label-row">
    <label class="nds-combo-box__label" for="{{inputId}}">{{label}}</label>
    <span class="nds-combo-box__required" aria-hidden="true">*</span>
  </div>
  <div class="nds-combo-box__control-wrap">
    <input
      class="nds-combo-box__control"
      id="{{inputId}}"
      type="text"
      role="combobox"
      autocomplete="off"
      aria-autocomplete="list"
      aria-expanded="{{expanded}}"
      aria-controls="{{listboxId}}"{{ariaDescribedByAttr}}{{ariaInvalidAttr}}{{disabledAttr}}{{valueAttr}}
    />
    <span class="nds-combo-box__icon" aria-hidden="true">
      <svg class="nds-combo-box__icon-svg" focusable="false">
        <use href="#nds-icon-caret"></use>
      </svg>
    </span>
  </div>{{menuBlock}}{{hintBlock}}{{errorBlock}}{{liveBlock}}
</div>
<!-- @end -->

<!-- @example open-no-results -->
<div class="{{rootClass}}">
  <div class="nds-combo-box__label-row">
    <label class="nds-combo-box__label" for="{{inputId}}">{{label}}</label>
    <span class="nds-combo-box__required" aria-hidden="true">*</span>
  </div>
  <div class="nds-combo-box__control-wrap">
    <input
      class="nds-combo-box__control"
      id="{{inputId}}"
      type="text"
      role="combobox"
      autocomplete="off"
      aria-autocomplete="list"
      aria-expanded="{{expanded}}"
      aria-controls="{{listboxId}}"{{ariaDescribedByAttr}}{{ariaInvalidAttr}}{{disabledAttr}}{{valueAttr}}
    />
    <span class="nds-combo-box__icon" aria-hidden="true">
      <svg class="nds-combo-box__icon-svg" focusable="false">
        <use href="#nds-icon-caret"></use>
      </svg>
    </span>
  </div>{{menuBlock}}{{hintBlock}}{{errorBlock}}{{liveBlock}}
</div>
<!-- @end -->

<!-- @example error -->
<div class="{{rootClass}}">
  <div class="nds-combo-box__label-row">
    <label class="nds-combo-box__label" for="{{inputId}}">{{label}}</label>
    <span class="nds-combo-box__required" aria-hidden="true">*</span>
  </div>
  <div class="nds-combo-box__control-wrap">
    <input
      class="nds-combo-box__control"
      id="{{inputId}}"
      type="text"
      role="combobox"
      autocomplete="off"
      aria-autocomplete="list"
      aria-expanded="{{expanded}}"
      aria-controls="{{listboxId}}"{{ariaDescribedByAttr}}{{ariaInvalidAttr}}{{disabledAttr}}{{valueAttr}}
    />
    <span class="nds-combo-box__icon" aria-hidden="true">
      <svg class="nds-combo-box__icon-svg" focusable="false">
        <use href="#nds-icon-caret"></use>
      </svg>
    </span>
  </div>{{menuBlock}}{{hintBlock}}{{errorBlock}}{{liveBlock}}
</div>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html ()
```html
<div class="nds-combo-box nds-combo-box--error">
  <div class="nds-combo-box__label-row">
    <label class="nds-combo-box__label" for="docs-combo-live">
      Local government area
    </label>
    <span class="nds-combo-box__required" aria-hidden="true">
      *
    </span>
  </div>
  <div class="nds-combo-box__control-wrap">
    <input class="nds-combo-box__control" id="docs-combo-live" type="text" role="combobox" autocomplete="off" aria-autocomplete="list" aria-expanded="false" aria-controls="docs-combo-live-listbox" aria-describedby="docs-combo-live-error" aria-invalid="true" value="Ikeja" />
    <span class="nds-combo-box__icon" aria-hidden="true">
      <svg class="nds-combo-box__icon-svg" focusable="false" aria-hidden="true">
        <use href="#nds-icon-caret">
        </use>
      </svg>
    </span>
  </div>
  <div class="nds-select__menu" hidden>
    <ul class="nds-select__menu-list" id="docs-combo-live-listbox" role="listbox" aria-label="Local government area">
    </ul>
  </div>
  <p class="nds-combo-box__error" id="docs-combo-live-error" role="alert">
    <svg class="nds-combo-box__error-icon" width="16" height="16" focusable="false" aria-hidden="true">
      <use href="#nds-icon-error">
      </use>
    </svg>
    <span>
      Select an LGA from the list
    </span>
  </p>
</div>
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Combo box

# Combo box
 Lets people pick one answer from a long list by typing to filter it, like an LGA, a country or a
ministry.

 Updated 12 November 2026

#### Live example

 Combo box
Reset

 Local government area
 *

 Select an LGA from the list

 Controls
Reset

 | Property | Control | What it does |
| State | Filled Select an option Default Filled Focus Open Open long list Open no results Disabled | Default, filled, focus, open, open long list, open no results, disabled |
| Error | On Off | Shows the error message and a red border |

 \n \n \n Local government area\n \n \n *\n \n
\n \n \n \n \n \n
\n \n \n \n
\n \n \n \n Select an LGA from the list\n \n

\n
","lang":"html"}]}]"> Combo box

 Copy HTML

 ` Local government area * Select an LGA from the list `

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 A combo box is a text field with a list underneath. As people type, the list shrinks to the matches.
Only answers from the list are accepted.

#### Use a combo box for

- Long lists people know the answer to, like LGAs or countries
- Lists of more than about 15 options
- Ministries, agencies and other official names
#### Don’t use a combo box for

- 7 to 15 options (use a select)
- Fewer than 7 options (use radios)
- Answers people type freely (use a text input)

#### States
 What people see as they type. The list opens under the field and shows up to 6 matches before it
scrolls.

 Local government area
 *

 Start typing, then choose from the list

#### Default
 The label and an empty field, with a caret to show it opens.

 Local government area
 *

- Ikeja

- Ikorodu

 2 matches.

#### Open
 Matches show as people type. The option the keyboard is on has a 2px border.

 Local government area
 *

 No matches for ‘Ikx’

 Check the spelling, or type fewer letters

 No matches for Ikx.

#### Open, no results
 Says nothing matched and how to recover.

 Local government area
 *

 Select an LGA from the list

#### Error
 Says what to fix, with a red border. What people typed stays.

#### Specifications
 The properties of Form/Combo box. The same in HTML, WordPress and React.

 Combo box properties | Property | Type | Possible values | Description |
| state | string | default default filled focus open disabled | Open shows the list. It scrolls after 6 options, with a visible scrollbar. |
| error | boolean | false default true | Shows the error message and a red border. |
| options | array | { value, label } | The full list. Only these values are accepted. |

In code, follow the WAI-ARIA combobox pattern: ` ` and a ` `. Announce the number of matches with `aria-live="polite"`.

#### Tokens
 Combo box tokens and contrast | Part | Token | Contrast on the page |
| Border | border/strong, 1px | 4.2:1 |
| Border when focused | border/dark, 2px | 14.3:1 |
| Border in an error | status/error/surface, 1px (2px when focused) | 4.9:1 |
| Menu | surface/container, border/default 1px, radius/050 · below the field | Exempt |
| Option the keyboard is on | border/dark, 2px | 14.3:1 |
| Option height | spacing/500 (40px) | — |

#### Use cases

#### Do

 Local government area
 *

- Ikeja

- Ikorodu

 2 matches.

 Filter as people type, and keep the matches in the same order as the full list.

#### Don’t

 Local government area
 *

- Agege

- Ajeromi-Ifelodun

 Don’t use a combo box for a short list. If there are 15 options or fewer, use a select.

#### Layout
 How the field and its list sit on a form.

 List under the field
Opens 4px below the field, the same width as the field.

 6 options, then scroll
The 7th option is cut in half, so it’s clear there are more.

 40px options Every option is 40px tall, for touch.
 Full width on mobile
Like every field, it fills the width on mobile.

#### Copywriting
 How to write the label, hint and messages.

 Write the label in full “Local government area (LGA)”, not just “LGA”.

 Say what to do A hint like “Start typing, then choose from the list”.

 Say how to recover “No LGA matches ‘lkj’. Check the spelling.”

#### Examples
 Combo box copywriting examples | Write | Don’t write | Why |
| Local government area (LGA) | Select LGA | Says what to enter, in full. |
| Start typing, then choose from the list | Type to search | Says what happens next. |
| No LGA matches ‘lkj’. Check the spelling. | No results | Says how to recover. |

#### Accessibility
 Follows the WAI-ARIA combobox pattern, so screen readers announce the field, the list and how many
matches there are.

 Keyboard interaction for Combo box | Key | What it does |
| ↓ ↑ | Moves through the options. |
| Enter | Chooses the option the keyboard is on. |
| Esc | Closes the list and keeps what was typed. |
| Tab | Closes the list and moves on. |

-
 The number of matches is announced with aria-live (WCAG 4.1.3).
-
 The option the keyboard is on has a 2px border, not just a fill (WCAG 1.4.11, 2.4.7).
-
 Selected shows a check and bold text, not colour alone (WCAG 1.4.1).
-
 The list closes on Esc, Tab or a click outside (WCAG 1.4.13).
-
 Options are 40px tall, above the 24px minimum target (WCAG 2.5.8).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [NDS Website — Combo box documentation](https://www.figma.com/design/y1z07EWwEqlBOcsh5jcBWo/NDS-Website?node-id=900-179898&m=dev) figma.com

---

## checkbox

**Description:** Lets people pick one or more answers from a list, or confirm something in a single box.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `label` | string | true |  |  | false | The option, in a few words. The whole label is clickable. |
| `name` | string | false |  |  | false | Form name. Options in one group share a name. |
| `value` | string | false |  |  | false | Value sent when the box is ticked. |
| `checked` | boolean | false | `false` |  | false | Whether the box is ticked. |
| `disabled` | boolean | false | `false` |  | false | Avoid where you can; explain why an option is unavailable instead. |

#### Canonical HTML Template (`checkbox.html`)

```html
<!--
  NDS Checkbox — canonical markup contract.
  Each option: .nds-checkbox with a native input and a <label for> (whole label clickable).
  The tick is drawn in CSS on .nds-checkbox__control (2px white stroke); no icon sprite required.
  Groups: fieldset.nds-checkbox-group with legend; hint and error linked via aria-describedby on the fieldset.
  Stack options one per line (.nds-checkbox-group__options).
  Error state uses nds-checkbox--error and aria-invalid on the input.
-->

<!-- @example default -->
<div class="{{rootClass}}">
  <input
    class="nds-checkbox__input"
    type="checkbox"
    id="{{inputId}}"
    name="{{name}}"
    value="{{value}}"{{checkedAttr}}{{disabledAttr}}{{ariaInvalidAttr}}
  />
  <label class="nds-checkbox__label" for="{{inputId}}">
    <span class="nds-checkbox__control" aria-hidden="true"></span>
    <span class="nds-checkbox__text">{{label}}</span>
  </label>
</div>
<!-- @end -->

<!-- @example checked -->
<div class="{{rootClass}}">
  <input
    class="nds-checkbox__input"
    type="checkbox"
    id="{{inputId}}"
    name="{{name}}"
    value="{{value}}"{{checkedAttr}}{{disabledAttr}}{{ariaInvalidAttr}}
  />
  <label class="nds-checkbox__label" for="{{inputId}}">
    <span class="nds-checkbox__control" aria-hidden="true"></span>
    <span class="nds-checkbox__text">{{label}}</span>
  </label>
</div>
<!-- @end -->

<!-- @example disabled -->
<div class="{{rootClass}}">
  <input
    class="nds-checkbox__input"
    type="checkbox"
    id="{{inputId}}"
    name="{{name}}"
    value="{{value}}"{{checkedAttr}}{{disabledAttr}}{{ariaInvalidAttr}}
  />
  <label class="nds-checkbox__label" for="{{inputId}}">
    <span class="nds-checkbox__control" aria-hidden="true"></span>
    <span class="nds-checkbox__text">{{label}}</span>
  </label>
</div>
<!-- @end -->

<!-- @example error -->
<div class="{{rootClass}}">
  <input
    class="nds-checkbox__input"
    type="checkbox"
    id="{{inputId}}"
    name="{{name}}"
    value="{{value}}"{{checkedAttr}}{{disabledAttr}}{{ariaInvalidAttr}}
  />
  <label class="nds-checkbox__label" for="{{inputId}}">
    <span class="nds-checkbox__control" aria-hidden="true"></span>
    <span class="nds-checkbox__text">{{label}}</span>
  </label>
</div>
<!-- @end -->

<!-- @example group -->
<fieldset class="nds-checkbox-group"{{fieldsetDescribedBy}}>
  <legend class="nds-checkbox-group__legend">{{legend}}</legend>
  <p class="nds-checkbox-group__hint" id="{{hintId}}">{{hint}}</p>
  <div class="nds-checkbox-group__options">
    {{optionsHtml}}
  </div>{{errorBlock}}
</fieldset>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (HTML)
```html
<div class="nds-checkbox">
  <input class="nds-checkbox__input" type="checkbox" id="email" name="contact" value="email" />
  <label class="nds-checkbox__label" for="email">
    <span class="nds-checkbox__control" aria-hidden="true">
    </span>
    <span class="nds-checkbox__text">
      Email
    </span>
  </label>
</div>
```
#### Platform: react (Usage)
```jsx
import { Checkbox } from "@nigerian-design-system/react";

<Checkbox
  label="Email"
  name="contact"
  value="email"
/>
```
#### Platform: wordpress (WordPress)
```html
<!-- wp:nds/checkbox {} -->
<div class="nds-checkbox">
  <input class="nds-checkbox__input" type="checkbox" id="email" name="contact" value="email" />
  <label class="nds-checkbox__label" for="email">
    <span class="nds-checkbox__control" aria-hidden="true">
    </span>
    <span class="nds-checkbox__text">
      Email
    </span>
  </label>
</div>
<!-- /wp:nds/checkbox -->
```
#### Platform: php (Usage)
```php
use NDS\Components\Checkbox;

echo Checkbox::render([
  'label' => 'Email',
  'name' => 'contact',
  'value' => 'email',
]);
```

```scss
.nds-checkbox {
  position: relative;
  font-family: inherit;

  &__label {
    display: inline-flex;
    align-items: center;
    gap: var(--nds-spacing-100);
    margin: 0;
    cursor: pointer;
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
  }

  &__input {
    position: absolute;
    width: var(--nds-spacing-050);
    height: var(--nds-spacing-050);
    padding: 0;
    margin: calc(var(--nds-spacing-050) * -1);
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  &__control {
    box-sizing: border-box;
    position: relative;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--nds-size-icon-md);
    height: var(--nds-size-icon-md);
    border: var(--nds-border-width-thin) solid var(--nds-color-border-strong);
    border-radius: var(--nds-radius-050);
    background-color: var(--nds-color-surface-canvas);
  }

  &__control::after {
    content: '';
    position: absolute;
    display: none;
    width: 0.625rem;
    height: 0.3125rem;
    border: var(--nds-border-width-thick) solid var(--nds-color-text-white);
    border-top: 0;
    border-right: 0;
    transform: rotate(-45deg);
  }

  &__text {
    flex: 1 1 auto;
    min-width: 0;
  }

  &__input:checked ~ &__label &__control {
    border-color: var(--nds-color-action-primary-default);
    background-color: var(--nds-color-action-primary-default);
  }

  &__input:checked ~ &__label &__control::after {
    display: block;
  }

  &__input:focus-visible ~ &__label &__control {
    outline: var(--nds-border-width-thick) solid transparent;
    box-shadow:
      0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
      0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
        var(--nds-color-border-dark);
  }

  &__input:checked:focus-visible ~ &__label &__control {
    border-color: var(--nds-color-action-primary-default);
  }

  &--error &__control {
    border-color: var(--nds-color-status-error-surface);
  }

  &--disabled &__label {
    cursor: not-allowed;
    color: var(--nds-color-text-disabled);
  }

  &--disabled &__control {
    border-color: var(--nds-color-border-subtle);
    background-color: var(--nds-color-surface-muted);
  }

  &--disabled &__input:checked ~ &__label &__control {
    border-color: var(--nds-color-border-subtle);
    background-color: var(--nds-color-border-subtle);
  }

  &--disabled &__input:checked ~ &__label &__control::after {
    border-color: var(--nds-color-text-disabled);
  }

  // Docs-only Active preview (2px border/dark — not the keyboard border/focus ring).
  &--active:not(&--disabled):not(&--error) &__control {
    outline: var(--nds-border-width-thick) solid transparent;
    box-shadow:
      0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
      0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
        var(--nds-color-border-dark);
  }

  &--active:not(&--disabled) &__input:checked ~ &__label &__control {
    border-color: var(--nds-color-action-primary-default);
  }
}

.nds-checkbox-group {
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
  font-family: inherit;

  &__legend {
    padding: 0;
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-title-small-size);
    font-weight: var(--nds-typography-title-small-weight);
    line-height: var(--nds-typography-title-small-line-height);
    letter-spacing: var(--nds-typography-title-small-letter-spacing);
  }

  &__hint {
    margin: var(--nds-spacing-100) 0 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  &__error {
    display: flex;
    align-items: flex-start;
    gap: var(--nds-spacing-100);
    margin: var(--nds-spacing-100) 0 0;
    color: var(--nds-color-status-error-surface);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  &__options {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: var(--nds-spacing-150);
    margin-block-start: var(--nds-spacing-100);
    padding: 0;
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Checkbox

# Checkbox
 Lets people pick one or more answers from a list, or tick a single box to confirm something, like
agreeing to the terms.

 Updated 3 November 2026

#### Live example

 Checkbox
Reset

 Email

 Controls
Reset

 | Property | Control | What it does |
| State | Default Select an option Default Active Error Disabled | Default, active, disabled or error |
| Checked | On Off | Ticks the box |
| Label | | The option, in a few words |

 \n \n \n \n \n \n Email\n \n \n
","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { Checkbox } from \"@nigerian-design-system/react\";\n\n ","lang":"jsx"}]},{"id":"wordpress","hint":"WordPress","steps":[{"code":" \n \n \n \n \n \n \n Email\n \n \n
\n ","lang":"html"}]},{"id":"php","hint":"Usage","steps":[{"code":"use NDS\\Components\\Checkbox;\n\necho Checkbox::render([\n 'label' => 'Email',\n 'name' => 'contact',\n 'value' => 'email',\n]);","lang":"php"}]}]"> Checkbox

 Copy HTML

 HTML

 ` Email `

 WordPress

 ` Email `

 Usage

 `import { Checkbox } from "@nigerian-design-system/react" ; `

 Usage

 `use NDS\Components\Checkbox; echo Checkbox::render([ 'label' => 'Email' , 'name' => 'contact' , 'value' => 'email' , ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Checkboxes sit in a group, under a legend that asks the question, and people can tick any number of
them. One checkbox on its own confirms something, like “I agree to the terms”.

#### Use checkboxes for

- Questions where people can choose more than one answer
- A single confirmation, like agreeing to the terms
- Filters people can combine
#### Don’t use checkboxes for

- Exactly one answer (use radios)
- A setting that changes straight away (use a toggle)
- Options laid out in columns (stack them, one per line)

#### States
 The box’s states. Disabled is also available, but explain why an option isn’t available instead
where you can.

 Email

#### Unchecked
 A 20px box with a 1px border/strong outline.

 Email

#### Checked
 action/primary/default fill with a white tick.

 Email

#### Active
 2px border/dark around the control. Not the keyboard focus ring.

 Email

#### Error
 A red border, always with the group’s error message.

#### Specifications
 The properties of the checkbox. The same in HTML, WordPress and React.

 Checkbox properties | Property | Type | Possible values | Description |
| label | string | any text | The option, in a few words. The whole label is clickable. |
| checked | boolean | false default true | Whether the box is ticked. |
| name · value | string | any text | Sent with the form. Options in one group share a name. |
| disabled | boolean | false default true | Avoid where you can: explain why an option isn’t available instead. |

In code, each option is an ` ` with a ` `, so the whole label is clickable. Put the group in a ` ` with a ` `; the hint and error ids go on the
 fieldset’s `aria-describedby`. Stack options one per line.

#### Tokens
 Checkbox tokens and contrast | Part | Token | Contrast on the page |
| Box | 20px (size/icon/md) · radius/050 · surface/canvas | — |
| Border | border/strong, 1px | 4.2:1 |
| Checked fill and tick | action/primary/default · text/white (2px stroke tick) | 5.8:1 |
| Active | border/dark, 2px | 14.3:1 |
| Error | status/error/surface border, with the group’s error message | 4.9:1 |
| Label | Body/medium · text/primary | 17.6:1 |
| Spacing | spacing/100 8px box to label · spacing/150 12px between options · spacing/300 24px in a fieldset | — |

#### Use cases

#### Do

 How would you like us to contact you?
 Select all that apply

 Email

 Phone

 Text message

 Ask the question in the legend and stack the options, one per line.

#### Don’t

 Email

 Don’t put an error on one option. The group gets one error message under the legend.

#### Layout
 How checkboxes are laid out.

 One per line Stack options vertically, never in columns.
 Legend first Then the hint or error, then the options.
 12px between options 24px (spacing/300) inside a fieldset, 32px (spacing/400) between questions.
 Whole label clickable The label is part of the target, so it is easy to tap.
 Same on every screen Options stay one per line on mobile and desktop.

#### Copywriting
 How to write the question, the options and the error.

 Ask in the legend “How would you like us to contact you?”

 Say “Select all that apply” In the hint, so people know they can pick more than one.

 Short options A few words each, starting with a capital.

 No negatives “Send me updates”, not “Don’t send me updates”.

 One error for the group “Select how you want to be contacted”.

 Say what people agree to “I agree to the terms and conditions”, not “I accept”.

#### Examples
 Checkbox copywriting examples | Write | Don’t write | Why |
| Select all that apply | Choose any | Clear instruction. |
| Send me email updates | Don’t send me emails | Positive wording. |
| Select how you want to be contacted | Please select an option | Says what to do. |
| I agree to the terms and conditions | I accept | Says what they agree to. |
| Text message | SMS | Plain words, no jargon. |

#### Accessibility
 Real checkbox inputs with labels, grouped in a fieldset with a legend.

 Keyboard interaction for checkboxes | Key | What it does |
| Tab | Moves to each checkbox in turn. Labels and legends aren’t Tab stops. |
| Shift + Tab | Moves back. |
| Space | Ticks or unticks the checkbox. |

-
 Each checkbox has a <label for>, and the whole label is clickable (WCAG 1.3.1, 2.5.8).
-
 The group is a fieldset with a legend; the hint and error are linked with aria-describedby (WCAG 1.3.1, 3.3.2).
-
 Errors use an icon and text, never only a red border (WCAG 1.4.1, 3.3.1).
-
 The border is 4.2:1 and the checked fill 5.9:1 (WCAG 1.4.11).
-
 Active shows a 2px border/dark border, 14.3:1 (WCAG 2.4.7).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Info and relationships, 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) w3.org
- [WCAG 2.2: Labels or instructions, 3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) w3.org
- [WAI-ARIA Authoring Practices: Checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/) w3.org
- [NDS Text input](/components/text-input/) This site

---

## radio

**Description:** Lets people choose exactly one answer from a short list of options.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `label` | string | true |  |  | false | The option, in a few words. The whole label is clickable. |
| `name` | string | false |  |  | false | Form name. Radios in one group share a name. |
| `value` | string | false |  |  | false | Value sent when this option is chosen. |
| `checked` | boolean | false | `false` |  | false | Whether this option is chosen. Only one in a group. |
| `disabled` | boolean | false | `false` |  | false | Avoid where you can; explain why an option is unavailable instead. |

#### Canonical HTML Template (`radio.html`)

```html
<!--
  NDS Radio — canonical markup contract.
  Each option: .nds-radio with a native input and a <label for> (whole label clickable).
  The selected dot is drawn in CSS on .nds-radio__control; no icon sprite required.
  Groups: fieldset.nds-radio-group with legend; hint and error linked via aria-describedby on the fieldset.
  Stack options one per line (.nds-radio-group__options).
  Error state uses nds-radio--error and aria-invalid on the input.
-->

<!-- @example default -->
<div class="{{rootClass}}">
  <input
    class="nds-radio__input"
    type="radio"
    id="{{inputId}}"
    name="{{name}}"
    value="{{value}}"{{checkedAttr}}{{disabledAttr}}{{ariaInvalidAttr}}
  />
  <label class="nds-radio__label" for="{{inputId}}">
    <span class="nds-radio__control" aria-hidden="true"></span>
    <span class="nds-radio__text">{{label}}</span>
  </label>
</div>
<!-- @end -->

<!-- @example checked -->
<div class="{{rootClass}}">
  <input
    class="nds-radio__input"
    type="radio"
    id="{{inputId}}"
    name="{{name}}"
    value="{{value}}"{{checkedAttr}}{{disabledAttr}}{{ariaInvalidAttr}}
  />
  <label class="nds-radio__label" for="{{inputId}}">
    <span class="nds-radio__control" aria-hidden="true"></span>
    <span class="nds-radio__text">{{label}}</span>
  </label>
</div>
<!-- @end -->

<!-- @example disabled -->
<div class="{{rootClass}}">
  <input
    class="nds-radio__input"
    type="radio"
    id="{{inputId}}"
    name="{{name}}"
    value="{{value}}"{{checkedAttr}}{{disabledAttr}}{{ariaInvalidAttr}}
  />
  <label class="nds-radio__label" for="{{inputId}}">
    <span class="nds-radio__control" aria-hidden="true"></span>
    <span class="nds-radio__text">{{label}}</span>
  </label>
</div>
<!-- @end -->

<!-- @example error -->
<div class="{{rootClass}}">
  <input
    class="nds-radio__input"
    type="radio"
    id="{{inputId}}"
    name="{{name}}"
    value="{{value}}"{{checkedAttr}}{{disabledAttr}}{{ariaInvalidAttr}}
  />
  <label class="nds-radio__label" for="{{inputId}}">
    <span class="nds-radio__control" aria-hidden="true"></span>
    <span class="nds-radio__text">{{label}}</span>
  </label>
</div>
<!-- @end -->

<!-- @example group -->
<fieldset class="nds-radio-group"{{fieldsetDescribedBy}}>
  <legend class="nds-radio-group__legend">{{legend}}</legend>
  <p class="nds-radio-group__hint" id="{{hintId}}">{{hint}}</p>
  <div class="nds-radio-group__options">
    {{optionsHtml}}
  </div>{{errorBlock}}
</fieldset>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (HTML)
```html
<div class="nds-radio">
  <input class="nds-radio__input" type="radio" id="yes" name="name-change" value="yes" />
  <label class="nds-radio__label" for="yes">
    <span class="nds-radio__control" aria-hidden="true">
    </span>
    <span class="nds-radio__text">
      Yes
    </span>
  </label>
</div>
```
#### Platform: react (Usage)
```jsx
import { Radio } from "@nigerian-design-system/react";

<Radio
  label="Yes"
  name="name-change"
  value="yes"
/>
```
#### Platform: wordpress (WordPress)
```html
<!-- wp:nds/radio {} -->
<div class="nds-radio">
  <input class="nds-radio__input" type="radio" id="yes" name="name-change" value="yes" />
  <label class="nds-radio__label" for="yes">
    <span class="nds-radio__control" aria-hidden="true">
    </span>
    <span class="nds-radio__text">
      Yes
    </span>
  </label>
</div>
<!-- /wp:nds/radio -->
```
#### Platform: php (Usage)
```php
use NDS\Components\Radio;

echo Radio::render([
  'label' => 'Yes',
  'name' => 'name-change',
  'value' => 'yes',
]);
```

```scss
.nds-radio {
  position: relative;
  font-family: inherit;

  &__label {
    display: inline-flex;
    align-items: center;
    gap: var(--nds-spacing-100);
    margin: 0;
    cursor: pointer;
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
  }

  &__input {
    position: absolute;
    width: var(--nds-spacing-050);
    height: var(--nds-spacing-050);
    padding: 0;
    margin: calc(var(--nds-spacing-050) * -1);
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  &__control {
    box-sizing: border-box;
    position: relative;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--nds-size-icon-md);
    height: var(--nds-size-icon-md);
    border: var(--nds-border-width-thin) solid var(--nds-color-border-strong);
    border-radius: var(--nds-radius-200);
    background-color: var(--nds-color-surface-canvas);
  }

  &__control::after {
    content: '';
    position: absolute;
    display: none;
    width: 0.625rem;
    height: 0.625rem;
    border-radius: var(--nds-radius-200);
    background-color: var(--nds-color-action-primary-default);
  }

  &__text {
    flex: 1 1 auto;
    min-width: 0;
  }

  &__input:checked ~ &__label &__control {
    border-color: var(--nds-color-action-primary-default);
  }

  &__input:checked ~ &__label &__control::after {
    display: block;
  }

  &__input:focus-visible ~ &__label &__control {
    outline: var(--nds-border-width-thick) solid transparent;
    box-shadow:
      0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
      0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
        var(--nds-color-border-dark);
  }

  &__input:checked:focus-visible ~ &__label &__control {
    border-color: var(--nds-color-action-primary-default);
  }

  &--error &__control {
    border-color: var(--nds-color-status-error-surface);
  }

  &--disabled &__label {
    cursor: not-allowed;
    color: var(--nds-color-text-disabled);
  }

  &--disabled &__control {
    border-color: var(--nds-color-border-subtle);
    background-color: var(--nds-color-surface-muted);
  }

  &--disabled &__input:checked ~ &__label &__control {
    border-color: var(--nds-color-border-subtle);
    background-color: var(--nds-color-surface-muted);
  }

  &--disabled &__input:checked ~ &__label &__control::after {
    background-color: var(--nds-color-text-disabled);
  }

  // Docs-only Active preview (2px border/dark — not the keyboard border/focus ring).
  &--active:not(&--disabled):not(&--error) &__control {
    outline: var(--nds-border-width-thick) solid transparent;
    box-shadow:
      0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
      0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
        var(--nds-color-border-dark);
  }

  &--active:not(&--disabled) &__input:checked ~ &__label &__control {
    border-color: var(--nds-color-action-primary-default);
  }
}

.nds-radio-group {
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
  font-family: inherit;

  &__legend {
    padding: 0;
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-title-small-size);
    font-weight: var(--nds-typography-title-small-weight);
    line-height: var(--nds-typography-title-small-line-height);
    letter-spacing: var(--nds-typography-title-small-letter-spacing);
  }

  &__hint {
    margin: var(--nds-spacing-100) 0 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  &__error {
    display: flex;
    align-items: flex-start;
    gap: var(--nds-spacing-100);
    margin: var(--nds-spacing-100) 0 0;
    color: var(--nds-color-status-error-surface);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  &__options {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: var(--nds-spacing-150);
    margin-block-start: var(--nds-spacing-100);
    padding: 0;
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Radio

# Radio
 Lets people choose exactly one answer from a short list of options.

 Updated 4 November 2026

#### Live example

 Radio
Reset

 Yes

 Controls
Reset

 | Property | Control | What it does |
| State | Default Select an option Default Active Error Disabled | Default, active, disabled or error |
| Selected | On Off | Selects the option |
| Label | | The option, in a few words |

 \n \n \n \n \n \n Yes\n \n \n
","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { Radio } from \"@nigerian-design-system/react\";\n\n ","lang":"jsx"}]},{"id":"wordpress","hint":"WordPress","steps":[{"code":" \n \n \n \n \n \n \n Yes\n \n \n
\n ","lang":"html"}]},{"id":"php","hint":"Usage","steps":[{"code":"use NDS\\Components\\Radio;\n\necho Radio::render([\n 'label' => 'Yes',\n 'name' => 'name-change',\n 'value' => 'yes',\n]);","lang":"php"}]}]"> Radio

 Copy HTML

 HTML

 ` Yes `

 WordPress

 ` Yes `

 Usage

 `import { Radio } from "@nigerian-design-system/react" ; `

 Usage

 `use NDS\Components\Radio; echo Radio::render([ 'label' => 'Yes' , 'name' => 'name-change' , 'value' => 'yes' , ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Radios sit in a group, under a legend that asks the question, and people can choose only one. Use
them for fewer than 7 options, so people can see them all.

#### Use radios for

- Questions with exactly one answer
- Fewer than 7 options
- Yes or no questions
#### Don’t use radios for

- More than one answer (use checkboxes)
- 7 or more options (use a select)
- A setting that changes straight away (use a toggle)

#### States
 The circle’s states. Disabled is also available, but explain why an option isn’t available instead
where you can.

 Yes

#### Unselected
 A 20px circle with a 1px border/strong outline.

 Yes

#### Selected
 action/primary/default border with a centred inner dot.

 Yes

#### Active
 2px border/dark around the control. Not the keyboard focus ring.

 Yes

#### Error
 A red border, always with the group’s error message.

#### Specifications
 The properties of the radio. The same in HTML, WordPress and React.

 Radio properties | Property | Type | Possible values | Description |
| label | string | any text | The option, in a few words. The whole label is clickable. |
| selected | boolean | false default true | Whether this option is chosen. Only one in a group. |
| name · value | string | any text | Sent with the form. Radios in one group share a name. |
| disabled | boolean | false default true | Avoid where you can: explain why an option isn’t available instead. |

In code, each option is an ` ` with a ` `, so the whole label is clickable. Radios in a group share one `name`. Put the group in a ` ` with a ` `; the hint and error ids go on the fieldset’s `aria-describedby`.

#### Tokens
 Radio tokens and contrast | Part | Token | Contrast on the page |
| Circle | 20px (size/icon/md) · radius/200 · surface/canvas | — |
| Border | border/strong, 1px | 4.2:1 |
| Selected dot | action/primary/default | 5.8:1 |
| Active | border/dark, 2px | 14.3:1 |
| Error | status/error/surface border, with the group’s error message | 4.9:1 |
| Label | Body/medium · text/primary | 17.6:1 |
| Spacing | spacing/100 8px circle to label · spacing/150 12px between options · spacing/300 24px in a fieldset | — |

#### Use cases

#### Do

 Have you contacted us before?
 Select one option

 Yes

 No

 Ask the question in the legend and stack the options, one per line.

#### Don’t

 Yes

 Don’t put an error on one option. The group gets one error message under the legend.

#### Layout
 How radios are laid out.

 One per line Stack options vertically, never in columns.
 Legend first Then the hint or error, then the options.
 12px between options 24px (spacing/300) inside a fieldset, 32px (spacing/400) between questions.
 Whole label clickable The label is part of the target, so it is easy to tap.
 Fewer than 7 options For 7 or more, use a select.

#### Copywriting
 How to write the question, the options and the error.

 Ask in the legend Have you changed your name?
 Keep options short “Yes” and “No”, not full sentences.
 Order them logically Most common first, or a natural order like Yes, No.

 Let everyone answer Add “None of these” or “Prefer not to say” when it applies.

 One error for the group “Select if you have changed your name”.

 Don’t preselect Leave all options empty, so people make a real choice.

#### Examples
 Radio copywriting examples | Write | Don’t write | Why |
| Yes · No | Yes, I have · No, I haven’t | Short. |
| Select if you have changed your name | Please select an option | Says what to do. |
| Have you changed your name? | Name change status | A clear question. |
| Prefer not to say | N/A | Plain words. |
| Text message | SMS | Plain words, no jargon. |

#### Accessibility
 Real radio inputs with labels, grouped in a fieldset with a legend.

 Keyboard interaction for radios | Key | What it does |
| Tab | Enters the group on the selected radio (or the first). Tab again leaves the group. |
| ↑ ↓ ← → | Moves to the next radio and selects it. |
| Space | Selects the focused radio. |

-
 Each radio has a <label for>, and the whole label is clickable (WCAG 1.3.1, 2.5.8).
-
 The group is a fieldset with a legend; the hint and error are linked with aria-describedby (WCAG 1.3.1, 3.3.2).
-
 Radios in a group share one name attribute, so arrow keys move between them (WCAG 2.1.1).
-
 The border is 4.2:1 and the selected inner dot 5.9:1 (WCAG 1.4.11).
-
 Active shows a 2px border/dark border, 14.3:1 (WCAG 2.4.7).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Info and relationships, 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) w3.org
- [WCAG 2.2: Labels or instructions, 3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) w3.org
- [WAI-ARIA Authoring Practices: Radio button](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) w3.org
- [NDS Select](/components/select/) This site

---

## toggle

**Description:** Changes a setting immediately, like turning on email updates in account settings.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `label` | string | true |  |  | false | The setting’s name. It is the switch’s accessible name. |
| `on` | boolean | false | `false` |  | false | Whether the setting is on. |
| `disabled` | boolean | false | `false` |  | false | Avoid where you can: explain why an option isn’t available instead. |
| `hint` | string | false |  |  | false | Optional text describing what happens when the setting is on. |

#### Canonical HTML Template (`toggle.html`)

```html
<!--
  NDS Toggle — canonical markup contract.
  A setting row: label (accessible name), switch button (role="switch"), then On or Off in words.
  Save changes immediately; announce the result with a status message (live region in app code).
  Stack one .nds-toggle per setting. Optional .nds-toggle__hint describes the outcome.
-->

<!-- @example default -->
<div class="{{rootClass}}">
  <div class="nds-toggle__row">
    <span class="nds-toggle__label" id="{{labelId}}">{{label}}</span>
    <div class="nds-toggle__control">
      <button
        type="button"
        class="nds-toggle__switch"
        role="switch"
        aria-checked="{{ariaChecked}}"
        aria-labelledby="{{labelId}}"{{switchDescribedBy}}{{disabledAttr}}
      >
        <span class="nds-toggle__track" aria-hidden="true">
          <span class="nds-toggle__knob"></span>
        </span>
      </button>
      <span class="nds-toggle__status" aria-hidden="true">{{statusText}}</span>
    </div>
  </div>{{hintBlock}}
</div>
<!-- @end -->

<!-- @example on -->
<div class="{{rootClass}}">
  <div class="nds-toggle__row">
    <span class="nds-toggle__label" id="{{labelId}}">{{label}}</span>
    <div class="nds-toggle__control">
      <button
        type="button"
        class="nds-toggle__switch"
        role="switch"
        aria-checked="{{ariaChecked}}"
        aria-labelledby="{{labelId}}"{{switchDescribedBy}}{{disabledAttr}}
      >
        <span class="nds-toggle__track" aria-hidden="true">
          <span class="nds-toggle__knob"></span>
        </span>
      </button>
      <span class="nds-toggle__status" aria-hidden="true">{{statusText}}</span>
    </div>
  </div>{{hintBlock}}
</div>
<!-- @end -->

<!-- @example disabled -->
<div class="{{rootClass}}">
  <div class="nds-toggle__row">
    <span class="nds-toggle__label" id="{{labelId}}">{{label}}</span>
    <div class="nds-toggle__control">
      <button
        type="button"
        class="nds-toggle__switch"
        role="switch"
        aria-checked="{{ariaChecked}}"
        aria-labelledby="{{labelId}}"{{switchDescribedBy}}{{disabledAttr}}
      >
        <span class="nds-toggle__track" aria-hidden="true">
          <span class="nds-toggle__knob"></span>
        </span>
      </button>
      <span class="nds-toggle__status" aria-hidden="true">{{statusText}}</span>
    </div>
  </div>{{hintBlock}}
</div>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (HTML)
```html
<div class="nds-toggle">
  <div class="nds-toggle__row">
    <span class="nds-toggle__label" id="email-updates">
      Email updates
    </span>
    <div class="nds-toggle__control">
      <button type="button" class="nds-toggle__switch" role="switch" aria-checked="false" aria-labelledby="email-updates" >
        <span class="nds-toggle__track" aria-hidden="true">
          <span class="nds-toggle__knob">
          </span>
        </span>
      </button>
      <span class="nds-toggle__status" aria-hidden="true">
        Off
      </span>
    </div>
  </div>
</div>
```
#### Platform: react (Usage)
```jsx
import { Toggle } from "@nigerian-design-system/react";

<Toggle
  label="Email updates"
  onChange={(next) => {
    // Save immediately, then announce e.g. "Email updates turned on"
  }}
/>
```
#### Platform: wordpress (WordPress)
```html
<!-- wp:nds/toggle {} -->
<div class="nds-toggle">
  <div class="nds-toggle__row">
    <span class="nds-toggle__label" id="email-updates">
      Email updates
    </span>
    <div class="nds-toggle__control">
      <button type="button" class="nds-toggle__switch" role="switch" aria-checked="false" aria-labelledby="email-updates" >
        <span class="nds-toggle__track" aria-hidden="true">
          <span class="nds-toggle__knob">
          </span>
        </span>
      </button>
      <span class="nds-toggle__status" aria-hidden="true">
        Off
      </span>
    </div>
  </div>
</div>
<!-- /wp:nds/toggle -->
```
#### Platform: php (Usage)
```php
use NDS\Components\Toggle;

echo Toggle::render([
  'label' => 'Email updates',
]);
```

```scss
.nds-toggle {
  font-family: inherit;

  &__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--nds-spacing-150);
  }

  &__label {
    flex: 1 1 auto;
    min-width: 0;
    margin: 0;
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__control {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    gap: var(--nds-spacing-100);
  }

  &__switch {
    flex-shrink: 0;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    cursor: pointer;
    font: inherit;
    line-height: 0;

    &:disabled {
      cursor: not-allowed;
    }

    &:focus {
      outline: none;
    }

    &:focus-visible .nds-toggle__track {
      outline: var(--nds-border-width-thick) solid transparent;
      box-shadow:
        0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
        0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
          var(--nds-color-border-dark);
    }
  }

  &__track {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    width: var(--nds-spacing-500);
    height: var(--nds-spacing-300);
    padding: var(--nds-spacing-025);
    border-radius: var(--nds-radius-200);
    background-color: var(--nds-color-text-muted);
    justify-content: flex-start;
    transition: background-color 0.15s ease;
  }

  &__knob {
    display: block;
    flex-shrink: 0;
    width: var(--nds-size-icon-md);
    height: var(--nds-size-icon-md);
    border-radius: var(--nds-radius-200);
    background-color: var(--nds-color-surface-canvas);
  }

  &__status {
    flex-shrink: 0;
    margin: 0;
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
  }

  &__hint {
    margin: var(--nds-spacing-100) 0 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  &--on &__track {
    background-color: var(--nds-color-action-primary-default);
    justify-content: flex-end;
  }

  &--disabled &__label,
  &--disabled &__status {
    color: var(--nds-color-text-disabled);
  }

  &--disabled &__track {
    background-color: var(--nds-color-surface-container);
  }

  // Docs-only Active preview (2px border/dark — not the keyboard border/focus ring).
  &--active:not(&--disabled) &__track {
    outline: var(--nds-border-width-thick) solid transparent;
    box-shadow:
      0 0 0 var(--nds-border-width-thin) var(--nds-color-surface-canvas),
      0 0 0 calc(var(--nds-border-width-thin) + var(--nds-border-width-thick))
        var(--nds-color-border-dark);
  }
}

@media (prefers-reduced-motion: reduce) {
  .nds-toggle__track {
    transition: none;
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Toggle

# Toggle
 Changes a setting immediately, like turning on email updates in account settings. The change is
saved straight away, so there is no submit button.

 Updated 4 November 2026

#### Live example

 Toggle
Reset

 Off

 Controls
Reset

 | Property | Control | What it does |
| State | Default Select an option Default Active Disabled | Default, active or disabled |
| On | On Off | Switches the setting on |
| Label | | The setting, in a few words |

 \n \n \n Email updates\n \n \n \n \n \n \n \n \n \n Off\n \n
\n
\n
","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { Toggle } from \"@nigerian-design-system/react\";\n\n {\n // Save immediately, then announce e.g. \"Email updates turned on\"\n }}\n/>","lang":"jsx"}]},{"id":"wordpress","hint":"WordPress","steps":[{"code":" \n \n \n \n Email updates\n \n \n \n \n \n \n \n \n \n Off\n \n
\n
\n
\n ","lang":"html"}]},{"id":"php","hint":"Usage","steps":[{"code":"use NDS\\Components\\Toggle;\n\necho Toggle::render([\n 'label' => 'Email updates',\n]);","lang":"php"}]}]"> Toggle

 Copy HTML

 HTML

 ` Email updates Off `

 WordPress

 ` Email updates Off `

 Usage

 `import { Toggle } from "@nigerian-design-system/react" ; { // Save immediately, then announce e.g. "Email updates turned on" }} />`

 Usage

 `use NDS\Components\Toggle; echo Toggle::render([ 'label' => 'Email updates' , ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Use a toggle when a setting should take effect as soon as someone flips it — account preferences,
notifications, and similar controls.

#### Use a toggle for

- Settings that take effect straight away
- Turning one feature on or off
- Account preferences, like email updates
#### Don’t use a toggle for

- Anything in a form with a submit button (use a checkbox)
- More than two options (use radios)
- Agreeing to terms (use a checkbox)

#### States
 The toggle’s states. On and Off are always shown in words next to the track. When a setting is
disabled, say why next to it on the page—not only in the status word.

 Off

#### Off
 A 40 × 24 track in text/muted, with “Off” in words.

 On

#### On
 action/primary/default track, knob to the right, with “On”.

 Off

#### Active
 2px border/dark around the track. Not the keyboard focus ring.

 Off

#### Disabled
 Can’t be changed. Say why next to it.

#### Specifications
 The properties of the toggle. The same in HTML, WordPress and React.

 Toggle properties | Property | Type | Possible values | Description |
| label | string | any text | The setting’s name. It is the switch’s accessible name. |
| on | boolean | false default true | Whether the setting is on. |
| disabled | boolean | false default true | Avoid where you can: explain why an option isn’t available instead. |

In code, use a ` ` with `role="switch"` and `aria-checked`, named by the visible label with `aria-labelledby`. Save the
 change straight away, then announce the result with a status message.

#### Tokens
 Toggle tokens and contrast | Part | Token | Contrast on the page |
| Track | spacing/500 × spacing/300 (40 × 24px) · radius/200 | — |
| Off track | text/muted | 6.6:1 |
| On track | action/primary/default | 5.8:1 |
| Active | border/dark, 2px | 14.3:1 |
| Knob | size/icon/md (20px) · surface/canvas | — |
| Label | Body/medium · text/primary | 17.6:1 |
| Spacing | spacing/100 (8px) between track and On or Off text | — |

#### Use cases

#### Do

 On

 Use a toggle for a setting that saves straight away, and show On or Off in words.

#### Don’t

 Off

 Don’t use a toggle inside a form with a submit button. Use a checkbox.

#### Layout
 How toggles are laid out.

 Name first Put the setting’s name before the toggle, on the same row.
 One setting per row Stack settings, one per line.
 40 × 24 track Then “On” or “Off” in words, 8px after the track.
 Saves straight away No submit button. The change is saved immediately.
 Show the result Announce the change in a status message, for example “Email updates turned on”.

#### Copywriting
 How to name the setting and confirm the change.

 Name the setting “Email updates”, not “Do you want email updates?”
 Say On and Off The words beside the track, not only the colour.
 Describe the outcome A hint like “We’ll email you when your application changes”.

 No double negatives “Email updates”, not “Disable email updates”.
 Confirm the change “Email updates turned on”.
 Same words everywhere Use the same setting name on every page.

#### Examples
 Toggle copywriting examples | Write | Don’t write | Why |
| Email updates | Do you want to receive email updates? | A short name for the setting. |
| Email updates turned on | Settings saved successfully! | Says what changed. |
| Show my phone number | Hide my phone number: Off | No double negatives. |
| On · Off | Yes · No | Matches a switch. |
| We’ll email you when your application changes | Toggle to receive notifications | Says what happens. |

#### Accessibility
 A button with role=“switch”, labelled by the setting name, with On or Off shown in words.

 Keyboard interaction for toggles | Key | What it does |
| Tab | Moves focus to the switch. |
| Shift+Tab | Moves focus back to the previous element. |
| Space or Enter | Switches the setting on or off straight away. |

-
 The switch is a button with role="switch" and aria-checked, named by the visible label (WCAG 4.1.2).
-
 On or Off is shown in words beside the track, not by colour alone (WCAG 1.4.1).
-
 When the setting changes, announce the result in a status message (WCAG 4.1.3).
-
 The off track is 6.6:1 and the on track 5.9:1 against the page (WCAG 1.4.11).
-
 Active shows a 2px border/dark focus ring around the track (WCAG 2.4.7).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Name, role, value, 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) w3.org
- [WCAG 2.2: Status messages, 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) w3.org
- [WAI-ARIA Authoring Practices: Switch](https://www.w3.org/WAI/ARIA/apg/patterns/switch/) w3.org
- [NDS Checkbox](/components/checkbox/) This site

---

## search-field

**Description:** Site or list search with a submit button. Sits in the header or at the top of a results page.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `state` | enum | false | `"default"` | `default`, `active`, `disabled` | false | Active is focus, from the browser. There’s no error state: an empty search shows a message, not an error. |
| `showLabel` | boolean | false | `false` |  | false | Off in the header, where the label is visually hidden. On for a search results page. |
| `placeholder` | string | false | `"Search website"` |  | false | Says what it searches, like “Search services”. Search is the only field that uses a placeholder. |

#### Canonical HTML Template (`search-field.html`)

```html
<!--
  NDS Search field — canonical markup contract.
  Wrap in <form role="search">. Always include a <label> (use .nds-sr-only when showLabel is off).
  Search button is type="submit" with aria-label="Search". Clear is type="button" with aria-label="Clear search".
  Hide the browser’s own clear control in CSS. No error state: empty search shows a message, not an error.
-->

<!-- @example default -->
<form class="nds-text-input nds-text-input--search" role="search" action="{{action}}" method="get">
  <label class="nds-text-input__label nds-sr-only" for="{{inputId}}">{{label}}</label>
  <div class="nds-text-input__control-wrap">
    <input
      class="nds-text-input__control"
      type="search"
      id="{{inputId}}"
      name="{{name}}"{{placeholderAttr}}{{valueAttr}}
    />
    <button type="submit" class="nds-text-input__search-action" aria-label="{{searchButtonLabel}}">
      <svg class="nds-text-input__search-icon" aria-hidden="true" focusable="false">
        <use href="{{searchIconHref}}"></use>
      </svg>
    </button>
  </div>
</form>
<!-- @end -->

<!-- @example active -->
<form class="nds-text-input nds-text-input--search nds-text-input--active" role="search" action="{{action}}" method="get">
  <label class="nds-text-input__label nds-sr-only" for="{{inputId}}">{{label}}</label>
  <div class="nds-text-input__control-wrap">
    <input
      class="nds-text-input__control"
      type="search"
      id="{{inputId}}"
      name="{{name}}"{{placeholderAttr}}{{valueAttr}}
    />
    <button type="button" class="nds-text-input__clear" aria-label="Clear search">
      <svg class="nds-text-input__clear-icon" aria-hidden="true" focusable="false">
        <use href="{{clearIconHref}}"></use>
      </svg>
    </button>
    <button type="submit" class="nds-text-input__search-action" aria-label="{{searchButtonLabel}}">
      <svg class="nds-text-input__search-icon" aria-hidden="true" focusable="false">
        <use href="{{searchIconHref}}"></use>
      </svg>
    </button>
  </div>
</form>
<!-- @end -->

<!-- @example disabled -->
<form class="nds-text-input nds-text-input--search nds-text-input--disabled" role="search" action="{{action}}" method="get">
  <label class="nds-text-input__label nds-sr-only" for="{{inputId}}">{{label}}</label>
  <div class="nds-text-input__control-wrap">
    <input
      class="nds-text-input__control"
      type="search"
      id="{{inputId}}"
      name="{{name}}"{{placeholderAttr}}
      disabled
    />
    <button type="submit" class="nds-text-input__search-action" aria-label="{{searchButtonLabel}}" disabled>
      <svg class="nds-text-input__search-icon" aria-hidden="true" focusable="false">
        <use href="{{searchIconHref}}"></use>
      </svg>
    </button>
  </div>
</form>
<!-- @end -->

<!-- @example with-label -->
<form class="nds-text-input nds-text-input--search" role="search" action="{{action}}" method="get">
  <div class="nds-text-input__label-row">
    <label class="nds-text-input__label" for="{{inputId}}">{{label}}</label>
    <span class="nds-text-input__required" aria-hidden="true">*</span>
  </div>
  <div class="nds-text-input__control-wrap">
    <input
      class="nds-text-input__control"
      type="search"
      id="{{inputId}}"
      name="{{name}}"{{placeholderAttr}}{{valueAttr}}
    />
    <button type="submit" class="nds-text-input__search-action" aria-label="{{searchButtonLabel}}">
      <svg class="nds-text-input__search-icon" aria-hidden="true" focusable="false">
        <use href="{{searchIconHref}}"></use>
      </svg>
    </button>
  </div>
</form>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html ()
```html
<form class="nds-text-input nds-text-input--search" role="search" action="/search" method="get">
  <div class="nds-text-input__label-row">
    <label class="nds-text-input__label" for="docs-search-live">
      Search website
    </label>
    <span class="nds-text-input__required" aria-hidden="true">
      *
    </span>
  </div>
  <div class="nds-text-input__control-wrap">
    <input class="nds-text-input__control" type="search" id="docs-search-live" name="q" placeholder="Search website" />
    <button type="submit" class="nds-text-input__search-action" aria-label="Search">
      <svg class="nds-text-input__search-icon" aria-hidden="true" focusable="false">
        <use href="#nds-icon-search">
        </use>
      </svg>
    </button>
  </div>
</form>
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Search field

# Search field
 Lets people search the whole site, or a long list like services, news or publications. It sits in
the header or at the top of a results page.

 Updated 12 November 2026

#### Live example

 Search field
Reset

 Search website
 *

 Controls
Reset

 | Property | Control | What it does |
| State | Default Select an option Default Active Disabled | Default, active (focused), disabled |
| Label | On Off | Show the label on a search results page |

 \n \n \n Search website\n \n \n *\n \n
\n \n \n \n \n \n
\n ","lang":"html"}]}]"> Search field

 Copy HTML

 ` Search website * `

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 A search field is a text input with a search button. The placeholder says what it searches, and a
hidden label gives screen readers the same words.

#### Use a search field for

- Searching the whole site from the header
- Searching a long list, like services, news or publications
- A search results page, with the label shown
#### Don’t use a search field for

- Filtering a short list people can scan (show the list)
- A question on a form (use a text input)
- Picking one answer from a long list (use a combo box)

#### States
 Three states, and an option to show the label. Once people type, a Clear button appears so they can
start again.

 Search website

#### Default
 The placeholder says what the field searches.

 Search website

#### Active
 Focused, with a 2px border. The Clear button shows once people type.

 Search website

#### Disabled
 Use rarely. If search can’t be used, hide it instead.

 Search website
 *

#### With label
 On a search results page, show the label so people know what they searched.

#### Specifications
 The properties of Form/Search field. The same in HTML, WordPress and React.

 Search field properties | Property | Type | Possible values | Description |
| state | string | default default active disabled | Active is focus, from the browser. There’s no error state: an empty search shows a message, not an error. |
| showLabel | boolean | false default true | Off in the header, where the label is visually hidden. On for a search results page. |
| placeholder | string | Search website default | Says what it searches, like “Search services”. Search is the only field that uses a placeholder. |

In code, wrap the field in ` `, give the input a ` ` (visually hidden when showLabel is off), and make the search button a
 real submit button with `aria-label="Search"`. Hide the browser’s own clear button.

#### Tokens
 Search field tokens and contrast | Part | Token | Contrast on the page |
| Border | border/strong, 1px | 4.2:1 |
| Border when active | border/dark, 2px | 14.3:1 |
| Search button | surface/muted fill, text/primary icon, 40 × 40 | Over 16.4:1 for the icon |
| Placeholder | text/muted, Body/medium | 6.6:1 |
| Typed text | text/primary, Body/medium (16px) | 17.6:1 |
| Corners · height | radius/050 (4px) · spacing/500 (40px tall) | — |

#### Use cases

#### Do

 Search website

 Say what it searches in the placeholder, like “Search services” or “Search news”.

#### Don’t

 Search website

 Don’t show a disabled search field. If search can’t be used, hide it.

#### Layout
 Where the search field sits on a page.

 In the header
Right of the organisation name on desktop. On mobile, a search button opens the field.

 Above the results
On a results page, put it above the results, with the label shown and the number of results.

 40px tall
The field and the button are 40px, above the 24px minimum target.

 16px typed text
Keep typed text at 16px on every screen. It stops iPhones zooming into the field.

#### Copywriting
 How to write the placeholder and the results messages.

 Say what it searches “Search services”, not “Search…” or “Type here”.

 Show what people searched On the results page: “12 results for ‘passport’”.

 Help when nothing is found Suggest checking the spelling, and link to the full list.

#### Examples
 Search field copywriting examples | Write | Don’t write | Why |
| Search services | Search... | Says what it searches. |
| 12 results for ‘passport’ | Results | Confirms what was searched. |
| No results for ‘pasport’. Check the spelling or browse all services. | Nothing found | Says how to recover. |

#### Accessibility
 Built on a native `input type="search"` inside `form role="search"`, so screen readers list it as the
page’s search landmark.

 Keyboard interaction for Search field | Key | What it does |
| Tab | Moves to the field, then to the Clear and Search buttons. |
| Enter | Runs the search. |
| Esc | Clears the field in most browsers. |

-
 The search landmark (role="search") lets screen reader users jump straight to it (WCAG 1.3.1).
-
 A label is always in the code, visually hidden in the header, so the field has a name (WCAG 4.1.2).
-
 The Clear and Search buttons have names, “Clear search” and “Search” (WCAG 4.1.2).
-
 The field and buttons are 40px tall, above the 24px minimum target (WCAG 2.5.8).
-
 The placeholder is 6.6:1, so it stays readable (WCAG 1.4.3).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [NDS Website — Search field documentation](https://www.figma.com/design/y1z07EWwEqlBOcsh5jcBWo/NDS-Website?node-id=900-178577&m=dev) figma.com

---

## input-group

**Description:** Related text fields under one question in a fieldset, such as First, Middle and Last name.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `legend` | string | true |  |  | false | The question. No asterisk: each field marks itself. |
| `direction` | enum | false | `"stacked"` | `stacked`, `row` | false | Stacked on every screen size for names. |
| `error` | boolean | false | `false` |  | false | Shows the error on the field that needs fixing. |
| `fields` | array | true |  |  | false | The parts, each with its own label. Each item is { name, label, autocomplete }. |

#### Canonical HTML Template (`input-group.html`)

```html
<!--
  NDS Input group — canonical markup contract.
  Wrap related text inputs in a fieldset with one legend for the question.
  Link the hint with aria-describedby on the fieldset.
  Each field keeps its own label, optional marker, and error.
  Name fields use autocomplete given-name, additional-name and family-name.
  Direction: stacked (default) on every screen for names; row only for short parts.
-->

<!-- @example stacked -->
<fieldset class="nds-input-group" aria-describedby="{{groupHintId}}">
  <legend class="nds-input-group__legend">{{legend}}</legend>
  <p class="nds-input-group__hint" id="{{groupHintId}}">{{hint}}</p>
  <div class="nds-input-group__fields">
    {{fieldsHtml}}
  </div>
</fieldset>
<!-- @end -->

<!-- @example row -->
<fieldset class="nds-input-group nds-input-group--row" aria-describedby="{{groupHintId}}">
  <legend class="nds-input-group__legend">{{legend}}</legend>
  <p class="nds-input-group__hint" id="{{groupHintId}}">{{hint}}</p>
  <div class="nds-input-group__fields">
    {{fieldsHtml}}
  </div>
</fieldset>
<!-- @end -->

<!-- @example error -->
<fieldset class="nds-input-group" aria-describedby="{{groupHintId}}">
  <legend class="nds-input-group__legend">{{legend}}</legend>
  <p class="nds-input-group__hint" id="{{groupHintId}}">{{hint}}</p>
  <div class="nds-input-group__fields">
    {{fieldsHtml}}
  </div>
</fieldset>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html ()
```html
<fieldset class="nds-input-group" aria-describedby="docs-input-group-live-hint">
  <legend class="nds-input-group__legend">
    Your name
  </legend>
  <p class="nds-input-group__hint" id="docs-input-group-live-hint">
    As it appears on your NIN slip
  </p>
  <div class="nds-input-group__fields">
    <div class="nds-text-input">
      <div class="nds-text-input__label-row">
        <label class="nds-text-input__label" for="docs-input-group-live-first-name">
          First name
        </label>
        <span class="nds-text-input__required" aria-hidden="true">
          *
        </span>
      </div>
      <div class="nds-text-input__control-wrap">
        <input class="nds-text-input__control" type="text" id="docs-input-group-live-first-name" name="first-name" value="Ada" autocomplete="given-name" required />
      </div>
    </div>
    <div class="nds-text-input">
      <div class="nds-text-input__label-row">
        <label class="nds-text-input__label" for="docs-input-group-live-middle-name">
          Middle name
        </label>
        <span class="nds-text-input__optional">
          (optional)
        </span>
      </div>
      <div class="nds-text-input__control-wrap">
        <input class="nds-text-input__control" type="text" id="docs-input-group-live-middle-name" name="middle-name" autocomplete="additional-name" />
      </div>
    </div>
    <div class="nds-text-input">
      <div class="nds-text-input__label-row">
        <label class="nds-text-input__label" for="docs-input-group-live-last-name">
          Last name
        </label>
        <span class="nds-text-input__required" aria-hidden="true">
          *
        </span>
      </div>
      <div class="nds-text-input__control-wrap">
        <input class="nds-text-input__control" type="text" id="docs-input-group-live-last-name" name="last-name" autocomplete="family-name" required />
      </div>
    </div>
  </div>
</fieldset>
```

```scss
.nds-input-group {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--nds-spacing-100);
  max-width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
  font-family: inherit;

  &__legend {
    padding: 0;
    margin: 0;
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-title-small-size);
    font-weight: var(--nds-typography-title-small-weight);
    line-height: var(--nds-typography-title-small-line-height);
    letter-spacing: var(--nds-typography-title-small-letter-spacing);
  }

  &__hint {
    margin: 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  &__fields {
    display: flex;
    flex-direction: column;
    gap: var(--nds-spacing-300);
    padding-block-start: var(--nds-spacing-100);
    min-width: 0;
  }

  &--row &__fields {
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: flex-start;

    > .nds-text-input {
      flex: 1 1 0;
      min-width: 0;
    }
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Input group

# Input group
 Asks one question in several fields, like a person’s name in First, Middle and Last name parts.

 Updated 12 November 2026

#### Live example

 Input group
Reset

 Your name
 As it appears on your NIN slip

 First name
 *

 Middle name
 (optional)

 Last name
 *

 Controls
Reset

 | Property | Control | What it does |
| Direction | Stacked Select an option Stacked Row | Stacked for names, on every screen size |
| Error | On Off | Shows an error on the field that needs fixing |

 \n \n Your name\n \n \n As it appears on your NIN slip\n

\n \n \n \n \n First name\n \n \n *\n \n
\n \n \n
\n
\n \n \n \n Middle name\n \n \n (optional)\n \n
\n \n \n
\n
\n \n \n \n Last name\n \n \n *\n \n
\n \n \n
\n
\n
\n ","lang":"html"}]}]"> Input group

 Copy HTML

 ` Your name As it appears on your NIN slip First name * Middle name (optional) Last name * `

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 An input group wraps related fields in a fieldset, with one legend for the question. Each field keeps
its own label and its own error.

#### Use an input group for

- A person’s name: First, Middle (optional) and Last
- Other answers asked in parts, where each part needs its own label
- Keeping related fields together under one question
#### Don’t use an input group for

- One “Full name” box (always ask for names in parts)
- A date (use the date input)
- Questions that aren’t related (use separate fields)

#### Variants
 Stacked is the one to use. Row is in Figma for short parts, but names always stack.

 Your name
 As it appears on your NIN slip

 First name
 *

 Middle name
 (optional)

 Last name
 *

#### Stacked
 Fields 24px apart, on every screen. Names vary in length.

 Your name
 As it appears on your NIN slip

 First name
 *

 Middle name
 (optional)

 Last name
 *

#### Row
 In Figma for short parts. Not used for names.

 Your name
 As it appears on your NIN slip

 First name
 *

 Middle name
 (optional)

 Last name
 *

 Enter your last name

#### Error
 The field that needs fixing shows its own error message.

#### Specifications
 The properties of Form/Input group. The same in HTML, WordPress and React.

 Input group properties | Property | Type | Possible values | Description |
| legend | string | Your name | The question. No asterisk: each field marks itself. |
| direction | string | stacked default row | Stacked on every screen size for names. |
| error | boolean | false default true | Shows the error on the field that needs fixing. |
| fields | array | { name, label, autocomplete } | The parts, each with its own label. |

In code, use ` ` with a ` `, and `aria-describedby` for the hint. Name fields use autocomplete `given-name`, `additional-name` and `family-name`.

#### Tokens
 Input group tokens and contrast | Part | Token | Contrast on the page |
| Legend | text/primary | 17.6:1 |
| Gap between fields | spacing/300 (24px) | — |
| Field border | border/strong, 1px | 4.2:1 |
| Border in an error | status/error/surface, 1px | 4.9:1 |

#### Use cases

#### Do

 Your name
 As it appears on your NIN slip

 First name
 *

 Middle name
 (optional)

 Last name
 *

 Ask for First, Middle (optional) and Last name, each with its own label.

#### Don’t

 Your name
 As it appears on your NIN slip

 First name
 *

 Middle name
 (optional)

 Last name
 *

 Don’t squeeze name fields into one row. Long names get cut off.

#### Layout
 How the group sits on a form.

 Legend, hint, then fields
In that order, with 8px under the legend.

 24px between fields
Inside the group. 32px to the next question.

 Stacked everywhere
Names vary in length, so the fields stack on every screen.

 Mark optional parts
Put “(optional)” on that field’s own label.

#### Copywriting
 How to write the legend, labels and errors.

 Ask the question in the legend “What is your name?” or “Your name”.

 Label each part First name, Middle name (optional), Last name.

 Say which part is wrong “Enter your last name”, not “Name is invalid”.

#### Examples
 Input group copywriting examples | Write | Don’t write | Why |
| First name · Last name | Full name | Official forms ask for names in parts. |
| Middle name (optional) | Middle name* | Says it can be left blank. |
| Enter your last name | Name is invalid | Says which part to fix. |

#### Accessibility
 A `fieldset` and `legend` tell screen readers the fields belong to one question.

 Keyboard interaction for Input group | Key | What it does |
| Tab | Moves to the next field in the group. |
| Shift+Tab | Moves back to the previous field. |

-
 The legend is read with each field, so people hear the question (WCAG 1.3.1).
-
 Each field has its own visible label (WCAG 3.3.2).
-
 Errors are linked to their field with aria-describedby (WCAG 3.3.1).
-
 Autocomplete lets browsers fill in names (WCAG 1.3.5).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [NDS Website — Input group documentation](https://www.figma.com/design/y1z07EWwEqlBOcsh5jcBWo/NDS-Website?node-id=900-181239&m=dev) figma.com

---

## date-input

**Description:** Lets people enter a date by typing day, month and year, or with a text box and optional calendar.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `legend` | string | true |  |  | false | The question, shown as the fieldset legend or label |
| `type` | enum | false | `"typed"` | `typed`, `picker` | false | Typed boxes, or a text box with a calendar |
| `hint` | string | true |  |  | false | An example date in the format you expect |
| `required` | boolean | false | `false` |  | false | Shows the required marker |
| `disabled` | boolean | false | `false` |  | false | Cannot be used |

#### Canonical HTML Template (`date-input.html`)

```html
<!--
  NDS Date input — canonical markup contract.
  Typed: fieldset with legend, hint, three numeric text boxes (bday-day, bday-month, bday-year).
  Picker: one text box (not type="date") plus a calendar button that opens a dialog.
  Validate on submit, not while typing. Never auto-advance focus between boxes.
  Icon sprite: calendar button uses #nds-icon-calendar; error row uses #nds-icon-error.
-->

<!-- @example typed-default -->
<fieldset class="nds-date-input nds-date-input--typed{{typedModifierClasses}}" id="{{fieldId}}"{{describedByAttr}}>
  <legend class="nds-date-input__legend">{{legend}}{{requiredMarker}}</legend>
  <p class="nds-date-input__hint" id="{{hintId}}">{{hint}}</p>
  <div class="nds-date-input__boxes">
    <div class="nds-date-input__part nds-date-input__part--day{{activePartClass}}">
      <label class="nds-date-input__part-label" for="{{dayId}}">Day</label>
      <div class="nds-date-input__control-wrap">
        <input
          class="nds-date-input__control"
          type="text"
          inputmode="numeric"
          id="{{dayId}}"
          name="{{dayName}}"
          autocomplete="bday-day"{{dayValueAttr}}{{disabledAttr}}{{invalidDayAttr}}
        />
      </div>
    </div>
    <div class="nds-date-input__part nds-date-input__part--month">
      <label class="nds-date-input__part-label" for="{{monthId}}">Month</label>
      <div class="nds-date-input__control-wrap">
        <input
          class="nds-date-input__control"
          type="text"
          inputmode="numeric"
          id="{{monthId}}"
          name="{{monthName}}"
          autocomplete="bday-month"{{monthValueAttr}}{{disabledAttr}}{{invalidMonthAttr}}
        />
      </div>
    </div>
    <div class="nds-date-input__part nds-date-input__part--year">
      <label class="nds-date-input__part-label" for="{{yearId}}">Year</label>
      <div class="nds-date-input__control-wrap">
        <input
          class="nds-date-input__control"
          type="text"
          inputmode="numeric"
          id="{{yearId}}"
          name="{{yearName}}"
          autocomplete="bday-year"{{yearValueAttr}}{{disabledAttr}}{{invalidYearAttr}}
        />
      </div>
    </div>
  </div>{{errorBlock}}
</fieldset>
<!-- @end -->

<!-- @example typed-active -->
<fieldset class="nds-date-input nds-date-input--typed{{typedModifierClasses}}" id="{{fieldId}}"{{describedByAttr}}>
  <legend class="nds-date-input__legend">{{legend}}{{requiredMarker}}</legend>
  <p class="nds-date-input__hint" id="{{hintId}}">{{hint}}</p>
  <div class="nds-date-input__boxes">
    <div class="nds-date-input__part nds-date-input__part--day nds-date-input__part--active">
      <label class="nds-date-input__part-label" for="{{dayId}}">Day</label>
      <div class="nds-date-input__control-wrap">
        <input
          class="nds-date-input__control"
          type="text"
          inputmode="numeric"
          id="{{dayId}}"
          name="{{dayName}}"
          autocomplete="bday-day"{{dayValueAttr}}{{disabledAttr}}{{invalidDayAttr}}
        />
      </div>
    </div>
    <div class="nds-date-input__part nds-date-input__part--month">
      <label class="nds-date-input__part-label" for="{{monthId}}">Month</label>
      <div class="nds-date-input__control-wrap">
        <input
          class="nds-date-input__control"
          type="text"
          inputmode="numeric"
          id="{{monthId}}"
          name="{{monthName}}"
          autocomplete="bday-month"{{monthValueAttr}}{{disabledAttr}}{{invalidMonthAttr}}
        />
      </div>
    </div>
    <div class="nds-date-input__part nds-date-input__part--year">
      <label class="nds-date-input__part-label" for="{{yearId}}">Year</label>
      <div class="nds-date-input__control-wrap">
        <input
          class="nds-date-input__control"
          type="text"
          inputmode="numeric"
          id="{{yearId}}"
          name="{{yearName}}"
          autocomplete="bday-year"{{yearValueAttr}}{{disabledAttr}}{{invalidYearAttr}}
        />
      </div>
    </div>
  </div>{{errorBlock}}
</fieldset>
<!-- @end -->

<!-- @example typed-error -->
<fieldset class="nds-date-input nds-date-input--typed{{typedModifierClasses}}" id="{{fieldId}}"{{describedByAttr}}>
  <legend class="nds-date-input__legend">{{legend}}{{requiredMarker}}</legend>
  <p class="nds-date-input__hint" id="{{hintId}}">{{hint}}</p>
  <div class="nds-date-input__boxes">
    <div class="nds-date-input__part nds-date-input__part--day">
      <label class="nds-date-input__part-label" for="{{dayId}}">Day</label>
      <div class="nds-date-input__control-wrap">
        <input
          class="nds-date-input__control"
          type="text"
          inputmode="numeric"
          id="{{dayId}}"
          name="{{dayName}}"
          autocomplete="bday-day"{{dayValueAttr}}{{disabledAttr}}{{invalidDayAttr}}
        />
      </div>
    </div>
    <div class="nds-date-input__part nds-date-input__part--month">
      <label class="nds-date-input__part-label" for="{{monthId}}">Month</label>
      <div class="nds-date-input__control-wrap">
        <input
          class="nds-date-input__control"
          type="text"
          inputmode="numeric"
          id="{{monthId}}"
          name="{{monthName}}"
          autocomplete="bday-month"{{monthValueAttr}}{{disabledAttr}}{{invalidMonthAttr}}
        />
      </div>
    </div>
    <div class="nds-date-input__part nds-date-input__part--year">
      <label class="nds-date-input__part-label" for="{{yearId}}">Year</label>
      <div class="nds-date-input__control-wrap">
        <input
          class="nds-date-input__control"
          type="text"
          inputmode="numeric"
          id="{{yearId}}"
          name="{{yearName}}"
          autocomplete="bday-year"{{yearValueAttr}}{{disabledAttr}}{{invalidYearAttr}}
        />
      </div>
    </div>
  </div>{{errorBlock}}
</fieldset>
<!-- @end -->

<!-- @example typed-disabled -->
<fieldset class="nds-date-input nds-date-input--typed{{typedModifierClasses}}" id="{{fieldId}}"{{describedByAttr}}>
  <legend class="nds-date-input__legend">{{legend}}{{requiredMarker}}</legend>
  <p class="nds-date-input__hint" id="{{hintId}}">{{hint}}</p>
  <div class="nds-date-input__boxes">
    <div class="nds-date-input__part nds-date-input__part--day">
      <label class="nds-date-input__part-label" for="{{dayId}}">Day</label>
      <div class="nds-date-input__control-wrap">
        <input
          class="nds-date-input__control"
          type="text"
          inputmode="numeric"
          id="{{dayId}}"
          name="{{dayName}}"
          autocomplete="bday-day"{{dayValueAttr}}{{disabledAttr}}{{invalidDayAttr}}
        />
      </div>
    </div>
    <div class="nds-date-input__part nds-date-input__part--month">
      <label class="nds-date-input__part-label" for="{{monthId}}">Month</label>
      <div class="nds-date-input__control-wrap">
        <input
          class="nds-date-input__control"
          type="text"
          inputmode="numeric"
          id="{{monthId}}"
          name="{{monthName}}"
          autocomplete="bday-month"{{monthValueAttr}}{{disabledAttr}}{{invalidMonthAttr}}
        />
      </div>
    </div>
    <div class="nds-date-input__part nds-date-input__part--year">
      <label class="nds-date-input__part-label" for="{{yearId}}">Year</label>
      <div class="nds-date-input__control-wrap">
        <input
          class="nds-date-input__control"
          type="text"
          inputmode="numeric"
          id="{{yearId}}"
          name="{{yearName}}"
          autocomplete="bday-year"{{yearValueAttr}}{{disabledAttr}}{{invalidYearAttr}}
        />
      </div>
    </div>
  </div>{{errorBlock}}
</fieldset>
<!-- @end -->

<!-- @example picker-default -->
<div class="nds-date-input nds-date-input--picker{{pickerModifierClasses}}" id="{{fieldId}}">
  <div class="nds-date-input__label-row">
    <label class="nds-date-input__label" for="{{inputId}}">{{legend}}</label>{{requiredMarker}}
  </div>
  <p class="nds-date-input__hint" id="{{hintId}}">{{hint}}</p>
  <div class="nds-date-input__picker-row">
    <div class="nds-date-input__control-wrap nds-date-input__picker-control">
      <input
        class="nds-date-input__control"
        type="text"
        id="{{inputId}}"
        name="{{inputName}}"{{pickerPlaceholderAttr}}{{pickerValueAttr}}{{describedByAttr}}{{disabledAttr}}{{invalidAttr}}
      />
    </div>
    <button
      type="button"
      class="nds-date-input__calendar-action"
      aria-label="{{calendarLabel}}"{{disabledAttr}}
    >
      <svg class="nds-date-input__calendar-icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-calendar"></use>
      </svg>
    </button>
  </div>{{errorBlock}}
</div>
<!-- @end -->

<!-- @example picker-active -->
<div class="nds-date-input nds-date-input--picker{{pickerModifierClasses}}" id="{{fieldId}}">
  <div class="nds-date-input__label-row">
    <label class="nds-date-input__label" for="{{inputId}}">{{legend}}</label>{{requiredMarker}}
  </div>
  <p class="nds-date-input__hint" id="{{hintId}}">{{hint}}</p>
  <div class="nds-date-input__picker-row">
    <div class="nds-date-input__control-wrap nds-date-input__picker-control">
      <input
        class="nds-date-input__control"
        type="text"
        id="{{inputId}}"
        name="{{inputName}}"{{pickerPlaceholderAttr}}{{pickerValueAttr}}{{describedByAttr}}{{disabledAttr}}{{invalidAttr}}
      />
    </div>
    <button
      type="button"
      class="nds-date-input__calendar-action"
      aria-label="{{calendarLabel}}"{{disabledAttr}}
    >
      <svg class="nds-date-input__calendar-icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-calendar"></use>
      </svg>
    </button>
  </div>{{errorBlock}}
</div>
<!-- @end -->

<!-- @example picker-error -->
<div class="nds-date-input nds-date-input--picker{{pickerModifierClasses}}" id="{{fieldId}}">
  <div class="nds-date-input__label-row">
    <label class="nds-date-input__label" for="{{inputId}}">{{legend}}</label>{{requiredMarker}}
  </div>
  <p class="nds-date-input__hint" id="{{hintId}}">{{hint}}</p>
  <div class="nds-date-input__picker-row">
    <div class="nds-date-input__control-wrap nds-date-input__picker-control">
      <input
        class="nds-date-input__control"
        type="text"
        id="{{inputId}}"
        name="{{inputName}}"{{pickerPlaceholderAttr}}{{pickerValueAttr}}{{describedByAttr}}{{disabledAttr}}{{invalidAttr}}
      />
    </div>
    <button
      type="button"
      class="nds-date-input__calendar-action"
      aria-label="{{calendarLabel}}"{{disabledAttr}}
    >
      <svg class="nds-date-input__calendar-icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-calendar"></use>
      </svg>
    </button>
  </div>{{errorBlock}}
</div>
<!-- @end -->

<!-- @example picker-disabled -->
<div class="nds-date-input nds-date-input--picker{{pickerModifierClasses}}" id="{{fieldId}}">
  <div class="nds-date-input__label-row">
    <label class="nds-date-input__label" for="{{inputId}}">{{legend}}</label>{{requiredMarker}}
  </div>
  <p class="nds-date-input__hint" id="{{hintId}}">{{hint}}</p>
  <div class="nds-date-input__picker-row">
    <div class="nds-date-input__control-wrap nds-date-input__picker-control">
      <input
        class="nds-date-input__control"
        type="text"
        id="{{inputId}}"
        name="{{inputName}}"{{pickerPlaceholderAttr}}{{pickerValueAttr}}{{describedByAttr}}{{disabledAttr}}{{invalidAttr}}
      />
    </div>
    <button
      type="button"
      class="nds-date-input__calendar-action"
      aria-label="{{calendarLabel}}"{{disabledAttr}}
    >
      <svg class="nds-date-input__calendar-icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-calendar"></use>
      </svg>
    </button>
  </div>{{errorBlock}}
</div>
<!-- @end -->

<!--
  Calendar dialog (picker only). Three views: days, months, years. Esc goes back one view.
  Part of the date input picker — not a standalone component.
-->

<!-- @example calendar-days -->
<div class="nds-date-input__calendar" role="application" aria-label="October 2026">
  <div class="nds-date-input__calendar-header">
    <button type="button" class="nds-date-input__calendar-nav" aria-label="Previous month">
      <svg class="nds-date-input__calendar-nav-icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-caret"></use>
      </svg>
    </button>
    <button type="button" class="nds-date-input__calendar-title" aria-live="polite">
      <span class="nds-date-input__calendar-title-text">October 2026</span>
      <svg class="nds-date-input__calendar-title-icon" width="16" height="16" focusable="false" aria-hidden="true">
        <use href="#nds-icon-caret"></use>
      </svg>
    </button>
    <button type="button" class="nds-date-input__calendar-nav" aria-label="Next month">
      <svg class="nds-date-input__calendar-nav-icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-caret"></use>
      </svg>
    </button>
  </div>
  <div class="nds-date-input__calendar-view nds-date-input__calendar-view--days">
    <div class="nds-date-input__calendar-weekdays" aria-hidden="true">
      <span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span><span>Su</span>
    </div>
    <div class="nds-date-input__calendar-grid" role="grid">
      <div class="nds-date-input__calendar-row" role="row">
        <span role="presentation"></span><span role="presentation"></span><span role="presentation"></span>
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell" aria-colindex="4">1</button>
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell">2</button>
        <button type="button" class="nds-date-input__calendar-cell nds-date-input__calendar-cell--unavailable" role="gridcell" disabled aria-disabled="true">3</button>
        <button type="button" class="nds-date-input__calendar-cell nds-date-input__calendar-cell--unavailable" role="gridcell" disabled aria-disabled="true">4</button>
      </div>
      <div class="nds-date-input__calendar-row" role="row">
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell">5</button>
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell">6</button>
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell">7</button>
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell">8</button>
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell">9</button>
        <button type="button" class="nds-date-input__calendar-cell nds-date-input__calendar-cell--unavailable" role="gridcell" disabled aria-disabled="true">10</button>
        <button type="button" class="nds-date-input__calendar-cell nds-date-input__calendar-cell--unavailable" role="gridcell" disabled aria-disabled="true">11</button>
      </div>
      <div class="nds-date-input__calendar-row" role="row">
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell">12</button>
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell">13</button>
        <button type="button" class="nds-date-input__calendar-cell nds-date-input__calendar-cell--selected" role="gridcell" aria-selected="true">14</button>
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell">15</button>
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell">16</button>
        <button type="button" class="nds-date-input__calendar-cell nds-date-input__calendar-cell--unavailable" role="gridcell" disabled aria-disabled="true">17</button>
        <button type="button" class="nds-date-input__calendar-cell nds-date-input__calendar-cell--unavailable" role="gridcell" disabled aria-disabled="true">18</button>
      </div>
      <div class="nds-date-input__calendar-row" role="row">
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell">19</button>
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell">20</button>
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell">21</button>
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell">22</button>
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell">23</button>
        <button type="button" class="nds-date-input__calendar-cell nds-date-input__calendar-cell--unavailable" role="gridcell" disabled aria-disabled="true">24</button>
        <button type="button" class="nds-date-input__calendar-cell nds-date-input__calendar-cell--unavailable" role="gridcell" disabled aria-disabled="true">25</button>
      </div>
      <div class="nds-date-input__calendar-row" role="row">
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell">26</button>
        <button type="button" class="nds-date-input__calendar-cell nds-date-input__calendar-cell--keyboard-focus" role="gridcell" tabindex="0">27</button>
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell">28</button>
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell">29</button>
        <button type="button" class="nds-date-input__calendar-cell" role="gridcell">30</button>
        <button type="button" class="nds-date-input__calendar-cell nds-date-input__calendar-cell--unavailable" role="gridcell" disabled aria-disabled="true">31</button>
      </div>
    </div>
  </div>
</div>
<!-- @end -->

<!-- @example calendar-months -->
<div class="nds-date-input__calendar" role="application" aria-label="2026">
  <div class="nds-date-input__calendar-header">
    <button type="button" class="nds-date-input__calendar-nav" aria-label="Previous year">
      <svg class="nds-date-input__calendar-nav-icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-caret"></use>
      </svg>
    </button>
    <button type="button" class="nds-date-input__calendar-title" aria-live="polite">
      <span class="nds-date-input__calendar-title-text">2026</span>
      <svg class="nds-date-input__calendar-title-icon" width="16" height="16" focusable="false" aria-hidden="true">
        <use href="#nds-icon-caret"></use>
      </svg>
    </button>
    <button type="button" class="nds-date-input__calendar-nav" aria-label="Next year">
      <svg class="nds-date-input__calendar-nav-icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-caret"></use>
      </svg>
    </button>
  </div>
  <div class="nds-date-input__calendar-view nds-date-input__calendar-view--months">
    <div class="nds-date-input__calendar-grid nds-date-input__calendar-grid--choice" role="grid">
      <div class="nds-date-input__calendar-row" role="row">
        <button type="button" class="nds-date-input__calendar-choice nds-date-input__calendar-choice--unavailable" role="gridcell" disabled aria-disabled="true">Jan</button>
        <button type="button" class="nds-date-input__calendar-choice nds-date-input__calendar-choice--unavailable" role="gridcell" disabled aria-disabled="true">Feb</button>
        <button type="button" class="nds-date-input__calendar-choice nds-date-input__calendar-choice--unavailable" role="gridcell" disabled aria-disabled="true">Mar</button>
      </div>
      <div class="nds-date-input__calendar-row" role="row">
        <button type="button" class="nds-date-input__calendar-choice nds-date-input__calendar-choice--unavailable" role="gridcell" disabled aria-disabled="true">Apr</button>
        <button type="button" class="nds-date-input__calendar-choice nds-date-input__calendar-choice--unavailable" role="gridcell" disabled aria-disabled="true">May</button>
        <button type="button" class="nds-date-input__calendar-choice nds-date-input__calendar-choice--unavailable" role="gridcell" disabled aria-disabled="true">Jun</button>
      </div>
      <div class="nds-date-input__calendar-row" role="row">
        <button type="button" class="nds-date-input__calendar-choice nds-date-input__calendar-choice--unavailable" role="gridcell" disabled aria-disabled="true">Jul</button>
        <button type="button" class="nds-date-input__calendar-choice" role="gridcell">Aug</button>
        <button type="button" class="nds-date-input__calendar-choice nds-date-input__calendar-choice--unavailable" role="gridcell" disabled aria-disabled="true">Sep</button>
      </div>
      <div class="nds-date-input__calendar-row" role="row">
        <button type="button" class="nds-date-input__calendar-choice nds-date-input__calendar-choice--selected" role="gridcell" aria-selected="true">Oct</button>
        <button type="button" class="nds-date-input__calendar-choice" role="gridcell">Nov</button>
        <button type="button" class="nds-date-input__calendar-choice" role="gridcell">Dec</button>
      </div>
    </div>
  </div>
</div>
<!-- @end -->

<!-- @example calendar-years -->
<div class="nds-date-input__calendar" role="application" aria-label="2024 to 2035">
  <div class="nds-date-input__calendar-header">
    <button type="button" class="nds-date-input__calendar-nav" aria-label="Previous years">
      <svg class="nds-date-input__calendar-nav-icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-caret"></use>
      </svg>
    </button>
    <button type="button" class="nds-date-input__calendar-title" aria-live="polite">
      <span class="nds-date-input__calendar-title-text">2024 – 2035</span>
    </button>
    <button type="button" class="nds-date-input__calendar-nav" aria-label="Next years">
      <svg class="nds-date-input__calendar-nav-icon" width="20" height="20" focusable="false" aria-hidden="true">
        <use href="#nds-icon-caret"></use>
      </svg>
    </button>
  </div>
  <div class="nds-date-input__calendar-view nds-date-input__calendar-view--years">
    <div class="nds-date-input__calendar-grid nds-date-input__calendar-grid--choice" role="grid">
      <div class="nds-date-input__calendar-row" role="row">
        <button type="button" class="nds-date-input__calendar-choice nds-date-input__calendar-choice--muted" role="gridcell" disabled aria-disabled="true">2024</button>
        <button type="button" class="nds-date-input__calendar-choice nds-date-input__calendar-choice--muted" role="gridcell" disabled aria-disabled="true">2025</button>
        <button type="button" class="nds-date-input__calendar-choice nds-date-input__calendar-choice--selected" role="gridcell" aria-selected="true">2026</button>
      </div>
      <div class="nds-date-input__calendar-row" role="row">
        <button type="button" class="nds-date-input__calendar-choice" role="gridcell">2027</button>
        <button type="button" class="nds-date-input__calendar-choice" role="gridcell">2028</button>
        <button type="button" class="nds-date-input__calendar-choice" role="gridcell">2029</button>
      </div>
      <div class="nds-date-input__calendar-row" role="row">
        <button type="button" class="nds-date-input__calendar-choice" role="gridcell">2030</button>
        <button type="button" class="nds-date-input__calendar-choice" role="gridcell">2031</button>
        <button type="button" class="nds-date-input__calendar-choice" role="gridcell">2032</button>
      </div>
      <div class="nds-date-input__calendar-row" role="row">
        <button type="button" class="nds-date-input__calendar-choice" role="gridcell">2033</button>
        <button type="button" class="nds-date-input__calendar-choice" role="gridcell">2034</button>
        <button type="button" class="nds-date-input__calendar-choice" role="gridcell">2035</button>
      </div>
    </div>
  </div>
</div>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (Paste this markup in your form)
```html
<fieldset class="nds-date-input nds-date-input--typed" id="date-of-birth" aria-describedby="date-of-birth-hint">
  <legend class="nds-date-input__legend">
    Date of birth
    <span class="nds-date-input__required" aria-hidden="true">
      *
    </span>
  </legend>
  <p class="nds-date-input__hint" id="date-of-birth-hint">
    For example, 27 3 2007
  </p>
  <div class="nds-date-input__boxes">
    <div class="nds-date-input__part nds-date-input__part--day">
      <label class="nds-date-input__part-label" for="date-of-birth-day">
        Day
      </label>
      <div class="nds-date-input__control-wrap">
        <input class="nds-date-input__control" type="text" inputmode="numeric" id="date-of-birth-day" name="date-of-birth-day" autocomplete="bday-day" />
      </div>
    </div>
    <div class="nds-date-input__part nds-date-input__part--month">
      <label class="nds-date-input__part-label" for="date-of-birth-month">
        Month
      </label>
      <div class="nds-date-input__control-wrap">
        <input class="nds-date-input__control" type="text" inputmode="numeric" id="date-of-birth-month" name="date-of-birth-month" autocomplete="bday-month" />
      </div>
    </div>
    <div class="nds-date-input__part nds-date-input__part--year">
      <label class="nds-date-input__part-label" for="date-of-birth-year">
        Year
      </label>
      <div class="nds-date-input__control-wrap">
        <input class="nds-date-input__control" type="text" inputmode="numeric" id="date-of-birth-year" name="date-of-birth-year" autocomplete="bday-year" />
      </div>
    </div>
  </div>
</fieldset>
```
#### Platform: wordpress (Usage)
```html
<!-- wp:nds/date-input {} -->
<fieldset class="nds-date-input nds-date-input--typed" id="date-of-birth" aria-describedby="date-of-birth-hint">
  <legend class="nds-date-input__legend">
    Date of birth
    <span class="nds-date-input__required" aria-hidden="true">
      *
    </span>
  </legend>
  <p class="nds-date-input__hint" id="date-of-birth-hint">
    For example, 27 3 2007
  </p>
  <div class="nds-date-input__boxes">
    <div class="nds-date-input__part nds-date-input__part--day">
      <label class="nds-date-input__part-label" for="date-of-birth-day">
        Day
      </label>
      <div class="nds-date-input__control-wrap">
        <input class="nds-date-input__control" type="text" inputmode="numeric" id="date-of-birth-day" name="date-of-birth-day" autocomplete="bday-day" />
      </div>
    </div>
    <div class="nds-date-input__part nds-date-input__part--month">
      <label class="nds-date-input__part-label" for="date-of-birth-month">
        Month
      </label>
      <div class="nds-date-input__control-wrap">
        <input class="nds-date-input__control" type="text" inputmode="numeric" id="date-of-birth-month" name="date-of-birth-month" autocomplete="bday-month" />
      </div>
    </div>
    <div class="nds-date-input__part nds-date-input__part--year">
      <label class="nds-date-input__part-label" for="date-of-birth-year">
        Year
      </label>
      <div class="nds-date-input__control-wrap">
        <input class="nds-date-input__control" type="text" inputmode="numeric" id="date-of-birth-year" name="date-of-birth-year" autocomplete="bday-year" />
      </div>
    </div>
  </div>
</fieldset>
<!-- /wp:nds/date-input -->
```
#### Platform: react (Usage)
```jsx
import { DateInput } from "@nigerian-design-system/react";

<DateInput
  legend="Date of birth"
  type="typed"
  hint="For example, 27 3 2007"
  required
/>
```
#### Platform: php (Usage)
```php
use NDS\Components\DateInput;

echo DateInput::render([
  'legend' => 'Date of birth',
  'type' => 'typed',
  'hint' => 'For example, 27 3 2007',
  'required' => true,
]);
```

```scss
@use 'form-field-border' as form-border;

.nds-date-input {
  --nds-date-input-day-width: calc(var(--nds-spacing-500) + var(--nds-spacing-300));
  --nds-date-input-month-width: calc(var(--nds-spacing-500) + var(--nds-spacing-300));
  --nds-date-input-year-width: calc(var(--nds-spacing-500) + var(--nds-spacing-400));
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--nds-spacing-100);
  max-width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
  font-family: inherit;

  &__legend {
    padding: 0;
    margin: 0;
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-label-medium-size);
    font-weight: var(--nds-typography-label-medium-weight);
    line-height: var(--nds-typography-label-medium-line-height);
    letter-spacing: var(--nds-typography-label-medium-letter-spacing);
  }

  &__label-row {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: var(--nds-spacing-050);
    margin: 0;
  }

  &__label {
    margin: 0;
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-label-medium-size);
    font-weight: var(--nds-typography-label-medium-weight);
    line-height: var(--nds-typography-label-medium-line-height);
    letter-spacing: var(--nds-typography-label-medium-letter-spacing);
  }

  &__required {
    color: var(--nds-color-status-error-surface);
    font-size: var(--nds-typography-label-medium-size);
    font-weight: var(--nds-typography-label-medium-weight);
    line-height: var(--nds-typography-label-medium-line-height);
    letter-spacing: var(--nds-typography-label-medium-letter-spacing);
  }

  &__hint {
    margin: 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  &__boxes {
    display: flex;
    flex-wrap: nowrap;
    align-items: flex-end;
    gap: var(--nds-spacing-100);
  }

  &__part {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: var(--nds-spacing-050);
    flex-shrink: 0;
  }

  &__part--day {
    width: var(--nds-date-input-day-width);
  }

  &__part--month {
    width: var(--nds-date-input-month-width);
  }

  &__part--year {
    width: var(--nds-date-input-year-width);
  }

  &__part-label {
    margin: 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-label-small-size);
    font-weight: var(--nds-typography-label-small-weight);
    line-height: var(--nds-typography-label-small-line-height);
    letter-spacing: var(--nds-typography-label-small-letter-spacing);
  }

  &__control-wrap {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    min-height: var(--nds-spacing-500);
    height: var(--nds-spacing-500);
    @include form-border.nds-form-control-wrap-border-default(var(--nds-color-border-default));
    border-radius: var(--nds-radius-050);
    background-color: var(--nds-color-surface-canvas);
    overflow: hidden;
  }

  &__control {
    box-sizing: border-box;
    flex: 1 1 auto;
    width: 100%;
    min-width: 0;
    min-height: 0;
    height: 100%;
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
    text-align: center;

    &:disabled {
      color: var(--nds-color-text-disabled);
      cursor: not-allowed;
    }

    /* Active = 2px border/dark only (Figma). Suppress the global border/focus ring. */
    &:focus,
    &:focus-visible {
      outline: var(--nds-border-width-thick) solid transparent;
      box-shadow: none;
    }
  }

  &__part--active &__control-wrap {
    @include form-border.nds-form-control-wrap-border-active();
  }

  &__control-wrap:has(&__control:focus) {
    @include form-border.nds-form-control-wrap-border-active();
  }

  &--error &__control-wrap:has(&__control[aria-invalid='true']) {
    @include form-border.nds-form-control-wrap-border-error();
  }

  &--error &__control-wrap:has(&__control[aria-invalid='true']:focus) {
    @include form-border.nds-form-control-wrap-border-error-active();
  }

  &__error {
    display: flex;
    align-items: center;
    gap: var(--nds-spacing-100);
    margin: 0;
    color: var(--nds-color-status-error-surface);
    font-size: var(--nds-typography-label-medium-size);
    font-weight: var(--nds-typography-label-medium-weight);
    line-height: var(--nds-typography-label-medium-line-height);
    letter-spacing: var(--nds-typography-label-medium-letter-spacing);
  }

  &__error-icon {
    flex-shrink: 0;
    width: var(--nds-size-icon-md);
    height: var(--nds-size-icon-md);
    padding-block-start: var(--nds-spacing-025);
    box-sizing: content-box;
    fill: currentColor;
  }

  &--disabled &__legend,
  &--disabled &__label,
  &--disabled &__hint,
  &--disabled &__part-label {
    color: var(--nds-color-text-disabled);
  }

  &--disabled &__control-wrap {
    @include form-border.nds-form-control-wrap-border-disabled();
    background-color: var(--nds-color-surface-muted);
  }

  &--picker {
    gap: var(--nds-spacing-100);
  }

  &__picker-row {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: stretch;
    gap: var(--nds-spacing-100);
    width: 100%;
    max-width: 100%;
    min-width: 0;
  }

  &__picker-control {
    flex: 1 1 auto;
    min-width: 0;
  }

  &--picker:not(&--disabled):not(&--error) &__picker-control:hover {
    @include form-border.nds-form-control-wrap-border-hover();
  }

  &--picker-focus &__picker-control,
  &--picker:not(&--disabled):not(&--error) &__picker-control:has(&__control:focus) {
    @include form-border.nds-form-control-wrap-border-active();
  }

  &--error.nds-date-input--picker &__picker-control {
    @include form-border.nds-form-control-wrap-border-error();
  }

  &--error.nds-date-input--picker &__picker-control:has(&__control:focus) {
    @include form-border.nds-form-control-wrap-border-error-active();
  }

  &__picker-control &__control {
    text-align: start;
  }

  &--picker:not(&--disabled):not(&--error) &__picker-control &__control:focus,
  &--picker:not(&--disabled):not(&--error) &__picker-control &__control:focus-visible {
    outline: var(--nds-border-width-thick) solid transparent;
    box-shadow: none;
  }

  &__calendar-action {
    box-sizing: border-box;
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: var(--nds-spacing-500);
    min-height: var(--nds-spacing-500);
    margin: 0;
    padding: 0;
    @include form-border.nds-form-control-wrap-border-default(var(--nds-color-border-default));
    border-radius: var(--nds-radius-050);
    background-color: var(--nds-color-surface-muted);
    color: var(--nds-color-text-primary);
    cursor: pointer;

    &:disabled {
      color: var(--nds-color-text-disabled);
      background-color: var(--nds-color-surface-muted);
      @include form-border.nds-form-control-wrap-border-disabled();
      cursor: not-allowed;
    }
  }

  &--picker:not(&--disabled):not(&--error) &__calendar-action:hover {
    @include form-border.nds-form-control-wrap-border-hover();
  }

  &--picker:not(&--disabled):not(&--error) &__calendar-action:focus,
  &--picker:not(&--disabled):not(&--error) &__calendar-action:focus-visible {
    outline: var(--nds-border-width-thick) solid transparent;
    box-shadow: none;
    @include form-border.nds-form-control-wrap-border-active();
  }

  &__calendar-icon {
    width: var(--nds-size-icon-md);
    height: var(--nds-size-icon-md);
    fill: currentColor;
  }

  &--disabled &__calendar-action {
    color: var(--nds-color-text-disabled);
    background-color: var(--nds-color-surface-muted);
    border-color: var(--nds-color-border-subtle);
    cursor: not-allowed;
  }

  &__calendar {
    /* Seven square days, six gutters and a padded frame. */
    --nds-date-input-calendar-width: calc(7 * var(--nds-spacing-500) + 6 * var(--nds-spacing-050) + 2 * var(--nds-spacing-200) + 2 * var(--nds-border-width-thin));
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: var(--nds-spacing-100);
    width: var(--nds-date-input-calendar-width);
    max-width: 100%;
    padding: var(--nds-spacing-200);
    border: var(--nds-border-width-thin) solid var(--nds-color-border-default);
    border-radius: var(--nds-radius-100);
    background-color: var(--nds-color-surface-canvas);
    font-family: inherit;
  }

  &__calendar-header {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--nds-spacing-050);
    width: 100%;
  }

  &__calendar-nav {
    box-sizing: border-box;
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: var(--nds-spacing-500);
    height: var(--nds-spacing-500);
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: var(--nds-radius-050);
    background-color: var(--nds-color-surface-subtle);
    color: var(--nds-color-text-primary);
    cursor: pointer;

    &:hover {
      background-color: var(--nds-color-surface-muted);
    }

    &:focus,
    &:focus-visible {
      outline: var(--nds-border-width-thick) solid transparent;
      box-shadow: none;
      @include form-border.nds-form-control-wrap-border-active();
    }
  }

  &__calendar-nav-icon {
    width: var(--nds-size-icon-md);
    height: var(--nds-size-icon-md);
    fill: currentColor;
  }

  &__calendar-nav:first-child &__calendar-nav-icon {
    transform: rotate(90deg);
  }

  &__calendar-nav:last-child &__calendar-nav-icon {
    transform: rotate(-90deg);
  }

  &__calendar-title {
    box-sizing: border-box;
    display: inline-flex;
    flex: 0 1 auto;
    align-items: center;
    justify-content: center;
    gap: var(--nds-spacing-200);
    min-width: 0;
    height: var(--nds-spacing-500);
    margin: 0;
    padding: 0 var(--nds-spacing-150);
    @include form-border.nds-form-control-wrap-border-default(var(--nds-color-border-subtle));
    border-radius: var(--nds-radius-050);
    background-color: var(--nds-color-surface-subtle);
    color: var(--nds-color-text-primary);
    font-family: inherit;
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-emphasized-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
    cursor: pointer;

    &:hover {
      background-color: var(--nds-color-surface-muted);
    }

    &:focus,
    &:focus-visible {
      outline: var(--nds-border-width-thick) solid transparent;
      box-shadow: none;
      @include form-border.nds-form-control-wrap-border-active();
    }
  }

  &__calendar-title-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &__calendar-title-icon {
    flex-shrink: 0;
    width: var(--nds-size-icon-sm);
    height: var(--nds-size-icon-sm);
    fill: currentColor;
  }

  &__calendar-view {
    display: flex;
    flex-direction: column;
    gap: var(--nds-spacing-100);
    width: 100%;
  }

  &__calendar-weekdays {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: var(--nds-spacing-050);
    margin: 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-label-small-size);
    font-weight: var(--nds-typography-label-small-weight);
    line-height: var(--nds-typography-label-small-line-height);
    letter-spacing: var(--nds-typography-label-small-letter-spacing);
    text-align: center;
  }

  &__calendar-grid {
    display: flex;
    flex-direction: column;
    gap: var(--nds-spacing-050);
    width: 100%;
  }

  &__calendar-grid--choice {
    gap: var(--nds-spacing-200);
  }

  &__calendar-grid--choice &__calendar-row {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--nds-spacing-100);
  }

  &__calendar-row {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: var(--nds-spacing-050);
    margin: 0;
    padding: 0;
    border: 0;
  }

  &__calendar-cell,
  &__calendar-choice {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 0;
    min-height: var(--nds-spacing-500);
    margin: 0;
    padding: var(--nds-spacing-050);
    border: var(--nds-border-width-thin) solid transparent;
    border-radius: var(--nds-radius-050);
    background: transparent;
    color: var(--nds-color-text-primary);
    font-family: inherit;
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
    text-align: center;
    cursor: pointer;

    &:focus,
    &:focus-visible {
      outline: var(--nds-border-width-thick) solid transparent;
      box-shadow: none;
      @include form-border.nds-form-control-wrap-border-active();
    }
  }

  &__calendar-cell--selected,
  &__calendar-choice--selected {
    background-color: var(--nds-color-action-primary-default);
    color: var(--nds-color-action-primary-text);
    font-weight: var(--nds-typography-body-medium-emphasized-weight);
    border-color: var(--nds-color-action-primary-default);

    &:focus,
    &:focus-visible {
      background-color: var(--nds-color-action-primary-default);
      color: var(--nds-color-action-primary-text);
      @include form-border.nds-form-control-wrap-border-active();
    }
  }

  &__calendar-cell--keyboard-focus {
    border-color: var(--nds-color-border-dark);
  }

  &__calendar-cell--unavailable,
  &__calendar-choice--unavailable {
    color: var(--nds-color-text-disabled);
    text-decoration: line-through;
    cursor: not-allowed;

    &:focus,
    &:focus-visible {
      @include form-border.nds-form-control-wrap-border-default(var(--nds-color-border-subtle));
    }
  }

  &__calendar-choice--muted {
    color: var(--nds-color-text-disabled);
    text-decoration: line-through;
    cursor: not-allowed;
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Date input

# Date input
 Two ways to give a date: type it into Day, Month and Year boxes, or type it into one box with an
optional calendar to pick from. Both always accept typing, so a calendar is never the only way in.

 Updated 3 November 2026

#### Live example

 Date input
Reset

 Date of birth
 *
 For example, 27 3 2007

 Day

 Month

 Year

 Controls
Reset

 | Property | Control | What it does |
| State | Default Select an option Default Active Error Disabled | Default (empty), active, error or disabled |
| Question | | The legend, as a question |
| Type | Typed Select an option Typed Picker | Typed boxes, or a box with a calendar |

 \n \n Date of birth\n \n *\n \n \n \n For example, 27 3 2007\n

\n \n \n \n Day\n \n \n \n
\n
\n \n \n Month\n \n \n \n
\n
\n \n \n Year\n \n \n \n
\n
\n
\n ","lang":"html"}]},{"id":"wordpress","hint":"Usage","steps":[{"code":" \n \n \n Date of birth\n \n *\n \n \n \n For example, 27 3 2007\n

\n \n \n \n Day\n \n \n \n
\n
\n \n \n Month\n \n \n \n
\n
\n \n \n Year\n \n \n \n
\n
\n
\n \n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { DateInput } from \"@nigerian-design-system/react\";\n\n ","lang":"jsx"}]},{"id":"php","hint":"Usage","steps":[{"code":"use NDS\\Components\\DateInput;\n\necho DateInput::render([\n 'legend' => 'Date of birth',\n 'type' => 'typed',\n 'hint' => 'For example, 27 3 2007',\n 'required' => true,\n]);","lang":"php"}]}]"> Date input

 Copy HTML

 Paste this markup in your form

 ` Date of birth * For example, 27 3 2007 Day Month Year `

 Usage

 ` Date of birth * For example, 27 3 2007 Day Month Year `

 Usage

 `import { DateInput } from "@nigerian-design-system/react" ; `

 Usage

 `use NDS\Components\DateInput; echo DateInput::render([ 'legend' => 'Date of birth' , 'type' => 'typed' , 'hint' => 'For example, 27 3 2007' , 'required' => true, ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Use a typed date input when people know the date, like a date of birth. Use the picker for
appointments and dates they might choose from a calendar.

#### Use a date input for

- Dates people know, like a date of birth (typed)
- Appointments, bookings and start dates (picker)
- Date ranges, as two pickers: “Start date” and “End date”
#### Don’t use a date input for

- An approximate date (ask for month and year, or use a text box)
- A date of birth with a calendar
- Dropdowns for day, month and year

#### States
 Borders change thickness, never opacity: 1px normally, 2px when active.

 Date of birth
 *
 For example, 27 3 2007

 Day

 Month

 Year

#### Default
 Empty boxes, with an example date in the hint.

 Date of birth
 *
 For example, 27 3 2007

 Day

 Month

 Year

#### Active
 The box in use has a 2px border.

 Date of birth
 *
 For example, 27 3 2007

 Day

 Month

 Year

 Date of birth must be a real date

#### Error
 One message for the group. Only the boxes at fault are highlighted.

 Date of birth
 For example, 27 3 2007

 Day

 Month

 Year

#### Disabled
 Can’t be used. Avoid it where you can and say why instead.

#### Calendar
 The date picker’s calendar opens below the text box. It has three views, and Esc goes back one view.
It only comes with the date picker: don’t use it on its own, and never make it the only way to enter
a date.

 October 2026

 Mo Tu We Th Fr Sa Su

 1
 2
 3
 4

 5
 6
 7
 8
 9
 10
 11

 12
 13
 14
 15
 16
 17
 18

 19
 20
 21
 22
 23
 24
 25

 26
 27
 28
 29
 30
 31

#### Days
 Shows one month. The title button switches to months.

 2026

 Jan
 Feb
 Mar

 Apr
 May
 Jun

 Jul
 Aug
 Sep

 Oct
 Nov
 Dec

#### Months
 Choosing a month goes back to days. The title button switches to years.

 2024 – 2035

 2024
 2025
 2026

 2027
 2028
 2029

 2030
 2031
 2032

 2033
 2034
 2035

#### Years
 Shows 12 years at a time. Choosing a year goes back to months.

#### Specifications
 The properties of the date input. The same in HTML, WordPress and React.

 Date input properties | Property | Type | Possible values | Description |
| legend | string | any text | Required. The question, shown as the fieldset legend. |
| type | string | typed default picker | Typed boxes, or a text box with a calendar. |
| hint | string | For example, 27 3 2007 | Required. An example date in the format you expect. |
| minDate, maxDate | string | DD/MM/YYYY | Picker only. Dates outside are unavailable in the calendar and rejected on submit. |

In code, the typed date input is a ` ` with a ` `
and three ` ` boxes. Each
 box has its own label and `autocomplete` of `bday-day`, `bday-month` or `bday-year`. The picker is a single text box (not `type="date"`) and a separate calendar button that opens a dialog. Validate on
 submit, not while people type.

#### Tokens
 Date input tokens and contrast | Part | Token | Contrast on the page |
| Container | Boxes · Form/Input field · border/default 1px, 2px when active | As Text input |
| Legend | Form/Legend · Label/medium · text/primary | 17.6:1 |
| Hint | Form/Hint · Body/small · text/secondary | 6.6:1 |
| Calendar button | Button, Icon only, Medium (40px), with icon/Calendar | Button tokens |
| Error | status/error/surface: text, icon and border | 4.9:1 |
| Selected day | action/primary/default · action/primary/text, bold | 5.8:1 |

#### Use cases

#### Do

 Date of birth
 *
 For example, 27 3 2007

 Day

 Month

 Year

 Use the typed date input for a date of birth, with an example date in the hint.

#### Don’t

 Appointment date
 *

 For example, 14/10/2026

 Don’t make people pick a date of birth from a calendar. Let them type it.

#### Layout
 How a date input sits in a form.

 Boxes stay on one line Day 64, Month 64 and Year 80 wide on every device. Don’t stretch them.
 Picker fills the column The calendar button stays 40 × 40 beside the text box.
 Calendar opens below 336 wide, so it fits a 375 screen. On desktop it overlays the content under it.
 Separate tab stops Each box, the text box and the calendar button.
 Never auto-advance Don’t move focus between boxes or reformat while people type.

#### Copywriting
 How to write hints and error messages.

 Show an example date “For example, 27 3 2007”, in the format you expect.

 Use the question’s words “Date of birth must include a month”.

 Say what is wrong “Date of birth must be a real date”, not “Invalid date”.

 Give the limit “Appointment date must be on or after 27/10/2026”.

 Accept what people type 1 or 01, words for the month, and slashes, dashes, dots or spaces.

 Repeat it in the error summary The same message appears at the top of the page and links to the field.

#### Examples
 Date input copywriting examples | Write | Don’t write | Why |
| Enter your date of birth | Date is required | Says what to do. |
| Date of birth must include a month | Incomplete date | Says what is missing. |
| Date of birth must be a real date | Invalid date | Plain words. |
| Date of birth must be in the past | Date cannot be in the future | Says what it must be. |
| Appointment date must be a weekday | Date not available | Says why. |

#### Accessibility
 Meaning never relies on colour alone: an error has an icon and text, and the calendar uses bold
outlines and strikethroughs for unavailable days.

 Keyboard interaction for date input | Key | What it does |
| Tab | Day → Month → Year in the date input. Text box → calendar button in the picker. |
| Shift + Tab | Moves back. |
| Enter or Space | On the calendar button, opens the calendar with focus on the selected date or today. On a day, chooses it and closes the calendar. |

-
 The date input uses a fieldset with a legend, and each box has its own label (WCAG 1.3.1, 3.3.2).
-
 The calendar is a dialog; each day is a button named in full: “Wednesday 14 October 2026” (WCAG 4.1.2).
-
 Arrows move by day or week, Page Up/Down move by month, and Esc closes the calendar (WCAG 2.1.1).
-
 Errors use an icon and text; only boxes at fault get aria-invalid (WCAG 1.4.1, 3.3.1).
-
 The calendar is never the only way in; people can always type the date.
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Info and relationships, 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) w3.org
- [WCAG 2.2: Labels or instructions, 3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) w3.org
- [WCAG 2.2: Error identification, 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) w3.org
- [WCAG 2.2: Keyboard, 2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) w3.org
- [WCAG 2.2: Name, role, value, 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) w3.org

---

## file-upload

**Description:** Lets people attach a file from their device. Supports one file or several with remove actions.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `label` | string | true |  |  | false | Required. Says what to upload. |
| `inputId` | string | true |  |  | false | Stable id linking label and control |
| `name` | string | true |  |  | false | Form name attribute |
| `accept` | string | false | `".pdf,.jpg,.jpeg,.png"` |  | false | File types people can choose. Say them in the hint too. |
| `hint` | string | false |  |  | false | Types and size limit shown below the upload area |
| `multiple` | boolean | false | `false` |  | false | Shows a list of files. Set the limit with maxFiles in your service. |
| `required` | boolean | false | `false` |  | false | Shows the required marker on the label |
| `disabled` | boolean | false | `false` |  | false | Cannot be used |

#### Canonical HTML Template (`file-upload.html`)

```html
<!--
  NDS File upload — canonical markup contract.
  Use a real input type="file" with label for=, and aria-describedby for hint and error.
  Announce the chosen file in a polite live region. Never replace the input with a div.
-->

<!-- @example default -->
<div class="nds-file-upload">
  <div class="nds-file-upload__label-row">
    <label class="nds-file-upload__label" for="{{inputId}}">{{label}}</label>{{requiredMarker}}
  </div>
  <div class="nds-file-upload__zone">
    <input
      class="nds-file-upload__input"
      type="file"
      id="{{inputId}}"
      name="{{name}}"
      accept="{{accept}}"{{multipleAttr}}{{describedByAttr}}{{disabledAttr}}{{invalidAttr}}
    />
    <div class="nds-file-upload__empty">
      <label class="nds-file-upload__choose nds-button nds-button--secondary nds-button--md" for="{{inputId}}">{{chooseLabel}}</label>
      <div class="nds-file-upload__prompt">
        <span class="nds-file-upload__empty-text">{{emptyText}}</span>
        <span class="nds-file-upload__drop-hint">{{dropHint}}</span>
      </div>
    </div>
  </div>
  <p class="nds-file-upload__hint" id="{{hintId}}">{{hint}}</p>
</div>
<!-- @end -->

<!-- @example selected -->
<div class="nds-file-upload nds-file-upload--selected">
  <div class="nds-file-upload__label-row">
    <label class="nds-file-upload__label" for="{{inputId}}">{{label}}</label>{{requiredMarker}}
  </div>
  <div class="nds-file-upload__zone">
    <input
      class="nds-file-upload__input"
      type="file"
      id="{{inputId}}"
      name="{{name}}"
      accept="{{accept}}"{{multipleAttr}}{{describedByAttr}}{{disabledAttr}}{{invalidAttr}}
    />
    <div class="nds-file-upload__file">
      <label class="nds-file-upload__change nds-button nds-button--tertiary nds-button--md" for="{{inputId}}">{{changeLabel}}</label>
      <div class="nds-file-upload__meta">
        <svg class="nds-file-upload__file-icon" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-file"></use>
        </svg>
        <div class="nds-file-upload__file-text">
          <span class="nds-file-upload__name">{{fileName}}</span>
          <span class="nds-file-upload__details">{{fileDetails}}</span>
        </div>
      </div>
      <button type="button" class="nds-file-upload__remove nds-button nds-button--tertiary nds-button--sm nds-button--icon-only" aria-label="{{removeLabel}}">
        <svg class="nds-button__icon" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-close"></use>
        </svg>
      </button>
    </div>
  </div>
  <p class="nds-file-upload__hint" id="{{hintId}}">{{hint}}</p>
  <p class="nds-sr-only" id="{{liveRegionId}}" aria-live="polite" aria-atomic="true">{{fileName}} selected</p>
</div>
<!-- @end -->

<!-- @example error -->
<div class="nds-file-upload nds-file-upload--selected nds-file-upload--error">
  <div class="nds-file-upload__label-row">
    <label class="nds-file-upload__label" for="{{inputId}}">{{label}}</label>{{requiredMarker}}
  </div>
  <div class="nds-file-upload__zone">
    <input
      class="nds-file-upload__input"
      type="file"
      id="{{inputId}}"
      name="{{name}}"
      accept="{{accept}}"{{multipleAttr}}{{describedByAttr}}{{disabledAttr}}{{invalidAttr}}
    />
    <div class="nds-file-upload__file">
      <label class="nds-file-upload__change nds-button nds-button--tertiary nds-button--md" for="{{inputId}}">{{changeLabel}}</label>
      <div class="nds-file-upload__meta">
        <svg class="nds-file-upload__file-icon" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-file"></use>
        </svg>
        <div class="nds-file-upload__file-text">
          <span class="nds-file-upload__name">{{fileName}}</span>
          <span class="nds-file-upload__details">{{fileDetails}}</span>
        </div>
      </div>
      <button type="button" class="nds-file-upload__remove nds-button nds-button--tertiary nds-button--sm nds-button--icon-only" aria-label="{{removeLabel}}">
        <svg class="nds-button__icon" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-close"></use>
        </svg>
      </button>
    </div>
  </div>
  <p class="nds-file-upload__error" id="{{errorId}}" role="alert">
    <svg class="nds-file-upload__error-icon" width="20" height="20" focusable="false" aria-hidden="true">
      <use href="#nds-icon-error"></use>
    </svg>
    <span>{{errorMessage}}</span>
  </p>
  <p class="nds-file-upload__hint" id="{{hintId}}">{{hint}}</p>
  <p class="nds-sr-only" id="{{liveRegionId}}" aria-live="polite" aria-atomic="true">{{fileName}} selected</p>
</div>
<!-- @end -->

<!-- @example disabled -->
<div class="nds-file-upload nds-file-upload--disabled">
  <div class="nds-file-upload__label-row">
    <label class="nds-file-upload__label" for="{{inputId}}">{{label}}</label>{{requiredMarker}}
  </div>
  <div class="nds-file-upload__zone">
    <input
      class="nds-file-upload__input"
      type="file"
      id="{{inputId}}"
      name="{{name}}"
      accept="{{accept}}"{{multipleAttr}}{{describedByAttr}}{{disabledAttr}}{{invalidAttr}}
    />
    <div class="nds-file-upload__empty">
      <label class="nds-file-upload__choose nds-button nds-button--secondary nds-button--md" for="{{inputId}}">{{chooseLabel}}</label>
      <div class="nds-file-upload__prompt">
        <span class="nds-file-upload__empty-text">{{emptyText}}</span>
        <span class="nds-file-upload__drop-hint">{{dropHint}}</span>
      </div>
    </div>
  </div>
  <p class="nds-file-upload__hint" id="{{hintId}}">{{hint}}</p>
</div>
<!-- @end -->

<!-- @example reject-extra -->
<div class="nds-file-upload nds-file-upload--error">
  <div class="nds-file-upload__label-row">
    <label class="nds-file-upload__label" for="{{inputId}}">{{label}}</label>{{requiredMarker}}
  </div>
  <div class="nds-file-upload__zone">
    <input
      class="nds-file-upload__input"
      type="file"
      id="{{inputId}}"
      name="{{name}}"
      accept="{{accept}}"{{multipleAttr}}{{describedByAttr}}{{disabledAttr}}{{invalidAttr}}
    />
    <div class="nds-file-upload__empty">
      <label class="nds-file-upload__choose nds-button nds-button--secondary nds-button--md" for="{{inputId}}">{{chooseLabel}}</label>
      <div class="nds-file-upload__prompt">
        <span class="nds-file-upload__empty-text">{{emptyText}}</span>
        <span class="nds-file-upload__drop-hint">{{dropHint}}</span>
      </div>
    </div>
  </div>
  <p class="nds-file-upload__error" id="{{errorId}}" role="alert">
    <svg class="nds-file-upload__error-icon" width="20" height="20" focusable="false" aria-hidden="true">
      <use href="#nds-icon-error"></use>
    </svg>
    <span>{{errorMessage}}</span>
  </p>
  <p class="nds-file-upload__hint" id="{{hintId}}">{{hint}}</p>
</div>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (Paste this markup in your form)
```html
<div class="nds-file-upload nds-file-upload--selected">
  <div class="nds-file-upload__label-row">
    <label class="nds-file-upload__label" for="upload-your-id-document-input">
      Upload your ID document
    </label>
    <span class="nds-file-upload__required" aria-hidden="true">
      *
    </span>
  </div>
  <div class="nds-file-upload__zone">
    <input class="nds-file-upload__input" type="file" id="upload-your-id-document-input" name="upload-your-id-document" accept=".pdf,.jpg,.jpeg,.png" aria-describedby="upload-your-id-document-input-hint" />
    <div class="nds-file-upload__file">
      <label class="nds-file-upload__change nds-button nds-button--tertiary nds-button--md" for="upload-your-id-document-input">
        Change file
      </label>
      <div class="nds-file-upload__meta">
        <svg class="nds-file-upload__file-icon" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-file">
          </use>
        </svg>
        <div class="nds-file-upload__file-text">
          <span class="nds-file-upload__name">
            national-id-card.pdf
          </span>
          <span class="nds-file-upload__details">
            PDF, 1.2MB
          </span>
        </div>
      </div>
      <button type="button" class="nds-file-upload__remove nds-button nds-button--tertiary nds-button--sm nds-button--icon-only" aria-label="Remove national-id-card.pdf">
        <svg class="nds-button__icon" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-close">
          </use>
        </svg>
      </button>
    </div>
  </div>
  <p class="nds-file-upload__hint" id="upload-your-id-document-input-hint">
    PDF, JPG or PNG. Maximum 5MB.
  </p>
  <p class="nds-sr-only" id="upload-your-id-document-input-live" aria-live="polite" aria-atomic="true">
    national-id-card.pdf selected
  </p>
</div>
```
#### Platform: wordpress (Usage)
```html
<!-- wp:nds/file-upload {} -->
<div class="nds-file-upload nds-file-upload--selected">
  <div class="nds-file-upload__label-row">
    <label class="nds-file-upload__label" for="upload-your-id-document-input">
      Upload your ID document
    </label>
    <span class="nds-file-upload__required" aria-hidden="true">
      *
    </span>
  </div>
  <div class="nds-file-upload__zone">
    <input class="nds-file-upload__input" type="file" id="upload-your-id-document-input" name="upload-your-id-document" accept=".pdf,.jpg,.jpeg,.png" aria-describedby="upload-your-id-document-input-hint" />
    <div class="nds-file-upload__file">
      <label class="nds-file-upload__change nds-button nds-button--tertiary nds-button--md" for="upload-your-id-document-input">
        Change file
      </label>
      <div class="nds-file-upload__meta">
        <svg class="nds-file-upload__file-icon" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-file">
          </use>
        </svg>
        <div class="nds-file-upload__file-text">
          <span class="nds-file-upload__name">
            national-id-card.pdf
          </span>
          <span class="nds-file-upload__details">
            PDF, 1.2MB
          </span>
        </div>
      </div>
      <button type="button" class="nds-file-upload__remove nds-button nds-button--tertiary nds-button--sm nds-button--icon-only" aria-label="Remove national-id-card.pdf">
        <svg class="nds-button__icon" width="20" height="20" focusable="false" aria-hidden="true">
          <use href="#nds-icon-close">
          </use>
        </svg>
      </button>
    </div>
  </div>
  <p class="nds-file-upload__hint" id="upload-your-id-document-input-hint">
    PDF, JPG or PNG. Maximum 5MB.
  </p>
  <p class="nds-sr-only" id="upload-your-id-document-input-live" aria-live="polite" aria-atomic="true">
    national-id-card.pdf selected
  </p>
</div>
<!-- /wp:nds/file-upload -->
```
#### Platform: react (Usage)
```jsx
import { FileUpload } from "@nigerian-design-system/react";

<FileUpload
  label="Upload your ID document"
  required
  hint="PDF, JPG or PNG. Maximum 5MB."
  accept=".pdf,.jpg,.jpeg,.png"
/>
```
#### Platform: php (Usage)
```php
use NDS\Components\FileUpload;

echo FileUpload::render([
  'label' => 'Upload your ID document',
  'accept' => '.pdf,.jpg,.jpeg,.png',
  'hint' => 'PDF, JPG or PNG. Maximum 5MB.',
  'required' => true,
]);
```

```scss
@use 'form-field-border' as form-border;

.nds-file-upload {
  --nds-file-upload-zone-radius: var(--nds-radius-100);
  --nds-file-upload-icon-box: var(--nds-size-icon-md);

  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--nds-spacing-100);
  max-width: 100%;
  font-family: inherit;

  &__label-row {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--nds-spacing-050);
    min-height: var(--nds-spacing-300);
    margin: 0;
  }

  &__label {
    margin: 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-medium-emphasized-size);
    font-weight: var(--nds-typography-body-medium-emphasized-weight);
    line-height: var(--nds-typography-body-medium-emphasized-line-height);
    letter-spacing: var(--nds-typography-body-medium-emphasized-letter-spacing);
  }

  &__required {
    color: var(--nds-color-status-error-surface);
    font-size: var(--nds-typography-body-medium-emphasized-size);
    font-weight: var(--nds-typography-body-medium-emphasized-weight);
    line-height: var(--nds-typography-body-medium-emphasized-line-height);
    letter-spacing: var(--nds-typography-body-medium-emphasized-letter-spacing);
  }

  &__zone {
    position: relative;
    box-sizing: border-box;
    padding: var(--nds-spacing-150);
    @include form-border.nds-form-control-wrap-border-default();
    border-radius: var(--nds-file-upload-zone-radius);
    background-color: var(--nds-color-surface-canvas);
  }

  &__input {
    position: absolute;
    width: var(--nds-spacing-050);
    height: var(--nds-spacing-050);
    padding: 0;
    margin: calc(var(--nds-spacing-050) * -1);
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  &__empty {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--nds-spacing-150);
  }

  /**
   * Single row: Change | file meta | Remove.
   * Grid keeps the remove control on the same row as the meta (flex-wrap was stacking it under Change).
   */
  &__file {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    column-gap: var(--nds-spacing-150);
    row-gap: var(--nds-spacing-100);
    min-width: 0;
  }

  &__prompt {
    display: flex;
    flex: 1 1 8rem;
    flex-direction: column;
    gap: var(--nds-spacing-050);
    min-width: 0;
  }

  &__empty-text {
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-medium-size);
    font-weight: var(--nds-typography-body-medium-weight);
    line-height: var(--nds-typography-body-medium-line-height);
    letter-spacing: var(--nds-typography-body-medium-letter-spacing);
  }

  &__drop-hint {
    display: none;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  @media (min-width: 48rem) {
    &__drop-hint {
      display: block;
    }
  }

  &__meta {
    display: flex;
    align-items: center;
    gap: var(--nds-spacing-100);
    min-width: 0;
  }

  &__file-icon {
    flex-shrink: 0;
    width: var(--nds-file-upload-icon-box);
    height: var(--nds-file-upload-icon-box);
    fill: var(--nds-color-text-secondary);
  }

  &__file-text {
    display: flex;
    flex: 1 1 0;
    flex-direction: column;
    gap: 0;
    min-width: 0;
  }

  &__name {
    margin: 0;
    color: var(--nds-color-text-primary);
    font-size: var(--nds-typography-body-medium-emphasized-size);
    font-weight: var(--nds-typography-body-medium-emphasized-weight);
    line-height: var(--nds-typography-body-medium-emphasized-line-height);
    letter-spacing: var(--nds-typography-body-medium-emphasized-letter-spacing);
    overflow-wrap: anywhere;
  }

  &__details {
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  &__hint {
    margin: 0;
    color: var(--nds-color-text-secondary);
    font-size: var(--nds-typography-body-small-size);
    font-weight: var(--nds-typography-body-small-weight);
    line-height: var(--nds-typography-body-small-line-height);
    letter-spacing: var(--nds-typography-body-small-letter-spacing);
  }

  &__error {
    display: flex;
    align-items: center;
    gap: var(--nds-spacing-100);
    margin: 0;
    color: var(--nds-color-status-error-surface);
    font-size: var(--nds-typography-label-medium-size);
    font-weight: var(--nds-typography-label-medium-weight);
    line-height: var(--nds-typography-label-medium-line-height);
    letter-spacing: var(--nds-typography-label-medium-letter-spacing);
  }

  &__error-icon {
    flex-shrink: 0;
    width: var(--nds-file-upload-icon-box);
    height: var(--nds-file-upload-icon-box);
    padding-block-start: var(--nds-spacing-025);
    box-sizing: content-box;
    fill: currentColor;
  }

  &__choose,
  &__change {
    flex-shrink: 0;
    gap: var(--nds-spacing-100);
    padding-block: var(--nds-spacing-075);
    padding-inline: var(--nds-spacing-200);
  }

  &__remove {
    flex-shrink: 0;

    .nds-button__icon {
      width: var(--nds-file-upload-icon-box);
      height: var(--nds-file-upload-icon-box);
    }
  }

  &--error &__zone {
    @include form-border.nds-form-control-wrap-border-error();
  }

  &--error &__file-icon {
    fill: var(--nds-color-status-error-surface);
  }

  &--disabled &__label {
    color: var(--nds-color-text-secondary);
  }

  &--disabled &__zone {
    @include form-border.nds-form-control-wrap-border-disabled();
    background-color: var(--nds-color-surface-muted);
  }

  &--disabled &__empty-text,
  &--disabled &__drop-hint {
    color: var(--nds-color-text-disabled);
  }

  &--disabled &__hint {
    color: var(--nds-color-text-secondary);
  }

  &--disabled &__choose {
    pointer-events: none;
    background-color: var(--nds-color-action-primary-disabled);
    border-color: transparent;
    color: var(--nds-color-text-disabled);
  }

  /* Active = 2px border/dark only (Figma). Suppress the global border/focus ring. */
  &__input:focus,
  &__input:focus-visible {
    outline: var(--nds-border-width-thick) solid transparent;
    box-shadow: none;
  }

  &:not(&--disabled):not(&--error) &__zone:has(&__input:focus) {
    @include form-border.nds-form-control-wrap-border-active();
  }

  &--error &__zone:has(&__input:focus) {
    @include form-border.nds-form-control-wrap-border-error-active();
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- File upload

# File upload
 Lets people attach a file from their device, like a photo of an ID card or a scanned letter. A
multiple version lets people add several files to one question.

 Updated 3 November 2026

#### Live example

 File upload
Reset

 Upload your ID document
 *

 Change file

 national-id-card.pdf
 PDF, 1.2MB

 PDF, JPG or PNG. Maximum 5MB.

 national-id-card.pdf selected

 Controls
Reset

 | Property | Control | What it does |
| State | Selected Select an option Default Selected Error Disabled Too many files | Default, selected, error, disabled or too many files |
| Label | | Says what to upload |
| Files | One Select an option One Several | One file or several |

 \n \n \n Upload your ID document\n \n \n *\n \n
\n \n \n \n \n Change file\n \n \n \n \n \n national-id-card.pdf\n \n \n PDF, 1.2MB\n \n
\n
\n \n \n \n
\n
\n \n PDF, JPG or PNG. Maximum 5MB.\n

\n \n national-id-card.pdf selected\n

\n
","lang":"html"}]},{"id":"wordpress","hint":"Usage","steps":[{"code":" \n \n \n \n Upload your ID document\n \n \n *\n \n
\n \n \n \n \n Change file\n \n \n \n \n \n national-id-card.pdf\n \n \n PDF, 1.2MB\n \n
\n
\n \n \n \n
\n
\n \n PDF, JPG or PNG. Maximum 5MB.\n

\n \n national-id-card.pdf selected\n

\n
\n ","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { FileUpload } from \"@nigerian-design-system/react\";\n\n ","lang":"jsx"}]},{"id":"php","hint":"Usage","steps":[{"code":"use NDS\\Components\\FileUpload;\n\necho FileUpload::render([\n 'label' => 'Upload your ID document',\n 'accept' => '.pdf,.jpg,.jpeg,.png',\n 'hint' => 'PDF, JPG or PNG. Maximum 5MB.',\n 'required' => true,\n]);","lang":"php"}]}]"> File upload

 Copy HTML

 Paste this markup in your form

 ` Upload your ID document * Change file national-id-card.pdf PDF, 1.2MB PDF, JPG or PNG. Maximum 5MB. national-id-card.pdf selected `

 Usage

 ` Upload your ID document * Change file national-id-card.pdf PDF, 1.2MB PDF, JPG or PNG. Maximum 5MB. national-id-card.pdf selected `

 Usage

 `import { FileUpload } from "@nigerian-design-system/react" ; `

 Usage

 `use NDS\Components\FileUpload; echo FileUpload::render([ 'label' => 'Upload your ID document' , 'accept' => '.pdf,.jpg,.jpeg,.png' , 'hint' => 'PDF, JPG or PNG. Maximum 5MB.' , 'required' => true, ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Use a file upload when a service needs a document as evidence, like an ID, proof of address or a
certificate. Ask one question per document, and say the file types and maximum size in the hint.

#### Use a file upload for

- A document as evidence: ID, proof of address, a certificate
- One document per question
- Several files for one question, with the multiple version
#### Don’t use a file upload for

- Information people could type, like a reference number
- Drag and drop as the only way to add a file
- A hidden input with a div as the button

#### States
 One file or several. Each has default, selected, error and disabled states; the multiple version adds
a list of files.

 Upload your ID document
 *

 Choose file

 No file chosen
 or drag and drop it here

 PDF, JPG or PNG. Maximum 5MB.

#### Default
 Nothing chosen yet: the button and the drop text.

 Upload your ID document
 *

 Change file

 national-id-card.pdf
 PDF, 1.2MB

 PDF, JPG or PNG. Maximum 5MB.

 national-id-card.pdf selected

#### Selected
 The file name and size, a Remove button, and Change file.

 Upload your ID document
 *

 Change file

 passport-scan.heic
 HEIC, 2.1MB

 The selected file must be a PDF, JPG or PNG

 PDF, JPG or PNG. Maximum 5MB.

 passport-scan.heic selected

#### Error
 An error message, icon and red border. The file name stays on screen.

 Upload your ID document

 Choose file

 No file chosen
 or drag and drop it here

 PDF, JPG or PNG. Maximum 5MB.

#### Disabled
 Can’t be used. Avoid it where you can and say why instead.

#### Specifications
 The properties of the file upload. The same in HTML, WordPress and React.

 File upload properties | Property | Type | Possible values | Description |
| label | string | any text | Required. Says what to upload. |
| accept | string | .pdf default .jpg .png | File types people can choose. Say them in the hint too. |
| maxSize | string | 5MB, or the limit for your service | Checked when a file is chosen, and again on submit. |
| multiple | boolean | false default true | Shows a list of files. Set the limit with maxFiles. |

In code, use a real ` ` with ` `, and `aria-describedby` pointing to the hint and the
 error. Announce the chosen file in a polite live region, like “national-id-card.pdf selected”.
 Never replace the input with a div.

#### Tokens
 File upload tokens and contrast | Part | Token | Contrast on the page |
| Container | Upload area · surface/canvas · border/strong 1px | 4.2:1 |
| File name | Body/medium-emphasized · text/primary | 17.6:1 |
| Hint and file size | Body/small · text/secondary | 6.6:1 |
| Remove | Button, Icon only, Small, with icon/Close | Uses standard Button tokens |
| Error | status/error/surface: text, icon and border | 4.9:1 |
| Disabled | text/disabled | Not required |

#### Use cases

#### Do

 Upload your ID document
 *

 Choose file

 No file chosen
 or drag and drop it here

 You can only upload 1 file. Choose or drop just one

 PDF, JPG or PNG. Maximum 5MB.

 When several files land on a one-file field, add none and say why.

#### Don’t

 Upload your ID document
 *

 Choose file

 No file chosen
 or drag and drop it here

 PDF, JPG or PNG. Maximum 5MB.

 Don’t rely on drag and drop. The button must always work.

#### Layout
 How a file upload sits in a form.

 Fills the column The upload area is as wide as the other fields.
 File name wraps When space runs out, it wraps under the button. It’s never cut off.
 One tab stop Choose file, then Remove once a file is chosen.
 Drag and drop on desktop An extra on top of the button. Turn the drop text off on mobile.
 Files in order In the multiple version, new files go below the ones already there.

#### Copywriting
 How to write hints and error messages.

 Put the limit in the hint “Up to 5 files. PDF, JPG or PNG, up to 5MB each.”

 Use numbers “1 file”, not “a file”.
 Say why a file wasn’t added “Not added. The file must be smaller than 5MB.”

 Name the file “Remove national-id-card.pdf”, so people know which one.

 Say what to do next “Try again” or “Choose a different file”.

 Keep the file name on screen So people can see which file was wrong.

#### Examples
 File upload copywriting examples | Write | Don’t write | Why |
| Select your ID document | This field is required | Says what to do. |
| The selected file must be a PDF, JPG or PNG | Invalid file type | Names the types allowed. |
| Up to 5 files. PDF, JPG or PNG, up to 5MB each. | Allowed types: pdf, jpg, png | Put the limit in the hint. |
| Not added. The file must be smaller than 5MB. | File too large | Say why a file wasn’t added. |
| The file could not be uploaded. Try again | Upload failed (500) | Say what to do next. |

#### Accessibility
 Meaning never relies on colour alone: an error has an icon and text, and the chosen file is named in
words.

 Keyboard interaction for file upload | Key | What it does |
| Tab | Moves to Choose file (one tab stop), then to Remove once a file is chosen. |
| Shift + Tab | Moves back. |
| Enter or Space | Opens the file picker; on phones it offers camera, photos and files. On Remove, removes the file and moves focus back to Choose file. |

-
 A real <input type="file"> with <label for>, described by the hint and the error (WCAG 1.3.1, 3.3.2).
-
 The chosen file is announced politely: “national-id-card.pdf, PDF, 1.2MB selected” (WCAG 4.1.3).
-
 Each Remove button names its file, like “Remove national-id-card.pdf” (WCAG 2.4.6, 4.1.2).
-
 Errors use an icon and text, not colour alone, and the file name stays on screen (WCAG 1.4.1, 3.3.1).
-
 Drag and drop is never the only way: the button always works (WCAG 2.5.7).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Info and relationships, 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html) w3.org
- [WCAG 2.2: Use of colour, 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) w3.org
- [WCAG 2.2: Error identification, 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) w3.org
- [WCAG 2.2: Labels or instructions, 3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) w3.org
- [WCAG 2.2: Dragging movements, 2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) w3.org
- [WCAG 2.2: Status messages, 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) w3.org

---

## error-summary

**Description:** Lists every error on the page after a submit fails, with a link to each field.

#### Spec Attributes

| Name | Type | Required | Default | Allowed Values | ARIA | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `title` | string | false | `"There is a problem"` |  | false | Optional. Defaults to “There is a problem”. Keep it. |
| `errors` | array | true |  |  | false | One link per error, going to its field, in the same order as the fields. Each item has text and href. |

#### Canonical HTML Template (`error-summary.html`)

```html
<!--
  NDS Error summary — canonical markup contract.
  Show just above the submit button when a submit fails with at least one error.
  role="alert" and tabindex="-1" so focus can move here after a failed submit.
  Each link uses the same words as the error under its field.
-->

<!-- @example default -->
<div class="nds-error-summary" role="alert" tabindex="-1">
  <div class="nds-error-summary__inner">
    <div class="nds-error-summary__heading">
      <span class="nds-error-summary__icon" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" focusable="false" aria-hidden="true">
          <path d="M10 5.5v5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <circle cx="10" cy="14.5" r="1" fill="currentColor"/>
        </svg>
      </span>
      <h2 class="nds-error-summary__title">{{title}}</h2>
    </div>
{{errorsList}}
  </div>
</div>
<!-- @end -->

<!-- @example single -->
<div class="nds-error-summary" role="alert" tabindex="-1">
  <div class="nds-error-summary__inner">
    <div class="nds-error-summary__heading">
      <span class="nds-error-summary__icon" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" focusable="false" aria-hidden="true">
          <path d="M10 5.5v5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <circle cx="10" cy="14.5" r="1" fill="currentColor"/>
        </svg>
      </span>
      <h2 class="nds-error-summary__title">{{title}}</h2>
    </div>
{{errorsList}}
  </div>
</div>
<!-- @end -->
```

#### Docs Snippets (HTML / WordPress / React / PHP)

#### Platform: html (HTML)
```html
<div class="nds-error-summary" role="alert" tabindex="-1">
  <div class="nds-error-summary__inner">
    <div class="nds-error-summary__heading">
      <span class="nds-error-summary__icon" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" focusable="false" aria-hidden="true">
          <path d="M10 5.5v5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <circle cx="10" cy="14.5" r="1" fill="currentColor"/>
        </svg>
      </span>
      <h2 class="nds-error-summary__title">
        There is a problem
      </h2>
    </div>
    <ul class="nds-error-summary__list">
      <li>
        <a class="nds-error-summary__link" href="#first-name">
          Enter your first name
        </a>
      </li>
      <li>
        <a class="nds-error-summary__link" href="#last-name">
          Enter your last name
        </a>
      </li>
    </ul>
  </div>
</div>
```
#### Platform: react (Usage)
```jsx
import { ErrorSummary } from "@nigerian-design-system/react";

<ErrorSummary
  title="There is a problem"
  errors={[{ href: "#first-name", text: "Enter your first name" }, { href: "#last-name", text: "Enter your last name" }]}
/>
```
#### Platform: wordpress (WordPress)
```html
<!-- wp:nds/error-summary {} -->
<div class="nds-error-summary" role="alert" tabindex="-1">
  <div class="nds-error-summary__inner">
    <div class="nds-error-summary__heading">
      <span class="nds-error-summary__icon" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" focusable="false" aria-hidden="true">
          <path d="M10 5.5v5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          <circle cx="10" cy="14.5" r="1" fill="currentColor"/>
        </svg>
      </span>
      <h2 class="nds-error-summary__title">
        There is a problem
      </h2>
    </div>
    <ul class="nds-error-summary__list">
      <li>
        <a class="nds-error-summary__link" href="#first-name">
          Enter your first name
        </a>
      </li>
      <li>
        <a class="nds-error-summary__link" href="#last-name">
          Enter your last name
        </a>
      </li>
    </ul>
  </div>
</div>
<!-- /wp:nds/error-summary -->
```
#### Platform: php (Usage)
```php
use NDS\Components\ErrorSummary;

echo ErrorSummary::render([
  'title' => 'There is a problem',
  'errors' => [
    [
      'href' => '#first-name',
      'text' => 'Enter your first name',
    ],
    [
      'href' => '#last-name',
      'text' => 'Enter your last name',
    ],
  ],
]);
```

```scss
.nds-error-summary {
  --nds-error-summary-error-disc-size: var(--nds-size-icon-md);
  --nds-error-summary-error-glyph-size: var(--nds-spacing-150);

  box-sizing: border-box;
  width: 100%;
  margin: 0;
  background-color: var(--nds-color-surface-canvas);
  border: var(--nds-border-width-thick) solid var(--nds-color-status-error-surface);
  border-radius: var(--nds-radius-050);
  color: var(--nds-color-text-primary);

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

  &__inner {
    display: flex;
    flex-direction: column;
    gap: var(--nds-spacing-200);
    padding: var(--nds-spacing-300);
  }

  &__heading {
    display: flex;
    align-items: center;
    gap: var(--nds-spacing-100);
    margin: 0;
  }

  &__icon {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: var(--nds-error-summary-error-disc-size);
    height: var(--nds-error-summary-error-disc-size);
    border-radius: 50%;
    background-color: var(--nds-color-status-error-surface);
    color: var(--nds-color-text-white);

    svg {
      display: block;
      width: var(--nds-error-summary-error-glyph-size);
      height: var(--nds-error-summary-error-glyph-size);
      flex-shrink: 0;
    }
  }

  &__title {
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

  &__link {
    display: inline;
    font-family: inherit;
    font-size: var(--nds-typography-body-small-emphasized-size);
    font-weight: var(--nds-typography-body-small-emphasized-weight);
    line-height: var(--nds-typography-body-small-emphasized-line-height);
    letter-spacing: var(--nds-typography-body-small-emphasized-letter-spacing);
    color: var(--nds-color-status-error-surface);
    text-decoration: underline;
    text-decoration-thickness: var(--nds-border-width-thin);
    text-underline-offset: var(--nds-spacing-050);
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
      border-radius: var(--nds-radius-025);
    }
  }
}
```

#### Documentation Guidance & Accessibility

- [Components](/components/)
- Error summary

# Error summary
 Lists every error on the page after a submit fails, with a link to each field, so people can find
and fix them.

 Updated 3 November 2026

#### Live example

 Error summary
Reset

#### There is a problem

-
 [Enter your first name](#first-name)

-
 [Enter your last name](#last-name)

 Controls
Reset

 | Property | Control | What it does |
| Title | | Keep “There is a problem” |
| Errors | | One link per error, with the same words as the field’s error |

 \n \n \n \n \n \n
#### \n There is a problem\n
\n
\n \n
- \n \n Enter your first name\n \n \n
- \n \n Enter your last name\n \n \n \n
\n
","lang":"html"}]},{"id":"react","hint":"Usage","steps":[{"code":"import { ErrorSummary } from \"@nigerian-design-system/react\";\n\n ","lang":"jsx"}]},{"id":"wordpress","hint":"WordPress","steps":[{"code":" \n \n \n \n \n \n \n
#### \n There is a problem\n
\n
\n \n
- \n \n Enter your first name\n \n \n
- \n \n Enter your last name\n \n \n \n
\n
\n ","lang":"html"}]},{"id":"php","hint":"Usage","steps":[{"code":"use NDS\\Components\\ErrorSummary;\n\necho ErrorSummary::render([\n 'title' => 'There is a problem',\n 'errors' => [\n [\n 'href' => '#first-name',\n 'text' => 'Enter your first name',\n ],\n [\n 'href' => '#last-name',\n 'text' => 'Enter your last name',\n ],\n ],\n]);","lang":"php"}]}]"> Error summary

 Copy HTML

 HTML

 ` There is a problem Enter your first name Enter your last name `

 WordPress

 ` There is a problem Enter your first name Enter your last name `

 Usage

 `import { ErrorSummary } from "@nigerian-design-system/react" ; `

 Usage

 `use NDS\Components\ErrorSummary; echo ErrorSummary::render([ 'title' => 'There is a problem' , 'errors' => [ [ 'href' => '#first-name' , 'text' => 'Enter your first name' , ], [ 'href' => '#last-name' , 'text' => 'Enter your last name' , ], ], ]);`

 Haven't added the NDS stylesheet yet? [Read the installation guide](/getting-started/developers/)

#### Overview
 Show the error summary just above the submit button when a submit fails and there is at least one
error. It lists every error as a link to its field, in the same words as the error under the field.

#### Use an error summary for

- Any submit that fails with at least one error
- One-question pages as well as long forms
- Errors found when the form is checked on the server
#### Don’t use an error summary for

- Checking while people type (check on submit)
- Success messages (use an alert or a toast)
- Errors without a message under the field (show both)

#### Examples
 It looks the same for one error or many. Only the number of links changes.

#### There is a problem

-
 [Enter your first name](#first-name)

-
 [Enter your last name](#last-name)

#### Several errors
 One link per error, in the same order as the fields.

#### There is a problem

-
 [Enter your first name](#first-name)

#### One error
 Still shown for a single error, so people always find it.

#### Specifications
 The properties of the error summary. The same in HTML and React.

 Error summary properties | Property | Type | Possible values | Description |
| title | string | There is a problem default | Optional. Defaults to “There is a problem”. Keep it. |
| errors | array | text + href | Required. One link per error, going to its field, in the same order as the fields. |

The summary has `role="alert"` and `tabindex="-1"`. After a failed submit,
 move focus to it and start the page ` ` with “Error: ”. Each link targets
 the field’s `id` (for radios or checkboxes, the first option in the set).

#### Tokens
 Error summary tokens and contrast | Part | Token | Contrast on the page |
| Container | surface/canvas · status/error/surface border, 2px (border/width/thick) | 4.9:1 |
| Icon | 20px (size/icon/md) status/error/surface disc · icon/exclamation (text/white) at 12px (spacing/150) | 4.9:1 · exclamation 4.9:1 |
| Title | Title/medium · text/primary | 17.6:1 |
| Links | Body/small-emphasized · status/error/surface, underlined | 4.9:1 |
| Padding | spacing/300 — 24px on every side | — |
| Gaps | spacing/200 16px (title block to links) · spacing/100 8px (icon to title) | — |
| Width | Fills the form column (560px in the component) | — |

#### Use cases

#### Do

#### There is a problem

-
 [Enter your first name](#first-name)

-
 [Enter your last name](#last-name)

 List every error, in the same words as the error under the field.

#### Don’t

#### There is a problem

-
 [Please correct the errors below](#form)

 Don’t give a vague message. Each link names the field and how to fix it.

#### Layout
 Where the error summary goes and how it behaves.

 Just above the submit button
Where people pressed it, after a submit fails.

 Fills the form column
The same width as the fields.

 Same order as the fields
Top to bottom, so people fix them in order.

 Errors stay under the fields
Each link goes to the message under its field.

 Updated on each submit
Remove it when the form is submitted with no errors.

#### Copywriting
 How to write the title and error links.

 Keep the title “There is a problem”.
 Match the field error Use the same words in the summary as under the field.

 Name the field and the fix “Enter your first name”.
 Be calm Not “Oops”, “Sorry”, “Please” or “Invalid”.
 Don’t blame “Date of birth must be in the past”, not “You entered an invalid date”.

 Prefix the page title When there are errors, start the page title with “Error: ”, for example “Error: Contact us”.

#### Examples
 Error summary copywriting examples | Write | Don’t write | Why |
| Enter your first name | This field is required | Names the field and the fix. |
| Enter an email address in the correct format, like name@example.com | Invalid email | Says how to fix it. |
| Select how you want to be contacted | Please select an option | Says what to do. |
| Business name must be 120 characters or fewer | Too many characters | Gives the limit. |
| There is a problem | Oops! Something went wrong | Calm and plain. |

#### Accessibility
 After a failed submit, focus moves to the summary, so people hear the errors first.

 Keyboard interaction for the error summary | Key | What it does |
| Tab | Moves through the error links in order. |
| Shift + Tab | Moves back. |
| Enter | Follows the link and moves focus to the field. |

-
 Focus moves to the summary after a failed submit, and the page title starts with “Error: ” (WCAG 3.3.1, 2.4.2).
-
 role="alert" makes screen readers announce it (WCAG 4.1.3).
-
 Each link goes to its field and uses the same words as the field’s error (WCAG 2.4.4, 3.3.3).
-
 Errors use an icon, words, and a red border, never colour alone (WCAG 1.4.1).
-
 Title 17.6:1; links and border 4.9:1 (WCAG 1.4.3, 1.4.11).
#### For developers
 Copy the code for HTML, WordPress or React from the Code tab in Live example. The options are listed
under Specifications.

 [WordPress kit](/wordpress-kit/) [React kit](/getting-started/react-kit/)
 [Read the full installation guide](/getting-started/developers/)

#### References

- [WCAG 2.2: Error identification, 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) w3.org
- [WCAG 2.2: Error suggestion, 3.3.3](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html) w3.org
- [WCAG 2.2: Status messages, 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) w3.org

---

