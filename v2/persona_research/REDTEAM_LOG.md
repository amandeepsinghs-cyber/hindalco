# REDTEAM_LOG.md — Phase 3.3 Red-Team Audit Report (`R01`–`R15`)

> **Date:** 12 Dec 2026 · **Scope:** All 15 upgraded Hindalco persona dossiers (`v2/persona_research/R01`–`R15_*.md`)  
> **Authoritative references:** `PERSONA_ROSTER.md`, `v2/data/decision_benchmarks.md`, `v2/data/hindalco_value_estate.md`, `v2/VALUE_METHOD.md`  
> **Core rule:** Every ₹ figure is a **modelled estimate, to be validated in discovery** (McKinsey + Hindalco), never "savings".

---

## 1. Executive Verdict (BLUF)

**PASS — All 15 dossiers (`R01`–`R15`, 97 agents, 225 operational actions, 474 seats) pass every Phase 3.3 red-team check after 52 surgical in-place hygiene and structure fixes across 12 files.**

- **Exact zero-double-counting reconciliation:** Total owned non-Productivity value across all 15 dossiers equals **₹935.0 cr/yr Base** (**₹733.8 cr P&L + ₹201.2 cr Capex**) and **₹491.3 cr/yr Low** — **₹0.0 cr variance** against `decision_benchmarks.md` §1 and §5. Every deferred agent explicitly books `₹0` and names its owning role (`Counted in RXX`).
- **Cash strictly outside P&L:** `D5c` working-capital and trade-finance effects (**₹119 cr** spares stock in R07 + **₹160–265 cr** in-transit buffer in R08 = **₹279–384 cr one-off**, plus **₹5–12 cr/yr** LC/SCF spread in R09) sit strictly in Cash memos and are never added to P&L levers.
- **Hours & Productivity discipline:** Every role sits within the `≤ 900 h/seat/yr` touched-hours cap (highest: R07 at `894 h/seat`), carries a verified `Productivity basis` block with arithmetically consistent `Seats`, `Seniority`, `Touched before → after`, `Saved/seat`, and `prodShare`, and excludes non-Productivity agent hours from `prodShare`.
- **Clean hygiene:** Zero PSU / SAP / GeM / CVC / ONGC / NMDC / L1 leftovers, zero non-Google vendor brand names outside Incumbent Stack tables, zero research-process meta-commentary or draft tags, and 100% of published external benchmarks tagged `[unverified — search summary]` or `[assumption]`.

---

## 2. Phase 3.3 Fixes Applied In Place (52 Edits Across 12 Dossiers)

| Category | Count | Files Modified | Exact Defect Fixed |
|---|---:|---|---|
| **1. Research-process meta-commentary removed** | 29 | `R01`, `R02`, `R03`, `R04`, `R05`, `R07`, `R08`, `R09`, `R10`, `R11`, `R12` | Stripped internal template/phase labels (`PERSONA_TEMPLATE v3/v4`, `PERSONA_RESEARCH_BRIEF_V2.md`, `Phase 3 Six-Decision upgrade`, `Phase 3 Batch C researcher`, `(test 3)`), migration parentheticals (`previous deck label: ...`, `upgraded from ... per PERSONA_ROSTER.md`, `unchanged`), and `VALUE_METHOD.md review change #5` note. |
| **2. Internal draft-file citations cleaned** | 14 | `R02`, `R03`, `R04` | Replaced leftover `[DRAFT-R02]`, `[DRAFT-R03]`, and `[DRAFT-R04]` tags in headline and action lines with plain `inferred` provenance tags. |
| **3. Incumbent Stack heading standardisation** | 4 | `R08`, `R09`, `R10`, `R11` | Promoted bold `**Incumbent stack**` lines in R08–R10 and `### Incumbent stack (test 3)` in R11 to canonical `### Incumbent stack (vendor names allowed only here)` so vendor brand containment is unambiguously bounded and machine-parseable. |
| **4. Single-Decision & explicit-₹0 clarity** | 4 | `R08`, `R13` | Cleaned R13 Agent 1 Decision column from dual `D6 *(feeds D1)*` to strictly single `D6` (retaining D1 handoff in notes); added explicit `₹0 non-Prod` notation to R08 Agents 4.5 & 4.6 (`D5a` owns freight/demurrage in R08). |
| **5. Automated verification checks** | 0 defects found | All 15 (`R01`–`R15`) | Confirmed 15/15 exact H1 titles matching `PERSONA_ROSTER.md`, 225/225 actions ≤ 48 chars with valid `D1`–`D6`, `B1`/`B2`/`B3`, friction, and real agent mapping, 97/97 agents with full `Reads`/`Does`/`Returns`/`Stops at` + workload units, 15/15 Productivity arithmetic tables exact, and 0 untagged consulting benchmarks. |

*Files requiring zero edits (already clean on all 6 criteria): `R06`, `R14`, `R15`.*

---

## 3. Verified 15-Role Master Audit Table (`R01`–`R15`)

