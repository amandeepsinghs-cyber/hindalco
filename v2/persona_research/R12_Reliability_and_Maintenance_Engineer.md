# Persona Research: Reliability & Maintenance Engineer (Hindalco)

> **Decision Spine**: Six-Decision Spine (`D1`–`D6`)
> **Role ID**: R12 · **Composite persona**: Lakshmi Iyer (not a real employee) · **Avatar**: `avatars/R12_persona.jpg`
> **Approved exact job title**: **Reliability & Maintenance Engineer** *(aliases: Reliability Engineer, Area Maintenance Engineer — Mech./Elec., Maintenance Planning Engineer)*
> **Business**: India (all major plants & mines; `D6g` OEM rotable warranty Integrity and Productivity seats are strictly India-only; Novelis `D6g` extension `+₹9.44 cr Base` parked as Discovery Upside; `U1b`/`U2b`/`U3b` Uptime carries existing Group discovery watch-item) · **Board Group**: Plant & mine
> **Primary Buying Decision**: **D4 · Sourcing, projects & spares** (`U1b`, `U2b`, `U3b` critical spares stockout Uptime)
> **Secondary Decision(s)**: **D6 · Contract & bill execution** *(`D6g` post-failure OEM rotable warranty & repair-guarantee recovery; site-labour contractor bills `D6b` defer to R06)*, **D3 · Supplier risk & carbon rules** *(single-source critical spare risk; defers to R10)*
> **Seats**: **60** `[assumption]` (~4 engineers across ~15 large India sites; Novelis excluded from Productivity seats) · **Seniority**: **0.6** · **Approver**: **Plant Head**
> **Date / status**: 13 Dec 2026 · Desk research (not practitioner-reviewed)

---

## 0 · Status

### Headline finding

> **Hindalco already runs condition-based maintenance (CBM) agents on >700 critical assets, digital twins at Aditya, Hirakud and Mahan, and a unified reliability-KPI platform linked to ERP (`[filed — IAR pp.85–88, 99]`), so we do not rebuild condition monitoring.** The value gap sits immediately *after* the alert and *after* component failure: turning an equipment-health warning or planned shutdown scope into verified cross-plant spares availability before the machine fails or the shutdown overruns, and matching premature rotable failures against active OEM warranties and workshop rework guarantees before claim windows lapse.
>
> **Modelled multi-lever value (to be validated in discovery):** Across all 7 agents, R12 represents a **modelled Base estimate of ₹22.74 cr/yr** and a **Low floor of ₹13.15 cr/yr**, split cleanly across three orthogonal P&L/capacity lines:
> - **Recurring P&L — Uptime:** **₹17.23 cr/yr Base** (`₹17.2 cr` rounded) / **₹9.84 cr/yr Low** (`₹9.8 cr` rounded), owned exclusively across partitioned Plant Uptime Sub-Pools **`U1b`** (4 India Al smelters, 15 h/unit = ₹31.8 cr gross), **`U2b`** (2 Dahej Cu smelters, 15 h/unit = ₹4.2 cr gross), and **`U3b`** (29 Novelis plants, 8 h/unit = ₹13.2 cr gross) — total gross exposure **₹49.22 cr/yr**, split cleanly between Agent 1 (breakdown-wait slice: 11 h Al/Cu, 6 h Novelis) and Agent 3 (shutdown-overrun slice: 4 h Al/Cu, 2 h Novelis), reconciled to `v2/data/decision_benchmarks.md` §8.2–§8.3.
> - **Recurring P&L — Integrity (`D6g`):** **₹3.86 cr/yr Base / ₹1.66 cr/yr Low** from post-failure OEM rotable warranty & repair-guarantee recovery strictly on the **India-only Standalone basis** matching R12's 60 India seats: **₹1,104 cr** addressable OEM rotables & major equipment rebuilds (`40%` of `₹2,760 cr` filed Standalone Stores & Spares `₹943 cr` + Machinery R&M `₹1,817 cr` × `1.00%/1.75%` × `15%/20%` ≈ `₹26 lakh/site/yr` across ~15 large India complexes), strictly orthogonal to pre-buy spares dedup (`D4b`, R07), pre-award R&M sourcing (`D4c-i`, R01), and post-signature site-labour bills (`D6b`, R06). Extending `D6g` globally to Novelis Reliability EMRA Leaders (`₹2,696 cr` additional Novelis/subs rotables) is parked strictly as a **Discovery Upside** (`+₹9.44 cr Base`, §9 Q3, Q5).
> - **Workforce Capacity Freed — Productivity (not cash):** **₹1.65 cr/yr** (Low & Base), freeing **12,350 h/yr** (**206 h/seat/yr** across 60 India seats at seniority 0.6; touched hours `282 → 76 h/seat`, strictly `<900 h/seat`).
> - **Recovery / Capex Avoidance / Cash Memo:** **₹0** here. Spares price/deduplication (`D4b`) and spares Cash (`D5c`) belong to R07, pre-award R&M contracting (`D4c-i`) to R01, post-signature site-labour & measurement-book contractor bills (`D6b`) to R06, supplier disruption (`U1a/U2a/U3a`) to R10, and capex bid awards (`D4a`) to R05 — all booked **₹0** here.

### Confidence

