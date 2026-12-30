# Design

This is the locked style of upwardvx.com, written from what is built. **Any change to it needs Sidd's yes first**: colors, type, accents, buttons, cards, menu, motion, scrolling, or a new section. Fixing a mistake or adding words in the existing style doesn't. `node scripts/check-design.js` fails if a color, font or thin accent outside this file appears.

**Still being decided by Sidd (26 December 2026):** the wording inside the pricing boxes. When in doubt, choose the simpler version.

White, plain and quick to read. One modern sans, big medium-weight headings, plenty of room, thin rules, one deep green. The drawings and the thick green marker are what make it ours.

## Color
Variables at the top of `public/site.css`, with a light and a dark set. Pages follow the visitor's system setting; the switch in the menu overrides it. Always use the variable, never a new hex.

| Token | Light | Dark | Use |
|---|---|---|---|
| bg | #FFFFFF | #141414 | page |
| soft | #F4F7F5 | #1E1E1E | every other section (`.wash`), footer, picture panels |
| card | #FFFFFF | #1E1E1E | cards |
| lift | #FFFFFF | #272727 | cards on a tinted section, so they stay visible in dark |
| text | #111412 | #F3F3F3 | headings and body |
| muted | #3B443F | #D0D0D0 | supporting text, small labels |
| line | #DCE2DE | #353535 | borders and rules |
| accent | #0A6B47 | #4AC78F | buttons, step line, ticks |
| hover | #07543A | #6CD6A7 | accent, pointed at |
| mark | #BDEBD2 | #0E8354 | the thick marker, picture panels |
| in / out | #EDF2EF / #111412 | #2A2A2A / #3D3D3D | chat bubbles |
| panel | #111412 | #272727 | closing panels, home's promise band and home's dark section (`.night`), text on them #FFFFFF and #D9D9D9 |

Text and arrows on the bright green in dark mode are #0A0A0A. Service boxes on home, left to right: light #DDF3E7, #97D9B8, #0A6B47, #111412; dark #292929, #404040, #0A6B47, #E8E8E8. White buttons on dark panels turn #E8ECE9 when pointed at. Tool logos show their own brand color only when pointed at.

## Type
Hanken Grotesk, self-hosted in `public/fonts/`. Nothing else, and never a serif.

| | Computer | Phone | |
|---|---|---|---|
| h1, service pages | 80px | 46px | weight 600, tight |
| h1, case study | 52px | 36px | weight 600, tight |
| h1, every other page | 58 to 60px | about 37 to 42px | weight 600, tight |
| h2, home | 52px | 30px | weight 600 |
| h2, service pages | 52px, smaller ones 30px | up to 36px, smaller ones 26px | weight 600 |
| h2, demo pages | 42px | 30px | weight 600 |
| reading text | 18px, openings 20px | 18px, openings 20px | weight 400 |
| sample messages, forms, buttons | 16px | 16px | |
| notes and labels | 16px | 16px | muted, weight 400 |

Nothing on a page is smaller than 16px, the footer included. Only the menu bar (14 to 15px) and words inside drawings are (Sidd, 30 December 2026). The guarantee gives each idea its own line (`.pts`), and what a build includes on a trade page is a short list (`.gets`), never one long sentence.

Prices and step numbers are weight 700. No line may end on a single word: headings and short lines use `text-wrap:balance`, paragraphs `pretty`, and `&nbsp;` goes before the last word where that isn't enough.

## Accents
One style, always thick, always an underline behind the words, drawn once when first seen.
- Underline: a solid band in `mark` over the bottom third of the letters. On dark panels it is #0A6B47. One per heading at most, on the words that matter.
- Step line: 6px accent on computers, 4px on phones.
- Never a thin line under or around words. Ordinary links keep a normal underline.

## Buttons and cards
- Buttons are pills. The main one is 52px high and carries the logo's arrow in a 38px circle, on every page; the small one in the menu is plain. Pointed at, the arrow leaves up and to the right.
- Cards and closing panels have 14px corners, demo panels 18px. Steps, questions and lists use rules, not boxes. Home's three prices are boxes.
- One big green shape a page at most.

