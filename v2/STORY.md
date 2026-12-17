# STORY.md — Hindalco × Google Cloud: the merged narrative (v2)

> **Status:** v2 complete for review (12 Dec 2026). Not committed.
> **Open in browser:** `http://127.0.0.1:8766/Hindalco%20procurement%20deck/v2/index.html` (briefing map) → "Start the briefing".
> **Keys:** ← → move · `N` speaker notes · `T` dark mode · Google Cloud × Hindalco logo returns to the cover.

## The story in one breath
Hindalco spends 85.5% of its revenue buying things, and that share keeps rising. The value sits in six buying decisions, and today's systems cannot see across them. An agent prepares each decision with cited maths, and a named person decides. Here is one working. Here is what that means for 15 roles and their week. Here is how it is built, governed and kept in India. Here is the 100-day proof.

## Six acts, 22 pages (≈ 60 minutes; ≈ 25 minutes for the short cut ★)

| # | Page headline | What to say (one line) | Hand-off to the next page |
|---|---|---|---|
| **ACT I · WHY PROCUREMENT** | | | |
| 01 ★ | Agentic transformation at Hindalco — starting where the money moves | Most of what Hindalco earns goes straight back out to suppliers; that is where we start. | "Let me show you how we will count value." |
| 02 | Agentic procurement drives P&L impact across four distinct levers | Productivity, Uptime, Integrity, Recovery; symmetric multi-lever accounting with zero spend-pool or outage overlap; working capital shown separately as cash. | "Now, where does Hindalco's money actually go?" |
| 03 ★ | 85.5% of Hindalco's revenue goes to what it buys from others | ₹2,35,198 cr bought from others; 1% better ≈ ₹2,352 cr ≈ +6.2% EBITDA. The chart adds up exactly to the audited P&L. | "And this share is growing." |
| 04 | Revenue grew 2.7× in ten years — raw materials grew faster | Revenue 2.68×, EBITDA 2.81× (a record), materials 3.25×: 57 → 69 paise of every rupee. | "But each business buys very differently." |
| 05 | Each business buys different things, in different ways | Novelis buys scrap well; India Copper settles imported ore; India Aluminium leaks in coal, contractors and projects. | "So where exactly does value sit?" |
| **ACT II · WHERE VALUE LEAKS** | | | |
| 06 ★ | Six buying decisions hold the value — five happen before any invoice | Procurement is deciding when, at what price, from whom, how to hedge and how material moves, and only then checking the bill. | "Why don't today's systems catch these?" |
| 07 ★ (moved to appendix A18, 17 Dec 2026) | Money leaks when small errors line up — each harmless on its own | One image (Swiss cheese). People stitch facts from many systems by hand; one slip is harmless, several lined up lose money. McKinsey 1–3% and the examples are in the speaker notes. | "So what exactly is an agent?" |
| **ACT III · WHAT AN AGENT IS** | | | |
| 08 ★ | An agent prepares the decision — a named person makes it | Five plain verbs; the ERP stays; the agent never approves, never posts before approval, never guesses a number. | "Let me show you one." |
| 09 ★ | Coal bid advisor: how much should we bid? | Seven questions with sources attached → a bid ceiling → the Coal Head decides → audit record. Tabs: capex bid checker, bill & settlement checker. Labelled simulation. | "That was one agent." |
| **ACT IV · THE WORKFORCE** | | | |
| 10 | What you saw was one agent, helping one person make one decision | Hindalco's buying runs on many people and many decisions every day. | "Meet the workforce." |
| 11 ★ | Agentic Transformation Across Hindalco's Workforce & Workflows | The agentic-deck persona map, re-used as-is: 15 roles × 15 workflows (225 total), with business tabs (Novelis / India Copper / India Aluminium / Whole of Hindalco) and Decision filter (`D1`–`D6`). 142 of 225 workflows are agent-prepared; critical/friction rails; hover or pin any square; click a role for its profile (11a). | "How is the value found and proven?" |
| 12 ★ | Twelve agents ranked — four to start with | Impact (live modelled ₹/yr) × ease. Quick wins: #7 Capex bid checker (₹227.4 cr), #12 Bill & settlement checker (₹151.8 cr), #8 Spares de-duplicator (₹124.2 cr), #1 Coal bid advisor (₹79.3 cr) = ₹582.7 cr/yr (~₹583 cr/yr, 54.0% of Base estate; Low ₹314.2 cr, 53.8%). | "How are they built?" |
| **ACT V · BUILD & GOVERN** | | | |
| 13 | Horses for courses — each agent built the way that fits | No-code, low-code and code, matched to the job. | → |
| 14 | Built on the systems you have — governed end to end | Agents read Hindalco's systems where the data lives. Trace "plant alert → approved purchase order". | → |
| 15 | The right model for each task — quality kept, cost cut | The smallest model that passes each task's test. | → |
| 16 ★ | Every agent is known, bounded and watched — a person signs | Eight checkpoints. An agent trying to release a PO is blocked and sent to the approver. "Who signs at Hindalco". | → |
| 17 | Build an agent once — use it wherever people work | Gemini Enterprise, a custom app, inside the ERP screen, inside the monthly process. | "Why Google?" |
| 18 ★ | Why Google Cloud — the full AI stack, built in-house | Full first-party stack, Gartner Leader (disclaimer kept), data in India, everything logged. | "So here is how we start." |
| **ACT VI · THE ASK** | | | |
| 19 ★ | Prove it on your own records first — then go live | Weeks 1–6: proof on past records with a CFO gate · Days 45–100: four quick wins live · Months 4–12: scale. | "Three decisions to start." |
| 20 ★ | Three decisions to start — proof in 100 days | A sponsor, 3–6 months of records in a governed copy, a CFO gate at week 6. Agents prepare, people decide, the ERP stays. | → Appendix |

