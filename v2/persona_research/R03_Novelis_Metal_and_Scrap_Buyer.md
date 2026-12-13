# Persona Research: Metal & Scrap Procurement Manager

> **Decision Spine:** Six-Decision Spine (`D1`–`D6`)
> **Role ID:** R03 · **Composite persona:** Ryan Mitchell (not a real employee) · **Avatar:** `avatars/R03_persona.jpg`
> **BU Scope:** Novelis (4 regions, 29 plants, 15 recycling centres) `[filed — 10-K Item 1]` · **Board Group:** Commodities & metal
> **Primary Buying Decision:** **D1 · Purchasing & timing** · **Secondary Decision(s):** **D2, D3, D6**
> **Seats:** 24 `[assumption]` · **Seniority:** 1.0 · **Approver:** VP, Metal Procurement
> **Date / author:** 13 Dec 2026 · persona research agent (desk research)
> **All ₹ figures are modelled estimates, to be validated in discovery (McKinsey + Hindalco). None is a "saving". FX used: ₹88.4/US$ (derived from FY26 IAR).**

---

## 0 · Status

### Headline finding

> **This is the highest-spend buying role in Hindalco: Novelis consumed ₹1,15,990 cr of bought aluminium metal and scrap in FY26 (2,155 kt scrap processed + ~1,298 kt primary purchased/tolled). The manager's daily problem is ranking offers on cost per tonne of usable metal, keeping 29 rolling and recycling plants fed with spec-compliant alloy scrap, auditing post-delivery scrap weights/yields, and optimising tariff-adjusted landed cost — not headline price.** Regional scrap spreads and local metal premiums (US$895/t, +144% YoY) cannot be hedged on an exchange `[filed — 10-K pp.11, 38–39]`, so buying, settlement and routing decisions go straight to EBITDA. Six agents fit across `D1`, `D2`, `D3` and `D6`, evaluated symmetrically across all four levers (`Productivity`, `Uptime`, `Integrity`, `Recovery`) plus `Cash (Memo)` with full saved-hour accounting and strict single-pool ownership (`decision_benchmarks.md` §§8–9). Modelled role total is **₹126.76 cr/yr Low / ₹238.66 cr/yr Base** *(modelled estimate, to be validated in discovery)*, comprising **₹125.30 cr Low / ₹237.20 cr Base Recurring P&L** (`Recovery` ₹113.30 / ₹212.50 cr across `D1a` and `D2b`, `Integrity` ₹9.00 / ₹20.00 cr on `D6e` third-party scrap settlement & melt-yield claims, plus `Uptime` ₹3.00 / ₹4.70 cr on `U3d` scrap/prime-alloy starvation avoidance), **₹0.0 cr Capex Avoidance**, **₹1.46 cr/yr Productivity capacity freed (not cash)** across 6,628 saved desk hours (`24` seats), and **₹0.0 cr Cash Memo**. LME/QP hedge matching (`D2a`) defers to R09 (`₹0`), carbon/disruption (`D3b`, `U3a`) defers to R10 (`₹0`), and inbound logistics (`U3c`) defers to R08 (`₹0`). **Weakest point:** day-to-day Novelis scrap-buying workflows are not public `[R-04 P7]`; confirm whether a plant-level charge-mix optimiser already exists in discovery.

### Confidence

| | |
|---|---|
| **Persona** | Metal & Scrap Procurement Manager · aliases: metal procurement manager, scrap buyer, recycled-metal sourcing · R03 |
| **Research status** | Desk research. Not practitioner-reviewed. Novelis supplier pages returned HTTP 403 `[R-03 §2]`. |
| **Competency standard used** | Scrap grade specifications (**ReMA / ISRI Scrap Specifications Circular** and **EN 13920** aluminium scrap) plus ISM Commodity Management & Novelis *Metal Procurement Manager* taxonomy `[unverified — search summary]`. **No task-level standard exists for a metal buyer.** |
| **Standard coverage** | 7 of 8 task headings mapped (see §3). Customer closed-loop contracts are out of scope (owned by commercial/sales). |
| **Actions cited** | 15 actions: 8 trace to a filing or specification key, 7 are marked `inferred` |
| **Pain claims cited** | 8 of 13 carry a filing key (10-K, IAR, earnings calls). The rest are `inferred`. |
| **Timings sourced** | 0 of 6 agents have a sourced per-unit timing. All timings are `[assumption]` estimates for discovery. |
| **Gap claims cited** | 1 of 3. Novelis states local metal premiums cannot be hedged efficiently `[filed — 10-K p.39]`. Other gap claims are inference. |
| **Known gaps** | Split between purchased and tolled tonnes; buyer headcount by region; whether a plant-level charge-mix optimiser already exists; share of local metal premium passed through vs absorbed. |

---

## 1 · The role

**One line:** Turns daily scrap offers, primary ingot quotes, alloy limits, regional premiums and tariff rules into the scrap and primary metal that Novelis' 29 plants and 15 recycling centres melt at the lowest cost per tonne of usable metal.

**Why their output matters:**
- Consolidated aluminium bought metal and scrap consumed was **₹1,15,990 cr** in FY26 — the largest cost line in the group `[filed — IAR Note 19 p.665]`.
- Novelis processed **2,155 kt** of scrap (61% recycled content, targeting 75% by 2030) and purchased/tolled **~1,298 kt** of primary aluminium `[filed — IAR p.194; 10-K; Q2P]`.
- Weighted average local market premium (LMP) jumped **144% YoY to US$895/t** `[filed — 10-K p.38]`, representing **₹10,270 cr** of primary metal premium exposure `[derived — 1,298 kt × $895 × ₹88.4/$]`.
- US Section 232 tariffs reached 50% `[filed — 10-K pp.9–10]`, with a **US$70M** Q1 FY27 tariff impact `[filed — Q1FY27-CALL]`.
- Regional scrap spreads have no exchange hedge `[filed — 10-K p.11]`.

