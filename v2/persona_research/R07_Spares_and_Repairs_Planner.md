# Persona Research: MRO & Spares Inventory Planner (Hindalco)

> **Decision Spine**: Six-Decision Spine (`D1`–`D6`)
> **Role ID**: R07 · **Composite persona**: Deepa Nair (not a real employee) · **Avatar**: `avatars/R07_persona.jpg`
> **Approved exact job title**: **MRO & Spares Inventory Planner** *(aliases: MRO Planner, Stores & Spares Planner, Inventory Planner — Engineering Stores)*
> **Business**: Group (48 manufacturing plants + 17 operational mines across India Aluminium, India Copper & Novelis) · **Board Group**: Spares & logistics
> **Primary Buying Decision**: **D4 · Sourcing, projects & spares** (`D4b` MRO stores & spares)
> **Secondary Decision(s)**: **D5 · Logistics & working capital** (`D5c` spares stock release — *Cash only, outside P&L total*)
> **Seats**: **90** `[assumption]` (~1.4 planners per site across 65 sites) · **Seniority**: **0.6** · **Approver**: **Plant Head**
> **Date / status**: 13 Dec 2026 · Desk research (not practitioner-reviewed)

---

## 0 · Status

### Headline finding

> **Hindalco consumes ₹5,059 cr/yr of stores & spares and holds ₹3,956 cr of spares inventory (~9.4 months of use, up 17.6% YoY) across 48 plants and 17 mines (`[filed — IAR Notes 8A & 24]`).** ERP already runs reorder points, receipts, issues, and transfers, so no agent is proposed for those transactions. The real leakage is cross-plant blind spots: duplicate part codes hiding stock at sister plants, 40–70% proprietary OEM lock-in, and site-by-site spot price dispersion.
>
> **Modelled multi-lever value (to be validated in discovery):** Across all 7 agents, R07 represents a **modelled Base estimate of ₹103.35 cr/yr** and a **Low floor of ₹59.09 cr/yr** (plus a separate **₹119 cr one-off Cash** release), split cleanly across orthogonal financial lines:
> - **Recurring P&L — Integrity:** **₹94.86 cr/yr Base** (`₹94.9 cr` rounded) / **₹50.59 cr/yr Low** (`₹50.6 cr` rounded), owned via `D4b` across ₹5,059 cr stores & spares consumption and split between Agent 1 (40% share: sister-plant duplicate-buy avoidance) and Agent 6 (60% share: OEM-alternative & cross-plant price benchmarking), reconciled to `v2/data/decision_benchmarks.md` §§4–5 & §8.
> - **Workforce Capacity Freed — Productivity (not cash):** **₹8.50 cr/yr** (Low & Base), freeing **63,740 h/yr** (**708 h/seat/yr** across 90 seats at seniority 0.6; touched hours `894 → 185 h/seat`, strictly `<900 h/seat`).
> - **Uptime / Recovery / Capex Avoidance:** **₹0** here. Critical spares breakdown-wait & shutdown-overrun Uptime (`U1b`, `U2b`, `U3b`) is booked once in R12 (**₹0** here), and R&M contractor rates (`D4c-i`) & indirect tail spend (`D4d`) belong to R01 (**₹0** here).
> - **Cash Memo *(strictly outside P&L total)*:** **₹119 cr one-off working-capital release** (`D5c`, 3.0% of ₹3,956 cr spares inventory) via Agent 5; carrying cost is not added to P&L.

### Confidence

| | |
|---|---|
| **Persona** | MRO & Spares Inventory Planner · R07 · CIPS Delivering/Managing Band (*Inventory Planner*), Hindalco *MRO Sourcing & Inventory* `[unverified — search summary]` |
| **Research status** | Desk research anchored to FY26 IAR via `v2/data/hindalco_value_estate.md` and `v2/data/decision_benchmarks.md`. Not practitioner-reviewed. |
| **Competency standard used** | SMRP Best Practice Metrics, ISO 55001 (risk-based spares), ISO 8000 (master data quality), ASCM CLTD Module 5 (inventory management) `[unverified — search summary; standards not opened]` |
| **Standard coverage** | 7 of 8 standard areas mapped; 1 out of scope (warehouse physical layout → stores manager) |
| **Actions cited** | 15 of 15 trace to a standard or Hindalco filing, each mapped to `D4`, `D5`, or `D6` |
| **Benchmarks & timings** | McKinsey/BCG/Gartner MRO benchmarks (15–20% direct MRO savings, 40–70% OEM lock-in, up to 30% inventory cut) are `[unverified — search summary]`; timings & seats are `[assumption]` |
| **Known gaps** | Duplicate-code rate across Hindalco India & Novelis item masters, actual OEM-vs-alternate sourcing share, and whether Novelis shares a common MRO catalogue with India |

---

## 1 · The role