| | |
|---|---|
| **Persona** | Reliability & Maintenance Engineer · R12 · standard industrial asset-management title (spares criticality, repair-vs-replace, shutdown scope) |
| **Research status** | Desk research anchored to FY26 IAR / Novelis 10-K via `v2/data/hindalco_value_estate.md` and `v2/data/decision_benchmarks.md`. Not practitioner-reviewed. |
| **Competency standard used** | SMRP Body of Knowledge (5 pillars), ISO 55001 (asset management), ISO 14224 (failure data), ISO 17359 (condition monitoring), SAE JA1011 (RCM) `[unverified — search summary; standards not opened]` |
| **Standard coverage** | 4 of 5 SMRP pillars mapped; 1 out of scope (organisation & leadership) |
| **Actions cited** | 15 of 15 trace to a standard or Hindalco filing, each mapped to `D3`, `D4`, or `D6` |
| **Benchmarks & timings** | Asset-hour values are `[derived]` from filed FY26 EBITDA; breakdown-wait hours (15 h Al/Cu, 8 h Novelis), 20%–35% agent shares, timings & seats are `[assumption]`; BCG/McKinsey MRO reliability benchmarks are `[unverified — search summary]` |
| **Known gaps** | Hindalco does not disclose spares-caused breakdown hours or shutdown overruns; decisive discovery check is whether existing CBM agents already trigger cross-plant spares checks (§9 Q1) |

---

## 1 · The role

**One line.** Turns equipment condition alerts, failure history, and shutdown plans into verified spares readiness, criticality rankings, repair-vs-replace decisions, and technical bid evaluations across Hindalco's smelters, refineries, CPPs, and rolling mills.

**Why their output matters.** Every critical-path hour lost waiting for a missing spare costs filed operating margin: **₹0.53 cr/h** per India aluminium smelter (4 smelters = ₹2.14 cr/h; CPP trips protect the same smelter-hour and are never double-counted), **₹0.14 cr/h** per copper smelter (2 smelters = ₹0.28 cr/h), and **₹0.057 cr/h** per Novelis plant (29 plants = ₹1.66 cr/h, actual-throughput basis) `[derived — hindalco_value_estate.md §5]`. Across the group, Hindalco spends **₹5,059 cr/yr** on stores & spares and **₹4,418 cr/yr** on machinery repairs `[filed — IAR Note 24 pp.667–668]`.

**They do NOT own (explicit single-booking deferrals):**

| Not theirs | Whose | Booked here |
|---|---|---|
| MRO spares deduplication, OEM alt sourcing & price benchmarks | MRO & Spares Inventory Planner (R07) | ₹0 (`D4b`, `D5c` Cash) |
| Pre-award R&M rate-card & service contracting | Strategic Category Manager (R01) | ₹0 (`D4c-i`) |
| Post-signature site-labour & measurement-book contractor bills | Site Commercial & Contracts Manager (R06) | ₹0 (`D6b` — distinct from `D6g` OEM warranty) |
| Capex EPC/equipment bid awards | Capital Projects Procurement Manager (R05) | ₹0 (`D4a`) |
| Supplier disruption early warning & ESG compliance | Responsible Sourcing & CBAM Compliance Manager (R10) | ₹0 (`U1a`, `U2a`, `U3a`) |
| Process setpoints & raw-material feed specs | Smelter Process Engineer (R11) | ₹0 |
| Final approval of transfers, stock policy & unit outages | Plant Head (R15) | ₹0 |

**Variants.** (a) **Reliability engineer** — failure analysis, RCM criticality, spares strategy, sole-source obsolescence. (b) **Area maintenance engineer** — shutdown scope-to-kit planning, repair-vs-replace cases, rotable repair tracking, technical bid evaluation. At Hindalco plants, both roles sit at the procurement/stores interface and are covered together here.

### Where the work happens

| | |
|---|---|
| **Work setting** | Maintenance engineering office beside the plant workshop; daily walks through potlines, CPPs, refineries, or rolling mills `inferred` |
| **What they can reach** | Two screens (ERP maintenance & stores, unified reliability analytics platform, CBM alerts); phone and radio on the plant floor `[filed — IAR pp.85–88, 99]` |
| **Shift pattern** | Day roster with call-out for critical breakdowns; peak load during planned unit shutdowns and potline relinings |
| **Where the record lives** | ERP (work orders, stores, POs); CBM & analytics platform (alerts, KPIs); repair-vendor warranty history and technical bid comparisons in email/spreadsheets `inferred` |

---

## 2 · Sources & competency standards

### Competency standards

1. `[SMRP-BOK]` SMRP Body of Knowledge — five pillars (business & management, manufacturing process reliability, equipment reliability, organisation & leadership, work management) `[unverified — search summary]`.
2. `[ISO-55001]` ISO 55001:2024 — Risk-based asset decisions and lifecycle (repair vs replace) `[unverified — search summary]`.
3. `[ISO-14224]` ISO 14224 — Equipment hierarchy and failure taxonomy `[unverified — search summary]`.
4. `[ISO-17359]` ISO 17359 — Condition monitoring alert → diagnosis → action chain `[unverified — search summary]`.
5. `[SAE-JA1011]` SAE JA1011 — RCM criticality and consequence-based maintenance strategy `[unverified — search summary]`.

### Citation table

