# Wyrd One — Part 2: Five Apps, One Home

A unified React workspace holding **Projects**, **Clients**, **Finance**, **Hiring**, and **Sales** inside one shared Purple & White design system so every workflow feels like the same product.

---

## How the Five Parts Fit Together

- **Single Client & Ownership Spine:** Every record across `Projects`, `Clients`, `Finance`, `Hiring`, and `Sales` links to a shared client (`Sunrise Foods`, `Bloom Skincare`, `Kestrel Motors`, `Northwind Telecom`, `Halo Jewellers`) and carries an explicit ownership marker: **Waiting on Us** vs **Waiting on Client**.
- **Adaptive Role Navigation (`Sidebar.jsx`):**
  - **Producer (`Riya Menon`):** Full access to all **5 apps** (`Projects`, `Clients`, `Finance`, `Hiring`, `Sales`) + `Home`, `Before Client Call`, and `Design System`.
  - **Editor (`Pranav Shah · 2 Apps Only`):** Switches navigation, app counts, and the `Home` attention feed to **only `Projects` and `Clients`** — showing how a focused contributor never sees irrelevant Finance/Hiring/Sales clutter.
  - **Account Lead (`Arjun Kale · 3 Apps`):** Scoped to `Clients`, `Sales`, and `Finance`.
  - Use the role switcher in the sidebar or the quick **"Preview Editor (2 Apps)"** button in the header.

---

## Design System Page (`/design-system`)

Implemented in `src/ds/tokens.css`, `src/ds/index.jsx`, and showcased on the **Design System** screen (`DesignSystemScreen.jsx`):
- **Palette:** Primary Purple (`#6C3BCE`), Dark Purple (`#49218C`), Light Purple (`#F3EDFF`), White (`#FFFFFF`), Sidebar (`#F8F6FC`), Border (`#E6DDF2`), Text (`#29213A` / `#827A90`), Success (`#269B68`), Warning (`#E99A32`), Danger (`#D94355`), plus Dark Mode support.
- **Type Scale & Spacing:** `Newsreader` display/headings + `Inter` UI sans + `JetBrains Mono` IDs/metrics on a `4px` spacing grid.
- **8 Core Components (used exclusively to build every screen):**
  1. `Button` (Primary, Secondary, Ghost, Danger)
  2. `Input` (Text, Search, Select with validation error state)
  3. `TableRow` (Unified data row across all 5 apps)
  4. `StatusTag` (Semantic statuses + explicit `Waiting on Us` / `Waiting on Client` tags)
  5. `Card` (Summary cards, callout containers, module wrappers)
  6. `Tabs` (Pill & underline switchers)
  7. `EmptyState` (Zero-state pattern with recovery CTA)
  8. `Alert` (Urgent call reminders, overdue warnings, info banners)

---

## Core Screens Built Exclusively With the Design System

1. **Home (`HomeScreen.jsx`):**
   - Cross-app triage answering **"What needs my attention today?"** across all visible apps.
   - Highlights an upcoming 10-minute client call alert at the top, splits counts into **Waiting on Us** vs **Waiting on Client**, and lets users filter by ownership, search, or app.
2. **Before the Client Call (`BeforeCallScreen.jsx`):**
   - Designed for opening 10 minutes before a client call.
   - **Above the fold (no scrolling):** Shows the call alert, the **Last thing the client said** verbatim quote + channel + timestamp, and a side-by-side **Waiting on Us** (what to deliver/bring) vs **Waiting on Client** (what to ask on the call) split pulled across Projects, Finance, Sales, and Hiring.
   - **Below the fold:** Tabbed cross-app context (`Projects`, `Finance`, `Sales`, `Hiring & Crew`, `Comms Log`) for that client.

---

## Run & Build Locally

```bash
npm install
npm run dev
```

Build for production (Vercel / Netlify / GitHub Pages):

```bash
npm run build
npm run preview
```

---

## Note on AI Tools Used

AI coding assistance (Antigravity / Gemini) was used to design the unified data schema linking all 5 studio modules, scaffold the 8-component Design System and adaptive navigation, and verify the production Vite build.
