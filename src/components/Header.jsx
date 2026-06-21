import { Wallet } from "lucide-react"

export default function Header({ student }) {
  return (
    <header className="flex items-center justify-between px-5 md:px-8 py-5 border-b border-line">
      <div>
        <p className="font-display text-lg md:text-xl font-semibold text-paper">
          Welcome, {student.name.split(" ")[0]} <span className="text-paper/40 font-body font-normal text-sm">· {student.year}</span>
        </p>
        <p className="text-paper/40 text-xs font-mono mt-0.5">{student.branch}</p>
      </div>
      <div className="flex items-center gap-2 bg-surface2 border border-line rounded-full pl-3 pr-4 py-1.5">
        <div className="w-7 h-7 rounded-full bg-gold/15 flex items-center justify-center">
          <Wallet size={14} className="text-gold" />
        </div>
        <span className="font-mono text-sm font-semibold text-gold">{student.credits}</span>
        <span className="text-paper/40 text-xs">credits</span>
      </div>
    </header>
  )
}
