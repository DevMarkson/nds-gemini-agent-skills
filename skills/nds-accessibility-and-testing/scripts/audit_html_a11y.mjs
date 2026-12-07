#!/usr/bin/env node
/**
 * NDS Static HTML Accessibility Auditor (zero dependencies)
 * Checks semantic HTML, ARIA contracts, heading order, form labels, button/link semantics,
 * icon accessibility, and NDS-specific rules (e.g. Banner must NOT use role="alert").
 *
 * Usage:
 *   node audit_html_a11y.mjs <file.html> [--json]
 */

import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log('Usage: node audit_html_a11y.mjs <html-file> [--json]');
  process.exit(args.length === 0 ? 1 : 0);
}

const filePath = path.resolve(args[0]);
const asJson = args.includes('--json');
if (!fs.existsSync(filePath)) {
  console.error(`File not found: ${filePath}`);
  process.exit(1);
}

const html = fs.readFileSync(filePath, 'utf8');
const issues = [];
const warnings = [];

function addIssue(rule, detail) { issues.push({ rule, detail }); }
function addWarn(rule, detail) { warnings.push({ rule, detail }); }

// 1. Document level checks if full page
if (/<html\b/i.test(html)) {
  if (!/<html\b[^>]*\blang=["'][a-z-]+["']/i.test(html)) {
    addIssue('WCAG 3.1.1', '<html> tag is missing a valid lang attribute (e.g. lang="en").');
  }
  if (!/<title>[^<]+<\/title>/i.test(html)) {
    addIssue('WCAG 2.4.2', 'Document is missing a non-empty <title>.');
  }
  if (!/<main\b/i.test(html)) {
    addIssue('Landmark', 'Page is missing a <main> landmark.');
  }
}

// 2. Heading order check
const headings = [...html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map(m => ({
  level: Number(m[1]),
  text: m[2].replace(/<[^>]+>/g, '').trim()
}));
const h1Count = headings.filter(h => h.level === 1).length;
if (/<main\b/i.test(html) && h1Count === 0) addWarn('Headings', 'Full page has no <h1> element.');
if (h1Count > 1) addIssue('Headings', `Found ${h1Count} <h1> elements; NDS specifies one <h1> per page.`);
for (let i = 1; i < headings.length; i++) {
  if (headings[i].level > headings[i - 1].level + 1) {
    addIssue('WCAG 1.3.1', `Skipped heading level: <h${headings[i - 1].level}> followed by <h${headings[i].level}> ("${headings[i].text}").`);
  }
}

// 3. Banner must NEVER have role="alert"
for (const m of html.matchAll(/<([a-z0-9-]+)\b([^>]*class=["'][^"']*\bnds-banner\b[^"']*["'][^>]*)>/gi)) {
  if (/\brole=["']alert["']/i.test(m[2])) {
    addIssue('NDS Banner', '.nds-banner must NEVER use role="alert". Use <section aria-label="...">.');
  }
}

// 4. Anchors must not use native disabled attribute; target="_blank" checks
for (const m of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
  const attrs = m[1];
  const inner = m[2];
  if (/\bdisabled\b/i.test(attrs)) {
    addIssue('NDS Button/Link', '<a> element must never use the native disabled attribute; use aria-disabled="true" and tabindex="-1".');
  }
  if (/target=["']_blank["']/i.test(attrs)) {
    if (!/rel=["'][^"']*noopener/i.test(attrs)) {
      addWarn('Security/Link', 'External target="_blank" link should include rel="noopener noreferrer".');
    }
    if (!/opens in new tab/i.test(inner + ' ' + attrs)) {
      addWarn('WCAG 2.4.4', 'target="_blank" link should announce "(opens in new tab)" via .nds-sr-only.');
    }
  }
}

// 5. Buttons: icon-only must have accessible name; visible text + aria-label conflict check
for (const m of html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)) {
  const attrs = m[1];
  const inner = m[2];
  const visibleText = inner.replace(/<svg[\s\S]*?<\/svg>/gi, '').replace(/<[^>]+>/g, '').trim();
  const hasAriaLabel = /\baria-label=["'][^"']+["']/i.test(attrs);
  const hasAriaLabelledBy = /\baria-labelledby=["'][^"']+["']/i.test(attrs);
  if (!visibleText && !hasAriaLabel && !hasAriaLabelledBy) {
    addIssue('WCAG 4.1.2', 'Icon-only <button> has no accessible name (missing aria-label or .nds-sr-only text).');
  }
  if (/\bnds-button--icon-only\b/i.test(attrs) && visibleText) {
    addIssue('NDS Button', 'Icon-only button (.nds-button--icon-only) must not contain visible text.');
  }
}

// 6. Decorative SVGs inside buttons/links/alerts should have aria-hidden="true"
for (const m of html.matchAll(/<svg\b([^>]*)>/gi)) {
  const attrs = m[1];
  if (!/\baria-hidden=["']true["']/i.test(attrs) && !/\brole=["']img["']/i.test(attrs) && !/\baria-label=/i.test(attrs)) {
    addWarn('WCAG 1.1.1', '<svg> without aria-hidden="true" or explicit role="img" + aria-label.');
  }
}

// 7. Images must have alt attribute (empty alt="" allowed for decorative / lockup)
for (const m of html.matchAll(/<img\b([^>]*)>/gi)) {
  if (!/\balt=/i.test(m[1])) {
    addIssue('WCAG 1.1.1', '<img> element is missing an alt attribute.');
  }
}

// 8. Form inputs should have matching <label for="id"> or aria-label/labelledby
const labelFors = new Set([...html.matchAll(/<label\b[^>]*\bfor=["']([^"']+)["']/gi)].map(m => m[1]));
for (const m of html.matchAll(/<(input|select|textarea)\b([^>]*)>/gi)) {
  const tag = m[1].toLowerCase();
  const attrs = m[2];
  if (tag === 'input' && /\btype=["']hidden["']/i.test(attrs)) continue;
  const idMatch = attrs.match(/\bid=["']([^"']+)["']/i);
  const hasAria = /\baria-label(ledby)?=["'][^"']+["']/i.test(attrs);
  if (idMatch) {
    if (!labelFors.has(idMatch[1]) && !hasAria) {
      addIssue('WCAG 1.3.1 / 3.3.2', `<${tag} id="${idMatch[1]}"> has no matching <label for="${idMatch[1]}"> or ARIA label.`);
    }
  } else if (!hasAria) {
    addIssue('WCAG 1.3.1 / 3.3.2', `<${tag}> is missing an id (for <label for>) and ARIA label.`);
  }
}

// 9. Error summary must have role="alert" and tabindex="-1"
for (const m of html.matchAll(/<div\b([^>]*class=["'][^"']*\bnds-error-summary\b[^"']*["'][^>]*)>/gi)) {
  const attrs = m[1];
  if (!/\brole=["']alert["']/i.test(attrs) || !/\btabindex=["']-1["']/i.test(attrs)) {
    addIssue('NDS ErrorSummary', '.nds-error-summary requires both role="alert" and tabindex="-1".');
  }
}

const report = {
  file: filePath,
  passed: issues.length === 0,
  issueCount: issues.length,
  warningCount: warnings.length,
  issues,
  warnings
};

if (asJson) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`NDS HTML Accessibility Audit: ${path.basename(filePath)}`);
  console.log(`  Errors: ${issues.length} | Warnings: ${warnings.length}`);
  for (const i of issues) console.log(`  [ERROR] (${i.rule}) ${i.detail}`);
  for (const w of warnings) console.log(`  [WARN]  (${w.rule}) ${w.detail}`);
  if (issues.length === 0 && warnings.length === 0) console.log('  [PASS] All static NDS accessibility checks passed.');
}

process.exit(report.passed ? 0 : 1);
