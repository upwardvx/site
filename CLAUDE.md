# upwardvx.com — CLAUDE.md

Static site, no framework and no build. `public/index.html` is the home page. `public/plumbing/`, `public/accounting/` and `public/agencies/` are demo pages: noindex and not in the sitemap, but linked from the Examples menu, where they’re labelled as made-up businesses. `public/digital-presence/`, `public/workflow-automation/`, `public/ai-assistants/` and `public/ai-consulting/` are the four service pages: same layout, in the sitemap, linked from the boxes on home. `public/about/` is the About page. `public/terms/` and `public/privacy/` are linked in every footer. All pages share `public/site.css`, `public/nav.css` (menu and footer), `public/motion.css` and `public/motion.js` (shared motion, loaded last), `public/site.js` and one self-hosted font. Deployed to Render as a static site via `render.yaml`. Each page must read fully without JavaScript.

## Rules
- In all writing the business is UpwardVX, spelled that way. The logo reads Upward Ventures, and the footer, terms and privacy each say once that one is short for the other.
- `public/sample-audit/` is the whole free audit for a made-up plumber: noindex, not in the sitemap, linked beside the audit form. Never put a real company's audit on the site.
- The full guarantee and care wording lives on home and `/terms`; other pages give the short version and link to `/terms/#guarantee` and `/terms/#care`.
- DESIGN.md is the locked style. Read it before any visual change. Changing a color, font, accent, layout, motion or how a page scrolls needs Sidd's yes first, then an update to DESIGN.md in the same change. Run `node scripts/check-design.js`.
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
- Home has its own `home.css` and `home.js`; both only add to a page that already works. Every page scrolls down normally. The menu and the footer are copied by hand into every page, demos, terms, privacy and 404 included: change them on all of them.
- About says Sidd personally does every call, plan, build and test, and shows the photo Sidd approved (our own copy, `public/brand/sidd.jpg`). It doesn’t link to the personal site, which names the current employer. Don’t add facts about Sidd without asking.
- The $500 care promises (reply within one business day, a short monthly note) and the four AI assistant promises (says it’s an AI, details of every conversation, people can ask for a person and it takes a message if nobody is free, and phone assistants keep the same phone number) are Sidd’s decisions. Use the same words everywhere and never say a person is always available.
- The four service pages share `service.css` and `service.js`, plus the menu and accents in `accents.css` and `accents.js`. A layout change goes on all four. `/digital-presence/#audit` is the only full explanation of the free audit.
- The menu’s city, time and temperature are real or absent. `/weather.json` is a rewrite, set in the Render dashboard, to a small service of ours that Sidd’s phone tells which city it’s in. It gives only a big city or a state, never anything closer. Without it the menu shows Los Angeles and its time; a temperature disappears once it’s two hours old. Don’t call a weather service from the page: the privacy page says nothing about one. Don’t write the service’s address in this public repo.
- The free audit form on `/digital-presence/#audit` sends through Web3Forms. Its form id is public by design. The site check fails in CI if the id is missing. The privacy page names the service and its 30-day copy; keep them in step.