**One line.** Turns maintenance demand (planned jobs, shutdowns, breakdowns, asset alerts) into the right spare at the right plant — avoiding duplicate purchases, OEM lock-in mark-ups, and dead-stock accumulation across 65 sites.

**Why their output matters.** Consolidated stores & spares consumption is **₹5,059 cr/yr** (standalone India ₹943 cr) `[filed — IAR Note 24 pp.667–668]`, and balance-sheet stores & spares inventory stands at **₹3,956 cr** (standalone India ₹1,165 cr) `[filed — IAR Note 8A p.613]`. When each plant maintains its own local item descriptions and buys from local distributors without cross-plant visibility, identical bearings, seals, pumps, and electrical components are bought repeatedly at dispersed prices while identical stock sits idle at a sister smelter or rolling mill.

**They do NOT own (explicit single-booking deferrals):**

| Not theirs | Whose | Booked here |
|---|---|---|
| Critical spares stockout Uptime (breakdown & shutdown waits) | Reliability & Maintenance Engineer (R12) | ₹0 (`U1b`, `U2b`, `U3b`) |
| R&M contractor rate cards & indirect/tail category contracts | Strategic Category Manager (R01) | ₹0 (`D4c-i`, `D4d`) |
| Approving inter-plant transfers & critical stock levels | Plant Head (R15) | ₹0 |
| Running ERP reorder points, receipts, issues & transfers | ERP `[filed — IAR p.282]` | ₹0 (B2) |
| Certifying maintenance contractor bills | Site Commercial & Contracts Manager (R06) | ₹0 (`D6b`) |
| Physical stores custody (bins, cycle counts, preservation) | Stores In-Charge | ₹0 (B3) |

**Variants.** (a) **Plant MRO planner** at smelters, refineries, CPPs, and Dahej copper (long-lead imported & OEM spares). (b) **Mine spares planner** across 17 operational mines (HEMM fleet spares, remote sites). (c) **Novelis plant materials planner** across 29 rolling & recycling plants on regional ERPs. All three sit inside R07's 90-seat group footprint.

### Where the work happens

| | |
|---|---|
| **Work setting** | Plant materials/engineering stores office beside the maintenance planning room; regular walks through the stores yard `inferred` |
| **What they can reach** | ERP (item master, stock balances, requisitions), maintenance work orders, condition-based maintenance alerts (forwarded by maintenance), email/phone to sister plants, shutdown kit spreadsheets `inferred` |
| **Shift pattern** | Day shift with night/weekend call-outs for critical breakdowns |
| **Where the record lives** | ERP for site stock; email and planner memory for sister-plant availability; spreadsheets for shutdown kits and slow-moving reviews `inferred` |

---

## 2 · Sources & competency standards

### Competency standards

1. `[SMRP]` SMRP Best Practice Metrics (MRO stock-out rate; stocked MRO inventory as % of replacement asset value) `[unverified — search summary]`.
2. `[ISO55001]` ISO 55001 — Risk-based spares stocking and asset lifecycle `[unverified — search summary]`.
3. `[ISO8000]` ISO 8000 — Master data quality and noun-modifier naming `[unverified — search summary]`.
4. `[ASCM-CLTD]` ASCM CLTD Module 5 — Inventory policy, replenishment, and carrying cost `[unverified — search summary]`.

### Citation table

| Key | Citation | Type | What it gave |
|---|---|---|---|
| `[ESTATE]` | `v2/data/hindalco_value_estate.md` §§2.2, 6, 7 (FY26 IAR Notes 8A & 24 pp.613, 667–668; pp.22–25) | Primary filings | ₹5,059 cr spares consumed (₹943 cr std); ₹3,956 cr spares stock (₹1,165 cr std); 48 plants + 17 mines |
| `[BENCH]` | `v2/data/decision_benchmarks.md` §§3–6, §8 | Benchmark & single-booking map | `D4b` pool (₹5,059 cr), Low (5% × 20% = ₹50.6 cr) & Base (7.5% × 25% = ₹94.9 cr); `D5c` Cash (₹119 cr); deferral of `U1b/U2b/U3b` to R12 |
| `[ROSTER]` | `v2/persona_research/PERSONA_ROSTER.md` | Approved roster | Exact job title (*MRO & Spares Inventory Planner*), 90 seats, seniority 0.6, Plant Head approver |
| `[HR-03]` | Hindalco research note 03 (cites FY26 IAR pp.85–88, 277, 282) | Research note on filings | ERP stack, condition-based maintenance agents on >700 critical assets, Project FORCE master-data alignment |
| `[MCK-MRO]` | McKinsey & Company / BCG / Gartner industrial & mining MRO benchmarks (via `[BENCH]` §6) | `[unverified — search summary]` | 15–20% direct MRO cost reduction; up to 30% spares inventory cut; 40–70% proprietary OEM lock-in |

### Incumbent stack (vendor names allowed only here)

