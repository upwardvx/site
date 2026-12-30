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
// "quote" and "invoice" stand on the plumbing page because that text is copied word for word from a test run
const SAMPLES = { 'plumbing/index.html': /\b(quotes?|invoices?)\b/gi };
const errors = [];

const files = fs.readdirSync(pub, { recursive: true }).filter(f => /\.(html|css|js)$/.test(f) && !f.startsWith('vendor')); // vendor/ is other people's code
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
  if (/\bpen o\b|\.pen\.o\b/.test(code)) errors.push(`${f}: hand-drawn circles around words were removed; use the thick underline`);
  if (/scroll-snap-type:\s*y|addEventListener\('wheel'/.test(code)) errors.push(`${f}: pages scroll normally; nothing may take over the wheel`);
  if (f.endsWith('.html')) {
    // shared motion, then the small details, come last, after the menu's styles and every other script
    const css = [...src.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m => m[1]).slice(-2).join(), js = [...src.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).slice(-2).join();
    if (css !== '/motion.css,/details.css' || js !== '/motion.js,/details.js') errors.push(`${f}: motion.css, details.css, motion.js and details.js must be loaded last, in that order`);
    const text = src.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');
    const w = text.replace(SAMPLES[f.split(path.sep).join('/')] || /$^/, '').match(WORDS);
    if (w) errors.push(`${f}: "${w[0]}" is a ruled-out word`);
  }
}

// backgrounds, top to bottom, as DESIGN.md's "Page templates" lists them (0 white, 1 tint, 2 dark)
const TEMPLATES = {
  home: [['index.html'], '0121010'],
  service: [['digital-presence', 'workflow-automation', 'ai-assistants', 'ai-consulting'], '001010'],
  caseStudy: [['case-studies/sales-demos', 'case-studies/slack-assistant', 'case-studies/customer-success', 'case-studies/working-demo'], '0100'],
  play: [['truck-repair', 'hvac', 'accounting', 'agencies'], '01010'],
  playOpen: [['plumbing'], '0100'],
};
const order = {
  home: /<section class="hero|<section class="x[^"]*"|<section class="works[^"]*"|<div class="end\b/g,
  service: /<div class="w hd"|<div class="w ab"|<section class="[^"]*"|<div class="w rm"><div class="qs"|<div class="cl"/g,
  caseStudy: /<div class="w hd"|<section class="[^"]*"|(?<!<section class="wash">)<div class="w sec"|<div class="cl"/g,
  play: /<div class="w play-w"|<section class="x[^"]*"|<div class="end\b/g,
  playOpen: /<div class="w play-w"|<section class="x[^"]*"|<div class="end\b/g,
};
for (const [type, [list, want]] of Object.entries(TEMPLATES)) for (const p of list) {
  const f = p.endsWith('.html') ? p : p + '/index.html';
  const src = fs.readFileSync(path.join(pub, f), 'utf8');
  const got = (src.match(order[type]) || []).map(m => (/\bnight\b/.test(m) ? 2 : /\bwash\b/.test(m) ? 1 : 0)).join('');
  if (got !== want) errors.push(`${f}: section backgrounds are ${got}, the ${type} template is ${want}`);
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`check-design: ${files.length} files match DESIGN.md`);
