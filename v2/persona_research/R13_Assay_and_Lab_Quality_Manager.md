# Persona Research: Assay & Lab Quality Manager

> **Role ID:** R13 · **Composite persona:** Dr. Neha Joshi (not a real employee)
> **Exact Employee Job Title:** Assay & Lab Quality Manager · **Aliases:** Chief Chemist, Head – Quality Control, Lab Manager
> **BU Scope:** India (Dahej copper, smelter & coal labs) · **Board Group:** Plant & mine
> **Primary Buying Decision:** **D6 · Contract & bill execution** · **Secondary Decision(s):** **D1 · Purchasing & timing**
> **Seats:** 10 `[assumption]` · **Seniority:** 1.0 · **Approver:** Plant Head (lab operations; commercial disputes go to Head of Copper Commercial / R04 or Head of Coal Procurement / R02)
> **Date / status:** 13 Dec 2026 · desk research (not practitioner-reviewed). Every ₹ figure is a **modelled estimate, to be validated in discovery**, never "savings".

---

## 0 · Status

### Headline finding

> **The laboratory produces the certified numbers Hindalco pays on — across ₹54,214 cr of copper concentrate, ₹5,750 cr of thermal coal, and ₹3,613 cr of India carbon and chemical inputs.** The lab's procurement-facing workload is evidence assembly and statistical screening: comparing assay result pairs against contract splitting limits, building ISO 17025 dispute packs while umpire windows are open, monitoring instrument and seller-lab bias, checking incoming CP coke, pitch, and caustic lots against purchase specifications, and keeping NABL accreditation files audit-ready.
> **Modelled multi-lever value (to be validated in discovery): ₹7.59 cr/yr Base (₹4.18 cr/yr Low) across Integrity, Uptime, and Productivity — comprising ₹5.78 cr/yr Base (₹2.71 cr/yr Low) Recurring P&L Integrity on ₹3,613 cr of India CP coke, pitch, and caustic soda off-spec claims (`D6d-carbon`), ₹1.01 cr/yr Base (₹0.67 cr/yr Low) Recurring P&L Uptime under single-owned sub-pool `U2e` (preventing Dahej copper smelter assay/lab clearance delays and analytical holds on furnace feed blends, capped at 12 h/smelter/yr × ₹0.14 cr/h = ₹3.36 cr/yr gross), and ₹0.80 cr/yr (Low = Base) Productivity capacity freed (not cash; 3,600 h/yr across 10 seats, 360 h/seat/yr).** Recovery = ₹0.00, Capex = ₹0.00, Cash (Memo) = ₹0.00. Under the single-booking rule, copper concentrate assay-exchange settlement Integrity is booked in R04 (`D6a`, ₹0 here) and thermal coal GCV grade-slippage claims are booked in R02 (`D6d-coal`, ₹0 here).

### Confidence

| | |
|---|---|
| **Persona** | Assay & Lab Quality Manager · R13 · standard metallurgical lab & umpire-assay settlement title |
| **Research status** | Desk research. Financial anchors from Hindalco FY26 IAR via `hindalco_value_estate.md`. Standards and trade practice from secondary summaries (`[unverified]`). Not practitioner-reviewed. |
| **Competency standard used** | **ISO/IEC 17025:2017** (testing laboratories: method validation, measurement uncertainty, validity of results, reporting, complaints, records), assessed in India by **NABL**; **ISO 12743** (concentrate sampling); Coal India third-party sampling scheme. **[standards not opened — search summaries / structural outlines]** |
| **Standard coverage** | 8 of 9 ISO 17025 technical and management headings mapped (§3). External calibration labs are out of scope. |
| **Actions cited** | 15 of 15: 12 trace to a standard clause or Hindalco filing, 3 are `inferred` |
| **Pain claims cited** | 5 of 10 carry a source key; remainder `inferred` (lab practice) |
| **Timings sourced** | 0 of 6 agents; all `[assumption]` |
| **Gap claims cited** | Lab system (LIMS) vendor and scope at Hindalco are **not disclosed**; all gap claims are inference → §8 |
| **Known gaps** | Whether Hindalco's labs are NABL-accredited and for which test scopes; LIMS vendor; exact number of labs; whether Hindalco uses its own Dahej lab or an appointed independent surveyor for the concentrate "buyer's assay" |

---

## 1 · The role

**One line.** Turns samples from copper cargoes, coal rakes, and carbon/chemical consignments into certified results that settle what Hindalco pays, and defends those results when a seller disagrees.

