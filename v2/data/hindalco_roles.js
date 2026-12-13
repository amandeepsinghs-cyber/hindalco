/* NAMES & PORTRAITS: composite personas, not employees. No name refers to a real person.
   Portraits are re-used from the deck's generated portrait sets (Mining P56–P73, O&G P42/P43/P48).
   hindalco_roles.js — workforce & workflow data for the merged Hindalco deck (v2).
   15 roles (10 procurement + 5 plant/mine roles they work with), 10 workflows each.
   Bucket: A = agent prepares, a person decides · S = existing system already runs it (ERP etc.) · H = human, end to end.
   crit = a step where a mistake costs money or compliance (judgement / integrity).
   STATUS: draft role profiles built from Hindalco filings and our role research (P-ids noted);
   titles and workflows to be validated with Hindalco before client use. No ₹ per role is claimed. */
window.HINDALCO_AGENTS = {
  1: { n: "Coal bid advisor", code: "CoalBid Co-Pilot", lever: "Integrity", wave: "Quick win" },
  2: { n: "Scrap & ore mix advisor", code: "ScrapMix & Smelter-NSR", lever: "Recovery", wave: "Strategic" },
  3: { n: "Hedge-match watcher", code: "QP-Hedge Sentinel", lever: "Integrity", wave: "Strategic" },
  4: { n: "Tariff & premium shield", code: "Tariff & LMP Margin-Shield", lever: "Recovery", wave: "Strategic" },
  5: { n: "Carbon-proof collector", code: "CBAM & JDDS Evidence", lever: "Integrity", wave: "Strategic" },
  6: { n: "Supplier-risk radar", code: "Disruption Radar", lever: "Uptime", wave: "Strategic" },
  7: { n: "Capex bid checker", code: "Should-Cost & Bid-Leveler", lever: "Integrity", wave: "Quick win" },
  8: { n: "Spares de-duplicator", code: "48-Plant MRO Rebalancer", lever: "Integrity", wave: "Quick win" },
  9: { n: "Tail-spend negotiator", code: "TailSpend Negotiator", lever: "Productivity", wave: "Fast follower" },
  10: { n: "Port-to-plant control tower", code: "Demurrage & Rake Tower", lever: "Uptime", wave: "Strategic" },
  11: { n: "Letter-of-credit timing advisor", code: "Usance-LC Advisor", lever: "Cash (outside the four)", wave: "Fast follower" },
  12: { n: "Bill & settlement checker", code: "Assay, EPC & Contractor Settlement Auditor", lever: "Integrity", wave: "Quick win" }
};
window.HINDALCO_GROUPS = ["Commodities & metal", "Category & projects", "Contracts & site", "Spares & logistics", "Treasury & risk", "Plant & mine"];
window.HINDALCO_ROLES = [
  { id: "R01", person: "Anjali Mehra", avatar: "avatars/R01_persona.jpg", thumb: "avatars/thumbs/R01_thumb.jpg", name: "Strategic Category Lead", bu: "Group (CPO office)", group: "Category & projects", lever: "Integrity", approver: "CPO", basis: "Adapted from P71",
    one: "Sets category strategy and runs sourcing events for big indirect and direct categories across India and Novelis.",
    today: "Builds every category review and supplier comparison by hand from ERP spend data, contracts and market reports.",
    agents: [7, 9, 6, 8, 12],
    wf: [["Build category spend picture", "A", 9], ["Benchmark prices across plants", "A", 8, 1], ["Draft request for quotes", "A", 9], ["Compare technical bids", "A", 7, 1], ["Check supplier credentials", "A", 6, 1], ["Track savings: promised vs paid", "A", 12, 1], ["Raise purchase orders", "S"], ["Run e-sourcing event", "S"], ["Negotiate with strategic suppliers", "H"], ["Approve category strategy", "H"]] },
  { id: "R02", person: "Suresh Patnaik", avatar: "avatars/R02_persona.jpg", thumb: "avatars/thumbs/R02_thumb.jpg", name: "Coal & Fuel Buyer", bu: "India Aluminium", group: "Commodities & metal", lever: "Integrity", approver: "Coal Head", basis: "New profile",
    one: "Buys thermal coal and fuel for smelters and captive power plants — linkage coal, auction lots and furnace oil.",
    today: "The night before each auction, joins the notice, lab reports, rail plan and stock levels in a spreadsheet.",
    agents: [1, 10, 12],
    wf: [["Read auction notices", "A", 1], ["Check mine's past grade delivery", "A", 1, 1], ["Work out delivered cost per unit of heat", "A", 1, 1], ["Propose bid ceiling", "A", 1, 1], ["Plan monsoon stock build", "A", 1], ["Claim credit for grade shortfall", "A", 12, 1], ["Track rakes and arrivals", "A", 10], ["Record linkage contracts", "S"], ["Place the live auction bid", "H"], ["Negotiate linkage terms", "H"]] },
  { id: "R03", person: "Ryan Mitchell", avatar: "avatars/R03_persona.jpg", thumb: "avatars/thumbs/R03_thumb.jpg", name: "Novelis Metal & Scrap Buyer", bu: "Novelis", group: "Commodities & metal", lever: "Recovery", approver: "Novelis Metal Procurement Head", basis: "New profile",
    one: "Buys aluminium scrap and primary metal for Novelis' rolling and recycling plants across four regions.",
    today: "Compares broker quotes, scrap chemistry, local premiums and tariffs across regions in separate tools.",
    agents: [2, 4, 3, 5],
    wf: [["Compare scrap quotes vs metal price", "A", 2], ["Check scrap chemistry fits the alloy", "A", 2, 1], ["Model tariff and premium by route", "A", 4, 1], ["Match shipments to hedges", "A", 3, 1], ["Collect suppliers' carbon data", "A", 5], ["Report recycled content", "S"], ["Raise metal purchase orders", "S"], ["Book hedges in treasury system", "S"], ["Commit to large metal buys", "H"], ["Agree long-term scrap partnerships", "H"]] },
  { id: "R04", person: "Vikrant Desai", avatar: "avatars/R04_persona.jpg", thumb: "avatars/thumbs/R04_thumb.jpg", name: "Copper Ore Commercial & Settlement Manager", bu: "India Copper", group: "Commodities & metal", lever: "Integrity", approver: "Copper Commercial Head", basis: "New profile (uses P67, P66 agents)",
    one: "Buys imported copper ore from miners and traders and settles each cargo's final price.",
    today: "Reconciles contracts, two labs' results, pricing dates and invoices by hand, weeks after each cargo lands.",
    agents: [12, 2, 3, 11, 5],
    wf: [["Rank spot cargoes by value", "A", 2], ["Check lab results against contract limits", "A", 12, 1], ["Calculate provisional and final price", "A", 12, 1], ["Flag penalty elements", "A", 12, 1], ["Check trader due diligence", "A", 5, 1], ["Time letters of credit", "A", 11], ["Match pricing period to hedges", "A", 3, 1], ["Issue letters of credit", "S"], ["Negotiate annual contracts", "H"], ["Refer disputes to referee lab", "H"]] },
  { id: "R05", person: "Kavita Rao", avatar: "avatars/R05_persona.jpg", thumb: "avatars/thumbs/R05_thumb.jpg", name: "Capex & Project Sourcing Lead", bu: "India projects · Novelis US plant", group: "Category & projects", lever: "Integrity", approver: "Capex Committee", basis: "New profile (uses P71 agents)",
    one: "Sources the contractors and equipment for Hindalco's ~$10B expansion programme.",
    today: "A small team compares 200-page bids line by line against a cost estimate in spreadsheets.",
    agents: [7, 12, 3],
    wf: [["Package the tender", "A", 7], ["Level bids line by line", "A", 7, 1], ["Build bottom-up fair cost", "A", 7, 1], ["Find hidden scope gaps", "A", 7, 1], ["Check price-escalation formulas", "A", 7, 1], ["Check milestone and variation claims", "A", 12, 1], ["Record project orders", "S"], ["Pay milestone bills", "S"], ["Negotiate and award", "H"], ["Settle large claims", "H"]] },
  { id: "R06", person: "Manoj Verma", avatar: "avatars/R06_persona.jpg", thumb: "avatars/thumbs/R06_thumb.jpg", name: "Site Contracts & Bill Manager", bu: "All plants and mines", group: "Contracts & site", lever: "Integrity", approver: "Engineer-in-Charge", basis: "Adapted from P72",
    one: "Certifies contractor bills for maintenance, services and site work across 40,765 contract workers.",
    today: "Checks bills against contract rates, measurement sheets and wage receipts by hand before payment.",
    agents: [12, 6],
    wf: [["Match bill to contract rates", "A", 12, 1], ["Check measurement sheets", "A", 12, 1], ["Check wage and insurance receipts", "A", 12, 1], ["Re-calculate diesel price claims", "A", 12, 1], ["Track penalties and guarantees", "A", 12], ["Check contractor safety record", "A", 6, 1], ["Record service entries", "S"], ["Post payment", "S"], ["Certify the bill", "H"], ["Walk the site and verify work", "H"]] },
  { id: "R07", person: "Deepa Nair", avatar: "avatars/R07_persona.jpg", thumb: "avatars/thumbs/R07_thumb.jpg", name: "Spares & Repairs Planner", bu: "48 plants · 17 mines", group: "Spares & logistics", lever: "Uptime", approver: "Plant Head", basis: "Reuses P73",
    one: "Keeps critical spares available without tying up cash across plants and mines.",
    today: "Searches for the same part under different codes; buys new when a sister plant has one on the shelf.",
    agents: [8, 9],
    wf: [["Check sister plants before buying", "A", 8], ["Find duplicate part codes", "A", 8], ["Link equipment alerts to spares", "A", 8, 1], ["Check shutdown kits are complete", "A", 8, 1], ["Find slow-moving stock", "A", 8], ["Quote small purchases", "A", 9], ["Run reorder points", "S"], ["Move stock between plants", "S"], ["Set stock for critical machines", "H"], ["Inspect parts on arrival", "H"]] },
  { id: "R08", person: "Pooja Sahu", avatar: "avatars/R08_persona.jpg", thumb: "avatars/thumbs/R08_thumb.jpg", name: "Inbound Logistics & Rail/Port Controller", bu: "India logistics · Novelis freight", group: "Spares & logistics", lever: "Uptime", approver: "Chief Logistics Officer", basis: "Adapted from P70",
    one: "Gets coal, ore and materials from mines and ports to plants on time and at the right cost.",
    today: "Tracks ships, rakes and trucks across portals and phone calls; delays surface when a plant is already short.",
    agents: [10, 1, 12],
    wf: [["Predict port delays", "A", 10, 1], ["Plan rake requests", "A", 10], ["Flag demurrage risk", "A", 10, 1], ["Check documents before arrival", "A", 10], ["Score transporters", "S"], ["Re-check freight bills", "A", 12, 1], ["Book freight", "S"], ["Run freight auctions", "S"], ["Re-route shipments", "H"], ["Negotiate with carriers", "H"]] },
  { id: "R09", person: "Rajiv Malhotra", avatar: "avatars/R09_persona.jpg", thumb: "avatars/thumbs/R09_thumb.jpg", name: "Treasury Trade-Finance & Price-Risk Analyst", bu: "Group Treasury", group: "Treasury & risk", lever: "Integrity", approver: "Treasurer / CFO", basis: "New profile",
    one: "Manages letters of credit, supplier financing and metal and currency hedges behind procurement.",
    today: "Matches physical shipments to hedges and payment dates in spreadsheets; breaks surface late.",
    agents: [11, 3],
    wf: [["Match hedges to physical metal", "A", 3, 1], ["Flag pricing-window breaks", "A", 3, 1], ["Compare credit vs cash vs financing", "A", 11], ["Track letter-of-credit maturities", "A", 11], ["Check currency exposure of projects", "A", 3], ["Prepare hedge roll proposals", "A", 3, 1], ["Book trades", "S"], ["Issue letters of credit", "S"], ["Execute every trade", "H"], ["Approve risk limits", "H"]] },
  { id: "R10", person: "Claudia Weber", avatar: "avatars/R10_persona.jpg", thumb: "avatars/thumbs/R10_thumb.jpg", name: "Responsible Sourcing & CBAM Compliance Manager", bu: "Novelis EU · India exporters", group: "Treasury & risk", lever: "Integrity", approver: "Sustainability Head", basis: "New profile",
    one: "Scores supplier risk, chases supplier carbon data and prepares EU carbon-border declarations.",
    today: "Chases certificates by email; watches news for mine and port shocks by hand.",
    agents: [5, 6],
    wf: [["Score supplier risk", "A", 6, 1], ["Watch mines, ports and news", "A", 6], ["Prepare alternate-source plans", "A", 6, 1], ["Collect emission certificates", "A", 5, 1], ["Prepare carbon-border filings", "A", 5, 1], ["Track supplier action plans", "A", 6], ["Onboard suppliers", "S"], ["Report sustainability data", "S"], ["Exclude a supplier", "H"], ["Sign off carbon filings", "H"]] },
  { id: "R11", person: "Arvind Tripathi", avatar: "avatars/R11_persona.jpg", thumb: "avatars/thumbs/R11_thumb.jpg", name: "Smelter Process Engineer", bu: "Aluminium and copper smelters", group: "Plant & mine", lever: "Uptime", approver: "Plant Head", basis: "Reuses P66",
    one: "Runs smelting lines and sets the impurity limits buyers must meet.",
    today: "Translates furnace and potline needs into buying specs informally; spec changes reach buyers late.",
    agents: [2, 8, 5],
    wf: [["Set impurity limits for ore and scrap", "A", 2, 1], ["Check feed blend before charging", "A", 2, 1], ["Plan relining and spares", "A", 8], ["Report power mix for carbon filings", "A", 5], ["Flag abnormal consumption", "A", 8], ["Review supplier quality", "H"], ["Monitor process data", "S"], ["Log shift production", "S"], ["Run the potline/furnace", "H"], ["Physical interventions", "H"]] },
  { id: "R12", person: "Lakshmi Iyer", avatar: "avatars/R12_persona.jpg", thumb: "avatars/thumbs/R12_thumb.jpg", name: "Reliability & Maintenance Engineer", bu: "All plants and mines", group: "Plant & mine", lever: "Uptime", approver: "Plant Head", basis: "Adapted from P20",
    one: "Keeps critical equipment running; decides when to repair or replace.",
    today: "Equipment alerts and spares stock live in different systems; spares are checked after a breakdown.",
    agents: [8, 6, 12],
    wf: [["Turn equipment alerts into spares checks", "A", 8, 1], ["Rank equipment by criticality", "A", 8], ["Agree maintenance scopes", "H"], ["Review contractor performance", "A", 12], ["Compare repair vs replace", "A", 8, 1], ["Check critical-supplier risk", "A", 6], ["Raise work orders", "S"], ["Run reliability models", "S"], ["Execute repairs", "H"], ["Isolate and permit work", "H"]] },
  { id: "R13", person: "Dr. Neha Joshi", avatar: "avatars/R13_persona.jpg", thumb: "avatars/thumbs/R13_thumb.jpg", name: "Assay & Lab Quality Manager", bu: "Dahej copper · smelter labs · coal", group: "Plant & mine", lever: "Integrity", approver: "Plant Head", basis: "Reuses P67",
    one: "Produces the lab results that decide what Hindalco pays for ore and coal.",
    today: "Compares Hindalco's and suppliers' lab results by hand when a cargo is disputed.",
    agents: [12, 2],
    wf: [["Compare our vs supplier lab results", "A", 12, 1], ["Prepare evidence for disputes", "A", 12, 1], ["Check coal heat value claims", "A", 12, 1], ["Track instrument drift", "A", 12], ["Run sample queue", "S"], ["Share results with buyers", "A", 2], ["Record results in lab system", "S"], ["Certify accreditation records", "S"], ["Certify results", "H"], ["Refer to referee lab", "H"]] },
  { id: "R14", person: "Ramesh Mahato", avatar: "avatars/R14_persona.jpg", thumb: "avatars/thumbs/R14_thumb.jpg", name: "Captive Mine Manager", bu: "Coal & bauxite mines", group: "Plant & mine", lever: "Uptime", approver: "Head of Mining", basis: "Adapted from P62 + P59",
    one: "Runs Hindalco's own coal and bauxite mines and their contractors.",
    today: "Mine output and contractor bills are reconciled monthly by hand; buyers learn of shortfalls late.",
    agents: [1, 12, 6],
    wf: [["Share mine output vs plan with buyers", "A", 1], ["Check contractor volume claims", "A", 12, 1], ["Track contractor performance", "A", 12], ["Check contractor safety compliance", "A", 6, 1], ["Plan auction vs captive mix", "A", 1, 1], ["File statutory reports", "S"], ["Run mine planning software", "S"], ["Dispatch fleet", "S"], ["Statutory command of the mine", "H"], ["Blasting and safety decisions", "H"]] },
  { id: "R15", person: "Sanjay Mishra", avatar: "avatars/R15_persona.jpg", thumb: "avatars/thumbs/R15_thumb.jpg", name: "Plant Head (approver)", bu: "Each major plant", group: "Plant & mine", lever: "Uptime", approver: "—", basis: "New profile",
    one: "Owns plant cost and supply continuity; approves transfers, bills and safety holds.",
    today: "Approves dozens of requests a week with partial facts gathered by different teams.",
    agents: [8, 12, 6, 10],
    wf: [["Review spares transfer requests", "A", 8], ["Review bill release recommendations", "A", 12, 1], ["See supply-risk alerts for the plant", "A", 6], ["See inbound delay alerts", "A", 10], ["Review plant cost leaks", "A", 12, 1], ["Daily supply briefing", "A", 10], ["Approval workflow", "S"], ["Plant cost reports", "S"], ["Approve within authority", "H"], ["Make operating trade-offs", "H"]] }
];
window.syncHindalcoPortfolioTotals = function () {
  var V = window.HINDALCO_VALUE;
  if (!V || !V.estate || !V.estate.byPortfolio) return;
  var CR = 1e7;
  var r2 = function (n) { return Math.round((n / CR) * 100) / 100; };
  Object.keys(window.HINDALCO_AGENTS).forEach(function (k) {
    var bp = V.estate.byPortfolio[String(k)];
    var ag = window.HINDALCO_AGENTS[k];
    if (bp) {
      ag.baseCr = r2(bp.total);
      ag.lowCr = r2(bp.low);
      ag.nonProdCr = r2(bp.nonProd);
      ag.prodCr = r2(bp.prod || 0);
      ag.pnlCr = r2(bp.pnl || 0);
      ag.capexCr = r2(bp.capex || 0);
      ag.count = bp.count;
      ag.roles = bp.roles.slice();
    } else {
      ag.baseCr = 0; ag.lowCr = 0; ag.nonProdCr = 0; ag.prodCr = 0;
      ag.pnlCr = 0; ag.capexCr = 0; ag.count = 0; ag.roles = [];
    }
  });
};
window.syncHindalcoPortfolioTotals();