## Menu
Services (opens the four service pages, each with one line), Case studies (one link to their list), How it works, Pricing, About, in that order everywhere: what it is, proof, then how and how much, the light and dark switch, then Book a free call. One opens at a time and Escape closes it. The page you're on is marked in `accent`. FAQ is in the phone menu and the footer only. Under 980px it's one menu button. Right of the logo, from 1140px wide: a sun or moon, the city Sidd is in, its time and temperature, and a small second line saying how far that is from the visitor’s own clock (“2 hours ahead of you”), left out when it’s the same. At home it reads “Los Angeles”; away, “In Austin”. Under 980px it's the last line in the menu button. The temperature comes from `/weather.json` on our own address (`.github/workflows/weather.yml` and `scripts/weather.js` write it, `render.yaml` serves it); a visitor's browser never contacts a weather company. Older than two hours or missing, the time stands alone. Never type in a number.

The same menu and footer are on every page, demos and legal pages included, styled in `nav.css`, which loads last: change them everywhere.

## Footer
The logo, one line on what we do, Book a free call and the email address. Then three columns: Services, Case studies, UpwardVX (How it works, Pricing, Free audit, FAQ, About). Last, under a rule: the company line, Terms and Privacy. Up to 860px wide the logo part sits above the three columns; up to 760px there are two columns.

## Sharing and search
Each service page has its own sharing picture (`/brand/share/`, 1200 by 630) with its own headline. Every other page uses `/brand/og-2026.png`. The service pages and About tell search engines where they sit (Home, then the page). The three demos and the sample audit are linked but kept out of search and the sitemap. The case studies are linked in the menu and footer, and are in search and the sitemap.

## Logo
Two stacked words in `text`, arrow badge in `accent`, from `public/brand/logos/logo.svg#uv`, 36px high. The arrow alone is the browser icon and profile picture. In all writing it's "UpwardVX", spelled exactly that way (Sidd, 26 December 2026). The footer, terms and privacy each say once that it's short for Upward Ventures, so the logo and the name read as one company. The logo's own label says what the logo says.

## Pages
- **Scrolling: every page scrolls down, the normal way.** Sidd decided this on 26 December 2026 after trying an upward version. No page takes over the wheel, or snaps or scrolls sideways as a whole. "Upward" lives in the logo, the arrows and home's closing line.
- **Home:** opening with one sample: a website request at 9:02 PM with an automatic reply, then one 7:30 AM message to the owner (approved by Sidd, 26 December 2026; keep it this simple, and keep the calls example on `/plumbing`). Four small labels under the box (Contractor, Accountant, Ad agency, Salon) show the same story for that business. It changes only on a click, never by itself; only the words move, and the box and the headline stay the same size and place. The first is a plumbing job because its link opens the plumbing example, services, how it works, tools, pricing, questions, closing. Services are a line of four boxes; pointing at one opens it, and on phones, tablets and with reduced motion all four are open. Tools are two rows of six-sided shapes, grey until pointed at, named above the top row and below the bottom row. The heading is "Keep the tools you already use", never "partner", "client" or "integrations". Pricing is three equal boxes: Free audit (the only one with a strong 2px border), I build it, AI Consulting. The closing is "We've reached cruising altitude." beside a plane window.
- **Service pages:** one layout for four pages. Name, one line, four facts and small print beside a small drawing; what it does beside one big sample, with the promise card overlapping it; three cards; how it works in four steps; questions; tools (Digital Presence: the free audit); free call; next service. About 4,000px long at 1280 and 5,500px at 375. One paragraph after the lead, 3 to 5 questions, 4 steps, 3 cards. A fact appears once. To add something, take something out. On phones the three cards slide sideways with the next one showing.
- **About:** Sidd's photo on the left (the one from the personal site, our own copy, `/brand/sidd.jpg`; approved 26 December 2026), name and short text on the right, one number, one free-call button, then two questions. It never links to the personal site, which names the current employer.
- **Case studies:** the list is `/case-studies/` and it holds four stories. The whole recipe is in "Case studies" below.
- **Demo pages** (`/plumbing`, `/hvac`, `/accounting`, `/agencies`): one tabbed panel each, three or four examples: what came in, what it did, what's left for you.
- Space above and below every section is one variable, `--room`: 92px, 56px on phones. Home's dark section gets 20px more.