**Why their output matters.**
- Copper concentrate (**₹54,214 cr**, 1,275 kt `[filed — IAR Note 19 p.665, p.194]`) is settled on copper, gold, and silver payables plus penalty elements `[filed — IAR Note 34]`. A small persistent assay bias repeated across ~85 cargoes/yr moves crores `inferred`.
- Thermal coal grade-slippage credits (across **≈₹5,750 cr** India coal `[derived — IAR p.266]`) rest on third-party sampling and referee results `[unverified — search summary]`.
- India carbon and chemical inputs — **CP coke ₹2,308 cr + pitch ₹642 cr + caustic soda ₹663 cr = ₹3,613 cr** `[filed — IAR Note 19, standalone]` — are bought against strict sulphur, ash, moisture, and purity specifications that directly affect smelter anode quality and potroom consumption.
- Certified lab quality history by supplier and colliery also feeds upstream **D1** buying and blend decisions at R04, R02, and R11.

**They do NOT own (explicit deferrals):**

| Not theirs | Owning role & decision |
|---|---|
| Copper concentrate final settlement, umpire referral decision & assay-exchange bias ₹ | Copper Concentrate Commercial Manager (R04 — `D6a`, ₹0 here) |
| Thermal coal GCV grade-slippage credit notes & commercial claims | Commodity Buyer — Thermal Coal & Fuel (R02 — `D6d-coal`, ₹0 here) |
| Carbon & chemicals pre-award timing and should-cost negotiation | Strategic Category Manager (R01 — `D1d`, ₹0 here) |
| Smelter impurity budget and furnace feed-blend approval | Smelter Process Engineer (R11 — `D1`, ₹0 here) |
| Physical port sampling by appointed surveyors | Appointed surveyors under R04's contract |
| Coal-company third-party sampling at loading end | Coal India's appointed sampling agency `[unverified]` |
| Purchasing lab consumables (POs) | ERP / plant purchasing |

**Variants.** (a) **Commercial assay lab** (Dahej copper concentrate and precious metals); (b) **Plant quality lab** (smelter and refinery inputs: CP coke, pitch, caustic soda, alumina); (c) **Coal lab** at captive power plants. This dossier covers all three: Agents 1, 2, and 4 focus on (a); Agent 3 on (c); Agent 5 on (b); Agent 6 across all accredited labs.

### Where the work happens

| | |
|---|---|
| **Work setting** | Plant laboratory: sample prep, wet chemistry, XRF/ICP, fire assay for precious metals, bomb calorimeter for coal GCV `inferred` |
| **What they can reach** | Lab system (LIMS — vendor not disclosed), instrument PCs, QC charts, Coal Supply Chain Tracking System, email, ERP (consumables) |
| **Shift pattern** | Labs operate in shifts; manager works days and is on call for dispute deadlines and plant upsets |
| **Where the record lives** | LIMS (results, chain of custody); accreditation files in document folders; certificates emailed to commercial `inferred` |

---

## 2 · Sources & Incumbent Stack

### Citation table

| Key | Citation | Locator | Type | What it gave |
|---|---|---|---|---|
| `[ESTATE]` | Hindalco value estate anchor file | `v2/data/hindalco_value_estate.md` | Filed / derived anchors | Concentrate ₹54,214 cr (1,275 kt); India CP coke ₹2,308 cr, pitch ₹642 cr, caustic ₹663 cr (total ₹3,613 cr); India coal ≈₹5,750 cr |
| `[BENCH]` | Decision-pool & benchmark reference | `v2/data/decision_benchmarks.md` | Modelled benchmark register | Single-booked sub-pool `D6d-carbon` (₹3,613 cr, 0.50–0.80% subset of McKinsey 1–3% post-signature leakage `[unverified — search summary]`) |
| `[ISO17025]` | ISO/IEC 17025:2017 (*Testing & calibration labs*, cl. 6.2–8.8) | iso.org (not opened) | Competency standard | Task list & audit scope `[unverified — not opened]` |
| `[NABL]` | NABL (India) accreditation criteria for testing labs | nabl-india.org (not opened) | Accreditation | Indian assessor requirements `[unverified — not opened]` |
| `[ISO12743]` | ISO 12743 concentrate sampling | Web search summary | Standard | Sampling practice `[unverified — search summary]` |
| `[ASSAY-PRAC]` | Concentrate assay exchange, splitting limits & umpire rules | Web search summary | Trade practice | Assay exchange workflow `[unverified — search summary]` |
| `[CIL-TPS]` | Coal India third-party sampling & Set-IV referee scheme | Web search summary | Scheme | Coal GCV dispute workflow `[unverified — search summary]` |
| `[IAR-26]` | Hindalco FY26 IAR (Notes 19, 34; p.85) | Via research notes 02, 03, 09 & `[ESTATE]` | Primary filing | Pools, provisional pricing, Coal Supply Chain Tracking System |

### Incumbent stack (vendor names allowed only here)

| System | What it covers | Source |
|---|---|---|
| Lab system (LIMS — vendor not disclosed) | Sample registration, chain of custody, results, certificates | `inferred` (no Hindalco disclosure) |
| Instrument software (XRF, ICP, calorimeter) | Raw readings, calibration logs | `inferred` |
| Coal Supply Chain Tracking System | Coal receipt and quality data across plants | `[IAR-26 p.85]` |
| Oracle E-Business Suite ("Ekaayan") ERP | Consumables purchasing & PO specifications | `[HR-03 → IAR p.282]` |

