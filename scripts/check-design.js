#!/usr/bin/env node
// Keeps the site inside DESIGN.md: every color and font must be listed there,
// accents stay thick, pages scroll normally, and ruled-out words stay out.
// Usage: node scripts/check-design.js   (no dependencies)
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const pub = path.join(root, 'public');
const long = h => (h.length === 4 ? '#' + [...h.slice(1)].map(c => c + c).join('') : h).toUpperCase();
const HEX = /#(?:[0-9a-f]{6}|[0-9a-f]{3})\b(?![0-9a-z;-])|#(?:[0-9a-f]{6}|[0-9a-f]{3})(?=;)/gi;

const allowed = new Set((fs.readFileSync(path.join(root, 'DESIGN.md'), 'utf8').match(HEX) || []).map(long));
allowed.add('#000000'); // masks and shadows only
const WORDS = /\b(busywork|office work|chores?|hand off|evenings back|chasing|quotes?|invoices?|paperwork|agents?)\b|—/i;
// "quote" stands on the plumbing page because that text is copied word for word from a test run
const SAMPLES = { 'plumbing/index.html': /\bquotes?\b/gi };
const errors = [];

const files = fs.readdirSync(pub, { recursive: true }).filter(f => /\.(html|css|js)$/.test(f));
for (const f of files) {
  const src = fs.readFileSync(path.join(pub, f), 'utf8');
  // tool logos carry their own brand color in --c, and "&#8209;" is a hyphen, not a color
  const code = src.replace(/--c:#[0-9a-f]{3,6}/gi, '').replace(/&#\d+;/g, '').replace(/href="[^"]*"/g, '');
  for (const h of new Set((code.match(HEX) || []).map(long))) {
    if (!allowed.has(h)) errors.push(`${f}: color ${h} isn't in DESIGN.md`);
  }
  for (const m of code.matchAll(/font-family:\s*([^;}]+)/g)) {
    if (!/^("?Hanken (Grotesk|Fallback)"?|inherit)/.test(m[1])) errors.push(`${f}: font ${m[1]} isn't in DESIGN.md`);
  }
  if (/\.pen[^{}]*\{[^}]*stroke-width:\s*[\d.]+(px)?[;}]/.test(code)) errors.push(`${f}: a pen mark has a fixed thin stroke; it should scale with the text`);
  if (/scroll-snap-type:\s*y|addEventListener\('wheel'/.test(code)) errors.push(`${f}: pages scroll normally; nothing may take over the wheel`);
  if (f.endsWith('.html')) {
    const text = src.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');
    const w = text.replace(SAMPLES[f.split(path.sep).join('/')] || /$^/, '').match(WORDS);
    if (w) errors.push(`${f}: "${w[0]}" is a ruled-out word`);
  }
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`check-design: ${files.length} files match DESIGN.md`);