| Key | Citation | Type | What it gave |
|---|---|---|---|
| `[ESTATE]` | `v2/data/hindalco_value_estate.md` §§2.2, 5, 7 (FY26 IAR pp.22–25, 74, 76, Note 24; Q4P; 10-K) | Primary filings & derived | Asset-hour anchors (₹0.53 cr/h Al, ₹0.14 cr/h Cu, ₹0.057 cr/h Novelis); ₹5,059 cr spares; ₹4,418 cr machinery repairs |
| `[BENCH]` | `v2/data/decision_benchmarks.md` §§3–6, §8 & §9 | Benchmark & single-booking map | Partitioned Uptime pools `U1b`, `U2b`, `U3b` (gross ₹49.22 cr/yr; Low ₹9.84 cr / Base ₹17.23 cr); India-only OEM rotable warranty Integrity `D6g` (₹1,104 cr addressable slice = 40% of ₹2,760 cr Standalone; Low ₹1.66 cr / Base ₹3.86 cr); industrial MRO warranty-recovery benchmarks `[unverified — search summary]` |
| `[ROSTER]` | `v2/persona_research/PERSONA_ROSTER.md` | Approved roster | Exact job title (*Reliability & Maintenance Engineer*), 60 India seats, seniority 0.6, Plant Head approver |
| `[HR-03]` | Hindalco research note 03 (cites FY26 IAR pp.85–88, 99, 277–282) | Research note on filings | CBM agents on >700 critical assets, digital twins, unified reliability-KPI platform, ERP |
| `[BCG-REL]` | BCG / McKinsey MRO reliability & predictive spares alignment benchmarks (via `[BENCH]` §6) | `[unverified — search summary]` | Double-digit OEE/uptime gains from linking predictive maintenance alerts to spares readiness |

### Incumbent stack (vendor names allowed only here)

| System (Hindalco, as filed) | What it already covers | Source | Doc date |
|---|---|---|---|
| Condition-based maintenance agents (>700 critical assets) | Equipment health alerts | `[HR-03 → IAR pp.85–88]` | FY26 IAR |
| Unified analytics platform integrated with core ERP | Maintenance and reliability KPIs (availability, MTBF) | `[HR-03 → IAR p.99]` | FY26 IAR |
| Digital twins (Aditya, Hirakud, Mahan) | Process and asset optimisation | `[HR-03 → IAR pp.85–88]` | FY26 IAR |
| Oracle E-Business Suite ("Ekaayan") | Work orders, PM schedules, stores, POs | `[HR-03 → IAR p.282]` | FY26 IAR |
| Digital vendor-onboarding tool | Supplier risk at onboarding and renewal | `[HR-03 → IAR p.277]` | FY26 IAR |

**Gap left open by incumbent stack.** Equipment alerts and reliability KPIs already exist, but no disclosed tool automatically bridges a CBM alert or shutdown scope to cross-plant spares availability, checks rotable repair warranties against repeat failures, or monitors sole-source obsolescence on critical-asset bills of materials (`negative search, 2026-12`; confirm CBM-to-stores link in discovery §9 Q1).

---

## 3 · Operational Actions (exactly 15)

Bucket: **B1** agent prepares, human decides · **B2** existing system runs it · **B3** human end to end.

| # | Action (≤ 48 chars) | Decision | Source | Scope | Bucket | Freq | Time / occ | Friction | Agent |
|---|---|---|---|---|---|---|---|---|---|
| A01 | Turn asset alerts into spares readiness checks | **D4** | `[ISO-17359]` `[BENCH U1b/U2b/U3b]` | plant | B1 | Daily | hours | assembly | Alert-to-Spares Readiness Agent |
| A02 | Rank asset criticality and insurance spares | **D4** | `[SAE-JA1011]` `[ISO-55001]` | estate | B1 | Yearly / asset | hours | consistency | Criticality & Spares Strategy Agent |
| A03 | Convert shutdown scope into verified kit list | **D4** | `[SMRP-BOK P5]` `[BENCH U1b/U2b/U3b]` | plant | B1 | Per shutdown | days | assembly | Shutdown Scope & Kit Agent |
| A04 | Build repair-versus-replace lifecycle case | **D4** | `[ISO-55001]` `[SMRP-BOK P1]` | plant | B1 | ~150 / yr | days | calculation | Repair-or-Replace Case Agent |
| A05 | Track rotable repair turnaround and warranty | **D6** | `[ISO-14224]` `[SMRP-BOK P5]` `[BENCH D6g]` | estate | B1 | Per repair | hours | traceability | Repair Vendor & Warranty Agent |
| A06 | Verify contractor work before bill sign-off | **D6** | `[SMRP-BOK P5]` `inferred` | plant | B1 | Monthly | hours | traceability | Repair Vendor & Warranty Agent |
| A07 | Monitor sole-source and obsolete critical parts | **D3** | `[ISO-55001]` `[SAE-JA1011]` | estate | B1 | Quarterly | hours | recall | Critical-Part Supplier Risk Agent |
| A08 | Evaluate technical bids for spares and repairs | **D4** | `[SMRP-BOK P1]` | estate | B1 | Weekly | days | consistency | Technical Bid Comparison Agent |
| A09 | Review slow-moving and insurance spares list | **D4** | `[SMRP-BOK P5]` | estate | B1 | Yearly | hours | assembly | Criticality & Spares Strategy Agent |
| A10 | Lead root-cause failure analysis on breakdowns | **D4** | `[ISO-14224]` `[SMRP-BOK P2]` | plant | B3 | Per event | days | recall | — |
| A11 | Monitor equipment condition and raise alerts | **D4** | `[ISO-17359]` `[HR-03]` | estate | B2 | Continuous | system | volume | — (CBM agents >700 assets) |
| A12 | Raise and schedule PM work orders in ERP | **D4** | `[SMRP-BOK P5]` `[HR-03]` | plant | B2 | Daily | minutes | execution | — (ERP maintenance) |
| A13 | Report availability and MTBF reliability KPIs | **D4** | `[ISO-14224]` `[HR-03]` | estate | B2 | Monthly | system | assembly | — (unified analytics platform) |
| A14 | Isolate, permit and execute field repairs | **D4** | `[SMRP-BOK P5]` | task | B3 | Daily | hours | physical | — |
| A15 | Decide unit outage or maintenance deferral | **D4** | `[SAE-JA1011]` | plant | B3 | Per event | hours | judgment | — (Engineer + Plant Head) |