| ID | Approved Exact Job Title (`PERSONA_ROSTER.md`) | Seats | Sen. | Primary Dec. | B1/B2/B3 | Agents | Touched h/seat (Before → After) | Saved / seat | `prodShare` | Owned Low (₹ cr) | Owned Base (₹ cr) | Sub-Pools Owned | Cash Memo (Outside P&L) | Audit |
|---|---|---:|---:|---|---|---:|---|---:|---:|---:|---:|---|---|---|
| **R01** | Strategic Category Manager | 20 | 1.0 | D4 | 10/3/2 | 7 | 840 → 236 | 604 | 55.5% | 73.0 | **142.7** | `D1d`, `D4c-i`, `D4d` | — | PASS |
| **R02** | Commodity Buyer — Thermal Coal & Fuel | 8 | 1.0 | D1 | 10/2/3 | 6 | 412 → 127 | 285 | 42.0% | 17.5 | **35.7** | `D1c`, `D6d-coal` | — | PASS |
| **R03** | Metal & Scrap Procurement Manager | 24 | 1.0 | D1 | 9/3/3 | 6 | 394 → 118 | 276 | 67.6% | 113.3 | **212.5** | `D1a`, `D2b` | — | PASS |
| **R04** | Copper Concentrate Commercial Manager | 6 | 1.0 | D1 | 9/3/3 | 6 | 473 → 114 | 360 | 26.3% | 39.3 | **81.3** | `D1b`, `D6a` | — | PASS |
| **R05** | Capital Projects Procurement Manager | 12 | 1.0 | D4 | 10/2/3 | 7 | 846 → 234 | 612 | 69.0% | 99.0 | **176.0** | `D4a` *(Capex)* | — | PASS |
| **R06** | Site Commercial & Contracts Manager | 50 | 1.0 | D6 | 10/2/3 | 7 | 480 → 168 | 312 | 52.4% | 18.2 | **40.2** | `D6b-plant`, `D6c` *(Capex)* | — | PASS |
| **R07** | MRO & Spares Inventory Planner | 90 | 0.6 | D4 | 10/3/2 | 7 | 894 → 185 | 708 | 51.4% | 50.6 | **94.9** | `D4b` | ₹119 cr one-off (`D5c`) | PASS |
| **R08** | Inbound Logistics & Port Operations Manager | 50 | 0.6 | D5 | 9/3/3 | 7 | 328 → 80 | 248 | 58.3% | 31.4 | **64.1** | `D5a`, `D5b` | ₹160–265 cr one-off (`D5c`) | PASS |
| **R09** | Commodity Risk & Trade Finance Manager | 20 | 1.0 | D2 | 10/3/2 | 7 | 197 → 48 | 149 | 93.9% | 10.8 | **20.3** | `D2a` | ₹5–12 cr/yr (`D5c`) | PASS |
| **R10** | Supplier ESG & CBAM Compliance Manager | 18 | 1.0 | D3 | 10/3/2 | 6 | 414 → 94 | 320 | 63.5% | 25.3 | **43.3** | `D3a`, `D3b` | — | PASS |
| **R11** | Smelter Process Engineer | 24 | 1.0 | D1 | 9/3/3 | 6 | 131 → 36 | 95 | 100.0% | 0.0 | **0.0** | *Productivity only* | — | PASS |
| **R12** | Reliability & Maintenance Engineer | 60 | 0.6 | D4 | 9/3/3 | 7 | 282 → 76 | 206 | 55.4% | 9.8 | **17.2** | `D4c-ii` | — | PASS |
| **R13** | Assay & Lab Quality Manager | 10 | 1.0 | D6 | 9/3/3 | 6 | 521 → 161 | 360 | 83.3% | 2.7 | **5.8** | `D6d-carbon` | — | PASS |
| **R14** | Captive Mine Manager | 34 | 0.6 | D1 | 9/3/3 | 6 | 376 → 91 | 285 | 70.5% | 0.4 | **1.0** | `D6b-mine` | — | PASS |
| **R15** | Plant Head | 48 | 1.5 | D6 | 9/3/3 | 6 | 856 → 293 | 563 | 100.0% | 0.0 | **0.0** | *Productivity only* | — | PASS |
| **Total** | **15 Roles** | **474** | — | **D1–D6** | **142/41/42** | **97** | **All ≤ 900 h/seat** | — | — | **491.3** | **935.0** | **All 19 sub-pools single-booked** | **₹279–384 cr one-off + ₹5–12 cr/yr** | **PASS** |

*Note on Productivity capacity freed:* Applying `VALUE_METHOD.md`'s exact formula (`seats × savedPerSeat × prodShare × ₹2,222 × seniority`) across the 15 dossiers yields **₹24.53 cr/yr** at the current 474-seat assumption (capacity freed, not cash — reconciled to `decision_benchmarks.md` §4's `₹26.0 cr` Low / `₹35.0 cr` Base Productivity band as seats/scope are confirmed in discovery).

---

## 4. Six-Decision (`D1`–`D6`) Reconciliation to `decision_benchmarks.md`

| Decision | Owning Dossiers | Dossier Low (₹ cr) | Benchmark Low (₹ cr) | Dossier Base (₹ cr) | Benchmark Base (₹ cr) | Variance | P&L vs. Capex (Base) |
|---|---|---:|---:|---:|---:|---:|---|
| **D1 · Purchasing & timing** | R03 (`D1a`), R04 (`D1b`), R02 (`D1c`), R01 (`D1d`) | 145.7 | 145.7 | **281.0** | 281.0 | 0.0 | ₹281.0 cr P&L |
| **D2 · Hedging & price risk** | R09 (`D2a`), R03 (`D2b`) | 31.3 | 31.3 | **58.8** | 58.8 | 0.0 | ₹58.8 cr P&L |
| **D3 · Supplier risk & carbon rules** | R10 (`D3a`, `D3b`) | 25.3 | 25.3 | **43.3** | 43.3 | 0.0 | ₹43.3 cr P&L |
| **D4 · Sourcing, projects & spares** | R05 (`D4a`), R07 (`D4b`), R01 (`D4c-i`, `D4d`), R12 (`D4c-ii`) | 219.8 | 219.8 | **404.5** | 404.5 | 0.0 | ₹228.5 cr P&L / ₹176.0 cr Capex |
| **D5 · Logistics & working capital** | R08 (`D5a`, `D5b`) *(+ Cash `D5c` in R07/R08/R09)* | 31.4 | 31.4 | **64.1** | 64.1 | 0.0 | ₹64.1 cr P&L *(Cash outside)* |
| **D6 · Contract & bill execution** | R04 (`D6a`), R06 (`D6b-plant`, `D6c`), R14 (`D6b-mine`), R02 (`D6d-coal`), R13 (`D6d-carbon`) | 37.8 | 37.8 | **83.3** | 83.3 | 0.0 | ₹58.1 cr P&L / ₹25.2 cr Capex |
| **Total Non-Productivity (`D1`–`D6`)** | **15 Roles (0 double-counted)** | **491.3** | **491.3** | **935.0** | **935.0** | **0.0** | **₹733.8 cr P&L / ₹201.2 cr Capex** |

