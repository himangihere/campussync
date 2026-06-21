import { useState } from "react"
import { Clock, Zap, Check } from "lucide-react"
import { studyMatches, matchMetrics } from "../data/mockData"

function MetricStat({ label, value }) {
  return (
    <div>
      <p className="font-mono text-xl md:text-2xl font-semibold text-paper">{value}</p>
      <p className="text-paper/40 text-xs mt-1">{label}</p>
    </div>
  )
}

export default function StudyBuddy({ acceptedMatchId, onAccept }) {

  return (
    <section className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-semibold text-paper">AI Study Buddy Matcher</h2>
        <p className="text-paper/50 text-sm mt-1">Stop studying in silos — matched by pace, timing, and skill gaps.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-surface border border-line rounded-2xl p-5">
        <MetricStat label="Match rate" value={`${matchMetrics.matchRate}%`} />
        <MetricStat label="Avg. time to match" value={matchMetrics.avgTime} />
        <MetricStat label="Top synced subject" value={matchMetrics.topSubject} />
        <MetricStat label="Peak study hour" value={matchMetrics.peakHour} />
      </div>

      <div className="space-y-3">
        {studyMatches.map((m) => {
          const isAccepted = acceptedMatchId === m.id
          return (
            <div key={m.id} className="bg-surface border border-line rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-indigo/20 flex items-center justify-center font-display font-semibold text-indigo shrink-0">
                {m.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-paper font-medium">{m.name}</p>
                  <span className="text-paper/40 text-xs">{m.branch}</span>
                </div>
                <p className="text-paper/50 text-sm mt-0.5">{m.subject}</p>
                <div className="flex items-center gap-3 mt-2 flex-wrap">
                  <span className="flex items-center gap-1 text-xs text-mint">
                    <Zap size={12} /> {m.match}% match
                  </span>
                  <span className="flex items-center gap-1 text-xs text-paper/40">
                    <Clock size={12} /> {m.free}
                  </span>
                </div>
              </div>
              <button
                onClick={() => onAccept(m.id)}
                disabled={isAccepted}
                className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  isAccepted
                    ? "bg-mint/15 text-mint cursor-default"
                    : "bg-gold text-ink hover:bg-gold/90"
                }`}
              >
                {isAccepted ? (
                  <span className="flex items-center gap-1.5"><Check size={14} /> Synced</span>
                ) : (
                  "Accept match"
                )}
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}
