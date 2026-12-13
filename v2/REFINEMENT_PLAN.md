# REFINEMENT_PLAN.md — step-by-step build plan (personas, workflows, agents & six-decision value)

> Status: READY TO EXECUTE (12 Dec 2026). Companion tracker: `CHECKLIST.md`.
> Scope: `v2/` only. Never touch `v1` (`index.html`, `data_tables.html` in deck root), O&G deck, or Mining_Narrative.

---

## Phase 1 — Industry-Standard Persona Roster & Exact Job Titles
**Goal:** Confirm we have all the main procurement and plant-interface personas, named with exact industry job titles.

- **Step 1.1 — Industry & Metals Org Research**
  - Research standard procurement and supply-chain role taxonomies from CIPS Global Standard, ISM Mastery Model, APQC PCF (Category 4.0 / 4.2), and metals/aluminium/copper operating models (plus Hindalco/Novelis public role titles where verifiable).
  - Map every role to the six buying decisions (D1–D6) and Hindalco's three businesses (Novelis, India Copper, India Aluminium).
  - Output: `v2/persona_research/PERSONA_ROSTER.md` — table of recommended roles (target 15–18 roles): ID, **exact employee job title**, previous title (if renamed), BU scope, primary decision(s) D1–D6, estimated seats + basis, seniority factor, approver, and source.
  - **Gate 1 (User approval):** User reviews and approves the final persona roster and exact job titles before deep dossier research starts.

---

## Phase 2 — Benchmark Sourcing for the Six Buying Decisions (D1–D6)
**Goal:** Establish defensible, sourced decision-quality improvement rates for each of the six decisions, anchored to Hindalco's filed spend pools.

- **Step 2.1 — Decision-Pool & Benchmark Study**
  - Using `v2/data/hindalco_value_estate.md`, map every filed Hindalco spend pool cleanly to D1–D6 with zero overlap.
  - Research published procurement/AI value benchmarks per decision (e.g., should-cost & capex sourcing, commodity timing/mix, MRO/spares optimisation, logistics/freight, hedge alignment, contract/bill compliance).
  - Label every figure: `[filed]`, `[primary report read]`, `[unverified — search summary]`, or `[assumption]`.
  - Define two cases: **Low** (floor rates, conservative attribution) and **Base** (mid-range rates, conservative attribution — target ≈ 0.3–0.5% of ₹2,35,198 cr).
  - Output: `v2/data/decision_benchmarks.md`.
  - **Gate 2 (Source check):** Confirm no pool is counted twice across D1–D6 and every benchmark is labelled.

---

## Phase 3 — Deep Research on Workflows & Agents per Persona
**Goal:** Upgrade all dossiers so every role reflects real upstream buying decisions (D1–D5) as well as execution (D6), with deep, buildable agent specs.

- **Step 3.1 — Update the Research Brief**
  - Revise `PERSONA_RESEARCH_BRIEF.md` to require:
    - Exact approved job title from `PERSONA_ROSTER.md`.
    - Exactly 15 workflows per role, each tagged with its buying decision (`D1`–`D6`), bucket (`B1` agent prepares / `B2` existing system / `B3` human end-to-end), friction, frequency, time.
    - Explicit coverage of **upstream decision workflows** (not just checking/auditing).
    - 6–7 concrete agents per role, each tagged with one decision (`D1`–`D6`), one lever (`Productivity` / `Uptime` / `Integrity` / `Recovery`), portfolio mapping (`#1`–`#12` or role-specific), reads / does / returns / stopsAt, and Hindalco-scale value inputs drawn from `decision_benchmarks.md`.
- **Step 3.2 — Run Parallel Persona Research (4–5 subagents, ~4 roles each)**
  - Batch A: D1 Commodities & Metal roles.
  - Batch B: D4 Category, Capex & Spares roles.
  - Batch C: D2/D3/D5 Treasury, Risk/ESG & Logistics roles.
  - Batch D: D6 Site Contracts/Bills & Plant/Mine interface roles.
  - Output: updated/new `v2/persona_research/R01…RXX_*.md` dossiers.