**Appendix A0–A7:** evidence index and source labels · industry sources · Hindalco and Novelis filings · six-domain evidence · macro (copper deficit, prices) · how every number is built · the 12-agent catalogue · plant floor → purchasing (next horizon). (Resilience/Jenga moved into the main deck as page 18, before Why Google Cloud.) `data_tables.html` (v2 copy) holds the audited tables, including the money-flow reconciliation.

## What changed from v1, in short
- **Story:** procurement is the way in; Act IV now puts **people and their workflows** at the centre (persona map, role profiles), aligned with the agentic workforce narrative.
- **Look:** the O&G Aurora design throughout, with one shared header, dock and counter (`assets/deck.js`).
- **Numbers:**
  - The money-flow chart now reconciles to the IAR (₹2,91,921 cr in = out).
  - The unsourced ">85%" figure is dropped.
  - The v1 value ranges (₹85–170 cr, ₹45–155 cr, ₹1,500–3,000 cr) are not used.
  - Agent scores are labelled as judgement.
  - Demo figures are labelled illustrative.
- **Copy:** plain English; no internal labels; no other-vendor brand names on main pages; executive names only in speaker notes.

## Please review / decide
1. **Draft role profiles (page 11):** titles and workflows are our proposal from filings and role research. They need checking with Hindalco or McKinsey (who buys coal, ore, scrap and capex day to day).
2. **Page 15 shows Claude (Anthropic) in Model Garden:** it appears alongside Gemini and Gemma as a partner model on Google Cloud. Keep or remove?
3. **"India regions: Mumbai and Delhi" (pages 14, 18) and "What Google Cloud brings" (page 20):** both are reasonable statements but carry no source; confirm the commitments on page 20.
4. **Page 18 video:** the AI-stack video doesn't render in headless screenshots; check it in a real browser.
5. **Appendix A4:** "AI data centres ~6× copper" is marked UNVERIFIED (no primary source found).
6. **Pages that could be cut for a 25-minute version:** the ★ pages above.
7. **Commit/push:** v2 lives in `v2/` next to v1. Nothing is committed. When you're happy: commit, then decide when to make v2 the GitHub Pages root.


> **Order update (12 Dec 2026):** p.12 is now "How the value is found and proven" (11b_value_proof.html: McKinsey finds → Google Cloud builds → Hindalco CFO proves). The 12-agent ranking moved to p.20 (18b_priorities.html), opening Act VI before 100 days (p.21) and the ask (p.22). Jenga is p.18, Why Google p.19.

> **Wave 2.5 Multi-Lever & Hostile CFO Audit update (13 Dec 2026):** All 15 personas carry verified industry-standard job titles (including R10: **Responsible Sourcing & CBAM Compliance Manager**), all 225 workflows and 97 agents are mapped to page 06's six buying decisions (`D1`–`D6`), and every agent is evaluated symmetrically across all four orthogonal levers (**52 × 1L [53.6%] · 40 × 2L [41.2%] · 5 × 3L [5.2%] · 0 × 4L [0%]**; three-lever agents: `R02 A01`, `R02 A02`, `R03 A01`, `R04 A03`, `R11 A03`) against Hindalco's filed FY26 spend pools and Plant Uptime Pools `U1a`–`U4b` (`data/decision_benchmarks.md`), including 7 unfrozen orthogonal pools (`D1c-mix`, `D1f`, `D6e`–`D6i` = `+₹76.2 cr Base / +₹35.3 cr Low` P&L) after 4 Hostile CFO trims (`-₹32.0 cr Base`) and 4 explicit rejections (`+₹0 cr`). Audited modelled estate (56/56 Node parity PASS, `MAX_DIFF = ₹0.000000 cr`): **₹1,078.7 cr/yr Base** (**₹1,079 Cr** int; **45.9% of page 03's ₹2,352 cr 1% sensitivity**; 0.46% of ₹2,35,198 cr bought; **₹877.5 cr** recurring P&L + capacity [**₹840.7 cr** recurring P&L, 2.21% of EBITDA, + **₹36.8 cr** Productivity capacity] + **₹201.2 cr** Capex [0.64% of FY26 Capex]; **86.2% upstream D1–D5** Base / **87.8%** Low) / **₹583.7 cr/yr Low** (**₹584 Cr** int; 24.8% of 1%), with levers Productivity ₹36.8/₹36.8 cr (`₹37 Cr`, 3.4%) · Uptime ₹52.1/₹84.8 cr (`₹85 Cr`, 7.9%) · Integrity ₹320.8/₹616.4 cr (`₹616 Cr`, 57.1%) · Recovery ₹174.1/₹340.8 cr (`₹341 Cr`, 31.6%; exact integer sum `37+85+616+341 = 1,079 Cr`), plus Cash-only working capital (`₹279–384 cr` one-off + `₹5–12 cr/yr` LC/SCF) kept outside the total. Quick Wins on pages 20–22 & A6: **#7 Capex bid checker (₹227.4 cr)**, **#12 Bill & settlement checker (₹151.8 cr)**, **#8 Spares de-duplicator (₹124.2 cr)**, and **#1 Coal bid advisor (₹79.3 cr)** (= **₹582.7 cr/yr / ~₹583 cr/yr, 54.0% of Base estate**; Low `₹314.2 cr`, 53.8%); **#5 Carbon-proof collector (₹17.2 cr)** sits in Strategic as the EU CBAM compliance track; 11 role-specific agents contribute `₹12.6 cr Base / ₹8.3 cr Low`.
