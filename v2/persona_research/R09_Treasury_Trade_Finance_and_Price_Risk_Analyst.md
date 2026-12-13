# Persona Research: Commodity Risk & Trade Finance Manager (Hindalco)

> **Decision Spine:** Six-Decision Spine (`D1`–`D6`) · **Role ID:** R09 · **Composite persona:** Rajiv Malhotra (not a real employee)
> **Exact approved job title:** Commodity Risk & Trade Finance Manager · **Aliases:** Commodity Risk Manager, Trade Finance & Treasury Manager, Corporate Treasury Middle-Office Manager
> **Business:** Group Treasury (India + Novelis) · **Board Group:** Treasury & risk
> **Primary Buying Decision:** **D2 · Hedging & price risk** · **Secondary Decision(s):** **D5 · Logistics & working capital**
> **Estimated Seats:** **20** `[assumption]` · **Seniority:** **1.0** · **Approver:** Group Treasurer / CFO (risk committee for limits)
> **Portfolio agents touched:** `#3` Hedge-match watcher, `#11` Letter-of-credit timing advisor
> **Date / status:** 13 Dec 2026 · Desk research (not practitioner-reviewed)

**Provenance rule.** Hindalco figures are cited to the FY26 filings recorded in `v2/data/hindalco_value_estate.md` (`[filed]` / `[derived]`) and Hindalco research files 01–10 (`[research]`). Published consulting/industry benchmarks and competency standards from web search summaries are explicitly labelled `[unverified — search summary]`. Operational parameters and seat counts are `[assumption]`. Every ₹ figure is a **modelled estimate, to be validated in discovery**, never "savings".

---

## 0 · Status

### Headline finding

> **Hindalco's single largest India purchase — ₹54,214 cr of imported copper concentrate (FY26) `[filed — IAR p.665]` — is provisionally priced on future monthly LME/LBMA averages (FY26 realignment +₹278 cr, FY25 −₹816 cr; consolidated FY26 derivative fair-value loss ₹2,088 cr) and financed through usance letters of credit (₹4,791 cr moved from payables in FY26; 90–225 day tenor) alongside ₹11,808 cr in group supplier-finance programmes `[filed — IAR pp.632–633, 665]`. Hindalco already built an in-house digital import trade platform linking ERP to banks `[H03]`, so LC issuance is not the gap. The upstream `D2` decision gap is keeping three siloed books — physical shipments, LME/FX hedges, and bank trade-finance instruments — aligned daily so a vessel ETA slip triggers a same-day Quotational Period (QP) roll rather than a late, costly calendar spread.**
>
> **CFO guardrail & modelled multi-lever value (to be validated in discovery, reconciled to `decision_benchmarks.md` §§4–5 & §8):** Most of the ₹2,088 cr derivative fair-value loss is the accounting mirror of physical metal price gains, **not** an operational error; this model never treats ₹2,088 cr as leakage. R09 delivers **₹20.99 cr/yr Base (₹11.50 cr/yr Low)** across two orthogonal P&L/capacity lines:
> - **Recurring P&L — Integrity (`D2a`): ₹20.33 cr/yr Base / ₹10.84 cr/yr Low** *(₹20.3 / ₹10.8 cr at 1-dp)* — pricing only avoidable QP mismatch and late-roll slippage (0.10–0.15% gross × 20–25% agent share) on the ₹54,214 cr provisionally priced copper concentrate book.
> - **Workforce Capacity Freed — Productivity *(not cash)*: ₹0.66 cr/yr (Low = Base)** across all 7 agents (`2,985 h/yr` saved across 20 seats, `149 h/seat/yr`, `197 ≤ 900 h/seat` cap).
> - **Uptime & Capex Avoidance:** ₹0.00 cr/yr (no smelter or rolling mill stops on the critical path waiting for a treasury action).
> - **Cash *(Memo — strictly outside P&L total)*:** **₹12.0 cr/yr Base / ₹5.0 cr/yr Low** recurring trade-finance / usance LC / supplier-finance spread and bank-charge avoidance (`D5c`, split cleanly between Agents 3 and 7). Novelis local metal premium / tariff routing (`D2b`) defers to **R03** (₹0 here); copper concentrate final settlement math (`D6a`) defers to **R04** (₹0 here).

### Confidence

| | |
|---|---|
| **Persona** | Commodity Risk & Trade Finance Manager · R09 · `D2` (primary) / `D5` (secondary) · seniority `1.0` |
| **Research status** | Desk research |
| **Competency standard used** | **ACT Competency Framework** (financial risk management, cash & liquidity, treasury operations) `[ACT]`; **ICC UCP 600** (documentary credits, Arts. 14/16 examination & refusal) `[UCP600]`; **RBI Master Direction on ECB & Trade Credits** (non-capital import trade credit up to 1 year/operating cycle) `[RBI-TC]`; **Ind AS 109** hedge documentation & rebalancing `[INDAS109]`; **Ind AS 7 / 107** supplier-finance disclosures `[INDAS7]`. All from search summaries `[unverified — search summary]` |
| **Standard coverage** | 6 of 7 treasury areas mapped; corporate capital structure / debt issuance out of scope |
| **Actions cited** | 15 of 15 mapped to `D2`/`D5` and cited; 2 partly `inferred` |
| **Pain claims cited** | 8 of 13 cited; 5 `inferred` |
| **Timings sourced** | 0 of 7 agents. All per-unit hours `[assumption]` |
| **Gap claims cited** | 2 of 3 (physical vs hedge books reconciled via manual extracts: `[H09]` research inference; in-house import trade platform covers issuance, not daily QP matching: `[H03]`) |
| **Known gaps** | No public Hindalco data on historical QP hedge-break frequency, roll costs, LC discrepancy rates, or bank-charge recoveries. Usance LC tenor uses filed IAR Note 12D (**90–225 days**, pp.632–633); the Note 12D opening-balance anomaly (₹4,475 cr vs ₹1,713 cr) is flagged for Treasury discovery (Q6) |

