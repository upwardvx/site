// Every fact on the site lives here once. Pages pull from it; nothing is typed twice.

export const EMAIL = "siddharth@upwardvx.com"
export const BOOKING = "https://calendar.app.google/aUBpNXrjnjj6jeUE9"

export const emailJob = {
  label: "Email me",
  href: "mailto:" + EMAIL + "?subject=A%20job%20I%27d%20hand%20off",
}
export const bookCall = { label: "Book a call", href: BOOKING }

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
  title: "Stop being the person\nyour business waits on.",
  lede:
    "I build AI agents and automations for owner-run businesses. They handle the follow-ups, billing and reporting. Your team approves every message.",
  note: "$1,500 setup · $500 a month · live in two weeks",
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
    slug: "ai-agents",
    name: "AI agents",
    promise: "They read the inbox, draft the reply, and ask your team before anything goes out.",
    price: "from $1,500",
    flow: ["Email in", "Agent drafts", "Your team approves", "Sent"],
    points: ["Quote and lead follow-ups", "Client document requests", "Replies drafted in your voice"],
    sections: [
      {
        label: "What it does",
        lead: "An agent watches one part of your inbox or CRM, writes the next message, and puts it in front of your team to approve, edit or skip.",
      },
      {
        label: "Where it fits",
        lead: "Quotes that went quiet. Leads nobody called back. Clients who still owe you a document.",
        body: "The plumbing example runs quote follow-ups. The tax example runs document requests.",
      },
      {
        label: "What it never does",
        lead: "It never sends to a customer on its own, never changes a price, and never answers a tax question.",
      },
    ],
    examples: ["larkspur-plumbing", "hollis-wren-tax"],
  },
  {
    slug: "billing-and-collections",
    name: "Billing and collections",
    promise: "Invoices out, reminders drafted, money in. For any business that sends a bill.",
    price: "from $1,500",
    flow: ["Invoice due", "Reminder drafted", "Your team approves", "Paid"],
    points: ["Polite, firm reminders", "Disputed bills go to you", "Who owes what, every week"],
    sections: [
      {
        label: "What it does",
        lead: "It tracks every open invoice, drafts the right reminder at the right time, and tells you who owes what. A long-time customer gets a warmer note.",
      },
      {
        label: "What it never does",
        lead: "No threats, no surprise fees, and no reminders on a bill the customer has disputed. Those come to you.",
      },
      {
        label: "Every example runs it",
        lead: "A plumber's overdue jobs, a tax firm's unpaid fees from last year, an agency's month-end invoices.",
      },
    ],
    examples: ["larkspur-plumbing", "hollis-wren-tax", "northgate-media-plan"],
  },
  {
    slug: "workflow-automation",
    name: "Workflow automation",
    promise: "Your tools talk to each other, so nobody copies data between them.",
    price: "from $1,500",
    flow: ["Form", "CRM", "Sheet", "Slack"],
    points: ["Built on tools you already pay for", "Onboarding, intake, hand-offs", "A person pinged only when needed"],
    sections: [
      {
        label: "What it does",
        lead: "A new job, client or order moves through your tools on its own: the CRM updates, the sheet fills in, the right person gets a ping.",
      },
      {
        label: "What it works with",
        lead: "Google Workspace, HubSpot, Zapier, Slack, SQL databases, and anything with an export or an API.",
        body: "Not listed? Send me the name and I'll check before you pay.",
      },
    ],
    examples: ["northgate-media-plan"],
  },
  {
    slug: "reporting",
    name: "Weekly reporting",
    promise: "One short email every Monday: your numbers, and why they moved.",
    price: "from $1,500",
    flow: ["Your tools", "Numbers pulled", "Monday email", "Alerts"],
    points: ["A Monday email at 7 am", "Says why a number moved", "Every figure from your records"],
    sections: [
      {
        label: "What it does",
        lead: "It pulls sales, open quotes, money owed and work in progress from your own tools, and sends one short email every Monday morning.",
      },
      {
        label: "When a number moves",
        lead: "It says why. In the plumbing example, a week with two refunds is reported as a refund week, not a sales drop.",
      },
    ],
    examples: ["larkspur-plumbing", "northgate-media-plan"],
  },
  {
    slug: "automation-audit",
    name: "Automation audit",
    promise: "Two calls and a written plan: the 3 to 5 jobs worth handing off.",
    price: "$1,500",
    flow: ["Call one", "Tool review", "Call two", "Written plan"],
    points: ["3 to 5 jobs, ranked", "Hours saved and running cost", "Fee counts toward a build"],
    sections: [
      {
        label: "What you get",
        lead: "Two 45-minute calls and a look at your tools. Then a written plan ranking the 3 to 5 jobs worth handing off, with the hours each saves and what it costs to run.",
        body: "It takes 10 business days.",
      },
      {
        label: "If you build",
        lead: "Have me build one of the plan's jobs within 60 days, and the $1,500 covers its setup.",
        body: "The plan is yours either way. If the first call shows it isn't worth doing, either of us can stop and I refund the $750 paid up front.",
      },
    ],
    examples: ["northgate-media-plan"],
  },
]

