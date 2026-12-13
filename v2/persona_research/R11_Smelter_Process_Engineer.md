# Persona Research: Smelter Process Engineer

> **Decision Spine:** Six-Decision Spine (`D1`–`D6`)
> **Role ID:** R11 · **Composite persona:** Arvind Tripathi (not a real employee) · **Avatar:** `avatars/R11_persona.jpg`
> **BU Scope:** India Aluminium & Copper smelters (Renukoot, Hirakud, Mahan, Aditya; Birla Copper Dahej) · **Board Group:** Plant & mine
> **Primary Buying Decision:** **D1 · Purchasing & timing (technical enabler)** · **Secondary Decision(s):** **D4, D3, D6**
> **Seats:** 24 `[assumption]` · **Seniority:** 1.0 · **Approver:** Plant Head
> **Date / author:** 13 Dec 2026 · persona research agent (desk research)
> **All ₹ figures are modelled estimates, to be validated in discovery (McKinsey + Hindalco). None is a "saving".**

---

## 0 · Status

### Headline finding

> **This is a plant technical-enabler role whose procurement value sits at the plant-to-buyer boundary, while day-to-day process monitoring is already covered by Hindalco's incumbent digital stack.** Hindalco already runs pot/furnace control systems, digital twins at Aditya, Hirakud and Mahan, and GenAI "Factory Intelligence" across 24 upstream KPIs `[filed — IAR pp.85–88]`, so we build zero process-control agents. Instead, six agents close the handoff between plant engineering and commercial buying: translating live impurity limits into buyer cargo/coke screening (`D1`), assembling new-source qualification trial packs (`D1`), tracing procurement-linked within-spec lot reactivity drift driving excess carbon/power consumption (`D1`), checking pot-reline material readiness (`D4`), supplying measured PFC/carbon data for EU CBAM (`D3`), and building off-spec claim evidence for receiving lots (`D6`).
> **Modelled multi-lever value (to be validated in discovery): ₹15.36 cr/yr Base (₹9.08 cr/yr Low) — comprising ₹5.31 cr/yr Base (₹2.21 cr/yr Low) Recurring P&L Recovery under single-owned sub-pool `D1f` (catching procurement-linked within-spec supplier-lot reactivity drift across ₹2,950 cr filed India aluminium carbon anode inputs — CP coke ₹2,308 cr + pitch ₹642 cr — explicitly excluding ₹5,750 cr thermal coal, refinery caustic ₹1,257 cr, non-coal fuel, and closed-loop potroom kWh/t control already run by digital twins at Aditya, Hirakud, and Mahan), ₹9.54 cr/yr Base (₹6.36 cr/yr Low) Recurring P&L Uptime under single-owned sub-pool `U1e` (preventing off-spec CP coke, pitch, and alumina feed from causing potline or bake-furnace cutbacks across India's 4 aluminium smelters, capped at 15 h/smelter/yr × ₹0.53 cr/h = ₹31.80 cr/yr gross), plus ₹0.51 cr/yr (Low = Base) Productivity capacity freed (not cash; 2,277 h/yr across 24 seats, 95 h/seat/yr).** Integrity = ₹0.00, Capex Avoidance = ₹0.00, Cash (Memo) = ₹0.00. Every commercial rupee pool stays single-booked in its owning role: cargo NSR Recovery (`D1b`) in **R04**, coke/pitch buying (`D1d`) in **R01**, coal e-auction & mix buying (`D1c`, `D1c-mix`) in **R02**, off-spec carbon/chem claims (`D6d-carbon`) in **R13**, critical spares Uptime (`U1b/U2b`) in **R12** (and spares pricing `D4b` in **R07**), and CBAM Integrity (`D3b`) in **R10**.

### Confidence

| | |
|---|---|
| **Persona** | Smelter Process Engineer · aliases: Potline / Reduction Process Engineer (aluminium), Pyrometallurgy / Smelter Process Engineer (copper), Carbon Plant Engineer · R11 |
| **Research status** | Desk research. Hindalco facts from filings; metallurgical practice from textbooks and standards; not practitioner-reviewed. |
| **Competency standard used** | **No task-level competency standard exists for smelter process engineers.** Actions are assembled from IAI PFC protocol `[IAI-PFC]`, Grjotheim & Kvande Hall-Héroult practice `[GK-AL]`, Schlesinger et al. *Extractive Metallurgy of Copper* `[EMC]`, ISO 50001 `[ISO-50001]`, EU CBAM rules `[CBAM-REG]`, and ASI Performance Standard `[ASI-PS]`. |
| **Standard coverage** | 7 of 8 source areas mapped to actions; 1 out of scope (casthouse product certification — sits with quality/sales). |
| **Actions cited** | 15 of 15 trace to a source key; 4 rest partly on `inferred` Hindalco context. |
| **Pain claims cited** | 6 of 15 carry a Hindalco filing key; 9 are `inferred` for discovery validation. |
| **Timings sourced** | 0 of 6 agents have a sourced per-unit timing. All hours are `[assumption]` estimates for discovery. |
| **Gap claims cited** | 3 of 6 "not done today" claims rest on documented negative searches; 3 are practitioner questions. |
| **Known gaps** | Site-level potline counts, pot life and reline volumes are not filed; Hindalco India EU export tonnes are not disclosed; formal ownership of raw-material specs (plant vs commercial) is unconfirmed. |

---

## 1 · The role

**One line:** Turns feed chemistry, power and carbon inputs into stable pots and furnaces — and, at the procurement boundary, supplies the impurity limits, trial qualifications, reline bills of materials and lot-level quality evidence that buyers act on.

**Why their output matters:**
- India aluminium upstream earned **₹18,884 cr EBITDA in FY26** on **1,336 kt** of metal (`₹0.53 cr/h` per smelter `[derived — hindalco_value_estate.md]`). A pot waiting for reline blocks or burning excess carbon costs margin directly.
- At Dahej, copper benchmark TC/RC is **0 ¢/lb** for CY26 and spot is negative; margin rests on sulphur-to-acid and by-product recovery (`[filed — Q1FY27-CALL]`), which depends on the concentrate blend limits the engineer sets.
- Bought India aluminium smelter carbon anode inputs total **₹2,950 cr/yr** (CP coke ₹2,308 cr +21% YoY, 511 kt; pitch ₹642 cr, 114 kt `[filed — IAR Note 19 p.665 / p.813, p.194]`) — where within-spec lot reactivity drift (CO₂/air reactivity, S/V/Na trace impurities, pitch QI) drives physical net carbon consumption (`kg/t Al`) directly and feeds upstream spec/blend rules back to R01. India thermal coal (`≈₹5,750 cr`), refinery caustic (`₹1,257 cr`), and potline closed-loop kWh/t control (already run by digital twins at Aditya, Hirakud, and Mahan `[filed — IAR pp.85–88]`) are strictly excluded from `D1f`.

**They do NOT own:**

| Not theirs | Whose |
|---|---|
| Buying copper concentrate, negotiating TC/RC and penalty scales (`D1b`, `D6a`) | Copper Concentrate Commercial Manager (R04) |
| Buying CP coke, pitch, caustic and refractories (`D1d`) | Strategic Category Manager (R01) |
| Lab certification and off-spec carbon/chem commercial claims (`D6d-carbon`) | Assay & Lab Quality Manager (R13) |
| Critical spares Uptime (`U1b/U2b`) and MRO spares pricing/dedup (`D4b`) | Reliability & Maintenance Engineer (R12) & MRO & Spares Inventory Planner (R07) |
| Signing EU CBAM compliance filings (`D3b`) | Responsible Sourcing & CBAM Compliance Manager (R10) / Chief Sustainability Officer |
| Approving plant limit changes and material MOC | Plant Head (R15) |

**Variants:** (1) **Aluminium reduction (potline) engineer** — cell stability, alumina feeding, bath chemistry (AlF₃), anode quality from CP coke/pitch, pot relining `[GK-AL]`; (2) **Copper pyrometallurgy engineer** — flash smelting/converting, concentrate blend (Cu, S, Fe/SiO₂, As/Bi/Sb/Pb/F/Hg), acid-plant feed, anode slimes `[EMC]`. Both share the same procurement interface: **a plant technical limit becomes a buying rule.**

**Title alignment:** Approved exact title **Smelter Process Engineer** (per `PERSONA_ROSTER.md`), covering both aluminium and copper smelting technical-interface variants.

### Where the work happens

| | |
|---|---|
| **Work setting** | Process engineering office beside potroom / smelter control room; daily floor walks in aluminised PPE (aluminium) or near furnaces/acid plant (copper) |
| **What they can reach** | Two office screens (historian, process dashboards, LIMS, ERP); radio only on the potroom floor |
| **Shift pattern** | Day roster with on-call for upsets; continuous 24/7 plant; morning process review after night shift |
| **Where the record lives** | Pot control / DCS and historian; LIMS for bath, anode and feed assays; ERP for materials and work orders; spreadsheets/email for specs sent to buyers `inferred` |
| **Approver / delegation** | Impurity limit revisions, material MOC, sister-plant reline transfers: **Plant Head (R15)**. |

---

## 2 · Sources

| Key | Citation | Locator | Type | What it gave |
|---|---|---|---|---|
| `[IAR-26]` | Hindalco FY26 IAR: pp.74–76 (capacities/volumes), pp.85–88 (>50 AI/ML models, digital twins at Aditya/Hirakud/Mahan, Factory Intelligence 24 KPIs, CBM agents), p.266 (India coal ≈₹5,750 cr), Note 19 p.665 / p.813 (CP coke ₹2,308 cr, pitch ₹642 cr, concentrate ₹54,214 cr) | Via `hindalco_value_estate.md` & notes 01–04 | filing | digital stack, spend anchors, capacities |
| `[Q1FY27-CALL]` | Hindalco Q1 FY27 earnings call (0 ¢/lb TC/RC, "counting on sulfur", CBAM €80/t) | Via note 04 | transcript | copper feed-blend economics, CBAM |
| `[DEC-BM]` | `v2/data/decision_benchmarks.md` §§5, 8 & 9 (Single-booking map: R11 owns `U1e` 15 h/smelter/yr India Al off-spec feed Uptime and `D1f` ₹2,950 cr filed CP coke & pitch lot-reactivity carbon-norm Recovery; deferrals to R01, R02, R04, R07, R10, R12, R13) | local file | benchmark register | zero-double-counting ownership, physical uptime ceilings & smelter carbon-norm benchmarks `[unverified — search summary]` |
| `[GK-AL]` | Grjotheim & Kvande, *Introduction to Aluminium Electrolysis*, 2nd ed., 1993 | textbook | technical reference | cell operation, anode consumption, pot life |
| `[EMC]` | Schlesinger et al., *Extractive Metallurgy of Copper*, 5th ed., Elsevier, 2011 | textbook | technical reference | flash smelting, impurity limits, acid plant |
| `[IAI-PFC]` / `[ISO-50001]` / `[ASI-PS]` | US EPA/IAI PFC protocol; ISO 50001:2018; ASI Performance Standard V3 | standards | standards | anode-effect PFCs, energy norms, stewardship |
| `[CBAM-REG]` | Reg. (EU) 2023/956 Annex II & Reg. (EU) 2023/1773 (direct emissions + PFCs for aluminium) | via web search summary | regulation | smelter CBAM data scope `[unverified — search summary]` |

### Incumbent stack (vendor names allowed only here)

| System (Hindalco, as filed) | What it already covers | Source |
|---|---|---|
| Pot control / DCS and historian (vendor not disclosed) | Closed-loop alumina feeding, pot voltage, furnace oxygen/feed; time-series record | `inferred` (`[GK-AL]`, `[EMC]`) |
| Digital twins at Aditya, Hirakud, Mahan | Process optimisation at three aluminium smelters | `[filed — IAR pp.85–88]` |
| GenAI "Factory Intelligence" | Conversational access to 24 KPIs across upstream and mining | `[filed — IAR pp.85–88]` |
| Condition-based maintenance agents (>700 critical assets) | Equipment health alerts | `[filed — IAR pp.85–88]` |
| ERP (Oracle E-Business Suite, "Ekaayan") | Materials, purchase orders, work orders, production booking | `[R-03 §2]` |
| LIMS (vendor not disclosed) | Bath, anode, feed and metal assays | `inferred` |

**Implication:** daily process monitoring and closed-loop control are already covered (`B2`). Gaps sit strictly at the boundary with buyers, stores and labs where specs, trials and claim evidence travel by email and spreadsheets.

---

## 3 · Actions (15)

**Bucket:** `B1` = agent prepares, human decides · `B2` = existing system runs it · `B3` = human end to end.
**Decision:** `D1` Purchasing & timing · `D3` Supplier risk & carbon rules · `D4` Sourcing, projects & spares · `D6` Contract & bill execution.

| Code | Action (≤ 48 chars) | Decision | Source | Scope | Bucket | Frequency | Time / occ. | Friction | Agent |
|---|---|---|---|---|---|---|---|---|---|
| A01 | Set purchase specs and feed impurity limits | **D1** | `[EMC]` `[GK-AL]` | estate | B1 | ~10 / yr `[assumption]` | days | synthesis | 1 · Feed Fit & Spec |
| A02 | Screen spot offers for metallurgical fit | **D1** | `[EMC]` `[H-09]` | portfolio | B1 | weekly | hours | calculation | 1 |
| A03 | Check furnace feed blend against plant limits | **D1** | `[EMC]` | plant | B1 | per cargo / wk | hours | calculation | 1 |
| A04 | Run plant trials to qualify alternate sources | **D1** | `[GK-AL]` `[EMC]` | estate | B1 | ~15 / yr `[assumption]` | weeks | assembly | 2 · Material Trial Pack |
| A05 | Track carbon and power norms vs input lots | **D1** | `[ISO-50001]` `[GK-AL]` | plant | B1 | monthly | hours | consistency | 3 · Consumption Norm Watch |
| A06 | Monitor pot and furnace health process KPIs | **D1** | `[IAR-26 pp.85–88]` | plant | B2 | continuous | — | volume | — (digital twins / Factory Intelligence) |
| A07 | Run closed-loop pot and furnace control | **D1** | `[GK-AL]` `[EMC]` | plant | B2 | continuous | — | execution | — (pot control / DCS) |
| A08 | Plan pot reline and furnace campaign materials | **D4** | `[GK-AL]` `[EMC]` | plant | B1 | weekly / campaign | hours | assembly | 4 · Reline Materials Readiness |
| A09 | Compile PFC and carbon data for CBAM filings | **D3** | `[IAI-PFC]` `[CBAM-REG]` | plant | B1 | quarterly + req. | days | traceability | 5 · Smelter Emissions Evidence |
| A10 | Build claim evidence for off-spec input lots | **D6** | `[GK-AL]` `inferred` | estate | B1 | ~30 / yr `[assumption]` | days | traceability | 6 · Raw-Material Quality Claim |
| A11 | Trace process upsets back to raw-material lots | **D6** | `[GK-AL]` `[EMC]` | plant | B1 | ~monthly | days | recall | 6 |
| A12 | Forecast raw-material needs and raise indents | **D1** | `inferred` | plant | B2 | monthly | hours | calculation | — (ERP planning) |
| A13 | Conduct floor walks and charge moisture checks | **D1** | `[GK-AL]` `[EMC]` | task | B3 | daily | hours | physical | — (physical act) |
| A14 | Lead emergency pot cut-outs and feed holds | **D1** | `[GK-AL]` | plant | B3 | per event | hours | judgment | — (safety-critical judgment) |
| A15 | Approve management-of-change for new materials | **D1** | `inferred` | plant | B3 | ~15 / yr | hours | judgment | — (Plant Head approves) |

**Split:** `B1 = 9` (A01–A05, A08–A11) · `B2 = 3` (A06, A07, A12) · `B3 = 3` (A13–A15).
**Decision split:** `D1 = 11` (A01–A07, A12–A15) · `D3 = 1` (A09) · `D4 = 1` (A08) · `D6 = 2` (A10, A11).

### Coverage check: against the composite metallurgical standard

| Source area | Covered by | If not — why |
|---|---|---|
| Cell / furnace operation `[GK-AL]` `[EMC]` | A06, A07, A13, A14 | — |
| Feed and raw-material quality `[EMC]` `[GK-AL]` | A01, A02, A03, A10, A11 | — |
| Carbon (anode) materials `[GK-AL]` | A01, A04, A05 | — |
| Energy performance `[ISO-50001]` | A05 | — |
| Emissions measurement `[IAI-PFC]` `[CBAM-REG]` | A09 | — |
| Campaign life and relining `[GK-AL]` `[EMC]` | A08 | — |
| Change control (MOC) | A04, A15 | — |
| Casthouse / product certification | — | Out of scope: sits with quality and commercial |

### Two lines on every action

**A01 · Set purchase specs and feed impurity limits · D1 · B1** → §4 Agent 1. **Today:** tightened limits (e.g., As in concentrate, S in CP coke) are emailed informally to buyers `inferred`. **Failure mode:** open negotiations continue on stale limits for weeks.

**A02 · Screen spot offers for metallurgical fit · D1 · B1** → §4 Agent 1. **Today:** impurity and acid-plant fit calculated in ad-hoc spreadsheets `[H-09 §1.2]`. **Failure mode:** parcel crowds furnace As/Bi headroom and forces costly blending.

**A03 · Check furnace feed blend against plant limits · D1 · B1** → §4 Agent 1. **Today:** blend checked from stockpile assays by hand `[EMC]`. **Failure mode:** off-spec blend hurts recovery, acid quality or refractory life.

**A04 · Run plant trials to qualify alternate sources · D1 · B1** → §4 Agent 2. **Today:** trial plan, baseline KPIs and lab results assembled manually from historian, LIMS and ERP `inferred`. **Failure mode:** trials drag on or reject cheaper alternate coke/pitch sources on thin evidence.

**A05 · Track carbon and power norms vs input lots · D1 · B1** → §4 Agent 3. **Today:** monthly norm reviews happen after month-end `[ISO-50001]`. **Failure mode:** procurement-linked within-spec lot reactivity drift drives excess kg/t carbon and kWh/t power for weeks without linking back to the supplier lot for buyer re-specification or blend adjustment.

**A06 · Monitor pot and furnace health process KPIs · D1 · B2.** Already covered by digital twins and Factory Intelligence `[filed — IAR pp.85–88]`. ❌

**A07 · Run closed-loop pot and furnace control · D1 · B2.** Control-system domain; never touched by procurement agents. ❌

**A08 · Plan pot reline and furnace campaign materials · D4 · B1** → §4 Agent 4. **Today:** cathode blocks and refractories chased against stores by phone/email `inferred`. **Failure mode:** cut-out pot waits on long-lead import blocks.

**A09 · Compile PFC and carbon data for CBAM filings · D3 · B1** → §4 Agent 5. **Today:** measured anode-effect PFC and carbon data pulled on request `inferred`. **Failure mode:** missing data forces EU CBAM defaults `[CBAM-REG]` `[unverified]`.

**A10 · Build claim evidence for off-spec input lots · D6 · B1** → §4 Agent 6. **Today:** certificates, receipt assays, process logs and contract specs gathered from four systems `inferred`. **Failure mode:** claim windows close before evidence is ready.

**A11 · Trace process upsets back to raw-material lots · D6 · B1** → §4 Agent 6. **Today:** root cause reconstructed from memory and historian trends `inferred`. **Failure mode:** upset blamed on operations rather than an off-spec input lot.

**A12 · Forecast raw-material needs and raise indents · D1 · B2.** ERP planning using norms supplied by the engineer. ❌

**A13 · Conduct floor walks and charge moisture checks · D1 · B3.** Physical plant task. ❌

**A14 · Lead emergency pot cut-outs and feed holds · D1 · B3.** Safety-critical judgment under time pressure. ❌

**A15 · Approve management-of-change for new materials · D1 · B3.** Plant Head accountability decision; evidence pack comes from Agent 2. ❌

---

## 4 · Which agents, and why

All six agents free engineering desk capacity (`Productivity`), Agents 1 and 3 split R11's single-owned India aluminium smelter process-feed Uptime sub-pool **`U1e`** (`9 h + 6 h = 15 h/smelter/yr` hard ceiling across 4 smelters), and Agent 3 captures single-owned upstream smelter carbon-anode Recovery sub-pool **`D1f`** (`₹2.21 cr Low / ₹5.31 cr Base` on `₹2,950 cr` filed CP coke + pitch — strictly excluding thermal coal, refinery caustic, non-coal fuel, and closed-loop potroom kWh/t digital twins; zero overlap with R01, R02, R04, R07, R10, R12, or R13).

| # | Agent (plain name) | Portfolio mapping | Decision | Active Levers (1–4) | Sub-Pool / Uptime IDs | Actions | Priority — and why |
|---|---|---|---|---|---|---|---|
| 1 | Feed Fit & Spec Agent | #2 Scrap & ore mix advisor (facet) | **D1** | **2:** Productivity, Uptime | `SG&A capacity`, `U1e` (9 h/smelter/yr) | A01–A03 | P1 hero demo: live limit updates screen incoming coke/pitch/alumina & re-rank offers same day |
| 2 | Material Trial Pack Agent | role-specific | **D1** | **1:** Productivity | `SG&A capacity` *(defers to R01/R04)* | A04 | P3: accelerates alternate coke/pitch/concentrate qualification |
| 3 | Consumption Norm Watch Agent | role-specific | **D1** | **3:** Productivity, Uptime, Recovery | `SG&A capacity`, `U1e` (6 h/smelter/yr), `D1f` | A05 | P1: links net-carbon (kg/t) drift to within-spec CP coke & pitch lots for upstream R01 spec/blend feedback before potline cutbacks & excess carbon burn (₹5.31 cr Base Recovery + ₹3.82 cr Uptime) |
| 4 | Reline Materials Readiness Agent | #8 Spares de-duplicator (facet) | **D4** | **1:** Productivity | `SG&A capacity` *(defers to R12 `U1b` & R07 `D4b`)* | A08 | P2: dated reline BOM vs sister-plant stock & open POs |
| 5 | Smelter Emissions Evidence Agent | #5 Carbon-proof collector (facet) | **D3** | **1:** Productivity | `SG&A capacity` *(defers to R10 `D3b`)* | A09 | P2: supplies measured smelter PFC/carbon pack to R10 |
| 6 | Raw-Material Quality Claim Agent | #12 Bill & settlement checker (facet) | **D6** | **1:** Productivity | `SG&A capacity` *(defers to R13 `D6d-carbon`)* | A10, A11 | P2: lot-to-process claim pack handed to R13 and buyers |

---

#### Agent 1 · Feed Fit & Spec Agent · `D1` · Active Levers: `Productivity, Uptime` · `A01, A02, A03`

- **Reads:** engineer-maintained limit sheet; open spot offers and term cargo nominations (R04); incoming CP coke, pitch, and alumina lot certificates (R01); supplier and Hindalco assays (LIMS); stockpile inventory by lot; acid-plant, bake-furnace, and potline constraints.
- **Does:** applies live impurity limits to every open offer and incoming feed blend; calculates impurity loading per tonne, sulphur available to acid plant, and penalty-element headroom; tags each parcel fits / fits blended / does not fit with limiting element named.
- **Returns:** metallurgical fit list to R04/R01 and blend check to the engineer, linking every line to the limit and assay used.
- **Stops at:** never sets/relaxes a limit, ranks on price, or commits a cargo. **Plant Head** approves limit changes; **Head of Copper Commercial** / **CPO** approves buys. Zero ERP write-back.
- **Workload:** (a) 1 parcel/lot fit check · 145/yr (`4.0 h → 1.0 h`, saved `435 h/yr`); (b) 1 limit change propagated · 10/yr (`12.0 h → 3.0 h`, saved `90 h/yr`); combined `525 h/yr` across 24 seats.

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 525 h/yr across 24 seats on parcel fit screening & limit propagation | `525 × ₹2,222 × 1.0 / 1e7 = 0.12` | `525 × ₹2,222 × 1.0 / 1e7 = 0.12` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | YES | `U1e` (9 of 15 h/smelter/yr) | Blocks off-spec CP coke, pitch & alumina lots before bake-furnace/potline entry across 4 India Al smelters (60% of `U1e` = 36 smelter-h/yr × ₹0.53 cr/h) | `4 × 9 × 0.53 × 20% = 3.82` | `4 × 9 × 0.53 × 30% = 5.72` | Recurring P&L | `[derived — IAR p.74, Q4P s.20; assumption]` |
| **Integrity** | NO | `none` | ₹0 — carbon/chem buying `D1d` counted in R01; off-spec claims `D6d-carbon` counted in R13 | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — concentrate cargo NSR Recovery `D1b` counted in R04 (Dahej blend gap `U2d` also in R04) | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer or trade-finance spread owned* | *0.00* | *0.00* | *Cash only (outside P&L)* | — |

---

#### Agent 2 · Material Trial Pack Agent · `D1` · Active Levers: `Productivity` · `A04`

- **Reads:** trial plan, pot/furnace IDs and dates, historian KPIs, LIMS results for trial and baseline lots, supplier certificates, shift logs.
- **Does:** aligns trial and baseline windows, computes KPI deltas, and flags confounding operational changes.
- **Returns:** draft qualification pack with source links.
- **Stops at:** engineer recommends accept/reject; **Plant Head** approves MOC (A15).
- **Workload:** 1 raw-material trial qualified · 15/yr (~3/site) · `40.0 h → 14.0 h` (saved `390 h/yr` across 24 seats).

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 390 h/yr across 24 seats assembling historian, LIMS & shift-log qualification packs | `390 × ₹2,222 × 1.0 / 1e7 = 0.09` | `390 × ₹2,222 × 1.0 / 1e7 = 0.09` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — planned MOC qualification trials; unplanned off-spec feed cutbacks (`U1e`) are fully allocated to Agents 1 & 3 | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — alternate-source carbon/chem buying value (`D1d`) counted in R01 | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — alternate concentrate NSR value (`D1b`) counted in R04 | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital or LC spread owned* | *0.00* | *0.00* | *Cash only (outside P&L)* | — |

---

#### Agent 3 · Consumption Norm Watch Agent · `D1` · Active Levers: `Productivity, Uptime, Recovery` · `A05`

- **Reads:** weekly production/consumption bookings (ERP), KPI feed, receipt lots and certificates for CP coke, pitch, AlF₃, alumina, and smelter CPP coal.
- **Does:** detects net carbon (kg/t), AlF₃, DC kWh/t, and anode-quality drift above rolling baseline and joins the drift window to consumed within-spec supplier lots (CP coke reactivity/sulphur/V/Na, pitch QI) so engineers and buyers adjust blends or lot specs before potline instability or excess variable-input consumption persists. Strictly excludes closed-loop pot control already run by digital twins at Aditya, Hirakud, and Mahan `[filed — IAR pp.85–88]`.
- **Returns:** short drift note naming norm, magnitude, candidate lots, and suppliers for blend/spec action by engineer and R01/R02.
- **Stops at:** asserts no root cause and never writes to potroom control systems; engineer diagnoses and hands commercial spec/claim action to R01/R02/R13.
- **Workload:** 1 site monthly norm review · 60/yr (5 smelter sites × 12) · `8.0 h → 2.0 h` (saved `360 h/yr` across 24 seats).

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 360 h/yr across 24 seats on monthly carbon, AlF₃ & power norm reconciliation | `360 × ₹2,222 × 1.0 / 1e7 = 0.08` | `360 × ₹2,222 × 1.0 / 1e7 = 0.08` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | YES | `U1e` (6 of 15 h/smelter/yr) | Catches lot-linked anode/carbon/bath drift early to prevent escalating potline or bake-furnace cutbacks across 4 India Al smelters (40% of `U1e` = 24 smelter-h/yr × ₹0.53 cr/h) | `4 × 6 × 0.53 × 20% = 2.54` | `4 × 6 × 0.53 × 30% = 3.82` | Recurring P&L | `[derived — IAR p.74, Q4P s.20; assumption]` |
| **Integrity** | NO | `none` | ₹0 — off-spec carbon/chem breach claims (`D6d-carbon`) counted in R13; buying price (`D1d`) counted in R01; coal buying (`D1c`/`D1c-mix`) counted in R02 | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | YES | `D1f` | Catches procurement-linked within-spec lot reactivity drift (CO₂/air reactivity, S/V/Na, pitch QI) driving excess physical net-carbon consumption (`kg/t Al`) across ₹2,950 cr filed India Al carbon anode inputs (CP coke ₹2,308 + pitch ₹642), feeding tightened specs & supplier-blend rules back to R01; strictly excludes ₹5,750 cr thermal coal, refinery caustic, non-coal fuel & closed-loop potroom kWh/t digital twins at Aditya/Hirakud/Mahan (~₹40/t Al, ~0.75 kg/t net carbon Base) | `2,950 × 0.50% × 15% = 2.21` | `2,950 × 0.90% × 20% = 5.31` | Recurring P&L | `[filed — IAR p.813; unverified — search summary; assumption]` |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer or trade-finance spread owned* | *0.00* | *0.00* | *Cash only (outside P&L)* | — |

---

#### Agent 4 · Reline Materials Readiness Agent · `D4` · Active Levers: `Productivity` · `A08`

- **Reads:** reline schedule, pot-type BOM, site and sister-plant stores (ERP), open POs and supplier ETAs.
- **Does:** flags material gaps (cathode blocks, refractories, ramming paste, collector bars) and the date each gap would delay a reline, listing sister-plant surplus or expedite candidates.
- **Returns:** dated reline gap list.
- **Stops at:** raises no transfers or POs; **Plant Head** approves transfers, buyers raise POs.
- **Workload:** 1 weekly reline batch check · 208/yr (4 Al smelters × 52 weeks) · `3.0 h → 0.75 h` (saved `468 h/yr` across 24 seats).

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 468 h/yr across 24 seats checking reline BOMs against stores & sister plants | `468 × ₹2,222 × 1.0 / 1e7 = 0.10` | `468 × ₹2,222 × 1.0 / 1e7 = 0.10` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — critical spares/reline stockout Uptime (`U1b/U2b`) is strictly single-owned by R12 | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — spares/refractories pricing & deduplication (`D4b`) counted in R07 | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — material readiness check; no commercial margin arbitrage | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — spares stock release (`D5c`) counted in R07* | *0.00* | *0.00* | *Cash only (outside P&L)* | — |

---

#### Agent 5 · Smelter Emissions Evidence Agent · `D3` · Active Levers: `Productivity` · `A09`

- **Reads:** anode-effect logs (pot control), net carbon consumption and anode composition, fuel use, production, IAI PFC protocol `[IAI-PFC]`.
- **Does:** computes direct emissions per tonne of metal per CBAM rules and flags missing meter logs.
- **Returns:** quarterly smelter emissions pack to R10.
- **Stops at:** **Chief Sustainability Officer** and **R10** sign off external filings.
- **Workload:** 1 emissions data pack · 36/yr (4 smelters × 4 qtrs + ~20 customer requests) · `12.0 h → 3.0 h` (saved `324 h/yr` across 24 seats).

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 324 h/yr across 24 seats compiling measured anode-effect PFC & carbon packs | `324 × ₹2,222 × 1.0 / 1e7 = 0.07` | `324 × ₹2,222 × 1.0 / 1e7 = 0.07` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — regulatory emissions reporting; does not prevent unplanned smelter stops | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — EU CBAM default-penalty avoidance (`D3b`) counted in R10 | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — compliance evidence pack; does not change commercial mix or yield | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital or trade-finance scope* | *0.00* | *0.00* | *Cash only (outside P&L)* | — |

---

#### Agent 6 · Raw-Material Quality Claim Agent · `D6` · Active Levers: `Productivity` · `A10, A11`

- **Reads:** contract quality clauses, supplier CoAs, Hindalco receipt assays (R13), lot-to-consumption mapping, process KPIs.
- **Does:** flags spec breaches and links process upsets to consumed lots, assembling clause citations and evidence.
- **Returns:** draft claim pack for R13/buyers or traced upset note for the engineer.
- **Stops at:** R13, category buyer (R01) and **Plant Head** decide whether to claim; zero ERP posting.
- **Workload:** 1 claim pack or traced upset · 30/yr · `10.0 h → 3.0 h` (saved `210 h/yr` across 24 seats).

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 210 h/yr across 24 seats joining CoAs, assays & historian upset traces into claim packs | `210 × ₹2,222 × 1.0 / 1e7 = 0.05` | `210 × ₹2,222 × 1.0 / 1e7 = 0.05` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — post-event claim & root-cause pack; preventive `U1e` uptime hours are fully allocated to Agents 1 & 3 | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — off-spec India CP coke, pitch & caustic claims (`D6d-carbon`) counted in R13 | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — commercial recovery sits in off-spec claim Integrity at R13 | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer or trade-finance spread owned* | *0.00* | *0.00* | *Cash only (outside P&L)* | — |

---

## 5 · Value Model Inputs (Role-Level Reconciliation)

> Every ₹ figure is a **modelled estimate, to be validated in discovery**, never "savings". Productivity is explicitly labelled **capacity freed, not cash** and booked at 100% of genuine saved hours.

### §5.1 Productivity Basis

- **Seats:** `24` `[assumption — ~5 senior process engineers × 4 aluminium smelters + ~4 at Dahej; excludes junior shift engineers]`
- **Seniority factor:** `1.0` (loaded rate anchor `₹2,222/h × 1.0`)
- **Touched hours/seat (before → after):** `131 → 36` (`3,136 → 859 h/yr` across 24 seats; strictly `< 900 h/seat` cap ✅)
- **Saved hours/seat:** `95 h/seat/yr` (`2,277 h/yr` total; `72.6%` reduction on touched hours)
- **Total Productivity (Low = Base):** `2,277 × ₹2,222 × 1.0 / 1e7 = ₹0.51 cr/yr` *(capacity freed, not cash)* `[assumption]`

| Agent | Unit of work | Occ. / yr `[assumption]` | Before (h/yr) | After (h/yr) | Saved (h/yr) | Productivity (₹ cr/yr) |
|---|---|---:|---:|---:|---:|---:|
| 1 · Feed Fit & Spec (parcels + limits) | parcel fit / limit update | 145 + 10 | 700 | 175 | 525 | 0.12 |
| 2 · Material Trial Pack | trial qualified | 15 | 600 | 210 | 390 | 0.09 |
| 3 · Consumption Norm Watch | site monthly norm review | 60 | 480 | 120 | 360 | 0.08 |
| 4 · Reline Materials Readiness | weekly reline batch check | 208 | 624 | 156 | 468 | 0.10 |
| 5 · Smelter Emissions Evidence | emissions data pack | 36 | 432 | 108 | 324 | 0.07 |
| 6 · Raw-Material Quality Claim | claim / traced upset | 30 | 300 | 90 | 210 | 0.05 |
| **Total (all 6 agents)** | | | **3,136 h** | **859 h** | **2,277 h** | **0.51** |

### §5.2 Role Multi-Lever Summary Table (Low / Base, ₹ cr/yr)

| Agent | Active Levers | Productivity (Low / Base) | Uptime (Low / Base) | Integrity (Low / Base) | Recovery (Low / Base) | Total Low | Total Base | Capex Split | Cash Memo |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 · Feed Fit & Spec | **2** (Prod, Upt) | 0.12 / 0.12 | 3.82 / 5.72 | 0.00 / 0.00 | 0.00 / 0.00 | **3.94** | **5.84** | 0.00 | 0.00 |
| 2 · Material Trial Pack | **1** (Prod) | 0.09 / 0.09 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | **0.09** | **0.09** | 0.00 | 0.00 |
| 3 · Consumption Norm Watch | **3** (Prod, Upt, Rec) | 0.08 / 0.08 | 2.54 / 3.82 | 0.00 / 0.00 | 2.21 / 5.31 | **4.83** | **9.21** | 0.00 | 0.00 |
| 4 · Reline Materials Readiness | **1** (Prod) | 0.10 / 0.10 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | **0.10** | **0.10** | 0.00 | 0.00 |
| 5 · Smelter Emissions Evidence | **1** (Prod) | 0.07 / 0.07 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | **0.07** | **0.07** | 0.00 | 0.00 |
| 6 · Raw-Material Quality Claim | **1** (Prod) | 0.05 / 0.05 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | **0.05** | **0.05** | 0.00 | 0.00 |
| **R11 Role Total** | **1×3-lever, 1×2-lever, 4×1-lever** | **0.51 / 0.51** | **6.36 / 9.54** | **0.00 / 0.00** | **2.21 / 5.31** | **9.08** | **15.36** | **0.00** | **0.00** |

*Split check (Base): Recurring P&L = **₹14.85 cr/yr** (Uptime ₹9.54 cr `U1e` + Recovery ₹5.31 cr `D1f`) · Capex Avoidance = **₹0.00** · Productivity Capacity Freed (not cash) = **₹0.51 cr/yr** · Cash Memo = **₹0.00**.*

### §5.3 Pool & Ceiling Reconciliation

| Sub-Pool / Deferral | Owner / Status | Physical / Spend Ceiling | Booked Low / Base (₹ cr/yr) | Ceiling Check (`decision_benchmarks.md` §8.2–8.3 & §9) |
|---|---|---|---:|---|
| **`U1e`** · India Al off-spec CP coke/pitch/alumina potline/bake-furnace cutback | **R11** (Agent 1: 9 h + Agent 3: 6 h) | 4 smelters × 15 h/yr × ₹0.53 cr/h = **₹31.80 cr/yr gross** | **6.36 / 9.54** *(20% / 30% share)* | Exact match to 15 h/smelter/yr `U1e` ceiling; zero CPP stacking ✅ |
| **`D1f`** · India Al smelter within-spec carbon-anode lot reactivity drift (net carbon kg/t) | **R11** (Agent 3, `D1`) | ₹2,950 cr filed India Al carbon inputs (CP coke ₹2,308 + pitch ₹642; strictly excludes ₹5,750 cr thermal coal, refinery caustic ₹1,257 & non-coal fuel) | **2.21 / 5.31** *(0.50%×15% / 0.90%×20%)* | Strictly excludes closed-loop potroom kWh/t digital twins (Aditya/Hirakud/Mahan) & coal pools (`R02`); combined CP coke+pitch rate 0.965% well below ceiling ✅ |
| `D1b` & `U2d` (concentrate NSR & Dahej blend gap) | Deferred | — | 0.00 / 0.00 | Counted in **R04** |
| `D1d` (CP coke/pitch/caustic buying) | Deferred | — | 0.00 / 0.00 | Counted in **R01** |
| `D1c` & `D1c-mix` (India coal e-auction & source-mix buying) | Deferred | — | 0.00 / 0.00 | Counted in **R02** |
| `D6d-carbon` (off-spec carbon/chem claims) | Deferred | — | 0.00 / 0.00 | Counted in **R13** |
| `U1b/U2b` & `D4b` (critical spares/reline Uptime & pricing) | Deferred | — | 0.00 / 0.00 | Counted in **R12** (Uptime) & **R07** (Pricing) |
| `D3b` (EU CBAM default-penalty avoidance) | Deferred | — | 0.00 / 0.00 | Counted in **R10** |

---

## 6 · A day in the life (illustrative composite, not an observed day)

**Title:** Propagating a furnace impurity limit and tracing a carbon-consumption drift.

**Today:** At 07:30 Arvind reviews night potline KPIs on existing dashboards. At 09:00 he tightens the Dahej arsenic limit after a furnace inspection and emails commercial. At 11:00 stores says cathode blocks for next week's pot reline are "in transit" with no firm date. At 14:00 month-end shows net carbon up 1.5 kg/t; he suspects one CP coke lot, but receipt lots sit in ERP and certificates sit in email. At 17:00 a buyer calls about two spot concentrate cargoes — one was already agreed using the old arsenic limit.

**With agents:** At 07:30 Arvind runs the same pot review on existing systems. At 09:00 he updates the limit sheet; the **Feed Fit & Spec Agent** re-ranks every open offer for R04 within the hour, flagging that one parcel now fits only blended. At 10:00 the **Reline Materials Readiness Agent** has already flagged a cathode-block gap three weeks ahead with a sister-plant transfer option approved by the **Plant Head**. At 14:00 the **Consumption Norm Watch Agent** links the carbon drift to two specific coke lots, and the **Raw-Material Quality Claim Agent** passes a complete evidence pack to R13 and R01.

---

## 7 · Where the squad stops

| Decision that stays human | Owner |
|---|---|
| Setting or relaxing any impurity limit | Smelter Process Engineer; **Plant Head** approves |
| Buying, rejecting or pricing concentrate or coke | R04 (Head of Copper Commercial) / R01 (CPO) |
| Potline or furnace operation and control setpoints | Shift team and process engineer |
| Emergency cut-outs, feed holds and restarts | Shift team and process engineer |
| Accepting a new raw material (MOC) | **Plant Head** |
| Raising a supplier quality claim | R13 / category buyer (R01) with engineer |
| Signing EU CBAM / ASI carbon filings | **Chief Sustainability Officer** / R10 |

**What we are NOT building, and why:**
- **Process monitoring or sick-pot / refractory agents (A06):** digital twins, pot control and Factory Intelligence already cover them `[filed — IAR pp.85–88]`.
- **Closed-loop process control (A07):** control-system domain; procurement agents never write to plant control.
- **Automated ERP indenting (A12):** ERP planning already runs on norms supplied by the engineer.

**The line to say:** *"We don't touch your potline. We carry your engineer's limits to the buyer the day they change, and make sure reline materials are ready before a pot is cut out."*

---

## 8 · Citations and open questions

### Citations
- `[IAR-26]` Hindalco FY26 IAR: pp.74–76, pp.85–88, Note 19 p.665. Via `hindalco_value_estate.md` & notes 01–04.
- `[Q1FY27-CALL]` Hindalco Q1 FY27 earnings call; `[H-09]` Hindalco `09_full_spectrum_procurement_problems.md`.
- `[DEC-BM]` `v2/data/decision_benchmarks.md` §§5, 8 & 9.
- `[GK-AL]`, `[EMC]`, `[IAI-PFC]`, `[ISO-50001]`, `[ASI-PS]`; `[CBAM-REG]` `[unverified — search summary]`.

### Open questions for discovery

| # | Question | Agent affected |
|---|---|---|
| **1 (decisive)** | **Who owns raw-material specs and how do limit changes reach buyers today — email, controlled spec sheet, or contract amendment?** | 1 |
| 2 | How often has a cargo been bought against a superseded impurity limit in the last 2 years? | 1 |
| 3 | Confirm pot counts, pot life, relines/yr and pot-days lost waiting for reline materials. | 4 (feeds R12/R07) |
| 4 | How many raw-material qualification trials run per year, and how long does each pack take? | 2 |
| 5 | Do Aditya/Hirakud/Mahan digital twins or Factory Intelligence already link ERP incoming CP coke/pitch CoA lots to potline net-carbon (`kg/t`) drift, or does that ERP-to-historian bridge remain manual? *(Any incremental potline kWh/t power upside beyond digital twins is parked as Discovery Upside, excluded from `D1f`.)* | 3 (`D1f` Recovery & `U1e`) |
| 6 | Confirm Hindalco India EU-bound aluminium tonnes and whether measured PFC data is supplied today. | 5 (feeds R10) |
| 7 | Confirm senior process engineer headcount and grade per smelter (assumed 24 seats). | seats |
