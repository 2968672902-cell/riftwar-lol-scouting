# JetBrains WebStorm & AI Development Showcase — RIFTWAR ROOM (Category 2)

This document details how we combined **JetBrains WebStorm** with **AI-assisted development (Google Gemini)** to architect, validate, and deploy **RIFTWAR ROOM**, a pro League of Legends macro scouting, 20-step Fearless Bo5 draft AI, GRID data pipeline, and Hextech ARAM augment simulator built for the **Cloud9 × JetBrains: Sky's The Limit Hackathon (Category 2: League of Legends)**.

---

## 1. Architecture & JetBrains WebStorm Workflow

Pro coaching tools fail when business logic leaks into UI components or breaks under tournament-rule edge cases (such as multi-game Hard Fearless global lockouts and dual-role flex picks). In **JetBrains WebStorm**, we enforced a clean, strictly typed analytics architecture:

- **Fearless Draft Engine (`src/engine/draftEngine.ts`)**: Models the authentic 20-step tournament pick/ban sequence across **Hard Fearless (Global Lockout)**, **Soft Fearless (Team Lockout)**, and **Standard** rules for Bo3/Bo5 series, complete with a greedy flex-role solver (`assignRolesForPicks`), live Blue/Red Win Probability calculation, 5-axis Composition Identity Radar, AD/AP damage balance warnings, and Game 1 → Game 5 Role Scarcity crisis detection.
- **Scouting & Macro Analytics (`src/engine/scoutingAnalytics.ts`)**: Computes Blue/Red side win splits, GD@15, 6-Voidgrub / First Drake / Atakhan / Baron objective telemetry, target-ban alerts, player champion-pool pinch warnings, and one-click Markdown / JSON executive scouting brief exports.
- **Hextech ARAM Augment Simulator (`src/engine/aramEngine.ts`)**: Implements 30 Prismatic / Gold / Silver augments, live **Pandora's Box** full-Prismatic transmutation, Howling Abyss dice rerolls + shared team bench, 4-stage Lv.1/7/11/15 drafting with per-slot D-rolls, AI hero-fit grading (`S+ / S / A / B`), and 5v5 Bridge Clash simulation.
- **Dual-Mode GRID Esports Data Pipeline (`src/data/gridClient.ts`)**: Supports both live **GRID Central Data & Series State GraphQL** queries (`titleId: 3`, `x-api-key`) and 1-click / drag-and-drop local **GRID Series State JSON** ingestion that mutates team KPIs and match logs in real time.

### Reproducible `.idea/runConfigurations/`
We committed three JetBrains WebStorm run configurations directly into the repository for one-click onboarding and continuous verification:

| Run Configuration | File | Purpose |
|---|---|---|
| **Dev Server (Vite :5174)** | `.idea/runConfigurations/Dev_Server__Vite__5174_.xml` | Launches the War Room UI with instant HMR on `http://localhost:5174` |
| **Unit Tests (Vitest)** | `.idea/runConfigurations/Unit_Tests__Vitest_.xml` | Runs the 7-test Vitest analytics suite covering 20-step Fearless lockouts, AI draft recommendations, GRID JSON parsing, scouting report generation, and Hextech ARAM Pandora's Box transmutation |
| **Production Build** | `.idea/runConfigurations/Production_Build.xml` | Verifies strict `tsc --noEmit && vite build` zero-error compilation prior to GitHub Pages deployment |

### Where JetBrains WebStorm Made the Biggest Difference
1. **End-to-End Strict Type Safety Across 6 Interactive Modules**: Adding bilingual (`EN / 中文`) support, a full Hextech ARAM simulator (`aramEngine.ts` + `HextechAramTab.tsx`), and live GRID state mutations without breaking existing scouting/draft views relied heavily on WebStorm's instant TypeScript symbol resolution, unused-field inspections, and structural refactoring across `src/types.ts`, `src/engine/`, and `src/components/`.
2. **Rapid TDD on Tournament Draft Rules**: Running `.idea/runConfigurations/Unit_Tests__Vitest_.xml` directly inside WebStorm while tuning our flex-role assignment solver and Game 4–5 Fearless Role Scarcity thresholds kept every rule invariant verified (`7/7` passing).
3. **Zero-Bloat Custom SVG Visualization Authoring**: Building interactive Summoner's Rift tactical overlays (0–4m jungle pathing, ward hotspots, objective pits), Howling Abyss bridge graphics, 5-axis comp radars, and gold-trajectory charts directly in typed TSX gave us broadcast-grade visuals without heavy charting dependencies.

---

## 2. How AI (Google Gemini) Accelerated Strategy Modeling & Iteration

- **Draft Heuristics & Synergy Matrix Prototyping**: Used AI assistance to rapidly iterate on Fearless Bo5 draft heuristics—weighing player comfort tiers (Signature / Meta / Pocket), lane/teamfight synergy tags, AD/AP damage profile balance, and Game 3–5 role-pinch threat scoring.
- **GRID Schema & Offline Resilience Engineering**: Designed the dual-mode GraphQL + local Series State JSON parser (`gridClient.ts`) so coaches and hackathon judges can test real GRID data structures immediately with one click even without an active GRID API key.
- **Bilingual Broadcast UX & QA**: Built and verified instant `EN / 中文` parity across all 6 War Room modules, ensuring zero overflow or layout breaks across 1280×720 broadcast viewports.

---

## 3. Verification & Live Links

- **Live Deployed App (GitHub Pages)**: https://2968672902-cell.github.io/riftwar-lol-scouting/
- **Public GitHub Repository**: https://github.com/2968672902-cell/riftwar-lol-scouting
- **≤ 3-Minute Demo Video (YouTube)**: https://youtu.be/B1IyN9fMgn0
- **License**: MIT License (`LICENSE`)