**Split: B1 = 9 · B2 = 3 · B3 = 3.** Every `B1` action maps to one of the 7 agents in §4.

### Two lines on key upstream & execution actions

- **A01 · Alert-to-spares readiness (`D4`, B1):** CBM alerts trigger work orders, but engineers still phone stores separately; Agent 1 automatically checks cross-plant spares and open orders against predicted failure time before breakdown occurs.
- **A02, A09 · Asset criticality & insurance-spares review (`D4`, B1):** Scattered failure history causes stale criticality rankings and misallocated insurance spares; Agent 2 compiles RCM evidence packs while engineers and Plant Head decide keep/dispose.
- **A03 · Shutdown scope-to-kit verification (`D4`, B1):** Turning an agreed shutdown scope into a dated materials kit is manual today, risking critical-path overruns; Agent 3 derives the kit from BoMs and flags delivery gaps weeks ahead.
- **A04 · Repair-vs-replace lifecycle case (`D4`, B1):** Built on stale prices in ad-hoc spreadsheets; Agent 4 assembles current quotes, lead times, and repair history into a one-page lifecycle comparison.
- **A05–A06 · Rotable repair warranty & technical completion (`D6`, B1):** Rotable history sits in email/free text, letting premature failures inside OEM warranty or workshop rework guarantees get paid again; Agent 5 links serial numbers, install dates, and run-hours to active warranty terms (`D6g` Integrity booked here; site-labour contractor bill checks `D6b` remain booked in R06, `₹0` here).
- **A07 · Sole-source & obsolete critical parts (`D3`, B1):** Engineers hear late when a sole OEM discontinues a critical component; Agent 6 flags single-source critical parts with risk signals (disruption value booked in R10, `₹0` here).
- **A08 · Technical bid evaluation (`D4`, B1):** Line-by-line spec checks across 60-page offers take days; Agent 7 produces a page-referenced technical deviation matrix (award integrity booked in R05/R01, `₹0` here).
- **A11–A13 · Existing CBM, ERP & KPI analytics (`D4`, B2):** Already live across >700 assets and ERP `[filed — IAR pp.85–88, 99]`; consumed, not rebuilt.
- **A10, A14–A15 · RCFA, physical repairs & outage calls (`D4`, B3):** Stays human with engineers, crews, and Plant Head.

---

## 4 · Candidate Agents (7)

### Summary

| # | Agent | Portfolio mapping | Decision | Active Levers (1–4) | Sub-Pool / Uptime IDs | Actions | Priority — and why |
|---|---|---|---|---|---|---|---|
| 1 | Alert-to-Spares Readiness Agent | **`#8`** Spares de-duplicator | **D4** | 2 (`Productivity, Uptime`) | `SG&A capacity`, **`U1b`, `U2b`, `U3b`** *(breakdown-wait slice)* | A01 | P1 — hero demo; links >700 live CBM alerts to cross-plant stock |
| 2 | Criticality & Spares Strategy Agent | **`#8`** facet | **D4** | 1 (`Productivity`) | `SG&A capacity` | A02, A09 | P2 — feeds R07's stocking & insurance-spares policy |
| 3 | Shutdown Scope & Kit Agent | **`#8`** facet (shared with R07) | **D4** | 2 (`Productivity, Uptime`) | `SG&A capacity`, **`U1b`, `U2b`, `U3b`** *(shutdown-overrun slice)* | A03 | P1 — eliminates critical-path shutdown overruns from missing parts |
| 4 | Repair-or-Replace Case Agent | Role-specific | **D4** | 1 (`Productivity`) | `SG&A capacity` | A04 | P3 — faster, fact-based lifecycle decisions on major rotables |
| 5 | Repair Vendor & Warranty Agent | **`#12`** facet | **D6** | 2 (`Productivity, Integrity`) | `SG&A capacity`, **`D6g`** *(defers `D6b`/`D4c-i`/`D4b` to R06/R01/R07)* | A05, A06 | P1 — recovers missed India OEM rotable warranties & repair guarantees (₹3.86 cr Base Integrity on ₹1,104 cr Standalone slice); feeds R06 technical sign-off |
| 6 | Critical-Part Supplier Risk Agent | **`#6`** facet | **D3** | 1 (`Productivity`) | `SG&A capacity` *(defers `U1a/U2a/U3a` to R10)* | A07 | P3 — watches sole-source & OEM end-of-life on critical BoMs |
| 7 | Technical Bid Comparison Agent | **`#7`** facet | **D4** | 1 (`Productivity`) | `SG&A capacity` *(defers `D4a`/`D4c-i` to R05/R01)* | A08 | P2 — shared `#7` engine for spares/repair technical offers |

---

#### Agent 1 · Alert-to-Spares Readiness Agent · `D4` · Active Levers: `Productivity, Uptime` · `A01`

