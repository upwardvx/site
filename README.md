# upwardvx.com

The static site for UpwardVX: no build step and no dependencies. `public/index.html` is the home page; `public/plumbing/`, `public/hvac/`, `public/truck-repair/`, `public/accounting/` and `public/agencies/` are demo pages that are sent out directly; `public/terms/` and `public/privacy/` sit in the footer. Styles, script and font are shared: `public/site.css`, `public/site.js`, `public/fonts/`.

## Run locally

```bash
python3 -m http.server 8000 --directory public
```

Then open http://localhost:8000.

## Deploy

Render reads `render.yaml` and serves `public/` as a static site. In the Render dashboard, create a Blueprint from this repo, then point the upwardvx.com domain at the new service.

## Editing

Read `DESIGN.md` before changing anything visual. Copy changes go straight into the page's own `index.html`.

## Checks

```bash
python3 .github/scripts/check_site.py                        # links and anchors (CI)
node scripts/check-prices.js                                 # prices on every page (CI)
node scripts/check-samples.js ../agent-fleet/site-exports    # test-run examples match the export
```

The last one needs the `agent-fleet` repo beside this one, so it can't run in CI.