| Product / system | What it already covers | Source | Doc date |
|---|---|---|---|
| Oracle E-Business Suite ("Ekaayan") | Item master, stock balances, reorder points, requisitions, receipts, inter-org transfers | `[HR-03 → IAR p.282]` | FY26 IAR |
| Condition-based maintenance agents (>700 critical assets) & unified reliability analytics | Equipment health alerts and maintenance KPIs | `[HR-03 → IAR pp.85–88]` | FY26 IAR |
| Unified digital procurement platform (vendor not named) | Enquiries, bids, POs, approvals | `[HR-03 → IAR p.277]` | FY26 IAR |
| Novelis regional ERPs | Novelis plant MRO stock | `inferred` | — |

**Gap left open by incumbent stack.** No disclosed tool normalises free-text item descriptions across Hindalco's 48 plants and 17 mines to match identical parts across sites, screens OEM part numbers against qualified generic/alternate equivalents, or benchmarks unit prices across plants prior to PO release (`negative search, 2026-12`; confirm ERP/item-master architecture in discovery §9 Q1).

---

## 3 · Operational Actions (exactly 15)

Bucket: **B1** agent prepares, human decides · **B2** existing system runs it · **B3** human end to end.

| # | Action (≤ 48 chars) | Decision | Source | Scope | Bucket | Freq | Time / occ | Friction | Agent |
|---|---|---|---|---|---|---|---|---|---|
| A01 | Check sister-plant stock before new purchase | **D4** | `[SMRP]` `[BENCH D4b]` | estate | B1 | Daily / req | 1–2 h | recall | Sister-Plant Stock Check Agent |
| A02 | Find and propose merging duplicate part codes | **D4** | `[ISO8000]` `[BENCH D4b]` | estate | B1 | Weekly | 30–60 min | consistency | Part-Code Duplicate Finder Agent |
| A03 | Check spares availability for asset alerts | **D4** | `[ISO55001]` `[HR-03]` | plant | B1 | Daily | 20–40 min | assembly | Breakdown-Risk Spares Watch Agent |
| A04 | Verify shutdown and relining kit completeness | **D4** | `[ISO55001]` | job | B1 | Per shutdown | 1–2 days | consistency | Shutdown Kit Check Agent |
| A05 | Identify slow-moving and surplus spares stock | **D5** | `[SMRP]` `[BENCH D5c]` | estate | B1 | Monthly | 1–2 days | computation | Surplus & Slow-Stock Agent |
| A06 | Benchmark spares prices and OEM alternatives | **D4** | `[MCK-MRO]` `[BENCH D4b]` | estate | B1 | Weekly / PO | 30–60 min | consistency | Spares Price & OEM-Alt Agent |
| A07 | Get three quotes for one-off spares buys | **D4** | `[ESTATE]` | task | B1 | Daily | 1 h | volume | Small-Purchase Quote Agent |
| A08 | Propose critical-spare min/max stock levels | **D5** | `[SMRP]` `[ISO55001]` | plant | B1 | Quarterly | 1–2 days | calculation | Breakdown-Risk Spares Watch Agent |
| A09 | Track repairable rotables at external vendors | **D4** | `[ISO55001]` `inferred` | plant | B1 | Weekly | 2–3 h | traceability | Breakdown-Risk Spares Watch Agent |
| A10 | Expedite emergency spare for breakdown | **D4** | `[MCK-MRO]` `inferred` | task | B1 | Per event | 2–4 h | waiting | Sister-Plant Stock Check Agent |
| A11 | Run ERP reorder points and auto-requisitions | **D5** | `[ASCM-CLTD]` `[HR-03]` | plant | B2 | Daily | minutes | execution | — (ERP) |
| A12 | Post goods receipts, issues and transfers | **D5** | `[ASCM-CLTD]` `[HR-03]` | task | B2 | Daily | minutes | execution | — (ERP) |
| A13 | Monitor equipment condition on >700 assets | **D4** | `[HR-03]` | plant | B2 | Continuous | system | volume | — (CBM system) |
| A14 | Approve critical and insurance stock levels | **D5** | `[ISO55001]` | plant | B3 | Yearly | hours | judgment | — (Plant Head + R12) |
| A15 | Inspect high-value spares and preserve stock | **D6** | `[ASCM-CLTD]` | task | B3 | Per delivery | 1–2 h | physical | — (Stores & QA) |

**Split: B1 = 10 · B2 = 3 · B3 = 2.** Every `B1` action maps to one of the 7 agents in §4.

### Two lines on key upstream & execution actions

