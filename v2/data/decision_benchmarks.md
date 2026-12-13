# Decision-Pool & Benchmark Reference (`D1–D6`) — Hindalco Procurement Value Model

> **Status:** Phase 2 deliverable (`REFINEMENT_PLAN.md` §Phase 2). Date: 12 Dec 2026.
> **Core rule:** Every ₹ figure is a **modelled estimate, to be validated in discovery** (McKinsey + Hindalco), never "savings". Working capital and finance-cost effects stay strictly in **Cash** (outside the P&L total).
> **Anchor file:** [`hindalco_value_estate.md`](hindalco_value_estate.md) (FY26 filed numbers, year ended 31 March 2026). Method: [`VALUE_METHOD.md`](../VALUE_METHOD.md).

---

## 1. Executive Summary & Reconciliation to Page 03 (1% = ₹2,352 cr)

**Modelled Base estate value across the six buying decisions (D1–D6) plus Productivity is ₹959.5 cr/yr (0.41% of ₹2,35,198 cr bought-in spend), with a conservative Low floor of ₹515.8 cr/yr (0.22% of spend).**

- **Upstream thesis confirmed:** Five pre-invoice decisions (**D1–D5**) generate **₹851.7 cr/yr Base (91.1% of D1–D6 decision value)**; post-signature contract & bill execution (**D6**) adds **₹83.3 cr/yr Base (8.9%)**. This directly backs page 06's thesis (>85% of value sits before any invoice exists).
- **CFO-transparent P&L vs. Capex split:** Of the ₹959.5 cr/yr Base total, **₹768.8 cr/yr (0.33% of P&L spend)** is P&L/EBITDA + capacity freed, and **₹201.2 cr/yr (0.64% of ₹31,619 cr FY26 capex)** is capital expenditure avoided (D4a award-stage + D6c post-award EPC bills), which saves cash immediately and lowers depreciation over asset life.
- **Cash-only (excluded from totals):** **₹280–385 cr one-off working-capital release** (in-transit/raw-material buffer compression + spares deduplication) plus **₹5–12 cr/yr** in trade-finance / LC spread avoidance.

### Summary Table — D1–D6 + Productivity (Low vs. Base)

| Decision | Primary Lever(s) | Low (₹ cr/yr) | Base (₹ cr/yr) | % of D1–D6 Base | % of ₹2,35,198 cr Spend (Base) | P&L vs. Capex |
|---|---|---:|---:|---:|---:|---|
| **D1 · Purchasing & timing** | Recovery, Integrity | 145.7 | **281.0** | 30.1% | 0.12% | 100% P&L |
| **D2 · Hedging & price risk** | Integrity, Recovery | 31.3 | **58.8** | 6.3% | 0.03% | 100% P&L |
| **D3 · Supplier risk & carbon rules** | Uptime, Integrity | 25.3 | **43.3** | 4.6% | 0.02% | 100% P&L |
| **D4 · Sourcing, projects & spares** | Integrity, Uptime | 219.8 | **404.5** | 43.3% | 0.17% | ₹228.5 cr P&L / ₹176.0 cr Capex |
| **D5 · Logistics & working capital** | Recovery, Uptime *(+ Cash)* | 31.4 | **64.1** | 6.9% | 0.03% | 100% P&L *(Cash outside)* |
| **D6 · Contract & bill execution** | Integrity | 37.8 | **83.3** | 8.9% | 0.04% | ₹58.1 cr P&L / ₹25.2 cr Capex |
| **Subtotal · Decisions D1–D6** | *Uptime + Integrity + Recovery* | **491.3** | **935.0** | **100.0%** | **0.40%** | **₹733.8 cr P&L / ₹201.2 cr Capex** |
| **Workforce capacity (across D1–D6)** | Productivity *(capacity, not cash)* | 26.0 | **35.0** | — | 0.01% | Capacity freed (not cash) |
| **Estate Total (Modelled Estimate)** | **All four levers** | **515.8** | **959.5** | — | **0.41%** | **₹758.3 cr P&L+Cap / ₹201.2 cr Capex** |
| *Memo: Cash-only (outside total)* | *Working capital & LC finance* | *₹280 cr one-off + ₹5 cr/yr* | *₹385 cr one-off + ₹12 cr/yr* | — | — | *Never added to P&L total* |

### Reconciliation to Page 03 Sensitivity ("1% Better Buying = ₹2,352 cr")

| Reference Line | ₹ cr / yr | % of ₹2,35,198 cr Spend | % of Page 03's 1% (₹2,352 cr) | Provenance |
|---|---:|---:|---:|---|
| **Hindalco FY26 bought-in P&L spend** | **2,35,198** | 100.00% | — | `[filed — IAR Cons p.546; derived]` |
| **Page 03 illustrative 1% sensitivity** | **2,352** | 1.00% | 100.0% | `[derived: 1% × ₹2,35,198 cr]` |
| **Modelled Base Estate (D1–D6 + Productivity)** | **959.5** | **0.41%** | **41.2%** | `[modelled estimate]` |
| – *of which P&L-only (incl. Productivity)* | *768.8* | *0.33%* | *32.7%* | `[modelled estimate]` |
| – *of which Capex avoidance (D4a + D6c)* | *201.2* | *0.09%* *(0.64% of capex)* | *8.6%* | `[modelled estimate]` |
| **Modelled Low Floor (D1–D6 + Productivity)** | **515.8** | **0.22%** | **22.0%** | `[modelled estimate]` |
| **Unmodelled / Human-only headroom to 1%** | **1,382.0** | **0.59%** | **58.8%** | `[derived: ₹2,352 − ₹970 cr]` |

> **Why this reconciles cleanly to a sceptical CFO:** Page 03 illustrates the prize of 1% better buying (₹2,352 cr). Agents across these roles address roughly **two-fifths of that 1%** in the Base case (0.41% of spend, or 0.33% P&L-only) and **one-fifth** in the Low floor (0.22%) — sitting squarely inside the `0.3–1.5%` plausibility band (`VALUE_METHOD.md`) and leaving nearly 60% of the 1% sensitivity unmodelled (structural sourcing, M&A/captive mine ramp-up, engineering redesign, and non-addressed spend).

---

## 2. Strict Provenance Key

Every number in this document carries an explicit provenance tag:

| Tag | Meaning |
|---|---|
| `[filed — <doc/page>]` | Directly read from Hindalco FY26 IAR, BRSR, Novelis FY26 10-K, Q4 FY26 presentation/call, or Q2 FY27 presentation via `hindalco_value_estate.md`. |
| `[derived — <basis>]` | Arithmetic on `[filed]` numbers (working shown). |
| `[research — <file>]` | Read from grounded internal research files citing filings (not re-opened in this step). |
| `[primary report read]` | Benchmark read directly from an opened primary consulting/industry report. *(None claimed here without direct file open.)* |
| `[unverified — search summary]` | Published consulting/industry benchmark (McKinsey, BCG, Bain, Gartner, Hackett Group, CAPS Research) retrieved via web search summary; **must be verified against primary report or Hindalco discovery data before external publication**. |
| `[assumption]` | Modelling parameter (addressable pool %, agent attribution share α×β, asset-hour frequency, seat count) to be replaced with Hindalco's actuals in discovery. |

---

## 3. Complete Spend-Pool Accounting (Zero-Overlap Map)

Every rupee of Hindalco's FY26 bought-in P&L spend (**₹2,35,198 cr**) plus FY26 Capex (**₹31,619 cr**) is accounted for below so that **no pool is double-counted in the same failure mode**.

| Filed P&L / Balance-Sheet Line | FY26 (₹ cr) | Provenance | Assigned Decision (Pre-Award / Operational) | Assigned Decision (Post-Signature Integrity — Distinct Failure Mode) | Excluded / Unmodelled Remainder |
|---|---:|---|---|---|---|
| **Cost of materials consumed** | **1,89,642** | `[filed — IAR Cons p.546 / Note 19 p.665]` | | | |
| – Aluminium (bought metal & scrap, mainly Novelis) | 1,15,990 | `[filed — IAR Note 19 p.665]` | **D1a** (scrap/alloy charge mix); **D2b** (local metal premium ₹10,270 cr slice — distinct tariff/origin lever) | *Not modelled in D6* | LME base price (~85%+ pass-through) |
| – Copper concentrate (1,275 kt) | 54,214 | `[filed — IAR Note 19 p.665; p.194]` | **D1b** (cargo/NSR ranking & TC/RC); **D2a** (QP hedge-to-physical roll alignment) | **D6a** (final settlement, assay-exchange & moisture math) | LME metal value (~90%+ pass-through) |
| – Copper anode (4,271) & cathodes (7,040) | 11,311 | `[filed — IAR Note 19 p.665]` | *Excluded (conservative)* | *Excluded* | ₹11,311 cr unmodelled |
| – Calcined petroleum coke (2,308) + Pitch (642) + Caustic soda (1,257) | 4,207 | `[filed — IAR Note 19 p.665]` | **D1d** (index-linked timing & should-cost) | **D6d** (India ₹3,613 cr off-spec claims only) | Novelis caustic (₹594 cr) excluded from D6d |
| – Bauxite (798, mostly captive) + Others (3,123) | 3,921 | `[filed — IAR Note 19 p.665]` | *Excluded (conservative)* | *Excluded* | ₹3,921 cr unmodelled |
| **Power and fuel** | **13,622** | `[filed — IAR Cons p.546 / Note 20 p.666]` | | | |
| – India thermal coal (~7% of ₹82,091 cr India procurement) | ≈ 5,750 | `[derived — IAR p.266]` | **D1c** (30.7% e-auction slice = **₹1,765 cr** only; linkage excluded from price timing) | **D6d** (GCV grade-slippage claims on full ₹5,750 cr) | Linkage coal (₹3,508 cr) & captive (~₹477 cr) excluded from D1c |
| – Other India power/fuel (₹2,302 cr) + Novelis gas/elec (₹5,570 cr) | ≈ 7,872 | `[derived — IAR p.666, p.813]` | *Excluded (conservative)* | *Excluded* | ₹7,872 cr unmodelled |
| **Other expenses** | **31,934** | `[filed — IAR Cons p.546 / Note 24 pp.667–668]` | | | |
| – Stores & spares consumed | 5,059 | `[filed — IAR pp.667–668]` | **D4b** (cross-plant dedup, OEM alt sourcing, price benchmark) | *Not modelled in D6* | — |
| – Repairs & maintenance (machinery 4,418 + buildings 469) | 4,887 | `[filed — IAR pp.667–668]` | **D4c-i** (pre-award rate-card & scope sourcing) | **D6b** (post-signature site & mine contractor bills, ₹4,000 cr pool) | — |
| – Freight & forwarding (net) | 6,217 | `[filed — IAR pp.667–668]` | **D5a** (route/mode optimisation & demurrage prevention) | *Not modelled in D6* | Inbound ocean freight inside landed cost unmodelled |
| – Tolling (1,852) + Miscellaneous (9,045) | 10,897 | `[filed — IAR pp.667–668]` | **D4d** (**₹6,000 cr** addressable indirect/services/tail slice only) | *Covered inside D6b where site-billed* | ₹4,897 cr non-procurement misc excluded |
| – Insurance (447) + Short-term leases (518) + Other overhead (3,909) | 4,874 | `[filed/derived — IAR pp.667–668]` | *Excluded* | *Excluded* | ₹4,874 cr unmodelled |
| **TOTAL P&L BOUGHT-IN SPEND** | **2,35,198** | `[derived — IAR Cons p.546]` | | | |
| **Capital expenditure (Balance Sheet / Cash Flow)** | **31,619** | `[filed — Q4P capex bridge]` | **D4a** (**₹22,000 cr** addressable tendered capex slice) | **D6c** (**₹8,400 cr** India EPC milestone/variation bills) | ₹9,619 cr (mine acquisitions, statutory, locked turnkey) excluded from D4a |
| **Working capital & trade finance (CASH ONLY)** | **75,517** *(inv.)* | `[filed — IAR BS p.544, Notes 12D–E]` | **D5c** (₹15,022 cr in-transit; ₹3,956 cr spares; ₹11,808 cr SCF; ₹4,791 cr usance LCs) | — | **Strictly outside P&L total** |

---

## 4. Detailed Benchmark & Arithmetic Tables by Decision (`D1–D6`)