**What incumbent systems leave open (inference, to confirm in discovery).** Typical LIMS platforms store sample results and control charts; they do not automatically compare Hindalco's assay against a seller's certificate using contract splitting limits, assemble an ISO 17025 dispute pack across instrument logs and chain of custody, screen rolling multi-cargo seller-lab bias within limits, or reconcile third-party coal GCV results against own-lab readings. *Negative search, 2026-12: Hindalco research notes 03 and 09 searched; no disclosed tool found.*

---

## 3 · Operational Actions (exactly 15)

Bucket: **B1** agent prepares, human decides · **B2** existing system runs it · **B3** human end to end.

| # | Action | Decision | Source | Scope | Bucket | Freq | Time / occ. | Friction | Agent |
|---|---|---|---|---|---|---|---|---|---|
| A01 | Supervise incoming concentrate & coal sampling | **D6** | `[ISO17025 7.3]` `[ISO12743]` | site | B3 | Daily | 1 h | physical | — |
| A02 | Run daily sample & laboratory analysis queue | **D6** | `[ISO17025 7.2]` | site | B2 | Daily | system | volume | — (LIMS) |
| A03 | Record lab results & chain of custody in LIMS | **D6** | `[ISO17025 7.5]` | task | B2 | Daily | system | assembly | — (LIMS) |
| A04 | Compare buyer vs seller assays to split limits | **D6** | `[ASSAY-PRAC]` `[ISO17025 7.8]` | cargo | B1 | Per cargo | 1.5–2.5 h | consistency | 1 · Assay Exchange Comparison Agent |
| A05 | Build evidence pack for umpire/referee dispute | **D6** | `[ISO17025 7.5, 7.9]` | cargo | B1 | 3–4 / mo | 2–4 days | assembly | 2 · Dispute Evidence Pack Agent |
| A06 | Cross-check third-party coal GCV vs own lab | **D6** | `[CIL-TPS]` `[IAR-26 p.85]` | estate | B1 | Weekly | 1.5–2.5 h | consistency | 3 · Coal Quality Cross-Check Agent |
| A07 | Review QC charts & CRM runs for instrument drift | **D6** | `[ISO17025 7.7]` | site | B1 | Weekly | 2–4 h | volume | 4 · Analytical Bias & Drift Watch Agent |
| A08 | Review inter-lab proficiency & seller-lab bias | **D6** | `[ISO17025 7.7]` | estate | B1 | Quarterly | 4–8 h | consistency | 4 · Analytical Bias & Drift Watch Agent |
| A09 | Check CP coke, pitch & caustic against PO spec | **D6** | `[ISO17025 6.6]` `[IAR-26 Note 19]` | estate | B1 | Per lot | 0.5–1 h | consistency | 5 · Incoming Carbon & Chemicals Spec Check Agent |
| A10 | Maintain ISO 17025 & NABL accreditation files | **D6** | `[ISO17025 6.2–8.8]` `[NABL]` | site | B1 | Continuous | 40–80 h/audit | assembly | 6 · Accreditation Evidence Agent |
| A11 | Share lab quality data with commodity buyers | **D1** | `inferred` | portfolio | B1 | Weekly | 1–2 h | assembly | 1 · Assay Exchange Comparison Agent |
| A12 | Replenish lab consumables & reference materials | **D6** | `[ISO17025 6.6]` | site | B2 | Monthly | system | assembly | — (ERP min-max) |
| A13 | Agree umpire/referee referral & sign retests | **D6** | `[ASSAY-PRAC]` | cargo | B3 | Per dispute | 1 h | judgment | — |
| A14 | Certify and release official lab assay results | **D6** | `[ISO17025 7.8]` | task | B3 | Daily | 0.5–1 h | judgment | — |
| A15 | Screen rolling multi-cargo seller assay bias | **D6** | `[ISO17025 7.7]` | estate | B1 | Monthly | 3–5 h | consistency | 4 · Analytical Bias & Drift Watch Agent |

**Split: B1 = 9 · B2 = 3 · B3 = 3.** Every `B1` action maps to one of the 6 agents in §4.

### Coverage check — against ISO/IEC 17025:2017

| Clause | Covered by | Notes |
|---|---|---|
| 6.2 Personnel / 7.2 Methods / 7.6 Uncertainty / 8.8 Audits | A02, A10 | Uncertainty also used in A04, A05 |
| 6.4 Equipment / 7.7 Validity of results | A07, A08, A15 | Calibration certificates filed under A10 |
| 6.6 Externally provided products & services | A09, A12 | Incoming carbon/chemicals & lab consumables |
| 7.3 Sampling / 7.5 Technical records / 7.8 Reporting / 7.9 Complaints | A01, A03, A04, A05, A14 | Physical sampling & result release stay human |

### Two lines on every action