---

## 5. Remaining Flags for Phase 4 (Deck Build) & Discovery

No blocking defects remain in `v2/persona_research/`. Flagged items for downstream deck integration and Hindalco discovery:

1. **Productivity figure alignment in `hindalco_value_model.js` (Phase 4):** The 15 dossiers' verified `Productivity basis` tables compute **₹24.53 cr/yr** at 474 seats (reflecting the shift of high-hour Integrity/Recovery/Uptime agents out of `prodShare`), vs. `decision_benchmarks.md` §1's `₹26.0 cr` Low / `₹35.0 cr` Base placeholder band. When rebuilding `v2/data/hindalco_research.js` and `v2/data/hindalco_value_model.js`, ensure the deck prints the exact engine output (`₹24.5 cr` or updated discovery seats) transparently.
2. **Roles near the 900 h/seat cap (discovery validation):** `R07` (`894 h/seat`), `R15` (`856 h/seat`), `R05` (`846 h/seat`), and `R01` (`840 h/seat`) are within the 900 h/seat ceiling but tight; confirm actual seat counts and annual event/approval volumes in discovery.
3. **Unverified external benchmarks (external-release gate):** All consulting benchmarks (McKinsey, BCG, Bain, Gartner, Hackett Group) and legal/regulatory summaries (OSH Code 2020/Rules 2026, EU CBAM Reg. 2023/956, ISO/CIPS/ISM/ASCM standards) are explicitly tagged `[unverified — search summary]` or `[unverified — not opened]`; replace with Hindalco discovery baselines or opened primary reports before external publication.
4. **Key discovery-validation pools:** Novelis scrap charge-mix software overlap (`D1a`, R03), Novelis LMP pass-through share (`D2b`, R03), EPCM consultant bid-levelling overlap (`D4a`, R05), non-EU CBAM import tonnes (`D3b`, R10), and actual historical spares/feed outage hours (`D4c-ii` R12, `D5b` R08, `D3a` R10).
5. **Dossier filenames:** Original filenames (`R01_Strategic_Category_Lead.md`, etc.) were intentionally preserved to avoid breaking existing links; all H1 titles and metadata inside every file use the exact approved titles from `PERSONA_ROSTER.md`.


---

# Wave 2 — Red-Team & Hostile CFO Audit (13 Dec 2026)

> **Scope:** Phase 10 (Steps 10.1 Cross-Dossier Red-Team Audit + 10.2 Hostile CFO Scrutiny Audit) across all 15 Wave 2 dossiers (`R01`–`R15`), 97 agents, 225 operational actions, 474 seats.  
> **Authoritative references:** `PERSONA_ROSTER.md`, `v2/data/decision_benchmarks.md` (§§1–8), `v2/data/hindalco_value_estate.md`.  
> **Core rule:** Every ₹ figure is a **modelled estimate, to be validated in discovery** (McKinsey + Hindalco), never "savings".

## W2-1. Executive Verdict (BLUF)

**GATE 10 PASS — All 15 Wave 2 dossiers (`R01`–`R15`, 97 agents, 225 actions, 474 seats) pass every cross-dossier red-team and hostile CFO check after 10 surgical hygiene edits across 6 files (`R02`, `R06`, `R10`, `R12`, `R14`, `R15`).**

- **Zero Spend Sub-Pool Overlap (`D1a–D6d`):** All 18 non-Uptime spend sub-pools plus `D5c` Cash are single-owned and booked exactly once across the 97 agents, matching `decision_benchmarks.md` §4 within `±₹0.04 cr` rounding across every single sub-pool.
- **Zero Plant Uptime Overlap & Physical Ceiling Compliance (`U1a–U4b`):** All 16 Uptime partitions stay strictly at or below their physical annual ceilings (`U1 ≤ 80 h/smelter`, `U2 ≤ 75 h/smelter`, `U3 ≤ 35 h/plant`, `U4 ≤ 60 h/mine`; total `2,505 asset-h/yr` = `0.55%` of operating hours across 48 plants + 17 mines; `₹84.75 cr Base` = `0.22%` of ₹38,097 cr FY26 EBITDA). `U4` (`R14`) is priced strictly at replacement-feed differential (`₹0.015 cr/h`), never smelter EBITDA.
- **Zero Lever-Padding:** All 3 three-lever agents (`R02 Ag1`, `R03 Ag1`, `R04 Ag3`) and 36 two-lever agents were audited mechanism-by-mechanism under hostile CFO scrutiny; every active secondary lever moves a distinct P&L line with conservative attribution (`15%–35%`). Zero 4-lever agents exist.
- **Productivity Integrity:** `prodShare` is 100% eliminated across all 15 dossiers; all 15 roles sit strictly `<900 h/seat/yr` (highest: `R07` at `894 h/seat` touched, `708.2 h/seat` saved); all 97 Productivity formulas match `saved_hours × ₹2,222 × seniority / 1e7` to `≤₹0.015 cr`; 100% are explicitly labelled **"Capacity freed (not cash)"**.
- **Clean Hygiene & Official Titles:** All 15 H1 titles match `PERSONA_ROSTER.md` (including `R10`: *Responsible Sourcing & CBAM Compliance Manager*), exact 15 actions per role (`225` total), zero `prodShare`/`Wave 2`/`Phase 9`/`D3a`/`D4c-ii`/`D5b` leftovers, and zero non-Google vendor names outside `### Incumbent stack (vendor names allowed only here)`.

