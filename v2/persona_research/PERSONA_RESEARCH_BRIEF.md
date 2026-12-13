# PERSONA_RESEARCH_BRIEF.md — Wave 2 Multi-Lever Dossier Research Brief (`R01–R15`)

> **Status:** ACTIVE — Wave 2 Research Standard (`REFINEMENT_PLAN.md` §Phases 8–9). Date: 13 Dec 2026.
> **Authoritative anchors:**
> - Official verified role titles & seat bases: [`PERSONA_ROSTER.md`](PERSONA_ROSTER.md) (incorporating Phase 7 official Hindalco/Novelis/ABG title verification)
> - Filed Hindalco FY26 financial & physical estate: [`../data/hindalco_value_estate.md`](../data/hindalco_value_estate.md)
> - Spend sub-pools (`D1a–D6d`), Plant Uptime pools (`U1a–U4b`) & benchmarks: [`../data/decision_benchmarks.md`](../data/decision_benchmarks.md) (§§3–5 & §8)
> - Value methodology: [`../VALUE_METHOD.md`](../VALUE_METHOD.md)

---

## 1. What Changed in Wave 2 (Mandatory Rules)

1. **Wave 1's "one lever per agent" rule is RETIRED.**
2. **Wave 1's `prodShare` suppression is RETIRED.** Every agent that genuinely frees human workflow hours books its `Productivity` hours directly on the SG&A capacity line — even when the same agent also creates `Uptime`, `Integrity`, or `Recovery` value.
3. **Symmetric 4-Lever Assessment on every agent (all 97 agents across `R01–R15`).** Every agent must be researched genuinely for Hindalco's actual operations and evaluated across all four levers (`Productivity`, `Uptime`, `Integrity`, `Recovery`) plus `Cash (Memo)`.
4. **Zero lever-padding.** An agent may legitimately have **1, 2, 3, or (rarely, <10% of agents) 4** active levers. Do **not** force extra levers onto an agent. Any weak, generic, or speculative secondary lever will be stripped during the Phase 10 Red-Team & Hostile CFO audit.
5. **Single owner per Spend Sub-Pool (`D1a–D6d`) and Plant Uptime Sub-Pool (`U1a–U4b`).** No spend rupee and no plant outage hour may ever be claimed by more than one agent across the entire 15-role estate.
6. **Every ₹ figure is a "modelled estimate, to be validated in discovery" (McKinsey + Hindalco)** — never call it "savings".

---

## 2. The 4-Line P&L Orthogonality Matrix (CFO Rules)

Each lever sits on a **distinct financial statement line**, making multi-lever agents 100% additive with zero double-counting:

| Lever | Financial Line | Formula | Hard Guardrail |
|---|---|---|---|
| **Productivity** | SG&A / workforce capacity freed | `occ/yr × (hours_before − hours_after) × ₹2,222/h × seniority` | Role total touched hours strictly **`<900 h/seat/yr`**; no `prodShare` suppression; labelled **"Capacity freed, not cash"** `[assumption]` |
| **Uptime** | Contribution margin protected from unplanned stops | `Units × Partitioned Critical-Path Hours × Agent Share × Asset-Hour Rate` | Must cite an authorised `U1a–U4b` sub-pool from `decision_benchmarks.md` §8.2; never exceed sub-pool ceiling; attribution `15%–35%` |
| **Integrity** | COGS / Capex overpayment, leakage, variance, demurrage, or penalty avoided | `Addressable Pool × Leakage/Overpay Rate × Agent Share` | Must cite an authorised `D1c–D6d` sub-pool from `decision_benchmarks.md` §4; disclose Capex (`D4a`, `D6c`) separately from recurring P&L; attribution `15%–35%` |
| **Recovery** | Gross margin / metal yield / scrap-blend spread / commercial arbitrage captured | `Addressable Pool × Uplift Rate × Agent Share` | Must cite an authorised `D1a, D1b, D2b, D5a` sub-pool from `decision_benchmarks.md` §4; attribution `15%–35%` |
| **Cash *(Memo)*** | Balance sheet working capital & trade-finance spread | One-time WC release (`D5c`) or recurring LC/SCF spread | Reported **separately on top of** recurring annual P&L; **never added into** the 4-lever total |