- **A01 · Supervise incoming concentrate & coal sampling · D6 · B3.** Physical supervision; chain of custody logged in A03.
- **A02 · Run daily sample & laboratory analysis queue · D6 · B2.** Incumbent LIMS.
- **A03 · Record lab results & chain of custody in LIMS · D6 · B2.** Incumbent LIMS (data source for agents).
- **A04 · Compare buyer vs seller assays to split limits · D6 · B1** → §4 Agent 1. *Today:* compared in spreadsheets when commercial asks `inferred`. *Failure mode:* a splitting-limit breach is spotted late and the umpire right lapses silently.
- **A05 · Build evidence pack for umpire/referee dispute · D6 · B1** → §4 Agent 2. *Today:* instrument logs, chain of custody, and QC records are pulled manually from multiple systems over days `inferred`. *Failure mode:* a thin or late pack loses the umpire dispute.
- **A06 · Cross-check third-party coal GCV vs own lab · D6 · B1** → §4 Agent 3. *Today:* own-lab GCV and third-party reports are reconciled manually `inferred`. *Failure mode:* Hindalco misses CIL's claim window and pays for heat it did not receive.
- **A07 · Review QC charts & CRM runs for instrument drift · D6 · B1** → §4 Agent 4. *Today:* monthly manual chart review `inferred`. *Failure mode:* undetected instrument drift skews settlements between reviews.
- **A08 · Review inter-lab proficiency & seller-lab bias · D6 · B1** → §4 Agent 4. *Today:* quarterly review without statistical seller-lab trend testing `inferred`. *Failure mode:* systematic bias against one seller's lab goes unchallenged.
- **A09 · Check CP coke, pitch & caustic against PO spec · D6 · B1** → §4 Agent 5. *Today:* lab results are recorded in LIMS, but commercial deviations against PO specs are raised inconsistently `inferred`. *Failure mode:* off-spec coke, pitch, or caustic is accepted without a claim, degrading anode and potroom performance.
- **A10 · Maintain ISO 17025 & NABL accreditation files · D6 · B1** → §4 Agent 6. *Today:* document folders assembled manually before audits `inferred`. *Failure mode:* audit non-conformities risk test-scope suspension, weakening commercial dispute defence.
- **A11 · Share lab quality data with commodity buyers · D1 · B1** → §4 Agent 1 (structured feed to R04 and R02). *Today:* emailed ad hoc `inferred`. *Failure mode:* buyers price new cargoes and coal lots without current penalty-element or colliery quality history.
- **A12 · Replenish lab consumables & reference materials · D6 · B2.** Incumbent ERP min-max.
- **A13 · Agree umpire/referee referral & sign retests · D6 · B3.** Joint judgment with R04/R02; Agents 1–2 supply the evidence.
- **A14 · Certify and release official lab assay results · D6 · B3.** Statutory/accredited lab authority; no agent ever alters a result.
- **A15 · Screen rolling multi-cargo seller assay bias · D6 · B1** → §4 Agent 4. *Today:* rarely tested statistically across cargoes `inferred`. *Failure mode:* small within-limit seller-favouring differences average into every settlement silently.

---

## 4 · Candidate Agents (6)

### Summary

| # | Agent | Portfolio mapping | Decision | Active Levers (1–4) | Sub-Pool / Uptime IDs | Actions | Priority — and why |
|---|---|---|---|---|---|---|---|
| 1 | Assay Exchange Comparison Agent | **#12** (shared with R04) | **D6** | **2:** Productivity, Uptime | `SG&A capacity`, `U2e` (7 h/smelter/yr) *(defers `D6a` to R04)* | A04, A11 | P1 — single build serves R04 & R13; clears Dahej assay bottlenecks |
| 2 | Dispute Evidence Pack Agent | **#12** (facet) | **D6** | **1:** Productivity | `SG&A capacity` *(defers `D6a` to R04, `D6d-coal` to R02)* | A05 | P1 — hero demo for the lab; pack in hours, not a week |
| 3 | Coal Quality Cross-Check Agent | **#12** (shared with R02) | **D6** | **1:** Productivity | `SG&A capacity` *(defers `D6d-coal`, `U1d` to R02)* | A06 | P2 — pairs directly with R02's GCV claim workflow |
| 4 | Analytical Bias & Drift Watch Agent | **#12** (facet) | **D6** | **2:** Productivity, Uptime | `SG&A capacity`, `U2e` (5 h/smelter/yr) *(defers `D6a` to R04)* | A07, A08, A15 | P2 — catches instrument drift & seller bias before batch holds |
| 5 | Incoming Carbon & Chemicals Spec Check Agent | **#12** (facet) | **D6** | **2:** Productivity, Integrity | `SG&A capacity`, **`D6d-carbon`** *(defers `U1e` to R11)* | A09 | P2 — owns ₹5.78 cr Base (₹2.71 cr Low) off-spec claims |
| 6 | Accreditation Evidence Agent | role-specific | **D6** | **1:** Productivity | `SG&A capacity` | A10 | P3 — cuts audit prep hours & protects lab standing |

