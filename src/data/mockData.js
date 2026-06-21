export const student = {
  name: "Siddharth Rao",
  year: "B.Tech, Year 2",
  branch: "Computer Science",
  credits: 450,
  avatarInitials: "SR",
}

export const studyMatches = [
  {
    id: 1,
    name: "Rohan Kapoor",
    branch: "IT, Year 2",
    subject: "Data Structures",
    match: 95,
    free: "Today, 4:00 PM",
    tags: ["Same pace", "Free now"],
  },
  {
    id: 2,
    name: "Ananya Iyer",
    branch: "CS, Year 3",
    subject: "Operating Systems",
    match: 88,
    free: "Tomorrow, 10:00 AM",
    tags: ["Skill gap fit"],
  },
  {
    id: 3,
    name: "Devika Menon",
    branch: "Math, Year 2",
    subject: "Discrete Math",
    match: 81,
    free: "Today, 6:30 PM",
    tags: ["Same pace"],
  },
]

export const matchMetrics = {
  matchRate: 94,
  avgTime: "4 min",
  topSubject: "Data Structures",
  peakHour: "4–6 PM",
}

export const notes = [
  { id: 1, title: "DSA — Trees & Graphs, Mid-sem pack", author: "Senior · Karthik V.", rating: 4.8, cost: 30, tag: "Trending" },
  { id: 2, title: "OS — Deadlock & Scheduling notes", author: "Senior · Priya S.", rating: 4.6, cost: 20, tag: "New" },
  { id: 3, title: "Figma Basics — 45 min workshop", author: "Peer · Nikhil J.", rating: 4.9, cost: 0, tag: "Workshop" },
]

export const tickets = [
  { id: "CS-109", title: "Wifi Down — Hostel Block B", status: "escalated", note: "48h SLA breached → escalated to Dean" },
  { id: "CS-102", title: "Cafeteria Card Reader Broken", status: "in_progress", note: "Technician assigned" },
  { id: "CS-098", title: "Library AC Leak", status: "resolved", note: "Verified by student" },
]

export const transactions = [
  { id: 1, label: "Uploaded DS notes pack", amount: 50, type: "earn" },
  { id: 2, label: "Tutored peer — Algorithms", amount: 100, type: "earn" },
  { id: 3, label: "Lunch — Campus Cafeteria", amount: -120, type: "spend" },
  { id: 4, label: "Library printout", amount: -50, type: "spend" },
  { id: 5, label: "Returned lost keys", amount: 20, type: "earn" },
]

export const mentors = [
  { id: 1, name: "Aarav Singh", company: "Google", role: "SWE", precision: 93 },
  { id: 2, name: "Maya Krishnan", company: "McKinsey", role: "Consultant", precision: 88 },
  { id: 3, name: "Imran Sheikh", company: "Stripe", role: "Backend Eng.", precision: 91 },
]
