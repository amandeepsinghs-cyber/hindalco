/* ─────────────────────────────────────────────────────────────────────────
   hindalco_value_model.js — every ₹ on the Hindalco value map, and the dials
   behind it. Reads window.HINDALCO_RESEARCH (the 15 audited Wave 2 role
   studies, data/hindalco_research.js), built on the Six-Decision (D1–D6)
   spine and reconciled to page 03's 1% sensitivity (₹2,352 cr on ₹2,35,198 cr).

   WAVE 2 MULTI-LEVER MODEL (symmetric 4-lever accounting):
     Every agent is evaluated symmetrically across all 4 orthogonal levers:
       1. Productivity — capacity freed (not cash), Low = Base, booked on
          every agent's genuine desk-hours freed (zero prodShare scaling).
       2. Uptime       — avoided unplanned critical-path plant stops (U1a–U4b).
       3. Integrity    — avoided overpayment / leakage / CBAM penalties / Capex.
       4. Recovery     — incremental metal yield, scrap-mix, or tariff/freight margin.
     Cash memos (working capital & LC/SCF spread) sit strictly outside totals.

   EVERYTHING HERE IS A MODELLED ESTIMATE, TO BE VALIDATED IN DISCOVERY.
   Never "savings".

   Override from the console before render:
     window.VALUE_MODEL = { scenario: "low" };
   ───────────────────────────────────────────────────────────────────────── */
