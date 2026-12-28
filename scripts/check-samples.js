#!/usr/bin/env node
// The examples marked "From a test run" on /plumbing and /accounting must match the
// agent-fleet export word for word. Usage:
//   node scripts/check-samples.js ../agent-fleet/site-exports
const fs = require('fs');
const path = require('path');

const root = process.argv[2];
if (!root) { console.error('usage: node scripts/check-samples.js <agent-fleet/site-exports>'); process.exit(2); }

const LARKSPUR = '2026-11-03/larkspur', HOLLIS = '2026-11-04/hollis-wren';
const SAMPLES = {
  plumbing: [LARKSPUR, ['a-quote-follow-up', 'e-wants-a-better-price', 'b-paid-part-of-it']],
  accounting: [HOLLIS, ['b-sent-w2-not-1099b', 'd-estimate-ask', 'e-waiting-on-client-spike']],
};
const flat = s => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
  .replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const errors = [];
let checked = 0;

for (const [page, [dir, files]] of Object.entries(SAMPLES)) {
  const text = flat(fs.readFileSync(path.join(__dirname, '..', 'public', page, 'index.html'), 'utf8'));
  const want = (label, s) => {
    checked++;
    if (!text.toLowerCase().includes(flat(s).toLowerCase())) errors.push(`${page}: ${label} differs from the export: ${s.slice(0, 80)}`);
  };
  for (const name of files) {
    const x = JSON.parse(fs.readFileSync(path.join(root, dir, name + '.json'), 'utf8'));
    if (Array.isArray(x.drafts)) for (const d of x.drafts) {
      if (d.subject) want(`${name} subject`, d.subject);
      for (const p of d.body.split('\n\n')) want(`${name} draft`, p);
    } else {
      for (const line of x.drafts.lines) want(`${name} line`, line);
      want(`${name} worth a look`, x.drafts.look_at.why);
    }
    for (const h of x.held) { want(`${name} note`, h.note); want(`${name} reason`, h.reason); }
  }
  const ev = JSON.parse(fs.readFileSync(path.join(root, dir, 'index.json'), 'utf8')).eval;
  const pass = ev.passed ?? ev.cases_passed, total = ev.total ?? ev.cases_total;
  want('test result', pass === total ? `all ${total} test cases passed` : `${pass} of ${total} test cases passed`);
}

if (errors.length) { console.error(`check-samples: ${errors.length} problem(s)\n  ` + errors.join('\n  ')); process.exit(1); }
console.log(`check-samples: ${checked} passages match the exports`);