Formula discipline:
- **Spend-pool agents:** `Addressable Pool × Decision-Quality Improvement Rate × Agent Attribution Share = ₹ cr/yr`
- **Uptime agents:** `Gross Annual Critical-Path Exposure (Units × Hours × Filed ₹/Asset-Hour) × Agent Share = ₹ cr/yr`
- **Attribution shares (α×β or agent share):** Kept strictly at **15%–35%** across all pools to reflect human-in-the-loop adoption, market constraints, and non-agent commercial effort `[assumption]`.

### D1 · Purchasing & Timing — Base: **₹281.0 cr/yr** | Low: **₹145.7 cr/yr**

| Sub-Pool | Filed Pool (₹ cr) | Failure Mode Addressed | Published Benchmark | Low Rate × Agent Share = Net | Low (₹ cr) | Base Rate × Agent Share = Net | Base (₹ cr) | Lever | Owner Role |
|---|---:|---|---|---|---:|---|---:|---|---|
| **D1a · Novelis scrap & primary metal mix** | 1,15,990 `[filed — IAR p.665]` *(2,155 kt scrap + 1,298 kt primary)* | Sub-optimal scrap-to-primary charge mix, alloy downgrade, missed regional scrap spreads across 29 plants / 15 recycling centres | McKinsey & BCG AI charge-mix / circularity analytics cite **10–15% direct melting/smelting cost reduction** (≈1–2% of total landed metal value after stripping pass-through LME price) `[unverified — search summary]` | 0.40% × 20% = **0.08%** *(~US$3.0/t across 3,453 kt)* | **92.8** | 0.60% × 25% = **0.15%** *(~US$5.7/t across 3,453 kt)* | **174.0** | Recovery | **R03** |
| **D1b · Copper concentrate cargo / NSR ranking** | 54,214 `[filed — IAR p.665]` *(1,275 kt)* | Sub-optimal cargo selection on net-smelter-return (NSR) after penalty elements (As, Bi, Pb, Hg), moisture, freight & spot/term TC/RC timing | McKinsey/BCG AI market-sensing & direct commodity sourcing cite **1–3% value capture**; on pass-through concentrate, addressable NSR/TC-RC slice is ~0.25–0.50% `[unverified — search summary; assumption on NSR slice]` | 0.25% × 20% = **0.05%** *(~US$2.4/t)* | **27.1** | 0.40% × 25% = **0.10%** *(~US$4.8/t)* | **54.2** | Recovery | **R04** |
| **D1c · India thermal coal e-auction timing & bid ceilings** | 1,765 `[derived — 30.7% e-auction of ₹5,750 cr; IAR p.266, Q4C]` | Pre-monsoon e-auction overbidding (spikes up to ₹1,500/Mkcal) and sub-optimal GCV-adjusted landed-cost bid ceilings | Bain/BCG AI procurement benchmarks cite **3–7% incremental savings** on volatile/spot commodity categories `[unverified — search summary]` | 3.00% × 25% = **0.75%** | **13.2** | 5.00% × 30% = **1.50%** | **26.5** | Integrity | **R02** |
| **D1d · Bulk carbon & chemicals timing & should-cost** | 4,207 `[filed — IAR p.665: CP coke 2,308 + pitch 642 + caustic 1,257]` | Buying CP coke (+21% YoY volatility), pitch & caustic on lagging trader quotes rather than index-linked should-cost windows | Bain/McKinsey direct-material should-cost & timing benchmarks cite **3–7% incremental AI savings** `[unverified — search summary]` | 1.50% × 20% = **0.30%** | **12.6** | 2.50% × 25% = **0.625%** | **26.3** | Integrity | **R01** |
| **D1 Subtotal** | **1,76,176** *(addressed)* | | | | **145.7** | | **281.0** | | |

---

### D2 · Hedging & Price Risk — Base: **₹58.8 cr/yr** | Low: **₹31.3 cr/yr**

> **CFO guardrail on the ₹2,088 cr derivative fair-value loss `[research — file 04, citing IAR Notes 24/34]`:** Most of this fair-value loss is the accounting mirror of physical metal price gains, **not** an operational error. D2 does **not** treat ₹2,088 cr as leakage. Instead, D2a prices only avoidable **quotational period (QP) mismatch & late-roll slippage** on the ₹54,214 cr provisionally priced concentrate book, and D2b prices **tariff/origin routing** on Novelis's unhedgable local metal premium.

| Sub-Pool | Exposure Anchor (₹ cr) | Failure Mode Addressed | Published Benchmark | Low Rate × Agent Share = Net | Low (₹ cr) | Base Rate × Agent Share = Net | Base (₹ cr) | Lever | Owner Role |
|---|---:|---|---|---|---:|---|---:|---|---|
| **D2a · Physical-to-hedge alignment & QP roll timing** | 54,214 `[filed — IAR p.665]` *(FY26 realignment +₹278 cr, FY25 −₹816 cr; derivative FV loss ₹2,088 cr)* | Vessel ETA shifts moving physical QP across months while hedges stay stale in separate treasury spreadsheets, causing unintended basis/roll cost | McKinsey & Bain CTRM / integrated risk-triangle playbooks highlight QP mismatch, curve roll-cost, and siloed hedging friction; avoidable roll/basis friction modelled at **0.10–0.15%** of QP book `[unverified — search summary; assumption on basis %]` | 0.10% × 20% = **0.020%** | **10.8** | 0.15% × 25% = **0.0375%** | **20.3** | Integrity | **R09** |
| **D2b · Novelis local metal premium (LMP) & tariff-adjusted routing** | 10,270 `[derived — 1,298 kt primary × US$895/t LMP × ₹88.4/$; 10-K, IAR p.194]` *(LMP +144% YoY from $367/t; 50% US tariff exposure)* | Unhedgable regional metal premium & tariff leakage from sub-optimal ingot origin swaps, tolling routes & pass-through timing | Commercial origin/tariff-routing optimisation on unhedgable regional premiums modelled at **1.0–1.5%** of premium spend (~US$9–13/t before attribution) `[assumption — validate in discovery]` | 1.00% × 20% = **0.200%** *(~US$1.8/t)* | **20.5** | 1.50% × 25% = **0.375%** *(~US$3.4/t)* | **38.5** | Recovery | **R03** |
| **D2 Subtotal** | **64,484** *(exposure basis)* | | | | **31.3** | | **58.8** | | |

---

### D3 · Supplier Risk & Carbon Rules — Base: **₹43.3 cr/yr** | Low: **₹25.3 cr/yr**

> **Asset-hour anchors `[derived from filed FY26 EBITDA & capacities, hindalco_value_estate.md §5]`:** India aluminium smelters = **₹0.53 cr/h** per smelter (4 smelters = ₹2.14 cr/h); Copper smelters = **₹0.14 cr/h** per smelter (2 smelters = ₹0.28 cr/h); Novelis rolling mills = **₹0.057 cr/h** per plant (29 plants = ₹1.66 cr/h, actual-throughput basis).
> **CBAM timing discipline:** EU CBAM certificates phase in gradually (2.5% in 2026 → 5% in 2027 → 10% in 2028 → 48.5% in 2030 → 100% in 2034) `[unverified — search summary / R10]`. D3b sizes only **near-term 2027–2029 phase-in exposure** (2030+ steady-state exposure is 3–4× larger).

| Sub-Pool | Filed Footprint / Gross Exposure | Failure Mode Addressed | Published Benchmark | Low Share | Low (₹ cr) | Base Share | Base (₹ cr) | Lever | Owner Role |
|---|---:|---|---|---|---:|---|---:|---|---|
| **D3a · Disruption early warning & pre-qualified alternate slates** | **₹77.4 cr/yr** gross disruption exposure `[assumption on filed asset-hours]` *(4 Al smelters × 24 h × ₹0.53 = ₹50.9 cr; 2 Cu × 24 h × ₹0.14 = ₹6.7 cr; 29 Novelis × 12 h × ₹0.057 = ₹19.8 cr)* across **26,881 suppliers** (`[filed — IAR p.266]`), **45.01% India spend via 27 traders** (`[filed — BRSR p.487]`) | Unanticipated supplier/trader/ESG shutdowns (44% of audited sites high-risk `[filed — IAR pp.266–275]`) causing smelter/mill curtailment | McKinsey/BCG supply-chain resilience benchmarks note ~5% of large firms suffer >$100M annual disruptions and AI early-warning control towers cut disruption downtime by **20–40%** `[unverified — search summary]` | **20%** agent share | **15.5** | **35%** agent share | **27.1** | Uptime | **R10** |
| **D3b · EU CBAM verified carbon data & default-penalty avoidance** | **₹65.0 cr/yr** near-term 2027–29 phase-in default-penalty & export carbon-discount exposure `[assumption]` across **10 Novelis EU plants** `[filed/research — page 06]` + Hindalco India EU exports *(300 kt assumed non-EU imports × ~€80/t CO₂e default gap at phase-in)* | Missing installation-level supplier certificates forcing punitive EU CBAM default values (+10–30% markup) and lost low-carbon sourcing | EU CBAM Reg. 2023/956 & McKinsey/BCG carbon-traceability frameworks `[unverified — search summary]`; 2030+ run-rate exposure ≈ ₹250+ cr/yr | **15%** agent share | **9.8** | **25%** agent share | **16.2** | Integrity | **R10** |
| **D3 Subtotal** | **₹142.4 cr/yr** *(gross risk)* | | | | **25.3** | | **43.3** | | |

---

### D4 · Sourcing, Projects & Spares — Base: **₹404.5 cr/yr** *(₹228.5 cr P&L + ₹176.0 cr Capex)* | Low: **₹219.8 cr/yr**

| Sub-Pool | Filed Pool (₹ cr) | Failure Mode Addressed | Published Benchmark | Low Rate × Agent Share = Net | Low (₹ cr) | Base Rate × Agent Share = Net | Base (₹ cr) | Lever | Owner Role |
|---|---:|---|---|---|---:|---|---:|---|---|
| **D4a · Capex should-cost, bid levelling & scope-gap removal** *(Capex)* | **22,000** `[assumption: ~70% addressable of ₹31,619 cr FY26 capex, filed Q4P; ₹13,210 cr open commitments, IAR p.685; ~$10B pipeline]` | Unlevelled EPC/equipment bids, hidden exclusions turning into variation orders, lack of clean-sheet should-cost models | McKinsey (*MineLens*) & BCG (*LPM Octagon*) cite **10–20% CapEx savings** from front-end loading, should-cost & bid levelling `[unverified — search summary]`. Model uses commercial-sourcing slice only (**3–4%**) | 3.00% × 15% = **0.45%** | **99.0** | 4.00% × 20% = **0.80%** | **176.0** | Integrity *(Capex)* | **R05** |
| **D4b · MRO stores & spares dedup, OEM alt sourcing & price benchmark** | **5,059** `[filed — IAR pp.667–668]` *(standalone ₹943 cr; ₹3,956 cr stock → Cash only)* | Duplicate SKUs across 48 plants / 17 mines, 40–70% proprietary OEM lock-in, site-by-site spot price variance | McKinsey & BCG MRO benchmarks cite **15–20% direct MRO cost savings** (and up to 30% inventory cut, tracked in Cash) `[unverified — search summary]` | 5.00% × 20% = **1.00%** | **50.6** | 7.50% × 25% = **1.875%** | **94.9** | Integrity | **R07** |
| **D4c-i · Repairs & maintenance pre-award sourcing** | **4,887** `[filed — IAR pp.667–668: machinery 4,418 + buildings 469]` | Unbenchmarked annual maintenance rate cards, fragmented contractor tendering, scope creep at award | Bain/Hackett/McKinsey indirect & industrial services benchmarks cite **3–7% incremental AI savings** `[unverified — search summary]` | 2.50% × 20% = **0.50%** | **24.4** | 4.00% × 25% = **1.00%** | **48.9** | Integrity | **R01** |
| **D4c-ii · Critical spares stockout avoidance (Uptime)** | **₹49.2 cr/yr** gross breakdown-wait exposure `[assumption on filed asset-hours]` *(4 Al × 15 h × ₹0.53 = ₹31.8 cr; 2 Cu × 15 h × ₹0.14 = ₹4.2 cr; 29 Novelis × 8 h × ₹0.057 = ₹13.2 cr)* | Smelter/mill extended downtime waiting for critical spares that exist at another Hindalco plant or lacked predictive reorder | BCG/McKinsey MRO reliability benchmarks cite double-digit OEE/uptime improvements from predictive spares alignment `[unverified — search summary]` | **20%** agent share | **9.8** | **35%** agent share | **17.2** | Uptime | **R12** |
| **D4d · Indirect services, tolling & tail spend** | **6,000** `[assumption: ~55% addressable of ₹10,897 cr tolling + misc, filed IAR pp.667–668; cross-check India tail ₹8,202 cr across 13,783 suppliers, IAR p.266]` | Maverick tail spend, uncompetitive repeat quotes, fragmented indirect service contracts | Hackett Group / Bain / Zycus benchmarks cite **7–10% traditional / 16–20% AI tail-spend savings** and **3–7% indirect savings** `[unverified — search summary]` | 3.00% × 20% = **0.60%** | **36.0** | 4.50% × 25% = **1.125%** | **67.5** | Integrity | **R01** |
| **D4 Subtotal** | **37,946** *(spend)* + **49.2** *(uptime)* | | | | **219.8** | | **404.5** | | |

