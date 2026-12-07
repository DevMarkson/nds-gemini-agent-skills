#!/usr/bin/env node
/**
 * NDS Contrast Checker (zero dependencies)
 * Mirrors @nigerian-design-system/a11y-tests contrast logic against resources/tokens.json
 * and resources/contrast-pairs.json, plus supports ad-hoc hex pair checks.
 *
 * Usage:
 *   node check_contrast.mjs
 *   node check_contrast.mjs --fg "#171717" --bg "#E6F5EE" [--min 4.5]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const tokens = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../resources/tokens.json'), 'utf8'));
const pairs = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../resources/contrast-pairs.json'), 'utf8'));

function parseHex(hex) {
  const clean = hex.replace('#', '').trim();
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) throw new Error(`Invalid hex color: ${hex}`);
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function relLuminance([r, g, b]) {
  const lin = c => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrastRatio(fg, bg) {
  const l1 = relLuminance(parseHex(fg));
  const l2 = relLuminance(parseHex(bg));
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function resolveToken(dotPath) {
  let cur = tokens;
  for (const part of dotPath.split('.')) {
    if (!cur || typeof cur !== 'object' || !(part in cur)) {
      throw new Error(`Unknown token path: ${dotPath}`);
    }
    cur = cur[part];
  }
  return cur && typeof cur === 'object' && 'value' in cur ? cur.value : cur;
}

const args = process.argv.slice(2);
const fgIdx = args.indexOf('--fg');
const bgIdx = args.indexOf('--bg');

if (fgIdx !== -1 && bgIdx !== -1) {
  const fg = args[fgIdx + 1];
  const bg = args[bgIdx + 1];
  const minIdx = args.indexOf('--min');
  const minRatio = minIdx !== -1 ? Number(args[minIdx + 1]) : 4.5;
  const ratio = contrastRatio(fg, bg);
  const ok = ratio >= minRatio;
  console.log(`${ok ? 'PASS' : 'FAIL'}: ${fg} on ${bg} -> ${ratio.toFixed(2)}:1 (min ${minRatio}:1)`);
  process.exit(ok ? 0 : 1);
}

let failures = 0;
console.log(`Checking ${pairs.length} official NDS contrast pairs...`);
for (const p of pairs) {
  const fg = resolveToken(p.foreground);
  const bg = resolveToken(p.background);
  const ratio = contrastRatio(fg, bg);
  const ok = ratio >= p.minRatio;
  if (!ok) failures++;
  console.log(`  [${ok ? 'PASS' : 'FAIL'}] ${p.name}: ${ratio.toFixed(2)}:1 (min ${p.minRatio}:1) [${fg} on ${bg}]`);
}

if (failures > 0) {
  console.error(`\n${failures} contrast pair(s) failed.`);
  process.exit(1);
}
console.log('\nAll official NDS contrast pairs passed.');