---

## W2-2. Audited Wave 2 Estate Totals & Reconciliation to Page 03 (1% = ₹2,352 cr)

### By Value Lever (Exact Sum of 97 Agents)

| Lever | Financial Statement Line | Low (₹ cr/yr) | Base (₹ cr/yr) | % of Base Estate | % of ₹2,35,198 cr Spend (Base) |
|---|---|---:|---:|---:|---:|
| **Productivity** | SG&A / Workforce capacity freed *(not cash)* | 36.79 | **36.79** | 3.7% | 0.016% |
| **Uptime** | Contribution margin protected (`U1a–U4b`) | 52.07 | **84.75** | 8.5% | 0.036% |
| **Integrity** | COGS + Capex leakage/overpayment avoided | 294.24 | **559.87** | 55.8% | 0.238% |
| **Recovery** | Gross margin / scrap mix / NSR / freight uplift | 165.27 | **321.10** | 32.0% | 0.137% |
| **Grand Total (4 Levers)** | **All 97 agents (`R01`–`R15`)** | **548.37** | **1,002.51** | **100.0%** | **0.426%** |
| – *of which Recurring Annual P&L* | *Uptime + P&L Integrity + Recovery* | *399.98* | ***764.52*** | *76.3%* | *0.325% (2.01% of EBITDA)* |
| – *of which Workforce Capacity Freed* | *Productivity (not cash)* | *36.79* | ***36.79*** | *3.7%* | *0.016%* |
| – *of which Capex Avoidance* | *`D4a` (₹176.00 cr) + `D6c` (₹25.20 cr)* | *111.60* | ***201.20*** | *20.1%* | *0.086% (0.64% of FY26 capex)* |
| *Memo: Cash-Only (`D5c`, outside total)* | *`R07` spares + `R08` in-transit + `R09` LC/SCF* | *₹279 cr one-off + ₹5 cr/yr* | *₹384 cr one-off + ₹12 cr/yr* | *—* | *Strictly excluded from P&L total* |

### By Buying Decision (`D1–D6`, Non-Productivity, by Agent Decision Tag)

| Decision | Low (₹ cr/yr) | Base (₹ cr/yr) | % of D1–D6 Base | P&L vs. Capex (Base) |
|---|---:|---:|---:|---|
| **D1 · Purchasing & timing** | 160.96 | **304.15** | 31.5% | 100% P&L |
| **D2 · Hedging & price risk** | 31.34 | **58.83** | 6.1% | 100% P&L |
| **D3 · Supplier risk & carbon rules** | 25.24 | **43.35** | 4.5% | 100% P&L |
| **D4 · Sourcing, projects & spares** | 219.87 | **404.45** | 41.9% | ₹228.45 cr P&L / ₹176.00 cr Capex |
| **D5 · Logistics & working capital** | 31.32 | **64.08** | 6.6% | 100% P&L *(Cash memo outside)* |
| **D6 · Contract & bill execution** | 42.85 | **90.86** | 9.4% | ₹65.66 cr P&L / ₹25.20 cr Capex |
| **Subtotal · Decisions D1–D6** | **511.58** | **965.72** | **100.0%** | **₹764.52 cr P&L / ₹201.20 cr Capex** |
| – *Upstream Decisions (`D1–D5`)* | *468.73 (91.6%)* | ***874.86 (90.6%)*** | *90.6%* | *Confirms Page 06 >85% upstream thesis* |
| **+ Workforce Capacity (`Productivity`)** | **36.79** | **36.79** | — | *Capacity freed (not cash)* |
| **Audited Wave 2 Estate Total** | **548.37** | **1,002.51** | — | **42.6% of Page 03's 1% (₹2,352 cr); 57.4% headroom** |

---

## W2-3. Final Lever-Count Distribution Across All 97 Agents

- **1-lever agents:** **58** (`59.8%`) — pure Productivity desk/governance workflows
- **2-lever agents:** **36** (`37.1%`) — Productivity + one orthogonal P&L/Capex lever (Uptime, Integrity, or Recovery)
- **3-lever agents:** **3** (`3.1%`) — `R02 Ag1` (Coal Auction Bid Sheet: Prod + `U1d` + `D1c`), `R03 Ag1` (Scrap Offer Ranking & Charge-Mix: Prod + `U3d` + `D1a`), `R04 Ag3` (Cargo & NSR Value Ranking: Prod + `U2d` + `D1b`)
- **4-lever agents:** **0** (`0.0%`)

---

## W2-4. Phase 10 Surgical Fixes Applied In Place (10 Edits Across 6 Files)

| File | Edits | Exact Defect Fixed |
|---|---:|---|
| `R02_Coal_and_Fuel_Buyer.md` | 2 | Replaced external rail-system acronym `CRIS` outside the Incumbent Stack table (L82, L272) with generic "rail freight analytics" / "national rail-tracking data". |
| `R06_Site_Contracts_and_Bill_Manager.md` | 1 | Replaced legacy `D4c-ii` deferral code (L50) with `U1b/U2b/U3b`. |
| `R10_Supplier_Risk_ESG_and_Carbon_Lead.md` | 1 | Removed legacy Wave 1 title (`Supplier ESG & CBAM Compliance Manager`) from the Aliases line (L4). |
| `R12_Reliability_and_Maintenance_Engineer.md` | 1 | Removed legacy `*(replaces legacy D4c-ii 1:1)*` parenthetical in §5.3 subtotal row (L317). |
| `R14_Captive_Mine_Manager.md` | 2 | Replaced legacy `D5b` and `D4c-ii` deferral codes (L51, L53) with `U1c/U2c/U3c` and `U1b/U2b/U3b`. |
| `R15_Plant_Head.md` | 3 | Replaced legacy `D4c-ii` and `D5b` references in deferrals table (L44, L46) and discovery Q1 (L354) with `U1b/U2b/U3b` and `U1c/U2c/U3c`. |

