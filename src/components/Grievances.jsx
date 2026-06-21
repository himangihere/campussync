import { useState } from "react"
import { Send } from "lucide-react"
import { tickets as initialTickets } from "../data/mockData"

const STATUS_META = {
  escalated: { label: "Escalated to Dean", color: "text-coral", bar: "bg-coral", pct: 100 },
  in_progress: { label: "In progress", color: "text-gold", bar: "bg-gold", pct: 60 },
  resolved: { label: "Resolved & closed", color: "text-mint", bar: "bg-mint", pct: 100 },
}

export default function Grievances() {
  const [tickets, setTickets] = useState(initialTickets)
  const [draft, setDraft] = useState("")

  function submitTicket(e) {
    e.preventDefault()
    if (!draft.trim()) return
    const id = `CS-${100 + tickets.length + 10}`
    setTickets([{ id, title: draft, status: "in_progress", note: "Routed anonymously · awaiting response" }, ...tickets])
    setDraft("")
  }

  return (
    <section className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-semibold text-paper">Anonymous Grievance Filing</h2>
        <p className="text-paper/50 text-sm mt-1">Identities are hashed. Unresolved tickets auto-escalate after 48h.</p>
      </div>

      <form onSubmit={submitTicket} className="flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Describe the issue — e.g. 'Hostel water heater broken, Block A'"
          className="flex-1 bg-surface border border-line rounded-xl px-4 py-2.5 text-sm text-paper placeholder:text-paper/30 outline-none focus:border-gold/60"
        />
        <button type="submit" className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gold text-ink text-sm font-medium hover:bg-gold/90">
          <Send size={14} /> File
        </button>
      </form>

      <div className="space-y-3">
        {tickets.map((t) => {
          const meta = STATUS_META[t.status]
          return (
            <div key={t.id} className="bg-surface border border-line rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-xs text-paper/40">#{t.id}</p>
                  <p className="text-paper font-medium mt-0.5">{t.title}</p>
                </div>
                <span className={`text-xs font-medium whitespace-nowrap ${meta.color}`}>{meta.label}</span>
              </div>
              <p className="text-paper/40 text-xs mt-3">{t.note}</p>
              <div className="mt-3 h-1.5 w-full rounded-full bg-line overflow-hidden">
                <div className={`h-full rounded-full ${meta.bar}`} style={{ width: `${meta.pct}%` }} />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