---

## 1 · The role

**One line.** Turns Hindalco's commodity shipments, capex currency commitments, and import payables into hedged, financed positions — keeping the physical cargo book, the LME/FX hedge book, and the trade-finance book in lockstep daily.

**Why their output matters.** Copper concentrate (₹54,214 cr) is provisionally priced on future monthly LME/LBMA averages and realigned at final settlement (`+₹278 cr` FY26; `−₹816 cr` FY25 `[filed — IAR p.665]`). When a vessel slips across a month-end, the physical QP shifts; if the corresponding LME hedge stays in the prior month until a weekly reconciliation, Hindalco absorbs avoidable contango/backwardation roll spreads and Ind AS 109 hedge-accounting noise. On the trade-finance side, ₹4,791 cr moved into usance LCs in FY26 (`90–225 days` at 3M–6M SOFR + spread `[filed — IAR pp.632–633]`), ₹11,808 cr sat in supplier-finance programmes (`[filed — IAR p.633]`), and ₹1,919 cr (US$205M) of LCs sat under the Novelis revolver (`[filed — IAR p.630]`). Meanwhile, ₹52,000 cr of India capex under execution and Novelis's ~US$5B Bay Minette project add multi-year foreign-currency equipment exposure `[filed — Q2P, 10-K]`.