---

## W2-5. Hostile CFO Verification & Discovery Watch-Items

1. **Automated + hand-check arithmetic (139 active lever cells across 97 agents):** Zero arithmetic errors (`>₹0.05 cr`). Blended net Base capture rates stay well inside conservative ceilings: Novelis metal/scrap `0.15%` (`D1a`), Copper concentrate combined `D1b + D2a + D6a = 0.19%`, Capex combined `D4a + D6c = 0.64%` of total FY26 capex, Coal combined `D1c + D6d-coal = 0.62%`, Plant R&M/site combined `D4c-i + D6b = 1.33%`, Freight `0.875%` (`D5a`).
2. **Non-blocking discovery watch-items (for Phase 11 deck & Hindalco workshops):**
   - `R12` books Group spares-stockout Uptime (`U1b/U2b/U3b`, incl. Novelis `U3b`), while R12's 60 Productivity seats cover India only (Novelis reliability seats excluded as a conservative Productivity floor — confirm global deployment scope in discovery).
   - `R06` saved hours increased from `312` to `422 h/seat/yr` (`547 → 125 h/seat` touched, safely `<900 h/seat`) with explicit mutually exclusive split between Agents 1–5 and Agent 7; confirm bill-volume and `1.0` vs `0.6` seniority mix in discovery.
   - All external consulting benchmarks remain transparently tagged `[unverified — search summary]` for replacement with Hindalco baselines in discovery.


---

# Wave 2.5 — Hostile CFO Scrutiny Audit (13 Dec 2026)

> **Scope:** Brutal Hostile CFO (Praveen Maheshwari) & McKinsey Senior Partner Scrutiny Audit across all 15 dossiers (`R01`–`R15`), 97 agents, 225 operational actions, 474 seats — stress-testing every one of the 7 newly unfrozen Integrity & Recovery pools (`D1c-mix`, `D1f`, `D6e`, `D6f-1/2`, `D6g`, `D6h`, `D6i`), the `R09 A02` (`D2c`) rejection note, and `v2/data/decision_benchmarks.md` §9.  
> **Authoritative references:** `PERSONA_ROSTER.md`, `v2/data/decision_benchmarks.md` (§§1–9), `v2/data/hindalco_value_estate.md`, `02_spend_structure.md`.  
> **Core rule:** Every ₹ figure is a **modelled estimate, to be validated in discovery** (McKinsey + Hindalco), never "savings".

## W2.5-1. Executive Verdict (BLUF)

**GATE W2.5 PASS — All 15 dossiers (`R01`–`R15`, 97 agents, 225 actions, 474 seats) and `decision_benchmarks.md §9` pass hostile CFO scrutiny with ₹0.00 cr cross-file variance after 4 surgical value trims (`-₹13.24 cr/yr Low / -₹31.97 cr/yr Base`) across `R02`, `R03`, `R11`, and `R12`, plus 2 minor terminology hygiene fixes (`R06`, `R09`).**

