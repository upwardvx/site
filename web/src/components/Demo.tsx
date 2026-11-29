import * as React from "react"

export type Check = { name: string; passed: boolean }
export type Held = { name: string; id: string; reason: string; note?: string | null }
export type DraftTab = {
  id: string
  label: string
  kind: "draft"
  service: string
  note: string
  seen: { label: string; value: string }[]
  draft: { to: string; channel: string; subject?: string; body: string; reason: string }
  held?: Held[]
  checks: Check[]
}
export type Step = {
  time: string
  who: string
  title: string
  body: string
  kind: "in" | "agent" | "auto" | "approve" | "done"
  draft?: string
}
export type StoryTab = { id: string; label: string; kind: "story"; service: string; note: string; steps: Step[] }
export type Tab = DraftTab | StoryTab

function Tick() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 7.5l3 3 6-7" />
    </svg>
  )
}

function DraftView({ t }: { t: DraftTab }) {
  const [state, setState] = React.useState<"waiting" | "editing" | "sent" | "discarded">("waiting")
  const [body, setBody] = React.useState(t.draft.body)
  const [openChecks, setOpenChecks] = React.useState(false)
  const passed = t.checks.filter((c) => c.passed).length
  return (
    <div className="dm-grid">
      <div className="dm-col">
        <div className="dm-card">
          <p className="dm-kicker">What it saw</p>
          <dl className="dm-dl">
            {t.seen.map((s) => (
              <React.Fragment key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </React.Fragment>
            ))}
          </dl>
        </div>
        {t.held && t.held.length ? (
          <div className="dm-card dm-held">
            <p className="dm-kicker">Held for you, no draft</p>
            {t.held.map((h) => (
              <p key={h.id}>
                <b>{h.name}</b> · {h.id}
                <br />
                {h.note ? <span className="dm-quote">“{h.note}”</span> : null}
                <span className="dm-why">{h.reason}</span>
              </p>
            ))}
          </div>
        ) : null}
      </div>
      <div className="dm-col">
        <div className="dm-card dm-mail" data-state={state}>
          <div className="dm-mail-head">
            <span className="dm-badge" data-state={state}>
              {state === "sent" ? "Approved and sent" : state === "discarded" ? "Discarded" : "Waiting for your OK"}
            </span>
            <span className="dm-chan">{t.draft.channel}</span>
          </div>
          <p className="dm-to">
            <span>To</span> {t.draft.to}
          </p>
          {t.draft.subject ? (
            <p className="dm-to">
              <span>Subject</span> {t.draft.subject}
            </p>
          ) : null}
          {state === "editing" ? (
            <textarea className="dm-body dm-edit" value={body} onChange={(e) => setBody(e.target.value)} rows={9} aria-label="Edit the draft" />
          ) : (
            <p className="dm-body">{body}</p>
          )}
          <p className="dm-reason">
            <span>Why this draft</span> {t.draft.reason}
          </p>
          <div className="dm-actions">
            {state === "waiting" || state === "editing" ? (
              <>
                <button type="button" className="lx-btn lx-btn-sm" onClick={() => setState("sent")}>
                  Approve
                </button>
                <button type="button" className="lx-btn lx-btn-sm lx-btn-soft" onClick={() => setState(state === "editing" ? "waiting" : "editing")}>
                  {state === "editing" ? "Done editing" : "Edit"}
                </button>
                <button type="button" className="lx-btn lx-btn-sm lx-btn-soft" onClick={() => setState("discarded")}>
                  Discard
                </button>
              </>
            ) : (
              <button
                type="button"
                className="lx-btn lx-btn-sm lx-btn-soft"
                onClick={() => {
                  setBody(t.draft.body)
                  setState("waiting")
                }}
              >
                Reset the demo
              </button>
            )}
          </div>
          {state === "sent" ? <p className="dm-after">In real use it sends from your own inbox, and only now.</p> : null}
        </div>
        <div className="dm-card dm-checks">
          <button type="button" aria-expanded={openChecks} onClick={() => setOpenChecks((o) => !o)}>
            <Tick /> {passed} of {t.checks.length} checks passed on this draft
            <span aria-hidden="true">{openChecks ? "−" : "+"}</span>
          </button>
          {openChecks ? (
            <ul>
              {t.checks.map((c) => (
                <li key={c.name} data-ok={c.passed}>
                  <Tick /> {c.name}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  )
}

function StoryView({ t }: { t: StoryTab }) {
  const [n, setN] = React.useState(1)
  const shown = t.steps.slice(0, n)
  const cur = t.steps[n - 1]
  const waiting = cur.kind === "approve"
  return (
    <div className="dm-story">
      <ol className="dm-steps">
        {shown.map((s, i) => (
          <li key={i} className="dm-step" data-kind={s.kind} data-current={i === n - 1}>
            <span className="dm-time">{s.time}</span>
            <div className="dm-card">
              <p className="dm-kicker">{s.who}</p>
              <p className="dm-step-title">{s.title}</p>
              <p className="dm-step-body">{s.body}</p>
              {s.draft ? <p className="dm-body dm-sms">{s.draft}</p> : null}
              {s.kind === "approve" && i === n - 1 ? (
                <div className="dm-actions">
                  <button type="button" className="lx-btn lx-btn-sm" onClick={() => setN(n + 1)}>
                    Approve and send
                  </button>
                  <button type="button" className="lx-btn lx-btn-sm lx-btn-soft" onClick={() => setN(n + 1)}>
                    Edit first
                  </button>
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      <div className="dm-story-foot">
        {n < t.steps.length && !waiting ? (
          <button type="button" className="lx-btn lx-btn-sm" onClick={() => setN(n + 1)}>
            Next: {t.steps[n].time}
          </button>
        ) : n >= t.steps.length ? (
          <button type="button" className="lx-btn lx-btn-sm lx-btn-soft" onClick={() => setN(1)}>
            Play it again
          </button>
        ) : (
          <span className="dm-wait">Waiting on the tech's tap.</span>
        )}
      </div>
    </div>
  )
}

export default function Demo({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = React.useState(0)
  const t = tabs[active]
  return (
    <div className="dm">
      <div className="dm-tabs" role="tablist" aria-label="Scenarios">
        {tabs.map((x, i) => (
          <button key={x.id} type="button" role="tab" aria-selected={i === active} className="dm-tab" onClick={() => setActive(i)}>
            <small>{x.service}</small>
            {x.label}
          </button>
        ))}
      </div>
      <p className="dm-note">{t.note}</p>
      <div role="tabpanel" key={t.id}>
        {t.kind === "draft" ? <DraftView t={t} /> : <StoryView t={t} />}
      </div>
    </div>
  )
}