- **A01, A10 · Sister-plant stock check & emergency expediting (`D4`, B1):** Planners email sister plants by hand and raise rush orders for parts already sitting on another plant's shelf under a different code; Agent 1 matches parts by OEM number/spec across all 65 sites before any new PO is raised.
- **A02 · Duplicate part-code detection (`D4`, B1):** Plant-local item descriptions split identical spares across multiple codes; Agent 2 clusters likely duplicates into data-steward merge packs.
- **A03, A08, A09 · Breakdown-risk spares watch, min/max review & repairables tracking (`D4`/`D5`, B1):** Links condition-monitoring alerts (`>700 assets`) and repair-vendor registers to live stock; Uptime value (`U1b/U2b/U3b`) is booked once in R12 (`₹0` here).
- **A04 · Shutdown kit completeness (`D4`, B1):** Checks shutdown job lists against reservations and open POs daily from three weeks out; Uptime value (`U1b/U2b/U3b`) is booked once in R12 (`₹0` here).
- **A05 · Surplus & slow-stock redeployment (`D5`, B1):** Matches ageing/idle stock to sister-plant demand to drive the **₹119 cr one-off Cash** release (`D5c`, outside P&L total).
- **A06 · Spares price & OEM-alternative benchmarking (`D4`, B1):** Checks every draft spares PO against the group's lowest recent price for identical specs and flags qualified generic/alternate equivalents to break 40–70% OEM lock-in.
- **A07 · Small-purchase 3-quote orchestration (`D4`, B1):** Automates 3-quote RFQs for one-off spares within delegation limits (defers tail-spend value `D4d` to R01).
- **A11–A13 · ERP & CBM execution (`D4`/`D5`, B2):** Already live in ERP and condition-based maintenance agents; not rebuilt.
- **A14–A15 · Stock policy & physical inspection (`D5`/`D6`, B3):** Stays human with Plant Head, R12, and Stores QA.

---

## 4 · Candidate Agents (7)

### Summary

| # | Agent | Portfolio mapping | Decision | Active Levers (1–4) | Sub-Pool / Uptime IDs | Actions | Priority — and why |
|---|---|---|---|---|---|---|---|
| 1 | Sister-Plant Stock Check Agent | **`#8`** Spares de-duplicator | **D4** | 2 (`Productivity, Integrity`) | `SG&A capacity`, **`D4b`** (40% share) | A01, A10 | P1 — hero demo; stops duplicate buys across 65 sites |
| 2 | Part-Code Duplicate Finder Agent | **`#8`** Spares de-duplicator | **D4** | 1 (`Productivity`) | `SG&A capacity` | A02 | P1 — master-data foundation for all `#8` agents |
| 3 | Breakdown-Risk Spares Watch Agent | **`#8`** facet | **D4** | 1 (`Productivity`) | `SG&A capacity` *(defers `U1b/U2b/U3b` to R12)* | A03, A08, A09 | P1 — connects CBM alerts to spares readiness |
| 4 | Shutdown Kit Check Agent | **`#8`** facet | **D4** | 1 (`Productivity`) | `SG&A capacity` *(defers `U1b/U2b/U3b` to R12)* | A04 | P2 — prevents pre-shutdown kit scrambling |
| 5 | Surplus & Slow-Stock Agent | **`#8`** facet | **D5** | 1 (`Productivity`) + *Cash Memo* | `SG&A capacity`, **`D5c`** *(Cash only: ₹119 cr)* | A05 | P2 — CFO working-capital story (outside P&L) |
| 6 | Spares Price & OEM-Alternative Agent | **`#8`** Spares de-duplicator | **D4** | 2 (`Productivity, Integrity`) | `SG&A capacity`, **`D4b`** (60% share) | A06 | P1 — breaks OEM lock-in & cross-plant price dispersion |
| 7 | Small-Purchase Quote Agent | **`#9`** facet | **D4** | 1 (`Productivity`) | `SG&A capacity` *(defers `D4d` to R01)* | A07 | P3 — shared `#9` machinery for one-off spares |

---

#### Agent 1 · Sister-Plant Stock Check Agent · `D4` · Active Levers: `Productivity, Integrity` · `A01, A10`

- **Reads:** Open requisitions, item masters and stock balances across all India and Novelis plant orgs, open POs, past inter-plant transfers, OEM part numbers and technical specs.
- **Does:** Normalises free-text descriptions (make, OEM part number, dimensions, rating), identifies exact and near-exact matches sitting at sister plants, compares transfer lead time vs external procurement lead time, and flags avoidable duplicate purchases.
- **Returns:** Ranked sister-plant availability card ("2 units at Plant X, bin Y, idle 14 months; 3-day transfer vs 6-week PO") with match confidence and last physical count date.
- **Stops at:** Raising transfers or POs. Near-matches require R12 interchangeability sign-off; the **Plant Head** approves transfers before ERP posting.
- **Workload:** 1 requisition checked across plants · 20,000/yr · 1.5 h → 0.25 h.

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 25,000 h/yr across 90 planners eliminating manual sister-plant emails & stock lookups | `25,000 × ₹2,222 × 0.6 = 3.33` | `25,000 × ₹2,222 × 0.6 = 3.33` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — Counted in R12 (`U1b`, `U2b`, `U3b`) for critical spares breakdown-wait uptime across 4 Al, 2 Cu & 29 Novelis plants | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | YES | `D4b` (40% share) | Stops duplicate external buys across 48 plants + 17 mines on ₹5,059 cr stores & spares consumption | `5,059 × 2.00% × 20% = 20.24` | `5,059 × 3.00% × 25% = 37.94` | Recurring P&L | `[filed — IAR pp.667–668; unverified — search summary; assumption]` |
| **Recovery** | NO | `none` | ₹0 — avoids duplicate MRO purchase leakage (Integrity); does not alter metal yield or commercial spread | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — spares working-capital release (`D5c`, ₹119 cr one-off) is booked once in Agent 5 to avoid double-counting* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

