# All work — 10 AM Studio Triage Redesign (React)

A React redesign of the **All work** production studio tracker (`50` deliverables across `5` clients and `7` team members), built to surface late, blocked, and urgent work in under 5 seconds on both laptop and phone screens, in light and dark themes.

---

## The 3 Questions at 10 AM (Answered in < 5 Seconds)

1. **"What is broken or already late right now?"**
   - **Answered by:** The crimson **1. What's broken or late?** summary card at the top (`13` items: `10 overdue · 4 blocked`, with exact count) and the **Needs attention now** group pinned at the top of the list.
   - **Why it failed before:** In the starting table, `Blocked`, `Client review`, and `In progress` shared the exact same orange diamond indicator, and overdue items only turned a small right-aligned date red. Now, overdue and blocked items are grouped first, carry a crimson left stripe, show relative days late (`4d late`), and `Blocked` has a distinct crimson badge with a ban icon.
   - **Edge case handled:** Overdue `Client review` items (`WRD-104`, `WRD-123`, `WRD-124`) are placed in **Needs attention now** rather than **Waiting on client**, because an overdue external review requires someone on the team to chase the client today.

2. **"What needs my team's action today, and who owns it?"**
   - **Answered by:** The amber **2. What needs action today?** card (`Due today & urgent` separated from `Client review`), plus the **Team (10 AM Load)** section in the sidebar and owner filter dropdown.
   - **Why it failed before:** Owner initials (`RM`, `PS`, `JT`, etc.) were unexplained in the UI despite `data/people-and-clients.json` containing full names and roles, and `Client review` items were mixed with internal `In progress` / `To do` items. Now, full names and roles are surfaced in the sidebar, owner filter, hover tooltips, and the detail drawer, and non-overdue `Client review` items are separated into **Waiting on client**.

3. **"Which client or pipeline stage is slipping?"**
   - **Answered by:** The **3. Which client is slipping?** card ranking all 5 clients by overdue/blocked count (`late/blk` pills vs `on track`), mirrored by alert badges on Clients and Production Stages (`Shoots & Pre-prod`, `Post-production`, `Deliveries & Social`) in the sidebar.
   - **Why it failed before:** The original list was sorted by `WRD-101..150`, forcing you to mentally tally late items across 50 uniform rows. One click on any client pill or sidebar link isolates that client or stage immediately.

---

## What Was Removed, Grouped, Moved, and Why

- **Grouped (Reordered by Triage Urgency):**
  - Replaced the flat `WRD-101..150` table with five urgency buckets: **Needs attention now** -> **Due today & urgent** -> **Active pipeline** -> **Waiting on client** -> **Completed**.
  - **Completed (`done`)** work is collapsed by default so finished tasks don't add noise at 10 am, while remaining one click away.
  - Added a **Group by** selector (`Triage urgency`, `Client`, `Owner`, `Flat list`) and **Sort** selector so producers can pivot during standups.

- **Consolidated (Zero Information Dropped):**
  - Merged `Client` and `Brand` into one paired cell (`Client` / `Brand`), and tucked `WRD-ID` and `Type` cleanly under the job title. This eliminated horizontal overflow on laptop/tablet and allowed a true stacked card layout on mobile phones without dropping a single field from `data/work-items.json`.
  - Moved the full edit/inspection controls (status and priority triage updates, full owner name + role cards, exact ISO date) into a click-to-open **Detail Drawer** (`WorkDetailDrawer`) so the list stays scannable.

- **Removed / Replaced:**
  - Removed the non-functional `Admin` and `Hiring` placeholder links from the sidebar.
  - Replaced static client sidebar links with live interactive filters wired to `data/work-items.json` and `data/people-and-clients.json` (Production stages map cleanly to all 11 deliverable `type` values in the dataset).
  - Replaced identical orange status diamonds with 5 distinct color + icon + shape combinations (`Blocked`, `Client review`, `In progress`, `To do`, `Done`).

---

## Features & States

- **Real Data & Working Filters:** Fetches directly from `data/work-items.json` and `data/people-and-clients.json` (kept at `data/` as the single source of truth via Vite dev middleware and build copy). Search works across title, ID, client, brand, type, owner initials, and full owner names.
- **Three Dataset States (Header Toggle):**
  - `Normal (50)`: the real 50 items from `data/work-items.json`.
  - `Empty (0)`: zero-data empty state with a recovery CTA (distinct from the "no filter matches" empty state).
  - `Overloaded (5×)`: deterministically expands the real dataset to `250` items (`WRD-101`–`WRD-350`). To keep 250 items usable, low-urgency groups auto-collapse and groups paginate past 15 rows with a "Show all" button.
- **Light & Dark Themes:** Editorial warm-paper light theme (`#f4f1e6`) and warm charcoal dark theme (`#151411`), persisted in `localStorage` and respecting system preference.
- **Responsive:** Sticky sidebar + 6-column CSS grid rows on laptop; slide-out navigation drawer, collapsible filters, stacked work cards, and bottom-sheet detail drawer on phone.

---

## Run & Build Locally

```bash
npm install
npm run dev
```

To build the production bundle (ready for Vercel, Netlify, or GitHub Pages):

```bash
npm run build
npm run preview
```

---

## Note on AI Tools Used

AI coding assistance (Antigravity / Gemini) was used to:
- Analyze the dataset distribution (`work-items.json` and `people-and-clients.json`) and spot UX pitfalls such as overlapping `client_review` + overdue states and shared status indicator colors.
- Scaffold the Vite + React component architecture, responsive CSS grid-to-card breakpoints, light/dark color tokens, and the deterministic 5× overload generator.
- All design decisions, triage groupings, and build/UI verifications were reviewed and tested locally.