## Case studies
The full recipe for `/case-studies/` and every page in it. Read it before starting one. Updated 28 December 2026, when Sidd asked for every case study to sell instead of report: it opens on what was being lost, and the work is the proof. All four pages follow the same order. Copy the nearest one.

**Before writing**
- Pick one true story with a problem any owner knows and a clear ending. One story per page. A second project gets its own page.
- Show Sidd a one-page plan with two or three opening lines, and wait for the pick. Someone who hasn't seen the work reads the plan before Sidd does, and later the page.
- Real work is a "case study". A made-up business is a "sample", and stays out of the menu. Samples are linked from the opening sample on home, the service pages and one line under the case studies list that says the businesses are made up.

**One loss per case study**
- Each page owns one thing a business loses without noticing. Deal flow is the next customer, the Slack assistant is money, `customer-success/` is the customers it already has, and `working-demo/` is the customer who needs to see it before saying yes. A new page needs its own.
- The page is about that loss and what it's worth to stop it. The tool is only how.

**Story order**
1. Opening: the result as the headline, then what the company needed, what was built and what changed, in two to four short sentences. Then "Book a free call", the money-back line with its link to the promise, and the note about whose work it was. Beside it, one picture of what the team sees, the same one that is on the card. Under both, how it works in four short steps, or one question and its answer. No dates, days or clock times.
2. The reader's own version: a question as the heading ("Who's waiting on you?"), a small table of three everyday examples from ordinary trades, and what it takes to pay for itself.
3. One section of its own: what stays with a person, in three short points, or real pictures of the thing. Never both.
4. "What you get, from $2,000": what's built, the guarantee, the fixes, what it was made with in one line, and the expected running costs in writing.
5. Closing box: the same question again, about the reader.

The list opens with the strongest result. No row of tool logos and no "set it up yourself" section. The backgrounds for this order are in "Page templates". Changing the order needs Sidd's yes, then a change there and in `scripts/check-design.js`.

**Same frame, different page**
- The same on every page: the opening, the price block, the closing box, the buttons and the small print. Repeat those word for word.
- Different on every page: the shape of the headline, the heading over each section, the page's own section, and which side the picture is on. The table sits left on the first and third story and right on the second and fourth. Phones keep one order.
- Read all the pages in one sitting before adding a new one. If a line would fit on two of them, rewrite it.

**Someone who wasn't there**
- Before it ships, give the page to a reader who knows nothing about it. They must be able to say who had the problem, what it cost, what was built and what changed. Any line they have to guess at gets rewritten.
- Lead with the story that matches what is being sold. A second story goes lower down.

**Sell me this pen**
- Get the reader to notice they need one before showing it. Open on what was slipping away, ask the question about their own business, and only then say what was built.
- If a sentence describes the tool before the reader has a reason to want it, move it down or cut it.
- Run the wording through the humanizer rules and the styling through de-ai-ify before anyone sees it. The usual slips: pairs of clipped sentences, a line that repeats the one above it, groups of three, "isn't the same as", and one sign-off used on every page.
- Cut first. A section that could go with nothing lost goes.

**What it's worth**
- Every section answers "why would someone pay for this?" (Sidd, 28 December 2026). Never add a separate section about value: Sidd called that "bolted on". If a section only describes the tool, rewrite it or cut it.
- Say what the work saved, earned or stopped losing. How fast it answers only matters if the wait was costing something.
- Use a real figure if we have one. If we don't, don't estimate a client's money.
- Show when it pays for itself in one sum the reader can check, from our real price: one missed job, or one deal, that leaves them that much.
- When a part was carried over from earlier work, say what that does for the reader: it can start from parts that already work. Never write "scalable" or "repeatable systems"; owners read it as "not made for me". Keep it to one line, and don't say again that the work was unpaid: the line under the opening already covers the whole page.