---

#### Agent 1 · Assay Exchange Comparison Agent · `D6` · Active Levers: `Productivity, Uptime` · `A04, A11`

- **Reads:** own lab results (LIMS), seller assay certificate, contract splitting limits (via R04), historical supplier penalty-element series.
- **Does:** computes element-by-element differences (Cu, Au, Ag, moisture, As, Bi, Pb, Hg), checks against contract splitting limits and umpire deadlines, clears rapid assay comparisons for Dahej furnace feed release, and publishes weekly supplier-quality feeds to R04 and R02 (`A11`).
- **Returns:** element-by-element variance sheet, splitting-limit breach alerts, and structured buyer quality feed.
- **Stops at:** altering, re-running, or releasing any lab result (**Assay & Lab Quality Manager** certifies; **R04 / Head of Copper Commercial** decides umpire referrals).
- **Workload:** 1 copper cargo result set · 85/yr (1,275 kt ÷ ~15 kt) · `2.00 h → 0.50 h` (saved `127.5 h/yr`, rounded `128 h/yr`).

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 128 h/yr across 10 seats on cargo assay-pair comparison & buyer feeds | `127.5 × ₹2,222 × 1.0 / 1e7 = 0.03` | `127.5 × ₹2,222 × 1.0 / 1e7 = 0.03` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | YES | `U2e` (7 of 12 h/smelter/yr) | Eliminates manual assay-comparison clearance delays & late impurity holds on Dahej Cu furnace feed blends (2 smelters × 7 h/yr × ₹0.14 cr/h) | `2 × 7 × 0.14 × 20% = 0.39` | `2 × 7 × 0.14 × 30% = 0.59` | Recurring P&L | `[derived — IAR p.74, Q4P s.20; assumption]` |
| **Integrity** | NO | `none` | ₹0 — copper concentrate final settlement & assay-exchange Integrity (`D6a`) counted in R04 | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — copper concentrate cargo NSR Recovery (`D1b`) counted in R04 | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer or trade-finance spread owned* | *0.00* | *0.00* | *Cash only (outside P&L)* | — |

#### Agent 2 · Dispute Evidence Pack Agent · `D6` · Active Levers: `Productivity` · `A05`

- **Reads:** LIMS sample records, chain-of-custody logs, instrument run and calibration logs, batch CRM and blank results, method validation and uncertainty files (Agent 6), contract dispute clause (R04/R02).
- **Does:** compiles and sequences all required records and runs a completeness check against ISO 17025 cl. 7.5, 7.6, and 7.7.
- **Returns:** draft dispute evidence pack with any missing checks flagged explicitly.
- **Stops at:** certifying the pack, editing any raw record, or transmitting anything to an external counterparty (**Assay & Lab Quality Manager** certifies; **R04 / R02** sends commercially).
- **Workload:** 1 umpire/referee dispute · 40/yr (~15 concentrate + ~25 coal referee) · `24.00 h → 6.00 h` (saved `720 h/yr`).

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 720 h/yr across 10 seats assembling ISO 17025 umpire/referee dispute packs | `720 × ₹2,222 × 1.0 / 1e7 = 0.16` | `720 × ₹2,222 × 1.0 / 1e7 = 0.16` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — post-discharge umpire dispute evidence; does not delay or release live furnace feed | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — concentrate settlement (`D6a`) counted in R04; coal GCV claims (`D6d-coal`) counted in R02 | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — post-delivery dispute defence, not commercial margin capture | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital or LC spread owned* | *0.00* | *0.00* | *Cash only (outside P&L)* | — |

#### Agent 3 · Coal Quality Cross-Check Agent · `D6` · Active Levers: `Productivity` · `A06`

- **Reads:** third-party sampling agency reports, own-lab GCV and ash results, Coal Supply Chain Tracking System records.
- **Does:** pairs rake-level results, applies lab reproducibility tolerances, and flags statistically significant GCV shortfalls with claim deadlines.
- **Returns:** confirmed variance list routed to R02's coal claim workflow.
- **Stops at:** raising commercial credit/debit notes (**R02 / Head of Coal Procurement** owns commercial claims; `D6d-coal` ₹0 here).
- **Workload:** 1 site-week · 208/yr (4 smelter/CPP clusters × 52) · `2.00 h → 0.50 h` (saved `312 h/yr`).

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 312 h/yr across 10 seats reconciling third-party coal GCV vs own-lab readings | `312 × ₹2,222 × 1.0 / 1e7 = 0.07` | `312 × ₹2,222 × 1.0 / 1e7 = 0.07` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — coal GCV/CPP derating Uptime (`U1d`) is strictly single-owned by R02 | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — thermal coal GCV grade-slippage claims (`D6d-coal`) counted in R02 | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — lab verification; does not change buying mix or logistics margin | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer or trade-finance spread owned* | *0.00* | *0.00* | *Cash only (outside P&L)* | — |

