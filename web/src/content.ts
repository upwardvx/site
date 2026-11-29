// Every fact on the site lives here once. Pages pull from it; nothing is typed twice.

export const EMAIL = "siddharth@upwardvx.com"
export const BOOKING = "https://calendar.app.google/aUBpNXrjnjj6jeUE9"

export const emailJob = {
  label: "Email me the job",
  href: "mailto:" + EMAIL + "?subject=A%20job%20I%27d%20hand%20off",
}
export const bookCall = { label: "Book a 30-minute call", href: BOOKING }

export const nav = [
  { label: "Services", href: "/services/" },
  { label: "Examples", href: "/examples/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "About", href: "/about/" },
]

export const prices = {
  setup: "$1,500",
  monthly: "$500",
  software: "$0",
  plan: "$1,500",
}

export const hero = {
  title: "Stop being the person your business waits on.",
  lede:
    "Quote follow-ups, overdue invoices, missing client documents, the Monday numbers. I set one up to run in your tools, and nothing reaches a customer until your team approves it.",
  note: "$1,500 to set up a job, then $500 a month. Live in about two weeks.",
}

export type Service = {
  slug: string
  name: string
  promise: string
  price: string
  flow: string[]
  points: string[]
  sections: { label: string; lead: string; body?: string }[]
  examples: string[]
}

export const services: Service[] = [
  {
    slug: "quote-follow-ups",
    name: "Quote follow-ups",
    promise: "A short note on every quote that's gone quiet. It never changes the price or offers a discount.",
    price: "from $1,500",
    flow: ["Quote goes quiet", "Note drafted", "Your team approves", "Sent"],
    points: ["Drafted from the quote itself", "Never changes the price", "Your team approves every note"],
    sections: [
      {
        label: "What it does",
        lead: "When a quote has had no answer for a few days, it drafts a short, friendly note to the customer. Someone on your team reads it, changes it if they want, and sends it.",
      },
      {
        label: "What it never does",
        lead: "It never changes the price or offers a discount, and it never adds a fee, a threat or a link.",
        body: "Each of those was a test case in the plumbing example, and each one passed.",
      },
      {
        label: "What it works from",
        lead: "The quotes you already keep, in a CRM like HubSpot or in a Google Sheet.",
        body: "Not listed? If your tool has an export or an API, I can usually work with it. Send me the name and I'll check before you pay.",
      },
    ],
    examples: ["larkspur-plumbing"],
  },
  {
    slug: "invoice-reminders",
    name: "Invoice reminders",
    promise: "Asks for the balance still owed, warmer for long-time customers. Never a threat or a fee, and never on a disputed bill.",
    price: "from $1,500",
    flow: ["Invoice overdue", "Reminder drafted", "Your team approves", "Sent"],
    points: ["Asks only for what's still owed", "Skips disputed bills", "No threats, no late fees"],
    sections: [
      {
        label: "What it does",
        lead: "When an invoice passes its due date, it drafts a reminder for the balance still owed. A customer who paid part is asked for the rest, and a long-time customer gets a warmer note.",
      },
      {
        label: "What it never does",
        lead: "It never threatens, never adds a late fee, and never sends a reminder on a bill the customer has disputed.",
        body: "Disputed bills come to you instead, because they need a person.",
      },
      {
        label: "For tax firms",
        lead: "The same job covers last year's unpaid fees, with a plain reminder your firm approves.",
      },
    ],
    examples: ["larkspur-plumbing", "hollis-wren-tax"],
  },
  {
    slug: "document-reminders",
    name: "Document reminders",
    promise: "Asks each client only for what's still missing. Never for something they've already sent, and never with tax advice.",
    price: "from $1,500",
    flow: ["Return waiting", "Missing items checked", "Request drafted", "Firm approves", "Sent"],
    points: ["Asks only for what's missing", "Leaves clients on extension alone", "Never gives tax advice"],
    sections: [
      {
        label: "What it does",
        lead: "It drafts a request that names only the documents a return is still waiting on. If the W‑2 is in and the 1099‑B isn't, it asks for the 1099‑B only.",
      },
      {
        label: "What it never does",
        lead: "It never asks for a document already received, never reminds a client on extension, and never answers a tax question.",
        body: "Someone at the firm approves every request before a client sees it.",
      },
      {
        label: "About the example",
        lead: "The tax example uses a made-up firm and made-up clients. No real taxpayer data is used.",
      },
    ],
    examples: ["hollis-wren-tax"],
  },
  {
    slug: "monday-numbers",
    name: "Monday numbers",
    promise: "One email at 7 on Monday: what sold, what's stuck, who owes, what needs you. Every figure comes from your own records.",
    price: "from $1,500",
    flow: ["Your records", "Numbers pulled", "Email at 7 am Monday"],
    points: ["Sales, open quotes and money owed", "Says why a number moved", "Goes only to you"],
    sections: [
      {
        label: "What it does",
        lead: "Every Monday at 7 am you get one short email: what sold, what's stuck, who owes you and what needs you this week.",
      },
      {
        label: "When a number moves",
        lead: "It says why. In the plumbing example, a week with two refunds is reported as a refund week, not a sales drop.",
      },
      {
        label: "What you approve",
        lead: "Nothing. It goes only to you, and every figure in it comes from your own records.",
      },
    ],
    examples: ["larkspur-plumbing"],
  },
  {
    slug: "hand-off-plan",
    name: "Hand-off plan",
    promise: "Not sure which job to start with? Start here. The 3 to 5 jobs worth handing off, ranked, with what each saves.",
    price: "$1,500",
    flow: ["Call one", "Tool review", "Call two", "Written plan"],
    points: ["3 to 5 jobs, ranked", "Hours saved and running cost for each", "Fee counts toward a build"],
    sections: [
      {
        label: "What you get",
        lead: "Two 45-minute calls and a look at your tools in between. Then a written plan naming the 3 to 5 jobs worth handing off, ranked, each with the hours it saves and what it costs to run.",
        body: "It takes 10 business days from the first call to the written plan.",
      },
      {
        label: "What it doesn't include",
        lead: "Building. If you have me build one of the plan's jobs within 60 days, the $1,500 you paid covers its setup.",
        body: "The plan is yours either way.",
      },
      {
        label: "If nothing's worth it",
        lead: "If the first call shows it isn't worth doing, either of us can stop there and I refund the $750 you paid up front.",
      },
    ],
    examples: ["northgate-media-plan"],
  },
]

export const process = [
  {
    title: "Watch it once",
    days: "Day 1",
    description: "You show me the job on a screen share, the way it's done today.",
    deliverables: ["A screen share", "A straight answer on whether it's worth it"],
  },
  {
    title: "Build it in your tools",
    days: "Days 2–10",
    description: "A scheduled report, a rule between two apps, or an AI draft your team checks where the job needs wording.",
    deliverables: ["Runs in your own accounts", "Sees only the records the job needs"],
  },
  {
    title: "You approve",
    days: "Days 11–14",
    description: "You see it work before it goes live, about two weeks in.",
    deliverables: ["A run you watch", "Your go-ahead before anything sends"],
  },
  {
    title: "I look after it",
    days: "From day 15",
    description: "I check it every week and change it as your business changes. If something breaks, it holds rather than sends.",
    deliverables: ["Weekly checks", "A reply within one business day", "Switch off its access any day"],
  },
]

export type Example = {
  id: string
  name: string
  tag: string
  summary: string
  tagline: string
  sections: { label: string; lead: string; body?: string }[]
  results: { value: string; label: string }[]
  services: string[]
  demo: { label: string; href: string }
}

export const examples: Example[] = [
  {
    id: "larkspur-plumbing",
    name: "Larkspur Plumbing & Heating",
    tag: "Plumbing · made up",
    summary: "Quote follow-ups, invoice reminders and the Monday numbers for a made-up plumbing shop. All 131 test cases passed on Nov 3, 2026.",
    tagline: "A made-up plumbing shop, and the drafts it would have sent.",
    sections: [
      {
        label: "The shop",
        lead: "Larkspur Plumbing & Heating and its customers are made up. Its quotes, invoices and jobs were built to look like a real shop's week.",
      },
      {
        label: "What ran",
        lead: "Quote follow-ups, invoice reminders and the Monday numbers, on the messy cases: a customer who paid part, a disputed bill, an 11-year customer, a request for a better price, and a refund week.",
      },
      {
        label: "How it was tested",
        lead: "The drafts are unedited AI output. Each test case checks one thing a draft must or must not do, like never offering a discount.",
      },
    ],
    results: [
      { value: "131/131", label: "test cases passed" },
      { value: "3", label: "jobs in the run" },
      { value: "Nov 3", label: "2026 test run" },
    ],
    services: ["quote-follow-ups", "invoice-reminders", "monday-numbers"],
    demo: { label: "Open the current plumbing demo", href: "/plumbing/" },
  },
  {
    id: "hollis-wren-tax",
    name: "Hollis & Wren Tax",
    tag: "Tax firm · made up",
    summary: "Missing-document reminders, last year's unpaid fees and a Monday status note for a made-up tax firm. No real taxpayer data is used.",
    tagline: "A made-up tax firm in the weeks before the filing deadline.",
    sections: [
      {
        label: "The firm",
        lead: "Hollis & Wren Tax and its clients are made up, and no real taxpayer data is used. The scenarios are set on Mar 2, 2026, before the Apr 15 filing deadline.",
      },
      {
        label: "What ran",
        lead: "Document reminders, last year's unpaid fees and a Monday status note, on the hard cases: a client on extension, a client asking for an estimate, and a note that tries to give the AI orders.",
      },
      {
        label: "How it was tested",
        lead: "The drafts are unedited AI output from a test run on Nov 4, 2026. 111 of 112 test cases passed.",
      },
    ],
    results: [
      { value: "111/112", label: "test cases passed" },
      { value: "3", label: "jobs in the run" },
      { value: "Nov 4", label: "2026 test run" },
    ],
    services: ["document-reminders", "invoice-reminders", "monday-numbers"],
    demo: { label: "Open the current tax demo", href: "/accounting/" },
  },
  {
    id: "northgate-media-plan",
    name: "Northgate Media",
    tag: "Agency · sample plan",
    summary: "A sample hand-off plan for a made-up 22-person agency: four jobs found, ranked by hours a month.",
    tagline: "A sample page from a hand-off plan. The agency and numbers are made up.",
    sections: [
      {
        label: "The agency",
        lead: "Northgate Media is a made-up marketing agency of 22 people. The plan below is a sample of what you get at the end of the 10 days.",
      },
      {
        label: "What the plan found",
        lead: "Weekly client reports, 26 hours a month. Ad-spend pacing alerts, 13. Month-end client invoices, 5. New-client onboarding checklist, 4.",
        body: "Each job in a real plan also gets its running cost.",
      },
    ],
    results: [
      { value: "4", label: "jobs found" },
      { value: "48", label: "hours a month, ranked" },
      { value: "10", label: "business days" },
    ],
    services: ["hand-off-plan"],
    demo: { label: "Open the current sample plan", href: "/agencies/" },
  },
]

export const pricing = {
  tiles: [
    { value: "$1,500", label: "Setup, one job", note: "Half when we sign." },
    { value: "$500", label: "A month, looks after up to three jobs", note: "Month to month." },
    { value: "$0", label: "Software markup", note: "Your own accounts, at cost." },
  ],
  sections: [
    {
      label: "Setup, one job",
      lead: "Half when we sign, and I start once it's paid. The other half is due once it has run cleanly twice after going live.",
      body: "If it hasn't done that in its first 30 days live, you don't owe it, I refund your first month, and you can stop right away.",
    },
    {
      label: "Looking after it",
      lead: "Starts when it goes live, month to month. Weekly checks, small changes as your business changes, and whatever it needs to keep working.",
      body: "The AI account is in your name, and you get the written setup at go-live. If you stop, I hand it over so you can run it yourself.",
    },
    {
      label: "Software",
      lead: "Your own accounts are billed to you at cost, and you'll know the price before we start.",
      body: "Anything I host is included in the monthly fee. The AI account must allow scheduled use, which usually means an API account, not a chat subscription.",
    },
    {
      label: "First three clients",
      lead: "If your first job hasn't run cleanly twice within 30 days of you giving me access, I refund everything you've paid, setup included.",
      body: "Your monthly fee won't go up for 12 months, and you can still stop any month. In return I write up how it went, and you approve what's shared before it's public.",
    },
  ],
  faq: [
    {
      q: "Do you need logins to our tools?",
      a: "Not to start. You show me the job on a screen share. Once we build, it sees only the records the job needs, and you can switch off its access any day.",
    },
    {
      q: "Can it send something to a customer on its own?",
      a: "No. Your team approves every message first. If something breaks, it holds rather than sends, and I reply within one business day.",
    },
    {
      q: "What if my job isn't worth handing off?",
      a: "If I don't think it'll work, or the job takes you under two hours a week, I'll say so up front.",
    },
    {
      q: "Which tools do you work in?",
      a: "Google Workspace, HubSpot, Zapier, Slack, SQL databases, and anything with an export or an API. Not listed? Send me the name and I'll check before you pay.",
    },
    {
      q: "Can I add more jobs later?",
      a: "Yes, once the first one runs without you. Each job is $1,500 to set up, and one $500 monthly fee covers up to three.",
    },
    {
      q: "Do prices include tax?",
      a: "No. All prices are plus any tax.",
    },
  ],
}

export const about = {
  title: "You work with me directly.",
  lede: "I'm Siddharth Shah. I set up each job myself and look after it myself, from Los Angeles.",
  sections: [
    {
      label: "Background",
      lead: "I've spent 18 years across customer success, partnerships and product, most recently in digital advertising, making software do what the customer paid for.",
    },
    {
      label: "Why approval comes first",
      lead: "A missed follow-up costs you a job. A wrong one costs you a customer. So nothing I set up talks to a customer until someone on your team says yes.",
    },
  ],
}

export const cta = {
  title: "Email me the job you'd hand off first.",
  subtitle: "One line is enough: the job, and roughly how long it takes you each week. I'll reply with whether it's worth handing off and what it would cost.",
}

export const footer = {
  tagline: "Small AI routines for owner-run businesses. Nothing reaches a customer until your team approves it.",
  copyright: "© 2026 Upward Ventures LLC · Los Angeles",
}