---

### D5 · Logistics & Working Capital — Base: **₹64.1 cr/yr** *(+ Cash outside)* | Low: **₹31.4 cr/yr**

| Sub-Pool | Filed Pool / Exposure | Failure Mode Addressed | Published Benchmark | Low Rate × Agent Share = Net | Low (₹ cr) | Base Rate × Agent Share = Net | Base (₹ cr) | Lever | Owner Role |
|---|---:|---|---|---|---:|---|---:|---|---|
| **D5a · Freight & forwarding route/mode & demurrage avoidance** | **6,217** `[filed — IAR pp.667–668]` *(standalone ₹1,004 cr; inbound import freight sits inside material cost — conservative floor)* | Sub-optimal rail/road/coastal mode mix, unbenchmarked freight rates, vessel & rail-rake demurrage from port-to-plant lag | McKinsey & BCG AI supply-chain & logistics benchmarks cite **up to 15% reduction in logistics costs** and predictive port/terminal demurrage cuts `[unverified — search summary]` | 2.00% × 20% = **0.40%** | **24.9** | 3.50% × 25% = **0.875%** | **54.4** | Recovery | **R08** |
| **D5b · Port-to-plant feed continuity (Uptime)** | **₹32.3 cr/yr** gross feed-delay exposure `[assumption on filed asset-hours]` *(4 Al × 10 h × ₹0.53 = ₹21.2 cr; 2 Cu × 10 h × ₹0.14 = ₹2.8 cr; 29 Novelis × 5 h × ₹0.057 = ₹8.3 cr)* | Port congestion or rail-rake shortages starving smelters/mills of coal, alumina, bauxite or concentrate *(distinct from D3a supplier shutdowns & D4c-ii spares)* | McKinsey/BCG predictive ETA & control-tower benchmarks (7–14 day early warning) `[unverified — search summary]` | **20%** agent share | **6.5** | **30%** agent share | **9.7** | Uptime | **R08** |
| **D5 Subtotal (P&L)** | **6,217** *(freight)* + **32.3** *(uptime)* | | | | **31.4** | | **64.1** | | |
| **D5c · Working capital & trade finance *(STRICTLY CASH — OUTSIDE P&L TOTAL)*** | Inventories **₹75,517 cr** (in-transit **₹15,022 cr**, +107% YoY; raw mat. **₹26,521 cr**; spares **₹3,956 cr**); Supplier finance **₹11,808 cr**; Usance LCs **₹4,791 cr** `[filed — IAR pp.544, 613, 632–633]` | Excess safety/in-transit buffers, duplicate spares stock, suboptimal LC financing route & UCP 600 document discrepancies | McKinsey/BCG AI planning cites **20–35% inventory reduction** `[unverified — search summary]`; carrying cost **4.93–7.06%** `[filed — IAR p.667]` | *Cash only:* **₹280 cr one-off** (₹160 cr raw/in-transit + ₹119 cr spares) + **₹5 cr/yr** LC finance | *0 (Cash)* | *Cash only:* **₹385 cr one-off** (₹265 cr raw/in-transit + ₹119 cr spares) + **₹12 cr/yr** LC finance | *0 (Cash)* | **Cash only** | **R08** (inv.), **R07** (spares), **R09** (LC/SCF) |

---

### D6 · Contract & Bill Execution — Base: **₹83.3 cr/yr** *(₹58.1 cr P&L + ₹25.2 cr Capex)* | Low: **₹37.8 cr/yr**

#### Explicit Non-Overlap Proof: Why D6 Does NOT Double-Count D1 or D4

| Dimension | Upstream Decisions (`D1`, `D2`, `D4`) | Post-Signature Execution (`D6`) | Why Zero Double-Counting |
|---|---|---|---|
| **Timing in lifecycle** | **Before** contract signature or purchase order | **After** contract signature, delivery, lab test, or site measurement | Orthogonal stages: a well-negotiated rate card still leaks if invoices are not checked against it |
| **Failure mode** | Wrong timing, poor mix, high negotiated price, unlevelled bid, scope gap at award | Billing above contracted rate, unapplied volume rebates, assay/moisture math error, inflated measurement sheets, missed GCV grade claims | Distinct root causes; McKinsey's *Closing the gap between negotiated and realized value* (`[unverified — search summary]`) explicitly measures the **1–3% post-signature leakage** *after* procurement has negotiated the price |
| **Combined-rate ceiling test** | Copper conc.: D1b (0.10%) + D2a (0.0375%) = **0.14%** <br> Capex: D4a = **0.80%** <br> Coal (all ₹5,750 cr): D1c = **0.46%** <br> Repairs/site: D4c-i = **1.00%** | Copper conc.: D6a = **0.05%** <br> Capex EPC: D6c = **0.30%** *(on ₹8,400 cr)* <br> Coal: D6d = **0.16%** <br> Site bills: D6b = **0.40%** *(on ₹4,000 cr)* | **Combined Base net rates:** <br> • Copper conc.: **0.19%** (vs 1–3% benchmark) <br> • Capex: **0.91%** blended on ₹22,000 cr addressable (0.64% of total FY26 capex) (vs 10–20% CapEx benchmark) <br> • Coal: **0.62%** blended (vs 3–7% benchmark) <br> • Repairs/site: **1.33%** blended (vs 3–7% benchmark) <br> Every combined rate sits at a **small fraction of published ceilings**. |

| Sub-Pool | Filed / Vetted Pool (₹ cr) | Failure Mode Addressed | Published Benchmark | Low Rate × Agent Share = Net | Low (₹ cr) | Base Rate × Agent Share = Net | Base (₹ cr) | Lever | Owner Role |
|---|---:|---|---|---|---:|---|---:|---|---|
| **D6a · Copper concentrate final settlement & assay integrity** | **54,214** `[filed — IAR p.665]` | Within-limit seller assay bias, provisional-to-final QP/moisture/weight math errors, uncollected penalty deductions | Conservative fraction (**0.15–0.25%**) of McKinsey's 1–3% post-signature leakage `[unverified — search summary; assumption for formula-priced metal]` | 0.15% × 15% = **0.0225%** | **12.2** | 0.25% × 20% = **0.050%** | **27.1** | Integrity | **R04** *(R13 feeds lab data, ₹0)* |
| **D6b · Operating site & mine contractor bills** | **4,000** `[assumption anchored to ₹4,887 cr R&M + 40,765 contract workers ≈ ₹1,200–1,600 cr; vetted dossier pool]` *(split: ₹3,740 cr plant site in R06 + ₹260 cr captive mine in R14)* | Measurement-book inflation, overtime/statutory-loading errors, duplicate billing, rate-card drift | McKinsey post-signature negotiated-vs-realized leakage **1–3%** (`[unverified — search summary]`) | 1.00% × 15% = **0.15%** | **6.0** | 2.00% × 20% = **0.40%** | **16.0** | Integrity | **R06** *(₹3,740 cr)* & **R14** *(₹260 cr)* |
| **D6c · EPC milestone & variation-order bill verification** *(Capex)* | **8,400** `[assumption anchored to ₹12,740 cr standalone open capital commitments, IAR p.831; vetted dossier pool]` | Unapproved variation claims, escalation-formula errors, milestone over-certification on India capex projects | McKinsey **1–3%** leakage capped at **1.0–1.5%** because D4a already removes award-stage scope gaps `[unverified — search summary]` | 1.00% × 15% = **0.15%** | **12.6** | 1.50% × 20% = **0.30%** | **25.2** | Integrity *(Capex)* | **R06** |
| **D6d · Thermal coal GCV grade-slippage & carbon/chem spec claims** | **9,363** `[derived/filed — ₹5,750 cr India coal + ₹3,613 cr India CP coke/pitch/caustic; IAR p.266, p.813]` | Missed third-party GCV grade-slippage credit notes within CIL's claim window (coal) & off-spec sulphur/ash deductions (coke/pitch/caustic) | Conservative **0.50–0.80%** subset of McKinsey 1–3% post-signature leakage `[unverified — search summary; assumption on claim rate]` | 0.50% × 15% = **0.075%** | **7.0** | 0.80% × 20% = **0.160%** | **15.0** | Integrity | **R02** *(₹5,750 cr coal)* & **R13** *(₹3,613 cr carbon/chem)* |
| **D6 Subtotal** | **75,977** *(post-signature audit base)* | | | | **37.8** | | **83.3** | | |

---

### Workforce Capacity (Productivity across D1–D6) — Base: **₹24.5 cr/yr** | Low: **₹24.5 cr/yr** *(exact live engine output at 474 seats)*

- **Formula (`VALUE_METHOD.md`):** `seats × hours saved per seat × share of hours in Productivity-only agents × ₹2,222/h × seniority`.
- **Guardrails:** Hours inside Uptime, Integrity, or Recovery agents are **never** priced again here (strictly one lever per agent). Capped at actual workflow hours (<900 h/seat). Explicitly labelled **"Capacity freed, not cash"**.
- **Low (₹26.0 cr/yr):** Current vetted 15-role Productivity floor (474 seats `[assumption]`).
- **Base (₹35.0 cr/yr):** Reflects expanded upstream decision-briefing workflows (D1–D5) across the Phase 1/3 role roster (474–550 seats `[assumption — to be confirmed in discovery]`).

---

## 5. Role Ownership & Single-Booking Map (`R01–R15`)

Phase 3 dossier researchers **must** follow this ownership map so no spend pool or uptime driver is ever booked twice. If a role's agent touches a pool owned by another role, it must show **₹0** and state `"Counted in RXX"` (or book Productivity hours only if it is a Productivity agent).