- **Why the 4 trims were non-negotiable:** Left unfixed, Step 1/2 had (1) an India-only seat scope vs Group denominator mismatch on `R12 D6g` (`-₹9.44 cr Base`), (2) a textbook markup-vs-discount formula error on `R02 D1c-mix` (`-₹7.18 cr Base`), (3) an operational digital-twin / coal overlap on `R11 D1f` (`-₹10.35 cr Base`), and (4) a pocket-calculator price contradiction on `R03 D6e` (`-₹5.00 cr Base`). Every single vulnerability is now eliminated at the root in both the affected dossiers and `decision_benchmarks.md §9`.
- **Audited Wave 2.5 Estate Total:** **`₹583.71 cr/yr Low | ₹1,078.70 cr/yr Base`** (**`+₹35.34 cr Low / +₹76.19 cr Base`** net audited increment over Wave 2's `₹548.37 / ₹1,002.51 cr`), equal to **`0.459%`** of ₹2,35,198 cr FY26 bought-in spend (`0.357%` recurring P&L-only) and **`45.9%`** of Page 03's 1% sensitivity (`₹2,352 cr`), leaving **`54.1%` (`₹1,273.30 cr`)** unmodelled headroom.
- **Page 06 Upstream Thesis Strengthened:** Upstream pre-invoice decisions (`D1–D5`) rise from `85.3%` pre-audit to **`86.2% Base (₹898.37 cr / ₹1,041.91 cr)`** and **`87.8% Low (₹480.05 cr / ₹546.92 cr)`** — solidly above the `>85%` threshold.

---

## W2.5-2. Hostile CFO Attack Matrix — Pool-by-Pool Rulings & Trims Applied

| Pool / Item | Role & Agent | Pre-Audit (Low / Base, ₹ cr) | Hostile CFO Attack & Mathematical Finding | Verdict & Audited Final (Low / Base, ₹ cr) | Base Delta (₹ cr) |
|---|---|---:|---|---|---:|
| **`D6g`** *(OEM rotable warranty)* | **R12 A05** | `5.70 / 13.30` | **SCOPE FOLD:** `PERSONA_ROSTER.md` L36 explicitly scopes R12 as **India-only (`60` seats across ~15 large India sites; Novelis excluded)**, and Agent 5 runs `1,200/yr` India rotable repairs. Sizing `D6g` on `₹3,800 cr` Consolidated Group (`40%` of `₹9,477 cr`, 71% Novelis) violates seat scope. **Fix:** Trim strictly to filed **India Standalone** base: `₹943 cr` Stores & Spares + `₹1,817 cr` Machinery R&M = `₹2,760 cr` (`IAR Std Note 24 p.815`) × `40%` = **`₹1,104 cr`** (`~₹26 lakh/site/yr` across ~15 large India sites). Park Novelis (`+₹9.44 cr`) as Discovery Upside. | **TRIMMED** → **`1.66 / 3.86`** (`1,104 × 1.00%/1.75% × 15%/20%`) | **`-9.44`** |
| **`D1c-mix`** *(Coal source-mix & monsoon)* | **R02 A02** | `9.20 / 21.56` | **ARITHMETIC BUG:** Old formula multiplied `40%/50%` (e-auction *premium* over linkage, i.e., `1.40×–1.50×` linkage) directly onto e-auction spend shifted (`2%/3% × ₹5,750 cr`). Shifting ₹1 of e-auction spend at `1.40×–1.50×` back to linkage (`1.00×`) saves **`m/(1+m)` = `40/140 = 28.57%`** (Low) and **`50/150 = 33.33%`** (Base) — NOT `40%–50%`! Old math overstated savings by 40%–50%. **Fix:** Apply exact `40/140` & `50/150` discount conversion. Second-order reduction on `D1c` (`<₹0.65 cr`) is offset by `D1c`'s volume-share `₹1,765 cr` understating true e-auction spend share. | **TRIMMED** → **`6.57 / 14.38`** (`5,750 × 2%/3% × [40/140, 50/150] × 20%/25%`) | **`-7.18`** |
| **`D1f`** *(Within-spec lot reactivity)* | **R11 A03** | `6.53 / 15.66` | **DIGITAL-TWIN & COAL OVERLAP:** Putting `₹5,750 cr` India coal into `R11`'s `₹8,700 cr` base (1) overlaps Hindalco's existing **Aditya/Hirakud/Mahan digital twins** (`IAR pp.85–88`) on potline kWh/t power (where anode drop is only ~8% of cell voltage), (2) includes non-potline refinery/auxiliary coal, and (3) creates cross-role overlap with `R02`'s coal pools. **Fix:** Strip `₹5,750 cr` coal completely; restrict `D1f` strictly to filed **`₹2,950 cr`** India Al carbon anode inputs (`CP coke ₹2,308 + pitch ₹642`, `IAR Std p.813`) for upstream ERP-CoA → net-carbon (`kg/t`) spec/blend feedback to `R01` (`~0.75 kg/t C`, `~₹40/t Al`). Keep `D1` alignment; park incremental kWh/t power as Discovery Upside. | **TRIMMED** → **`2.21 / 5.31`** (`2,950 × 0.50%/0.90% × 15%/20%`) | **`-10.35`** |
| **`D6e`** *(Novelis 3P scrap settlement)* | **R03 A03** | `11.25 / 25.00` | **DENOMINATOR CONTRADICTION:** `₹50,000 cr ÷ ₹88.4/$ = US$5,656M`. Divided by `2,155 kt` = `$2,625/t` assuming **zero** customer tolling; applying the stated 15%–20% closed-loop tolling haircut (`~1,800 kt` bought) implies `$3,142/t` — violating the stated `~20–30%` scrap discount below FY26 primary LME+LMP (`~$3,500/t`). **Fix:** Recalibrate denominator to **`₹40,000 cr`** (`34.5%` of `₹1,15,990 cr` Cons Al) = `~1,800 kt` third-party purchased scrap (`~83.5%` of `2,155 kt`) × `~$2,515/t` (`~28%` discount) × `₹88.4/$`. Passes pocket-calculator check identically to Copper `D6a` (`0.0225%/0.050%` net). | **TRIMMED** → **`9.00 / 20.00`** (`40,000 × 0.15%/0.25% × 15%/20%`) | **`-5.00`** |
| **`D6f-1/2`** *(Freight bill & laytime)* | **R08 A05, A06** | `7.46 / 15.54` | **VERIFIED AIRTIGHT:** Exact math (`D6f-1`: `6,217 × 0.52%/0.8125% × 15%/20% = 4.85/10.10`; `D6f-2`: `6,217 × 0.28%/0.4375% × 15%/20% = 2.61/5.44`). `D6f-2` (`₹5.44 cr ÷ ~72 maritime claims ≈ ₹7.6 lakh/claim ≈ $8.5k` = <0.5 vessel-day at `$15–25k/day` dry-bulk demurrage, plus rail/port detention disputes) is realistic; combined `D5a + D6f = 1.125%` of `₹6,217 cr` (excluding inbound import ocean freight) sits far below ceilings. | **CONFIRMED** (`4.85/10.10` + `2.61/5.44` = **`7.46 / 15.54`**) | `0.00` |
| **`D6h`** *(Non-site indirect/tolling)* | **R01 A06** | `6.75 / 13.50` | **VERIFIED AIRTIGHT:** Exact math (`4,500 × 1.00%/1.50% × 15%/20% = 6.75/13.50`). `R01`'s 20 seats are explicitly Group (`~8 India + ~12 Novelis`); `₹4,500 cr` non-site carve-out (`₹6,000 cr D4d − ₹1,500 cr` India site bills in `R06 D6b`) is backed by `₹1,852 cr` Novelis Tolling + `₹6,575 cr` Novelis/subs Misc; combined `D4d + D6h = 1.350%` of `₹6,000 cr` (`0.743%` of `₹10,897 cr`). Zero overlap with `R06` (`D6b`), `R13` (`D6d`), or `R03` (`D2b`). | **CONFIRMED** (**`6.75 / 13.50`**) | `0.00` |
| **`D6i`** *(India FO & diesel audit)* | **R02 A06** | `1.69 / 3.60` | **VERIFIED AIRTIGHT:** Exact math (`1,500 × 0.75%/1.20% × 15%/20% = 1.69/3.60`). `₹1,500 cr` (`65%` of `₹2,302 cr` derived non-coal Standalone Power & Fuel) reconciles both top-down (`₹2,302 cr` minus `~₹800 cr` grid/RE electricity) and bottom-up (alumina calciners + anode baking + casthouses + CPP oil firing + 17 mines diesel ≈ `₹1,325–2,030 cr`) and directly addresses furnace oil flagged as the #1 Q1 FY27 cost driver (`Q4C`). | **CONFIRMED** (**`1.69 / 3.60`**) | `0.00` |
| **`D2c` Rejection** *(Hedge roll timing)* | **R09 A02** | `0.00 / 0.00` | **VERIFIED AIRTIGHT:** Explicitly documented at `R09` L203 (`₹0` Recovery; Ind AS 109 effectiveness & corporate non-speculation policy; operational QP roll slippage already 100% in `D2a`). Minor wording fix on `R09` L218 (`LC spread savings` → `LC spread avoidance`) and `R06` L373 (`R01 savings` → `R01 compliance`). | **CONFIRMED** (`0.00 / 0.00`) | `0.00` |
| **Net Audit Adjustment** | **6 Files Modified** | **`48.58 / 108.16`** | **4 value trims (`R02`, `R03`, `R11`, `R12`) + `decision_benchmarks.md §9` sync + 2 wording fixes (`R06`, `R09`)** | **`35.34 / 76.19`** *(Audited Wave 2.5 Added)* | **`-31.97`** *(`-13.24 Low`)* |

---

## W2.5-3. Final Audited Wave 2.5 Estate Totals & Page 03 / Page 06 Reconciliation

### By Orthogonal Value Lever (Exact Machine-Verified Sum of All 97 Agents)

| Lever | Financial Statement Line | Low (₹ cr/yr) | Base (₹ cr/yr) | % of Base Estate | % of ₹2,35,198 cr Spend (Base) |
|---|---|---:|---:|---:|---:|
| **Productivity** | SG&A / Workforce capacity freed *(not cash)* | 36.79 | **36.79** | 3.4% | 0.016% |
| **Uptime** | Contribution margin protected (`U1a–U4b`) | 52.07 | **84.75** | 7.9% | 0.036% |
| **Integrity** | COGS + Capex leakage/overpayment avoided | 320.80 | **616.37** | 57.1% | 0.262% |
| **Recovery** | Gross margin / scrap mix / NSR / norm / freight uplift | 174.05 | **340.79** | 31.6% | 0.145% |
| **Grand Total (4 Levers)** | **All 97 Agents (`R01`–`R15`, Modelled Estimate)** | **583.71** | **1,078.70** | **100.0%** | **0.459%** *(Low: 0.248%)* |
| – *of which Recurring Annual P&L* | *Uptime + P&L Integrity + Recovery* | *435.32* | ***840.71*** | *77.9%* | *0.357% (2.21% of ₹38,097 cr EBITDA)* |
| – *of which Workforce Capacity Freed* | *Productivity (capacity, not cash)* | *36.79* | ***36.79*** | *3.4%* | *0.016%* |
| – *of which Capex Avoidance* | *`D4a` (₹176.00 cr) + `D6c` (₹25.20 cr)* | *111.60* | ***201.20*** | *18.7%* | *0.086% (0.64% of ₹31,619 cr Capex)* |
| *Memo: Cash-Only (`D5c`, outside total)* | *`R07` spares + `R08` in-transit + `R09` LC/SCF* | *₹279 cr one-off + ₹5 cr/yr* | *₹384 cr one-off + ₹12 cr/yr* | *—* | *Strictly excluded from P&L total* |

### By Buying Decision (`D1–D6`, Non-Productivity, Exact Sum of 97 Agents)

| Decision / Reference Line | Low (₹ cr/yr) | Base (₹ cr/yr) | % of D1–D6 Base | % of ₹2,35,198 cr Spend (Base) | % of Page 03's 1% (₹2,352 cr) |
|---|---:|---:|---:|---:|---:|
| **D1 · Purchasing & timing** | 172.28 | **327.66** | 31.4% | 0.139% | 13.9% |
| **D2 · Hedging & price risk** | 31.34 | **58.83** | 5.6% | 0.025% | 2.5% |
| **D3 · Supplier risk & carbon rules** | 25.24 | **43.35** | 4.2% | 0.018% | 1.8% |
| **D4 · Sourcing, projects & spares** *(incl. ₹176.00 cr Capex)* | 219.87 | **404.45** | 38.8% | 0.172% | 17.2% |
| **D5 · Logistics & working capital** *(Cash outside)* | 31.32 | **64.08** | 6.2% | 0.027% | 2.7% |
| **Subtotal · Upstream Decisions (`D1–D5`)** | **480.05 (87.8%)** | **898.37 (86.2%)** | **86.2%** | **0.382%** | **38.2%** |
| **D6 · Contract & bill execution** *(incl. ₹25.20 cr Capex)* | 66.87 (12.2%) | **143.54 (13.8%)** | **13.8%** | 0.061% | 6.1% |
| **Subtotal · Non-Productivity (`D1–D6`)** | **546.92** | **1,041.91** | **100.0%** | **0.443%** | **44.3%** |
| **+ Workforce Capacity (`Productivity`, not cash)** | **36.79** | **36.79** | — | 0.016% | 1.6% |
| **Final Audited Wave 2.5 Estate Total** | **583.71** | **1,078.70** | — | **0.459%** *(Low: 0.248%)* | **45.9%** *(Low: 24.8%)* |
| **Unmodelled / Human-only headroom to ₹2,352 cr** | **1,768.29** | **1,273.30** | — | **0.541%** | **54.1%** |

---

## W2.5-4. Final Lever-Count Distribution & 15-Role Master Reconciliation

- **97-Agent Lever Distribution:** **`52×1-lever (53.6%) · 40×2-lever (41.2%) · 5×3-lever (5.2%) · 0×4-lever (0.0%)`**.
  - **5 three-lever agents (all verified orthogonal):** `R02 A01` (`Prod + U1d + D1c`), `R02 A02` (`Prod + U1d + D1c-mix`), `R03 A01` (`Prod + U3d + D1a`), `R04 A03` (`Prod + U2d + D1b`), `R11 A03` (`Prod + U1e + D1f`).
- **Automated Cross-Role Hygiene & Integrity Check (`R01`–`R15`):**
  - Exact `15` actions per dossier (`225` total, 100% `≤ 48` chars), `97` agents total, `474` seats.
  - Zero formula errors (`0` variances `>₹0.05 cr` across all 147 active lever cells; exact `₹0.00 cr` variance against `decision_benchmarks.md §9`).
  - Zero spend-pool or uptime-pool double-booking across all 26 Spend Sub-Pools (`D1a–D6i`), 16 Plant Uptime Sub-Pools (`U1a–U4b`), and `D5c` Cash.
  - Zero banned words (`PSU`, `GeM`, `CVC`, `ONGC`, `NMDC`, `L1`, `prodShare`, `Wave 1/2/2.5`, `Phase 3/8/9/10`, `D3a/D4c-ii/D5b`), zero non-Google commercial IT vendor names outside `### Incumbent stack (vendor names allowed only here)`, zero unguarded "savings" claims.

| Role | Agents | Prod (Low/Base) | Uptime (Low/Base) | Integrity (Low/Base) | Recovery (Low/Base) | Total Low | Total Base | Capex (Base) | Cash Memo (Low/Base) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **R01** | 7 | 2.68 / 2.68 | 0.00 / 0.00 | 79.81 / 156.16 | 0.00 / 0.00 | **82.49** | **158.84** | 0.00 | — |
| **R02** | 6 | 0.51 / 0.51 | 6.40 / 9.70 | 19.19 / 39.30 | 6.57 / 14.38 | **32.67** | **63.89** | 0.00 | — |
| **R03** | 6 | 1.46 / 1.46 | 3.00 / 4.70 | 9.00 / 20.00 | 113.30 / 212.50 | **126.76** | **238.66** | 0.00 | — |
| **R04** | 6 | 0.49 / 0.49 | 0.80 / 1.20 | 12.20 / 27.10 | 27.10 / 54.20 | **40.59** | **82.99** | 0.00 | — |
| **R05** | 7 | 1.63 / 1.63 | 0.00 / 0.00 | 99.00 / 176.00 | 0.00 / 0.00 | **100.63** | **177.63** | 176.00 | — |
| **R06** | 7 | 4.68 / 4.68 | 0.00 / 0.00 | 18.20 / 40.16 | 0.00 / 0.00 | **22.88** | **44.84** | 25.20 | — |
| **R07** | 7 | 8.49 / 8.49 | 0.00 / 0.00 | 50.59 / 94.85 | 0.00 / 0.00 | **59.08** | **103.34** | 0.00 | ₹119 / ₹119 cr one-off |
| **R08** | 7 | 1.66 / 1.66 | 6.45 / 9.68 | 7.46 / 15.54 | 24.87 / 54.40 | **40.44** | **81.28** | 0.00 | ₹160 / ₹265 cr one-off |
| **R09** | 7 | 0.66 / 0.66 | 0.00 / 0.00 | 10.84 / 20.33 | 0.00 / 0.00 | **11.50** | **20.99** | 0.00 | ₹5 / ₹12 cr/yr |
| **R10** | 6 | 1.28 / 1.28 | 15.49 / 27.10 | 9.75 / 16.25 | 0.00 / 0.00 | **26.52** | **44.63** | 0.00 | — |
| **R11** | 6 | 0.51 / 0.51 | 6.36 / 9.54 | 0.00 / 0.00 | 2.21 / 5.31 | **9.08** | **15.36** | 0.00 | — |
| **R12** | 7 | 1.65 / 1.65 | 9.84 / 17.23 | 1.66 / 3.86 | 0.00 / 0.00 | **13.15** | **22.74** | 0.00 | — |
| **R13** | 6 | 0.80 / 0.80 | 0.67 / 1.01 | 2.71 / 5.78 | 0.00 / 0.00 | **4.18** | **7.59** | 0.00 | — |
| **R14** | 6 | 1.28 / 1.28 | 3.06 / 4.59 | 0.39 / 1.04 | 0.00 / 0.00 | **4.73** | **6.91** | 0.00 | — |
| **R15** | 6 | 9.01 / 9.01 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | **9.01** | **9.01** | 0.00 | — |
| **Total** | **97** | **36.79 / 36.79** | **52.07 / 84.75** | **320.80 / 616.37** | **174.05 / 340.79** | **583.71** | **1,078.70** | **201.20** | **₹279–384 cr + ₹5–12/yr** |

*Note: Table reflects exact sum of rounded agent-level table rows (`R01` Base unrounded `158.85` vs rounded sum `158.84`; `R08` Prod exact `1.65` vs agent-row sum `1.66` — overall estate exact match `₹583.71 / ₹1,078.70 cr`).*

### Parked Discovery Upsides (Strictly Excluded From Base Estate Above)
1. **Novelis `D6g` OEM rotable warranty extension (`+₹9.44 cr/yr Base`):** Unlocked only if Novelis Reliability EMRA Leaders (`₹2,696 cr` additional OEM rotables) are brought into R12's deployment scope.
2. **Smelter potline kWh/t power upside beyond digital twins (`+₹10.35 cr/yr Base`):** Unlocked only if discovery proves ERP incoming lot CoAs drive incremental kWh/t power savings on top of Hindalco's existing Aditya/Hirakud/Mahan digital twins (`IAR pp.85–88`).
3. **Novelis deregulated gas & open-access electricity (`D1g-energy`, inside `₹5,570 cr` subsidiary Power & Fuel):** Unlocked only if discovery confirms `R01` actively tenders deregulated energy contracts.