- **Reads:** Live CBM alerts (asset ID, failure mode, predicted time-to-failure), equipment bills of materials (BoMs), cross-plant ERP stock balances, R07's matched part clusters, open POs, and supplier lead times.
- **Does:** Maps each actionable alert to required spares, checks on-site stock, sister-plant availability, repair-vendor status, and open PO ETAs, and flags any gap where replenishment lead time exceeds predicted failure window.
- **Returns:** Work-order readiness card ("Impeller held at Plant X under code Y; 3-day transfer vs 2-week failure window") with match confidence.
- **Stops at:** Initiating transfers, raising POs, or confirming non-exact part interchangeability. The engineer verifies part fit; the **Plant Head** approves transfers before ERP posting.
- **Workload:** 1 actionable alert checked · 2,100/yr (>700 assets × 3) · 1.5 h → 0.25 h.

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 2,625 h/yr across 60 India engineers checking cross-plant spares readiness on >700 CBM alerts | `2,625 × ₹2,222 × 0.6 = 0.35` | `2,625 × ₹2,222 × 0.6 = 0.35` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | YES | `U1b`, `U2b`, `U3b` *(breakdown-wait slice)* | Prevents breakdown-wait downtime (`4 Al × 11 h × 0.53 + 2 Cu × 11 h × 0.14 + 29 Novelis × 6 h × 0.057 = ₹36.32 cr` gross) | `36.32 × 20% = 7.26` | `36.32 × 35% = 12.71` | Recurring P&L | `[derived — estate §5; unverified — search summary; assumption]` |
| **Integrity** | NO | `none` | ₹0 — Counted in R07 (`D4b`) for duplicate-buy & spares price avoidance | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — protects operating contribution margin via Uptime; does not alter metal yield or alloy spread | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — spares inventory release counted in R07 (`D5c`)* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

#### Agent 2 · Criticality & Spares Strategy Agent · `D4` · Active Levers: `Productivity` · `A02, A09`

- **Reads:** Asset register, consequence matrix, work-order and failure history, CBM alert logs, spares stock, and supplier lead times.
- **Does:** Populates RCM criticality templates per asset, flags mismatches between asset criticality and spares cover, and maps slow-moving/insurance spares to the parent assets they protect.
- **Returns:** Draft criticality ranking and keep/dispose review pack with supporting history.
- **Stops at:** Finalising criticality rankings or disposing of insurance spares. Engineer and **Plant Head** decide.
- **Workload:** 1 asset reviewed · 1,000/yr · 3.0 h → 1.0 h.

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 2,000 h/yr across 60 India engineers compiling annual RCM criticality & insurance-spares packs | `2,000 × ₹2,222 × 0.6 = 0.27` | `2,000 × ₹2,222 × 0.6 = 0.27` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — annual spares-policy governance; operational spares breakdown/shutdown Uptime (`U1b/U2b/U3b`) is booked in Agents 1 & 3 | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — Counted in R07 (`D4b`) for MRO spares spend optimisation | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — asset criticality ranking does not generate commercial or yield spread | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — Counted in R07 (`D5c`) for slow-moving & insurance spares working-capital release* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

#### Agent 3 · Shutdown Scope & Kit Agent · `D4` · Active Levers: `Productivity, Uptime` · `A03`

- **Reads:** Approved shutdown/reline scope, standard maintenance task lists, equipment BoMs, ERP stock/reservations, and open PO delivery schedules.
- **Does:** Converts the agreed shutdown scope into a complete dated materials kit, reconciles every item against stock and open orders, and flags critical-path shortages weeks before the stop.
- **Returns:** Shutdown kit status tracker and dated shortage escalation list.
- **Stops at:** Modifying shutdown scope, dates, or raising rush POs. Engineer and **Plant Head** decide.
- **Workload:** 1 shutdown scope-to-kit · 240/yr (~40 major + 200 minor India shutdowns) · 16.0 h → 4.0 h.

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 2,880 h/yr across 60 India engineers converting 240 annual shutdown scopes into dated spares kits | `2,880 × ₹2,222 × 0.6 = 0.38` | `2,880 × ₹2,222 × 0.6 = 0.38` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | YES | `U1b`, `U2b`, `U3b` *(shutdown-overrun slice)* | Prevents critical-path shutdown overruns (`4 Al × 4 h × 0.53 + 2 Cu × 4 h × 0.14 + 29 Novelis × 2 h × 0.057 = ₹12.91 cr` gross) | `12.91 × 20% = 2.58` | `12.91 × 35% = 4.52` | Recurring P&L | `[derived — estate §5; unverified — search summary; assumption]` |
| **Integrity** | NO | `none` | ₹0 — Counted in R07 (`D4b`) for spares pricing and R01 (`D4c-i`) for shutdown contractor rate cards | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — prevents critical-path shutdown overruns (Uptime); does not alter metal yield or commercial margin | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer release owned by R12* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

#### Agent 4 · Repair-or-Replace Case Agent · `D4` · Active Levers: `Productivity` · `A04`

- **Reads:** Equipment repair cost & failure history, current repair quote, new-unit price and lead time, remaining useful life estimate, and asset criticality.
- **Does:** Builds a deterministic ISO 55001 lifecycle cost comparison (repair vs new replacement) with sensitivity to downtime risk.
- **Returns:** One-page repair-or-replace business case with cited inputs.
- **Stops at:** Making the replacement call or approving capex. Engineer recommends; **Plant Head** approves within delegation.
- **Workload:** 1 lifecycle case · 150/yr · 8.0 h → 2.5 h.

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 825 h/yr across 60 India engineers building ISO 55001 repair-vs-replace lifecycle business cases | `825 × ₹2,222 × 0.6 = 0.11` | `825 × ₹2,222 × 0.6 = 0.11` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — lifecycle replacement evaluation; spares-caused unplanned downtime (`U1b/U2b/U3b`) is booked in Agents 1 & 3 | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — Counted in R01 (`D4c-i`) for repair contracting and R05 (`D4a`) for capital replacement awards | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — lifecycle cost comparison does not generate gross-margin or yield uplift | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer release owned by this agent* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

#### Agent 5 · Repair Vendor & Warranty Agent · `D6` · Active Levers: `Productivity, Integrity` · `A05, A06`