#### Agent 2 · Part-Code Duplicate Finder Agent · `D4` · Active Levers: `Productivity` · `A02`

- **Reads:** Plant item masters across all orgs, OEM catalogues, purchase history, and drawing references.
- **Does:** Clusters duplicate part codes by specification and scores clusters (exact OEM match / identical spec / review needed), quantifying stock and annual spend split across codes.
- **Returns:** Data-steward merge pack with evidence and stock/spend impact.
- **Stops at:** Merging or editing item masters. Data stewards and engineers approve via Project FORCE master-data governance.
- **Workload:** 1 duplicate cluster resolved · 6,000/yr · 0.75 h → 0.2 h.

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 3,300 h/yr across 90 planners clustering duplicate item codes into data-steward merge packs | `3,300 × ₹2,222 × 0.6 = 0.44` | `3,300 × ₹2,222 × 0.6 = 0.44` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — master-data stewardship; does not directly prevent unplanned plant stops | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — master-data foundation enabling Agents 1 & 6; all `D4b` spares spend Integrity is booked in Agents 1 & 6 | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — item-master deduplication does not generate gross-margin or yield uplift | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — spares stock release (`D5c`, ₹119 cr one-off) is booked once in Agent 5* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

#### Agent 3 · Breakdown-Risk Spares Watch Agent · `D4` · Active Levers: `Productivity` · `A03, A08, A09`

- **Reads:** Condition-based maintenance alerts (`>700 critical assets`), maintenance work orders, equipment bills of materials, multi-plant stock, external repairables register, and supplier lead times.
- **Does:** Maps each alert/job to required spares, checks on-site/sister-plant/repair-vendor availability vs predicted failure window, and compiles quarterly stock-out/lead-time packs for min/max reviews.
- **Returns:** Daily ranked "spares at risk" action list (transfer, expedite, recover from repair shop) and quarterly min/max proposal pack.
- **Stops at:** Changing stock policies or raising orders. **Plant Head** and R12 approve; Uptime value (`U1b/U2b/U3b`) is booked once in R12 (`₹0` here).
- **Workload:** 1 alert / work order checked · 25,000/yr · 0.5 h → 0.1 h.

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 10,000 h/yr across 90 planners reconciling >700 CBM asset alerts, repairables & min/max packs | `10,000 × ₹2,222 × 0.6 = 1.33` | `10,000 × ₹2,222 × 0.6 = 1.33` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — Counted in R12 (`U1b`, `U2b`, `U3b`) via R12 Agent 1 (Alert-to-Spares Readiness) to prevent overlap | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — spares spend Integrity (`D4b`) booked in Agents 1 & 6; repair contractor bills (`D6b`) counted in R06 | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — spares readiness tracking does not create commercial or metal-yield spread | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — spares stock release (`D5c`, ₹119 cr one-off) is booked once in Agent 5* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

#### Agent 4 · Shutdown Kit Check Agent · `D4` · Active Levers: `Productivity` · `A04`

- **Reads:** Shutdown job lists and material requirements, ERP stock and reservations, open POs, and supplier delivery confirmations.
- **Does:** Reconciles every shutdown kit line daily from 3 weeks out against stock and expected delivery dates.
- **Returns:** Red/amber/green kit-readiness tracker and prioritised expediting list.
- **Stops at:** Changing shutdown scope or dates. Maintenance planning and **Plant Head** decide; Uptime (`U1b/U2b/U3b`) is booked once in R12 (`₹0` here).
- **Workload:** 1 shutdown kit · 260/yr (65 sites × 4) · 12.0 h → 3.0 h.

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 2,340 h/yr across 90 planners reconciling 260 annual shutdown kits against reservations & open POs | `2,340 × ₹2,222 × 0.6 = 0.31` | `2,340 × ₹2,222 × 0.6 = 0.31` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — Counted in R12 (`U1b`, `U2b`, `U3b`) via R12 Agent 3 (Shutdown Scope & Kit) to prevent overlap | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — kit-completeness tracking; spares spend Integrity (`D4b`) is booked in Agents 1 & 6 | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — shutdown kit tracking does not alter gross margin or yield | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer release booked on this agent* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

