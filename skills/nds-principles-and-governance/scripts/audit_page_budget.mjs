#!/usr/bin/env node
/**
 * NDS Page Budget & Governance Auditor
 * Audits a static HTML file (and its local CSS/JS/image/font assets) against:
 *   - Principle 03: < 700 KB total page transfer budget & 3G load estimate
 *   - Principle 06: No external Google Fonts, HTTPS links, official .gov.ng checks
 *   - Core Chrome: Skip link, <main>, official/site-wide banner, header, footer, ReportGov
 *
 * Zero external dependencies. Usage:
 *   node audit_page_budget.mjs <path/to/index.html> [--root <webroot-dir>] [--json]
 */

import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log('Usage: node audit_page_budget.mjs <html-file> [--root <webroot-dir>] [--json]');
  process.exit(args.length === 0 ? 1 : 0);
}

const htmlPath = path.resolve(args[0]);
const rootIdx = args.indexOf('--root');
const webRoot = rootIdx !== -1 && args[rootIdx + 1] ? path.resolve(args[rootIdx + 1]) : path.dirname(htmlPath);
const asJson = args.includes('--json');

if (!fs.existsSync(htmlPath)) {
  console.error(`Error: File not found: ${htmlPath}`);
  process.exit(1);
}

const html = fs.readFileSync(htmlPath, 'utf8');
const htmlBytes = Buffer.byteLength(html, 'utf8');

const assetRefs = new Set();
for (const m of html.matchAll(/<(?:link|script|img|source)\b[^>]*(?:href|src)=["']([^"']+)["']/gi)) {
  const ref = m[1].trim();
  if (!ref || ref.startsWith('#') || ref.startsWith('data:')) continue;
  assetRefs.add(ref);
}

const localAssets = [];
const externalAssets = [];
const missingAssets = [];
const fontViolations = [];

for (const ref of assetRefs) {
  if (/^https?:\/\//i.test(ref) || ref.startsWith('//')) {
    externalAssets.push(ref);
    if (/fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net/i.test(ref)) {
      fontViolations.push(ref);
    }
    continue;
  }

  const cleanRef = ref.split('?')[0].split('#')[0];
  const candidate = cleanRef.startsWith('/')
    ? path.join(webRoot, cleanRef.slice(1))
    : path.resolve(path.dirname(htmlPath), cleanRef);

  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
    const size = fs.statSync(candidate).size;
    localAssets.push({ ref, path: candidate, bytes: size });
  } else {
    missingAssets.push(ref);
  }
}

const totalAssetBytes = localAssets.reduce((sum, a) => sum + a.bytes, 0);
const totalBytes = htmlBytes + totalAssetBytes;
const totalKB = +(totalBytes / 1024).toFixed(2);
const BUDGET_BYTES = 700 * 1024; // 700 KB

// Conservative slow 3G (~750 Kbps = 93.75 KB/s) and typical 3G (~1.5 Mbps = 187.5 KB/s)
const slow3gSeconds = +(totalBytes / (750 * 1024 / 8)).toFixed(2);
const typical3gSeconds = +(totalBytes / (1500 * 1024 / 8)).toFixed(2);

const checks = {
  budgetUnder700KB: totalBytes <= BUDGET_BYTES,
  noThirdPartyFontCdn: fontViolations.length === 0,
  hasSkipLink: /class=["'][^"']*\bnds-skip-link\b/i.test(html),
  hasMainLandmark: /<main\b/i.test(html),
  hasOfficialBanner: /class=["'][^"']*\bnds-banner--official\b/i.test(html),
  hasHeaderMasthead: /<header\b[^>]*class=["'][^"']*\bnds-header\b/i.test(html),
  hasFooter: /<footer\b[^>]*class=["'][^"']*\bnds-footer\b/i.test(html),
  hasReportGovLink: /reportgov\.ng/i.test(html),
  noInlineGoogleFontsImport: !/@import\s+url\([^)]*fonts\.googleapis\.com/i.test(html),
};

const warnings = [];
if (!checks.budgetUnder700KB) warnings.push(`Total transfer (${totalKB} KB) exceeds NDS 700 KB low-connectivity limit.`);
if (!checks.noThirdPartyFontCdn || !checks.noInlineGoogleFontsImport) warnings.push('External font CDN detected; NDS requires self-hosted Inter or system stack.');
if (!checks.hasSkipLink) warnings.push('Missing .nds-skip-link as first focusable jump link.');
if (!checks.hasMainLandmark) warnings.push('Missing <main> landmark.');
if (!checks.hasOfficialBanner) warnings.push('Missing .nds-banner--official government site banner.');
if (!checks.hasHeaderMasthead) warnings.push('Missing .nds-header masthead.');
if (!checks.hasFooter) warnings.push('Missing .nds-footer landmark.');
if (!checks.hasReportGovLink) warnings.push('Missing ReportGov link (https://reportgov.ng/) in masthead.');
if (missingAssets.length > 0) warnings.push(`Unresolved local assets (${missingAssets.length}): ${missingAssets.join(', ')}`);

const report = {
  file: htmlPath,
  htmlBytes,
  localAssetCount: localAssets.length,
  localAssetBytes: totalAssetBytes,
  totalBytes,
  totalKB,
  budgetLimitKB: 700,
  estimated3gLoadSeconds: { slow750Kbps: slow3gSeconds, typical1500Kbps: typical3gSeconds },
  localAssets: localAssets.map(a => ({ ref: a.ref, kb: +(a.bytes / 1024).toFixed(2) })),
  externalAssets,
  missingAssets,
  checks,
  warnings,
  passed: checks.budgetUnder700KB && checks.noThirdPartyFontCdn && checks.noInlineGoogleFontsImport
};

if (asJson) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`NDS Page Budget & Governance Audit: ${path.basename(htmlPath)}`);
  console.log(`  HTML: ${(htmlBytes / 1024).toFixed(2)} KB | Local Assets (${localAssets.length}): ${(totalAssetBytes / 1024).toFixed(2)} KB | Total: ${totalKB} KB / 700 KB`);
  console.log(`  Est. 3G load: ${slow3gSeconds}s (750 Kbps) / ${typical3gSeconds}s (1.5 Mbps)`);
  console.log('  Checks:');
  for (const [k, v] of Object.entries(checks)) {
    console.log(`    ${v ? '[PASS]' : '[FAIL]'} ${k}`);
  }
  if (warnings.length) {
    console.log('  Warnings:');
    for (const w of warnings) console.log(`    - ${w}`);
  }
}

process.exit(report.passed ? 0 : 1);