**How to open**
- The headline is the result, or the loss and what found it ("A quiet customer started buying again.", "More than 10 companies signed after seeing their own demo."). Up to 52px, 36px on phones, with one marker underline.
- Say what was built, what it does for the business, and one number to remember (Sidd, 29 December 2026: "we don't have to give so much away but enough"). Leave out the day-by-day story. If a detail makes a reader ask a question that doesn't help sell the work, it goes.
- The company comes in the third person, as one kind of business.
- Lead with the win and the problem it fixed, never with how bad things had got. "24 deals had gone cold" pointed at holes in the system, so it went (Sidd, 29 December 2026).
- The opening has to survive "why did it take that long?" Don't lead with how late something was noticed. A headline about 17 days made the system look slow, so it went. A follow-up is called a follow-up, never a deal won, and nothing says the tool caused a sale.
- Sell with what's true. Leave out what doesn't help the reader decide, such as how often it was used. Don't add, round up or suggest anything that didn't happen.
- If the work isn't a client's, one small line under the button says so, and the list says it too. Say a system is in use only while it is. Otherwise write in the past tense, and don't suggest it's running.

**The overview tile**
- The card shows the drawing its page opens on, so a click lands on the same picture. Every case study gets its own drawing; two cards never share one (Sidd, 29 December 2026).
- Its link says "Read the story" (Sidd, 29 December 2026) with the logo's arrow. The text covers both halves of the page, not only the opening.
- Rows match in height: the headline, then two or three sentences of about 30 words. Extra facts go on the page.
- The drawing, the headline and the text each do a different job (Sidd, 29 December 2026). The drawing shows the real thing the story is about, so someone who sees only the picture could say what it is: a list of customers waiting, an ad on a page, a screen being filled in. Never abstract shapes, bars or rings. Its few words are the ones that thing would carry, and it never repeats the number in the headline. Names in it are made up. Test each one on someone who sees the picture without the words. The headline gives the number. The text says who it was and what happened next, and never repeats the headline. The same goes for a page's opening paragraph.
- Its headline is the page's own headline, word for word, and its text comes from the page's opening paragraphs. Each story is one full-width row, drawing on one half and words on the other: left on the first and third, right on the second and fourth. On phones each one stacks, drawing first.
- Something still being built gets a dashed box marked "Coming soon", with no link.
- The matching service page links to the case study in one line under its buttons. "In real use" is only for something in use.

**Tools**
- One line in "What you get" says what it was made with and what that is ("Claude, an AI tool like ChatGPT"). Name a tool only if it was really used.

**Phone and screen pictures**
- Phone pictures come from the real iPhone and Android simulators. Never draw a phone frame, and never call a web page an app.
- A redrawn screen uses made-up names and figures, and its caption says it's a sample.
- The captions, or the line under the pictures, say it's a sample and what a person did by hand.
- A real message may be cut, never reworded. Its caption says it's real, shortened, and that names and dates are removed. One that's redrawn or reworded is captioned as a sample.
- Every picture on the page has a width, a height and a description, and can be read at 375px. The tile's picture has an empty description, because the tile's words already say it.

**Numbers**
- Every number has a source we can open again. Keep the source in Sidd's private notes, not in this public file.
- The line under the numbers says whose estimate each one is, how many examples it comes from if they were counted, and anything that flatters the number.
- A single example is called one. It's never written as an average.
- Time saved is either measured or Sidd's own estimate, and labelled as that. With neither, say nothing about it. The same goes for sales.
- Never set a demo or a message beside a signed deal in a way that suggests one caused the other.
- Sidd approves every number.

**What went wrong**
- It doesn't need its own section. Say it when leaving it out would mislead someone about what they'd be buying, and say what was changed. Keep the full list for the call.

**Never reveal**
- The name of the company, its customers, partners, products or people, or a tool's own name if it can be searched for. Say only what kind of business it is.
- Sales figures, account numbers, or anything that would let someone recognize an open deal.
- A link to any site that names the company.
- Sidd's private notes list what else to leave out. Check them before writing.