- **Reads:** Repair POs and invoices, OEM warranty and rework-guarantee clauses in the contract tool, rotable serial numbers, install dates, run-hours, work-order failure history, and post-reinstall CBM alerts.
- **Does:** Matches premature CMMS component failures to active OEM warranties and repair-shop rework guarantees within 30–90 day claim windows, tracks repair-shop turnaround against contract SLAs, and prepares technical completion checklists ahead of R06 bill certification.
- **Returns:** Repair-vendor scorecard, draft OEM warranty / rework claim evidence pack, and technical completion sign-off pack.
- **Stops at:** Issuing claims or certifying bills. Buyers issue warranty claims; R06 / Engineer-in-Charge certifies site-labour contractor bills (`D6b` booked in R06, `D4c-i` in R01, `D4b` in R07; post-failure OEM rotable warranty & repair-guarantee recovery `D6g` is single-booked here).
- **Workload:** 1 rotable repair checked · 1,200/yr · 1.0 h → 0.25 h.

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 900 h/yr across 60 India engineers checking rotable warranty periods & technical completion before R06 billing | `900 × ₹2,222 × 0.6 = 0.12` | `900 × ₹2,222 × 0.6 = 0.12` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — post-repair SLA & warranty tracking; spares breakdown uptime (`U1b/U2b/U3b`) is booked in Agents 1 & 3 | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | YES | `D6g` | Post-failure OEM warranty & workshop repair-guarantee recovery strictly on India-only Standalone basis matching R12's 60 India seats: ₹1,104 cr addressable OEM rotables & external rebuilds (40% of ₹2,760 cr filed Standalone Stores & Spares ₹943 cr + Machinery R&M ₹1,817 cr; orthogonal to pre-buy dedup `D4b`, pre-award R&M `D4c-i` & site labour `D6b`; Novelis extension `+₹9.44 cr Base` parked as Discovery Upside) | `1,104 × 1.00% × 15% = 1.66` | `1,104 × 1.75% × 20% = 3.86` | Recurring P&L | `[filed — IAR Std Note 24 p.815; unverified — search summary; assumption]` |
| **Recovery** | NO | `none` | ₹0 — warranty enforcement is post-failure cost recovery/avoidance (Integrity), not commercial or metal-yield margin uplift | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer release owned by this agent* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

#### Agent 6 · Critical-Part Supplier Risk Agent · `D3` · Active Levers: `Productivity` · `A07`

- **Reads:** Critical-asset BoMs, part-to-supplier mappings, R10's supplier-risk radar signals (`#6`), and OEM end-of-life/obsolescence notices.
- **Does:** Identifies critical spares with single-source exposure or active OEM/supplier risk signals.
- **Returns:** Quarterly sole-source criticality watchlist with suggested mitigations (last-time buy, alternate qualification).
- **Stops at:** Qualifying alternates or buying stock. Engineer and category buyer decide; supplier-disruption Uptime (`U1a/U2a/U3a`) is booked once in R10 (`₹0` here).
- **Workload:** 1 critical part reviewed quarterly · 1,200/yr (300 × 4) · 0.75 h → 0.15 h.

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 720 h/yr across 60 India engineers maintaining quarterly sole-source & OEM-obsolescence watchlists | `720 × ₹2,222 × 0.6 = 0.10` | `720 × ₹2,222 × 0.6 = 0.10` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — Counted in R10 (`U1a`, `U2a`, `U3a`) for supplier/OEM disruption early warning | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — sole-source risk monitoring does not directly price spend | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — obsolescence watchlist does not generate margin or yield uplift | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer release owned by this agent* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

#### Agent 7 · Technical Bid Comparison Agent · `D4` · Active Levers: `Productivity` · `A08`

- **Reads:** Technical specifications, supplier technical offers, and historical supplier quality/reliability records.
- **Does:** Maps each offer clause-by-clause against technical specs and lists deviations, missing datasheets, and non-compliances with page references.
- **Returns:** Technical compliance matrix and deviation log.
- **Stops at:** Technical acceptance or commercial award. Engineer signs off technical compliance; R01/R05 own commercial awards (`₹0` here).
- **Workload:** 1 technical evaluation · 600/yr · 6.0 h → 2.0 h.

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 2,400 h/yr across 60 India engineers mapping 60-page spares/repair technical offers against specs | `2,400 × ₹2,222 × 0.6 = 0.32` | `2,400 × ₹2,222 × 0.6 = 0.32` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — pre-award technical spec review; does not directly prevent unplanned plant stops | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — Counted in R05 (`D4a`) for capex awards and R01 (`D4c-i`) for R&M service awards | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — technical compliance verification does not generate commercial or yield spread | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer release owned by this agent* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

---

## 5 · Value Model Inputs (Role-Level Reconciliation)

> All figures are **modelled estimates, to be validated in discovery** (McKinsey + Hindalco), reconciled to `v2/data/decision_benchmarks.md` §§4–5, §8 & §9.

### 5.1 Productivity Basis (Capacity Freed, Not Cash)

- **Seats:** `60` `[assumption: ~4 reliability/maintenance engineers across ~15 large India sites; Novelis excluded from Productivity seats until confirmed]`
- **Seniority:** `0.6` (loaded rate `₹2,222/h × 0.6 = ₹1,333.2/h`)
- **Touched hours/seat (before → after):** `282 → 76` (strictly `<900 h/seat` cap; 31% of on-task hours)
- **Saved hours/seat:** `206` *(exact 205.8 h/seat; 12,350 ÷ 60)*
- **Formula:** `saved_hours × ₹2,222 × seniority / 1e7` — 100% of genuine desk-hours freed across all 7 agents are booked on the SG&A capacity line (explicitly labelled **Capacity freed, not cash**; identical in Low and Base).

