# upwardvx.com rebuild (grey preview)

Astro, static output. Built from the Long Exposure Agency Template by Kedhareswer Naidu (MIT, see LICENSE-template.txt), with the WebGL pictures replaced by flat grey blocks until a theme is chosen.

- All copy lives once in `src/content.ts`. Pages pull from it.
- Pages: `/`, `/services/` and one page per service, `/examples/` and one page per example, `/pricing/`, `/about/`.
- `npm run build` also copies the current `/plumbing`, `/accounting`, `/agencies` and `/brand` from `../public` into `dist`, so the old demos keep working until they're rebuilt here.
- Every page reads fully without JavaScript; the scripts only switch tabs, steps, the menu and the theme.
- `noindex` is on while this is a preview. Remove it before launch.
