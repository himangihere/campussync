import { QrCode, Plus, Minus } from "lucide-react"
import { transactions } from "../data/mockData"

export default function WalletPanel({ credits, onScan }) {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-semibold text-paper">CampusCredits</h2>
        <p className="text-paper/50 text-sm mt-1">A closed-loop economy — earn by helping, spend on campus.</p>
      </div>

      <div className="bg-gradient-to-br from-surface2 to-surface border border-line rounded-2xl p-6 flex items-center justify-between">
        <div>
          <p className="text-paper/40 text-xs font-mono uppercase tracking-wider">Wallet balance</p>
          <p className="font-mono text-4xl font-semibold text-gold mt-1">{credits}</p>
        </div>
        <button
          onClick={onScan}
          className="flex items-center gap-2 px-4 py-3 rounded-xl bg-paper text-ink text-sm font-medium hover:bg-paper/90"
        >
          <QrCode size={16} /> Scan to pay
        </button>
      </div>

      <div className="bg-surface border border-line rounded-2xl divide-y divide-line">
        {transactions.map((tx) => (
          <div key={tx.id} className="flex items-center justify-between px-5 py-3.5">
            <div className="flex items-center gap-3">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center ${tx.type === "earn" ? "bg-mint/15" : "bg-coral/15"}`}>
                {tx.type === "earn" ? <Plus size={13} className="text-mint" /> : <Minus size={13} className="text-coral" />}
              </div>
              <span className="text-sm text-paper/80">{tx.label}</span>
            </div>
            <span className={`font-mono text-sm font-medium ${tx.type === "earn" ? "text-mint" : "text-coral"}`}>
              {tx.type === "earn" ? "+" : ""}{tx.amount}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