**Before it ships**
- Let it show in search and add it to `sitemap.xml`. Add it to the list at the top of `lost.js`, to the case studies list, and to `caseStudy` in `scripts/check-design.js` so its order is checked. Add its link to every page's footer.
- Motion follows the "Motion" section.
- `node scripts/check-design.js` and `node scripts/check-prices.js` pass. Look at it at 1280px and 375px, light and dark.
- Live only on Sidd's "ship it".

## Playable demo pages
Listed under **Industries** in every footer, never in the top menu.
On `/truck-repair`, `/plumbing`, `/hvac`, `/accounting` and `/agencies`. Files: `demo.css`, `demo.js`, both loaded before `motion.css`. The visitor feels the loss as the customer, then sees what the owner would get. `/plumbing` has the newer, shorter layout described at the end of this section. Order of the other four: opening white, their own shop tint, two more places work slips away white, price and questions tint, closing white (`play` in `check-design.js`).
- **Opening**: the headline names the loss from the customer's side. Beside it, one panel: a drawing, a short scene, then real choices. The first call always goes unanswered; the second is answered. It ends as the owner, with what happened and what's left to do. Eight taps or fewer to the end, nine where a safety question comes first.
- **Every branch is honest**: at least one ends with something still to do. The assistant says it's an AI in its first line, and safety comes before details.
- The story is the JSON inside the panel. The same story is also in the page as plain text, for no JavaScript and for printing. Change both.
- **The drawing**: outline art in the site's colors, dark for night and mint for morning. Nothing in it moves for more than five seconds.
- The panel keeps one height, so nothing below it jumps. Nothing plays by itself except the drawing. Focus moves to the first choice after each tap. On a phone the whole panel fits below the header, and each tap brings it back into view.
- **Their shop**: one question with three answers, one of which may say they don't need this. Then one slider: their own number against the price of a build. It says it's their number, not a promise.
- Each further example opens with a question about the reader's own shop and shows one finished piece of work, labelled "Illustration" or "From a test run".
- **Straight talk by trade**: say the visit fee before sending anyone, ask renters who approves, ask about gas or heat danger first, and give no time until a person confirms it. The tax page says no client data moves without a written agreement. Each page says when software they already have is enough.
- **The newer layout, on `/plumbing`** (Sidd, 30 December 2026): nothing to tap except Book a free call. The opening shows the finished call. Then one tinted section, "What else slips in a busy week?", has three examples in one row (`.tri`): the problem, one line, the finished piece of work. Price and questions follow in white, then the closing box (`playOpen` in `check-design.js`).
- Pages write to the reader and never open with "I’m Sidd, and I build".


## Page templates
Sidd asked for these on 26 December 2026. **A new page starts as a copy of the page named here**, keeps the order, and changes only words and drawings.

Backgrounds change edge to edge when the subject changes. White is the default; `class="wash"` is the pale tint; `class="night"` is the dark one. Rules:
- Two tinted sections never touch, and the last section before the footer is white, because the footer is tinted.
- Dark is one section on home and nowhere else. Other pages get their dark moment from the closing box.
- A tinted section has a 1px `line` at its top and bottom, and there are no other lines between sections.
- `mark` and `accent` are never a section background, and backgrounds never change as you scroll.
- Cards on a tint use `card`, which becomes `lift` there by itself.

| Page type | Copy this | Sections, top to bottom |
|---|---|---|
| Home | `index.html` | opening: white; services: tint; how it works: dark; tools: tint; pricing: white; questions: tint; closing box: white |
| Service | `ai-assistants/index.html` | opening and main story: white; what you get plus how it works: one tint; questions: white; tools or free audit: tint; closing box and next service: white |
| Case study | `case-studies/sales-demos/index.html` | opening: white; the reader’s own version: tint; the page’s own section, what you get and the closing box: white |
| Playable demo | `truck-repair/index.html` | opening: white; their own shop: tint; two more places: white; price and questions: tint; closing box: white |
| About | `about/index.html` | all white |
| Reading (terms, privacy, sample audit) | `terms/index.html` | all white, one 760px column |

`scripts/check-design.js` fails if a home, service, case study or demo page drifts from its order.