- **Step 3.3 — Red-Team Review**
  - One critic agent checks all dossiers for: fabrication, PSU/SAP leftovers, vendor names outside incumbent-stack tables, exact 15 workflows, every B1 mapped to an agent, single booking of every pool, realistic hours (<900 h/seat), plain English.
  - Fixes applied in place; log written to `v2/persona_research/REDTEAM_LOG.md`.

---

## Phase 4 — Data Extraction, Value Model & CFO Review
**Goal:** Turn the checked dossiers into live JS data and pass a sceptical CFO audit.

- **Step 4.1 — Extract Structured Research Data**
  - Regenerate `v2/data/hindalco_research.js` from all checked dossiers, including `decision` (`D1`–`D6`) on every workflow and every agent, plus exact job titles and portraits (generate/assign portraits for any newly added role).
  - Run node validation script (15 actions per role, valid agent indices, zero missing fields).
- **Step 4.2 — Update Value Model Engine**
  - Update `v2/data/hindalco_value_model.js` to compute:
    - Role totals and agent totals across the four levers **and** across the six decisions (`byDecision: { D1…D6 }`).
    - Both `base` and `low` cases, with every dial overridable from the console.
    - Cash-only items (working capital, LC finance cost) tracked separately, never added.
    - Productivity capped at actual workflow hours, Productivity agents only.
- **Step 4.3 — CFO-Side Audit**
  - Run a sceptical CFO critic agent on the new model: check double counting (especially D1/D4 vs D6), arithmetic by hand on 15+ agents, plausibility vs ₹2,352 cr (page 03), cash separation, and labelling.
  - Apply all blocking fixes and update `v2/VALUE_METHOD.md`.
  - **Gate 3 (User sign-off):** Present the audited Base and Low totals by Decision (D1–D6) and by Lever before wiring the pages.

---

## Phase 5 — Wire the Six Decisions & Audited Value into the Deck
**Goal:** Make the entire 22-page deck tell one unified story from page 03 → page 06 → page 11 → page 11a → page 12 → page 20–22.

- **Step 5.1 — Regenerate Adapters**
  - Update `v2/data/hindalco_matrix.js` and `v2/data/hindalco_dossier.js` to expose `decision` (`D1`–`D6`) and the audited `HINDALCO_VALUE` figures.
- **Step 5.2 — Page 06 (`06_six_decisions.html`)**
  - Show each decision's modelled ₹/yr (live from `HINDALCO_VALUE.estate.byDecision`), labelled "modelled estimate", linking the six decisions straight to the value map.
- **Step 5.3 — Page 11 (`11_persona_map.html`)**
  - Keep the O&G-matched Build Priority and green Value Map views.
  - Add a **By decision (D1–D6)** filter/pill or summary line so leadership can slice the workforce by the six decisions from page 06.
  - Update role names, counts, and estate ₹ strip (all live from data).
- **Step 5.4 — Page 11a (`11a_role_profile.html`)**
  - Show which decisions (`D1`–`D6`) each role owns, exact job title, ₹ per agent, "How this squad creates value", "How the four numbers are built" (exact formulas + sources + low case + cash note).
  - Clean any remaining jargon/acronyms and research-process phrasing.
- **Step 5.5 — Page 12 (`11b_value_proof.html`)**
  - Auto-reads updated role count, workflow count, agent count and audited ₹ total.
