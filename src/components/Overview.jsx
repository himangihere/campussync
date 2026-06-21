import { Users, MessageSquareWarning, Wallet, ArrowRight } from "lucide-react"
import { studyMatches, tickets, transactions } from "../data/mockData"

const STATUS_COLOR = { escalated: "text-coral", in_progress: "text-gold", resolved: "text-mint" }
const STATUS_LABEL = { escalated: "Escalated", in_progress: "In progress", resolved: "Resolved" }

export default function Overview({ credits, onNavigate, acceptedMatchId }) {
  const topMatch = studyMatches.find((m) => m.id === acceptedMatchId) ?? studyMatches[0]
  const openTicket = tickets.find((t) => t.status !== "resolved")
  const lastTx = transactions[0]

  return (
    <section className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-semibold text-paper">Your day at a glance</h2>
        <p className="text-paper/50 text-sm mt-1">Everything that used to live in five portals, in one feed.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <button onClick={() => onNavigate("buddy")} className="text-left bg-surface border border-line rounded-2xl p-5 hover:border-gold/40 transition-colors group">
          <div className="flex items-center justify-between">
            <Users size={18} className="text-indigo" />
            <ArrowRight size={14} className="text-paper/20 group-hover:text-paper/60 transition-colors" />
          </div>
          <p className="text-paper/40 text-xs mt-4">Top study match</p>
          <p className="text-paper font-medium mt-1">{topMatch.name} · {topMatch.match}%</p>
          <p className="text-paper/40 text-xs mt-1">{topMatch.subject} · free {topMatch.free}</p>
        </button>

        <button onClick={() => onNavigate("grievances")} className="text-left bg-surface border border-line rounded-2xl p-5 hover:border-gold/40 transition-colors group">
          <div className="flex items-center justify-between">
            <MessageSquareWarning size={18} className="text-coral" />
            <ArrowRight size={14} className="text-paper/20 group-hover:text-paper/60 transition-colors" />
          </div>
          <p className="text-paper/40 text-xs mt-4">Active grievance</p>
          <p className="text-paper font-medium mt-1">#{openTicket.id}</p>
          <p className={`text-xs mt-1 ${STATUS_COLOR[openTicket.status]}`}>{STATUS_LABEL[openTicket.status]}</p>
        </button>

        <button onClick={() => onNavigate("wallet")} className="text-left bg-surface border border-line rounded-2xl p-5 hover:border-gold/40 transition-colors group">
          <div className="flex items-center justify-between">
            <Wallet size={18} className="text-gold" />
            <ArrowRight size={14} className="text-paper/20 group-hover:text-paper/60 transition-colors" />
          </div>
          <p className="text-paper/40 text-xs mt-4">Wallet balance</p>
          <p className="font-mono text-paper font-medium mt-1">{credits} credits</p>
          <p className="text-paper/40 text-xs mt-1">Last: {lastTx.label}</p>
        </button>
      </div>

      <div className="bg-surface border border-line rounded-2xl p-5">
        <p className="text-paper/40 text-xs uppercase tracking-wider font-mono mb-3">Quick actions</p>
        <div className="flex flex-wrap gap-2">
          {[
            ["Share study materials", "+50 credits", "notes"],
            ["Scan QR at cafe", "−100 credits", "wallet"],
            ["Find a study buddy", "", "buddy"],
            ["File a grievance", "", "grievances"],
          ].map(([label, sub, target]) => (
            <button
              key={label}
              onClick={() => onNavigate(target)}
              className="px-3.5 py-2 rounded-xl bg-surface2 hover:bg-line text-sm text-paper/80 transition-colors"
            >
              {label} {sub && <span className="text-paper/40 text-xs">{sub}</span>}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