| Agent | Active Levers | Occ / yr | Hours before | Hours after | Saved h (total) | Productivity (₹ cr/yr) |
|---|---|---:|---:|---:|---:|---:|
| 1 · Alert-to-Spares Readiness | Productivity, Uptime (`U1b/U2b/U3b`) | 2,100 | 3,150 | 525 | 2,625 | 0.35 |
| 2 · Criticality & Spares Strategy | Productivity | 1,000 | 3,000 | 1,000 | 2,000 | 0.27 |
| 3 · Shutdown Scope & Kit | Productivity, Uptime (`U1b/U2b/U3b`) | 240 | 3,840 | 960 | 2,880 | 0.38 |
| 4 · Repair-or-Replace Case | Productivity | 150 | 1,200 | 375 | 825 | 0.11 |
| 5 · Repair Vendor & Warranty | Productivity, Integrity (`D6g`) | 1,200 | 1,200 | 300 | 900 | 0.12 |
| 6 · Critical-Part Supplier Risk | Productivity | 1,200 | 900 | 180 | 720 | 0.10 |
| 7 · Technical Bid Comparison | Productivity | 600 | 3,600 | 1,200 | 2,400 | 0.32 |
| **Total R12 Productivity** | **7 agents** | | **16,890** *(282/seat)* | **4,540** *(76/seat)* | **12,350** *(206/seat)* | **1.65** |

### 5.2 Role Multi-Lever Summary Table (Low / Base, ₹ cr/yr)

| Agent | Active Levers | Productivity (Low / Base) | Uptime (Low / Base) | Integrity (Low / Base) | Recovery (Low / Base) | Total Low (₹ cr/yr) | Total Base (₹ cr/yr) | Capex Split | Cash Memo |
|---|---|---:|---:|---:|---:|---:|---:|---|---|
| 1 · Alert-to-Spares Readiness | 2 (`Prod, Upt`) | 0.35 / 0.35 | 7.26 / 12.71 | 0.00 / 0.00 | 0.00 / 0.00 | 7.61 | **13.06** | ₹0 | ₹0 |
| 2 · Criticality & Spares Strategy | 1 (`Prod`) | 0.27 / 0.27 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | 0.27 | **0.27** | ₹0 | ₹0 |
| 3 · Shutdown Scope & Kit | 2 (`Prod, Upt`) | 0.38 / 0.38 | 2.58 / 4.52 | 0.00 / 0.00 | 0.00 / 0.00 | 2.97 | **4.90** | ₹0 | ₹0 |
| 4 · Repair-or-Replace Case | 1 (`Prod`) | 0.11 / 0.11 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | 0.11 | **0.11** | ₹0 | ₹0 |
| 5 · Repair Vendor & Warranty | 2 (`Prod, Int`) | 0.12 / 0.12 | 0.00 / 0.00 | 1.66 / 3.86 | 0.00 / 0.00 | 1.78 | **3.98** | ₹0 | ₹0 |
| 6 · Critical-Part Supplier Risk | 1 (`Prod`) | 0.10 / 0.10 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | 0.10 | **0.10** | ₹0 | ₹0 |
| 7 · Technical Bid Comparison | 1 (`Prod`) | 0.32 / 0.32 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | 0.32 | **0.32** | ₹0 | ₹0 |
| **Total R12** | **4×1-lever, 3×2-lever** | **1.65 / 1.65** | **9.84 / 17.23** | **1.66 / 3.86** | **0.00 / 0.00** | **13.15** | **22.74** | **₹0** | **₹0** |

*Note: Exact unrounded sums: Productivity ₹1.6465 cr → ₹1.65 cr; Uptime Low ₹9.845 cr (₹9.8 cr in benchmark summary), Base ₹17.228 cr (₹17.2 cr in benchmark summary); Integrity (`D6g`, India Standalone basis) Low ₹1.656 cr → ₹1.66 cr, Base ₹3.864 cr → ₹3.86 cr; Total Low ₹13.1475 cr → ₹13.15 cr, Base ₹22.7385 cr → ₹22.74 cr (100% Recurring P&L + Capacity Freed; ₹0 Capex; ₹0 Cash Memo).*

### 5.3 Pool & Ceiling Reconciliation

| Sub-Pool / Uptime ID | Ownership Status | Physical / Spend Ceiling (Hours or Gross ₹ cr/yr) | Booked in R12 (Low / Base, ₹ cr/yr) | Variance / Audit Check |
|---|---|---:|---:|---|
| **`U1b`** · India Al smelters (4) critical spares stockout | Owned by R12 — Agent 1 (11 h/unit) + Agent 3 (4 h/unit) = 15 h/unit | 60 smelter-h / ₹31.80 cr | 6.36 / 11.13 | At ceiling (20%/35%; CPP trips never stacked) |
| **`U2b`** · Dahej Cu smelters (2) critical spares stockout | Owned by R12 — Agent 1 (11 h/unit) + Agent 3 (4 h/unit) = 15 h/unit | 30 smelter-h / ₹4.20 cr | 0.84 / 1.47 | At ceiling (20%/35%) |
| **`U3b`** · Novelis plants (29) rolling/remelt spares stockout | Owned by R12 — Agent 1 (6 h/unit) + Agent 3 (2 h/unit) = 8 h/unit | 232 plant-h / ₹13.22 cr | 2.64 / 4.63 | At ceiling (20%/35%) |
| **Subtotal `U1b + U2b + U3b`** | **Single-owned by R12** | **322 asset-h / ₹49.22 cr** | **9.84 / 17.23** | **Exact match to §8.2–§8.3 ceiling** |
| **`D6g`** · India OEM rotable spares & major equipment warranty recovery | **Single-owned by R12 — Agent 5** | ₹1,104 cr *(40% of ₹2,760 cr filed Standalone spares ₹943 + machinery R&M ₹1,817)* | **1.66 / 3.86** *(1.00%×15% / 1.75%×20%)* | **Within ceiling** *(Strictly India-only matching 60 India seats; combined Cons Stores+R&M Base 1.645%; Novelis extension +₹9.44 cr Base parked as Discovery Upside)* |
| *Deferred pools* | `D4b` & `D5c` Spares price/dedup & Cash → R07; `D4c-i` R&M contracting → R01; `D6b` Site-labour contractor bills → R06; `D4a` Capex awards → R05; `U1a/U2a/U3a` Supplier disruption → R10 | — | 0.00 / 0.00 | Zero overlap verified |

