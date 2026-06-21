# CampusSync — Student Dashboard Prototype

An interactive React prototype of the CampusSync student dashboard, built from the proposal deck. Covers:

- **Overview** — daily snapshot with quick actions
- **Study Buddy Matcher** — peer matching with match %, accept-match interaction
- **Notes & Workshops** — senior notes marketplace, credit-gated unlocking
- **Grievances** — anonymous ticket filing with live status + escalation bar
- **CampusCredits** — wallet balance, simulated QR scan-to-pay, transaction ledger
- **Alumni Mentors** — mentor cards with booking interaction

All data is mocked in `src/data/mockData.js` — no backend required. State (credits, matches, tickets) is interactive and lives in React state, so actions like "Accept match" or "Scan to pay" actually update the UI.

## Run it

```bash
npm install
npm run dev
```

Open the printed localhost URL. Build for production with `npm run build`.

## Stack

React + Vite, Tailwind CSS, lucide-react icons.

## Next steps to make this real

- Swap `mockData.js` for API calls (the proposal's stack: Node/Express + PostgreSQL + Gemini API for matching/routing)
- Add Firebase Auth gated to college email domains
- Wire the wallet to a real ledger service for offline-capable transactions
