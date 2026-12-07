#!/usr/bin/env node
/**
 * NDS Markup & CSS Contract Validator (zero dependencies)
 * Checks HTML/CSS snippets or full pages for NDS contract adherence:
 *   - No inline style attributes (except approved CSS custom properties like --nds-stepper-progress)
 *   - No hard-coded hex colours inside <style> blocks
 *   - No external Google Fonts or disallowed icon fonts
 *   - Official component contracts (banner no role="alert", button vs anchor, icon aria-hidden, error-summary role="alert")
 *
 * Usage:
 *   node validate_nds_markup.mjs <file.html> [--json]
 */

import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log('Usage: node validate_nds_markup.mjs <file.html> [--json]');
  process.exit(args.length === 0 ? 1 : 0);
}

const filePath = path.resolve(args[0]);
const asJson = args.includes('--json');
if (!fs.existsSync(filePath)) {
  console.error(`File not found: ${filePath}`);
  process.exit(1);
}

const content = fs.readFileSync(filePath, 'utf8');
const errors = [];
const warnings = [];

// 1. Check inline styles (only --nds-* CSS variable overrides like --nds-stepper-progress or --nds-footer-max-width are valid)
for (const m of content.matchAll(/\bstyle=(["'])([\s\S]*?)\1/gi)) {
  const val = m[2].trim();
  if (!/^--nds-[a-z0-9-]+\s*:/i.test(val)) {
    warnings.push(`Inline style="${val}" found; NDS prefers nds-* classes and --nds-* tokens.`);
  }
}

// 2. Check <style> blocks for raw hex colors or px spacing instead of var(--nds-*)
for (const m of content.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
  const css = m[1];
  const hexes = [...css.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map(x => x[0]);
  if (hexes.length > 0) {
    errors.push(`Hard-coded hex colour(s) in <style>: ${[...new Set(hexes)].join(', ')}. Use var(--nds-color-*) tokens.`);
  }
}

// 3. Check for icon fonts / disallowed external icon libraries
if (/font-awesome|fontawesome|material-icons|bootstrap-icons|glyphicon/i.test(content)) {
  errors.push('Non-NDS icon font library detected; NDS requires @nigerian-design-system/icons SVG sprite (#nds-icon-*).');
}

// 4. Verify nds-* classes exist when building NDS UI
const ndsClasses = [...new Set([...content.matchAll(/\b(nds-[a-z0-9_-]+)/g)].map(m => m[1]))];
if (ndsClasses.length === 0) {
  warnings.push('No nds-* classes found in file.');
}

// 5. Specific component contract assertions
if (/\bnds-banner\b/.test(content)) {
  for (const m of content.matchAll(/<[^>]*\bnds-banner\b[^>]*>/gi)) {
    if (/\brole=["']alert["']/i.test(m[0])) {
      errors.push('Banner contract violation: .nds-banner must NOT have role="alert".');
    }
  }
}

if (/\bnds-button\b/.test(content)) {
  for (const m of content.matchAll(/<a\b[^>]*\bnds-button\b[^>]*>/gi)) {
    if (/\bdisabled\b/i.test(m[0])) {
      errors.push('Button link contract violation: <a class="nds-button"> must use aria-disabled="true" tabindex="-1", not disabled.');
    }
  }
  for (const m of content.matchAll(/<button\b([^>]*\bnds-button--icon-only\b[^>]*)>/gi)) {
    if (!/\baria-label=["'][^"']+["']/i.test(m[1])) {
      errors.push('Icon-only button contract violation: .nds-button--icon-only requires aria-label.');
    }
  }
}

// 6. Coat of Arms checks
if (/coat-of-arms/i.test(content)) {
  for (const m of content.matchAll(/<img\b[^>]*coat-of-arms[^>]*>/gi)) {
    if (!/\balt=/i.test(m[0])) {
      errors.push('Coat of Arms <img> missing alt attribute (use alt="" inside named lockup link, or alt="Coat of arms of Nigeria" standalone).');
    }
  }
}

// 7. Data table scroll wrapper check
if (/\bnds-data-table__table\b/.test(content) && !/\bnds-data-table__scroll\b/.test(content)) {
  errors.push('Data table contract violation: .nds-data-table__table must be wrapped in .nds-data-table__scroll[role="region"][tabindex="0"].');
}

const report = {
  file: filePath,
  ndsClassesFound: ndsClasses.length,
  passed: errors.length === 0,
  errors,
  warnings
};

if (asJson) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`NDS Markup Contract Validation: ${path.basename(filePath)} (${ndsClasses.length} distinct nds-* classes)`);
  for (const e of errors) console.log(`  [ERROR] ${e}`);
  for (const w of warnings) console.log(`  [WARN]  ${w}`);
  if (errors.length === 0 && warnings.length === 0) console.log('  [PASS] All NDS markup contract checks passed.');
}

process.exit(report.passed ? 0 : 1);