#### Agent 4 · Analytical Bias & Drift Watch Agent · `D6` · Active Levers: `Productivity, Uptime` · `A07, A08, A15`

- **Reads:** instrument control charts, CRM runs, inter-lab proficiency results, rolling buyer-vs-seller assay differences by seller and counterparty lab.
- **Does:** applies SPC rules to QC data and paired statistical trend tests across rolling cargo windows to catch instrument drift early before bad readings force analytical batch rejections or Dahej furnace feed holds.
- **Returns:** monthly bias register (instrument, element, seller) with indicative commercial exposure shared with R04.
- **Stops at:** adjusting lab results or recalibrating instruments (**Assay & Lab Quality Manager** investigates; concentrate settlement ₹ belongs in **R04 `D6a`**).
- **Workload:** 1 lab-week QC review · 520/yr (10 labs × 52) · `3.00 h → 1.00 h` (saved `1,040 h/yr`).

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 1,040 h/yr across 10 seats on weekly SPC chart & multi-cargo bias screening | `1,040 × ₹2,222 × 1.0 / 1e7 = 0.23` | `1,040 × ₹2,222 × 1.0 / 1e7 = 0.23` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | YES | `U2e` (5 of 12 h/smelter/yr) | Catches XRF/ICP instrument drift early to prevent analytical batch rejections & re-test holds on Dahej Cu furnace feed (2 smelters × 5 h/yr × ₹0.14 cr/h) | `2 × 5 × 0.14 × 20% = 0.28` | `2 × 5 × 0.14 × 30% = 0.42` | Recurring P&L | `[derived — IAR p.74, Q4P s.20; assumption]` |
| **Integrity** | NO | `none` | ₹0 — concentrate seller-lab bias commercial impact (`D6a`) counted in R04 | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — analytical QA monitoring; does not alter commercial pricing or yield | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital or trade-finance scope* | *0.00* | *0.00* | *Cash only (outside P&L)* | — |

#### Agent 5 · Incoming Carbon & Chemicals Spec Check Agent · `D6` · Active Levers: `Productivity, Integrity` · `A09`

- **Reads:** incoming lot lab results (LIMS), purchase-order and contract quality specifications (ERP / contract tool), supplier certificates of analysis (CoA).
- **Does:** compares every tested parameter (sulphur, ash, moisture, vanadium, nickel, purity) against PO tolerances, computes contract penalty/rebate adjustments, and drafts a deviation note.
- **Returns:** lot-level spec-deviation register and draft commercial claim pack for the buyer.
- **Stops at:** issuing claims, rejecting lots, or withholding payment (**R01 / plant commercial buyer** and **Plant Head** decide).
- **Workload:** 1 incoming lot · 1,200/yr · `0.75 h → 0.25 h` (saved `600 h/yr`).

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 600 h/yr across 10 seats checking CP coke, pitch & caustic lots vs PO specs | `600 × ₹2,222 × 1.0 / 1e7 = 0.13` | `600 × ₹2,222 × 1.0 / 1e7 = 0.13` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — India Al smelter off-spec carbon/feed cutbacks (`U1e`) are strictly single-owned by R11 | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | YES | `D6d-carbon` | Recovers off-spec sulphur, ash & purity penalty/rebate claims on ₹3,613 cr India CP coke (₹2,308 cr), pitch (₹642 cr) & caustic soda (₹663 cr) | `3,613 × 0.50% × 15% = 2.71` | `3,613 × 0.80% × 20% = 5.78` | Recurring P&L | `[filed — IAR Note 19; unverified — search summary; assumption]` |
| **Recovery** | NO | `none` | ₹0 — recovers contractual off-spec deductions (Integrity); pre-award buying (`D1d`) sits in R01 | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer or LC spread owned* | *0.00* | *0.00* | *Cash only (outside P&L)* | — |

#### Agent 6 · Accreditation Evidence Agent · `D6` · Active Levers: `Productivity` · `A10`

- **Reads:** lab document folders, training registers, calibration certificates, proficiency-test results, prior audit findings.
- **Does:** maintains an indexed evidence matrix mapped to ISO 17025 clauses and flags expiring validations, calibrations, or training records.
- **Returns:** audit-ready evidence index and expiry calendar.
- **Stops at:** signing accreditation submissions or writing technical validation conclusions (**Assay & Lab Quality Manager** signs; NABL assessor audits).
- **Workload:** 1 lab audit cycle · 20/yr (10 labs × 2) · `60.00 h → 20.00 h` (saved `800 h/yr`).

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 800 h/yr across 10 seats maintaining ISO 17025 & NABL accreditation evidence | `800 × ₹2,222 × 1.0 / 1e7 = 0.18` | `800 × ₹2,222 × 1.0 / 1e7 = 0.18` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — accreditation file governance; does not directly prevent unplanned furnace stops | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — protects legal standing of lab reports; commercial claims sit in R04/R02/Agent 5 | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — audit compliance workflow; no buying-margin or yield arbitrage | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital or trade-finance scope* | *0.00* | *0.00* | *Cash only (outside P&L)* | — |

