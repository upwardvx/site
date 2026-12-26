# upwardvx.com — CLAUDE.md

Static site, no framework and no build. `public/index.html` is the home page. `public/plumbing/`, `public/accounting/` and `public/agencies/` are demo pages Sidd sends to people directly: noindex, not in the sitemap, not linked from home or from each other. `public/terms/` and `public/privacy/` are linked in every footer. All pages share `public/site.css`, `public/site.js` and one self-hosted font. Deployed to Render as a static site via `render.yaml`. Each page must read fully without JavaScript.

## Rules
- Read DESIGN.md before any visual change. Don't add colors, fonts or sections without approval.
- Copy is reader-based and owner-facing. Proof is past tense or a labelled sample — no client claims until real clients exist.
- Never name the current employer on the page.
- Never mention that the practice is run alongside a full-time job.
- Keep the no-orphan line-break rules (`text-wrap`, `&nbsp;` before the last word of headlines, buttons and short lines).
- Verify with a real browser at 1280px and 375px before calling a change done: no horizontal scroll, no console errors.
- The offer is wider than AI. Lead with what the business gets; name AI only where it does something specific.
- Examples marked "From a test run" on `/plumbing` and `/accounting` are copied word for word from `agent-fleet/site-exports/`. Run `node scripts/check-samples.js ../agent-fleet/site-exports` after any change to them. Everything else is labelled "Illustration", and every demo page says its business is made up.
- `/accounting` says no real taxpayer data is used; don't add copy that implies real client tax data goes anywhere (IRC §7216 consent is an open question for real clients).
- `/terms` is the full version of every promise. If a price, the guarantee or a payment rule changes on a page, change it there too.
- Prices are typed by hand on every page; `scripts/check-prices.js` holds the one list. Change a price there first, then on every page, and run `node scripts/check-prices.js`.