**They do NOT own:**

| Not theirs | Whose |
|---|---|
| Booking LME/FX hedges and managing QP hedge-to-physical roll alignment | Commodity Risk & Trade Finance Manager (R09) |
| Furnace charge recipes and casthouse melting | Casthouse / plant metallurgy |
| Customer contracts, including closed-loop scrap return | Novelis commercial (sales) |
| EU CBAM compliance filings and supplier disruption early-warning radar | Responsible Sourcing & CBAM Compliance Manager (R10) |
| Freight booking and carrier management | Inbound Logistics & Port Operations Manager (R08) |
| Long-term scrap partnerships and processor investments | Regional leadership / VP, Metal Procurement |

**Variants:** (a) **Scrap procurement manager** (daily, many dealers, grade- and chemistry-driven); (b) **Primary metal & sheet-ingot procurement manager** (fewer, larger contracts priced on LME + regional premium). This dossier covers both.

**Title alignment:** Approved exact title **Metal & Scrap Procurement Manager** (per `PERSONA_ROSTER.md`), matching Novelis' actual *Metal Procurement Manager* job architecture `[unverified — search summary]` and reflecting strategic ownership of both primary aluminium (~1,298 kt) and scrap (2,155 kt).

**Divergence found:** Hedge booking belongs to Treasury (R09), not this role; A06 captures the buyer's upstream handoff (reporting pricing-date and delivery changes to Treasury).

### Where the work happens

| | |
|---|---|
| **Work setting** | Regional offices or recycling plants across four regions (North America, Europe, South America, Asia; 29 plants in 9 countries) `[filed — 10-K Item 1]` |
| **What they can reach** | Two screens: regional ERP, offer spreadsheets, price-reporting agency assessments, email/phone to dealers, plant metallurgist |
| **Shift pattern** | Day shift. Daily rhythm follows exchange prices and dealer calls; spikes on tariff announcements and month-end planning. |
| **Where the record lives** | Regional ERP purchase orders; supplier portal (some regions `[unverified — search summary]`); regional spreadsheets `inferred` |
| **Approver / delegation** | Volumes above buyer limit and term deals: **VP, Metal Procurement**. Hedges: Treasury (R09). |

---

## 2 · Sources

| Key | Citation | Locator | Type | What it gave |
|---|---|---|---|---|
| `[NOV-10K]` | Novelis Inc., Form 10-K FY26 (filed 19 May 2026): pp.9–10 tariffs; p.11 raw materials (1,298 kt primary, 2,155 kt recycled, scrap spreads); pp.38–39 LMP US$895/t, metal price lag, thin premium hedging | Via `hindalco_value_estate.md` & notes 01, 02, 04, 09 | filing | scale, pain, unhedgeable gaps |
| `[NOV-10Q]` | Novelis Form 10-Q Q2 FY27: 29 facilities, 15 recycling centres; Kingston production cut | Via notes 01, 04 | filing | footprint, tariff response |
| `[IAR-26]` | Hindalco IAR 2025-26: Note 19 p.665 (aluminium ₹1,15,990 cr); p.194 (volumes); p.266 (Novelis procurement spend ₹47,038 cr / US$5.32bn; 12,998 tier-1 suppliers, 728 significant) | Via `hindalco_value_estate.md` & notes 02, 09 | filing | spend pools, supplier count |
| `[Q1FY27-CALL]` / `[Q4C]` | Hindalco earnings calls (Dev Ahuja on scrap sortation/landfill-diversion pilots; US$70M tariff) | Via note 04 | transcript | pain |
| `[Q2P]` | Hindalco Q2 FY27 investor presentation (75% recycled target; US$350–400M cost programme) | Via notes 01, 04 | filing | targets |
| `[DEC-BM]` | `v2/data/decision_benchmarks.md` §§4–6, §§8–9 (McKinsey/BCG AI charge-mix 10–15% melting cost reduction; McKinsey 1–3% post-signature leakage `[unverified — search summary]`) | local file | benchmark register | `D1a`, `D2b`, `D6e` & `U3d` rates, `D1e` rejection & single-booking map |
| `[REMA]` | ReMA (formerly ISRI) Scrap Specifications Circular (Taint/Tabor, Zorba, Talc/UBC, Tense, Troma) | isrispecs.org via web search summary | specification | grade language `[unverified — search summary]` |
| `[EN13920]` | EN 13920 parts 1–15, aluminium scrap (sampling, foreign material, metal yield) | via web search summary | standard | yield & contamination concepts `[unverified — search summary]` |
| `[CBAM]` | Reg. (EU) 2023/956 & 2023/1773 (scrap zero embedded emissions; primary metal default mark-ups) | via web search summary | regulation | primary-metal carbon exposure `[unverified — search summary]` |

### Incumbent stack (vendor names allowed only here)

| System | What it covers | Source |
|---|---|---|
| Novelis regional ERPs | Purchase orders, receipts, invoices | `[R-09 §1.3]` |
| P2P supplier portal (some regions) | Supplier-facing ordering and invoices | `[unverified — search summary]` |
| Treasury system and hedge book | Exchange metal and FX hedges | `[filed — 10-K Item 7A]` via R-09 |
| Plant laboratory and receiving inspection | Scrap chemistry and receipt checks | `inferred` |

**Gap:** nothing filed says these systems rank scrap offers across regions on cost per tonne of usable metal after melt loss and primary-metal dilution, or model tariff and local-premium effects by origin route. **Open question 1:** confirm whether a plant-level charge-mix optimiser already exists.

---

## 3 · Actions (15)

**Bucket:** `B1` = agent prepares, human decides · `B2` = existing system runs it · `B3` = human end to end.
**Decision:** `D1` Purchasing & timing · `D2` Hedging & price risk · `D3` Supplier risk & carbon rules · `D6` Contract & bill execution.

