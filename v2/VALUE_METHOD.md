# VALUE_METHOD.md — how every ₹ on the Hindalco value map is built

> Six-Decision (`D1`–`D6`) × Four-Lever **Wave 2.5 symmetric multi-lever** value methodology for Hindalco Industries (FY26 scale).
> Every figure is a **modelled estimate, to be validated in discovery** (McKinsey + Hindalco), never "savings".
> Engine: `data/hindalco_value_model.js` · Inputs: `data/hindalco_research.js` (15 audited role studies, 225 workflows, 97 agents; R10 verified title: **Responsible Sourcing & CBAM Compliance Manager**) · Spend pools & benchmarks: `data/decision_benchmarks.md` · Filed anchors: `data/hindalco_value_estate.md`.
> Audited 13 Dec 2026 (Wave 2.5 Hostile CFO Scrutiny & Gate 11 56/56 Node parity PASS — `MAX_DIFF = ₹0.000000 cr`).

## Global constants (overridable via `window.VALUE_MODEL`)
| Constant | Value | Basis |
|---|---|---|
| Annual package (anchor) | ₹40,00,000 | User instruction: start from ₹40 lakh and work backwards |
| Productive hours per year | 1,800 | Standard annual productive hours |
| Loaded hourly rate (default) | **₹2,222 / hour** | ₹40,00,000 ÷ 1,800 |
| Seniority factor | 0.6× (planner / ops) · 1.0× (manager / lead) · 1.5× (plant head) | Per role, printed on each role profile |
| FY26 bought-in spend | **₹2,35,198 cr** | Hindalco FY26 IAR consolidated P&L (p. 546) |
| 1% sensitivity (page 03) | **₹2,352 cr** | 1% of ₹2,35,198 cr (= +6.2% of ₹38,097 cr EBITDA) |

## Two dimensions, one reconciled total
1. **Where value is found — the Six Buying Decisions (`D1`–`D6`, page 06):**
   - `D1` Purchasing & timing · `D2` Hedging & price risk · `D3` Supplier risk & carbon · `D4` Sourcing, projects & spares · `D5` Logistics & working capital · `D6` Contract & bill execution.
   - Upstream decisions (`D1`–`D5`) account for **86.2%** of non-Productivity value (`₹898.4 cr` of `₹1,041.9 cr` Base; **87.8%** in Low: `₹480.1 cr` of `₹546.9 cr`), confirming page 06's upstream-value thesis.
2. **How value is counted — the Four Orthogonal Levers (symmetric multi-lever accounting):**
   - Every agent (97 total) is evaluated symmetrically across all four orthogonal levers (**52 × 1L [53.6%] · 40 × 2L [41.2%] · 5 × 3L [5.2%] · 0 × 4L [0%]**; three-lever agents: `R02 A01`, `R02 A02`, `R03 A01`, `R04 A03`, `R11 A03`), while every spend sub-pool and plant-outage pool is single-booked **once** (zero overlap):
   - **Productivity (capacity freed, not cash) — ₹36.8 cr Low / ₹36.8 cr Base (`₹37 Cr`, 3.4%):** `seats × saved hours per seat × ₹2,222/h × seniority` across **474 seats** `[assumption]`. Strictly capped at actual mapped workflow hours (`<900 h/seat`). Booked on every agent's genuine desk hours freed (zero `prodShare` scaling; orthogonal to P&L spend/outage levers). Identical in Low and Base.
   - **Uptime — ₹52.1 cr Low / ₹84.8 cr Base (`₹85 Cr`, 7.9%):** critical-path plant hours protected across **Plant Uptime Pools `U1`–`U4` (`U1a`–`U4b`)** (`units × critical-path hours × agent share × filed EBITDA/hour`: ₹0.53 cr/h per Al smelter, ₹0.14 cr/h per Cu smelter, ₹0.057 cr/h per Novelis plant). Each plant-outage cause is booked once.
   - **Integrity — ₹320.8 cr Low / ₹616.4 cr Base (`₹616 Cr`, 57.1%; incl. Capex ₹111.6 / ₹201.2 cr):** loss, scope-gap, overbilling, warranty leakage or carbon-penalty avoided (`filed pool × benchmark rate × agent attribution share`). Includes Wave 2.5 unfrozen orthogonal post-signature pools `D6e`–`D6i` (`+₹26.6 / +₹56.5 cr`).
   - **Recovery — ₹174.1 cr Low / ₹340.8 cr Base (`₹341 Cr`, 31.6%):** buying-decision price/mix/source-mix/norm/route/tariff margin captured (`filed pool × improvement rate × agent attribution share`). Includes Wave 2.5 unfrozen orthogonal pools `D1c-mix` & `D1f` (`+₹8.8 / +₹19.7 cr`).
   - Exact integer display sum on Page 11: **`₹37 + ₹85 + ₹616 + ₹341 = ₹1,079 Cr`** (zero rounding drift).

**Outside the four (Cash only):** Working-capital release (`₹279–384 cr` one-off: `₹119 cr` spares in R07 + `₹160–265 cr` in-transit in R08) and LC/supplier-finance spread (`₹5–12 cr/yr` in R09) are shown strictly as **Cash**, never added to the P&L / Capex total.

