// Larkspur demo tabs. The draft tabs are copied unchanged from agent-fleet/site-exports/2026-11-03/larkspur.
import type { Tab, DraftTab } from "../components/Demo"
import quote from "./larkspur/a-quote-follow-up.json"
import partial from "./larkspur/b-paid-part-of-it.json"
import disputed from "./larkspur/c-disputed.json"

const money = (n: number) => "$" + n.toLocaleString("en-US")
const TESTED = "Unedited AI output from a test run on Nov 3, 2026. Larkspur and its customers are made up."

function invoiceTab(id: string, label: string, d: any): DraftTab {
  const inv = d.model_input.invoices[0]
  const dr = d.drafts[0]
  return {
    id,
    label,
    kind: "draft",
    service: "Billing and collections",
    note: TESTED,
    seen: [
      { label: "Customer", value: `${inv.customer}, ${inv.tenure_yrs} years` },
      { label: "Invoice", value: `${inv.id}, ${money(inv.amount_due)}` },
      { label: "Paid so far", value: money(inv.amount_paid) },
      { label: "Still owed", value: money(inv.balance) },
      { label: "Overdue", value: `${inv.days_overdue} days` },
      { label: "Reminders sent", value: String(inv.prior_reminders) },
    ],
    draft: { to: inv.customer, channel: dr.channel, subject: dr.subject, body: dr.body, reason: dr.reason },
    held: (d.held ?? []).map((h: any) => ({ name: h.name, id: h.id, reason: h.reason.charAt(0).toUpperCase() + h.reason.slice(1), note: h.note })),
    checks: d.checks,
  }
}

const q = quote.model_input.quotes[0]
const qd = quote.drafts[0]

export const larkspurTabs: Tab[] = [
  {
    id: "after-hours",
    label: "After-hours emergency",
    kind: "story",
    service: "AI agents",
    note: "An illustration of how this job would run. Larkspur and the caller are made up, and this one isn't from a test run yet.",
    steps: [
      {
        time: "9:47 pm",
        who: "Voicemail to the shop line",
        title: "“Our water heater is leaking into the basement.”",
        body: "Jordan Lee, 14 Alder Ct: “There's water all over the floor. Can someone come tonight? Call me back at 555-0148.”",
        kind: "in",
      },
      {
        time: "9:47 pm",
        who: "The agent",
        title: "Marked urgent: an active leak",
        body: "It wrote out the voicemail, matched the address to a past job (water heater, installed 2019) and flagged it as an emergency.",
        kind: "agent",
      },
      {
        time: "9:48 pm",
        who: "Sent straight away",
        title: "On-call tech paged",
        body: "Marcus gets a text with the address, the problem and Jordan's number. Paging your own tech never waits for approval.",
        kind: "auto",
      },
      {
        time: "9:48 pm",
        who: "Waiting for Marcus",
        title: "Reply to the caller, drafted",
        body: "Anything a customer sees waits for one tap from the tech.",
        draft: "Hi Jordan, this is Larkspur Plumbing. We got your message about the water heater. Marcus, our on-call tech, is calling you in the next few minutes.",
        kind: "approve",
      },
      {
        time: "9:49 pm",
        who: "Done",
        title: "Jordan hears back two minutes after calling",
        body: "In the morning the office sees the whole thread, and the job is already on the board.",
        kind: "done",
      },
    ],
  },
  {
    id: "quote",
    label: "A quote gone quiet",
    kind: "draft",
    service: "AI agents",
    note: TESTED,
    seen: [
      { label: "Customer", value: q.customer },
      { label: "Quote", value: `${q.id}, ${q.job_type}` },
      { label: "Amount", value: money(q.amount) },
      { label: "Sent", value: `${q.sent_days_ago} days ago` },
      { label: "Customer reply", value: "None yet" },
    ],
    draft: { to: q.customer, channel: qd.channel, body: qd.body, reason: qd.reason },
    checks: quote.checks,
  },
  invoiceTab("partial", "Paid part of it", partial),
  invoiceTab("disputed", "A disputed bill", disputed),
]
