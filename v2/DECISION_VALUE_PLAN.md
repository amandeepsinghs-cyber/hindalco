# DECISION_VALUE_PLAN.md — six buying decisions as the spine of personas, workflows, agents and value

> Status: REFINED PLAN (12 Dec 2026). Companion files: `REFINEMENT_PLAN.md` (exact build steps) and `CHECKLIST.md` (execution tracker).
> Rule: every ₹ figure is a **modelled estimate, to be validated in discovery** (McKinsey + Hindalco), never "savings".

## 1. The problem we are fixing
- Page 06 states the core thesis: **>85% of procurement value sits in five upstream buying decisions** (01–05), and only decision 06 is post-invoice checking.
- Today, the workforce map (page 11), role profiles (page 11a) and value model (`data/hindalco_value_model.js`) do **not** use the six decisions.
- Worse, the first research pass treated most agents as **error-catchers** (leakage × α×β of 0.10–0.15) and barely priced decision quality on Hindalco's big spend pools.
- Result: ≈ ₹143 cr/yr (0.06% of ₹2,35,198 cr bought) next to page 03's "1% better buying = ₹2,352 cr". That gap undercuts the pitch.

## 2. What changes in this refinement
1. **Industry-standard personas with real job titles.** Validate and, if needed, expand or rename the role roster using recognised procurement and metals-industry sources (CIPS Global Standard, ISM Mastery Model, APQC Process Classification Framework, Gartner/McKinsey metals procurement orgs, Hindalco/Novelis public job postings and annual report). Every persona must carry the **exact job title** an employee in a metals company holds (e.g., *Commodity Buyer — Thermal Coal*, *Scrap & Metal Procurement Manager*, *Copper Concentrate Commercial & Settlement Manager*, *Capital Projects Sourcing Manager*, *MRO Inventory & Spares Planner*), not a generic deck label.
2. **Six decisions (D1–D6) as the organising spine.** Every persona, every workflow (15 per role) and every agent maps cleanly to one primary buying decision (D1–D6). Roles are checked for **decision-making workflows** (when to buy, how much to hedge, what fair cost is, which supplier/route to pick), not just post-facto checks.
3. **Deep research on the agents to build per persona.** For each role, research the real, high-value agentic workflows across D1–D6 (what external market feeds, contracts, plant signals and ERP tables it combines; what decision pack it prepares; where the named human decides).
4. **Impact sized to Hindalco's real scale.** Every decision's value is anchored to Hindalco's filed spend pools (`data/hindalco_value_estate.md`) and reconciled to page 03's ₹2,352 cr (1% sensitivity):

| Decision | Filed Hindalco pool | What decision-quality agents improve | Lever mapping | Today (₹ cr) | Target band (illustrative, pre-sourcing) |
|---|---|---|---|---|---|
| **D1 · Purchasing & timing** | ₹1,89,642 cr raw materials (Novelis metal/scrap ~₹1.16L cr, copper conc. ₹54,214 cr, coal ₹5,750 cr) | Timing, lot/cargo selection, alloy/scrap mix, bid ceilings | Recovery + Integrity | ≈ 26 | ₹250–350 cr |
| **D2 · Hedging & price risk** | ₹2,088 cr FY26 derivative fair-value loss; LME/QP/FX exposure | Hedge-to-physical alignment, QP roll timing, basis/premium protection | Integrity + Recovery | ≈ 1 | ₹40–80 cr |
| **D3 · Supplier risk & carbon** | 26,881 tier-1 suppliers; 10 Novelis EU plants; 45% India spend via 27 traders | Disruption early warning, alternate-source slates, verified supplier carbon data | Uptime + Integrity | ≈ 5 | ₹30–60 cr |
| **D4 · Sourcing, projects & spares** | ₹31,619 cr FY26 capex (~$10B pipeline); ₹27,060 cr services/MRO/repairs | Bottom-up should-cost, bid levelling, scope-gap removal, cross-plant spares & category benchmarks | Recovery + Uptime + Integrity | ≈ 48 | ₹300–450 cr |
| **D5 · Logistics & working capital** | ₹6,217 cr freight; ₹75,517 cr inventory (₹15,022 cr in transit) | Route/mode choice, rake/port scheduling, demurrage prevention; *inventory & LC shown as cash only* | Uptime + Recovery (+ Cash) | ≈ 5 | ₹40–70 cr (+ cash) |
| **D6 · Contract & bill execution** | ₹54,214 cr copper settlements; 40,765 contract workers; EPC & site bills | Clause-level bill, measurement, assay, grade & variation verification | Integrity | ≈ 46 | ₹60–100 cr |
| **Workforce capacity (across D1–D6)** | 474+ seats across the mapped roles | Freed hours on Productivity-only agents (`seats × saved h × ₹2,222 × seniority`) | Productivity | ≈ 26 | ₹30–60 cr |
| **Total (modelled estimate)** | **₹2,35,198 cr bought** | | **All four levers** | **≈ 143 cr** | **≈ ₹750–1,100 cr/yr (≈ 0.32–0.47% of spend)** |

> **Why ≈ 0.3–0.5% of spend works:** page 03 shows what 1% better buying is worth (₹2,352 cr). The value map shows the third to half of that 1% that agents across these roles can credibly address, with McKinsey + Hindalco discovery validating the true baselines.

## 3. Non-negotiable guardrails (updated for Wave 2, 13 Dec 2026)
1. **No invented facts or unsourced benchmarks.** Every spend pool and asset-hour rate comes from a read primary filing (`hindalco_value_estate.md`). Every decision-quality improvement rate comes from a named source (McKinsey, BCG, Bain, Gartner, CIPS, Hackett, CAPS Research, industry studies); anything taken from a search summary without opening the primary report is labelled `[unverified — search summary]`.
2. **Official Hindalco / Novelis / ABG role titles verified.** Every role in `PERSONA_ROSTER.md` is checked against public Hindalco, Novelis, and Aditya Birla Group job titles and filings before Wave 2 research runs.
3. **Symmetric multi-lever per agent, single owner per value pool.** An agent may legitimately create value across **1, 2, 3, or (rarely) 4** levers (`Productivity`, `Uptime`, `Integrity`, `Recovery`) where each lever sits on a **distinct P&L line** (SG&A capacity vs. plant contribution margin vs. COGS/Capex leakage vs. gross margin recovery). No spend sub-pool (`D1a`–`D6d`) and no plant-outage pool is ever counted twice across agents; zero lever-padding.
4. **Working capital and finance costs stay in cash.** Reported separately on top of recurring annual P&L; never added to the P&L total.
5. **Productivity stays honest.** Capped at actual agent-touched workflow hours (`<900 h/seat/yr`) across all agents that genuinely free team time, priced at ₹2,222/h × seniority, and labelled *"capacity freed, not cash"*.
6. **Every agent stops at a named Hindalco approver.** No autonomous ERP posting or live bidding.
7. **Zero commits or pushes without explicit user instruction.**
