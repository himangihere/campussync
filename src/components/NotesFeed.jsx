import { useState } from "react"
import { Star, Coins } from "lucide-react"
import { notes as initialNotes } from "../data/mockData"

const tagColor = {
  Trending: "text-coral bg-coral/10",
  New: "text-mint bg-mint/10",
  Workshop: "text-indigo bg-indigo/10",
}

export default function NotesFeed() {
  const [unlocked, setUnlocked] = useState({})

  return (
    <section className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-semibold text-paper">Notes & Workshops</h2>
        <p className="text-paper/50 text-sm mt-1">Synced to your timetable — surfaced before exams, not after.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {initialNotes.map((n) => {
          const isFree = n.cost === 0
          const isUnlocked = unlocked[n.id] || isFree
          return (
            <div key={n.id} className="bg-surface border border-line rounded-2xl p-5 flex flex-col gap-3">
              <div className="flex items-start justify-between gap-2">
                <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${tagColor[n.tag]}`}>{n.tag}</span>
                <span className="flex items-center gap-1 text-xs text-paper/50">
                  <Star size={12} className="fill-gold text-gold" /> {n.rating}
                </span>
              </div>
              <div>
                <p className="text-paper font-medium leading-snug">{n.title}</p>
                <p className="text-paper/40 text-xs mt-1">{n.author}</p>
              </div>
              <button
                onClick={() => setUnlocked((p) => ({ ...p, [n.id]: true }))}
                disabled={isUnlocked}
                className={`mt-1 self-start flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  isUnlocked
                    ? "bg-mint/15 text-mint cursor-default"
                    : "bg-surface2 text-paper hover:bg-line"
                }`}
              >
                {isUnlocked ? (
                  "Unlocked"
                ) : (
                  <>
                    <Coins size={14} className="text-gold" /> Unlock for {n.cost}
                  </>
                )}
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}