#### Agent 5 · Surplus & Slow-Stock Agent · `D5` · Active Levers: `Productivity` *(+ Cash Memo)* · `A05`

- **Reads:** Stock ageing reports, 3-year consumption history, installed-asset register (flagging retired equipment), and open demand across sister plants.
- **Does:** Classifies idle/slow stock into needed, redeployable to sister plants, vendor-returnable, or obsolete, and drafts transfer/disposal proposals.
- **Returns:** Monthly site surplus pack with ₹ value and recommended disposition.
- **Stops at:** Stock transfers, write-offs, or disposals. Plant stock committee and **Plant Head** approve.
- **Workload:** 1 site monthly review · 780/yr (65 × 12) · 10.0 h → 2.5 h.

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 5,850 h/yr across 90 planners classifying idle/slow stock across 65 sites each month | `5,850 × ₹2,222 × 0.6 = 0.78` | `5,850 × ₹2,222 × 0.6 = 0.78` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — ageing/obsolete spares disposition; does not prevent unplanned plant critical-path stops | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — recurring spares spend Integrity (`D4b`) is booked in Agents 1 & 6; balance-sheet stock release sits in Cash memo | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — surplus stock redeployment is a one-off balance-sheet Cash release, not recurring P&L margin recovery | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *YES* | *`D5c`* | *3.0% one-off working-capital release on ₹3,956 cr stores & spares inventory (carrying cost 4.93%–7.06% excluded from P&L)* | *`3,956 × 3.0% = 119.0`* *(one-off)* | *`3,956 × 3.0% = 119.0`* *(one-off)* | *Cash only (outside P&L)* | *`[filed — IAR p.613; unverified — search summary; assumption]`* |

#### Agent 6 · Spares Price & OEM-Alternative Agent · `D4` · Active Levers: `Productivity, Integrity` · `A06`

- **Reads:** Draft spares POs/requisitions, deduplicated part clusters (Agent 2), 24-month cross-plant PO history, active rate contracts, and engineering-approved OEM-to-generic cross-reference lists.
- **Does:** Flags any draft PO priced above the group's lowest comparable recent price beyond tolerance, checks active rate contracts, and surfaces qualified non-OEM / alternate-distributor equivalents where proprietary OEM lock-in inflates price.
- **Returns:** Pre-PO price-variance & OEM-alternative brief ("₹X above Plant Y's rate 4 months ago; approved alternate bearing available at −22%").
- **Stops at:** Changing suppliers, substituting specs, or modifying POs. R12 approves technical equivalence; buyer and **Plant Head** approve award.
- **Workload:** 1 spares order checked · 15,000/yr · 0.5 h → 0.1 h.

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 6,000 h/yr across 90 planners benchmarking draft spares POs against group price history & OEM alternates | `6,000 × ₹2,222 × 0.6 = 0.80` | `6,000 × ₹2,222 × 0.6 = 0.80` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — pre-PO price & OEM-alternative check; breakdown-wait uptime counted in R12 (`U1b/U2b/U3b`) | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | YES | `D4b` (60% share) | Breaks 40–70% proprietary OEM lock-in & cross-plant price dispersion on ₹5,059 cr stores & spares spend | `5,059 × 3.00% × 20% = 30.35` | `5,059 × 4.50% × 25% = 56.91` | Recurring P&L | `[filed — IAR pp.667–668; unverified — search summary; assumption]` |
| **Recovery** | NO | `none` | ₹0 — prevents OEM mark-up & price-dispersion overpay (Integrity); does not change yield or alloy spread | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — spares stock release (`D5c`, ₹119 cr one-off) is booked once in Agent 5* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

#### Agent 7 · Small-Purchase Quote Agent · `D4` · Active Levers: `Productivity` · `A07`

- **Reads:** One-off low-value spares requisitions, approved vendor list, and historical prices.
- **Does:** Routes 3-quote RFQs through the procurement platform and normalises supplier replies.
- **Returns:** Quote comparison and bounded award recommendation.
- **Stops at:** Any purchase above delegation limit or outside approved vendors; requires human click before PO creation.
- **Workload:** 1 small spares purchase · 15,000/yr · 1.0 h → 0.25 h.

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 11,250 h/yr across 90 planners routing & normalising 3-quote RFQs for one-off low-value spares | `11,250 × ₹2,222 × 0.6 = 1.50` | `11,250 × ₹2,222 × 0.6 = 1.50` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — routine low-value 3-quote orchestration; does not prevent unplanned plant stops | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — Counted in R01 (`D4d`) for tail-spend & indirect 3-quote competition; MRO spares Integrity (`D4b`) booked in Agents 1 & 6 | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — small-purchase quoting does not generate gross-margin or yield uplift | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer release booked on this agent* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

---

## 5 · Value Model Inputs (Role-Level Reconciliation)

> All figures are **modelled estimates, to be validated in discovery** (McKinsey + Hindalco), reconciled to `v2/data/decision_benchmarks.md` §§4–5 & §8.