### Not building, and why

| Action | Why not |
|---|---|
| A01 Sampling supervision | Physical governance under ISO 12743 and contract surveyors |
| A02–A03 Queue & LIMS recording | Existing LIMS remains the system of record |
| A12 Lab consumables | Existing ERP min-max replenishment |
| A13–A14 Umpire referral & result release | Human technical & commercial authority — no agent ever alters a lab result |

**The line to say:** *"Lab independence is the whole point. The agents never touch or alter a lab result — they assemble the proof and catch spec deviations before the claim window closes."*

---

## 5 · Value Model Inputs (Role-Level Reconciliation)

> Every ₹ figure is a **modelled estimate, to be validated in discovery**, never "savings". Productivity is explicitly labelled **capacity freed, not cash** and booked at 100% of genuine saved hours.

### §5.1 Productivity Basis

- **Seats:** `10` `[assumption — 1 per major lab: Dahej ×2, 4 aluminium smelters, 3 alumina refineries + 1 group quality lead]`
- **Seniority factor:** `1.0` (lab manager)
- **Touched hours/seat (before → after):** `521 → 161` (`5,206 → 1,607 h/yr` across 10 seats; strictly `< 900 h/seat` cap ✅)
- **Saved hours/seat:** `360 h/seat/yr` (`3,599.5 h/yr`, rounded `3,600 h/yr`; `69.1%` reduction on touched hours)
- **Total Productivity (Low = Base):** `3,599.5 × ₹2,222 × 1.0 / 1e7 = ₹0.80 cr/yr` *(capacity freed, not cash)* `[assumption]`

| Agent | Unit of work | Occ. / yr `[assumption]` | Before (h/unit) | After (h/unit) | Saved (h/yr) | Productivity (₹ cr/yr) |
|---|---|---:|---:|---:|---:|---:|
| 1 · Assay Exchange Comparison | Cargo result set | 85 | 2.00 | 0.50 | 127.5 | 0.03 |
| 2 · Dispute Evidence Pack | Umpire/referee dispute | 40 | 24.00 | 6.00 | 720.0 | 0.16 |
| 3 · Coal Quality Cross-Check | Site-week | 208 | 2.00 | 0.50 | 312.0 | 0.07 |
| 4 · Analytical Bias & Drift Watch | Lab-week QC review | 520 | 3.00 | 1.00 | 1,040.0 | 0.23 |
| 5 · Incoming Carbon & Chem Spec Check | Incoming lot | 1,200 | 0.75 | 0.25 | 600.0 | 0.13 |
| 6 · Accreditation Evidence | Lab audit cycle | 20 | 60.00 | 20.00 | 800.0 | 0.18 |
| **Total (all 6 agents)** | | | **5,206 h** | **1,607 h** | **3,599.5 h** | **0.80** |

### §5.2 Role Multi-Lever Summary Table (Low / Base, ₹ cr/yr)

| Agent | Active Levers | Productivity (Low / Base) | Uptime (Low / Base) | Integrity (Low / Base) | Recovery (Low / Base) | Total Low | Total Base | Capex Split | Cash Memo |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 · Assay Exchange Comparison | **2** (Prod, Upt) | 0.03 / 0.03 | 0.39 / 0.59 | 0.00 / 0.00 | 0.00 / 0.00 | **0.42** | **0.62** | 0.00 | 0.00 |
| 2 · Dispute Evidence Pack | **1** (Prod) | 0.16 / 0.16 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | **0.16** | **0.16** | 0.00 | 0.00 |
| 3 · Coal Quality Cross-Check | **1** (Prod) | 0.07 / 0.07 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | **0.07** | **0.07** | 0.00 | 0.00 |
| 4 · Analytical Bias & Drift Watch | **2** (Prod, Upt) | 0.23 / 0.23 | 0.28 / 0.42 | 0.00 / 0.00 | 0.00 / 0.00 | **0.51** | **0.65** | 0.00 | 0.00 |
| 5 · Incoming Carbon & Chem Spec Check | **2** (Prod, Int) | 0.13 / 0.13 | 0.00 / 0.00 | 2.71 / 5.78 | 0.00 / 0.00 | **2.84** | **5.91** | 0.00 | 0.00 |
| 6 · Accreditation Evidence | **1** (Prod) | 0.18 / 0.18 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | **0.18** | **0.18** | 0.00 | 0.00 |
| **R13 Role Total** | **3×2-lever, 3×1-lever** | **0.80 / 0.80** | **0.67 / 1.01** | **2.71 / 5.78** | **0.00 / 0.00** | **4.18** | **7.59** | **0.00** | **0.00** |