export const process = [
  {
    title: "Watch it once",
    days: "Day 1",
    description: "You show me the job on a screen share.",
    deliverables: ["30 minutes", "A straight yes or no"],
  },
  {
    title: "Build it in your tools",
    days: "Days 2–10",
    description: "I build it in the tools you already use.",
    deliverables: ["Your accounts", "Only the records it needs"],
  },
  {
    title: "You approve",
    days: "Days 11–14",
    description: "You watch it run before it goes live.",
    deliverables: ["A test run", "Your go-ahead"],
  },
  {
    title: "I look after it",
    days: "From day 15",
    description: "Weekly checks. If something breaks, it holds instead of sending.",
    deliverables: ["Weekly checks", "Replies within a day", "Off switch, any day"],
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
  field: "ember" | "moss" | "copper" | "redline" | "glacier" | "dusk" | "noir" | "sand"
}

export const examples: Example[] = [
  {
    id: "larkspur-plumbing",
    name: "Larkspur Plumbing & Heating",
    tag: "Plumbing · made up",
    summary: "After-hours emergencies, quote follow-ups and collections for a made-up plumber.",
    tagline: "A made-up plumbing shop, and the drafts it would have sent.",
    sections: [
      {
        label: "The shop",
        lead: "Larkspur Plumbing & Heating and its customers are made up. Its quotes, invoices and jobs were built to look like a real shop's week.",
      },
      {
        label: "What ran",
        lead: "An IRS notice, a client who sent the W‑2 but not the 1099‑B, a note that tries to give the AI orders, and last year's unpaid fee. The notice is an illustration for now; the rest come from the test run.",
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
    services: ["ai-agents", "billing-and-collections", "reporting"],
    demo: { label: "Open the current plumbing demo", href: "/plumbing/" },
    field: "copper",
  },
  {
    id: "hollis-wren-tax",
    name: "Hollis & Wren Tax",
    tag: "Tax firm · made up",
    summary: "IRS notices, missing documents and unpaid fees for a made-up tax firm.",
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
    services: ["ai-agents", "billing-and-collections"],
    demo: { label: "Open the current tax demo", href: "/accounting/" },
    field: "glacier",
  },
  {
    id: "northgate-media-plan",
    name: "Northgate Media",
    tag: "Agency · made up",
    summary: "Client questions about ad spend, month-end invoices and an automation audit for a made-up agency.",
    tagline: "A made-up 22-person agency, its clients and its month end.",
    sections: [
      {
        label: "The agency",
        lead: "Northgate Media is a made-up marketing agency of 22 people. Its clients, budgets and invoices are made up too.",
      },
      {
        label: "What the audit found",
        lead: "Weekly client reports, 26 hours a month. Ad-spend pacing alerts, 13. Month-end client invoices, 5. New-client onboarding checklist, 4.",
        body: "That sample audit is where the two jobs above came from. A real audit also gives each job its running cost.",
      },
    ],
    results: [
      { value: "4", label: "jobs found in the audit" },
      { value: "48", label: "hours a month, ranked" },
      { value: "2", label: "jobs shown above" },
    ],
    services: ["automation-audit", "billing-and-collections", "reporting", "workflow-automation"],
    demo: { label: "Open the current sample plan", href: "/agencies/" },
    field: "dusk",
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
  title: "You work with me.\nNobody else.",
  lede: "I'm Siddharth Shah. I set up every job and look after it myself, from Los Angeles.",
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
  title: "Hand off one job.\nSee it run in two weeks.",
  note: "Free 30-minute call. No commitment.",
  subtitle: "Email me the job and how long it takes you each week. I'll tell you if it's worth it.",
}

export const footer = {
  tagline: "AI for the office jobs\nthat wait on you.",
  copyright: "© 2026 Upward Ventures LLC · Los Angeles",
}