| Role ID | Current Role Title *(update to Phase 1 approved exact title)* | Primary Decision(s) | Single-Booked Pool(s) Owned | Base Target Band (Non-Prod, ₹ cr) | Explicit Deferrals (Do NOT Book) |
|---|---|---|---|---:|---|
| **R01** | Strategic Category Lead | **D1, D4** | **D1d** (₹4,207 cr bulk carbon/chem); **D4c-i** (₹4,887 cr R&M pre-award); **D4d** (₹6,000 cr indirect/tail) | **142.7** *(26.3 + 48.9 + 67.5)* | Spares → R07; Capex → R05; Site bills → R06; Supplier ESG → R10 |
| **R02** | Coal & Fuel Buyer | **D1, D6** | **D1c** (₹1,765 cr e-auction coal timing/ceilings); **D6d-coal** (₹5,750 cr coal GCV grade claims: ₹9.2 cr Base) | **35.7** *(26.5 + 9.2)* | Rail/port logistics & feed uptime → R08 |
| **R03** | Novelis Metal & Scrap Buyer | **D1, D2** | **D1a** (₹1,15,990 cr scrap/primary charge mix); **D2b** (₹10,270 cr Novelis LMP & tariff routing) | **212.5** *(174.0 + 38.5)* | LME/QP hedge matching → R09; CBAM carbon certs → R10 |
| **R04** | Copper Ore Commercial & Settlement Manager | **D1, D6** | **D1b** (₹54,214 cr cargo/NSR ranking); **D6a** (₹54,214 cr final settlement & assay integrity) | **81.3** *(54.2 + 27.1)* | QP hedge roll matching → R09; Vessel demurrage → R08 |
| **R05** | Capex & Project Sourcing Lead | **D4** | **D4a** (₹22,000 cr addressable capex should-cost, bid levelling & scope-gap removal — Capex) | **176.0** *(Capex)* | Post-award EPC milestone/variation bills → R06 |
| **R06** | Site Contracts & Bill Manager | **D6** | **D6b-plant** (₹3,740 cr plant site contractor bills: ₹15.0 cr Base); **D6c** (₹8,400 cr India EPC bills: ₹25.2 cr Base, Capex) | **40.2** *(15.0 P&L + 25.2 Capex)* | Pre-award R&M/services rates → R01; Capex award → R05; Mine bills → R14 |
| **R07** | Spares & Repairs Planner | **D4** | **D4b** (₹5,059 cr MRO stores & spares dedup/OEM alt/benchmark) + **Cash** (₹119 cr spares stock release) | **94.9** *(+ Cash)* | Breakdown spares Uptime → R12; R&M contractor rates → R01 |
| **R08** | Inbound Logistics & Rail/Port Controller | **D5** | **D5a** (₹6,217 cr freight & demurrage); **D5b** (port-to-plant feed continuity Uptime) + **Cash** (in-transit buffer) | **64.1** *(54.4 + 9.7 + Cash)* | Coal bid ceilings → R02; Supplier shutdowns → R10 |
| **R09** | Treasury Trade-Finance & Price-Risk Analyst | **D2, D5** | **D2a** (₹54,214 cr QP hedge-to-physical roll alignment) + **Cash** (usance LC & supplier-finance spread) | **20.3** *(+ Cash)* | Novelis LMP/tariff origin routing → R03; Copper settlement math → R04 |
| **R10** | Supplier Risk, ESG & Carbon Lead | **D3** | **D3a** (disruption early warning Uptime); **D3b** (EU CBAM verified carbon & default-penalty avoidance) | **43.3** *(27.1 + 16.2)* | Logistics/port delays → R08; Bidder commercial scoring → R01/R05 |
| **R11** | Smelter Process Engineer | **D1 / D6 *(enabler)*** | *None (Productivity only)* | **0.0** | Carbon/chem spec claims → R13; Coke/pitch buying → R01 |
| **R12** | Reliability & Maintenance Engineer | **D4** | **D4c-ii** (critical spares stockout avoidance Uptime across 4 Al, 2 Cu, 29 Novelis plants) | **17.2** | Spares price/deduplication → R07; R&M contracting → R01 |
| **R13** | Assay & Lab Quality Manager | **D6** | **D6d-carbon** (₹3,613 cr India CP coke, pitch & caustic off-spec claims: ₹5.8 cr Base) | **5.8** | Copper concentrate assay-exchange bias → R04 |
| **R14** | Captive Mine Manager | **D6** | **D6b-mine** (₹260 cr captive mine contractor bill & volume verification: ₹1.0 cr Base) | **1.0** | Plant site contractor bills → R06; Coal auction buying → R02 |
| **R15** | Plant Head | **Governance *(D4–D6)*** | *None (Productivity only — decision-pack review capacity)* | **0.0** | All Uptime, Integrity & Recovery → owning functional roles |
| **Total** | **15 Roles** *(expandable if Phase 1 splits roles)* | **D1–D6** | **Zero double-booking across all 19 sub-pools** | **935.0** *(+ 24.5 Prod = 959.5)* | |

> **Note for Phase 1/3 integration:** If Phase 1 splits any composite role (for example, splitting R01 into Direct Category Manager vs. Indirect/Tail Category Manager, or splitting R10 into Supplier Risk vs. CBAM Compliance), split the owning row above cleanly so the **sum of sub-pools never exceeds the table above**.

---

## 6. Benchmark Source Register

All published consulting and industry benchmarks below were retrieved via web search summaries during Phase 2 and are **explicitly labelled `[unverified — search summary]`**. Primary reports or Hindalco discovery baselines should replace them before final external sign-off.

| Source | Benchmark Cited | Applied To | Provenance Tag |
|---|---|---|---|
| **McKinsey & Company** — *Closing the gap between negotiated and realized value* / *Rewiring Procurement* | 1–3% of addressable spend lost post-signature (unapplied volume discounts, rebates, rate-card drift, overtime/measurement overbilling, duplicates) | D6a, D6b, D6c, D6d | `[unverified — search summary]` |
| **McKinsey & Company / BCG** — AI in Metals & Mining / Secondary Aluminium Charge-Mix Analytics (incl. EGA / SMS Metallics Optimizer references) | 10–15% direct smelting/melting cost reduction from AI scrap charge-mix & circularity optimisation; 2–5% throughput gain | D1a | `[unverified — search summary]` |
| **Bain & Company / BCG** — AI-Driven Procurement & Category Management Benchmarks | 3–7% incremental savings on top of traditional sourcing baselines; 30–70% routine workload reduction | D1c, D1d, D4c-i, D4d | `[unverified — search summary]` |
| **McKinsey (*MineLens / MineSpans*) & BCG (*LPM Octagon*)** — Mining & Metals Capital Productivity | 40–79% megaproject overrun prevalence; 10–20% CapEx savings via front-end loading, clean-sheet should-costing, and competitive bid levelling | D4a | `[unverified — search summary]` |
| **McKinsey & Company / BCG / Gartner** — Industrial & Mining MRO Spares Optimisation | 15–20% direct MRO cost reduction; up to 30% spares inventory reduction; 40–70% proprietary OEM lock-in; center-led governance | D4b, D4c-ii, D5c (Cash) | `[unverified — search summary]` |
| **The Hackett Group / CAPS Research / Zycus** — *AI World Class Procurement* & Tail-Spend Benchmarks | Up to 3.7× procurement ROI; 55% strategic capacity freed; tail-spend savings rising from 7–10% (traditional) to 16–20% (AI-orchestrated); only 43% of categories proactively risk-monitored | D4d, Productivity | `[unverified — search summary]` |
| **McKinsey & Company / BCG X** — AI Supply Chain, Freight Logistics & Bulk Port Control Towers | Up to 15% logistics cost reduction; 20–35% inventory reduction; predictive port/terminal ETA & demurrage reduction | D5a, D5b, D5c (Cash) | `[unverified — search summary]` |
| **McKinsey & Company / Bain & Company** — Commodity Trading & Risk Management (CTRM) / Integrated Risk Triangles | Physical-to-financial alignment, quotational period (QP) mismatch & forward-curve roll risk management | D2a | `[unverified — search summary]` |
| **McKinsey & Company / BCG** — Supply Chain Resilience & EU CBAM (Reg. 2023/956) | ~5% of companies suffer >$100M annual disruption losses; AI early-warning control towers cut disruption downtime; EU CBAM embedded-emissions verification & default-value penalty avoidance | D3a, D3b | `[unverified — search summary]` |

---

## 7. Open Discovery Questions (To Replace Assumptions with Hindalco Actuals)

1. **Novelis scrap & primary spread (D1a):** What is Novelis's current scrap-vs-primary conversion spread and alloy-downgrade rate across its 15 recycling centres, and how much is already captured by existing melt-optimisation software?
2. **Novelis local metal premium & tariff routing (D2b):** What share of the US$895/t FY26 local metal premium (1,298 kt primary) is pass-through vs. absorbed, and what origin-swap optionality exists?
3. **Copper concentrate QP breaks & settlement variances (D2a, D6a):** What were actual FY25–FY26 hedge roll costs from vessel ETA slippage, and what is the historical provisional-to-final assay/weight variance on the 1,275 kt concentrate book?
4. **EU CBAM exposure (D3b):** How many tonnes of non-EU primary aluminium do Novelis's 10 EU plants import annually, and what share already has verified installation-level supplier emissions data?
5. **Addressable capex & EPC bills (D4a, D6c):** Of the ₹31,619 cr FY26 capex (~$10B multi-year programme), what exact share is competitively tendered vs. locked EPCM/turnkey or mine-acquisition payments?
6. **Indirect/misc & contract-labour cost (D4d, D6b):** What exact ₹ amount of Miscellaneous Expenses (₹9,045 cr) is addressable third-party procurement, and what is the true annual cost of the 40,765 India contract workers?
7. **Procurement headcount (Productivity):** Confirm actual procurement, commercial, plant-stores, and contract-billing seats across India and Novelis (currently assumed at 474+ seats).

---

## 8. Wave 2 Governance: Multi-Lever P&L Orthogonality & Single-Owned Plant Uptime Pools (`U1–U4`)

> **Status:** Phase 8 deliverable (`REFINEMENT_PLAN.md` §Phase 8). Date: 13 Dec 2026.
> **What changes in Wave 2:** Wave 1 artificially confined each agent to one lever and suppressed saved workflow hours on non-Productivity agents via `prodShare`. Wave 2 replaces that with **symmetric 4-lever accounting** across orthogonal P&L lines, governed by **single-owned Spend Sub-Pools (`D1a–D6d`)** and **single-owned Plant Uptime Sub-Pools (`U1a–U4b`)** with hard physical annual ceilings. Every figure remains a **modelled estimate, to be validated in discovery**.

### 8.1 4-Line P&L Orthogonality Matrix

An agent may carry **1, 2, 3, or (rarely, <10% of agents) 4** active levers only where distinct, Hindalco-specific operational mechanisms move separate lines of the financial statements. No `prodShare` suppression is applied; zero lever-padding is permitted.

| Lever | Financial Statement Line | Exact Wave 2 Formula | Guardrails & Labelling |
|---|---|---|---|
| **Productivity** | SG&A / Workforce capacity freed | `seats × actual agent-touched saved hours/seat × ₹2,222/h × seniority` (equivalently `occ/yr × (h_before − h_after) × ₹2,222/h × seniority`) | Role total touched hours strictly capped at **`<900 h/seat/yr`**; no `prodShare` suppression; explicitly labelled **"Capacity freed, not cash"** `[assumption]` |
| **Uptime** | Contribution margin protected from unplanned stops | `Units × Partitioned Preventable Critical-Path Hours × Agent Attribution Share × Asset-Hour Rate` | Strictly bounded by single-owned physical ceilings **`U1a–U4b`** below; CPP trips never added to smelter value (`hindalco_value_estate.md` §5); attribution `15%–35%` `[assumption]` |
| **Integrity** | COGS / Capex overpayment, leakage, variance, demurrage, or penalty avoided | `Addressable Pool × Leakage/Overpay Rate × Agent Attribution Share` | Strictly bounded by single-owned spend sub-pools (`D1c, D1d, D2a, D3b, D4a, D4b, D4c-i, D4d, D6a–D6d`); Capex avoidance (`D4a`, `D6c`) disclosed separately from recurring P&L |
| **Recovery** | Gross margin / metal yield / scrap-blend spread / commercial arbitrage captured | `Addressable Pool × Uplift Rate × Agent Attribution Share` | Strictly bounded by single-owned spend sub-pools (`D1a, D1b, D2b, D5a`); attribution `15%–35%` `[assumption]` |
| **Cash *(Separate Memo)*** | Balance sheet working capital & trade-finance spread | One-time working-capital release (`D5c`: in-transit/raw-material buffer + spares dedup) + recurring LC/SCF spread | Reported **strictly on top of** recurring annual P&L; **never added into** the 4-lever total |

**Orthogonality proof (zero double-counting):**
1. **Cross-lever on one agent:** Freeing 300 hours of a buyer's desk time (SG&A capacity) does not double-count avoiding ₹25 cr of bid-levelling overpayment (COGS/Capex Integrity) or preventing 10 hours of smelter downtime (Contribution-margin Uptime) — each moves a distinct line of the P&L.
2. **Cross-agent on spend:** All **16 non-Uptime Spend Sub-Pools** (`D1a–D1d`, `D2a–D2b`, `D3b`, `D4a–D4b`, `D4c-i`, `D4d`, `D5a`, `D6a–D6d`) plus `D5c` Cash remain single-owned exactly as mapped in §§3–5. No two agents may claim the same spend rupee in the same failure mode.
3. **Cross-agent on plant uptime:** Wave 1's three Uptime sub-pools (`D3a`, `D4c-ii`, `D5b`) are now explicitly mapped inside the **16 partitioned Plant Uptime Sub-Pools (`U1a–U4b`)** below (`D3a = U1a + U2a + U3a`; `D4c-ii = U1b + U2b + U3b`; `D5b = U1c + U2c + U3c`). No agent may book both a legacy `D` uptime code and its corresponding `U` partition, and no two agents may claim the same unplanned outage hour.

---

### 8.2 Single-Owned Plant Uptime Pools (`U1–U4`) & Physical Annual Ceilings

All asset-hour rates for `U1–U3` are `[derived]` directly from Hindalco FY26 filed EBITDA and capacities (`hindalco_value_estate.md` §§4–5). India Aluminium Downstream (`₹0.11 cr/h` actual) is **excluded** as a conservative buffer.

#### Estate-Wide Plant Uptime Ceiling Summary (`U1–U4`)

