# Design — "Ledger, Workshop colors"

The page reads like a ledger statement: ruled lines, square corners, figures in mono, overdue items stamped. The warmth comes from the Workshop palette.

## Color
| Token | Value | Use |
|---|---|---|
| paper | #EADFCC | page background |
| ink | #1E3A2F | text, rules |
| muted | #4A4636 | secondary text |
| hair | #C4B293 | thin row dividers |
| accent | #A8431F | underline, buttons, overdue figures and stamps (darkened terracotta for AA on sand) |
| statement | #FBF6EC | sample statement card |
| night | #1E3A2F | closing band; text #F7F0E3, muted #CBD6CC |
| paper-deep | #DED0B5 | second tone for alternating bands on the home page (ink 8.1:1, muted 6.2:1). Red text never sits on it directly. |
| hair-deep | #A8946F | hairlines and borders on paper-deep |
| accent-light | #E3936A | the one red mark on forest (5.1:1); never on light tones |

Home page tone rhythm, top to bottom, using only these tokens: hero paper, Tools paper-deep, See it run paper, How it works forest (ink background, cream text), About paper-deep, Price and terms paper, Questions paper-deep, closing ask forest. On forest, text is only cream (10.9:1), cream-muted (8.3:1) or accent-light; buttons there are cream with forest text. Hairlines on paper-deep use hair-deep.

## Type
- Display: Bricolage Grotesque 500/700/800
- Body: IBM Plex Sans 400/500/600
- Figures and labels: IBM Plex Mono, never below 12px
- The home hero is two columns on desktop (copy left, the illustration right) and stacked below 1000px. The headline is left-aligned with `text-wrap: balance` and `&nbsp;` before its last word; the fallback is local Arial scaled to Bricolage's width, so nothing shifts when the font loads.

## Shape and motion
- Square corners everywhere. Hairline, thick and double rules carry the structure.
- Two inks: red means it needs you, forest means it's off your desk. Red is used for nothing else on any page: buttons and link underlines are forest. The sample pages share home's heading sizes, nav, closing picker and free-sample line, and link to home for full prices.
- Home page, top to bottom: hero; Tools ("Tools I’ve worked with.": a ruled grid of 16 one-colour logos with names, 8 across on desktop and 4 on phones; marks are inlined from simple-icons (CC0) as one SVG sprite with `fill: currentColor`; Outlook and Teams, whose marks Microsoft restricts, are plain square monograms); "See it run" (one tab set: Plumbing & HVAC, Tax firm, Agency, each with the sample's pain line, what it does, one draft card and a link to the full sample); "How it works" on forest (three steps: Pick the job, Build it, You stay in charge); About (`#me`); Price and terms (`#pricing`, full terms at `#terms`); Questions; the closing ask.
- Home hero illustration ("Illustration · names made up"): the week's six items (Q-301, INV-7001, Pat's 1099-B, the Monday numbers, the Northgate report, a client's question) start as a scattered pile of slips with their red ages, then glide into a ruled list with each one's status. One draft card (Q-301) fades in at a red NEEDS YOUR OK with an Approve button; pressing it stamps the card forest SENT and the line under it reads "Nothing needs you." The facts match the samples.
- Motion on the home page runs only at 1000px+ with a fine pointer and no reduced-motion preference (the `mo` class set in the head): the pile settling (transforms only, so no layout shift) and the stamp pressing onto the approved card. Everyone else, and the page without JS, gets the finished layout. Without JS the three samples stack in full and the hero card says nothing is sent until you approve it.
- The tabs are a `role="tablist"` with arrow keys, Home and End, added by script; the panels are plain sections until then.
- On /plumbing and /accounting the hero chores start as loose slips, the stamp presses onto each one (once, no loop) and each files flat into the ledger with the old status still visible, plain. (It was struck through, but a strike reads as done and the overdue or missing item isn't.) On phones it fires when the ledger scrolls into view.
- On the sample pages, the sample brief swings down from its top edge as it feeds out on scroll (scroll-driven CSS where supported, fully shown elsewhere) and its last line gets the same stamp.
- "While you were away": after a visitor leaves the tab for 60s+ and returns, one dismissible slip says nothing here needed them. Once per session.
- The circled ↗ is the link cursor on desktop on the three sample pages (not the home page); while pressed it becomes the forest stamp. Nothing else follows the mouse.
- The off-desk tab: after a visitor has been in another tab for 2s, the favicon becomes the forest stamp and the title reads “Nothing needs you · Upward Ventures”. Both switch back the moment they return; the away slip takes over from there.
- The booking slip: a plain same-tab click on the “or book a 30-minute call” link feeds a small perforated slip out under it. Three red ledger dots stamp forest one at a time, then close into the circled ↗, labelled “Opening the calendar”. Never on cmd/ctrl/middle clicks; it retracts after 8s and resets when the page is restored from the back/forward cache.
- Under `prefers-reduced-motion` everything renders already stamped and printed.

## The ask and the long parts
- Email is the one main ask. "Email me" sits in the masthead, and the primary buttons are mailto links to siddharth@upwardvx.com with a pre-filled subject (on the home page and /plumbing, also a body: The job / Hours a week / Software). The calendar appears once per page, as a secondary text link under the hero button.
- Price rows show the label, the amount and one fragment quoted verbatim from the terms. The full terms, unchanged, sit in a native `<details>` labelled "Full terms", so they work without JS.
- /plumbing's scenarios are tabs on desktop and a ruled list with one 44px+ row per case below 700px. On phones each case's checks collapse into a `<details>` summary.
- Logos: `brand/logos/wordmark-black.svg` on sand, `wordmark-white.svg` on the closing band (tightly cropped copies of the originals).
- Share image: `brand/og.png` (1200×630). PNG favicon and apple-touch-icon sit beside the SVG icon for Safari.
- Headshot: `brand/siddharth.webp` with a `.jpg` fallback, square, ledger-style double outline. 240px column on desktop, 200px on phones.
- /agencies has the same scenario explorer as /plumbing (same markup, CSS and script, five tabs), right after the hero. Its five cases (weekly client report, search pacing flag to the account lead, a stale platform pull held, month-end invoice, a client's "Why did our CPA double?" routed to the account lead) are written by hand and labelled "Illustration": Northgate, its clients and numbers are made up, not from a test run. Replace them with an export once a Northgate test run exists.
