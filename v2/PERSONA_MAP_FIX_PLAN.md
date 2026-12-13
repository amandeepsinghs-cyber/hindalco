# Persona map fix plan (page 11) — match the agentic deck exactly

**Problem:** v2 page 11 is a hand-made grid. It doesn't look or behave like the agentic (O&G) deck's `working_deck/persona_map.html`, which is the agreed reference.

**Approach:** reuse the O&G page itself — same HTML, CSS, board script, drawer, legend, rationale cards and footer. Feed it Hindalco data through the same data hooks it already reads. Change only Hindalco wording, the nav wiring, and the places where the O&G page prints ₹ values we do not claim.

## Steps
1. **Back up** the current v2 page 11 to scratch (not deleted, just set aside).
2. **Copy** O&G `working_deck/persona_map.html` → `v2/pages/11_persona_map.html` byte for byte. That brings in the masthead, estate strip, domain tabs, segment chips, legend, board (rows × workflow squares with rails), drawer, "why a square is marked" cards and the Gemini Enterprise footer.
3. **Build the data adapter** `v2/data/hindalco_matrix.js`. From `hindalco_roles.js` it produces the exact objects the O&G page expects:
   - `ENTERPRISE_MATRIX_DATA` rows: id, name, segment, group, domains, groups, crossCutting, monolith, agentCount, and actions with code / name / status / prio / own / coverage / friction / freq / scope / today / vuln / plug / agent / agentN / because.
   - `ENTERPRISE_MATRIX_META`, `PERSONA_REGISTRY`, `VALUE_LEVERS` and `liveAgentsFor`.
4. **Use the three businesses as domain tabs**, the way O&G uses Upstream / Midstream / Downstream. Tabs: Novelis · India Copper · India Aluminium · Whole of Hindalco. Roles that serve several businesses are cross-cutting. Segment chips (Commodities & metal, Category & projects …) appear inside a business tab, as in O&G.
5. **Keep it honest on money.** O&G prints ₹ per role and a value map; we have no audited ₹ per role.
   - The estate strip shows roles, workflows per lever, agents, and "agent prepares X of Y".
   - The row value column shows each role's main lever.
   - The "Value map" toggle and the ₹ lever strip are removed.
   - Everything else stays.
6. **Hindalco wording.**
   - Headline, sub, hint panel (R02W03 / HIN-A01 ids), rationale card text (overpayment, settlement, audit — not wells or barrels), footer note and lever definitions.
   - Dossier links go to `11a_role_profile.html?r=Rxx`; the "Open this agent" button stays (Gemini Enterprise workspace).
7. **Nav wiring.**
   - The masthead shows the Google Cloud × Hindalco lockup with "Stage 11 // Roles & workflows" and a dark toggle.
   - Prev → page 10, Next → page 12, counter 11 / 20, "All pages" → briefing map.
   - Arrow keys and N/T keyboard support. deck.js is not loaded on this page, so there is no duplicate header — same as O&G.
8. **Assets.** Confirm `gemini_enterprise_lockup.png`, `gemini_enterprise_logo.svg` and `image25.png` resolve under `v2/assets/media/`.
9. **Verify.**
   - Screenshot at 1640×940 in light and dark, plus a pinned square (`?p=R02&a=1`) and a business tab (`?domain=india_copper`).
   - Compare side by side with the O&G screenshot.
   - Fix any drift, check no console errors, and check links to 11a / 10 / 12.
10. **Record.** Log the change in `USER_FEEDBACK_LOG.md` and update `STORY.md` if the headline changed. No commit.
