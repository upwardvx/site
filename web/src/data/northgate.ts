// Northgate Media demo tabs. Illustrations only: no test run yet. The agency, clients and numbers are made up.
import type { Tab } from "../components/Demo"

const NOTE = "An illustration of how this job would run. Northgate, its clients and the numbers are made up, and this one isn't from a test run yet."

export const northgateTabs: Tab[] = [
  {
    id: "ad-spend",
    label: "“Why did my ad spend jump?”",
    kind: "story",
    service: "AI agents",
    note: NOTE,
    steps: [
      {
        time: "8:12 am",
        who: "Email from a client",
        title: "“Our ad spend jumped this week. What happened?”",
        body: "Priya at Fernwood Dental, a client on a $12,000 monthly budget.",
        kind: "in",
      },
      {
        time: "8:13 am",
        who: "The agent",
        title: "Found it: one campaign, one day",
        body: "Spend was $3,140 this week against $2,610 last week. Most of the gap is “Invisalign · Search”, which spent close to twice its $300 daily budget on Tuesday and Wednesday. The month is still on budget.",
        kind: "agent",
      },
      {
        time: "8:13 am",
        who: "Posted straight away",
        title: "Account manager pinged in Slack",
        body: "Alex gets the summary and a chart of spend by day. Internal messages never wait for approval.",
        kind: "auto",
      },
      {
        time: "8:14 am",
        who: "Waiting for Alex",
        title: "Reply to the client, drafted",
        body: "Nothing reaches the client until the account manager approves it.",
        draft: "Hi Priya, good catch. Most of the jump came from one campaign, Invisalign Search, which spent about twice its daily budget on Tuesday and Wednesday. Google allows that on busy days and evens it out over the month, so your monthly budget hasn't moved. Chart attached. Happy to cap it tighter if you'd like.",
        kind: "approve",
      },
      {
        time: "8:30 am",
        who: "Done",
        title: "The client has an answer before the stand-up",
        body: "No one spent the morning pulling reports to answer one email.",
        kind: "done",
      },
    ],
  },
  {
    id: "invoices",
    label: "Month-end invoices",
    kind: "story",
    service: "Billing and collections",
    note: NOTE,
    steps: [
      {
        time: "Nov 30",
        who: "Month closes",
        title: "14 clients to bill",
        body: "Retainers, plus ad spend billed at cost for six of them.",
        kind: "in",
      },
      {
        time: "Dec 1",
        who: "The agent",
        title: "Invoices drafted from the spend export",
        body: "Each invoice matches the client's retainer and their actual spend. Two clients went over budget, and they're flagged so you can check them first.",
        kind: "agent",
      },
      {
        time: "Dec 1",
        who: "Waiting for you",
        title: "14 invoices ready to send",
        body: "You check the two flagged ones and approve the batch.",
        draft: "Fernwood Dental · November · Retainer $4,500 + ad spend at cost $8,960 · Total $13,460",
        kind: "approve",
      },
      {
        time: "Dec 31",
        who: "Later",
        title: "Reminders for anything still open",
        body: "Unpaid invoices get a polite reminder draft at 30 days, and they wait for your OK too.",
        kind: "done",
      },
    ],
  },
]
