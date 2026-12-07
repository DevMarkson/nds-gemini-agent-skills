# Using `@nigerian-design-system/a11y-tests` (v1.2.0)

`@nigerian-design-system/a11y-tests` provides shared `axe-core` + `jsdom` DOM auditing and token contrast verification used across NDS core and downstream repositories.

## Installation

```bash
npm install -D @nigerian-design-system/a11y-tests @nigerian-design-system/tokens @nigerian-design-system/templates @nigerian-design-system/styles
```

`axe-core` and `jsdom` are bundled as direct dependencies. `vitest` is optional.

## 1. Auditing Rendered HTML or Templates

```ts
import { checkRendered, checkTemplate } from '@nigerian-design-system/a11y-tests';
import buttonHtml from '@nigerian-design-system/templates/button.html';
import fs from 'node:fs';

const css = fs.readFileSync('node_modules/@nigerian-design-system/styles/dist/nds.css', 'utf8');

// Check full rendered HTML fragment
const { ok, violations } = await checkRendered('<button class="nds-button nds-button--primary nds-button--md">Continue</button>', { css });

// Check a specific @example block from @nigerian-design-system/templates
const result = await checkTemplate(buttonHtml, 'action', {
  variant: 'primary',
  size: 'md',
  label: 'Continue',
  fullWidthClass: '',
  disabledAttr: '',
});
```

### Template Parsing Helpers (No jsdom/axe overhead)

```ts
import { parseTemplate, fillTemplate } from '@nigerian-design-system/a11y-tests/template';
```

### Important jsdom Caveats
- jsdom does **not** render pixels, so `@nigerian-design-system/a11y-tests` disables axe's `color-contrast` and `region` rules during `runAxe()` and installs a 2D `<canvas>` stub.
- Therefore, **always** run the contrast CLI/API separately (and run Playwright/real browser axe checks for rendered layout & sticky-header focus obscuration).

## 2. Running Contrast Verification

### CLI
```bash
npx nds-contrast node_modules/@nigerian-design-system/tokens/dist/tokens.json
```
Exits with code `1` and lists every failing token pair if any pair falls below `4.5:1` (text) or `3:1` (active borders/non-text).

### Programmatic API
```ts
import { runContrastCheck, loadDefaultPairs } from '@nigerian-design-system/a11y-tests/contrast';
import tokens from '@nigerian-design-system/tokens/json';

const { ok, failures } = runContrastCheck(tokens, loadDefaultPairs());
```
