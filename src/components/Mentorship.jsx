import { useState } from "react"
import { Briefcase, CalendarCheck } from "lucide-react"
import { mentors } from "../data/mockData"

export default function Mentorship() {
  const [booked, setBooked] = useState({})

  return (
    <section className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-semibold text-paper">Alumni Mentorship</h2>
        <p className="text-paper/50 text-sm mt-1">Bridge to industry — matched by target role and resume signal.</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {mentors.map((m) => {
          const isBooked = booked[m.id]
          return (
            <div key={m.id} className="bg-surface border border-line rounded-2xl p-5 flex flex-col gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo/20 flex items-center justify-center font-display font-semibold text-indigo">
                {m.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div>
                <p className="text-paper font-medium">{m.name}</p>
                <p className="flex items-center gap-1 text-paper/50 text-xs mt-0.5">
                  <Briefcase size={11} /> {m.role} @ {m.company}
                </p>
              </div>
              <p className="text-xs text-mint">{m.precision}% match precision</p>
              <button
                onClick={() => setBooked((p) => ({ ...p, [m.id]: true }))}
                disabled={isBooked}
                className={`mt-auto flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                  isBooked ? "bg-mint/15 text-mint cursor-default" : "bg-surface2 text-paper hover:bg-line"
                }`}
              >
                <CalendarCheck size={14} /> {isBooked ? "Session booked" : "Book mock session"}
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}
