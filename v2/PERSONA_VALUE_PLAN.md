# PERSONA_VALUE_PLAN.md — research the roles properly and put a defensible ₹ value on every agent

> Status: PLAN for review (12 Dec 2026). Nothing built yet.

## The message this lands
In the agentic (O&G) deck, the persona map does two jobs at once:
1. **Prioritise:** which workflows an agent should take first.
2. **Quantify:** what each agent is worth when deployed, built up from each role's own workflows into one value map.

For Hindalco the pitch becomes:
- **McKinsey** engages Hindalco to confirm the roles and workflows and validate the value case.
- **Google Cloud** builds the agents, with an FSR, Hindalco's own team or a third-party partner.
- **The value map** is the bridge between the two. It is the shared list of roles × workflows × agents × ₹ that tells everyone what to build first and what it should return.

## What exists today (and the gap)
- **Today:** 15 Hindalco roles with 10 workflows each (`v2/data/hindalco_roles.js`), shown on the persona map and the role profiles. No ₹ is shown, because there is no value model.
- **The O&G method:** `data/value_model.js` sets hours per unit of work from each role dossier. It then computes four terms: Productivity (seats × hours × rate), Uptime (hours on an asset's critical path × asset value per hour), Integrity (units × frequency × consequence × α × β) and Recovery (volume recovered × margin).
  - Every multiplier is printed on the page and can be overridden. The zeros are deliberate.
  - The dossier shows the arithmetic in "How the four numbers are built", and the board shows a value map.
- **Gap:**
  - Our role profiles are drafts, not dossier-grade research.
  - Hindalco has no value estate (headcount per role, asset values, spend pools, volumes).
  - The pages hide ₹.

## Step-by-step plan

| # | Step | Who (agents) | Output | Gate |
|---|---|---|---|---|
| 0 | **Lock the method.** Adapt the O&G four-lever value model to procurement. The rules: one lever per agent, no double counting (Uptime counts only hours on a plant's critical path), conservative α and β, zeros allowed, every assumption printed and overridable, everything labelled "modelled estimate, to be validated in discovery". | Me | `v2/VALUE_METHOD.md` | You approve |
| 1 | **Build the Hindalco value estate.** Only filed or clearly labelled anchors: staff and contract workforce by business; spend pools by category (IAR notes); production volumes (aluminium t, copper t, Novelis shipments); EBITDA per tonne; asset value per hour for a potline, copper smelter, rolling mill and captive power plant; working capital (inventory, letters of credit). | 1 research agent (filings) | `v2/data/hindalco_value_estate.md`, with a source per number | Source check |
| 2 | **Research the 15 roles to dossier grade.** PERSONA_TEMPLATE v3, like the O&G dossiers. Per role: 15 workflows with bucket (agent / ERP / human), friction, frequency and time per unit, each sourced; the 6–7 agents (reads / does / returns / stops at); hours before and after per unit of work; day in the life. Anchored on Hindalco filings plus recognised standards (CIPS category management, ICC UCP 600, CBAM regulation, ISO 17025, Copper Mark, ABG delegation of authority …). Run in parallel. | 4 research agents (≈4 roles each: commodities & metal · category, capex & contracts · spares, logistics & treasury · plant & mine) | 15 dossiers `v2/persona_research/R01…R15_*.md` | — |
| 3 | **Red-team the research.** Check for invented facts, public-sector or SAP leftovers, unrealistic hours, agents that don't match workflows, and duplicates across roles. | 1 critic agent | Fix list, then revised dossiers | Clean pass |
| 4 | **Build the value model.** `v2/data/hindalco_value_model.js` holds seats per role, the hourly rate, Uptime terms (critical-path hours × asset value per hour), Integrity terms (spend pool × error rate × α × β) and Recovery terms (tonnes × spread captured). Compute ₹ per agent, per role and in total. | Me + 1 CFO-critic agent (double counting, plausibility) | Value sheet plus per-agent ₹ | **Sanity test:** total should sit inside a plausible band, e.g. 0.3–1.5% of the ₹2.35L cr Hindalco buys. A higher total gets cut back, not defended. |
| 5 | **Regenerate the data from the dossiers.** Use the O&G pipeline (`extract_persona_research.py`, then `build_matrix.js`), adapted for Hindalco, instead of today's hand-written adapter. | Me | `persona_index.js`, `PERSONA_DETAIL`, `matrix.js` for Hindalco | Pages load, no errors |
| 6 | **Put ₹ back on the pages, O&G style.** Persona map: lever ₹ strip, ₹ per role, "Value map" toggle. Role profile: ₹ per agent, "How this squad creates value", "How the four numbers are built" with Hindalco formulas. All marked *modelled estimate*. | Me | Updated pages 11 and 11a | Screenshots, light and dark |
| 7 | **Land the pitch.** One new page after the persona map, **"How the value is found and proven"**: McKinsey confirms the roles, workflows and value case → Google Cloud builds the agents (FSR / Hindalco / partner) → each agent's value is measured against its baseline at the week-6 CFO gate. Align page 12 (rank by ₹), pages 19–20 (100 days, the ask) and appendix A5 (method). | Me | New page + updated pages 12, 19, 20, A5 | Story review |
| 8 | **QA and log.** Role values add up to the total; every ₹ has a formula and its anchors; screenshots; `STORY.md` and log updated. | Me + QA agent | QA report | You review |

## Guardrails
- **Labels:** ₹ figures are *modelled estimates* (the O&G standard), never "savings". Each shows its formula and sources, and anything Hindalco will supply in discovery (true headcount, true error rates) is marked as such.
- **Conservative:** low α and β, Uptime only on a plant's critical path, Integrity only where a slip is paid for directly.
- **No double counting:** one lever per agent. Working capital is shown as cash, not added to the four levers.
- **Sources:** primary filings, labelled. Research text that isn't from a primary source is marked unverified.
- **No commit or push without your go-ahead.**

## Questions before starting
1. **FSR:** what does it stand for in your pitch, so the page wording is exact?
2. **₹ on client pages:** show modelled ₹ on the persona map and role profiles, as O&G does (recommended, with "modelled estimate" labels)? Or keep ₹ only in the appendix?
3. **Workflows per role:** go to 15, matching O&G (recommended), or stay at 10?
4. **Loaded hourly rate:** use a default (e.g. ₹2,000 per hour for Hindalco professional staff, overridable), or do you have a figure?
