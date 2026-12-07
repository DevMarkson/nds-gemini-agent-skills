#!/usr/bin/env node
/**
 * NDS Token Lookup Utility
 * Searches official @nigerian-design-system/tokens (v1.2.0) by token path, CSS variable,
 * hex value, or category. Zero external dependencies.
 *
 * Usage:
 *   node lookup_token.mjs --query action.primary
 *   node lookup_token.mjs --category typography
 *   node lookup_token.mjs --value "#007345"
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const tokensPath = path.resolve(__dirname, '../resources/tokens.json');
const tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log('Usage: node lookup_token.mjs [--query <substring>] [--category <top-key>] [--value <val>] [--json]');
  process.exit(0);
}

function getArg(flag) {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : null;
}

const query = getArg('--query')?.toLowerCase() || null;
const category = getArg('--category')?.toLowerCase() || null;
const valFilter = getArg('--value')?.toLowerCase() || null;
const asJson = args.includes('--json');

const flat = [];
function walk(node, pathParts = []) {
  if (node !== null && typeof node === 'object' && !Array.isArray(node)) {
    if ('value' in node) {
      const dotPath = pathParts.join('.');
      flat.push({
        path: dotPath,
        cssVar: `--nds-${pathParts.join('-')}`,
        scssVar: `$nds-${pathParts.join('-')}`,
        value: node.value,
        devices: node.devices || null,
        description: node.comment || node.description || ''
      });
      return;
    }
    for (const [k, v] of Object.entries(node)) {
      walk(v, [...pathParts, k]);
    }
    return;
  }
  if (pathParts.length > 0) {
    const dotPath = pathParts.join('.');
    flat.push({
      path: dotPath,
      cssVar: `--nds-${pathParts.join('-')}`,
      scssVar: `$nds-${pathParts.join('-')}`,
      value: node,
      devices: null,
      description: ''
    });
  }
}

walk(tokens);

const matches = flat.filter(item => {
  if (category && !item.path.toLowerCase().startsWith(category + '.') && item.path.toLowerCase() !== category) {
    return false;
  }
  if (query && !item.path.toLowerCase().includes(query) && !item.cssVar.toLowerCase().includes(query) && !item.description.toLowerCase().includes(query)) {
    return false;
  }
  if (valFilter && !String(item.value).toLowerCase().includes(valFilter)) {
    return false;
  }
  return true;
});

if (asJson) {
  console.log(JSON.stringify(matches, null, 2));
} else {
  console.log(`Found ${matches.length} token(s):`);
  for (const m of matches) {
    const dev = m.devices ? ` [mobile: ${m.devices.mobile || '-'}, tablet: ${m.devices.tablet || '-'}]` : '';
    console.log(`  ${m.cssVar} (${m.path}) = ${m.value}${dev}`);
  }
}
