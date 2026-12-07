#!/usr/bin/env node
/**
 * NDS Component Spec & Canonical Template Lookup (zero dependencies)
 * Reads bundled @nigerian-design-system/component-spec & templates.
 *
 * Usage:
 *   node component_spec_lookup.mjs --list
 *   node component_spec_lookup.mjs <component-name> [--example <id>] [--json]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const specsDir = path.resolve(__dirname, '../resources/specs');
const tplsDir = path.resolve(__dirname, '../resources/templates');

const args = process.argv.slice(2);
if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log('Usage: node component_spec_lookup.mjs --list | <name> [--example <id>] [--json]');
  process.exit(args.length === 0 ? 1 : 0);
}

if (args.includes('--list')) {
  const names = fs.readdirSync(specsDir)
    .filter(f => f.endsWith('.spec.json'))
    .map(f => f.replace(/\.spec\.json$/, ''))
    .sort();
  console.log(`Available NDS component specs (${names.length}):`);
  for (const n of names) {
    const s = JSON.parse(fs.readFileSync(path.join(specsDir, `${n}.spec.json`), 'utf8'));
    console.log(`  - ${n}: ${s.description}`);
  }
  process.exit(0);
}

const name = args[0];
const specPath = path.join(specsDir, `${name}.spec.json`);
if (!fs.existsSync(specPath)) {
  console.error(`Unknown component spec "${name}". Run with --list to see all components.`);
  process.exit(1);
}

const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
const tplPath = path.join(tplsDir, spec.template);
const tpl = fs.existsSync(tplPath) ? fs.readFileSync(tplPath, 'utf8') : '';

const exIdx = args.indexOf('--example');
const exFilter = exIdx !== -1 ? args[exIdx + 1] : null;
const asJson = args.includes('--json');

function extractExamples(raw) {
  const lines = raw.split(/\r?\n/);
  const list = [];
  let curId = null;
  let buf = [];
  for (const line of lines) {
    const start = line.match(/<!--\s*@example\s+(\S+)\s*-->/);
    if (start) { curId = start[1]; buf = []; continue; }
    if (/<!--\s*@end\s*-->/.test(line)) {
      if (curId) list.push({ id: curId, html: buf.join('\n').trim() });
      curId = null; buf = []; continue;
    }
    if (curId) buf.push(line);
  }
  return list;
}

function renderTemplate(html, placeholders = {}) {
  return html.replace(/\{\{(\w+)\}\}/g, (_, k) => (k in placeholders ? placeholders[k] ?? '' : ''));
}

const examples = extractExamples(tpl);
if (asJson) {
  console.log(JSON.stringify({ spec, examples }, null, 2));
  process.exit(0);
}

console.log(`# ${spec.name}`);
console.log(`${spec.description}\n`);
console.log('Attributes:');
for (const a of spec.attributes || []) {
  const vals = a.allowedValues ? ` [${a.allowedValues.join(' | ')}]` : '';
  const def = a.default !== undefined ? ` (default: ${JSON.stringify(a.default)})` : '';
  const req = a.required ? ' [REQUIRED]' : '';
  console.log(`  - ${a.name} (${a.type})${req}${vals}${def}: ${a.description || ''}`);
}

console.log('\nCanonical Examples:');
for (const exMeta of spec.examples || []) {
  if (exFilter && exMeta.id !== exFilter) continue;
  const rawEx = examples.find(e => e.id === exMeta.id);
  console.log(`\n--- @example ${exMeta.id}: ${exMeta.description || ''} ---`);
  if (rawEx) console.log(renderTemplate(rawEx.html, exMeta.placeholders));
}
