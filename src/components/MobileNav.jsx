import { LayoutGrid, Users, BookOpen, MessageSquareWarning, Wallet } from "lucide-react"

const NAV = [
  { id: "overview", icon: LayoutGrid },
  { id: "buddy", icon: Users },
  { id: "notes", icon: BookOpen },
  { id: "grievances", icon: MessageSquareWarning },
  { id: "wallet", icon: Wallet },
]

export default function MobileNav({ active, onChange }) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-ink border-t border-line flex justify-around py-2 px-1 z-10">
      {NAV.map(({ id, icon: Icon }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className={`p-2.5 rounded-xl transition-colors ${active === id ? "text-gold bg-surface2" : "text-paper/40"}`}
        >
          <Icon size={20} />
        </button>
      ))}
    </nav>
  )
}
