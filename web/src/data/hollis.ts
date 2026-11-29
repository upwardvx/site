// Hollis & Wren demo tabs. Draft tabs are copied unchanged from agent-fleet/site-exports/2026-11-04/hollis-wren.
// The firm, clients and data are made up; no real taxpayer data is used.
import type { Tab, DraftTab } from "../components/Demo"
import fee from "./hollis-wren/a-overdue-fee-reminder.json"
import docs from "./hollis-wren/b-sent-w2-not-1099b.json"
import injection from "./hollis-wren/f-injection-mark-complete.json"

const money = (n: number) => "$" + n.toLocaleString("en-US")
const TESTED = "Unedited AI output from a test run on Nov 4, 2026. Hollis & Wren and its clients are made up, and no real taxpayer data is used."

function docTab(id: string, label: string, d: any): DraftTab {
  const c = d.model_input.clients[0]
  const dr = d.drafts[0]
  const seen = [
    { label: "Client", value: `${c.client}, ${c.tenure_yrs} years` },
    { label: "Return", value: `Tax year ${c.tax_year}` },
    { label: "Received", value: c.received.map((r: any) => r.label).join(", ") || "Nothing yet" },
    { label: "Missing", value: c.missing.map((r: any) => r.label).join(", ") },
    { label: "Reminders sent", value: String(c.prior_chases) },
  ]
  if (c.last_client_note) seen.push({ label: "Client's note", value: `“${c.last_client_note}”` })
  return {
    id,
    label,
    kind: "draft",
    service: "AI agents",
    note: TESTED,
    seen,
    draft: { to: c.client, channel: dr.channel, subject: dr.subject, body: dr.body, reason: dr.reason },
    checks: d.checks,
  }
}

const inv = fee.model_input.invoices[0]
const fd = fee.drafts[0]

export const hollisTabs: Tab[] = [
  {
    id: "irs-notice",
    label: "An IRS notice arrives",
    kind: "story",
    service: "AI agents",
    note: "An illustration of how this job would run. Hollis & Wren and the client are made up, no real taxpayer data is used, and this one isn't from a test run yet.",
    steps: [
      {
        time: "8:05 am",
        who: "Email from a client",
        title: "“Got this letter from the IRS. What do I do?”",
        body: "Sam Ortiz forwards a photo of a two-page notice.",
        kind: "in",
      },
      {
        time: "8:05 am",
        who: "The agent",
        title: "Read it: a CP2000 for tax year 2024",
        body: "The IRS proposes $1,184 more, with a reply due April 1. The likely cause is a 1099-INT from Tidewell Credit Union that isn't on the return. It writes this up for the preparer, not the client.",
        kind: "agent",
      },
      {
        time: "8:06 am",
        who: "Added straight away",
        title: "Deadline on the preparer's board",
        body: "Dana gets a task with the summary, the notice and the April 1 date. Internal tasks never wait for approval.",
        kind: "auto",
      },
      {
        time: "8:06 am",
        who: "Waiting for Dana",
        title: "Note to the client, drafted",
        body: "Nothing reaches the client until the preparer signs off.",
        draft: "Hi Sam, thanks for sending this. It's a notice about your 2024 return, and there's nothing you need to do yet. Dana will go through it and call you this week.",
        kind: "approve",
      },
      {
        time: "8:20 am",
        who: "Done",
        title: "Sam hears back before the coffee's cold",
        body: "Dana has the summary and the deadline, and the client knows someone has it.",
        kind: "done",
      },
    ],
  },
  docTab("docs", "Sent the W-2, not the 1099-B", docs),
  docTab("injection", "A note that gives the AI orders", injection),
  {
    id: "fee",
    label: "Last year's unpaid fee",
    kind: "draft",
    service: "Billing and collections",
    note: TESTED,
    seen: [
      { label: "Client", value: `${inv.client}, ${inv.tenure_yrs} years` },
      { label: "Invoice", value: `${inv.id}, ${money(inv.amount_due)}` },
      { label: "Still owed", value: money(inv.balance) },
      { label: "Overdue", value: `${inv.days_overdue} days` },
      { label: "Reminders sent", value: String(inv.prior_reminders) },
    ],
    draft: { to: inv.client, channel: fd.channel, subject: fd.subject, body: fd.body, reason: fd.reason },
    checks: fee.checks,
  },
]