- **Step 5.6 — Pages 20–22 (`18b_priorities.html`, `19_100_days.html`, `20_ask.html`) & Appendix**
  - Move the 2×2 impact axis on page 20 to modelled ₹ (live from `HINDALCO_VALUE`).
  - Align the "four quick wins" across pages 20, 21, 22 and appendix A6 (incorporating the user's decision on spares vs carbon).
  - Update appendix A5 (`a5_how_numbers_built.html`) with the six-decision reconciliation to page 03 (₹2,352 cr), the Base/Low table, and every benchmark source.
  - Update `v2/STORY.md` and `USER_FEEDBACK_LOG.md`.

---

## Phase 6 — Final QA & Review
- **Step 6.1 — Automated Checks**
  - Node reconciliation: sum of roles = sum of agents = sum of levers = sum of decisions (D1–D6 + Productivity) = estate total.
  - Zero console errors across all modified pages.
- **Step 6.2 — Visual QA**
  - Headless Chrome screenshots at 1640×940 in both light and dark mode for pages 06, 11 (priority + value map), 11a (3 roles), 12, 20, 21, A5.
- **Step 6.3 — Present to User**
  - Deliver concise summary + screenshot verification. **Wait for explicit go-ahead before any `git commit` or `git push`.**

---

# WAVE 2 (Phases 7–12) — Official Hindalco Role Verification & Genuine Multi-Lever Research

> Status: PLANNED — AWAITING USER GO-AHEAD (13 Dec 2026).
> Trigger: Wave 1 artificially confined each agent to **one lever** (`Productivity` OR `Uptime` OR `Integrity` OR `Recovery`) and dropped saved hours on non-Productivity agents via `prodShare`. In reality, a single Hindalco agent can legitimately create value across **1, 2, 3, or (rarely) 4** levers on distinct P&L lines — and role titles must be verified against official Hindalco / Novelis / Aditya Birla Group titles.
> Core principle: **Zero artificial single-lever confinement, zero artificial 4-lever padding, zero double-counting.** Every number must survive hostile CFO and McKinsey partner scrutiny.

---

## Phase 7 — Official Hindalco / Novelis / ABG Role Title Verification
**Goal:** Confirm every one of the 15 personas carries an official Hindalco Industries, Novelis, or Aditya Birla Group job title (or explicitly documents the closest verified metals-industry equivalent where internal titles are not public).

- **Step 7.1 — Public Title & Org Verification Research**
  - Research actual Hindalco Industries, Novelis, and Aditya Birla Group job postings (careers portals, LinkedIn public listings), Hindalco FY26 IAR org/leadership disclosures, and Novelis FY26 10-K across all 15 roles (`R01`–`R15`).
  - Check BU scope, reporting line, and whether any major Hindalco procurement role is missing or misnamed.
- **Step 7.2 — Three-Tier Verification Classification**
  - Tag every role in `v2/persona_research/PERSONA_ROSTER.md`:
    - `[verified — Hindalco/Novelis title]` (exact title observed in Hindalco, Novelis, or ABG filings/postings, with source citation),
    - `[industry-standard — closest ABG/metals equivalent]` (internal Hindalco title not publicly posted; verified CIPS/ISM/metals-org title retained with rationale), or
    - `[rename required]` (generic or inaccurate title → replace with verified Hindalco/Novelis title).
- **Validation Gate 7 (User Sign-Off):**
  - Present the 15-role official-title verification table (calling out any proposed renames or missing roles) and obtain user approval before running dossier research.

---

## Phase 8 — Multi-Lever Governance, Spend Pools & Plant Outage Pool Architecture
**Goal:** Establish airtight CFO accounting rules so multi-lever agents are 100% additive on distinct P&L lines and 0% double-counted.

- **Step 8.1 — Symmetric 4-Lever Standard**
  - Treat `Productivity`, `Uptime`, `Integrity`, and `Recovery` symmetrically on every agent.
  - Each agent may carry **1, 2, 3, or (rarely) 4** active levers — only where a real, Hindalco-specific operational mechanism moves a distinct P&L line.
- **Step 8.2 — 4-Line P&L Orthogonality Matrix**
  - `Productivity` → SG&A / workforce capacity freed (`seats × actual saved workflow hours × ₹2,222/h × seniority`, capped at `<900 h/seat/yr`, labelled *capacity freed, not cash*).
  - `Uptime` → Contribution margin protected from unplanned smelter, rolling-mill, refinery, or mine stops.
  - `Integrity` → COGS / Capex overpayment, leakage, variance, demurrage, or penalty avoided.
  - `Recovery` → Gross margin / metal yield / scrap-blend spread / commercial arbitrage captured.
  - `Cash (separate)` → One-time working capital released (spares, inventory, in-transit stock) + LC/SCF spread — reported **on top of** recurring annual P&L, never added into it.
- **Step 8.3 — Single-Owned Spend Pools & Plant Uptime Pools**
  - Keep all 19 single-owned spend sub-pools (`D1a`–`D6d`) in `v2/data/decision_benchmarks.md`.
  - Add explicit **single-owned Plant Uptime Pools** with physical annual ceilings derived from Hindalco FY26 filings (`hindalco_value_estate.md`):
    - India Aluminium smelters (₹0.53 cr/h per smelter `[filed-derived]`)
    - Dahej Copper smelter (₹0.14 cr/h `[filed-derived]`)
    - Novelis rolling/recycling plants (₹0.057 cr/h `[filed-derived]`)
    - Captive coal & bauxite mines (derating / rake-shortfall baseline)
  - Define maximum preventable unplanned-downtime hours per asset class so Uptime cannot be stacked across multiple agents beyond operational reality.
- **Validation Gate 8 (Pool & Ceiling Verification):**
  - Verify 100% of spend sub-pools (`D1a`–`D6d`) and plant-outage pools have explicit ceilings, zero overlap, and strict provenance labels (`[filed]`, `[primary report read]`, `[unverified — search summary]`, `[assumption]`).

---

## Phase 9 — Deep Hindalco-Specific Multi-Lever Research Across All 15 Dossiers (97 Agents)
**Goal:** Conduct genuine, Hindalco-specific deep research for every agent across `R01`–`R15` so every active lever is operationally grounded and CFO-defensible.

- **Step 9.1 — Update `PERSONA_RESEARCH_BRIEF.md` (Wave 2)**
  - Remove the "one lever per agent" rule and `prodShare` suppression.
  - Require every agent to include a **4-Lever Assessment Table** (`Productivity | Uptime | Integrity | Recovery` + `Cash` memo):
    - For each **YES** lever: Hindalco-specific operational mechanism, exact Base and Low formulas, pool/asset reference, and provenance tag.
    - For each **NO** lever: explicit `₹0` with a one-line reason why this agent does not move that P&L line.
- **Step 9.2 — Run 4 Parallel Deep-Research Subagents**
  - Batch A (D1 Commodities & Metal): `R02`, `R03`, `R04`.
  - Batch B (D4 Category, Capex & Spares): `R01`, `R05`, `R07`, `R12`.
  - Batch C (D2/D3/D5 Treasury, Risk/ESG & Logistics): `R08`, `R09`, `R10`.
  - Batch D (D6 Site Contracts/Bills & Plant/Mine Operations): `R06`, `R11`, `R13`, `R14`, `R15`.
- **Validation Gate 9 (Dossier Completeness & Distribution Check):**
  - Every one of the 97 agents has a complete 4-lever assessment.
  - Sanity-check lever-count distribution: 1–2 levers most common, 3 levers where genuinely warranted, 4 levers genuinely rare (<10% of agents).
  - Zero fabricated figures, zero unlabelled search summaries, zero non-Google vendor names outside incumbent-stack tables.

---

## Phase 10 — Independent Red-Team & Hostile CFO Scrutiny Audit
**Goal:** Stress-test every number so nothing folds under Hindalco CFO or McKinsey partner questioning.

- **Step 10.1 — Red-Team Cross-Dossier Critic (Subagent 1)**
  - Audit all 15 dossiers together for:
    1. Spend sub-pool double-counting across `D1a`–`D6d`.
    2. Plant-outage pool stacking across smelters, mills, and mines.
    3. Lever-padding (strip any weak or speculative secondary lever).
    4. Exact role-title consistency with verified `PERSONA_ROSTER.md`.
    5. Realistic workflow hours (`<900 h/seat/yr`) and human-in-the-loop stops.
  - Apply all kills/fixes in place; append Wave 2 audit to `v2/persona_research/REDTEAM_LOG.md`.
- **Step 10.2 — Hostile CFO Financial & Reconciliation Audit (Subagent 2)**
  - Hand-verify arithmetic on 20+ multi-lever agents across all four levers.
  - Check blended capture rates on every major spend pool (coal, copper conc., Novelis metal/scrap, capex, R&M/spares, freight) against industry ceilings.
  - Check total claimed Uptime hours across all 48 plants / 17 mines against realistic unplanned-downtime baselines.
  - Reconcile audited Base and Low estates cleanly against Page 03's **1% better buying = ₹2,352 cr** sensitivity (`% of 1%`, `% of ₹2,35,198 cr spend`, `% of ₹38,097 cr EBITDA`), separating Recurring P&L, Productivity Capacity, Capex Avoidance, and One-Time Cash.
- **Validation Gate 10 (User CFO Sign-Off):**
  - Present the audited Wave 2 totals (by Lever, by Decision `D1`–`D6`, lever-count distribution across 97 agents, and exact delta vs. Wave 1's ₹959.5 cr) and obtain user sign-off **before** updating the JS engine and deck pages.

---

## Phase 11 — Upgrade Data Engine & Live Adapters
**Goal:** Replace single-lever engine logic with symmetric multi-lever computation and automated parity assertions.

- **Step 11.1 — Regenerate `v2/data/hindalco_research.js`**
  - Extract verified official role titles and multi-lever `agent.levers` (`productivity`, `uptime`, `integrity`, `recovery`, each with `base_cr`, `low_cr`, `capexBase_cr`, `capexLow_cr`, `baseFormula`, `lowFormula`, `subPool`, `source`).
- **Step 11.2 — Upgrade `v2/data/hindalco_value_model.js`**
  - Remove `prodShare` suppression; sum all active levers per agent, per role, per lever, and per decision (`D1`–`D6`), maintaining Base/Low toggle and separate Cash memo.
- **Step 11.3 — Update `v2/data/hindalco_matrix.js` & `v2/data/hindalco_dossier.js`**
  - Expose all active lever badges and per-lever ₹ breakdowns for each agent.
- **Validation Gate 11 (Automated Node Parity Suite):**
  - `sum(roles) === sum(agents) === sum(levers) === estate.total` (`MAX_DIFF < 0.0001 cr`).
  - `sum(byDecision) === estate.total` (explicitly reconciling Productivity allocation).
  - Programmatic assertions confirm zero spend-pool and outage-pool overlap in both `base` and `low` scenarios.

---

## Phase 12 — Update Deck Pages, Docs & Full Visual/Functional QA
**Goal:** Reflect the verified official roles and multi-lever value case cleanly across the entire deck with zero regressions.

- **Step 12.1 — Page 02 (`02_value_levers.html`):** Update footer card to match our true multi-lever thesis (distinct P&L lines, zero spend/outage overlap, one-time cash reported separately on top of recurring annual P&L).
- **Step 12.2 — Page 11a (`11a_role_profile.html`):** Display all active lever badges per agent (1–4 chips) and the per-lever ₹ breakdown in each agent card and in "How the four numbers are built".
- **Step 12.3 — Live Deck & Appendix Pages:** Sync official titles and live Wave 2 numbers across Pages `06`, `11`, `12` (`11b`), `20` (`18b`), `21` (`19`), `22` (`20`), `A5`, and `A6`.
- **Step 12.4 — Docs Sync:** Update `v2/VALUE_METHOD.md`, `v2/STORY.md`, and `USER_FEEDBACK_LOG.md`.
- **Validation Gate 12 (Visual, Console & Cross-Page Audit):**
  - Zero console errors across all 22 main pages, 8 appendix pages, and all 15 role drill-downs (`R01`–`R15`).
  - Headless Chrome screenshots (`1640×940`, light & dark) for Pages `02`, `06`, `11` (priority + value), `11a` (3 multi-lever roles), `12`, `20`, `21`, `A5`, `A6` — visually inspected for zero clipping, contrast issues, or label collisions.
  - **No `git commit` or `git push`** without explicit user instruction.
