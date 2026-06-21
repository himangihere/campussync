import { LayoutGrid, Users, BookOpen, MessageSquareWarning, Wallet, GraduationCap, Sparkles } from "lucide-react"

const NAV = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "buddy", label: "Study Buddy", icon: Users },
  { id: "notes", label: "Notes & Workshops", icon: BookOpen },
  { id: "grievances", label: "Grievances", icon: MessageSquareWarning },
  { id: "wallet", label: "CampusCredits", icon: Wallet },
  { id: "mentors", label: "Alumni Mentors", icon: GraduationCap },
]

export default function Sidebar({ active, onChange }) {
  return (
    <aside className="hidden md:flex md:flex-col w-60 shrink-0 border-r border-line bg-ink px-4 py-6">
      <div className="flex items-center gap-2 px-2 mb-10">
        <div className="w-8 h-8 rounded-lg bg-gold flex items-center justify-center">
          <Sparkles size={16} className="text-ink" strokeWidth={2.5} />
        </div>
        <span className="font-display font-semibold text-paper text-lg tracking-tight">CampusSync</span>
      </div>
      <nav className="flex flex-col gap-1">
        {NAV.map((item) => {
          const Icon = item.icon
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-left ${
                isActive
                  ? "bg-surface2 text-paper"
                  : "text-paper/50 hover:text-paper/90 hover:bg-surface/60"
              }`}
            >
              <Icon size={18} strokeWidth={2} className={isActive ? "text-gold" : ""} />
              {item.label}
            </button>
          )
        })}
      </nav>
      
    </aside>
  )
}
