# Design

White, plain and quick to read. One bold sans, small headings, thin borders, soft corners, and one colour used sparingly.

## Colour
All colours are variables at the top of `public/site.css`, with a light and a dark set. The page follows the visitor's system setting; the footer button overrides it.

| Token | Light | Dark | Use |
|---|---|---|---|
| bg | #FFFFFF | #0C111D | page |
| soft | #F5F7FA | #121929 | tools strip, picture areas, footer |
| text | #0D1322 | #EEF2FA | headings and body |
| muted | #525C70 | #A7B1C6 | supporting text |
| line | #DCE1EA | #29334B | borders and rules |
| accent | #1F44FF | #7D96FF | buttons, small labels, ticks |
| mark | #C9D4FF | #2A3F9E | the highlighter under one phrase in each page's headline |

No cream, tan or yellowish backgrounds.

## Type
Hanken Grotesk 400 to 800, self-hosted in `public/fonts/`. No serif fonts. h1 58px (40px on phones), h2 34px (28px), body 16px.

## Shape and layout
- Corners: 7px buttons, 12px cards, 18px demo panels.
- Sections are split by a hairline, 68px of space each side.
- Boxes only where things are compared (services, prices). Steps, questions and lists use rules, not boxes.
- The one big object on each page is the demo: a chat on home, a tabbed panel on the demo pages (what came in, what it did, what's left for you).

## Motion
The demo's steps appear in order, once, on load or when a tab is picked. Nothing moves on scroll. Under `prefers-reduced-motion`, or without JavaScript, everything is simply there.

## The ask
"Book a free call" is the one main button. The free report opens an email.