### 5.1 Productivity Basis (Capacity Freed, Not Cash)

- **Seats:** `90` `[assumption: ~1.4 planners per site across 48 plants + 17 mines = 65 sites]`
- **Seniority:** `0.6` (loaded rate `₹2,222/h × 0.6 = ₹1,333.2/h`)
- **Touched hours/seat (before → after):** `894 → 185` (strictly `<900 h/seat` cap; 99% of on-task hours — validate workload in discovery)
- **Saved hours/seat:** `708` *(exact 708.2 h/seat; 63,740 ÷ 90)*
- **Formula:** `saved_hours × ₹2,222 × seniority / 1e7` — 100% of genuine desk-hours freed across all 7 agents are booked on the SG&A capacity line (explicitly labelled **Capacity freed, not cash**; identical in Low and Base).

| Agent | Active Levers | Occ / yr | Hours before | Hours after | Saved h (total) | Productivity (₹ cr/yr) |
|---|---|---:|---:|---:|---:|---:|
| 1 · Sister-Plant Stock Check | Productivity, Integrity (`D4b` 40%) | 20,000 | 30,000 | 5,000 | 25,000 | 3.33 |
| 2 · Part-Code Duplicate Finder | Productivity | 6,000 | 4,500 | 1,200 | 3,300 | 0.44 |
| 3 · Breakdown-Risk Spares Watch | Productivity | 25,000 | 12,500 | 2,500 | 10,000 | 1.33 |
| 4 · Shutdown Kit Check | Productivity | 260 | 3,120 | 780 | 2,340 | 0.31 |
| 5 · Surplus & Slow-Stock | Productivity *(+ `D5c` Cash)* | 780 | 7,800 | 1,950 | 5,850 | 0.78 |
| 6 · Spares Price & OEM-Alternative | Productivity, Integrity (`D4b` 60%) | 15,000 | 7,500 | 1,500 | 6,000 | 0.80 |
| 7 · Small-Purchase Quote | Productivity | 15,000 | 15,000 | 3,750 | 11,250 | 1.50 |
| **Total R07 Productivity** | **7 agents** | | **80,420** *(894/seat)* | **16,680** *(185/seat)* | **63,740** *(708/seat)* | **8.50** |

### 5.2 Role Multi-Lever Summary Table (Low / Base, ₹ cr/yr)

| Agent | Active Levers | Productivity (Low / Base) | Uptime (Low / Base) | Integrity (Low / Base) | Recovery (Low / Base) | Total Low (₹ cr/yr) | Total Base (₹ cr/yr) | Capex Split | Cash Memo *(Outside P&L)* |
|---|---|---:|---:|---:|---:|---:|---:|---|---|
| 1 · Sister-Plant Stock Check | 2 (`Prod, Int`) | 3.33 / 3.33 | 0.00 / 0.00 | 20.24 / 37.94 | 0.00 / 0.00 | 23.57 | **41.28** | ₹0 | ₹0 |
| 2 · Part-Code Duplicate Finder | 1 (`Prod`) | 0.44 / 0.44 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | 0.44 | **0.44** | ₹0 | ₹0 |
| 3 · Breakdown-Risk Spares Watch | 1 (`Prod`) | 1.33 / 1.33 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | 1.33 | **1.33** | ₹0 | ₹0 |
| 4 · Shutdown Kit Check | 1 (`Prod`) | 0.31 / 0.31 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | 0.31 | **0.31** | ₹0 | ₹0 |
| 5 · Surplus & Slow-Stock | 1 (`Prod`) + *Cash* | 0.78 / 0.78 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | 0.78 | **0.78** | ₹0 | **₹119 cr one-off** |
| 6 · Spares Price & OEM-Alternative | 2 (`Prod, Int`) | 0.80 / 0.80 | 0.00 / 0.00 | 30.35 / 56.91 | 0.00 / 0.00 | 31.15 | **57.71** | ₹0 | ₹0 |
| 7 · Small-Purchase Quote | 1 (`Prod`) | 1.50 / 1.50 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | 1.50 | **1.50** | ₹0 | ₹0 |
| **Total R07** | **5×1-lever, 2×2-lever** | **8.50 / 8.50** | **0.00 / 0.00** | **50.59 / 94.86** | **0.00 / 0.00** | **59.09** | **103.35** | **₹0** | **₹119 cr one-off** |

*Note: Totals are computed from exact unrounded figures (Productivity ₹8.4978 cr → ₹8.50 cr; Integrity Low ₹50.59 cr → ₹50.6 cr in benchmark summary, Base ₹94.86 cr → ₹94.9 cr in benchmark summary; Cash Memo ₹119 cr one-off strictly excluded from P&L totals).*

### 5.3 Pool & Ceiling Reconciliation