---

## 3. Mandatory 4-Lever Assessment Table (Required for EVERY Agent)

In §4 (or §5) of every dossier `R01–R15`, **every single agent** must include the exact 5-row **4-Lever Assessment Table** below.

- If a lever is **YES**: state the exact Hindalco-specific operational mechanism, exact sub-pool/asset ID (`SG&A capacity`, `U1a–U4b`, or `D1a–D6d`), exact Low formula & ₹ cr/yr, exact Base formula & ₹ cr/yr, P&L/Capex/Capacity classification, and provenance tag.
- If a lever is **NO**: explicitly state `₹0` and give a crisp **one-line reason** why this agent does not move that P&L line (or `"Counted in RXX (<pool ID>)"` when deferring to the owning role).

### Exact Template to Copy for Every Agent

```markdown
#### Agent N · <Agent Name> · `<Primary Decision D1–D6>` · Active Levers: `<e.g., Productivity, Integrity>` · `<Action IDs>`

- **Reads:** <specific Hindalco/Novelis systems, market feeds, contracts, lab/plant logs>
- **Does:** <concrete deterministic + LLM reasoning steps>
- **Returns:** <exact decision pack / register / brief>
- **Stops at:** <named Hindalco human approver; zero autonomous ERP posting or live bidding>
- **Workload:** <1 unit> · <occ/yr> (<seats × per-seat>) · <before h> → <after h>.

| Lever | Active? | Sub-Pool / Asset ID | Hindalco Mechanism (or 1-line reason for ₹0) | Low (₹ cr/yr) | Base (₹ cr/yr) | Classification | Provenance |
|---|---|---|---|---:|---:|---|---|
| **Productivity** | YES / NO | `SG&A capacity` / `none` | <e.g., Frees 1,080 h/yr across 20 seats on monthly should-cost refreshes> | <formula = ₹X.XX> | <formula = ₹X.XX> | Capacity freed (not cash) | `[assumption]` |
| **Uptime** | YES / NO | `U1d` / `none` | <e.g., ₹0 — pre-award pricing agent; no direct plant critical-path stop prevented> | 0.00 | 0.00 | Recurring P&L | — |
| **Integrity** | YES / NO | `D1d` / `none` | <e.g., Clean-sheet feedstock + freight should-cost on ₹4,207 cr CP coke/pitch/caustic> | `4,207 × 1.50% × 20% = 12.6` | `4,207 × 2.50% × 25% = 26.3` | Recurring P&L | `[filed; unverified — search summary; assumption]` |
| **Recovery** | YES / NO | `none` | <e.g., ₹0 — avoids trader quote overpay (Integrity); does not change alloy/yield margin> | 0.00 | 0.00 | Recurring P&L | — |
| *Cash (Memo)* | *YES / NO* | *`D5c` / `none`* | *<e.g., ₹0 — no working-capital buffer or LC spread owned by this agent>* | *0.0* | *0.0* | *Cash only (outside P&L)* | — |
```

> **Sub-pool splitting within one role:** If a role owns a spend sub-pool (e.g., `D1a`) or uptime sub-pool (e.g., `U1d`) and two agents within that **same** role legitimately share it, you MUST split the sub-pool's rate or hours explicitly across those two agents so their **sum never exceeds the sub-pool ceiling in `decision_benchmarks.md`**. Never claim the full sub-pool twice across two agents in the same role.

---

## 4. Dossier Structure & Preservation Contract

Keep the existing 9-section dossier structure (`§0`–`§9`) so the Wave 2 data extractor (`hindalco_research.js`) parses cleanly:

1. **Header & §0 Status:** Use the exact Phase 7 verified official Hindalco/Novelis/ABG job title from `PERSONA_ROSTER.md`. Update §0 Headline finding to report Wave 2 multi-lever totals (Recurring P&L, Capex Avoidance, Productivity Capacity Freed, and Cash Memo separately; remove any `prodShare` references).
2. **§1 The Role & §2 Sources / Incumbent Stack:** Preserve the exact `### Incumbent stack (vendor names allowed only here)` heading. Zero non-Google vendor brand names anywhere outside that table.
3. **§3 Operational Actions (exactly 15: `A01–A15`):**
   - Every action title `≤ 48 chars`.
   - Each action tagged with **one** buying decision (`D1`–`D6`), bucket (`B1` agent prepares / `B2` existing system / `B3` human end-to-end), frequency, time, friction, and mapped agent (every `B1` action must map to an agent in §4).
4. **§4 Candidate Agents (6–7 per role):**
   - Summary table showing: `# | Agent | Portfolio mapping | Decision | Active Levers (1–4) | Sub-Pool / Uptime IDs | Actions | Priority — and why`.
   - Individual agent blocks with `Reads` / `Does` / `Returns` / `Stops at` / `Workload` + the mandatory **4-Lever Assessment Table**.
5. **§5 Value Model Inputs (Role-Level Reconciliation):**
   - **§5.1 Productivity Basis:** Total role seats, seniority, `Touched h/seat (before → after)` (`≤ 900 h/seat`), `Saved h/seat`, and per-agent Productivity ₹ (`100%` of genuine saved hours across all agents that free desk time — **no `prodShare` suppression**).
   - **§5.2 Role Multi-Lever Summary Table:** One row per agent showing `Productivity | Uptime | Integrity | Recovery | Total (Low / Base) | Capex Split | Cash Memo`, summing cleanly to the Role Total.
   - **§5.3 Pool & Ceiling Reconciliation:** Confirm every owned `D1a–D6d` and `U1a–U4b` sub-pool sits at or below its `decision_benchmarks.md` ceiling, and list every deferred pool (`₹0 — Counted in RXX`).
6. **§6 Day in the Life, §7 Where the Squad Stops, §8 Shared with Other Personas, §9 Open Discovery Questions:** Keep concise, plain English, grounded in Hindalco's actual operations.

---

## 5. Strict Provenance & Hygiene Checklist (Red-Team Gate)

Every Phase 9 researcher must self-verify before finishing a batch:

- **Provenance tags on every figure:**
  - `[filed — <doc/page>]` — directly read from Hindalco FY26 IAR, BRSR, Novelis 10-K, Q4P/Q4C, or Q2P via `hindalco_value_estate.md`.
  - `[derived — <basis>]` — arithmetic on `[filed]` numbers.
  - `[primary report read]` — only if the primary external report was actually opened and read.
  - `[unverified — search summary]` — all McKinsey/BCG/Bain/Gartner/Hackett/CAPS/CIPS/ISM/regulatory benchmarks from search summaries.
  - `[assumption]` — seat counts, per-unit timings, addressable shares, attribution shares (`15%–35%`), and uptime hours.
- **Zero banned leftovers:** No PSU / SAP / GeM / CVC / ONGC / NMDC / L1 procurement jargon; no non-Google vendor names outside Incumbent Stack; no internal template/phase meta-commentary (`Wave 2`, `Phase 9`, `PERSONA_TEMPLATE`, `DRAFT`).
- **Realistic lever distribution sanity check:** Across a role's 6–7 agents, expect mostly 1-lever and 2-lever agents, occasional 3-lever agents where operationally indisputable, and 4-lever agents rarely (<10% estate-wide).
- **Authoritative ownership:** Strictly follow the `R01–R15` Spend Sub-Pool (`D1a–D6d`) and Plant Uptime Sub-Pool (`U1a–U4b`) ownership table in `v2/data/decision_benchmarks.md` §8.3.