| Pool ID | Asset Class & Filed Footprint | Unit Rate (₹ cr/h) | Physical Annual Ceiling (Preventable Unplanned Hours) | % of Annual Operating Hours | Gross Annual Exposure Ceiling (₹ cr/yr) | Max Bookable Base at 20%–35% Attribution (₹ cr/yr) | Provenance |
|---|---|---:|---|---:|---:|---:|---|
| **U1** | **India Aluminium Smelters** (4 smelters: Mahan, Aditya, Hirakud, Renukoot; incl. 5 CPPs — no separate CPP stacking) | **0.53** / smelter *(2.14 all 4)* | **80 h / smelter / yr** *(320 smelter-h/yr)* | 0.91% *(of 35,040 h)* | **169.6** | ~45–59 | Rate `[derived — IAR p.74, Q4P s.20]`; hours & share `[assumption]` |
| **U2** | **Dahej Copper Smelters** (2 smelters; 420 kt cathode capacity) | **0.14** / smelter *(0.28 both)* | **75 h / smelter / yr** *(150 smelter-h/yr)* | 0.86% *(of 17,520 h)* | **21.0** | ~5–7 | Rate `[derived — IAR p.74, Q4P s.20]`; hours & share `[assumption]` |
| **U3** | **Novelis Rolling & Recycling Plants** (29 plants across 9 countries; 3,557 kt actual throughput) | **0.057** / plant *(1.66 all 29)* | **35 h / plant / yr** *(1,015 plant-h/yr)* | 0.40% *(of 254,040 h)* | **57.9** | ~15–20 | Rate `[derived — 10-K, Q4P s.19]`; hours & share `[assumption]` |
| **U4** | **Captive Coal & Bauxite Mines** (17 operational India mines: 11,432 kt bauxite + Gare Palma IV/4, Kathautia coal) | **0.015** / mine *(replacement-cost differential, NOT smelter EBITDA)* | **60 h / mine / yr** *(1,020 mine-h/yr)* | 0.68% *(of 148,920 h)* | **15.3** | ~4–5 | Footprint `[filed — IAR pp.22, 194]`; unit rate & hours `[assumption]` |
| **Total** | **48 Plants + 17 Mines** *(India downstream excluded)* | — | **2,505 asset-h/yr** | **0.55%** blended | **263.8** | **~69–91** *(0.18%–0.24% of FY26 EBITDA)* | `[derived / assumption]` |

---

#### Partitioned Uptime Sub-Pools (`U1a–U4b`) — Zero-Overlap Ownership Register

> **CFO rule on `U4` (Captive Mines):** Because India upstream aluminium EBITDA (`₹18,884 cr`) already covers the integrated bauxite→alumina→smelter chain (`hindalco_value_estate.md` §4), `U4` is **never** priced at the ₹0.53 cr/h smelter rate. `U4` prices only the **replacement-feed cost differential** (emergency e-auction coal / third-party bauxite + road haulage vs captive cost) plus idle HEMM/contractor fixed cost (`₹0.015 cr/h = ₹1.5 lakh/h per mine` `[assumption]`, anchored to `₹798 cr` bauxite `[filed — IAR p.665]` + `≈₹477 cr` captive coal `[derived — IAR p.266, Q4C]`).

| Sub-Pool ID | Asset Pool | Distinct Root-Cause Partition (Mutually Exclusive) | Hours / Unit / Yr | Total Hours / Yr | Unit Rate (₹ cr/h) | Gross Ceiling (₹ cr/yr) | Legacy Wave 1 Link | Single Owner Role | Provenance |
|---|---|---|---:|---:|---:|---:|---|---|---|
| **U1a** | U1 · India Al (4) | Supplier / trader shutdown & ESG curtailment | 24 | 96 | 0.53 | **50.9** | `D3a` (Al slice) | **R10** | Rate `[derived]`; hours `[assumption]` |
| **U1b** | U1 · India Al (4) | Critical spares stockout / breakdown wait | 15 | 60 | 0.53 | **31.8** | `D4c-ii` (Al slice) | **R12** | Rate `[derived]`; hours `[assumption]` |
| **U1c** | U1 · India Al (4) | Inbound rail/port bulk-feed logistics delay | 10 | 40 | 0.53 | **21.2** | `D5b` (Al slice) | **R08** | Rate `[derived]`; hours `[assumption]` |
| **U1d** | U1 · India Al (4) | Thermal coal GCV shortfall / wet-coal CPP derating / e-auction stockout *(distinct from R08 rail)* | 16 | 64 | 0.53 | **33.9** | *New Wave 2* | **R02** | Rate `[derived]`; hours `[assumption]` |
| **U1e** | U1 · India Al (4) | Off-spec CP coke / pitch / alumina feed causing potline or bake-furnace cutback | 15 | 60 | 0.53 | **31.8** | *New Wave 2* | **R11** | Rate `[derived]`; hours `[assumption]` |
| *U1 Subtotal* | *4 Al smelters* | *Hard ceiling: 80 h/smelter/yr (0.91%)* | *80* | *320* | *0.53* | ***169.6*** | | *5 distinct owners* | |
| **U2a** | U2 · Dahej Cu (2) | Concentrate supplier / trader disruption | 24 | 48 | 0.14 | **6.7** | `D3a` (Cu slice) | **R10** | Rate `[derived]`; hours `[assumption]` |
| **U2b** | U2 · Dahej Cu (2) | Critical smelter spares & reliability breakdown wait | 15 | 30 | 0.14 | **4.2** | `D4c-ii` (Cu slice) | **R12** | Rate `[derived]`; hours `[assumption]` |
| **U2c** | U2 · Dahej Cu (2) | Port / jetty / concentrate discharge logistics delay | 10 | 20 | 0.14 | **2.8** | `D5b` (Cu slice) | **R08** | Rate `[derived]`; hours `[assumption]` |
| **U2d** | U2 · Dahej Cu (2) | Concentrate cargo-slate gap or impurity-limit mismatch forcing furnace feed cutback | 14 | 28 | 0.14 | **3.9** | *New Wave 2* | **R04** | Rate `[derived]`; hours `[assumption]` |
| **U2e** | U2 · Dahej Cu (2) | Assay / lab clearance delay or analytical hold on furnace feed blend | 12 | 24 | 0.14 | **3.4** | *New Wave 2* | **R13** | Rate `[derived]`; hours `[assumption]` |
| *U2 Subtotal* | *2 Cu smelters* | *Hard ceiling: 75 h/smelter/yr (0.86%)* | *75* | *150* | *0.14* | ***21.0*** | | *5 distinct owners* | |
| **U3a** | U3 · Novelis (29) | Supplier disruption & regional shutdown | 12 | 348 | 0.057 | **19.8** | `D3a` (Novelis slice) | **R10** | Rate `[derived]`; hours `[assumption]` |
| **U3b** | U3 · Novelis (29) | Critical rolling-mill / remelt spares stockout | 8 | 232 | 0.057 | **13.2** | `D4c-ii` (Novelis slice) | **R12** | Rate `[derived]`; hours `[assumption]` |
| **U3c** | U3 · Novelis (29) | Inbound freight / ingot-coil logistics delay | 5 | 145 | 0.057 | **8.3** | `D5b` (Novelis slice) | **R08** | Rate `[derived]`; hours `[assumption]` |
| **U3d** | U3 · Novelis (29) | Scrap / prime-alloy feedstock starvation & melt-schedule stop | 10 | 290 | 0.057 | **16.5** | *New Wave 2* | **R03** | Rate `[derived]`; hours `[assumption]` |
| *U3 Subtotal* | *29 Novelis plants* | *Hard ceiling: 35 h/plant/yr (0.40%)* | *35* | *1,015* | *0.057* | ***57.9*** | | *4 distinct owners* | |
| **U4a** | U4 · Mines (17) | HEMM availability, mine-spares & contractor-fleet breakdown | 36 | 612 | 0.015 | **9.2** | *New Wave 2* | **R14** | Footprint `[filed]`; rate/hours `[assumption]` |
| **U4b** | U4 · Mines (17) | Mine-siding rake-shortfall & pit-to-siding dispatch curtailment *(mine-side only)* | 24 | 408 | 0.015 | **6.1** | *New Wave 2* | **R14** | Footprint `[filed]`; rate/hours `[assumption]` |
| *U4 Subtotal* | *17 Captive mines* | *Hard ceiling: 60 h/mine/yr (0.68%)* | *60* | *1,020* | *0.015* | ***15.3*** | | *1 owner (R14)* | |
| **Grand Total** | **All U1–U4** | **16 mutually exclusive Uptime sub-pools (zero overlap)** | — | **2,505** | — | **263.8** | *₹158.9 cr Wave 1 + ₹104.8 cr Wave 2* | | |

---

### 8.3 Wave 2 Multi-Lever Ownership Guide (`R01–R15`)

Phase 9 dossier researchers use the table below to see every Spend Sub-Pool (`D1a–D6d`), Plant Uptime Sub-Pool (`U1a–U4b`), and Cash Memo (`D5c`) authorised for each role. **Every agent across all 15 roles may also book genuine `Productivity` hours** (on SG&A capacity freed, `<900 h/seat/yr`) without `prodShare` suppression.

| Role ID | Authorised Spend Sub-Pools (`Integrity` / `Recovery`) | Authorised Plant Uptime Sub-Pools (`Uptime`) | Authorised Cash Memo *(Outside P&L)* | Strictly Deferred (Book `₹0`, State `"Counted in RXX"`) |
|---|---|---|---|---|
| **R01** | `D1d` (Integrity), `D4c-i` (Integrity), `D4d` (Integrity) | *None* | — | Spares `D4b` → R07; Capex `D4a` → R05; Site bills `D6b` → R06; ESG `D3a/D3b` → R10; Off-spec claims `D6d` → R13 |
| **R02** | `D1c` (Integrity), `D6d-coal` (Integrity) | `U1d` (coal/CPP derating) | — | Rail/port logistics `D5a`, `U1c` → R08; Mine HEMM/dispatch `U4a/U4b` → R14 |
| **R03** | `D1a` (Recovery), `D2b` (Recovery) | `U3d` (Novelis scrap/alloy starvation) | — | LME/QP hedging `D2a` → R09; CBAM `D3b` & supplier shutdown `U3a` → R10; Logistics `U3c` → R08 |
| **R04** | `D1b` (Recovery), `D6a` (Integrity) | `U2d` (Dahej concentrate slate/blend gap) | — | QP roll `D2a` → R09; Port/vessel demurrage `D5a` & `U2c` → R08; Assay hold `U2e` → R13 |
| **R05** | `D4a` (Integrity — Capex) | *None* | — | Post-award EPC bills `D6c` → R06; R&M rate cards `D4c-i` → R01 |
| **R06** | `D6b-plant` (Integrity), `D6c` (Integrity — Capex) | *None* | — | Pre-award R&M `D4c-i` → R01; Capex award `D4a` → R05; Mine bills `D6b-mine` → R14 |
| **R07** | `D4b` (Integrity) | *None* *(spares breakdown uptime owned by R12)* | `D5c` spares stock release | Critical spares breakdown uptime `U1b/U2b/U3b` → R12; R&M services `D4c-i` → R01 |
| **R08** | `D5a` (Recovery) | `U1c`, `U2c`, `U3c` (inbound rail/port feed) | `D5c` in-transit buffer release | Coal ceilings `D1c` & `U1d` → R02; Supplier shutdowns `U1a/U2a/U3a` → R10; Mine-siding `U4b` → R14 |
| **R09** | `D2a` (Integrity) | *None* | `D5c` usance LC / SCF spread | Novelis LMP routing `D2b` → R03; Copper settlement math `D6a` → R04 |
| **R10** | `D3b` (Integrity — EU CBAM) | `U1a`, `U2a`, `U3a` (supplier/ESG disruption) | — | Port/rail delays `U1c/U2c/U3c` → R08; Commercial bid scoring `D4a/D4c-i` → R05/R01 |
| **R11** | *None* | `U1e` (anode/carbon/bath process-feed disruption) | — | Carbon/chem buying `D1d` → R01; Off-spec lab claims `D6d-carbon` → R13 |
| **R12** | *None* | `U1b`, `U2b`, `U3b` (critical spares breakdown wait) | — | Spares price/dedup `D4b` & Cash → R07; R&M contracting `D4c-i` → R01 |
| **R13** | `D6d-carbon` (Integrity) | `U2e` (Dahej assay/lab clearance hold) | — | Copper settlement math `D6a` → R04; Coal GCV claims `D6d-coal` → R02 |
| **R14** | `D6b-mine` (Integrity) | `U4a`, `U4b` (HEMM breakdown & mine-siding dispatch) | — | Plant site bills `D6b-plant` → R06; Coal auction buying `D1c` & `U1d` → R02 |
| **R15** | *None* *(Governance approver — Productivity only)* | *None* | — | All Uptime, Integrity & Recovery → owning functional roles (`R01–R14`) |