| Sub-Pool / Uptime ID | Ownership Status | Benchmark Ceiling (Low / Base, ₹ cr/yr) | Booked in R07 (Low / Base, ₹ cr/yr) | Variance / Audit Check |
|---|---|---:|---:|---|
| **`D4b`** · MRO stores & spares dedup, OEM alt & price benchmark (₹5,059 cr) | Owned by R07 — split 40% Agent 1 (`20.24 / 37.94`) + 60% Agent 6 (`30.35 / 56.91`) | 50.6 / 94.9 | 50.59 / 94.86 | At ceiling (exact 100% match) |
| **`D5c` (Cash Memo)** · Spares inventory working-capital release (₹3,956 cr) | Owned by R07 (Agent 5) — strictly outside P&L | ₹119 cr one-off | ₹119 cr one-off | Exact match; ₹0 in P&L |
| *Deferred pools* | `U1b/U2b/U3b` Critical spares breakdown/shutdown Uptime → R12; `D4c-i` R&M rates & `D4d` Tail spend → R01; `D6b` Site bills → R06 | — | 0.00 / 0.00 | Zero overlap verified |

---

## 6 · A day in the life (illustrative composite)

**Today.** At 08:30, a potline gearbox bearing requisition arrives. Deepa searches her plant's item master, finds nothing, emails three sister smelters, and gets one reply by noon. By 16:00 she raises a rush OEM PO at a 24% mark-up — unaware that two identical bearings sit at a sister smelter under a different item code, and a qualified generic bearing is already on a rate contract at another plant. Monthly slow-moving stock reviews slip again.

**With agents.** At 08:30, the **Sister-Plant Stock Check Agent** matches the bearing by OEM number and spec: two idle units at Plant X, 3-day transfer vs 6-week OEM lead time. R12 confirms interchangeability and the Plant Head approves the transfer from his phone. At 10:00, the **Spares Price & OEM-Alternative Agent** flags three draft POs priced 14–22% above recent group purchases and surfaces an approved alternate supplier on two of them. In the afternoon, Deepa reviews 12 duplicate-code merge proposals from the **Part-Code Duplicate Finder Agent** and routes surplus-stock transfer packs from the **Surplus & Slow-Stock Agent**. Nothing posts to ERP without human approval.

---

## 7 · Where the squad stops

| Decision that stays human | Owner |
|---|---|
| Critical & insurance spares stock levels | Plant Head + Reliability & Maintenance Engineer (R12) |
| Inter-plant stock transfers & POs above limit | Plant Head / Plant Commercial (per DoA) |
| Interchangeability & OEM-to-alternate spec approval | Reliability & Maintenance Engineer (R12) |
| Merging duplicate item codes | Data steward + engineer (Project FORCE master data) |
| Stock write-offs & surplus disposals | Plant stock committee / Plant Head |
| Any ERP posting | Only after human approval above |

**The line to say:** *"We don't set your spares policy — we make sure no plant buys a spare the group already owns, or pays an OEM mark-up when a sister plant already has a better rate."*

---

## 8 · Shared with other personas

| Action here | Also on | Same machinery as | Friction | Where ₹ is booked |
|---|---|---|---|---|
| A03/A04 Alert-to-spares & shutdown kits | R12 Reliability & Maintenance Engineer | `#8` spares watch | assembly / consistency | **R12 (`U1b/U2b/U3b` Uptime)**; R07 = ₹0 |
| A01/A02/A06 Dedup, sister stock & price check | R01 Strategic Category Manager | `#8` item matching | recall / consistency | **R07 (`D4b` Integrity + `D5c` Cash)**; R01 = ₹0 |
| A07 Small-purchase 3-quote RFQ | R01 Strategic Category Manager | `#9` tail quotes | volume | **R01 (`D4d`)**; R07 = ₹0 |

---

## 9 · Open questions for discovery (McKinsey + Hindalco)

| # | Question | Agent / pool affected |
|---|---|---|
| 1 | **Decisive:** Do Hindalco India plants share one unified item master or plant-local masters? What about Novelis's 29 plants? | All `#8` agents (`D4b`) |
| 2 | Sample duplicate-code rate and cross-plant unit-price dispersion across 5,000 MRO SKUs? | Agents 1, 2, 6 (`D4b`) |
| 3 | Share of ₹5,059 cr spares bought from proprietary OEMs vs qualified generic/alternate distributors? | Agent 6 (`D4b`) |
| 4 | Exact headcount of MRO & Spares Inventory Planners across India (19 plants + 17 mines) and Novelis (29 plants) — currently assumed 90 seats? | Seats, Productivity |
| 5 | Share of ₹3,956 cr spares inventory untouched for >3 years (surplus/obsolete baseline)? | Agent 5 (`D5c` Cash) |
| 6 | Validate all per-unit desk hours in §5.1 (currently at 99% of 900 h/seat cap) and Plant Head transfer delegation limits. | Productivity, Stops-at |