**Primary & Secondary Decisions:**
- **Primary (`D2 · Hedging & price risk`):** Daily physical-to-paper LME/FX hedge matching, same-day QP shift detection and roll-proposal structuring, Ind AS 109 rebalancing documentation, and capex FX milestone cover tracking.
- **Secondary (`D5 · Logistics & working capital`):** All-in financing route choice per import bill (usance LC vs buyer's credit vs supplier finance vs cash), LC maturity/bank-limit management, UCP 600 applicant-side discrepancy review, Ind AS 7 disclosures, and bank-charge/interest reconciliation *(all finance-cost gains reported strictly as Cash outside P&L)*.

**They do NOT own (explicit deferrals):**

| Not theirs | Owner Role | Booking Rule |
|---|---|---|
| Novelis local metal premium (LMP) & tariff-adjusted origin routing (`D2b`) | Metal & Scrap Procurement Manager (**R03**) | **₹0 here — Counted in R03** |
| Copper concentrate cargo buying & final settlement / assay math (`D1b`, `D6a`) | Copper Concentrate Commercial Manager (**R04**) | **₹0 here — Counted in R04** |
| Vessel ETA tracking, port operations & in-transit inventory buffer (`D5a`, `U1c/U2c/U3c`, `D5c-inv`) | Inbound Logistics & Port Operations Manager (**R08**) | **₹0 here — Counted in R08** |
| Hedging policy, risk limits & strategic hedge ratios | Group Treasurer / CFO / Risk Committee | Approval gate |
| Live trade execution with banks/brokers & statutory accounting entries | Human dealer / Finance (Project FORCE CoE `[H03]`) | Human-only execution |

**Variants.** (a) *Commodity risk / middle-office manager* (LME/FX physical-to-hedge alignment, QP rolls, Ind AS 109 effectiveness). (b) *Trade finance manager* (usance LCs, supplier finance, bank limits, UCP 600 reviews). Both operate on the exact same shipment-to-payment timeline inside Group Treasury (20 seats `[assumption]`), so keeping them unified in R09 prevents artificial handoffs between `D2` and `D5`.

**Title alignment.** **Commodity Risk & Trade Finance Manager** (`1.0`) reflects managerial decision ownership over `D2` hedging alignment and ₹11,808 cr+ trade-finance programmes, matching global smelter corporate treasury nomenclature `[unverified — search summary]`.

### Where the work happens

| | |
|---|---|
| **Work setting** | Corporate treasury offices (Mumbai & Novelis regional treasury `[assumption]`), dual-screen market data, treasury system, and bank portals |
| **What they can reach** | Treasury management system (deals, MTM valuations), ERP (POs, provisional/final invoices, payables), in-house digital import trade platform linked to banks `[H03]`, LME/LBMA forward curves, logistics ETA feeds (R08), commercial QP notices (R04/R03) |
| **Shift pattern** | Business days extending into LME London close (Indian evening) |
| **Where the record lives** | Treasury system (hedges), ERP (physical invoices/payables), import trade platform (LCs), and reconciliation spreadsheets in between |
| **Approver / delegation** | Group Treasurer approves QP rolls and financing routes within limits; CFO / Risk Committee approves hedge policy and counterparty limits |

---

## 2 · Sources & competency standards

| Key | Citation | Locator | Type | What it gave |
|---|---|---|---|---|
| `[ESTATE]` | `v2/data/hindalco_value_estate.md` (FY26 IAR, 10-K, Q2P) | local | `[filed]` / `[derived]` | Copper concentrate ₹54,214 cr (IAR p.665); realignment +₹278 cr FY26 / −₹816 cr FY25 (p.665); usance LCs ₹4,791 cr moved FY26, 90–225 days at 3M–6M SOFR + spread (Note 12D pp.632–633); supplier finance ₹11,808 cr (Note 12E p.633); Novelis revolver LCs ₹1,919 cr (p.630); borrowing rate 4.93–7.06% (p.667) |
| `[BENCH]` | `v2/data/decision_benchmarks.md` (§§3–6) | local | `[unverified — search summary]` / `[assumption]` | D2a (₹20.3 cr Base / ₹10.8 cr Low); D5c Cash LC/SCF (₹12 cr/yr Base / ₹5 cr/yr Low); McKinsey/Bain CTRM integrated risk-triangle benchmarks |
| `[H03]` | Hindalco research file 03 (AGM speech; IAR p.109) | `Mining/Deep research on Hindalco/03_procurement_setup.md` | `[research]` | In-house digital import trade platform integrating ERP with banks; vendor bill discounting solution; Project FORCE CoE |
| `[H04]` | Research file 04 (IAR Notes 19, 24; Q4 FY26 call) | `…/04_pain_points_and_risks.md` | `[research]` | FY26 consolidated derivative FV loss ₹2,088 cr; FY27 hedges 29% Al at US$3,013/t, 14% FX at ₹90.13 |
| `[H09]` | Research file 09 (IAR Note 34; Note 12D; 10-K) | `…/09_full_spectrum_procurement_problems.md` | `[research]` | Embedded derivatives on concentrate; Novelis SCF US$1.26bn; capex FX exposure across ~$10B programme |
| `[ACT]` | Association of Corporate Treasurers, *Competency Framework* | treasurers.org · search summary | `[unverified — search summary]` | Financial risk management, cash & liquidity, treasury operations |
| `[UCP600]` | ICC, *Uniform Customs and Practice for Documentary Credits* (UCP 600), Arts. 14, 16 | iccwbo.org · search summary | `[unverified — search summary]` | 5 banking days examination; discrepancy refusal rules; 60–75% first-presentation discrepancy rate |
| `[RBI-TC]` | RBI, *Master Direction – ECB, Trade Credits & Structured Obligations* | rbi.org.in · search summary | `[unverified — search summary]` | Non-capital import trade credit ceiling (up to 1 year or operating cycle) |
| `[INDAS109]` | Ind AS 109 *Financial Instruments* | search summary | `[unverified — search summary]` | Hedge inception documentation, effectiveness testing, rebalancing rules |
| `[INDAS7]` | Ind AS 7 / 107 supplier-finance amendments (paras 44F–44H) | search summary | `[unverified — search summary]` | Mandatory disclosure of terms, carrying amounts, and due-date ranges |

### Incumbent stack (vendor names allowed only here)

| System | What it already covers | Source |
|---|---|---|
| In-house digital import trade platform (Treasury + IT) | LC applications and bank instructions integrated with ERP | `[H03]` |
| Treasury management system (vendor not public) | Deal capture, confirmations, daily mark-to-market valuations | `inferred` |
| Oracle-based ERP | Purchase orders, invoices, payments, payables | `[H03]` |
| Vendor bill discounting platform | MSME supplier finance | `[H03]` |

**Gap evidence.** Physical cargo pricing periods sit in ERP/commercial files, vessel ETAs sit in logistics systems (R08), and open hedges sit in the treasury system — reconciled periodically via manual spreadsheet extracts `[H09]` *(research inference — confirm exact cadence in discovery Q1)*.

---

## 3 · Actions (15)

*Every action maps to `D2` or `D5`, uses plain English ≤ 48 characters, and enforces human-only trade execution and policy sign-off.*

| # | Action | Decision | Source | Scope | Bucket | Freq | Time / occurrence | Friction | Agent |
|---|---|---|---|---|---|---|---|---|---|
| A01 | Match physical cargo book to open LME hedges | **D2** | `[ACT]` `[INDAS109]` `[ESTATE]` | portfolio | B1 | Daily *(weekly today)* | 3–5 h per run | consistency | Physical-to-Hedge Match Agent |
| A02 | Flag QP shifts when vessel ETA or B/L moves | **D2** | `[ESTATE]` `[H09]` | shipment | B1 | Per event | 1–2 h | waiting | Physical-to-Hedge Match Agent |
| A03 | Draft QP hedge roll & Ind AS 109 rebalance | **D2** | `[INDAS109]` | shipment | B1 | Per break | 2–4 h | calculation | Hedge Roll Proposal Agent |
| A04 | Compare usance LC, SCF & cash financing cost | **D5** | `[RBI-TC]` `[ESTATE]` | shipment | B1 | Per bill | 1–2 h | calculation | Financing Route Comparison Agent |
| A05 | Track LC maturities, bank limits & cash calls | **D5** | `[ACT]` `[ESTATE]` | portfolio | B1 | Weekly | 4–8 h | recall | LC Maturity, Limit & Disclosure Agent |
| A06 | Review LC discrepancies under UCP 600 rules | **D5** | `[UCP600]` | shipment | B1 | Per presentation | 1–3 h | integrity | LC Document Check Agent |
| A07 | Map capex FX milestones against hedge cover | **D2** | `[ACT]` `[H09]` | portfolio | B1 | Monthly | 1–2 days | assembly | Project FX & Hedge Pack Agent |
| A08 | Compile monthly exposure & risk-committee pack | **D2** | `[INDAS109]` `[ACT]` | portfolio | B1 | Monthly | 3–4 days | assembly | Project FX & Hedge Pack Agent |
| A09 | Prepare Ind AS 7 supplier-finance disclosures | **D5** | `[INDAS7]` | portfolio | B1 | Quarterly | 2–3 days | assembly | LC Maturity, Limit & Disclosure Agent |
| A10 | Reconcile LC interest, spreads & bank charges | **D5** | `[ACT]` · `inferred` | portfolio | B1 | Monthly | 1 day | calculation | Bank Charge & LC Interest Check Agent |
| A11 | Capture deals & confirmations in TMS | **D2** | `[ACT]` | task | B2 | Daily | system | execution | — Treasury management system |
| A12 | Issue LCs & bank instructions via trade portal | **D5** | `[H03]` | task | B2 | Per shipment | system | execution | — In-house import trade platform |
| A13 | Run daily mark-to-market position valuations | **D2** | `[ACT]` | portfolio | B2 | Daily | system | computation | — Treasury management system |
| A14 | Execute commodity & FX trades within limits | **D2** | `[ACT]` | task | B3 | Daily | min–hours | judgment | — Treasury dealer (human) |
| A15 | Approve hedge policy, limits & finance strategy | **D2** | `[ACT]` | portfolio | B3 | Quarterly | hours | judgment | — Group Treasurer / CFO / risk committee |

**Split: 10 B1 · 3 B2 · 2 B3.** *(D2: 9 actions · D5: 6 actions)*

### Coverage check — against treasury standards

| Area | Covered by | If not — why |
|---|---|---|
| `[ACT]` Financial risk management (commodity, FX) | A01–A03, A07, A08, A11, A13–A15 | |
| `[ACT]` Cash & liquidity / trade-finance management | A04, A05, A10 | |
| `[ACT]` Treasury operations & technology | A11, A12 | |
| `[ACT]` Corporate capital structure / debt funding | — | Out of scope: Group Treasurer / CFO |
| `[UCP600]` Documentary credit examination | A06 | |
| `[RBI-TC]` Trade-credit tenor & limits | A04, A05 | |
| `[INDAS109]` / `[INDAS7]` Hedge & SCF disclosures | A03, A08, A09 | |

### Two lines on every B1 action

- **A01 · Match physical cargo book to open LME hedges (`D2`, B1):** Today cargoes, pricing periods, and open hedges are matched weekly in spreadsheets across three systems `[H09]`, leaving mismatches undetected for days. → *Physical-to-Hedge Match Agent* (**Productivity + Integrity**, `D2a`).
- **A02 · Flag QP shifts when vessel ETA or B/L moves (`D2`, B1):** Today Treasury learns of vessel or B/L date slips days after logistics (R08), forcing late rolls across a shifted LME forward curve. → *Physical-to-Hedge Match Agent* (**Productivity + Integrity**, `D2a`).
- **A03 · Draft QP hedge roll & Ind AS 109 rebalance (`D2`, B1):** Today roll trade tickets and Ind AS 109 rebalancing memos are built manually after a break is caught. → *Hedge Roll Proposal Agent* (**Productivity**).
- **A04 · Compare usance LC, SCF & cash financing cost (`D5`, B1):** Today large import bills are compared across bank SOFR spreads, usance tenors, and supplier finance manually, risking higher all-in financing cost. → *Financing Route Comparison Agent* (**Productivity** + **Cash** `D5c`).
- **A05 · Track LC maturities, bank limits & cash calls (`D5`, B1):** Today maturities and multi-bank facility limits sit in spreadsheets, risking uneven bank utilisation or late liquidity prep. → *LC Maturity, Limit & Disclosure Agent* (**Productivity**).
- **A06 · Review LC discrepancies under UCP 600 rules (`D5`, B1):** Today banks give 5 banking days `[UCP600]` to accept or reject discrepancies; manual review risks waiving a real contract breach or stalling cargo over a typo. → *LC Document Check Agent* (**Productivity**).
- **A07 · Map capex FX milestones against hedge cover (`D2`, B1):** Today foreign-currency equipment milestones across Hindalco's ~$10B capex programme `[ESTATE]` are chased by email, leaving cover stale when schedules slip. → *Project FX & Hedge Pack Agent* (**Productivity**).
- **A08 · Compile monthly exposure & risk-committee pack (`D2`, B1):** Today risk packs take days of manual extracts, showing last month's snapshot. → *Project FX & Hedge Pack Agent* (**Productivity**).
- **A09 · Prepare Ind AS 7 supplier-finance disclosures (`D5`, B1):** Today quarterly extraction of terms, carrying amounts, and due-date ranges across ₹11,808 cr SCF `[ESTATE]` risks reconciliation gaps with Finance. → *LC Maturity, Limit & Disclosure Agent* (**Productivity**).
- **A10 · Reconcile LC interest, spreads & bank charges (`D5`, B1):** Today bank debit advices are spot-checked, missing wrong SOFR fixings, day-count errors, or duplicate commissions. → **Bank Charge & LC Interest Check Agent** (**Productivity** + **Cash** `D5c`, strictly in Cash per `VALUE_METHOD.md`).

*B2/B3 summary:* A11/A13 run in the treasury system; A12 runs in Hindalco's in-house import trade platform `[H03]`. A14 (live trade execution) and A15 (hedge policy and limits) remain strictly human.

---

## 4 · Agent Squad Summary & Deep-Dive (7 Agents)

### Squad summary

| # | Agent | Portfolio Mapping | Decision | Active Levers (1–4) | Sub-Pool / Uptime IDs | Actions | Priority — and why |
|---|---|---|---|---|---|---|---|
| 1 | **Physical-to-Hedge Match Agent** | `#3` facet | **D2** | **2:** Productivity, Integrity | `SG&A capacity`, `D2a` | A01, A02 | **P1** — sole R09 P&L lever (₹20.33 cr Base Integrity + ₹0.04 cr capacity freed); same-day QP break detection joining R04, R08, and TMS |
| 2 | **Hedge Roll Proposal Agent** | `#3` facet | **D2** | **1:** Productivity | `SG&A capacity` | A03 | **P2** — pairs with Agent 1 to cut roll turnaround & automate Ind AS 109 documentation |
| 3 | **Financing Route Comparison Agent** | `#11` facet | **D5** | **1:** Productivity *(+ Cash Memo)* | `SG&A capacity`, *`D5c` Cash* | A04 | **P1** — high-visibility CFO cash/finance-cost story (₹10.0 cr/yr Base Cash memo across ₹4,791 cr usance LCs & ₹11,808 cr SCF) |
| 4 | **LC Maturity, Limit & Disclosure Agent** | `#11` facet | **D5** | **1:** Productivity | `SG&A capacity` | A05, A09 | **P2** — live liquidity ladder & Ind AS 7 compliance (612 h/yr freed) |
| 5 | **Project FX & Hedge Pack Agent** | `#3` facet | **D2** | **1:** Productivity | `SG&A capacity` | A07, A08 | **P2** — scales with ~$10B India + Bay Minette capex FX exposure |
| 6 | **LC Document Check Agent** | role-specific *(reuses `#12` engine)* | **D5** | **1:** Productivity | `SG&A capacity` | A06 | **P3** — shares document engine with R08 pre-arrival check |
| 7 | **Bank Charge & LC Interest Check Agent** | role-specific | **D5** | **1:** Productivity *(+ Cash Memo)* | `SG&A capacity`, *`D5c` Cash* | A10 | **P3** — debit-advice verification (₹2.0 cr/yr Base Cash memo; strictly outside P&L) |

#### Agent 1 · Physical-to-Hedge Match Agent · `D2` · Active Levers: `Productivity, Integrity` · `A01, A02`

- **Reads:** Concentrate and metal purchase contracts (QP clauses), live vessel ETAs and B/L dates (from R08 feeds), provisional/final invoices (R04), open LME/LBMA/FX hedges and maturities (treasury system), embedded-derivative designations `[H09]`.
- **Does:** Recomputes each cargo's active pricing month from live dates and contract rules; matches hedged tonnes and maturities against physical exposure; flags any QP shift, over-hedge, or under-hedge with exact tonnes, months, and indicative calendar-spread exposure.
- **Returns:** Daily break alert: *"Cargo X: B/L shifted March → April; 8,000 t Cu equivalent hedged in March; proposed roll attached (Agent 2)."*
- **Stops at:** Never books, modifies, or executes a trade, and never decides whether to leave exposure open. Group Treasurer approves rolls; human dealer executes.
- **Workload:** One week of physical-to-hedge matching across India concentrate/metal book: 52/yr, 5.0 h → 1.5 h (`260 → 78 h`, `182 h/yr` saved `[assumption]`).

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 182 h/yr across 20 seats replacing weekly manual spreadsheet reconciliation of physical cargoes vs open hedges | `182 × ₹2,222 × 1.0 / 1e7 = 0.04` | `182 × ₹2,222 × 1.0 / 1e7 = 0.04` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — treasury risk reconciliation; no smelter or rolling mill stops on the critical path waiting for a hedge match | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | YES | `D2a` | Same-day QP shift detection prevents avoidable forward-curve roll & basis slippage on ₹54,214 cr provisionally priced concentrate book *(₹2,088 cr derivative FV loss is NOT treated as leakage)* | `54,214 × 0.10% × 20% = 10.84` | `54,214 × 0.15% × 25% = 20.33` | Recurring P&L | `[filed — IAR p.665; unverified — search summary; assumption]` |
| **Recovery** | NO | `none` | ₹0 — prevents avoidable roll/basis slippage (Integrity); Novelis LMP/tariff origin routing (`D2b`) is counted in R03 | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — trade-finance / LC spread avoidance (`D5c`) is owned by Agents 3 and 7* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

#### Agent 2 · Hedge Roll Proposal Agent · `D2` · Active Levers: `Productivity` · `A03`

- **Reads:** Break alert from Agent 1, live LME/FX forward curves, risk-committee policy limits, existing Ind AS 109 hedge designation.
- **Does:** Computes roll tonnes, leg dates, and indicative contango/backwardation roll cost; checks compliance with policy limits; drafts the Ind AS 109 hedge-rebalancing note `[INDAS109]`.
- **Returns:** Ready-to-approve roll ticket and accounting memo for the Group Treasurer.
- **Stops at:** Zero trade execution; Finance approves any change to hedge accounting designation.
- **Workload:** One roll / rebalance proposal: ~150/yr, 3.0 h → 0.75 h (`450 → 113 h`, `337 h/yr` saved `[assumption]`).

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 337 h/yr across 20 seats drafting QP roll tickets and Ind AS 109 hedge-rebalancing memos | `337 × ₹2,222 × 1.0 / 1e7 = 0.07` | `337 × ₹2,222 × 1.0 / 1e7 = 0.07` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — treasury documentation workflow; no plant critical-path stop | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — avoidable QP roll-slippage (`D2a`) is single-booked in Agent 1 to prevent double-counting | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — `D2c` (LME contango/backwardation roll-timing) deliberately excluded to respect Hindalco's non-speculation policy & Ind AS 109 hedge effectiveness (operational QP roll slippage sits in `D2a` on Agent 1) | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer or LC spread owned by this agent* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

#### Agent 3 · Financing Route Comparison Agent · `D5` · Active Levers: `Productivity` *(+ Cash Memo)* · `A04`

- **Reads:** Invoice and B/L date, bank rate sheets (3M–6M SOFR + spread `[ESTATE]`), available bank limits, cash forecast, RBI trade-credit tenor ceilings `[RBI-TC]`.
- **Does:** Calculates all-in annualised financing cost across eligible routes within the 1-year/operating-cycle ceiling and checks bank facility headroom.
- **Returns:** Ranked financing options per bill with bps spread comparison and limit impact.
- **Stops at:** Never sends instructions to banks; Group Treasurer selects the route and the in-house import trade platform issues.
- **Workload:** One large import bill financing evaluation: ~600/yr, 1.5 h → 0.3 h (`900 → 180 h`, `720 h/yr` saved `[assumption]`).

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 720 h/yr across 20 seats comparing SOFR spreads, usance tenors & SCF costs across ~600 large import bills/yr | `720 × ₹2,222 × 1.0 / 1e7 = 0.16` | `720 × ₹2,222 × 1.0 / 1e7 = 0.16` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — financing route selection; no plant critical-path stop | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — finance-cost / LC spread avoidance sits strictly in Cash (`D5c`), never in operating P&L | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — trade-finance spread sits outside operating EBITDA/Recovery | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *YES* | *`D5c`* | *All-in spread optimisation (~6–8 bps) across ₹4,791 cr usance LCs & ₹11,808 cr supplier-finance programmes (paired with Agent 7 to total ₹5–12 cr/yr)* | *4.0 / yr* | *10.0 / yr* | *Cash only (outside P&L)* | `[filed — IAR pp.632–633; assumption]` |

#### Agent 4 · LC Maturity, Limit & Disclosure Agent · `D5` · Active Levers: `Productivity` · `A05, A09`

- **Reads:** Active LCs and buyer's credit records (import trade platform), bank sanction letters, cash forecast, ERP payables (including ₹11,808 cr SCF `[ESTATE]`).
- **Does:** Builds rolling maturity and bank-utilisation ladders with early liquidity warnings; compiles quarterly Ind AS 7 carrying-amount and due-date-range tables `[INDAS7]`.
- **Returns:** Weekly maturity/limit dashboard; quarterly disclosure data pack for Finance.
- **Stops at:** Finance owns and signs published statutory notes.
- **Workload:** (a) Weekly maturity & limit report: 52 × 2 entities = 104/yr, 6.0 h → 1.5 h; (b) quarterly disclosure pack: 4 × 2 = 8/yr, 24.0 h → 6.0 h (`816 → 204 h`, `612 h/yr` saved `[assumption]`).

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 612 h/yr across 20 seats maintaining weekly LC maturity/limit ladders and quarterly Ind AS 7 SCF disclosures | `612 × ₹2,222 × 1.0 / 1e7 = 0.14` | `612 × ₹2,222 × 1.0 / 1e7 = 0.14` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — treasury liquidity reporting and statutory disclosure; no plant stop | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — compliance reporting and bank-limit tracking; no spend/billing leakage pool | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — reporting and limit monitoring only | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — LC/SCF spread optimisation (`D5c`) is owned by Agents 3 and 7* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

#### Agent 5 · Project FX & Hedge Pack Agent · `D2` · Active Levers: `Productivity` · `A07, A08`

- **Reads:** Capex payment schedules and foreign-currency POs (R05), open FX/commodity hedge book, TMS valuations, policy hedge bands.
- **Does:** Builds currency-by-month exposure ladders, computes cover ratios vs policy, and compiles effectiveness summaries for the risk committee.
- **Returns:** Draft monthly risk-committee pack and capex FX cover exceptions.
- **Stops at:** No hedge decisions or trade execution; CFO / Risk Committee decides.
- **Workload:** One monthly exposure & risk-committee pack (incl. capex FX milestones): 12 × 2 entities = 24/yr, 30.0 h → 8.0 h (`720 → 192 h`, `528 h/yr` saved `[assumption]`).

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 528 h/yr across 20 seats assembling monthly risk-committee packs and capex FX milestone ladders | `528 × ₹2,222 × 1.0 / 1e7 = 0.12` | `528 × ₹2,222 × 1.0 / 1e7 = 0.12` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — monthly treasury governance reporting; no plant critical-path stop | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — tracks FX cover vs policy; `D2a` QP roll pool sits in Agent 1 and capex sourcing (`D4a`) is counted in R05 | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — risk-committee reporting does not generate commercial margin uplift | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer or LC spread owned by this agent* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

#### Agent 6 · LC Document Check Agent · `D5` · Active Levers: `Productivity` · `A06`

- **Reads:** LC terms, underlying purchase contract, presented shipping documents, bank discrepancy notice `[UCP600]`.
- **Does:** Runs field-by-field comparison against both LC and commercial contract; tags each discrepancy as commercial risk (wrong weight/grade/missing certificate) vs technical/clerical.
- **Returns:** Structured waive/hold recommendation routed to the commercial owner (R04/R01) and Group Treasurer.
- **Stops at:** Never issues a waiver or refusal to the bank; commercial owner and Treasurer decide.
- **Workload:** One discrepant LC presentation reviewed: ~300/yr (60–75% first-presentation discrepancy benchmark `[UCP600]` `[unverified — search summary]`), 2.0 h → 0.5 h (`600 → 150 h`, `450 h/yr` saved `[assumption]`).

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 450 h/yr across 20 seats classifying ~300 UCP 600 bank discrepancy notices/yr within the 5-banking-day window | `450 × ₹2,222 × 1.0 / 1e7 = 0.10` | `450 × ₹2,222 × 1.0 / 1e7 = 0.10` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — banking-side document review; port/vessel feed continuity (`U1c/U2c/U3c`) is counted in R08 | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — commercial settlement math (`D6a`) is counted in R04; discrepancy fees sit in Cash (`D5c`) | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — documentary compliance review only | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — LC fee/interest recovery (`D5c`) is owned by Agent 7* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

#### Agent 7 · Bank Charge & LC Interest Check Agent · `D5` · Active Levers: `Productivity` *(+ Cash Memo)* · `A10`

- **Reads:** Bank sanction terms, benchmark SOFR/FX fixings, LC tenor records, bank debit advices.
- **Does:** Recomputes interest (rate, spread, day count, tenor) and commissions line by line; flags overcharges or duplicate debits.
- **Returns:** Monthly bank-charge exceptions list with draft bank query letters.
- **Stops at:** Group Treasurer raises and settles bank claims.
- **Workload:** One monthly bank-charge reconciliation: 12 × 2 entities = 24/yr, 8.0 h → 1.5 h (`192 → 36 h`, `156 h/yr` saved `[assumption]`).

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees 156 h/yr across 20 seats recomputing monthly bank debit advices for SOFR fixings, day-counts & commissions | `156 × ₹2,222 × 1.0 / 1e7 = 0.03` | `156 × ₹2,222 × 1.0 / 1e7 = 0.03` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — post-debit bank invoice audit; no plant critical-path stop | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — bank interest and fee recoveries sit strictly in Cash (`D5c`) outside operating P&L per `VALUE_METHOD.md` | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — bank-charge audit does not create operating margin uplift | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *YES* | *`D5c`* | *Recovers SOFR-fixing, day-count & duplicate commission overcharges on usance LC / trade-credit debit advices (paired with Agent 3 to total ₹5–12 cr/yr)* | *1.0 / yr* | *2.0 / yr* | *Cash only (outside P&L)* | `[filed — IAR pp.630–633; assumption]` |

**The line to say:** *"We never decide how much you hedge or execute a single trade. We make sure that the exact day a ship slips across a month-end, Treasury sees the QP break and the roll option — not a week later."*

---

## 5 · Value Model Inputs (Role-Level Reconciliation)

### 5.1 Productivity Basis *(capacity freed, not cash — 100% of genuine saved hours booked)*

- **Seats:** `20` `[assumption: ~12 India group treasury + ~8 Novelis treasury; not filed]`
- **Seniority factor:** `1.0` *(manager; loaded rate = `₹2,222 × 1.0 = ₹2,222/h`)*
- **Touched hours / seat / yr (before → after):** `197 → 48` *(desk-wide: `3,938 → 953 h`; cap check: `197 ≤ 900 h/seat` PASS)*
- **Saved hours / seat / yr:** `149` *(desk-wide: `2,985 h`)*
- **Formula:** `occ/yr × (hours_before − hours_after) × ₹2,222/h × 1.0 / 1e7` (identical in Low and Base; capacity freed, not cash `[assumption]`).

| # | Agent | Decision | Occurrences / yr | Hours before | Hours after | Saved h / yr | Productivity (₹ cr/yr) |
|---|---|---|---:|---:|---:|---:|---:|
| 1 | Physical-to-Hedge Match | D2 | 52 | 260 | 78 | 182 | 0.04 |
| 2 | Hedge Roll Proposal | D2 | 150 | 450 | 113 | 337 | 0.07 |
| 3 | Financing Route Comparison | D5 | 600 | 900 | 180 | 720 | 0.16 |
| 4 | LC Maturity, Limit & Disclosure (a + b) | D5 | 104 + 8 | 816 | 204 | 612 | 0.14 |
| 5 | Project FX & Hedge Pack | D2 | 24 | 720 | 192 | 528 | 0.12 |
| 6 | LC Document Check | D5 | 300 | 600 | 150 | 450 | 0.10 |
| 7 | Bank Charge & LC Interest Check | D5 | 24 | 192 | 36 | 156 | 0.03 |
| | **Role Total (all 7 agents)** | | | **3,938** *(197/seat)* | **953** *(48/seat)* | **2,985** *(149/seat)* | **0.66** |

### 5.2 Role Multi-Lever Summary Table *(Low / Base, ₹ cr/yr)*

| # | Agent | Active Levers | Productivity (Low / Base) | Uptime (Low / Base) | Integrity (Low / Base) | Recovery (Low / Base) | Total (Low / Base) | Capex Split | Cash Memo *(Outside P&L)* |
|---|---|---|---:|---:|---:|---:|---:|---:|---|
| 1 | Physical-to-Hedge Match | 2 (`Prod, Int`) | 0.04 / 0.04 | 0.00 / 0.00 | 10.84 / 20.33 | 0.00 / 0.00 | **10.88 / 20.37** | 0.00 | — |
| 2 | Hedge Roll Proposal | 1 (`Prod`) | 0.07 / 0.07 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | **0.07 / 0.07** | 0.00 | — |
| 3 | Financing Route Comparison | 1 (`Prod`) | 0.16 / 0.16 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | **0.16 / 0.16** | 0.00 | **₹4.0 / ₹10.0 cr/yr** (`D5c`) |
| 4 | LC Maturity, Limit & Disclosure | 1 (`Prod`) | 0.14 / 0.14 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | **0.14 / 0.14** | 0.00 | — |
| 5 | Project FX & Hedge Pack | 1 (`Prod`) | 0.12 / 0.12 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | **0.12 / 0.12** | 0.00 | — |
| 6 | LC Document Check | 1 (`Prod`) | 0.10 / 0.10 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | **0.10 / 0.10** | 0.00 | — |
| 7 | Bank Charge & LC Interest Check | 1 (`Prod`) | 0.03 / 0.03 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | **0.03 / 0.03** | 0.00 | **₹1.0 / ₹2.0 cr/yr** (`D5c`) |
| | **R09 Total (Exact)** | **1×2-lever, 6×1-lever** | **0.66 / 0.66** | **0.00 / 0.00** | **10.84 / 20.33** | **0.00 / 0.00** | **11.50 / 20.99** | **0.00** | **₹5.0 / ₹12.0 cr/yr** |

### 5.3 Pool & Ceiling Reconciliation (`decision_benchmarks.md` §§4–5 & §8)

| Sub-Pool / Asset ID | Owning Agent(s) | Pool / Exposure Ceiling | Modelled Low (₹ cr/yr) | Modelled Base (₹ cr/yr) | Benchmark 1-dp Match? | Status |
|---|---|---|---:|---:|---|---|
| **`D2a`** *(Integrity)* | Agent 1 | ₹54,214 cr provisionally priced copper concentrate `[filed — IAR p.665]` | 10.84 *(0.10%×20%)* | 20.33 *(0.15%×25%)* | Exact (`10.8 / 20.3`) | **Within ceiling** |
| **Uptime** | — | Load-bearing zero (no critical-path plant stops in Treasury) | 0.00 | 0.00 | Exact (`0.0`) | **Confirmed zero** |
| **`D5c`** *(Cash Memo — LC/SCF)* | Agent 3 (`₹4/₹10`) + Agent 7 (`₹1/₹2`) | ₹11,808 cr SCF + ₹4,791 cr usance LCs + ₹1,919 cr Novelis LCs `[filed — IAR pp.630–633]` | *5.0 / yr* | *12.0 / yr* | Exact (`5 / 12`) | **Cash only (outside P&L)** |
| *Deferred pools* | — | `D2b` (R03); `D1b` & `D6a` (R04); `D4a` (R05); `D5a`, `U1c/U2c/U3c`, `D5c-inv` (R08) | 0.00 | 0.00 | — | **₹0 — Counted in owning roles** |

---

## 6 · A day in the life (illustrative composite)

*Illustrative composite, not an observed day.*

**Today.** Monday morning weekly reconciliation. Rajiv exports open LME hedges from the treasury system and cargo dates from ERP into a spreadsheet. He discovers a concentrate vessel slipped from late March into April five days ago; the physical QP moved, the LME hedge did not, and the forward-curve spread has widened since Tuesday. He builds the roll proposal and Ind AS 109 memo by hand. That afternoon, a bank flags three UCP 600 discrepancies on an LC presentation; Rajiv spends two hours with R04 sorting two typos from one missing certificate.

**With agents.** Last Tuesday — the exact day R08 updated the vessel ETA — the Physical-to-Hedge Match Agent flagged the March → April QP break, and the Hedge Roll Proposal Agent attached the roll ticket and Ind AS 109 rebalancing note. Rajiv verified it, the Group Treasurer approved, and the dealer executed the same afternoon. Today, the LC Document Check Agent has already separated the two clerical typos from the missing certificate, and the Financing Route Comparison Agent has ranked this week's six import bills across bank SOFR spreads for the Treasurer's sign-off.

---

## 7 · Where the squad stops

| Decision that stays human | Owner |
|---|---|
| Hedge policy, risk ratios, and counterparty limits | **Group Treasurer / CFO / Risk Committee** |
| Approving QP rolls and import financing routes | **Group Treasurer** |
| Executing any commodity, FX, or bank trade | **Human treasury dealer** |
| Waiving or rejecting UCP 600 LC discrepancies | Commercial owner (**R04/R01**) + **Group Treasurer** |
| Signing Ind AS 109 hedge designations & Ind AS 7 notes | **Finance** |

**Not building:** automated trading or bank-instruction bots; a replacement treasury management system; a hedge-ratio optimiser.

---

## 8 · Open Discovery Questions

| # | Question | Affects |
|---|---|---|
| Q1 | **Decisive:** How are physical QPs and LME/FX hedges matched today (system vs spreadsheet, daily vs weekly), and what were actual FY25–FY26 roll/calendar-spread costs from late-detected ETA shifts? | `D2a` Integrity baseline |
| Q2 | How many copper concentrate cargoes and provisionally priced metal lots are hedged per year across India and Novelis? | `D2a` volume & Agent 4.1 scope |
| Q3 | Are commodity risk / middle-office and trade finance one desk or two, and what is the actual seat count across India and Novelis (currently assumed at 20 seats, seniority 1.0)? | Productivity seats & org fit |
| Q4 | What does the in-house digital import trade platform `[H03]` already cover beyond LC issuance (maturity ladder, bank limits, discrepancy tracking)? | Agent 4.4 / 4.6 build vs integrate |
| Q5 | What is Hindalco's annual all-in spend on usance LC interest, SCF spreads, and bank commissions, and what spread variance exists across panel banks? | `D5c` Cash baseline |
| Q6 | Confirm the Note 12D usance LC opening-balance anomaly (₹4,475 cr "as at 1 Apr 2025" vs ₹1,713 cr at 31 Mar 2025 `[ESTATE]`) and exact tenor range (90–225 days). | Fact check |
| Q7 | Does Novelis treasury run the same physical-to-hedge QP matching and SCF workflow? | Extension scope |
