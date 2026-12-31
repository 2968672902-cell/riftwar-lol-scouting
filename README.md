# RIFTWAR ROOM — Pro League of Legends Macro Scouting & Fearless Draft System

**Cloud9 × JetBrains: Sky's The Limit Hackathon — Category 2: League of Legends**

**RIFTWAR ROOM** eliminates spreadsheet chaos for professional League of Legends coaching staffs by unifying **opponent macro scouting**, **interactive Summoner's Rift telemetry**, **Fearless Bo5/Bo3 Draft simulation & AI pick/ban recommendations**, **player champion pool depth auditing**, and a **dual-mode GRID Esports Data GraphQL + Series State JSON ingestion pipeline** in one zero-latency War Room dashboard.

---

## Core Modules

1. **Executive Scouting Brief (`Scouting Brief`)**
   - Head-to-head Blue/Red side win rates, GD@15, 6-Voidgrub control, First Drake, Rift Herald, Atakhan, and Baron control.
   - Auto-generated **3 Actionable Win Conditions**, **Top 3 Priority Target Ban Alerts** (weighted by opponent signature win rate & games), **Fearless Bo5 Pool Depth Audit**, and one-click **Markdown / JSON Executive Report Export**.
2. **Interactive Fearless Draft War Room (`Fearless Draft`)**
   - Enforces the authentic **20-step pro tournament Pick/Ban sequence** across **Hard Fearless (Global Lockout)**, **Soft Fearless (Team Lockout)**, and **Standard** rules for **Bo3 & Bo5** series.
   - Live **Blue vs Red Win Probability Meter**, **5-Axis Composition Identity Radar** (Engage / Pick / Poke / Scaling / Teamfight), **AD/AP Damage Split Imbalance Alerts**, **Fearless Role Scarcity Crisis Tracker**, **Fearless Lockout Graveyard**, **AI Coach Recommendations** (1-click picks/target bans with pro rationales), **AI Single-Step & Full-Draft Simulation**, and **Commit Game -> Cascade Lockouts to Game 2–5**.
3. **Hextech ARAM Augment Simulator & Analyzer (`Hextech ARAM / 海克斯大乱斗`)**
   - Full Howling Abyss 5v5 Hextech Augment drafting engine with **30 Prismatic / Gold / Silver augments** (including live **Pandora's Box** full-Prismatic transmutation, Giant Slayer, Dual Wield, Jeweled Gauntlet, Eureka, Apex Inventor, Vampirism, ADAPt/escAPADe, Mark: Flash Freeze).
   - **Howling Abyss Dice Rerolls + Shared Team Bench**, **Lv.1 / Lv.7 / Lv.11 / Lv.15** 4-stage 3-choice drafting with **Per-Slot D-Roll**, real-time **AI Hero Synergy Fit Grades (`S+ / S / A / B`)**, interactive **Howling Abyss Bridge SVG**, adaptive core item hints, and a **5v5 Bridge Clash Teamfight Simulator**.
4. **Player Champion Pools & Fearless Depth Matrix (`Player Pools`)**
   - Role-by-role head-to-head comparison (`TOP / JGL / MID / ADC / SUP`) with KDA, CS/m, DMG%, GD@15, Kill Participation, Signature/Meta/Pocket tagging, and **Game 4–5 Pinch Vulnerability Detection**.
5. **Macro Telemetry & Interactive Summoner's Rift Map (`Macro & Rift Map`)**
   - Interactive SVG Rift Map switching live between **0–4m Jungle Pathing & 0–10m Gank Heatmaps**, **Control/Deep/Stealth Ward Hotspots**, and **Objective Pit Dominance**.
   - **0–35m Gold-Diff Trajectory Line Chart**, **Early/Mid/Late Game-Duration Win-Rate Curves**, and **GRID-Synced Match Log**.
6. **GRID Esports Data Pipeline (`GRID Pipeline`)**
   - Live **GRID Central Data / Series State GraphQL Connector** (`titleId: 3`, `x-api-key`) plus **Offline GRID Series State JSON Upload / Paste Parser** preloaded with a one-click official format sample that immediately merges into team metrics & match logs.

---

## Quick Start (JetBrains WebStorm / IntelliJ IDEA)

Pre-configured `.idea/runConfigurations/` included (`Dev Server (Vite :5174)`, `Unit Tests (Vitest)`, `Production Build`):

```bash
npm install
npm run dev     # http://localhost:5174
npm test        # Vitest unit tests
npm run build   # Strict TypeScript check + production bundle
```

## Architecture & JetBrains Workflow

- **Pure, Testable Analytics Core**: The 20-step Fearless Draft state machine (`src/engine/draftEngine.ts`), win-probability & AI recommender, scouting report generator (`src/engine/scoutingAnalytics.ts`), and GRID Series State JSON parser (`src/data/gridClient.ts`) are 100% pure TypeScript modules decoupled from React UI, verified with Vitest inside JetBrains WebStorm / IntelliJ IDEA.
- **Instant Bilingual Support**: Defaults to English for international coaches/judges with an instant **EN / 中文** switcher in the top command bar.

## About the Builder — High-Elo Domain Expertise

Built by a **Level 388** League of Legends veteran who peaked at **Grandmaster (傲世宗师, 267 LP, 52% WR across 456 Season 11 Solo/Duo games)**, consistently maintained **Diamond II–III** across multiple seasons, and earned the rare **Arena God (`斗魂竞技场之神`)** mastery title. Firsthand high-elo experience with multi-game champion-pool pinches, jungle pathing timings, objective trade-offs, and Riot's augment system directly informed **RIFTWAR ROOM**'s Hard Fearless Bo5 draft heuristics, Rift macro overlays, and 30-augment Hextech ARAM synergy engine.

![Builder Domain Expertise — Grandmaster 267 LP, Level 388 & Arena God](./docs/builder-credentials.png)

## License

Released under the [MIT License](./LICENSE).
