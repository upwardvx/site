# Design

White, plain and quick to read. One bold sans, small headings, thin borders, soft corners, and one colour used sparingly.

## Colour
All colours are variables at the top of `public/site.css`, with a light and a dark set. The page follows the visitor's system setting; the footer button overrides it.

| Token | Light | Dark | Use |
|---|---|---|---|
| bg | #FFFFFF | #0A121C | page |
| soft | #F3F7FC | #111C2A | tools section, service cards, footer |
| text | #0A1626 | #EFF5FC | headings and body |
| muted | #4C5B6E | #A3B3C6 | supporting text |
| line | #D8E1EC | #26364A | borders and rules |
| accent | #0062E0 | #5AA9FF | buttons, small labels, ticks |
| mark | #C2E1FF | #0B4A94 | the highlighter under one phrase in each page's headline |

No cream, tan or yellowish backgrounds.

## Type
Hanken Grotesk 400 to 800, self-hosted in `public/fonts/`. No serif fonts. h1 58px (40px on phones), h2 34px (28px), body 16px.

## Logo
The Upward Ventures logo: two stacked words in `--text`, arrow badge in `--accent`. Pages load it from `public/brand/logos/logo.svg#uv`, 36px high in the menu and footer, so it follows light and dark. The arrow alone is the browser icon and profile picture. The business name in text is "Upward Ventures"; the address stays upwardvx.com.

## Shape and layout
- Corners: 7px buttons, 12px cards, 18px demo panels.
- Sections are split by a hairline, 68px of space each side.
- Services are four wide cards: name, headline, before and after in words, and a made-up piece of the work on the right. Never put invented numbers in the "after".
- Tools: logos in white tiles scattered round the headline, files in `public/brand/tools/`. Only tools Sidd has used get a logo; others are named in the line below.
- Boxes only where things are compared (services, prices). Steps, questions and lists use rules, not boxes.
- The one big object on each page is the demo: a chat on home, a tabbed panel on the demo pages (what came in, what it did, what's left for you).

## Motion
The demo's steps appear in order, once, on load or when a tab is picked. On home, the tool logos and the right side of each service card play once when they come into view (`data-play`). Nothing else moves on scroll. Under `prefers-reduced-motion`, or without JavaScript, everything is simply there.

## The ask
"Book a free call" is the one main button. The free report opens an email.
