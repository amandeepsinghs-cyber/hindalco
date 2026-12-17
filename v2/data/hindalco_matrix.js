/* hindalco_matrix.js — adapter: turns the 15 red-teamed role studies
   (data/hindalco_research.js) and the value model (data/hindalco_value_model.js)
   into the exact data shapes the agentic-deck persona map reads:
   ENTERPRISE_MATRIX_DATA, ENTERPRISE_MATRIX_META, PERSONA_REGISTRY, VALUE_LEVERS, liveAgentsFor.
   Domains = Hindalco's three businesses (as Upstream/Midstream/Downstream are in O&G).
   Row value = modelled estimate, ₹ cr a year (base case), to be validated in discovery.
   Cell status follows the agentic deck's friction classes; red ("critical") is capped
   at the two most money-exposed agent steps per role so the board stays readable. */
(function () {
  var RES = window.HINDALCO_RESEARCH || {}, VAL = (window.HINDALCO_VALUE || {}).roles || {};
  var AGP = window.HINDALCO_AGENTS || {};
  var DOM = { novelis: "Novelis", india_copper: "India Copper", india_aluminium: "India Aluminium" };
  var ROLE_DOMAINS = {
    R01: ["novelis", "india_copper", "india_aluminium"], R02: ["india_aluminium"], R03: ["novelis"],
    R04: ["india_copper"], R05: ["india_aluminium", "india_copper", "novelis"], R06: ["india_aluminium", "india_copper"],
    R07: ["india_aluminium", "india_copper", "novelis"], R08: ["india_aluminium", "india_copper", "novelis"],
    R09: ["novelis", "india_copper", "india_aluminium"], R10: ["novelis", "india_aluminium", "india_copper"],
    R11: ["india_aluminium", "india_copper"], R12: ["india_aluminium", "india_copper", "novelis"],
    R13: ["india_copper", "india_aluminium"], R14: ["india_aluminium"], R15: ["india_aluminium", "india_copper", "novelis"]
  };
  var FRICTION_CLASS = {
    judgment: "critical", traceability: "critical", integrity: "critical",
    consistency: "friction", calculation: "friction", computation: "friction", synthesis: "friction",
    assembly: "baseline", physical: "baseline", volume: "baseline", recall: "baseline", waiting: "baseline", execution: "baseline"
  };
  var LEVER_RANK = { Integrity: 0, Recovery: 1, Uptime: 2, Productivity: 3 };
  var cr = function (n) { return Math.round((n / 1e7) * 10) / 10; };
  function fclass(f) { f = String(f || "").toLowerCase().split(/[\/,;]/)[0].trim(); return FRICTION_CLASS[f] || "baseline"; }

  var ids = Object.keys(RES).sort();
  var rows = ids.map(function (id) {
    var r = RES[id], v = VAL[id];
    var doms = ROLE_DOMAINS[id] || ["india_aluminium"];
    var grp = {}; doms.forEach(function (d) { grp[d] = r.group; });
    var split = {}; doms.forEach(function (d) { split[d] = 1 / doms.length; });
    /* pick the two red cells: agent steps with a critical friction, ranked by the
       lever of the agent behind them (Integrity first), then by the agent's ₹. */
    var cand = [];
    r.actions.forEach(function (a, i) {
      if (a.bucket !== "A" || !a.agent) return;
      if (fclass(a.friction) !== "critical") return;
      var ag = r.agents[a.agent - 1] || {}, inr = v && v.agents[a.agent - 1] ? v.agents[a.agent - 1].inr : 0;
      cand.push({ i: i, k: (LEVER_RANK[ag.lever] != null ? LEVER_RANK[ag.lever] : 4) * 1e12 - inr });
    });
    cand.sort(function (x, y) { return x.k - y.k; });
    var red = {}; cand.slice(0, 2).forEach(function (c) { red[c.i] = 1; });

    var acts = r.actions.map(function (a, i) {
      var own = a.bucket === "A" ? "agentic" : a.bucket === "S" ? "system" : "human";
      var ag = a.agent ? r.agents[a.agent - 1] : null;
      var fc = fclass(a.friction);
      var status = own !== "agentic" ? "baseline" : red[i] ? "critical" : (fc === "baseline" ? "baseline" : "friction");
      var prio = own !== "agentic" ? "" : status === "critical" ? "first" : status === "friction" ? "next" : "routine";
      var port = ag && ag.portfolio && AGP[ag.portfolio] ? " · part of the " + AGP[ag.portfolio].n.toLowerCase() : "";
      return {
        code: a.code, name: a.name, decision: a.decision || r.primaryDecision || "D6",
        status: status, prio: prio, friction: a.friction || "",
        scope: r.bu, own: own, coverage: own === "agentic" ? "agent" : own === "human" ? "human" : "open",
        freq: a.freq || "", timeEach: a.timeEach || "",
        today: a.today || "", vuln: own === "agentic" ? (a.failure || "") : "",
        agent: ag ? ag.name + port : "", agentN: own === "agentic" ? a.agent : null, portfolio: ag ? ag.portfolio : null,
        activeLevers: ag && ag.activeLevers ? ag.activeLevers.slice() : [],
        leverCount: ag && ag.activeLevers ? ag.activeLevers.length : 0,
        plug: own === "agentic" ? (a.plug || (ag ? ag.does : "")) : "",
        because: own === "system" ? (a.today || "Hindalco's ERP and existing systems already do this properly — replacing working software is not the point.")
               : own === "human" ? (a.today || "It needs a person's authority, judgement or presence — negotiating, approving, being on site.") : ""
      };
    });
    acts.sort(function (a, b) {
      return ["agentic", "system", "human"].indexOf(a.own) - ["agentic", "system", "human"].indexOf(b.own) ||
        ["first", "next", "routine", ""].indexOf(a.prio) - ["first", "next", "routine", ""].indexOf(b.prio);
    });
    var lv = v ? { Productivity: v.productivity, Uptime: v.uptime, Integrity: v.integrity, Recovery: v.recovery } : {};
    var mainLever = Object.keys(lv).sort(function (a, b) { return lv[b] - lv[a]; })[0] || "";
    var byDecCr = null;
    if (v && v.byDecision) {
      byDecCr = {};
      Object.keys(v.byDecision).forEach(function (dk) { byDecCr[dk] = cr(v.byDecision[dk]); });
    }
    return {
      id: id, num: id.slice(1), name: r.title, person: r.person || "", segment: r.group + " · " + r.bu,
      group: r.group, groupLabel: r.group, domains: doms, primaryDomain: doms[0], crossCutting: doms.length > 1,
      groups: grp, valueSplit: split, monolith: "Hindalco's ERP and existing systems",
      thumb: r.thumb || "", avatar: r.avatar || "", agentCount: r.agents.length, lever: mainLever, approver: r.approver,
      primaryDecision: r.primaryDecision || "D6",
      secondaryDecisions: (r.secondaryDecisions || []).slice(),
      seats: r.seats, seniority: r.seniority,
      cashNote: r.cashNote || null,
      value: v ? {
        total: cr(v.total), human: cr(v.human), asset: cr(v.asset), risk: cr(v.risk), recov: cr(v.recov),
        productivity: cr(v.productivity), uptime: cr(v.uptime), integrity: cr(v.integrity), recovery: cr(v.recovery),
        low: cr(v.low), pnl: cr(v.pnl), capex: cr(v.capex), byDecision: byDecCr, leverCounts: v.leverCounts,
        exact: {
          total: v.total / 1e7, human: v.human / 1e7, asset: v.asset / 1e7, risk: v.risk / 1e7, recov: v.recov / 1e7,
          low: v.low / 1e7, pnl: v.pnl / 1e7, capex: v.capex / 1e7
        }
      } : null,
      actions: acts
    };
  });
  window.ENTERPRISE_MATRIX_DATA = rows;
  window.ENTERPRISE_MATRIX_META = { prioLabel: { first: "Critical — ours to build; a slip costs money", next: "Friction — ours to build; arithmetic or checking", routine: "Routine — ours to build" } };
  var GROUPS = window.HINDALCO_GROUPS || [];
  window.PERSONA_REGISTRY = {
    domains: DOM, domainOrder: ["novelis", "india_copper", "india_aluminium"],
    groupOrder: { novelis: GROUPS, india_copper: GROUPS, india_aluminium: GROUPS }
  };
  window.VALUE_LEVERS = {
    order: ["productivity", "uptime", "integrity", "recovery"],
    productivity: { label: "Process efficiency", counts: "Shorter source-to-pay cycle times and fewer manual touches, so buyers spend their time on judgement", metric: "Cost to serve" },
    uptime: { label: "Supply assurance", counts: "Coal, ore, scrap and critical spares arrive on time and in full, so smelters, mills and mines never stop for supply", metric: "Plant hours on the critical path" },
    integrity: { label: "Leakage & compliance", counts: "Pay exactly what the contract says: overbilling, wrong settlements, scope gaps and carbon penalties caught before money leaves", metric: "Leakage and audit findings" },
    recovery: { label: "Cost reduction", counts: "Lower total cost of ownership: better timing, mix, should-cost and landed cost on metal, ore, coal and freight", metric: "Margin per tonne bought" }
  };
  window.liveAgentsFor = function () { return []; };
})();