## Drawings
2px outlines, flat fills from the color variables, one round check badge. They draw themselves once when seen and again when pointed at; Motion says how. No photos, stock pictures, gradients over text or generated art.

## Motion
Updated 27 December 2026, when Sidd approved eleven new pieces. Motion explains something or answers a tap; it's never decoration alone. The shared code is `motion.css` and `motion.js`, then `details.css` and `details.js` (see Small details), loaded last on every page in that order.

**Rules for anything that moves**
- It plays once, when it's seen, and settles within about six seconds. Only the tool logos drift on, and they stop when pointed at.
- Things rise or fill from left to right and bottom to top. Nothing spins, bounces around or slides in from the side. The missing page is the one exception.
- Words are readable from the start. Motion never hides text while it waits to play.
- The page scrolls the normal way. Only two things follow the scroll: home's stairs and the step line.
- It works by touch and keyboard too, never by pointing alone.
- With reduced motion, or without JavaScript, everything is simply there, finished.
- Speeds: a press .07s down and .2s back, menus .24s, questions .34s open and .24s closed, a marker or label .4 to .45s, page changes .55s. Easing `cubic-bezier(.2,.8,.2,1)`; `cubic-bezier(.3,.9,.3,1)` for things that travel.
- Use the color variables, thick marks and round check badges. A new piece of motion needs Sidd's yes and a line here.

**What a page gets, and what it needs in its HTML.** A new page copies these pieces from the page named, and the motion comes with them.

| Piece | What it does | Where it works | HTML it needs |
|---|---|---|---|
| Headline letters | rise near the pointer, one wave on opening | home, service pages | the page's `h1`, with `home.js` or `service.js` |
| Thick marker | draws under the key words once | any page | `<span class="pen u">` around the words |
| Section headings | come up from their own line | home | `h2` in `main`, with `home.js` |
| Main buttons | press down | every page | `.btn` that opens the calendar, `.pb` or `.ok` |
| Menu | rises as it opens; on phones its two lines cross into an X | every page | the shared menu |
| Questions | the answer slides open and one plus turns into a minus | every page | `<details><summary>` in `main`, no `name` |
| Step line | fills from Free call to Launch as you scroll | service pages, and any page with the list | `<ol class="hw">` with four `li` and `service.css` |
| Stairs | the green climbs as you scroll, the words are already there | home only | `#how .g4` with four `.st` |
| Drawings | draw themselves, then a bead runs the green route, what it reaches lands and the ticks come last | home's boxes, top of service pages | `.sk` in `.sp .hd`; the route is `path.an`, a tick is `circle.a` followed by `path.on` |
| Box to page | the clicked box's title and drawing carry over to its page; the title then skips its wave | home to a service page, and Next service | `.opn a` or `.nx`, arriving at `.sp h1` |
| One order | the tool row holds still and one example order travels from Shopify to Slack, HubSpot and QuickBooks, about six seconds, once | home only | the tool row |
| Opening sample | waits until it's seen on phones; the marker slides between the four businesses | home only | `#sample` |
| Case study graphic | explains that project's one idea in about six seconds, once, then stays still; a small button plays it again. On the list, a mouse over the card replays it | the opening of each case study, and its card on the list | `<div class="cg" data-ms="5900">` around one `svg`, with the graphic's own class and its rules in `case-motion.css`. `case-motion.css` and `case-motion.js` load just before the four shared files |
| Audit receipt | the barcode is scanned while it sends, then the lines come up one by one | the audit form | `#pass` |

Demo, example and reading pages get the marker, menu, buttons and questions. They get the step line only if they show the four steps. The stairs, the tool order and the opening sample stay on home, so home keeps its own moments.

**Case study graphics.** Up to two moving graphics per page, the opening drawing and one more, and they show only that project: no other jobs, trades or demos. The list card uses the same drawing as the page. Phone pictures stay still. A message with a green left edge was sent by the system; one without was sent by a person. The shared marker, step line, menu and buttons move as they do on every page. It never shows a result we can't prove. Made-up names or games in it are called made up in the line below. Draw the finished picture first, then animate up to it, so it's complete without the script, with reduced motion and in print. A drawing gets an `aria-label` that tells the whole story, and on the list the picture is `aria-hidden`. Its words show from the start. Use no text smaller than 11px on a phone.

