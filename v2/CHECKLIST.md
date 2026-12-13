# CHECKLIST.md — Hindalco Workforce, Workflows & Six-Decision Value Refinement

> Live tracker for `REFINEMENT_PLAN.md` and `DECISION_VALUE_PLAN.md`.
> Last updated: 13 Dec 2026 (Wave 2.5 complete).

## Phase 1 — Industry-Standard Persona Roster & Exact Job Titles
- [x] **1.1** Research industry-standard procurement & metals-operations role taxonomies (CIPS, ISM, APQC, metals/aluminium/copper orgs, Hindalco/Novelis public titles).
- [x] **1.2** Map every role to decisions D1–D6, Hindalco BUs (Novelis, India Copper, India Aluminium), seats, seniority, and approver.
- [x] **1.3** Write `v2/persona_research/PERSONA_ROSTER.md` with exact employee job titles and sources.
- [x] **GATE 1:** User approves the persona roster and exact job titles.

## Phase 2 — Decision-Pool & Benchmark Sourcing (D1–D6)
- [x] **2.1** Map every filed spend pool in `v2/data/hindalco_value_estate.md` to D1–D6 with zero overlap.
- [x] **2.2** Source decision-quality improvement benchmarks per decision (label `[filed]`, `[primary read]`, `[unverified]`, `[assumption]`).
- [x] **2.3** Write `v2/data/decision_benchmarks.md` with Base and Low rates.
- [x] **GATE 2:** Source & zero-overlap check passed.

## Phase 3 — Deep Persona, Workflow & Agent Research
- [x] **3.1** Update `PERSONA_RESEARCH_BRIEF.md` (exact job titles, D1–D6 tags on all 15 workflows & 6–7 agents, upstream decision coverage, new benchmark anchors).
- [x] **3.2a** Research Batch A — D1 Commodities & Metal personas.
- [x] **3.2b** Research Batch B — D4 Category, Capex & Spares personas.
- [x] **3.2c** Research Batch C — D2/D3/D5 Treasury, Supplier Risk/ESG & Logistics personas.
- [x] **3.2d** Research Batch D — D6 Site Contracts/Bills & Plant/Mine interface personas.
- [x] **3.3** Run Red-Team Critic across all dossiers; fix in place; write `v2/persona_research/REDTEAM_LOG.md`.
- [x] **3.4** Assign/generate portraits for any newly added personas (if roster > 15).

## Phase 4 — Extraction, Value Model & CFO Audit
- [x] **4.1** Regenerate `v2/data/hindalco_research.js` with `decision` (`D1`–`D6`) tags and exact job titles; pass node schema check.
- [x] **4.2** Update `v2/data/hindalco_value_model.js` (totals by lever AND by decision D1–D6; Base & Low cases; Productivity capped at workflow hours on Productivity agents only; cash kept separate).
- [x] **4.3** Run CFO-side critic audit (double counting D1/D4 vs D6, hand arithmetic check, plausibility vs ₹2,352 cr, cash separation).
- [x] **4.4** Apply CFO fixes and update `v2/VALUE_METHOD.md`.
- [x] **GATE 3:** User signs off audited Base & Low totals (by Decision and by Lever) and quick-win selection.

## Phase 5 — Wire into the 22-Page Deck
- [x] **5.1** Update `v2/data/hindalco_matrix.js` and `v2/data/hindalco_dossier.js` for D1–D6 tags and audited values.
- [x] **5.2** Update `pages/06_six_decisions.html` — show live modelled ₹ per decision.
- [x] **5.3** Update `pages/11_persona_map.html` — add By-Decision filter/summary, live ₹ strip, green Value Map, updated job titles.
- [x] **5.4** Update `pages/11a_role_profile.html` — decisions owned, exact titles, audited ₹, formulas, low case, cash note; clean jargon.
- [x] **5.5** Verify `pages/11b_value_proof.html` (page 12) auto-updates counts and ₹ total.
- [x] **5.6** Update `pages/18b_priorities.html` (page 20) — 2×2 impact axis driven by modelled ₹; align quick wins across pages 20, 21 (`19_100_days.html`), 22 (`20_ask.html`) and appendix A6 (`a6_agent_catalogue.html`).
- [x] **5.7** Update appendix A5 (`a5_how_numbers_built.html`) — reconciliation to ₹2,352 cr, Base/Low table, benchmark sources.
- [x] **5.8** Update `v2/STORY.md` and `USER_FEEDBACK_LOG.md`.

## Phase 6 — QA & Sign-Off
- [x] **6.1** Node reconciliation check: roles = agents = levers = decisions (D1–D6 + Productivity) = estate total.
- [x] **6.2** Zero browser console errors across modified pages.
- [x] **6.3** Headless Chrome screenshots (1640×940, light + dark) for pages 06, 11 (priority + value), 11a (3 roles), 12, 20, 21, A5.
- [ ] **6.4** User review of finished deck.
- [ ] **6.5** Commit & push **only after explicit user instruction**.

