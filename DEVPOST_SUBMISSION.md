# Devpost Submission Package — Category 2: League of Legends

## Project Name
**RIFTWAR ROOM — LoL Macro Scouting, Fearless Draft & Hextech ARAM Suite**

## Tagline (Elevator Pitch)
Eliminate spreadsheet chaos: pro LoL macro scouting, 20-step Fearless Bo5 draft AI, GRID data pipeline & Hextech ARAM augment simulator.

## Track / Category
**Category 2: League of Legends — Macro Scouting & Draft Management System**

## Built With (Devpost Tags)
`typescript`, `react`, `vite`, `vitest`, `graphql`, `grid-api`, `svg`, `webstorm`, `jetbrains`, `league-of-legends`

---

## Project Story (Copy & Paste into Devpost)

### Inspiration
Professional League of Legends coaching staffs juggle dozens of disconnected spreadsheets across opponent scouting, jungle pathing notes, Fearless Draft Bo5 lockouts, and match history logs—wasting critical prep time between series games. With global **Hard Fearless Draft** reshaping 2025/2026 pro LoL (locking out up to 40 champions by Game 5!), coaches need a single zero-latency **War Room** that unifies GRID match telemetry, player champion-pool depth vulnerabilities, and real-time AI draft decision support.

### What it does
**RIFTWAR ROOM** delivers 6 integrated pro coaching & theorycrafting modules in a broadcast-grade dark-glass workspace (instant **EN / 中文** bilingual toggle):
1. **Executive Scouting Brief (`Scouting Brief`)**: Compare any two pro teams (**Cloud9 Kia, FlyQuest, Team Liquid, T1, Gen.G, BLG**) across Blue/Red side win rates, GD@15, 6-Voidgrub control, First Drake, Atakhan, and Baron control; auto-generates **3 Actionable Win Conditions**, **Top 3 Priority Target Ban Alerts**, **Fearless Bo5 Pool Depth Vulnerability Warnings**, and one-click **Markdown / JSON Executive Report Export**.
2. **Interactive Fearless Draft War Room (`Fearless Draft`)**: Enforces the authentic **20-step pro tournament pick/ban sequence** across **Hard Fearless (Global Lockout)**, **Soft Fearless (Team Lockout)**, and **Standard** rules for Bo3 & Bo5 series. Includes a live **Blue vs Red Win Probability Bar**, **5-Axis Composition Identity Radar** (Engage / Pick / Poke / Scaling / Teamfight), **AD/AP Damage Imbalance Warnings**, **Fearless Role Scarcity Crisis Tracker**, **Fearless Lockout Graveyard**, **AI Coach Pick/Ban Recommendations** with win-delta & rationales, single-step AI / full-draft simulation, and Game 1 → Game 5 lockout cascading.
3. **Hextech ARAM Augment Simulator (`Hextech ARAM / 海克斯大乱斗`)**: Full Howling Abyss 5v5 augment drafting & synergy lab with **30 Prismatic / Gold / Silver augments** (including live **Pandora's Box** full-Prismatic transmutation), Howling Abyss dice rerolls + shared team bench, Lv.1 / Lv.7 / Lv.11 / Lv.15 4-stage drafting with per-slot D-rolls, AI hero-fit grading (`S+ / S / A / B`), interactive Howling Abyss Bridge SVG, and a 5v5 Bridge Clash play-by-play simulator.
4. **Player Champion Pools & Fearless Depth (`Player Pools`)**: 5-role head-to-head roster comparison (`TOP / JGL / MID / ADC / SUP`) exposing Signature / Meta / Pocket pools and Game 4–5 pinch targets.
5. **Macro Telemetry & Interactive Summoner's Rift Map (`Macro & Rift Map`)**: Interactive SVG Rift Map toggling between **0–4m Jungle Pathing & 0–10m Gank Heatmaps**, **Control/Deep/Stealth Ward Hotspots**, and **Objective Pit Dominance**, plus **0–35m Gold-Diff Trajectory** & **Game-Duration Win-Rate Curves**.
6. **Dual-Mode GRID Esports Data Pipeline (`GRID Pipeline`)**: Connects directly to **GRID Central Data & Series State GraphQL** (`titleId: 3`, `x-api-key`) OR ingests local **GRID Series State JSON dumps** (preloaded with a 1-click official sample that immediately updates team macro stats and match history logs).

### How we built it
We architected a strictly typed, UI-independent TypeScript analytics core (`src/engine/draftEngine.ts`, `src/engine/scoutingAnalytics.ts`, `src/engine/aramEngine.ts`, `src/data/gridClient.ts`) powered by React 19 + Vite and custom crisp zero-bloat SVG visualizations (Summoner's Rift tactical map, Howling Abyss bridge, 5-axis comp radar, gold trajectory chart) plus official Riot Data Dragon champion icons with offline monogram fallbacks. All core draft rules, Fearless lockouts, GRID JSON parsing, scouting report generation, and Hextech ARAM transmutation logic are verified by Vitest unit tests (`7/7` passing).

### How we used JetBrains Tools
- Developed in **JetBrains WebStorm / IntelliJ IDEA** with committed **`.idea/runConfigurations/`** (`Dev Server (Vite :5174)`, `Unit Tests (Vitest)`, `Production Build`) for one-click startup, verification, and production builds.
- WebStorm's strict TypeScript static analysis and integrated Vitest test runner enabled rapid validation of the 20-step draft state machine, bipartite flex-role solver, and GRID GraphQL/JSON ingestion schema.

### Challenges we ran into
- **Modeling Multi-Game Fearless Scarcity & Flex Roles**: Standard draft tools treat roles statically. We implemented a greedy flex-role solver (`assignRolesForPicks`) and live `computeRoleScarcity` tracker so dual-role champions (Aurora, Ambessa, Skarner, Rumble, Taliyah, Corki) dynamically preserve flex value in Pick Phase 1 while flagging S-tier role squeezes in Games 3–5.
- **Zero-Friction GRID Data Demoing**: Since judges and coaches may test offline or without an active API key, we built a dual-mode GRID pipeline supporting both live `x-api-key` GraphQL queries and 1-click/drag-and-drop GRID Series State JSON parsing that mutates team metrics in real time.

### About the Builder — High-Elo Domain Expertise
Built by a **Level 388** League of Legends veteran who peaked at **Grandmaster (`傲世宗师`, 267 LP, 52% win rate across 456 Season 11 Solo/Duo games)**, consistently maintained **Diamond II–III** across multiple seasons, and unlocked the **Arena God (`斗魂竞技场之神`)** mastery title (verified client & ranked history card included in the Image Gallery). Firsthand high-elo experience with draft counter-picks, early jungle pathing timers, objective control trade-offs, and Riot's augment mechanics directly shaped RIFTWAR ROOM's Hard Fearless Bo5 scarcity detector, macro telemetry map, and 30-augment Hextech ARAM simulator.

### Licensing
Open-sourced under the **MIT License** (`LICENSE`).

---

## ≤ 3-Minute Demo Video Script (2:30 Target)

- **0:00–0:25 — Executive Scouting Brief**: Open `RIFTWAR ROOM` (`Cloud9 Kia vs FlyQuest`), highlight Blue/Red WR split, GD@15, 6-Grub/Baron KPIs, Target Ban Alerts, Win Conditions, toggle the Rift Map layers (`Path / Vision / Obj`), and click **Export MD**.
- **0:25–1:15 — Fearless Bo5 Draft War Room**: Switch to **Fearless Draft**, click **Sim Draft** to watch the 20-step Game 1 draft + live Win Probability bar + 5-axis Comp Radar populate → click **Commit C9 Win -> Game 2** → highlight the **10 Locked Champions** in the Fearless Graveyard & **Role Scarcity** tightening → click **AI Coach Recommendations** in Game 2 showing exact player comfort & counter rationales.
- **1:15–1:45 — Hextech ARAM (`海克斯大乱斗`)**: Switch to **Hextech ARAM**, roll dice into the Shared Bench, toggle **All-Prismatic**, use per-slot **Roll (D牌)**, lock augments (show Pandora's Box or S+ synergy cards), and click **Simulate Bridge Clash** to show the live 5v5 Howling Abyss play-by-play readout.
- **1:45–2:15 — Player Pools, Macro Map & Live GRID JSON Ingestion**: Briefly show **Player Pools** (G4-5 Pinch badges) and **Macro & Rift Map** (Gold Trajectory chart) → jump to **GRID Pipeline** → click **Parse & Merge into War Room** → show the green status badge updating to `GRID JSON INGESTED (+1 SERIES)` and the new GRID match appearing in the Match Log!
- **2:15–2:30 — Bilingual Toggle & JetBrains Verification**: Toggle **EN / 中文** instantaneously, and show `.idea/runConfigurations/` + `7/7` Vitest tests passing.