> **Validation Gate 8 Check:** 100% of Spend Sub-Pools (`D1a–D6d`, 16 non-Uptime + 3 legacy Uptime mapped 1:1 into `U1–U3` + `D5c` Cash) and 100% of Plant Uptime Sub-Pools (`U1a–U4b`, 16 partitions across 4 asset classes) have explicit physical/financial ceilings, zero overlap, single-role ownership, and explicit provenance tags (`[filed]`, `[derived]`, `[unverified — search summary]`, `[assumption]`).

---

## 9. Wave 2.5 Unfrozen Multi-Lever Pools (`D1c-mix`, `D1f`, `D6e`, `D6f`, `D6g`, `D6h`, `D6i`)

> **Status:** Wave 2.5 AUDITED & LOCKED (Step 3 Hostile CFO Audit complete, 13 Dec 2026). **Why Wave 2.5 is required:** In Wave 2, Uptime (`U1a–U4b`) and Productivity (`100%` of saved desk hours) were unfrozen, while Integrity (`₹559.87 cr`) and Recovery (`₹321.10 cr`) remained accidentally frozen at Wave 1's exact totals (`+₹0.00 cr`). As a result, 36 of 39 multi-lever agents were merely `[Wave 1 lever + buyer hours]`, and genuinely orthogonal Integrity and Recovery failure modes on already-scoped agents (`R01 A06`, `R02 A02`, `R02 A06`, `R03 A03`, `R08 A05–A06`, `R11 A03`, `R12 A05`) were left at `₹0`.
> **CFO discipline (post-Step 3 Hostile CFO Scrutiny Audit):** Every candidate was stress-tested against Praveen Maheshwari / McKinsey Partner attack vectors. **7 pools pass after 4 surgical Step 3 trims (`-₹13.24 cr Low / -₹31.97 cr Base` trimmed from Step 1's `+₹48.58 / +₹108.16 cr` → audited `+₹35.34 cr/yr Low / +₹76.19 cr/yr Base`, 100% Recurring P&L, zero Capex change, zero overlap):** `D6g` trimmed to India-only Standalone scope (`₹1,104 cr`), `D1c-mix` corrected for exact markup-to-discount math (`40/140` & `50/150`), `D1f` stripped of `₹5,750 cr` thermal coal to eliminate Aditya/Hirakud/Mahan digital-twin overlap (`₹2,950 cr` CP coke + pitch only), and `D6e` recalibrated to `₹40,000 cr` third-party purchased scrap (`~1,800 kt × ~$2,515/t × ₹88.4/$`). **4 candidates remain explicitly REJECTED (`+₹0.00 cr`)**. Every figure remains a **modelled estimate, to be validated in discovery** (McKinsey + Hindalco), never "savings".
> **Data-hygiene correction to §3 Line 73:** The `₹594 cr` consolidated caustic soda outside Standalone (`₹1,257 cr` Cons − `₹663 cr` Std) belongs to **Utkal Alumina** (India subsidiary), not Novelis (`[research — file 02, citing IAR Cons/Std Note 19]`).

### 9.1 Accepted Wave 2.5 Pools — Audited Summary & Exact Arithmetic (`+₹35.34 cr Low / +₹76.19 cr Base`)

| Sub-Pool ID | Dec. | Lever | Owner Role & Agent | Filed / Derived Addressable Pool (₹ cr) | Distinct Orthogonal Failure Mode | Low Rate × Share = Net | Low (₹ cr/yr) | Base Rate × Share = Net | Base (₹ cr/yr) | Provenance |
|---|---|---|---|---:|---|---|---:|---|---:|---|
| **`D1c-mix`** | **D1** | **Recovery** | **R02 A02** *(Coal Source-Mix & Monsoon Stock)* | **5,750** `[derived — 7% of ₹82,091 cr, IAR p.266; mix 61% linkage / 30.7% e-auction / ~8.3% captive, Q4C]` | Avoiding linkage-shortfall & monsoon distress spillover from notified-price linkage/pre-monsoon coal into peak-premium CIL e-auctions (+35%–120% premium over linkage `[research — MR-06]`; Mahan spikes to ₹1,500/MKCal `[filed — IAR p.267]`). Uses exact discount conversion `m/(1+m)`: `40/140 = 28.57%` Low, `50/150 = 33.33%` Base on e-auction spend avoided. *Tapers from FY29 as Chakla/Bandha/Meenakshi captive mines ramp up.* | 0.571% × 20% = **0.114%** *(2.0% spend × 40/140)* | **6.57** | 1.000% × 25% = **0.250%** *(3.0% spend × 50/150)* | **14.38** | Pool `[derived — IAR p.266, Q4C]`; spread `[research — MR-06]`; vol/share `[assumption]` |
| **`D1f`** | **D1** | **Recovery** | **R11 A03** *(Consumption Norm Watch — aligned `D6 → D1`)* | **2,950** `[filed — India Al carbon anode inputs: CP coke ₹2,308 + pitch ₹642 (IAR Std Note 19 p.813); strictly excludes ₹5,750 cr thermal coal, refinery caustic ₹1,257 & non-coal fuel]` | Catching **within-spec supplier-lot quality drift** (CP coke CO₂/air reactivity, S/V/Na trace impurities; pitch QI) driving excess physical net-carbon consumption (`kg/t Al`), feeding tightened specs & supplier-blend rules back to R01. *Strictly excludes ₹5,750 cr thermal coal and closed-loop potroom kWh/t control already run by Hindalco's Aditya/Hirakud/Mahan digital twins `[filed — IAR pp.85–88]` (parked as Discovery Upside).* | 0.50% × 15% = **0.075%** *(~₹17/t Al, ~0.3 kg/t C)* | **2.21** | 0.90% × 20% = **0.180%** *(~₹40/t Al, ~0.75 kg/t C)* | **5.31** | Pool `[filed — IAR p.813]`; benchmark `[unverified — search summary]`; share `[assumption]` |
| **`D6e`** | **D6** | **Integrity** | **R03 A03** *(Scrap Settlement & Yield Claim)* | **40,000** `[derived/assumption — 34.5% third-party purchased scrap slice of ₹1,15,990 cr Cons Al (IAR p.665): ~1,800 kt third-party scrap (~83.5% of 2,155 kt filed after ~16.5% customer closed-loop tolling haircut) × ~$2,515/t (~28% discount to ~$3,500/t primary LME+LMP) × ₹88.4/$]` | Post-delivery weighbridge shortages (>0.25–0.5% tolerance), excess moisture deductions (>0.5–1.0%), non-metallic/iron/coating contamination deductions (ReMA/ISRI & EN 13920), furnace melt-yield shortfall debit notes, and formula-invoice math errors across 15 recycling centres. *Exact Novelis symmetry to Copper `D6a`.* | 0.15% × 15% = **0.0225%** *(~US$0.47/t across 2,155 kt)* | **9.00** | 0.25% × 20% = **0.0500%** *(~US$1.05/t across 2,155 kt)* | **20.00** | Metal pool `[filed — IAR p.665, p.194, 10-K]`; scrap slice `[derived/assumption]`; benchmark `[unverified — search summary]` |
| **`D6f-1`** | **D6** | **Integrity** | **R08 A05** *(Freight & Port Bill Check — 65% of `D6f`)* | **6,217** `[filed — Net Freight & Forwarding, IAR Cons pp.667–668; Std ₹1,004 cr, Novelis/subs ₹5,213 cr]` | Post-invoice audit of carrier base tariffs, diesel/fuel-surcharge escalation formulas, duplicate freight invoices, and unsupported port/agency accessorials across India road/coastal/port & Novelis global carriers. *Credits India's FY26 automated CRIS rail check `[filed — IAR p.282]`.* | 0.52% × 15% = **0.0780%** | **4.85** | 0.8125% × 20% = **0.1625%** | **10.10** | Pool `[filed — IAR pp.667–668]`; FAP benchmark `[unverified — search summary]`; share `[assumption]` |
| **`D6f-2`** | **D6** | **Integrity** | **R08 A06** *(Laytime & Demurrage Claim Check — 35% of `D6f`)* | **6,217** *(same filed base; distinct maritime SOF & port/rail/intermodal detention claim slice; `D6f` combined = 0.80% / 1.25%)* | Post-voyage/post-discharge recalculation of Statements of Facts (SOFs), Notice of Readiness (NOR), weather/port exclusions, wrongful shipowner demurrage defence (~72 dry-bulk claims/yr ≈ ₹7.6 lakh/claim at $15–25k/day rates), earned despatch, and rail/intermodal detention disputes. | 0.28% × 15% = **0.0420%** | **2.61** | 0.4375% × 20% = **0.0875%** | **5.44** | Pool `[filed — IAR pp.667–668]`; maritime benchmark `[unverified — search summary]`; share `[assumption]` |
| **`D6g`** | **D6** | **Integrity** | **R12 A05** *(Repair Vendor & Warranty)* | **1,104** `[derived/assumption — strictly India-only Standalone basis matching R12's 60 India seats: 40% warranty-eligible OEM rotable spares & external workshop rebuild slice of ₹2,760 cr filed Standalone Stores & Spares ₹943 cr + Machinery R&M ₹1,817 cr (IAR Std Note 24 p.815); strips out routine site labour covered in D6b & Novelis]` | Post-failure technical warranty & repair-guarantee recovery: matching CMMS premature component failures (install date, run-hours, serial #) to active OEM warranties & repair-shop rework guarantees within 30–90 day claim windows (~₹26 lakh/site/yr across ~15 large India complexes). *(Extending `D6g` globally to Novelis Reliability EMRA Leaders on ₹2,696 cr additional rotables = `+₹9.44 cr Base`, parked strictly as Discovery Upside.)* | 1.00% × 15% = **0.150%** *(0.060% of ₹2,760 cr Std)* | **1.66** | 1.75% × 20% = **0.350%** *(0.140% of ₹2,760 cr Std)* | **3.86** | Base `[filed — IAR Std p.815]`; 40% OEM slice `[assumption]`; warranty benchmark `[unverified — search summary]` |
| **`D6h`** | **D6** | **Integrity** | **R01 A06** *(Contract Compliance & Review)* | **4,500** `[assumption — strictly non-site corporate/Novelis indirect, tolling (₹1,852 cr filed) & frame contracts: ₹6,000 cr D4d pool minus ₹1,500 cr India site-billed services already covered in R06 D6b-plant]` | Post-signature invoice-to-contract rate-drift detection, expired evergreen-contract pricing catch, and retroactive multi-tier volume rebate capture across Novelis tolling (`₹1,852 cr`) & non-site indirect/corporate contracts. | 1.00% × 15% = **0.150%** | **6.75** | 1.50% × 20% = **0.300%** | **13.50** | Base `[filed — IAR pp.667–668]`; non-site carve-out `[assumption]`; McKinsey/Hackett benchmark `[unverified — search summary]` |
| **`D6i`** | **D6** | **Integrity** | **R02 A06** *(Fuel Price-Formula Check)* | **1,500** `[assumption — ~65% liquid fuel slice (furnace oil, LDO, HSD) of ₹2,302 cr derived non-coal India Power & Fuel (₹8,052 cr Std Power & Fuel minus ₹5,750 cr coal; IAR pp.266, 813); excludes regulated DISCOM grid tariffs]` | Post-invoice verification of IOCL/BPCL/private-refiner fortnightly import-parity circulars (effective date, base rate, contracted discount, GCV/water/sediment deductions, credit-term compliance). Directly addresses furnace oil cited as *"the biggest driver of the 5% Q1 FY27 cost rise"* `[filed — Q4C/Q1FY27-CALL]`. | 0.75% × 15% = **0.1125%** | **1.69** | 1.20% × 20% = **0.240%** | **3.60** | Base `[derived — IAR pp.266, 813]`; FO/diesel slice `[assumption]`; benchmark `[unverified — search summary]` |
| **Wave 2.5 Audited Total** | **D1, D6** | **Integrity + Recovery** | **8 Agents across 6 Roles** *(R01, R02, R03, R08, R11, R12)* | *Zero overlap with Wave 1/2 failure modes* | **Integrity:** `+₹26.56 cr Low / +₹56.50 cr Base` (`D6e–D6i`) <br> **Recovery:** `+₹8.78 cr Low / +₹19.69 cr Base` (`D1c-mix`, `D1f`) | *All P&L; ₹0 Capex* | **+35.34** | *All P&L; ₹0 Capex* | **+76.19** | **100% Recurring P&L** |

---

### 9.2 Orthogonality Proof & Combined Blended-Rate Ceiling Audit (Wave 1 + Wave 2 + Wave 2.5 Audited)

Every affected filed P&L spend line passes two mandatory CFO tests: **(1) Distinct lifecycle stage & failure mode** (zero overlap with existing pools) and **(2) Combined Base net capture rate sits at a small fraction of published industry ceilings**.

| Filed P&L Spend Line (FY26) | Filed Anchor (₹ cr) | Pre-Award / Operational Pools (Base ₹ cr) | Post-Signature Integrity Pools (Base ₹ cr) | Combined Base (₹ cr) | Combined Net % of Filed Line | Published Industry Ceiling `[unverified — search summary]` | Why Zero Double-Counting |
|---|---:|---|---|---:|---:|---|---|
| **Aluminium (Novelis metal & scrap)** | 1,15,990 `[filed]` | `D1a` (₹174.00 cr pre-buy mix); `D2b` (₹38.50 cr primary LMP/tariff) | **`D6e`** (₹20.00 cr post-delivery weight/moisture/yield claims on ₹40k cr 3P scrap) | **194.00** *(232.50 incl. D2b)* | **0.167%** *(0.200% incl. D2b)* | 1–2% landed metal / 10–15% melting cost | Pre-buy scrap offer ranking (`D1a`) ≠ post-delivery weighbridge, moisture & melt-yield settlement (`D6e`); exact parallel to Copper `D1b` vs `D6a` |
| **India Thermal Coal** | ≈ 5,750 `[derived]` | `D1c` (₹26.50 cr within e-auction); **`D1c-mix`** (₹14.38 cr linkage/captive/monsoon mix) | `D6d-coal` (₹9.20 cr post-delivery GCV grade claims) | **50.08** | **0.871%** | 3–7% volatile commodity; CIL 35%–120% auction spread | `D1c` bids smarter *inside* ₹1,765 cr e-auctions; `D1c-mix` keeps tonnage *out* of distress e-auctions (`m/(1+m)` exact math); `D6d-coal` audits post-delivery GCV; `D1f` stripped of coal so R02 owns 100% of coal |
| **CP Coke + Pitch (India Al carbon)** | 2,950 `[filed]` | `D1d` share (₹18.44 cr buying price); **`D1f`** (₹5.31 cr physical net-carbon kg/t norm) | `D6d-carbon` share (₹4.72 cr off-spec lab debit notes) | **28.47** | **0.965%** | 3–7% sourcing + 3–6% net carbon AI optimisation | `D1d` = ₹/t buy price; `D6d` = out-of-spec breach claims; `D1f` = within-spec lot reactivity driving physical net-carbon kg/t drift (~0.75 kg/t C; excludes potroom kWh/t digital twins) |
| **Non-Coal India Power & Fuel** | ≈ 2,302 `[derived]` | *None (excluded)* | **`D6i`** (₹3.60 cr FO/diesel formula audit on ₹1,500 cr) | **3.60** | **0.156%** *(0.240% on ₹1,500 cr)* | 1–3% post-signature leakage | Strictly non-coal liquid fuels (FO/LDO/HSD); zero overlap with coal pools (`D1c`, `D1c-mix`, `D6d-coal`) |
| **Freight & Forwarding (net)** | 6,217 `[filed]` | `D5a` (₹54.40 cr pre-dispatch route/mode/schedule) | **`D6f`** (₹15.54 cr: `D6f-1` ₹10.10 bill audit + `D6f-2` ₹5.44 laytime/demurrage) | **69.94** | **1.125%** | Up to 15% logistics; 2–5% FAP audit alone | Pre-dispatch mode/rake planning (`D5a`) ≠ post-invoice tariff/diesel-index errors (`D6f-1`) & charter-party SOF laytime / detention math (`D6f-2`) |
| **Stores/Spares + R&M (total)** | 9,946 `[filed]` | `D4b` (₹94.85 cr spares pre-buy); `D4c-i` (₹48.87 cr R&M pre-award) | `D6b` (₹16.00 cr site/mine labour & MB bills); **`D6g`** (₹3.86 cr India OEM warranty on ₹1,104 cr Std rotables) | **163.58** | **1.645%** | 15–20% MRO + 3–7% services; 5–15% best-in-class OEM warranty | `D4b`/`D4c-i` = pre-buy/award; `D6b` = contractor labour/MB rate-card billing; `D6g` = post-failure India technical OEM warranty & repair rework guarantees matching R12's 60 India seats |
| **Indirect Services, Tolling & Tail** | 6,000 *(of 10,897)* | `D4d` (₹67.50 cr pre-award RFQ/maverick control) | **`D6h`** (₹13.50 cr post-signature rate-drift & rebates on ₹4,500 cr non-site slice) | **81.00** | **1.350%** *(0.743% of ₹10,897 cr)* | 3–7% indirect; 7–10% / 16–20% tail; 1–3% post-sig | ₹1,500 cr India site-billed misc carved out to guarantee zero overlap with `R06` `D6b-plant`; `D6h` covers Novelis tolling (`₹1,852 cr`) & non-site frame rebates |

---

### 9.3 Explicitly Rejected Candidates (`+₹0.00 cr` Incremental — Dropped to Protect CFO Credibility)

| Candidate Pool | Target Role & Agent | Filed Exposure Checked (₹ cr) | Verdict | Hostile-CFO Rejection Rationale | Recommended Treatment in Step 2 Dossiers |
|---|---|---:|---|---|---|
| **`D1e` · Novelis Alloy Chemistry & Primary-Metal Sweetening Avoidance** | **R03 A02** *(Alloy Chemistry Fit Check)* | 1,15,990 *(same base as `D1a`)* | **REJECTED (`+₹0.00 cr`)** | **Direct overlap with `D1a`.** Section 4 (`D1a`, `₹174.0 cr Base`) ALREADY explicitly models *"alloy downgrade"* and `R03 A01`'s formula already includes *"+ primary dilution cost"*. Adding incremental value on `R03 A02` would double-count primary-metal sweetening. | Book `+₹0.00 cr` incremental. Step 2 may either keep `R03 A02` at `Prod + U3d-2` (deferring Recovery to `D1a` in `A01`) **OR** perform a **zero-sum partition** of existing `D1a` (`75%` `R03 A01` Offer Ranking `₹69.60/₹130.50 cr` + `25%` `R03 A02` Alloy Chemistry `₹23.20/₹43.50 cr` = unchanged `₹92.80/₹174.00 cr`). |
| **`D1g-energy` · Novelis Open-Market Gas & Deregulated Electricity Procurement** | **R01** *(no dedicated energy agent)* | 5,570 `[derived — Cons ₹13,622 − Std ₹8,052]` | **REJECTED / EXCLUDED (`+₹0.00 cr`)** | (1) `₹5,570 cr` mixes undisclosed **Utkal Alumina** captive coal + **Novelis** regulated long-term utility electricity contracts (`10-K`) + open-market natural gas — no filed split exists; (2) none of the 97 existing agents is a dedicated industrial gas/electricity tariff buyer, and Time-of-Day furnace load-shifting belongs to Plant Operations, not Procurement. | Keep `₹5,570 cr` explicitly **Unmodelled / Excluded**. Flag as a **Discovery Upside** if Hindalco confirms Novelis Category Managers (`R01`) actively tender deregulated gas & open-access power. |
| **`D1g-copper` · Bought Copper Anode (`₹4,271 cr`) & Copper Cathodes (`₹7,040 cr`)** | **R04 / R01** | 11,311 `[filed — IAR p.665]` | **REJECTED / EXCLUDED (`+₹0.00 cr`)** | **~97% pure LME copper pass-through.** FY26 average Cash LME Copper was `$10,818/t` `[filed — IAR p.524]` vs Codelco 2026/27 physical cathode delivery premiums of `$250–$350/t` (`2.5%–3.2%` of value) `[unverified — search summary]`. Total addressable premium slice is only `~₹340 cr` (`<₹3.5 cr` after conservative attribution), and external cathode/anode buys are episodic rod-mill/refinery balancing volumes outside `R04`'s concentrate agents. | Keep `₹11,311 cr` explicitly **Excluded** to prove the model never applies generic `% of spend` multipliers to pass-through LME metal. |
| **`D2c` · LME Hedge Roll Timing / Curve-Carry Optimisation** | **R09 A02** *(Hedge Roll Proposal)* | 54,214+ *(hedge book)* | **REJECTED (`+₹0.00 cr`)** | **Violates corporate non-speculation policy & Ind AS 109 / IFRS 9.** Taking active views to "beat" LME contango/backwardation curves is speculative trading, risks hedge ineffectiveness hitting P&L immediately, and is unverifiable alpha. Operational QP roll-slippage avoidance (rolling hedges promptly when vessel ETAs shift) is **already 100% booked inside `D2a`** (`R09 A01`, `₹10.84/₹20.33 cr`). | Keep `R09 A02` as Productivity (`₹0.07 cr`) + Ind AS 109 governance enabler (or optional zero-sum split of existing `D2a` with `+₹0.00 cr` net change). |

---

### 9.4 Audited Full Estate Reconciliation to Page 03 (Wave 2.5 Final — Low & Base)

> **Exact audited baseline anchor:** Wave 2 audited sum of 97 agents (`REDTEAM_LOG.md` §W2-2: `₹548.37 cr Low / ₹1,002.51 cr Base`) + Wave 2.5 Audited Accepted Pools (`+₹35.34 cr Low / +₹76.19 cr Base`, after 4 Step 3 Hostile CFO trims totaling `-₹13.24 cr Low / -₹31.97 cr Base`) = **`₹583.71 cr/yr Low | ₹1,078.70 cr/yr Base`**.

#### By Orthogonal Value Lever (All 97 Agents, `R01–R15`)

| Value Lever | Financial Statement Line | Wave 2 Low / Base (₹ cr) | Wave 2.5 Audited Added Low / Base (₹ cr) | **Wave 2.5 Final Low (₹ cr/yr)** | **Wave 2.5 Final Base (₹ cr/yr)** | % of Base Estate | % of ₹2,35,198 cr Spend (Base) |
|---|---|---:|---:|---:|---:|---:|---:|
| **Productivity** | SG&A / Workforce capacity freed *(not cash)* | 36.79 / 36.79 | +0.00 / +0.00 | **36.79** | **36.79** | 3.4% | 0.016% |
| **Uptime** | Contribution margin protected (`U1a–U4b`) | 52.07 / 84.75 | +0.00 / +0.00 | **52.07** | **84.75** | 7.9% | 0.036% |
| **Integrity** | COGS + Capex leakage/overpayment avoided | 294.24 / 559.87 | **+26.56 / +56.50** | **320.80** | **616.37** | 57.1% | 0.262% |
| **Recovery** | Gross margin / mix / NSR / norm / freight uplift | 165.27 / 321.10 | **+8.78 / +19.69** | **174.05** | **340.79** | 31.6% | 0.145% |
| **Grand Total (4 Levers)** | **All 97 Agents (`R01–R15`, Modelled Estimate)** | **548.37 / 1,002.51** | **+35.34 / +76.19** | **583.71** | **1,078.70** | **100.0%** | **0.459%** *(Low: 0.248%)* |
| – *of which Recurring Annual P&L* | *Uptime + P&L Integrity + Recovery* | *399.98 / 764.52* | *+35.34 / +76.19* | ***435.32*** | ***840.71*** | *77.9%* | *0.357% (2.21% of FY26 EBITDA)* |
| – *of which Workforce Capacity Freed* | *Productivity (capacity, not cash)* | *36.79 / 36.79* | *+0.00 / +0.00* | ***36.79*** | ***36.79*** | *3.4%* | *0.016%* |
| – *of which Capex Avoidance* | *`D4a` (₹176.00 cr) + `D6c` (₹25.20 cr)* | *111.60 / 201.20* | *+0.00 / +0.00* | ***111.60*** | ***201.20*** | *18.7%* | *0.086% (0.64% of ₹31,619 cr Capex)* |
| *Memo: Cash-Only (`D5c`, outside total)* | *`R07` spares + `R08` in-transit + `R09` LC/SCF* | *₹279–384 cr + ₹5–12/yr* | *Unchanged* | *₹279 cr + ₹5/yr* | *₹384 cr + ₹12/yr* | *—* | *Strictly excluded from P&L total* |

#### By Buying Decision (`D1–D6`, Non-Productivity) & Page 03 / Page 06 Reconciliation

*Note: Aligning `R11 A03` (`Consumption Norm Watch`) from `D6 → D1` matches `R11`'s primary decision (`D1`) and `D1f` pool code (moving `R11 A03`'s `U1e-2` `₹2.54/₹3.82 cr` alongside `R11 A01`'s `U1e-1` inside `D1`; zero impact on grand total).*

| Decision / Reference Line | Wave 2.5 Final Low (₹ cr/yr) | Wave 2.5 Final Base (₹ cr/yr) | % of D1–D6 Base | % of ₹2,35,198 cr Spend (Base) | % of Page 03's 1% (₹2,352 cr) |
|---|---:|---:|---:|---:|---:|
| **D1 · Purchasing & timing** *(+`D1c-mix`, +`D1f`, `R11 A03` aligned)* | 172.28 | **327.66** | 31.4% | 0.139% | 13.9% |
| **D2 · Hedging & price risk** *(unchanged)* | 31.34 | **58.83** | 5.6% | 0.025% | 2.5% |
| **D3 · Supplier risk & carbon rules** *(unchanged)* | 25.24 | **43.35** | 4.2% | 0.018% | 1.8% |
| **D4 · Sourcing, projects & spares** *(unchanged; incl. ₹176.00 Capex)* | 219.87 | **404.45** | 38.8% | 0.172% | 17.2% |
| **D5 · Logistics & working capital** *(unchanged; Cash outside)* | 31.32 | **64.08** | 6.2% | 0.027% | 2.7% |
| **Subtotal · Upstream Decisions (`D1–D5`)** | **480.05 (87.8%)** | **898.37 (86.2%)** | **86.2%** | **0.382%** | **38.2%** |
| **D6 · Contract & bill execution** *(+`D6e–D6i`; incl. ₹25.20 Capex)* | 66.87 (12.2%) | **143.54 (13.8%)** | **13.8%** | 0.061% | 6.1% |
| **Subtotal · Non-Productivity (`D1–D6`)** | **546.92** | **1,041.91** | **100.0%** | **0.443%** | **44.3%** |
| **+ Workforce Capacity (`Productivity`, not cash)** | **36.79** | **36.79** | — | 0.016% | 1.6% |
| **Wave 2.5 Audited Estate Total (Modelled Estimate)** | **583.71** | **1,078.70** | — | **0.459%** *(Low: 0.248%)* | **45.9%** *(Low: 24.8%)* |
| **Unmodelled / Human-only headroom to Page 03's 1% (`₹2,352 cr`)** | **1,768.29** | **1,273.30** | — | **0.541%** | **54.1%** |

- **Page 06 Upstream Thesis Confirmed:** Upstream buying decisions (`D1–D5`) strengthen to **86.2% Base / 87.8% Low** (comfortably `>85%` in both cases).
- **Page 03 Sanity-Band Fit:** Audited Base estate total (`₹1,078.70 cr = 0.459%` of spend; `0.357%` recurring P&L-only) sits squarely in the lower half of the `0.3–1.5%` plausibility band, leaving **54.1% (`₹1,273.30 cr`)** of Page 03's 1% sensitivity unmodelled.
- **Multi-Lever Agent Distribution (`97` agents):** Confirmed at **`52×1L · 40×2L · 5×3L · 0×4L`** (45 genuine multi-lever agents, including 5 three-lever agents: `R02 A01`, `R02 A02`, `R03 A01`, `R04 A03`, `R11 A03`).

---

### 9.5 Audited Wave 2.5 Dossier Reconciliation (`6` Roles Upgraded; `9` Roles Unchanged)

| Role ID | Final Audited Wave 2.5 Changes | Agents Promoted | Role Non-Prod Base Delta (₹ cr) |
|---|---|---|---|
| **`R01`** | Added `D6h` (`₹6.75 / ₹13.50 cr` Integrity) to `A06` (*Contract Compliance & Review*) | `A06` (`1L → 2L`) | `142.66 → 156.16` (`+13.50`) |
| **`R02`** | Added `D1c-mix` (`₹6.57 / ₹14.38 cr` Recovery, exact `m/(1+m)` math) to `A02` (*Coal Source-Mix & Monsoon Stock*); added `D6i` (`₹1.69 / ₹3.60 cr` Integrity) to `A06` (*Fuel Price-Formula Check*) | `A02` (`2L → 3L`), `A06` (`1L → 2L`) | `45.40 → 63.38` (`+17.98`) |
| **`R03`** | Added `D6e` (`₹9.00 / ₹20.00 cr` Integrity on ₹40,000 cr 3P scrap) to `A03` (*Scrap Settlement & Yield Claim*); documented `D1e` rejection on `A02` | `A03` (`1L → 2L`) | `217.20 → 237.20` (`+20.00`) |
| **`R08`** | Added `D6f-1` (`₹4.85 / ₹10.10 cr` Integrity) to `A05` (*Freight & Port Bill Check*) and `D6f-2` (`₹2.61 / ₹5.44 cr` Integrity) to `A06` (*Laytime & Demurrage Claim Check*) | `A05` (`1L → 2L`), `A06` (`1L → 2L`) | `64.08 → 79.62` (`+15.54`) |
| **`R11`** | Added `D1f` (`₹2.21 / ₹5.31 cr` Recovery on ₹2,950 cr CP coke + pitch only) to `A03` (*Consumption Norm Watch*) and aligned `A03` decision tag `D6 → D1` | `A03` (`2L → 3L`) | `9.54 → 14.85` (`+5.31`) |
| **`R12`** | Added India-only `D6g` (`₹1.66 / ₹3.86 cr` Integrity on ₹1,104 cr Standalone rotables matching 60 India seats) to `A05` (*Repair Vendor & Warranty*); parked Novelis `D6g` (`+₹9.44 cr`) as Discovery Upside | `A05` (`1L → 2L`) | `17.23 → 21.09` (`+3.86`) |
| **`R04–R07`, `R09–R10`, `R13–R15`** | **No numerical changes (`+₹0.00 cr`).** *(Explicit `D2c` hedge curve-carry rejection documented on `R09 A02`.)* | Unchanged | `+0.00` |

---

### 9.6 Wave 2.5 Benchmark Source Register & Discovery Validation Items

All external industry benchmarks below were retrieved via web search summaries during Wave 2.5 Step 1 and are explicitly labelled `[unverified — search summary]`; zero search summaries are presented as directly read primary reports.

| Source | Benchmark / Market Signal Cited | Applied To | Provenance Tag |
|---|---|---|---|
| **ReMA (ISRI) / EN 13920 Aluminium Scrap Standards & Recycling ERP Summaries** *(alcircle, isrispecs, gravita, mdpi)* | Scrap receiving contracts enforce 0.5–1.0% moisture tolerance, 1–2% non-metallic caps, 0.25–0.5% transit weight tolerance; ERP-to-furnace yield reconciliation closes post-melt debit-note leakage | `D6e` (`R03 A03`) | `[unverified — search summary]` |
| **Cass Information Systems / Gartner FAP Market Guides / Transportation Insight** | 5–15% of carrier freight invoices contain billing/accessorial/fuel-surcharge errors; 3–7% undetected spend leakage; 2–5% typical pre-payment FAP recovery | `D6f-1` (`R08 A05`) | `[unverified — search summary]` |
| **Marcura / Maritime Dry-Bulk Demurrage Summaries** | Dry-bulk demurrage = 6–8% of maritime freight spend ($8–10B globally); ~99% of SOFs handled manually, 75% analyst time on administrative chasing | `D6f-2` (`R08 A06`) | `[unverified — search summary]` |
| **Syncron / Deloitte / McKinsey Industrial MRO & Warranty Recovery Frameworks** | 15–40% of replaced parts potentially warranty-eligible; 50–70% of eligible OEM claims go unclaimed in decentralized plants; low performers recover <1–2% vs 5–15% best-in-class | `D6g` (`R12 A05`) | `[unverified — search summary]` |
| **IAI / McKinsey (*OptimusAI*) / BCG Primary Aluminium Smelter Benchmarks** | World average ~13,900–14,100 kWh/t AC (best-in-class ~12,300–12,500), net carbon 410–450 kg/t, CP coke 380–420 kg/t; AI process/raw-material analytics yield 2–5% energy & 3–6% net carbon reduction *(heavily haircut for Hindalco's existing digital twins)* | `D1f` (`R11 A03`) | `[unverified — search summary]` |
| **Coal India SWMA E-Auction & FSA Policy** *(MR-06 secondary research + CIL/PIB/NDTV Profit summaries)* | CIL e-auction premiums over notified price swung **35% (Feb 2026) → 59% (Aug 2026) → 120% (Nov 2026)**, varying up to 5× across subsidiaries (NCL 173% vs CCL 31%); FSA ACQ trigger levels ~70–80% | `D1c-mix` (`R02 A02`) | `[research — MR-06; unverified — search summary]` |
| **McKinsey (*Closing the gap* / GenAI Invoice Compliance) / The Hackett Group / WorldCC** | McKinsey 1–3% post-signature leakage (up to ~4% in GenAI complex contract-to-invoice PoCs); Hackett 4.48% median non-compliance loss; WorldCC 8.6%–11% lifecycle erosion (upper-bound survey context only) | `D6h` (`R01 A06`), `D6i` (`R02 A06`) | `[unverified — search summary]` (`WorldCC`: `[research — mining research 03]`) |
| **Benchmark Minerals / Mining.com (Codelco Copper Cathode Premiums)** | 2026 Codelco physical cathode delivery premiums $325–$350/t (2027 offers $250–$280/t) vs `$10,818/t` FY26 LME Cu `[filed]` (~97% LME pass-through) | Rejection of `D1g-copper` | `[unverified — search summary]` |
| **KPMG / EY / FTI Treasury — IFRS 9 & Ind AS 109 Commodity Hedge Accounting** | Active curve-timing risks hedge ineffectiveness hitting P&L immediately; corporate non-speculation rules limit roll management to physical QP alignment & OCI cost-of-hedging compliance | Rejection of `D2c` | `[unverified — search summary]` |

**New Wave 2.5 Discovery Questions (to replace assumptions with Hindalco actuals):**
1. **Novelis third-party scrap spend & melt-yield claims (`D6e`):** Confirm exact bought vs customer-tolled split of Novelis's 2,155 kt scrap (modelled at `~1,800 kt × ~$2,515/t = ₹40,000 cr`) and historical annual moisture/contamination/melt-yield debit-note recovery across the 15 recycling centres.
2. **India coal linkage lifting & pre-monsoon inventory headroom (`D1c-mix`):** Confirm actual FY26 linkage ACQ lifting % by CIL subsidiary, monsoon vs pre-monsoon e-auction premium spread realized, and physical yard/siding capacity for pre-monsoon stocking ahead of FY28–29 captive ramp-up.
3. **Smelter lot-to-norm attribution vs existing digital twins (`D1f`):** Confirm whether Aditya/Hirakud/Mahan digital twins (`IAR pp.85–88`) already link ERP incoming CP coke/pitch CoA lots to potline net-carbon (`kg/t`) drift, or if that ERP-to-historian bridge remains manual *(any incremental potline kWh/t power upside beyond digital twins is parked as Discovery Upside, excluded from `D1f`)*.
4. **India OEM rotable spares warranty baseline & Novelis extension (`D6g`):** Confirm % of `₹2,760 cr` Standalone Stores/Spares (`₹943 cr`) + Machinery R&M (`₹1,817 cr`) represented by warranty-eligible OEM rotables/rebuilds (assumed `40% = ₹1,104 cr`), current recovery rate, and whether `R12 A05` deploys globally to Novelis Reliability EMRA Leaders (`+₹9.44 cr Base` Discovery Upside on `₹2,696 cr` additional OEM rotables).
5. **Non-coal India liquid fuel (`D6i`) & Novelis energy (`D1g-energy`):** Confirm exact FY26 spend on India furnace oil & diesel inside `₹2,302 cr` non-coal Power & Fuel, and confirm whether Novelis open-market natural gas procurement (`₹5,570 cr` subsidiaries Power & Fuel) is actively tendered by `R01`.