---

# WAVE 2 — Official Hindalco Role Verification & Genuine Multi-Lever Research (13 Dec 2026)

## Phase 7 — Official Hindalco / Novelis / ABG Role Title Verification
- [x] **7.1** Research official Hindalco Industries, Novelis, and Aditya Birla Group job titles (careers postings, LinkedIn, FY26 IAR, Novelis 10-K) across all 15 roles (`R01`–`R15`).
- [x] **7.2** Classify every role (`[verified — Hindalco/Novelis title]`, `[industry-standard — closest ABG/metals equivalent]`, or `[rename required]`) and update `v2/persona_research/PERSONA_ROSTER.md`.
- [x] **GATE 7 (Validation & User Sign-Off):** User approves verified official role titles before dossier research begins (1 rename: R10 -> Responsible Sourcing & CBAM Compliance Manager).

## Phase 8 — Multi-Lever Governance, Spend Pools & Plant Outage Pools
- [x] **8.1** Define symmetric 4-lever schema (`Productivity`, `Uptime`, `Integrity`, `Recovery`; 1, 2, 3, or rarely 4 levers per agent) and 4-line P&L orthogonality rules.
- [x] **8.2** Add explicit single-owned **Plant Uptime Pools** with physical annual ceilings (India Al smelters, Dahej Cu smelter, Novelis mills, captive mines) to `v2/data/decision_benchmarks.md`.
- [x] **GATE 8 (Validation):** 100% of spend sub-pools (`D1a`–`D6d`) and plant-outage pools pass zero-overlap, ceiling, and provenance-label checks.

## Phase 9 — Deep Hindalco-Specific Multi-Lever Research (15 Dossiers / 97 Agents)
- [x] **9.1** Update `PERSONA_RESEARCH_BRIEF.md` for Wave 2 (4-Lever Assessment Table per agent; explicit YES formula or NO ₹0 rationale; remove `prodShare` / single-lever rule).
- [x] **9.2a** Research Batch A — D1 Commodities & Metal (`R02`, `R03`, `R04`).
- [x] **9.2b** Research Batch B — D4 Category, Capex & Spares (`R01`, `R05`, `R07`, `R12`).
- [x] **9.2c** Research Batch C — D2/D3/D5 Treasury, Risk/ESG & Logistics (`R08`, `R09`, `R10`).
- [x] **9.2d** Research Batch D — D6 Site Contracts/Bills & Plant/Mine Operations (`R06`, `R11`, `R13`, `R14`, `R15`).
- [x] **GATE 9 (Validation):** All 97 agents have complete 4-lever assessments; 4-lever agents genuinely rare (0%); zero unlabelled sources or vendor brand leaks.

## Phase 10 — Independent Red-Team & Hostile CFO Scrutiny Audit
- [x] **10.1** Red-Team Critic audits all 15 dossiers for spend/outage overlap, lever-padding, official-title consistency, and realistic hours (`<900 h/seat/yr`); log appended to `REDTEAM_LOG.md`.
- [x] **10.2** Hostile CFO Critic hand-checks 20+ multi-lever agents, verifies blended capture rates vs. industry ceilings, verifies total Uptime hours vs. 48-plant baseline, and reconciles Base/Low totals to Page 03's **1% = ₹2,352 cr**.
- [x] **GATE 10 (Validation & User CFO Sign-Off):** Passed — Audited Wave 2 totals: **₹548.37 cr Low (23.3% of 1%) / ₹1,002.51 cr Base (42.6% of 1%)** (58×1L, 36×2L, 3×3L, 0×4L; 0 overlaps; 10 hygiene fixes applied).

## Phase 11 — Upgrade Data Engine & Live Adapters
- [x] **11.1** Regenerate `v2/data/hindalco_research.js` with verified official titles and multi-lever `agent.levers`.
- [x] **11.2** Upgrade `v2/data/hindalco_value_model.js` (remove `prodShare` cap; symmetric multi-lever aggregation; Base/Low toggle; separate Cash memo).
- [x] **11.3** Update `v2/data/hindalco_matrix.js`, `v2/data/hindalco_dossier.js`, and `v2/data/hindalco_roles.js` for multi-lever badges, official R10 title, and synced portfolio totals.
- [x] **GATE 11 (Validation):** Automated Node parity suite passed — 34/34 checks (`MAX_DIFF = ₹0.000000 cr`, Base ₹1,002.51 cr / Low ₹548.37 cr, 58×1L / 36×2L / 3×3L / 0×4L).