| Code | Action (≤ 48 chars) | Decision | Source | Scope | Bucket | Frequency | Time / occ. | Friction | Agent |
|---|---|---|---|---|---|---|---|---|---|
| A01 | Read daily dealer offers and price assessments | **D1** | `[NOV-10K p.11]` `inferred` | portfolio | B1 | daily | 1–2 h | volume | 1 · Scrap Offer Ranking & Charge-Mix |
| A02 | Rank offers by usable-metal cost and dilution | **D1** | `[EN13920]` `[R-09]` | site | B1 | per buy round | 2–3 h | calculation | 1 |
| A03 | Check scrap grade chemistry vs alloy limits | **D1** | `[REMA]` `[EN13920]` | lot | B1 | per offer | 0.5–1 h | consistency | 2 · Alloy Chemistry Fit Check |
| A04 | Plan monthly scrap vs primary and ingot mix | **D1** | `[NOV-10K]` `[Q2P]` | site | B1 | monthly / site | 3–5 h | synthesis | 1 |
| A05 | Model tariff and local-premium origin routes | **D2** | `[NOV-10K pp.9–10, 38]` | portfolio | B1 | monthly + events | 1–2 days | calculation | 4 · Tariff & Premium Route |
| A06 | Report pricing-date and delivery shifts to R09 | **D2** | `[NOV-10K pp.38–39]` | lot | B1 | per change | 0.5 h | traceability | 5 · Pricing-Date to Hedge |
| A07 | Reconcile receipt weight, yield and claims | **D6** | `[EN13920]` `inferred` | estate | B1 | per supplier-mo | 1–2 h | traceability | 3 · Scrap Settlement & Yield Claim |
| A08 | Check metal invoices against pricing formulas | **D6** | `inferred` | estate | B1 | per invoice batch | 0.5–1 h | calculation | 3 |
| A09 | Collect supplier carbon and origin evidence | **D3** | `[CBAM]` `[IAR-26]` | portfolio | B1 | yearly / supplier | 2–4 h | assembly | 6 · Supplier Carbon & Recycled-Content |
| A10 | Onboard suppliers with sanctions and risk data | **D3** | `[IAR-26 p.277]` | task | B2 | per new supplier | system | assembly | — (onboarding tool) |
| A11 | Raise metal purchase orders and releases | **D1** | ERP | task | B2 | daily | 0.2 h | assembly | — (ERP) |
| A12 | Report recycled content and ESG metrics | **D3** | `[NOV-10K]` | estate | B2 | quarterly | system | assembly | — (reporting system) |
| A13 | Commit to large buys and term metal contracts | **D1** | `inferred` | portfolio | B3 | per event | days | judgment | — (VP, Metal Procurement) |
| A14 | Visit and qualify scrap yards and processors | **D1** | `inferred` | site | B3 | monthly | 1 day | physical | — |
| A15 | Judge disruption and scrap-export-flow alerts | **D3** | `[NOV-10K]` `[R-04]` | portfolio | B3 | daily | 0.5 h | judgment | — (alerts from #6 owned by R10; ₹0 here) |

**Split:** `B1 = 9` (A01–A09) · `B2 = 3` (A10–A12) · `B3 = 3` (A13–A15).
**Decision split:** `D1 = 7` (A01–A04, A11, A13, A14) · `D2 = 2` (A05, A06) · `D3 = 4` (A09, A10, A12, A15) · `D6 = 2` (A07, A08).

### Coverage check: against the specifications and CIPS stages

| Heading | Covered by | If not, why |
|---|---|---|
| Market analysis & disruption | A01, A15 | |
| Specification (grade, chemistry, yield) | A02, A03 | |
| Demand & mix planning | A04 | |
| Tariff, premium & price-risk routing | A05, A06 | |
| Sourcing and award | A13 | |
| Contract & price-formula settlement | A07, A08 | |
| Supplier management & sustainability | A09, A10, A12, A14 | |
| Customer closed-loop scrap programmes | — | Out of scope: sales owns customer contracts `inferred` |

### Two lines on every action

**A01 · Read daily dealer offers and price assessments · D1 · B1** → §4 Agent 1. **Today:** broker quotes are compared against exchange prices in a regional spreadsheet each morning `inferred`. **Failure mode:** a cheaper grade in an adjacent region is missed `inferred`.

**A02 · Rank offers by usable-metal cost and dilution · D1 · B1** → §4 Agent 1. **Today:** headline price per tonne is compared with melt loss applied from memory `inferred`. **Failure mode:** a dirty grade needing heavy primary top-up looks cheap on paper. **Silent.**

**A03 · Check scrap grade chemistry vs alloy limits · D1 · B1** → §4 Agent 2. **Today:** checked with the plant metallurgist by email `inferred`. **Failure mode:** excess Fe or Si forces primary-metal dilution, erasing the scrap spread `inferred`.

**A04 · Plan monthly scrap vs primary and ingot mix · D1 · B1** → §4 Agent 1. **Today:** spreadsheet agreed with plant planners `inferred`. **Failure mode:** misses the 75% recycled-content path or buys primary when lower-grade scrap fits.

**A05 · Model tariff and local-premium origin routes · D2 · B1** → §4 Agent 4. **Today:** buyer asks trade and finance colleagues `inferred`. **Failure mode:** metal stays on a route made unprofitable by 50% Section 232 tariffs (Kingston production cut `[NOV-10Q]`).

**A06 · Report pricing-date and delivery shifts to R09 · D2 · B1** → §4 Agent 5. **Today:** manual email to treasury `inferred`. **Failure mode:** delayed shipment rolls into the next pricing month uncovered (metal price lag swung US$585M over 3 years `[filed — 10-K p.38]`).

**A07 · Reconcile receipt weight, yield and claims · D6 · B1** → §4 Agent 3. **Today:** receiving inspection and contracts matched by hand, if at all `inferred`. **Failure mode:** yield and contamination shortfalls are paid in full. **Silent.**

**A08 · Check metal invoices against pricing formulas · D6 · B1** → §4 Agent 3. **Today:** AP three-way match checks quantity × price, not pricing-date formulas `[R-09 §6.3]`. **Failure mode:** wrong pricing date or regional premium applied.

**A09 · Collect supplier carbon and origin evidence · D3 · B1** → §4 Agent 6. **Today:** suppliers chased by email `inferred`. **Failure mode:** missing primary-metal emissions certificates trigger punitive EU CBAM defaults `[CBAM]` `[unverified]`.

**A10 · Onboard suppliers with sanctions and risk data · D3 · B2.** Existing onboarding tool `[filed — IAR p.277]`. ❌

**A11 · Raise metal purchase orders and releases · D1 · B2.** Regional ERP. ❌

**A12 · Report recycled content and ESG metrics · D3 · B2.** Reporting systems (fed by Agent 6). ❌

**A13 · Commit to large buys and term metal contracts · D1 · B3.** Commercial judgment and dealer relationships; Agent 1 informs. ❌

**A14 · Visit and qualify scrap yards and processors · D1 · B3.** Physical inspection. ❌

**A15 · Judge disruption and scrap-export-flow alerts · D3 · B3.** Watching belongs to portfolio `#6` (R10); buyer decides buying response. **₹0 here (defers to R10).** ❌

---

## 4 · Which agents, and why

| # | Agent | Portfolio mapping | Decision | Active Levers (1–4) | Sub-Pool / Uptime IDs | Actions | Priority — and why |
|---|---|---|---|---|---|---|---|
| 1 | Scrap Offer Ranking & Charge-Mix Agent | **#2 Scrap & ore mix advisor** | **D1** | **3** (`Productivity`, `Uptime`, `Recovery`) | `SG&A capacity`, `U3d` (part 1), `D1a` | A01, A02, A04 | P1: largest tonnage decision in the group (3,453 kt), made daily |
| 2 | Alloy Chemistry Fit Check Agent | #2 (facet) | **D1** | **2** (`Productivity`, `Uptime`) | `SG&A capacity`, `U3d` (part 2) | A03 | P2: unlocks lower-grade scrap & prevents off-spec melt-schedule holds |
| 3 | Scrap Settlement & Yield Claim Agent | #12 Bill & settlement checker (facet) | **D6** | **2** (`Productivity`, `Integrity`) | `SG&A capacity`, **`D6e`** | A07, A08 | P1 quick win: audits post-delivery weighbridge, moisture, contamination & melt-yield claims across ₹40,000 cr third-party scrap |
| 4 | Tariff & Premium Route Agent | **#4 Tariff & premium shield** | **D2** | **2** (`Productivity`, `Recovery`) | `SG&A capacity`, `D2b` | A05 | P1/P2: addresses US$895/t LMP & 50% US tariff exposure directly |
| 5 | Pricing-Date to Hedge Agent | #3 Hedge-match watcher (facet) | **D2** | **1** (`Productivity`) | `SG&A capacity` *(defers `D2a` to R09)* | A06 | P3: build with R09's watcher (hedge ₹0 here) |
| 6 | Supplier Carbon & Recycled-Content Agent | #5 Carbon-proof collector (facet) | **D3** | **1** (`Productivity`) | `SG&A capacity` *(defers `D3b`, `U3a` to R10)* | A09 | P2: build with R10's collector (CBAM ₹0 here) |

---

#### Agent 1 · Scrap Offer Ranking & Charge-Mix Agent · `D1` · Active Levers: `Productivity, Uptime, Recovery` · `A01, A02, A04`

**In one line:** Ranks daily scrap and primary metal offers across regions on cost per tonne of usable metal — after melt loss, alloy dilution and freight — so the buyer captures regional spreads, avoids alloy downgrades, and prevents casthouse feedstock starvation.

- **Portfolio mapping:** `#2 Scrap & ore mix advisor` · **Scope:** portfolio · **Friction removed:** `calculation`
- **Reads:** dealer/broker offer sheets and emails (grade, tonnes, price basis); exchange metal price and regional premium; plant alloy limits and melt-loss history by grade (from plant metallurgy); supplier yield history (from Agent 3); freight.
- **Does:** normalises every offer to cost per usable tonne (`price ÷ expected yield + primary dilution cost + freight`); ranks offers across regions; tests the resulting scrap-to-primary mix against monthly plant melt schedules and the 75% recycled-content path.
- **Returns:** ranked offer slate with yield/dilution assumptions, cross-region arbitrage flags, and monthly mix & stock-cover impact.
- **Stops at:** never commits a buy or contacts a dealer. Buyer negotiates; **VP, Metal Procurement** approves volumes above limit. Zero ERP write-back.
- **Safety envelope:** suppliers with no yield history default to specification yield and are labelled "unproven"; unmapped grades are refused.
- **Workload:** 1 plant-week buy round · `750 occ/yr` (`15 recycling centres × 50 weeks`) · `3.0 h → 1.0 h` (`1,500 h/yr` saved across `24` seats).
- **Build:** low-code (deterministic formulas + linear optimiser) · moderate · **Novelis hero demo (confirm no plant optimiser exists first).**

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees `1,500 h/yr` (`62.5 h/seat`) across 24 Novelis buyer seats on daily offer normalisation and monthly scrap-vs-primary mix planning | `1,500 × ₹2,222 × 1.0 / 1e7 = 0.33` | `1,500 × ₹2,222 × 1.0 / 1e7 = 0.33` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | YES | `U3d` *(part 1: 6 of 10 h/plant/yr)* | Cross-region offer ranking & monthly scrap/primary balancing prevents feedstock starvation & melt-schedule stops across 29 Novelis plants (distinct from R08 freight `U3c` & R10 disruption `U3a`) | `29 × 6 h × 20% × ₹0.057 = 2.0` | `29 × 6 h × 30% × ₹0.057 = 3.0` | Recurring P&L | `[derived — 10-K, Q4P; assumption]` |
| **Integrity** | NO | `none` | ₹0 — pre-award charge-mix optimisation is margin Recovery (`D1a`); post-delivery scrap weighbridge, moisture & yield settlement is owned by Agent 3 (`D6e`) | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | YES | `D1a` | Scrap-vs-primary charge-mix & regional spread capture across ₹1,15,990 cr aluminium metal & scrap (`3,453 kt`; LME pass-through stripped via conservative net rate) | `1,15,990 × 0.40% × 20% = 92.8` | `1,15,990 × 0.60% × 25% = 174.0` | Recurring P&L | `[filed — IAR p.665; unverified — search summary; assumption]` |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — working-capital buffer release (`D5c`) is owned by R08 (in-transit) and R07 (spares)* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

---

#### Agent 2 · Alloy Chemistry Fit Check Agent · `D1` · Active Levers: `Productivity, Uptime` · `A03`

**In one line:** Pre-checks every scrap offer's chemistry (Fe, Si, Cu, Mg) against plant alloy limits so only borderline offers require a plant metallurgist's time and off-spec lots do not stall melt schedules.

- **Portfolio mapping:** `#2 Scrap & ore mix advisor` (facet) · **Scope:** lot · **Friction removed:** `consistency`
- **Reads:** offer analysis/certificate; ReMA/EN 13920 grade definitions `[unverified — search summary]`; plant alloy limits.
- **Does:** compares element by element and calculates required primary-metal top-up before purchase commitment.
- **Returns:** pass / borderline / fail verdict with limiting element named.
- **Stops at:** plant metallurgist decides borderline cases; agent never relaxes an alloy limit.
- **Workload:** 1 offer checked · `3,000 occ/yr` (`~4/site/wk` `[assumption]`) · `0.75 h → 0.25 h` (`1,500 h/yr` saved across `24` seats).
- **Build:** no-code/low-code · easy · **Built with Agent 1.**

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees `1,500 h/yr` (`62.5 h/seat`) across 24 seats pre-screening Fe/Si/Cu/Mg chemistry against alloy limits | `1,500 × ₹2,222 × 1.0 / 1e7 = 0.33` | `1,500 × ₹2,222 × 1.0 / 1e7 = 0.33` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | YES | `U3d` *(part 2: 4 of 10 h/plant/yr)* | Catches Fe/Si/Cu/Mg chemistry mismatches before purchase, preventing off-spec scrap receipt rejections and casthouse melt-schedule holds across 29 Novelis plants | `29 × 4 h × 15% × ₹0.057 = 1.0` | `29 × 4 h × 25% × ₹0.057 = 1.7` | Recurring P&L | `[derived — 10-K, Q4P; assumption]` |
| **Integrity** | NO | `none` | ₹0 — pre-award technical spec screen; does not audit post-delivery invoices | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — `D1e` (alloy chemistry / primary-metal sweetening) was explicitly rejected to avoid overlapping `D1a` (`₹92.8 / ₹174.0 cr` on Agent 1, which already prices alloy downgrade and primary-metal dilution); zero double-counting or splitting of `D1a` | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer or LC spread owned by this agent* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

---

#### Agent 3 · Scrap Settlement & Yield Claim Agent · `D6` · Active Levers: `Productivity, Integrity` · `A07, A08`

**In one line:** Reconciles every scrap delivery's weighbridge weight, melt yield, contamination and pricing-date formula against the contract and drafts debit notes for exceptions.

- **Portfolio mapping:** `#12 Bill & settlement checker` (facet) · **Scope:** estate · **Friction removed:** `traceability`
- **Reads:** supply contracts (price formula, yield guarantee, contamination limits); weighbridge and receiving inspection records; invoices; exchange price and regional premium on pricing date.
- **Does:** recomputes every invoice line and compares delivered yield/contamination against contract tolerances.
- **Returns:** exception register and draft debit notes with inspection records attached.
- **Stops at:** sends no claim and posts nothing to ERP before buyer and **VP, Metal Procurement** approval.
- **Workload:** 1 supplier-month reconciliation · `1,800 occ/yr` `[assumption]` · `1.5 h → 0.4 h` (`1,980 h/yr` saved across `24` seats).
- **Build:** low-code · easy–moderate · **Initial pilot quick win.**

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees `1,980 h/yr` (`82.5 h/seat`) across 24 seats reconciling monthly weighbridge, yield, and pricing-date formulas | `1,980 × ₹2,222 × 1.0 / 1e7 = 0.44` | `1,980 × ₹2,222 × 1.0 / 1e7 = 0.44` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — post-delivery weighbridge and invoice reconciliation; does not prevent rolling-mill stops | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | YES | `D6e` | Post-delivery weighbridge, moisture, non-metallic contamination & furnace melt-yield shortfall debit notes and pricing-formula audit on ₹40,000 cr third-party purchased Novelis scrap slice (`~1,800 kt` after ~16.5% customer closed-loop tolling haircut × `~$2,515/t` [~28% discount to primary LME+LMP] × `₹88.4/$`; 34.5% of ₹1,15,990 cr Cons Al; exact symmetry to Copper `D6a`; orthogonal to pre-buy `D1a`) | `40,000 × 0.15% × 15% = 9.00` | `40,000 × 0.25% × 20% = 20.00` | Recurring P&L | `[filed — IAR pp.194, 665, 10-K; derived/assumption; unverified — search summary]` |
| **Recovery** | NO | `none` | ₹0 — post-delivery settlement audit; charge-mix Recovery (`D1a`) is owned by Agent 1 | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer or LC spread owned by this agent* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

---

#### Agent 4 · Tariff & Premium Route Agent · `D2` · Active Levers: `Productivity, Recovery` · `A05`

**In one line:** Simulates landed cost and margin by origin, ingot-swap route, tolling option and tariff rule so commercial leaders protect against unhedgable local metal premiums and Section 232 duties.

- **Portfolio mapping:** `#4 Tariff & premium shield` · **Scope:** portfolio · **Friction removed:** `calculation`
- **Reads:** tariff schedules and origin rules (US Section 232 50%, Section 122 surcharges `[filed — 10-K pp.9–10]`); regional metal premiums (US$895/t LMP `[filed — 10-K p.38]`); plant capacities; freight; pass-through clauses in supply and customer contracts.
- **Does:** models landed cost and pass-through gap across alternative origin swaps, tolling routes and regional plant allocations.
- **Returns:** ranked route/swap options and a list of pass-through clauses to revisit.
- **Stops at:** never reroutes metal or amends a contract; **VP, Metal Procurement** and regional leadership decide.
- **Safety envelope:** uncertain tariff interpretations are explicitly flagged with both readings shown.
- **Workload:** 1 route review · `72 occ/yr` (`4 regions × 12 + ~24 tariff events` `[assumption]`) · `12.0 h → 3.0 h` (`648 h/yr` saved across `24` seats).
- **Build:** low-code · moderate · **Initial CFO priority.**

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees `648 h/yr` (`27.0 h/seat`) across 24 seats running regional tariff, origin-swap, and pass-through scenario models | `648 × ₹2,222 × 1.0 / 1e7 = 0.14` | `648 × ₹2,222 × 1.0 / 1e7 = 0.14` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — commercial origin/tariff routing & pass-through optimisation; physical feedstock starvation sits in Agents 1–2 (`U3d`) and freight disruption in R08 (`U3c`) | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — origin-swap and regional premium optimisation is commercial Recovery (`D2b`), not billing-error avoidance | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | YES | `D2b` | Tariff-adjusted origin swaps, tolling routes & pass-through protection on ₹10,270 cr Novelis local metal premium (`1,298 kt × $895/t × ₹88.4/$`) | `10,270 × 1.00% × 20% = 20.5` | `10,270 × 1.50% × 25% = 38.5` | Recurring P&L | `[derived — 10-K p.38, IAR p.194; assumption]` |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer or LC spread owned by this agent* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

---

#### Agent 5 · Pricing-Date to Hedge Agent · `D2` · Active Levers: `Productivity` · `A06`

**In one line:** Detects shipment ETA shifts that move a purchase into a different pricing month and sends Treasury a ready hedge-adjustment notice.

- **Portfolio mapping:** `#3 Hedge-match watcher` (facet) · **Scope:** lot · **Friction removed:** `traceability`
- **Reads:** purchase contracts (pricing-date clause), shipment ETAs, ERP orders.
- **Does:** calculates pricing-period shift and drafts structured change notice to R09.
- **Returns:** change notice to Treasury (R09).
- **Stops at:** never books or rolls a hedge.
- **Workload:** 1 change notice · `1,000 occ/yr` `[assumption]` · `0.5 h → 0.1 h` (`400 h/yr` saved across `24` seats).
- **Build:** low-code · easy · **Built with R09.**

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees `400 h/yr` (`16.7 h/seat`) across 24 seats automating pricing-month shift notices to Treasury | `400 × ₹2,222 × 1.0 / 1e7 = 0.09` | `400 × ₹2,222 × 1.0 / 1e7 = 0.09` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — commercial pricing-period notification to Treasury; no physical plant stop prevented | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — Counted in R09 (`D2a` QP hedge-to-physical roll alignment) | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — risk-alignment handoff; does not capture scrap spread or premium arbitrage | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer or LC spread owned by this agent* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

---

#### Agent 6 · Supplier Carbon & Recycled-Content Agent · `D3` · Active Levers: `Productivity` · `A09`

**In one line:** Requests, reads and validates supplier carbon and origin certificates for EU plants and recycled-content reporting so primary-metal imports avoid punitive EU CBAM defaults.

- **Portfolio mapping:** `#5 Carbon-proof collector` (facet) · **Scope:** portfolio · **Friction removed:** `assembly`
- **Reads:** supplier emissions declarations, origin certificates, EU CBAM default values `[unverified — search summary]`.
- **Does:** checks completeness and flags missing installation-level emissions data.
- **Returns:** supplier compliance status list and gap reminders.
- **Stops at:** **R10** (Responsible Sourcing & CBAM Compliance Manager) signs off filings.
- **Workload:** 1 supplier file/yr · `300 occ/yr` `[assumption]` · `3.0 h → 1.0 h` (`600 h/yr` saved across `24` seats).
- **Build:** low-code · easy · **Built with R10.**

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES | `SG&A capacity` | Frees `600 h/yr` (`25.0 h/seat`) across 24 seats chasing and checking supplier emissions and origin certificates | `600 × ₹2,222 × 1.0 / 1e7 = 0.13` | `600 × ₹2,222 × 1.0 / 1e7 = 0.13` | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | NO | `none` | ₹0 — Counted in R10 (`U3a` supplier disruption & regional shutdown) | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | NO | `none` | ₹0 — Counted in R10 (`D3b` EU CBAM verified carbon & default-penalty avoidance) | 0.00 | 0.00 | Recurring P&L | — |
| **Recovery** | NO | `none` | ₹0 — regulatory compliance documentation; no direct metal-margin uplift modelled | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *NO* | *`none`* | *₹0 — no working-capital buffer or LC spread owned by this agent* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |

---

## 5 · Value model inputs

### 5.1 Productivity basis (capacity freed, not cash — 100% of genuine saved hours)

- **Seats:** `24` `[assumption — ~6 metal & scrap buyers/managers per region × 4 regions across 29 plants / 15 recycling centres]`
- **Seniority factor:** `1.0` (loaded rate anchor `₹2,222/h × 1.0`, `VALUE_METHOD.md`; conservative for USD/EUR Novelis staff)
- **Touched hours/seat (before → after):** `394 → 118` (`9,464 ÷ 24 = 394.3`; `2,836 ÷ 24 = 118.2`) — cap check `394 ≤ 900 h/seat` ✅
- **Saved hours/seat:** `276.2 h/seat/yr` (`6,628 ÷ 24 = 276.2`)
- **Productivity formula (100% of genuine saved hours across all 6 agents):** `saved_hours × ₹2,222/h × 1.0 / 1e7 = ₹1.46 cr/yr` *(sum of rounded agent lines; ₹1.47 cr unrounded; identical in Low and Base; explicitly labelled capacity freed, not cash)* `[assumption]`.

| Agent | Decision | Unit of work | Occ. / yr | Before (h) | After (h) | Saved (h/yr) | Productivity (₹ cr/yr) |
|---|---|---|---:|---:|---:|---:|---:|
| 1 · Scrap Offer Ranking & Charge-Mix | D1 | plant-week buy round | 750 | 2,250 | 750 | 1,500 | 0.33 |
| 2 · Alloy Chemistry Fit Check | D1 | offer checked | 3,000 | 2,250 | 750 | 1,500 | 0.33 |
| 3 · Scrap Settlement & Yield Claim | D6 | supplier-month recon. | 1,800 | 2,700 | 720 | 1,980 | 0.44 |
| 4 · Tariff & Premium Route | D2 | route review | 72 | 864 | 216 | 648 | 0.14 |
| 5 · Pricing-Date to Hedge | D2 | change notice | 1,000 | 500 | 100 | 400 | 0.09 |
| 6 · Supplier Carbon & Recycled-Content | D3 | supplier file/yr | 300 | 900 | 300 | 600 | 0.13 |
| **Agent-touched total** | | | | **9,464** | **2,836** | **6,628** | **1.46** |
| Non-agent actions (A10–A15) | | | | ~3,100 | unchanged | 0 | 0.00 |

### 5.2 Role Multi-Lever Summary Table (Modelled Estimate, ₹ cr/yr)

| Agent | Active Levers | Productivity (Low / Base) | Uptime (Low / Base) | Integrity (Low / Base) | Recovery (Low / Base) | Total Low (₹ cr/yr) | Total Base (₹ cr/yr) | Capex Split | Cash Memo |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 · Scrap Offer Ranking & Charge-Mix | **3** | 0.33 / 0.33 | 2.00 / 3.00 | 0.00 / 0.00 | 92.80 / 174.00 | **95.13** | **177.33** | 0.0 | 0.0 |
| 2 · Alloy Chemistry Fit Check | **2** | 0.33 / 0.33 | 1.00 / 1.70 | 0.00 / 0.00 | 0.00 / 0.00 | **1.33** | **2.03** | 0.0 | 0.0 |
| 3 · Scrap Settlement & Yield Claim | **2** | 0.44 / 0.44 | 0.00 / 0.00 | 9.00 / 20.00 | 0.00 / 0.00 | **9.44** | **20.44** | 0.0 | 0.0 |
| 4 · Tariff & Premium Route | **2** | 0.14 / 0.14 | 0.00 / 0.00 | 0.00 / 0.00 | 20.50 / 38.50 | **20.64** | **38.64** | 0.0 | 0.0 |
| 5 · Pricing-Date to Hedge | **1** | 0.09 / 0.09 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | **0.09** | **0.09** | 0.0 | 0.0 |
| 6 · Supplier Carbon & Recycled-Content | **1** | 0.13 / 0.13 | 0.00 / 0.00 | 0.00 / 0.00 | 0.00 / 0.00 | **0.13** | **0.13** | 0.0 | 0.0 |
| **R03 Role Total** | **1–3** | **1.46 / 1.46** | **3.00 / 4.70** | **9.00 / 20.00** | **113.30 / 212.50** | **126.76** | **238.66** | **0.0** | **0.0** |

*Split of R03 Role Total: **Recurring P&L** = ₹125.30 cr Low / ₹237.20 cr Base (`Uptime` + `Integrity` + `Recovery`); **Capex Avoidance** = ₹0.0 cr; **Productivity Capacity Freed (not cash)** = ₹1.46 cr Low & Base (₹1.47 cr unrounded); **Cash Memo** = ₹0.0 cr.*

### 5.3 Pool & Ceiling Reconciliation (R03)

| Sub-Pool / Asset ID | Owner / Status | Ceiling in `decision_benchmarks.md` | R03 Claimed (Low / Base) | Ceiling Check & Non-Overlap Proof |
|---|---|---|---|---|
| **`D1a`** *(Recovery)* | **Owned by R03** (Agent 1) | Pool ₹1,15,990 cr; Low ₹92.8 / Base ₹174.0 cr | **₹92.80 / ₹174.00 cr** | Exact match (`0.08%` Low / `0.15%` Base net across 3,453 kt; LME pass-through stripped; `D1e` explicitly rejected on Agent 2 so `D1a` is neither double-counted nor split) ✅ |
| **`D2b`** *(Recovery)* | **Owned by R03** (Agent 4) | Pool ₹10,270 cr; Low ₹20.5 / Base ₹38.5 cr | **₹20.50 / ₹38.50 cr** | Exact match (`0.200%` Low / `0.375%` Base on unhedgable LMP; distinct from `D1a` scrap mix & R09 `D2a` LME hedges) ✅ |
| **`D6e`** *(Integrity)* | **Owned by R03** (Agent 3) | Pool ₹40,000 cr third-party scrap (~1,800 kt × ~$2,515/t × ₹88.4/$; 34.5% of ₹1,15,990 cr); Low ₹9.00 / Base ₹20.00 cr | **₹9.00 / ₹20.00 cr** | Exact match (post-delivery weighbridge, moisture, contamination & melt-yield claims; exact symmetry to Copper `D6a`; combined `D1a + D6e` = 0.167% of ₹1,15,990 cr) ✅ |
| **`U3d`** *(Uptime)* | **Owned by R03** (Agents 1 & 2) | `10 h/plant/yr` (`290 h/yr` × ₹0.057 = ₹16.5 cr gross) | **₹3.00 / ₹4.70 cr** (`6 + 4 = 10 h/plant/yr`) | Exact physical ceiling (`18.0%` Low / `28.0%` Base blended attribution, inside `15%–35%`; distinct from R08 `U3c` freight & R10 `U3a` supplier) ✅ |
| `D2a` | Deferred (`₹0`) | — | 0.0 / 0.0 | **Counted in R09** (QP hedge-to-physical roll alignment) |
| `D3b`, `U3a` | Deferred (`₹0`) | — | 0.0 / 0.0 | **Counted in R10** (EU CBAM compliance & supplier disruption) |
| `U3c` | Deferred (`₹0`) | — | 0.0 / 0.0 | **Counted in R08** (inbound freight / ingot-coil logistics delay) |

---

## 6 · A day in the life (illustrative composite, not an observed day)

**Title:** Choosing this week's scrap buys and primary ingot routing across a Novelis region.

**Today:** Ryan faces twelve dealer offers, an overnight exchange move, a can-sheet plant needing low-iron scrap, and a new tariff surcharge affecting cross-border ingot flows. He works through three spreadsheets and two email threads, emails a metallurgist about two borderline offers, and defaults to the familiar grade because checking a cheaper post-consumer grade's dilution math takes a full day. Meanwhile, last month's 3-point yield shortfall from one dealer sits unreconciled.

**With agents:** By 8 am the **Scrap Offer Ranking & Charge-Mix Agent** has priced all twelve offers per tonne of usable metal after melt loss and primary top-up, while the **Alloy Chemistry Fit Check Agent** flags two borderline lots with the exact Fe/Si constraint. Ryan sees a cheaper post-consumer grade works cleanly, checks that dealer's yield history from the **Scrap Settlement & Yield Claim Agent**, and sends the buy recommendation to the **VP, Metal Procurement**. Separately, the **Tariff & Premium Route Agent** shows an origin swap that avoids US$12/t of regional premium leakage, ready for regional commercial review.

---

## 7 · Where the squad stops

| Decision that stays human | Owner |
|---|---|
| Committing to a spot buy or term metal contract | Manager within limit; VP, Metal Procurement above |
| Accepting a borderline chemistry offer | Plant metallurgist |
| Booking LME or FX hedges | Commodity Risk & Trade Finance Manager (R09) |
| Rerouting metal or amending a pass-through clause | VP, Metal Procurement & regional commercial leadership |
| Sending a yield claim or posting a debit note | Manager + VP, Metal Procurement, then finance |
| Signing EU CBAM carbon filings | Responsible Sourcing & CBAM Compliance Manager (R10) |

**What we are NOT building, and why:**
- **An automated metal trader:** scrap markets run on dealer relationships and irreversible commitments.
- **A furnace charge controller:** casthouse melt recipes belong to plant metallurgy; the agent informs the buy, not the melt.
- **A price forecasting model:** scrap spreads and local premiums are unhedgeable and policy-driven; agents model scenarios, not predictions.

---

## 8 · Citations and open questions

### Citations
- `[NOV-10K]` Novelis Form 10-K FY26: pp.9–12, 38–39, 54–56; Item 1; Note 21. Via `hindalco_value_estate.md` & notes 01, 02, 04, 09.
- `[NOV-10Q]` Novelis Form 10-Q Q2 FY27; `[Q4C]`, `[Q1FY27-CALL]`, `[Q2P]`.
- `[IAR-26]` Hindalco IAR 2025-26: p.194, p.266, p.277, Note 19 p.665.
- `[DEC-BM]` `v2/data/decision_benchmarks.md` §§3–6, §§8–9 (McKinsey/BCG AI charge-mix 10–15% melting cost reduction; McKinsey 1–3% post-signature leakage `[unverified — search summary]`).
- `[REMA]` ReMA Scrap Specifications Circular; `[EN13920]` EN 13920 series; `[CBAM]` Reg. (EU) 2023/956 & 2023/1773 `[unverified — search summary]`.

### Open questions for discovery

| # | Question | Agent |
|---|---|---|
| **1 (decisive)** | **Does a plant or regional charge-mix / scrap-ranking optimiser already exist?** If yes, Agent 1 becomes a front-end to it and `D1a` shrinks. | 1, 2 |
| **2 (decisive)** | **What share of Novelis's US$895/t local metal premium (1,298 kt primary) is pass-through vs absorbed, and what origin-swap optionality exists?** Validates `D2b`. | 4 |
| 3 | How many tonnes of scrap are purchased on the open market vs internal/customer closed-loop tolled, by region? Validates `D6e` ₹40,000 cr third-party scrap slice (~1,800 kt × ~$2,515/t). | 1, 3 |
| 4 | Confirm buyer headcount by region (assumed 24 seats) and regional delegation thresholds. | seats |
| 5 | Do scrap contracts carry yield guarantees and claim windows, and what was last year's moisture/contamination/melt-yield debit-note history across the 15 recycling centres? Validates `D6e`. | 3 |
| 6 | Confirm actual Novelis loaded hourly cost (USD/EUR) for Productivity sensitivity. | value model |