*Split check (Base): Recurring P&L Integrity (`D6d-carbon`) = **₹5.78 cr/yr** · Recurring P&L Uptime (`U2e`) = **₹1.01 cr/yr** · Capex Avoidance = **₹0.00** · Productivity Capacity Freed (not cash) = **₹0.80 cr/yr** · Cash Memo = **₹0.00**.*

### §5.3 Pool & Ceiling Reconciliation

| Sub-Pool / Deferral | Owner / Status | Physical / Spend Ceiling | Booked Low / Base (₹ cr/yr) | Ceiling Check (`decision_benchmarks.md` §4 & §8.2–8.3) |
|---|---|---|---:|---|
| **`D6d-carbon`** · India CP coke, pitch & caustic off-spec claims | **R13** (Agent 5) | ₹3,613 cr/yr `[filed — IAR Note 19]` | **2.71 / 5.78** | Exact match to `2.7 / 5.8` ceiling ✅ |
| **`U2e`** · Dahej Cu assay/lab clearance delay or analytical hold | **R13** (Agent 1: 7 h + Agent 4: 5 h) | 2 smelters × 12 h/yr × ₹0.14 cr/h = **₹3.36 cr/yr gross** | **0.67 / 1.01** *(20% / 30% share)* | Exact match to 12 h/smelter/yr `U2e` ceiling ✅ |
| `D6a` & `U2d` (Cu concentrate settlement & blend gap) | Deferred | — | 0.00 / 0.00 | Counted in **R04** |
| `D6d-coal` & `U1d` (thermal coal GCV claims & CPP derating) | Deferred | — | 0.00 / 0.00 | Counted in **R02** |
| `D1d` (carbon/chem pre-award buying) | Deferred | — | 0.00 / 0.00 | Counted in **R01** |
| `U1e` (India Al off-spec feed potline cutbacks) | Deferred | — | 0.00 / 0.00 | Counted in **R11** |

---

## 6 · A day in the life (illustrative composite — not a real person or event)

**Today.** Dr. Neha hears from commercial that a seller's copper assay is higher than Hindalco's on a newly discharged cargo. She pulls sample records, chain of custody, and instrument logs from three separate places, while batch CRM results sit in a different folder. The dispute pack takes nearly a week, leaving the umpire deadline tight. Separately, four CP coke lots last quarter tested above the sulphur specification and were consumed without a commercial deviation note.

**With agents.** The Assay Exchange Comparison Agent flagged the copper variance the day the seller's certificate arrived, showing the exact splitting limit and umpire deadline to both Dr. Neha and R04. By evening, the Dispute Evidence Pack Agent has compiled the chain of custody, calibration status, batch CRM and blank runs, and measurement uncertainty statement — flagging one missing balance check for Dr. Neha to complete. She certifies Hindalco's result and the sample reaches the umpire lab in time. Meanwhile, the Bias & Drift Watch flags that this seller's lab has read higher than Hindalco on 9 of the last 11 cargoes within limits (shared with R04 for contract review), and the Incoming Spec Check Agent drafts deviation notes on two off-spec CP coke lots before payment clears.

---

## 7 · Where the squad stops

| Decision that stays human | Owner |
|---|---|
| Certifying and releasing official lab results | Assay & Lab Quality Manager (Dr. Neha) |
| Recalibrating instruments; rejecting a lab batch | Assay & Lab Quality Manager |
| Referring a cargo or rake to an umpire / referee lab | R04 / R02 with Assay & Lab Quality Manager |
| Issuing commercial off-spec or GCV claims | R01 / R02 / R04 and Plant Head |
| Accreditation sign-off | Assay & Lab Quality Manager; NABL assessor |

**What we are NOT building.** Anything that edits or alters a lab result (which would destroy legal and commercial defensibility); a LIMS replacement; automated physical sampling.

---

## 8 · Citations & open questions

### Citations
See §2. Financial anchors from `v2/data/hindalco_value_estate.md`; decision pools and benchmarks from `v2/data/decision_benchmarks.md`; ISO 17025, NABL, ISO 12743, assay-exchange practice, and CIL third-party sampling from search summaries (`[unverified]`).

### Open questions for discovery

| # | Question | Agent affected |
|---|---|---|
| **1 (decisive)** | **For copper concentrate, is the "buyer's assay" run in Hindalco's own Dahej lab or by an appointed independent lab?** If run externally, Agents 1, 2, and 4 shift partially to R04. | Agents 1, 2, 4 |
| 2 | Which LIMS vendor is deployed across Hindalco's labs, and what QC/reporting features are already active? | Agents 2, 4 |
| 3 | Which Hindalco labs hold NABL / ISO 17025 accreditation and for which test methods? | Agent 6, seats |
| 4 | Annual volume and win rate of concentrate umpire disputes and coal referee disputes? | Agent 2 |
| 5 | Exact number of labs and lab managers across India plants? | Seats |
| 6 | Are CP coke, pitch, and caustic soda quality specs written into purchase orders with explicit penalty/claim clauses? | Agent 5 (`D6d-carbon`) |
