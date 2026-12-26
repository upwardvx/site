#!/usr/bin/env node
// Prices are written by hand on every page. This is the one place they're defined:
// it fails if a price card, a sentence or the schema.org offer drifts from it.
// Usage: node scripts/check-prices.js   (no dependencies)
const fs = require('fs');
const path = require('path');

const PRICES = {
  'Built for you': '$2,000',
  'Ongoing care': '$500',
  'AI Strategy and Training': '$1,000',
};
const MONTHLY = ['$500', '$1,000'];

const pub = path.join(__dirname, '..', 'public');
const pages = fs.readdirSync(pub, { recursive: true })
  .filter(f => f.endsWith('.html')).map(f => path.join(pub, f));
const errors = [];
let cards = 0;

for (const file of pages) {
  const rel = path.relative(pub, file);
  const html = fs.readFileSync(file, 'utf8');

  for (const m of html.matchAll(/data-price="([^"]+)">(?:<small>from<\/small> )?<b>([^<]+)<\/b>/g)) {
    cards++;
    if (m[2] !== PRICES[m[1]]) errors.push(`${rel}: "${m[1]}" shows ${m[2]}, expected ${PRICES[m[1]]}`);
  }

  const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
  for (const m of text.matchAll(/[Bb]uilds (?:from|start at) (\$[\d,]+)/g))
    if (m[1] !== PRICES['Built for you']) errors.push(`${rel}: "${m[0]}", expected ${PRICES['Built for you']}`);
  for (const m of text.matchAll(/(\$[\d,]+) a month/g))
    if (!MONTHLY.includes(m[1])) errors.push(`${rel}: "${m[0]}" is not a price we charge`);

  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const offer = JSON.parse(m[1]).offers;
    if (offer && '$' + Number(offer.price).toLocaleString('en-US') !== PRICES[offer.name])
      errors.push(`${rel}: schema offer "${offer.name}" is ${offer.price}, expected ${PRICES[offer.name]}`);
  }
}

if (cards < 9) errors.push(`found ${cards} price cards, expected at least 9: did the markup change?`);
if (errors.length) {
  console.error(`check-prices: ${errors.length} problem(s)\n  ` + errors.join('\n  '));
  process.exit(1);
}
console.log(`check-prices: ${cards} price cards across ${pages.length} pages match`);