There is no scroll marker (Sidd took the altitude counter off, 26 December 2026). `scripts/check-design.js` fails if a page doesn't load the four shared files last.

## Small details
Approved by Sidd, 27 December 2026. They live in `details.css` and `details.js`. Each looks for its own piece of the page, so a new page gets one by using the same HTML. Without the script the page is still complete.

| Detail | What it does | HTML it needs |
|---|---|---|
| Window shade | the menu's light and dark button brings the new color down the page like the plane window's shade, and lifts it again for light, in .7s with a green edge. With reduced motion, or in a browser that can't, the color changes at once | the shared menu's `#theme` |
| Contents list | “On this page” beside long reading pages, or a row that opens on smaller screens. A bar follows along, the thick marker draws under the part you were sent to, and each heading has a button that copies its link | `.legal .doc` with three or more `h2`. Type an `id` on every `h2`, so links work without the script |
| Copy email | a small button beside the address copies it and says “Copied”. The address is still a mail link | home's closing `.fly .r .m`, or `.about .acts .sc` |
| Audit form help | offers the right address for common slips such as gmial.com, and never blocks sending. The receipt names the day the audit arrives and offers one calendar button: the device's own calendar on computers and in Safari, with Google Calendar under it, and Google Calendar alone on Android and in other iPhone browsers, which only save the file | `#pass` |
| Printing | dark words on white in either mode, every answer open, no menu, buttons or drawings of buttons, and one line of contact details at the end | nothing. Print a new page once to check it |

A tapped copy button turns into a tick, and its label floats, so nothing moves. The day on the receipt comes from `audit.js`, which skips weekends and holidays; never work it out twice.

## The missing page
Approved by Sidd, 27 December 2026. The heading is “This page fell through”. The words under it name the address that didn't work and offer the closest real page, worked out in the browser by `lost.js`. Below, the 4, 0 and 4 and seven links fall to the floor and can be picked up and thrown. A tap on a link opens it.

- The words and the main button always come first. The falling part is extra.
- It stays on this page only. No other page gets falling or thrown pieces, or `vendor/matter.min.js`.
- Colors are the page's own: text, `accent` and the marker. Links lean back toward level so they can be read.
- With reduced motion the pieces sit in a row. Without JavaScript there's only the heading, the words and the button.
- `404.html` is served at any address, so every link and file in it starts with `/`.

## Words
- Write what the reader gets, in plain English. Refine, don't overhaul. No over-explaining, and no line that gives the customer homework.
- The offer is wider than AI. Name AI only where it does something specific.
- Not used: busywork, office work, chores, hand off, evenings back, chasing, quote, invoice, paperwork, agent. Say "estimate". No em dashes.
- Every sample is labelled made up. No client claims, results or testimonials until they're real.
- "Book a free call" is the one main ask. "Get a free audit" is the second, smaller one and goes to `/digital-presence/#audit`.

## The plane window
Home's closing only, and it's the last plane touch on the site: no other window, ticket or airline picture. The one exception is the boarding pass below. The line and "Book a free call" stay clearer than the window. The sky follows Los Angeles time in light and dark. The shade is a second handle on the menu's light and dark button, so both always agree; dark leaves the shade a third down so the sky still shows. Clouds stand still with reduced motion, and without JavaScript it's a plain daytime sky with no shade. On phones it sits under the button, 220px wide. The clouds picture is ours, made by a script.
Colors used only inside this picture: `#383838`, `#474747`, `#0062E0`, `#C2E1FF`, `#F1F1F1`, `#E5E5E5`, `#8FC7FF`, `#DCDCDC`, `#EEEEEE`, `#2563C4`, `#E3E3E3`, `#F9F9F9`, `#F5F5F5`, `#DDDDDD`, `#C4C4C4`, `#282828`, `#1B1B1B`, `#141414`, `#444444`, `#212121`, `#343434`, `#323232`, `#474747`, `#434343`, `#2C2C2C`, `#040C1B`, `#143A72`, `#081630`, `#1D4A86`, `#1B4F96`, `#9CC8F5`, `#1F7BE8`, `#BFE0FF`, `#0A66DA`, `#B5DAFF`, `#134F9F`, `#0A2A5C`, `#4E8FD6`, `#061227`, `#163F7C`.