## Two cases, same filed spend pools (reconciled to page 03's 1% = ₹2,352 cr)
| Dimension | Low (₹ cr/yr) | Base (₹ cr/yr) | % of ₹2,35,198 cr Spend | % of ₹2,352 cr (1%) |
|---|---:|---:|---:|---:|
| **D1 · Purchasing & timing** | 174.0 | **329.3** *(327.7 non-Prod + 1.7 Prod)* | 0.14% | 14.0% |
| **D2 · Hedging & price risk** | 31.8 | **59.3** *(58.8 + 0.5)* | 0.03% | 2.5% |
| **D3 · Supplier risk & carbon** | 28.3 | **46.4** *(43.4 + 3.0)* | 0.02% | 2.0% |
| **D4 · Sourcing, projects & spares** | 236.5 | **421.0** *(404.5 + 16.6; incl. ₹176.0 Capex)* | 0.18% | 17.9% |
| **D5 · Logistics & working capital** | 35.8 | **68.6** *(64.1 + 4.5; + Cash outside)* | 0.03% | 2.9% |
| **D6 · Contract & bill execution** | 77.4 | **154.0** *(143.5 + 10.5; incl. ₹25.2 Capex)* | 0.07% | 6.5% |
| **Estate Total (Modelled Estimate)** | **583.7** | **1,078.7** | **0.46%** | **45.9%** *(Low: 24.8%)* |
| *Split: Recurring P&L + Capacity* | *472.1* | ***877.5*** *(840.7 P&L [2.21% EBITDA] + 36.8 Capacity)* | *0.37%* | *37.3%* |
| *Split: Capex Avoidance (`D4a` + `D6c`)* | *111.6* | ***201.2*** | *0.64% of FY26 Capex* | — |

## Wave 2.5 Hostile CFO Scrutiny: 7 Unfrozen Pools, 4 Trims & 4 Rejections
- **7 accepted orthogonal pools (`+₹35.3 cr Low / +₹76.2 cr Base`, 100% Recurring P&L, ₹0 Capex, 8 agents across 6 roles):** `D1c-mix` coal source-mix & pre-monsoon stocking (`R02 A02`, ₹6.6/₹14.4 cr Recovery), `D1f` carbon anode coke/pitch consumption norm (`R11 A03`, aligned `D6 → D1`, ₹2.2/₹5.3 cr Recovery), `D6e` Novelis 3P scrap settlement & melt-yield claims (`R03 A03`, ₹9.0/₹20.0 cr Integrity), `D6f` freight audit & laytime/demurrage (`R08 A05–A06`, ₹7.5/₹15.5 cr Integrity), `D6g` India OEM rotable spares warranty (`R12 A05`, ₹1.7/₹3.9 cr Integrity), `D6h` non-site corporate/tolling rate-drift & rebates (`R01 A06`, ₹6.8/₹13.5 cr Integrity), and `D6i` non-coal liquid-fuel formula check (`R02 A06`, ₹1.7/₹3.6 cr Integrity).
- **4 Hostile CFO trims (`-₹13.2 cr Low / -₹32.0 cr Base`):** (1) `D6g` restricted to India Standalone `₹1,104 cr` matching `R12`'s 60 India seats (Novelis `+₹9.4 cr` parked as Discovery Upside); (2) `D1c-mix` corrected to exact markup-to-discount conversion `m/(1+m)` (`40/140` Low, `50/150` Base); (3) `D1f` stripped of `₹5,750 cr` thermal coal to eliminate overlap with Aditya/Hirakud/Mahan digital twins (`₹2,950 cr` CP coke + pitch only); (4) `D6e` recalibrated to `₹40,000 cr` third-party purchased scrap (`~1,800 kt × ~$2,515/t × ₹88.4/$`).
- **4 explicitly rejected candidates (`+₹0.00 cr`):** `D1e` alloy sweetening (overlaps `D1a`), Novelis/Utkal open-market energy tariffs (`₹5,570 cr` unsplit & plant-ops scope), bought copper cathodes & anodes (`₹11,311 cr`, ~97% pure LME pass-through), and speculative LME hedge roll-timing `D2c` (violates corporate non-speculation policy & Ind AS 109).

## Rules & CFO guardrails
- **Zero double counting:** Every spend sub-pool and Plant Uptime Pool (`U1a`–`U4b`) is single-booked to one owning agent/role (`R01`–`R15`). Pre-award (`D1`/`D2`/`D4`) and post-invoice (`D6`) address orthogonal lifecycle stages and failure modes, with combined Base net rates (`0.17%` Al/scrap, `0.19%` Cu conc., `0.87%` coal, `0.97%` CP coke/pitch, `1.13%` freight, `1.35%` indirect, `1.65%` spares/R&M) sitting well below industry ceilings.
- **P&L vs Capex transparency:** Capex avoidance (`₹176.0 cr` `D4a` + `₹25.2 cr` `D6c` = `₹201.2 cr` Base; `₹111.6 cr` Low; `0.64%` of FY26 Capex) is tracked and disclosed separately from recurring annual P&L (`₹840.7 cr` Base / `₹435.3 cr` Low; `2.21%` of FY26 EBITDA) and non-cash workforce capacity (`₹36.8 cr` Base & Low).
- **Strict provenance:** Every spend pool is `[filed]` (FY26 IAR / Novelis 10-K / BRSR) or `[derived]`; published benchmarks (McKinsey, BCG, Bain, Gartner, Hackett, CAPS, Cass, Marcura, Syncron, ReMA/ISRI) are tagged `[unverified — search summary]` until replaced by Hindalco actuals in discovery; attribution shares (15–35%) and seats (474) are `[assumption]`.
- **Reconciliation identity:** `sum(15 roles) = sum(97 agents) = sum(4 levers) = sum(6 decisions) = ₹1,078.7 cr Base (₹1,079 Cr int) / ₹583.7 cr Low (₹584 Cr int)`. Portfolio `#1`–`#12` (`₹1,066.1 cr`) + 11 role-specific agents (`₹12.6 cr`) = `₹1,078.7 cr` (`4 Quick Wins #7, #12, #8, #1 = ₹582.7 cr/yr Base [54.0%] / ₹314.2 cr Low [53.8%]`).
