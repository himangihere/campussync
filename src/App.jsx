import { useState } from "react"
import Sidebar from "./components/Sidebar"
import MobileNav from "./components/MobileNav"
import Header from "./components/Header"
import Overview from "./components/Overview"
import StudyBuddy from "./components/StudyBuddy"
import NotesFeed from "./components/NotesFeed"
import Grievances from "./components/Grievances"
import WalletPanel from "./components/WalletPanel"
import Mentorship from "./components/Mentorship"
import { student as studentData } from "./data/mockData"

const PANELS = {
  overview: Overview,
  buddy: StudyBuddy,
  notes: NotesFeed,
  grievances: Grievances,
  wallet: WalletPanel,
  mentors: Mentorship,
}

export default function App() {
  const [active, setActive] = useState("overview")
  const [credits, setCredits] = useState(studentData.credits)
  const [acceptedMatchId, setAcceptedMatchId] = useState(null)

  function handleScan() {
    setCredits((c) => Math.max(0, c - 100))
  }

  const Panel = PANELS[active]

  return (
    <div className="min-h-screen bg-ink font-body flex">
      <Sidebar active={active} onChange={setActive} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header student={{ ...studentData, credits }} />
        <main className="flex-1 px-5 md:px-8 py-6 pb-24 md:pb-6 max-w-5xl">
          {active === "overview" && <Overview credits={credits} onNavigate={setActive} acceptedMatchId={acceptedMatchId} />}
          {active === "buddy" && <StudyBuddy acceptedMatchId={acceptedMatchId} onAccept={setAcceptedMatchId} />}
          {active === "notes" && <NotesFeed />}
          {active === "grievances" && <Grievances />}
          {active === "wallet" && <WalletPanel credits={credits} onScan={handleScan} />}
          {active === "mentors" && <Mentorship />}
        </main>
      </div>
      <MobileNav active={active} onChange={setActive} />
    </div>
  )
}