## The boarding pass
The free audit form on `/digital-presence/#audit`, on the page and never a popup, never on home. It really sends (Sidd, 26 December 2026). It stays light in dark mode, like paper. It sits straight, never tilted. The barcode shows faintly from the start and darkens as the boxes are filled. It asks for a business name, a website (or town and state), and an email, and sends them to siddharth@upwardvx.com through Web3Forms. The logo sits across the top. When the service confirms, the boxes turn into a receipt: a check badge lands once, "Got it. I'll get started.", their own details, and a small link to the free call. Until then it says only "Sending"; if it fails, it says so and shows the email address. The visitor gets no automatic email. A hidden extra box catches spam, with no puzzle. In the private preview it says "Sample, nothing is sent." Without JavaScript a plain email link shows instead. A link beside it opens `/sample-audit/`, the full report for a made-up plumber in the same style.
Colors used only on it: `#E5E5E5`, `#CACACA`, `#A0A0A0`, `#6B706D`.

## What each button does
- **Book a free call:** opens Sidd's Google Calendar in a new tab, on every page. It never opens the form.
- **Get a free audit, Get my free audit (home):** both go to `/digital-presence/#audit`.
- **Get my free audit (on the pass):** checks the three boxes, sends them, and says the audit arrives within 3 business days.
- **Email links:** open an empty email to siddharth@upwardvx.com.
- **See what I build:** goes to the services on home. **See Digital Presence, See Workflow Automation, See AI Assistants, See AI Consulting:** each goes to that service's page.
- **Approve (chat samples):** changes the sample only. Nothing is sent.
- **Window shade and the sun or moon button:** both switch light and dark.
- **Link names:** "How it works" only ever means the steps from first call to live. A link to a service page names the service ("See AI Assistants"), and the same label never opens two different pages. "See a ... example" or "See a sample" opens something made up to look at.

## Promises and prices
`/terms/` is the full version; `scripts/check-prices.js` holds the prices.
- Built for you from $2,000. Monthly care $500 a month, optional, stop any month, up to three builds. AI Consulting $1,000 a month flat, stop any month.
- Live within 30 days, or your money back. Then two weeks on the client's real work: if it still breaks a rule in the approved brief when they end, a full refund. Fewer than ten calls or jobs, and test ones are added. The second half is due at the end of the two weeks (Sidd, 29 December 2026). Never go back to "working means twice". For Digital Presence, live means the website is up, the Google and social profiles are set up, and the owner has approved all three; waiting on Google's own check doesn't count (Sidd, 27 December 2026). Team training is monthly, so this doesn't cover it. Fixes are free for 30 days after launch.
- Care: a reply within one business day, and a short monthly note of what was checked, fixed and changed.
- Every AI assistant says it's an AI, sends the owner the details of every conversation, and lets people ask for a person. If nobody is free, it takes a message; never say a person is always available. Phone assistants keep the same phone number. Each assistant is its own build. Emails to customers wait for an OK, apart from set replies the owner has approved.
- Costs from other companies are named the same way everywhere: hosting, software, phone and AI usage fees.
- The name is "Free audit", everywhere, with no other name for it (locked 26 December 2026 unless Sidd objects). It arrives within 3 business days.

## Ruled out
Tried or rejected by Sidd, so don't bring them back: a glow behind the sample boxes, a dot grid behind drawings, 01/02/03 where order means nothing (questions, breadcrumbs), scrolling upward or section by section, thin underlines, hand-drawn circles around words, serif fonts, cream or yellowish backgrounds, yellow or lime, navy with coral, purple-leaning blue, big pictures with text under them, before and after cards, scattered logos, plain service rows, "pick your trade" tabs, a photo of Sidd anywhere but About, a long story about Sidd, dots around the mouse, "for you / not for you" lists.