(function (w) {
  "use strict";
  var VM = w.VALUE_MODEL = Object.assign({
    rate: 2222,            // ₹ per loaded hour = ₹40,00,000 ÷ 1,800 h
    yearHours: 1800,
    spend_cr: 235198,      // FY26 bought from others (IAR p.546)
    onePct_cr: 2352,       // 1% sensitivity on ₹2,35,198 cr
    ebitda_cr: 38097,      // FY26 consolidated EBITDA (IAR p.546)
    scenario: "base",
    label: "Modelled estimate, to be validated in discovery"
  }, w.VALUE_MODEL || {});

  var DECISIONS = w.HINDALCO_DECISIONS = {
    order: ["D1", "D2", "D3", "D4", "D5", "D6"],
    D1: { id: "D1", num: "01", name: "Purchasing & timing",        short: "Purchasing & timing",    stage: "Upstream (pre-invoice)", pool: "₹1.90L cr materials" },
    D2: { id: "D2", num: "02", name: "Hedging & price risk",       short: "Hedging & price risk",   stage: "Upstream (pre-invoice)", pool: "₹2,088 cr hedge loss · LMP/tariffs" },
    D3: { id: "D3", num: "03", name: "Supplier risk & carbon",     short: "Supplier risk & carbon", stage: "Upstream (pre-invoice)", pool: "26,881 suppliers · 10 EU plants" },
    D4: { id: "D4", num: "04", name: "Sourcing, projects & spares",short: "Sourcing & capex",       stage: "Upstream (pre-invoice)", pool: "~$10B capex · ₹27k cr MRO/services" },
    D5: { id: "D5", num: "05", name: "Logistics & working capital",short: "Logistics & stock",      stage: "Upstream (pre-invoice)", pool: "₹6,217 cr freight · ₹75,517 cr stock" },
    D6: { id: "D6", num: "06", name: "Contract & bill execution",  short: "Contract & bill check",  stage: "Post-invoice execution", pool: "₹54,214 cr Cu · 40,765 workers" }
  };

  var LEVER_KEYS = ["productivity", "uptime", "integrity", "recovery"];
  var RES = w.HINDALCO_RESEARCH || {};
  var CR = 1e7;

  function num(x, d) { x = Number(x); return isFinite(x) ? x : (d || 0); }

  function emptyDecMap() {
    var m = {};
    DECISIONS.order.forEach(function (d) { m[d] = 0; });
    return m;
  }

  function evalAgentLevers(ag, sen, scen) {
    var isLow = scen === "low";
    var raw = ag.levers || {};
    var vals = { productivity: 0, uptime: 0, integrity: 0, recovery: 0 };
    var capex = 0;
    var formulas = [], nonProdFormulas = [], sources = [];

    LEVER_KEYS.forEach(function (k) {
      var entry = raw[k];
      if (!entry) return;
      var crVal = isLow ? num(entry.low_cr) : num(entry.base_cr);
      var inr = crVal * CR;
      vals[k] = inr;
      var capCr = isLow ? num(entry.capexLow_cr) : num(entry.capexBase_cr);
      capex += capCr * CR;
      var fStr = (isLow ? entry.lowFormula : entry.baseFormula) || entry.baseFormula || entry.lowFormula || "";
      if (fStr) {
        var tag = k.charAt(0).toUpperCase() + k.slice(1);
        var labelled = entry.subPool && entry.subPool !== "SG&A capacity" ? (tag + " (" + entry.subPool + "): " + fStr) : (tag + ": " + fStr);
        formulas.push(labelled);
        if (k !== "productivity") nonProdFormulas.push(labelled);
      }
      if (entry.source && sources.indexOf(entry.source) < 0) sources.push(entry.source);
    });

    // Fallback if a Productivity-only agent has no explicit levers.productivity entry
    if (!raw.productivity && (!ag.activeLevers || ag.activeLevers.indexOf("Productivity") >= 0)) {
      var h = Math.max(0, num(ag.occPerYear) * (num(ag.hBefore) - num(ag.hAfter)));
      vals.productivity = h * VM.rate * sen;
    }

    var inr = vals.productivity + vals.uptime + vals.integrity + vals.recovery;
    var pnl = Math.max(0, inr - capex);
    var how = nonProdFormulas.length ? nonProdFormulas.join(" · ") : formulas.join(" · ");
    return {
      inr: inr, pnl: pnl, capex: capex, levers: vals,
      how: how, source: sources.join("; ")
    };
  }

  function roleValue(r, scen) {
    scen = scen || VM.scenario;
    var p = r.prod || {}, seats = num(r.seats), sen = num(r.seniority, 1);
    var b = num(p.touchedBefore), a = num(p.touchedAfter);
    var reduction = b ? Math.max(0, (b - a) / b) : 0;
    var savedPerSeat = num(p.savedPerSeat, Math.max(0, b - a));
    var hours = seats * savedPerSeat;

    var lev = { productivity: 0, uptime: 0, integrity: 0, recovery: 0 };
    var lowLev = { productivity: 0, uptime: 0, integrity: 0, recovery: 0 };
    var byDec = emptyDecMap(), byDecNonProd = emptyDecMap();
    var pnl = 0, capex = 0, lowPnl = 0, lowCapex = 0;
    var lc = { l1: 0, l2: 0, l3: 0, l4: 0 };

    var agents = (r.agents || []).map(function (ag) {
      var cur = evalAgentLevers(ag, sen, scen);
      var lo  = evalAgentLevers(ag, sen, "low");

      LEVER_KEYS.forEach(function (k) {
        lev[k] += cur.levers[k];
        lowLev[k] += lo.levers[k];
      });
      pnl += cur.pnl; capex += cur.capex;
      lowPnl += lo.pnl; lowCapex += lo.capex;

      var dec = ag.decision || r.primaryDecision || "D6";
      var nonProd = cur.inr - cur.levers.productivity;
      if (dec in byDec) {
        byDec[dec] += cur.inr;
        byDecNonProd[dec] += nonProd;
      }

      var actLevs = Array.isArray(ag.activeLevers) ? ag.activeLevers.slice() : [ag.lever || "Productivity"];
      var lCount = actLevs.length;
      if (lCount >= 1 && lCount <= 4) lc["l" + lCount]++;

      return {
        inr: cur.inr,
        lowInr: lo.inr,
        prod: cur.levers.productivity,
        pnl: cur.pnl,
        capex: cur.capex,
        lowPnl: lo.pnl,
        lowCapex: lo.capex,
        levers: cur.levers,
        lowLevers: lo.levers,
        leverDetails: ag.levers || {},
        activeLevers: actLevs,
        leverCount: lCount,
        lever: ag.lever || "Productivity",
        decision: dec,
        subPool: ag.subPool || null,
        isCapex: !!(ag.capex || cur.capex > 0),
        how: cur.how,
        lowHow: lo.how,
        source: cur.source,
        defersTo: null,
        cashNote: ag.cashNote || null,
        cashMemo: ag.cashMemo || null
      };
    });

    var total = lev.productivity + lev.uptime + lev.integrity + lev.recovery;
    var lowTotal = lowLev.productivity + lowLev.uptime + lowLev.integrity + lowLev.recovery;
    return {
      total: total,
      low: lowTotal,
      lowTotal: lowTotal,
      // Canonical Wave 2 lever names
      productivity: lev.productivity,
      uptime: lev.uptime,
      integrity: lev.integrity,
      recovery: lev.recovery,
      // Legacy aliases preserved for existing deck pages
      human: lev.productivity,
      asset: lev.uptime,
      risk: lev.integrity,
      recov: lev.recovery,
      pnl: pnl,
      capex: capex,
      lowPnl: lowPnl,
      lowCapex: lowCapex,
      byDecision: byDec,
      byDecisionNonProd: byDecNonProd,
      leverCounts: lc,
      seats: seats,
      seniority: sen,
      reduction: reduction,
      hours: hours,
      hoursPerSeat: savedPerSeat,
      savedPerSeat: savedPerSeat,
      agents: agents,
      scenario: scen
    };
  }

  function compute(scen) {
    scen = scen || VM.scenario;
    var out = {};
    var estate = {
      total: 0, low: 0, lowTotal: 0,
      pnl: 0, capex: 0, lowPnl: 0, lowCapex: 0,
      productivity: 0, uptime: 0, integrity: 0, recovery: 0,
      lowProductivity: 0, lowUptime: 0, lowIntegrity: 0, lowRecovery: 0,
      human: 0, asset: 0, risk: 0, recov: 0,
      leverCounts: { l1: 0, l2: 0, l3: 0, l4: 0 },
      spend_cr: VM.spend_cr, onePct_cr: VM.onePct_cr,
      byDecision: {}, byPortfolio: {}
    };
    DECISIONS.order.forEach(function (d) {
      estate.byDecision[d] = {
        id: d, total: 0, nonProd: 0, prod: 0,
        low: 0, lowNonProd: 0, lowProd: 0,
        pnl: 0, capex: 0, lowPnl: 0, lowCapex: 0,
        actions: 0, agents: 0
      };
    });

    Object.keys(RES).sort().forEach(function (id) {
      var r = RES[id];
      var v = roleValue(r, scen), l = roleValue(r, "low");
      v.low = l.total;
      v.lowTotal = l.total;
      out[id] = v;

      estate.total += v.total;
      estate.low += l.total;
      estate.lowTotal += l.total;
      estate.pnl += v.pnl;
      estate.capex += v.capex;
      estate.lowPnl += l.pnl;
      estate.lowCapex += l.capex;

      estate.productivity += v.productivity;
      estate.uptime += v.uptime;
      estate.integrity += v.integrity;
      estate.recovery += v.recovery;
      estate.human += v.productivity;
      estate.asset += v.uptime;
      estate.risk += v.integrity;
      estate.recov += v.recovery;

      estate.lowProductivity += l.productivity;
      estate.lowUptime += l.uptime;
      estate.lowIntegrity += l.integrity;
      estate.lowRecovery += l.recovery;

      ["l1", "l2", "l3", "l4"].forEach(function (k) { estate.leverCounts[k] += v.leverCounts[k]; });

      (r.actions || []).forEach(function (a) {
        var d = a.decision || r.primaryDecision || "D6";
        if (estate.byDecision[d]) estate.byDecision[d].actions++;
      });

      (r.agents || []).forEach(function (ag, i) {
        var av = v.agents[i], al = l.agents[i];
        var d = av.decision;
        if (estate.byDecision[d]) {
          var bd = estate.byDecision[d];
          bd.agents++;
          bd.total += av.inr;
          bd.prod += av.prod;
          bd.nonProd += (av.inr - av.prod);
          bd.low += al.inr;
          bd.lowProd += al.prod;
          bd.lowNonProd += (al.inr - al.prod);
          bd.pnl += av.pnl;
          bd.capex += av.capex;
          bd.lowPnl += al.pnl;
          bd.lowCapex += al.capex;
        }
        var pk = ag.portfolio ? String(ag.portfolio) : "role-specific";
        if (!estate.byPortfolio[pk]) {
          estate.byPortfolio[pk] = { total: 0, low: 0, nonProd: 0, prod: 0, pnl: 0, capex: 0, count: 0, roles: [] };
        }
        var bp = estate.byPortfolio[pk];
        bp.total += av.inr;
        bp.low += al.inr;
        bp.prod += av.prod;
        bp.nonProd += (av.inr - av.prod);
        bp.pnl += av.pnl;
        bp.capex += av.capex;
        bp.count++;
        if (bp.roles.indexOf(id) < 0) bp.roles.push(id);
      });
    });

    estate.pctOfSpend = (estate.total / CR) / VM.spend_cr * 100;
    estate.pctOfOnePct = (estate.total / CR) / VM.onePct_cr * 100;
    estate.lowPctOfOnePct = (estate.low / CR) / VM.onePct_cr * 100;
    estate.upstreamShare = (function () {
      var up = 0, all = 0;
      DECISIONS.order.forEach(function (d) {
        var np = estate.byDecision[d].nonProd;
        all += np;
        if (d !== "D6") up += np;
      });
      return all ? up / all * 100 : 0;
    })();
    estate.lowUpstreamShare = (function () {
      var up = 0, all = 0;
      DECISIONS.order.forEach(function (d) {
        var np = estate.byDecision[d].lowNonProd;
        all += np;
        if (d !== "D6") up += np;
      });
      return all ? up / all * 100 : 0;
    })();

    return {
      roles: out, estate: estate, model: VM, decisions: DECISIONS,
      roleValue: roleValue, compute: compute,
      cr: function (n) { return Math.round((n / CR) * 10) / 10; },
      crExact: function (n) { return n / CR; },
      crInt: function (n) { return Math.round(n / CR); },
      fmtCr: function (n) { return "\u20B9" + Math.round(n / CR).toLocaleString("en-IN") + " cr"; },
      fmtCr1: function (n) { return "\u20B9" + (Math.round((n / CR) * 10) / 10).toLocaleString("en-IN", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " cr"; }
    };
  }

  w.HINDALCO_VALUE = compute(VM.scenario);
  w.HINDALCO_VALUE_LOW = compute("low");
  if (typeof w.syncHindalcoPortfolioTotals === "function") w.syncHindalcoPortfolioTotals();
})(typeof window !== "undefined" ? window : global.window);