## Phase 12 — Update Deck Pages, Docs & Full Visual/Functional QA
- [x] **12.1** Update `pages/02_value_levers.html` footer to true multi-lever thesis.
- [x] **12.2** Update `pages/11a_role_profile.html` to show all active lever badges and per-lever ₹ breakdown per agent.
- [x] **12.3** Verify live numbers & official titles across Pages `06`, `11`, `12`, `20`, `21`, `22`, `A5`, `A6`.
- [x] **12.4** Sync `v2/VALUE_METHOD.md`, `v2/STORY.md`, and `USER_FEEDBACK_LOG.md`.
- [x] **GATE 12 (Validation):** Passed — 0 stale Wave 1 strings, 0 browser console errors across 12 routes, headless Chrome `1640×940` light & dark screenshots inspected (`02`, `06`, `11`, `11a` R02/R03/R10, `12`, `20`, `A5`).
- [x] **12.5** Commit & push (`hindalco procurement narrative v1`) after explicit user instruction.

---

# WAVE 2.5 — Unfrozen Orthogonal Integrity & Recovery Pools + Hostile CFO Audit (13 Dec 2026)

- [x] **Step 1–2 (Pools & Dossiers):** Unfroze 7 orthogonal Integrity/Recovery pools (`D1c-mix`, `D1f`, `D6e`, `D6f`, `D6g`, `D6h`, `D6i`) across 6 roles (`R01`, `R02`, `R03`, `R08`, `R11`, `R12`) and aligned `R11 A03` (`Consumption Norm Watch`) `D6 → D1`; documented 4 explicit rejections (`+₹0 cr`: `D1e` alloy sweetening, unsplit energy tariffs, ~97% LME pass-through copper cathodes/anodes, speculative roll-timing `D2c`).
- [x] **Step 3 (Hostile CFO Scrutiny Audit):** Applied 4 surgical trims (`-₹13.24 cr Low / -₹31.97 cr Base` → audited `+₹35.34 cr Low / +₹76.19 cr Base`, 100% Recurring P&L, ₹0 Capex): `D6g` India Standalone only (`₹1,104 cr`), `D1c-mix` exact `m/(1+m)` discount math, `D1f` stripped of `₹5,750 cr` thermal coal (zero digital-twin overlap), `D6e` recalibrated to `₹40,000 cr` 3P scrap.
- [x] **Step 4 (Data Engine & Parity):** Regenerated `hindalco_research.js`, synced `hindalco_value_model.js`, `hindalco_matrix.js`, `hindalco_dossier.js`, `hindalco_roles.js`. Automated Node parity suite passed **56/56 checks (`MAX_DIFF = ₹0.000000 cr`)**: **₹1,078.7 cr/yr Base** (`₹1,079 Cr` int; 45.9% of 1% sensitivity; 0.46% of spend; `₹840.7 cr` recurring P&L [2.21% EBITDA] + `₹36.8 cr` capacity + `₹201.2 cr` Capex; 86.2% upstream `D1–D5`) / **₹583.7 cr/yr Low** (`₹584 Cr` int; 24.8% of 1%); levers `₹37 + ₹85 + ₹616 + ₹341 = ₹1,079 Cr`; mix `52×1L · 40×2L · 5×3L · 0×4L`; 4 Quick Wins (`#7`, `#12`, `#8`, `#1`) = `₹582.7 cr/yr` (`~₹583 cr/yr`, 54.0% Base / `₹314.2 cr`, 53.8% Low); 11 role-specific agents = `₹12.6 cr Base / ₹8.3 cr Low`.
- [x] **Step 5 (Deck Sync, Docs & QA):** Synced all HTML static fallbacks, speaker notes, and A5 CFO audit/rejection documentation (`06`, `11`, `11a`, `11b`, `18b`, `19`, `20`, `a5`, `a6`), updated `VALUE_METHOD.md`, `STORY.md`, and `CHECKLIST.md`, verified **0 stale Wave 1/2 totals**, **0 browser console errors**, and visually inspected `1640×940` screenshots (`wave25/`).
- [x] **Step 6:** Commit & push (`hindalco procurement narrative v1`) + GitHub Pages deploy + `relevant_links.md` after explicit user instruction.

---

## Carried-over open items (to resolve during Phase 5/6)
- [x] Quick-win swap applied per CFO audit: #8 Spares de-duplicator (₹119 cr) IN, #5 Carbon-proof collector (₹17 cr) moved to Strategic EU compliance track.
- [ ] Page 15: keep or remove Anthropic/Claude mention in Model Garden?
- [ ] Pages 14, 18, 22: confirm "India regions Mumbai/Delhi" and "What Google Cloud brings" commitments.
- [ ] Page 19 (`18_why_google.html`): verify six-layer AI stack video plays in a real browser.
- [ ] Appendix A4: verify or remove "AI data centres ~6× copper" (`[unverified]`).