---

## 6 · A day in the life (illustrative composite)

**Today.** At 08:00, the CBM dashboard flags rising vibration on a CPP boiler-feed pump. Lakshmi raises a work order and phones stores for the spare impeller — none on site. She emails two sister plants while juggling a 60-page technical bid for refractory anchors and a gearbox just returned from a repair shop that looks familiar from eight months ago. The rush OEM order quotes three weeks; the pump fails in two, extending a critical-path outage.

**With agents.** At 08:05, the **Alert-to-Spares Readiness Agent** attaches a readiness card to the work order: matching impeller held at a sister plant under a different code, 3-day transfer drafted. Lakshmi confirms fit, plans the swap for Saturday's window, and the Plant Head approves the transfer. At 11:00, the **Repair Vendor & Warranty Agent** flags that the returning gearbox failed seven months after its last rebuild — inside a 12-month warranty — and hands a draft claim to the buyer. At 14:00, the **Technical Bid Comparison Agent** lists 11 spec deviations across four refractory offers with page citations, and the **Shutdown Scope & Kit Agent** highlights two amber kit shortages three weeks ahead of next month's stop.

---

## 7 · Where the squad stops

| Decision that stays human | Owner |
|---|---|
| Failure diagnosis & maintenance scope | Reliability & Maintenance Engineer |
| Criticality rankings & insurance-spares disposal | Engineer + Plant Head |
| Repair-vs-replace capital decision | Engineer + Plant Head (per DoA) |
| Inter-plant spares transfers | Plant Head |
| Purchases, warranty claims & commercial awards | Buyers under CPO (R01 / R05 / R07) |
| Certifying maintenance contractor bills | Site Commercial & Contracts Manager (R06) |
| Taking a critical unit offline or deferring maintenance | Engineer + Plant Head |
| Isolation, permits & physical repairs | Shift in-charge and maintenance crews |

**The line to say:** *"Your plants already know when a critical machine is getting sick — we make sure the spare, the shutdown kit, and the right repair vendor are ready before it stops."*

---

## 8 · Shared with other personas

| Action here | Also on | Same machinery as | Friction | Where ₹ is booked |
|---|---|---|---|---|
| A01 Alert-to-spares readiness | R07 MRO & Spares Inventory Planner, R15 Plant Head | `#8` spares watch | assembly | **R12 (`U1b/U2b/U3b` Uptime)**; R07/R15 = ₹0 |
| A03 Shutdown scope & kit | R07 MRO & Spares Inventory Planner, R11 Smelter Process | `#8` kit check | assembly | **R12 (`U1b/U2b/U3b` Uptime)**; R07/R11 = ₹0 |
| A05–A06 Repair vendor & warranty | R06 Site Commercial, R01 Strategic Category Manager | `#12` clause check | traceability | **R12 (`D6g` OEM warranty)**; R06 (`D6b` site labour) / R01 (`D4c-i` pre-award R&M) |
| A07 Critical-part supplier risk | R10 Responsible Sourcing & CBAM Compliance Manager | `#6` risk sensing | recall | **R10 (`U1a/U2a/U3a`)**; R12 = ₹0 |
| A08 Technical bid comparison | R05 Capital Projects Procurement, R01 Category Manager | `#7` bid levelling | consistency | **R05 (`D4a`) / R01 (`D4c-i`)**; R12 = ₹0 |

---

## 9 · Open questions for discovery (McKinsey + Hindalco)

| # | Question | Agent / pool affected |
|---|---|---|
| 1 | **Decisive:** Do Hindalco's live CBM agents on >700 critical assets already trigger automated cross-plant spares availability checks? | Agent 1 (`U1b/U2b/U3b`) |
| 2 | Actual breakdown hours and shutdown overrun hours per year caused by waiting for spares across India smelters, Dahej copper, and Novelis plants (maintenance logs)? | Agents 1, 3 (`U1b/U2b/U3b` Uptime) |
| 3 | **Scope check (India-only vs Novelis extension):** Confirm headcount of Reliability & Maintenance Engineers in India (currently assumed 60 India-only seats) and whether Novelis Reliability EMRA Leaders are in scope for global deployment — Agent 5 (`D6g` ₹1.66/₹3.86 cr) is strictly sized to India Standalone (`₹1,104 cr`) matching the 60 India seats, with Novelis deployment (`+₹9.44 cr Base` on `₹2,696 cr` additional OEM rotables) parked as Discovery Upside alongside validating `U3b` global Uptime scope. | Seats, Productivity, `D6g` Integrity & `U3b` Uptime |
| 4 | Count of sole-source critical parts and any recent outages caused by OEM obsolescence? | Agent 6 |
| 5 | Confirm what share of ₹2,760 cr filed Standalone Stores & Spares (₹943 cr) + Machinery R&M (₹1,817 cr) is warranty-eligible OEM rotables and external workshop rebuilds (assumed 40% = ₹1,104 cr), current warranty claim recovery rate, active 30–90 day claim windows, and all per-unit desk hours in §5.1. | Agent 5 (`D6g` Integrity), Productivity |
