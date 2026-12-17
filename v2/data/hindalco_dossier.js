/* hindalco_dossier.js — adapter for pages/11a_role_profile.html (a port of the agentic
   deck's persona dossier). Builds the shapes the dossier reads:
     PERSONA_INDEX, PERSONA_DETAIL, PERSONA_REGISTRY, PERSONA_GROUPS, VALUE_LEVERS, liveAgentsFor
   from the two files the persona map also reads, so the two pages cannot disagree:
     window.HINDALCO_RESEARCH  (data/hindalco_research.js)  — the 15 red-teamed role studies:
                                15 workflows, the role's own 6–7 agents, day in the life,
                                stops, not-building, open questions, sources
     window.HINDALCO_VALUE     (data/hindalco_value_model.js) — every ₹ (base case shown,
                                low case in a note), read live, never re-derived here.
   window.HINDALCO_AGENTS (data/hindalco_roles.js) is used only for the "part of the …"
   note that ties a role agent to one of the twelve portfolio agents.

   NAMES & PORTRAITS: composite personas, not employees (see hindalco_roles.js).
   MONEY: every ₹ is a modelled estimate, to be validated in discovery. Never "savings".
   Working-capital / cash notes are carried as cash and never added to a lever. */
(function () {
  "use strict";
  var RES = window.HINDALCO_RESEARCH || {};
  var HV  = window.HINDALCO_VALUE || { roles: {}, model: {}, decisions: {} };
  var VAL = HV.roles || {};
  var VM  = HV.model || {};
  var DEC = window.HINDALCO_DECISIONS || HV.decisions || {};
  var AGP = window.HINDALCO_AGENTS || {};

  /* ── Businesses (tabs) — same split as data/hindalco_matrix.js ─────────── */
  var DOM = { novelis: "Novelis", india_copper: "India Copper", india_aluminium: "India Aluminium" };
  var ROLE_DOMAINS = {
    R01: ["novelis", "india_copper", "india_aluminium"], R02: ["india_aluminium"], R03: ["novelis"],
    R04: ["india_copper"], R05: ["india_aluminium", "india_copper", "novelis"], R06: ["india_aluminium", "india_copper"],
    R07: ["india_aluminium", "india_copper", "novelis"], R08: ["india_aluminium", "india_copper", "novelis"],
    R09: ["novelis", "india_copper", "india_aluminium"], R10: ["novelis", "india_aluminium", "india_copper"],
    R11: ["india_aluminium", "india_copper"], R12: ["india_aluminium", "india_copper", "novelis"],
    R13: ["india_copper", "india_aluminium"], R14: ["india_aluminium"], R15: ["india_aluminium", "india_copper", "novelis"]
  };

  /* Scene titles for the day in the life (the scene text itself comes from the research). */
  var DAY_TITLE = {
    R01: "Comparing five bids for a plant-wide maintenance services contract",
    R02: "Preparing tomorrow's coal auction bids",
    R03: "Choosing this week's scrap buys for a European recycling plant",
    R04: "Settling a copper ore cargo that landed six weeks ago",
    R05: "Levelling bids for a smelter package before the Capex Committee",
    R06: "Month-end: forty contractor bills to certify by Friday",
    R07: "An urgent request for a gearbox bearing",
    R08: "A concentrate ship running late at Dahej",
    R09: "A ship delay that moves the pricing month",
    R10: "Quarter-end EU carbon-border filing",
    R11: "A new arsenic limit for the copper smelter",
    R12: "A vibration alert on a critical pump",
    R13: "Two labs disagree on a copper cargo",
    R14: "Monthly contractor bill for overburden removal",
    R15: "The morning approvals queue"
  };

  /* ── Text hygiene: no non-Google software vendor names, no raw .js/.md paths ── */
  function clean(s) {
    return String(s == null ? "" : s)
      .replace(/\bCoupa Supplier Portal\b/gi, "Supplier portal")
      .replace(/\b(?:SAP\s+Ariba|SAP\s+S\/4HANA|SAP\s+ERP|Ariba|Coupa|Ivalua|Jaggaer|GEP\s+SMART)\b/gi, "procurement platform")
      .replace(/\b[A-Za-z0-9_/-]+\.(?:js|md)\b/g, "research note")
      .replace(/\bEstate file\b/g, "Value-estate note")
      .replace(/\s+/g, " ").trim();
  }
  function sourceOk(s) { return !/\.(js|md)\b/.test(s); }

  /* Headline without its draft ₹ sentences: the research drafts were written at the
     low case, so a ₹ in the prose would contradict the base-case figures on the page. */
  function stripMoney(s) {
    var parts = String(s || "").split(/(?<=[.!?])\s+(?=[A-Z"(])/);
    return parts.filter(function (x) { return x.indexOf("\u20B9") < 0; }).join(" ").replace(/\s+/g, " ").trim();
  }

  function initials(n) {
    return String(n || "").replace(/^Dr\.?\s+/i, "").replace(/[^A-Za-z ]/g, "").split(" ")
      .filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase();
  }
  var BUCKET = { A: "B1", S: "B2", H: "B3" };
  var GROUPS = window.HINDALCO_GROUPS || [];
  function num(x, d) { x = Number(x); return isFinite(x) ? x : (d || 0); }
  function two(n) { return (n < 10 ? "0" : "") + n; }

  function decider(r) {
    return (!r.approver || r.approver === "\u2014") ? String(r.person || "").split(" ")[0] + " (the Plant Head)" : "the " + r.approver;
  }

  var INDEX = [], DETAIL = (window.PERSONA_DETAIL = window.PERSONA_DETAIL || {}), REGP = {};

  Object.keys(RES).sort().forEach(function (id) {
    var r = RES[id], v = VAL[id] || null;
    var doms = ROLE_DOMAINS[id] || ["india_aluminium"];
    var groups = {}, split = {};
    doms.forEach(function (d) { groups[d] = r.group; split[d] = 1 / doms.length; });
    var avatar = r.avatar ? "../personas/" + r.avatar : "";
    var thumb = r.thumb ? "../personas/" + r.thumb : avatar;
    var first = String(r.person || "").replace(/^Dr\.?\s+/i, "Dr. ").split(" ")[0] === "Dr."
      ? String(r.person).split(" ").slice(0, 2).join(" ") : String(r.person || "").split(" ")[0];

    /* Hours each agent returns a year, and the Productivity agents' shares of them —
       the same split the value model uses to share the role's Productivity ₹. */
    var agHours = (r.agents || []).map(function (ag) { return Math.max(0, num(ag.occPerYear) * (num(ag.hBefore) - num(ag.hAfter))); });
    var allH = agHours.reduce(function (s, h) { return s + h; }, 0);

    var agents = (r.agents || []).map(function (ag, i) {
      var n = i + 1, va = (v && v.agents[i]) || {
        inr: 0, lowInr: 0, prod: 0, pnl: 0, capex: 0,
        levers: { productivity: 0, uptime: 0, integrity: 0, recovery: 0 },
        lowLevers: { productivity: 0, uptime: 0, integrity: 0, recovery: 0 },
        leverDetails: {}, activeLevers: [], leverCount: 0
      };
      var port = ag.portfolio && AGP[ag.portfolio] ? AGP[ag.portfolio] : null;
      var dec = va.decision || ag.decision || r.primaryDecision || "D6";
      var isCapex = !!(va.isCapex || ag.capex || num(va.capex) > 0);
      var srcStr = clean(va.source || "");
      var baseFormula = clean(va.how || "");
      var lowFormula = clean(va.lowHow || "");
      var defersTo = va.defersTo || null;
      var cashNote = (va.cashNote || ag.cashNote) ? clean(va.cashNote || ag.cashNote) : "";
      var activeLevers = Array.isArray(va.activeLevers) && va.activeLevers.length
        ? va.activeLevers.slice()
        : (Array.isArray(ag.activeLevers) ? ag.activeLevers.slice() : [ag.lever || "Productivity"]);
      var leverDetails = {};
      var rawLD = va.leverDetails || ag.levers || {};
      Object.keys(rawLD).forEach(function (lk) {
        var e = rawLD[lk];
        if (!e) return;
        leverDetails[lk] = {
          base_cr: num(e.base_cr), low_cr: num(e.low_cr),
          capexBase_cr: num(e.capexBase_cr), capexLow_cr: num(e.capexLow_cr),
          subPool: e.subPool || null,
          baseFormula: clean(e.baseFormula || ""), lowFormula: clean(e.lowFormula || ""),
          source: clean(e.source || "")
        };
      });
      return {
        n: n, agentId: "HIN-" + id + "-A" + two(n),
        name: ag.name, lever: ag.lever,
        activeLevers: activeLevers,
        leverCount: activeLevers.length,
        levers: va.levers || { productivity: 0, uptime: 0, integrity: 0, recovery: 0 },
        lowLevers: va.lowLevers || { productivity: 0, uptime: 0, integrity: 0, recovery: 0 },
        leverDetails: leverDetails,
        decision: dec,
        subPool: va.subPool || ag.subPool || null,
        isCapex: isCapex,
        portfolio: port ? { n: ag.portfolio, name: port.n, wave: port.wave } : null,
        portfolioNote: port ? "Part of the " + port.n.toLowerCase() : "",
        oneLine: clean(ag.line), frictionSolved: "",
        reads: clean(ag.reads), does: clean(ag.does), returns: clean(ag.returns),
        stopsAt: clean(ag.stopsAt) + (/[.;]$/.test(ag.stopsAt || "") ? "" : ".") +
                 " For " + first + ", the call sits with " + decider(r) + "; every step is logged.",
        failureModes: "",
        unit: String(ag.unit || "").replace(/^One\b/, "one"), occPerYear: num(ag.occPerYear), hBefore: num(ag.hBefore), hAfter: num(ag.hAfter),
        hoursYear: agHours[i], hoursPct: allH ? agHours[i] / allH : 0,
        workflows: (r.actions || []).filter(function (a) { return a.bucket === "A" && a.agent === n; })
          .map(function (a) { return clean(a.name); }),
        value: {
          inr: num(va.inr), lowInr: num(va.lowInr), prod: num(va.prod),
          pnl: num(va.pnl), capex: num(va.capex),
          levers: va.levers || { productivity: 0, uptime: 0, integrity: 0, recovery: 0 },
          lowLevers: va.lowLevers || { productivity: 0, uptime: 0, integrity: 0, recovery: 0 },
          leverDetails: leverDetails,
          activeLevers: activeLevers,
          leverCount: activeLevers.length,
          base_cr: Math.round((num(va.inr) / 1e7) * 100) / 100,
          low_cr: Math.round((num(va.lowInr) / 1e7) * 100) / 100,
          baseFormula: baseFormula, lowFormula: lowFormula,
          how: baseFormula, lowHow: lowFormula,
          source: srcStr, sources: srcStr ? [srcStr] : [],
          defersTo: defersTo, isCapex: isCapex, subPool: va.subPool || ag.subPool || null,
          cashNote: cashNote, cashMemo: ag.cashMemo || null
        }
      };
    });

    /* Role lever = the lever carrying the most ₹, exactly as the persona map picks it. */
    var lv = v ? { Productivity: v.productivity, Uptime: v.uptime, Integrity: v.integrity, Recovery: v.recovery } : {};
    var mainLever = Object.keys(lv).sort(function (a, b) { return lv[b] - lv[a]; })[0] || "";
    var topAgent = agents.slice().sort(function (a, b) { return b.value.inr - a.value.inr; })[0];

    var actions = (r.actions || []).map(function (a) {
      var ag = a.agent ? agents[a.agent - 1] : null;
      return {
        code: a.code, action: clean(a.name), decision: a.decision || r.primaryDecision || "D6",
        bucket: BUCKET[a.bucket] || "B3", crit: !!a.crit,
        freq: a.freq || "", timeEach: a.timeEach || "", friction: a.friction || "",
        agentRef: a.bucket === "A" && ag ? ag.n : null,
        agentName: a.bucket === "A" && ag ? ag.name : "",
        inSquad: true,
        today: clean(a.today), failureMode: clean(a.failure), plug: clean(a.plug)
      };
    });

    var segLong = r.group + " \u2014 " + r.bu;
    var pDec = r.primaryDecision || "D6";
    var base = {
      id: id, title: r.title, person: r.person, segment: r.group, segmentLong: segLong,
      aliases: [r.bu, r.titleWas || ""].filter(Boolean), avatar: avatar, thumb: thumb, initials: initials(r.person),
      agentFocus: topAgent ? topAgent.name : "",
      primaryDecision: pDec,
      secondaryDecisions: (r.secondaryDecisions || []).slice(),
      decisionMeta: DEC[pDec] || null,
      domains: doms, primaryDomain: doms[0], crossCutting: doms.length > 1,
      groups: groups, valueSplit: split, agentCount: agents.length,
      agentNames: agents.map(function (a) { return a.name; }).concat(agents.map(function (a) { return a.agentId; })),
      lever: mainLever, approver: r.approver, bu: r.bu
    };
    INDEX.push(base);
    REGP[id] = { domains: doms, primaryDomain: doms[0], crossCutting: doms.length > 1, groups: groups, valueSplit: split };

    var d = {};
    for (var k in base) d[k] = base[k];
    d.role = {
      oneLine: clean(r.one),
      whyItMatters: clean(stripMoney(r.headline)) || clean(r.today),
      notOwned: (r.stops || []).map(function (x) { return { task: clean(x.decision), owner: clean(x.owner) }; })
    };
    d.today = clean(r.today);
    d.actions = actions;
    d.agents = agents;
    d.day = { title: DAY_TITLE[id] || "A day in the role", today: [clean(r.dayToday)], agent: [clean(r.dayWithAgents)] };
    d.notBuilding = (r.notBuilding || []).map(clean);
    d.openQs = (r.openQs || []).map(clean);
    d.sources = (r.sources || []).filter(sourceOk).map(clean);
    d.line = "";
    d.decider = decider(r);
    d.first = first;
    d.valueModel = v ? {
      total: v.total, human: v.human, asset: v.asset, risk: v.risk, recov: v.recov, low: v.low,
      productivity: v.productivity, uptime: v.uptime, integrity: v.integrity, recovery: v.recovery,
      pnl: v.pnl, capex: v.capex, byDecision: v.byDecision || null, leverCounts: v.leverCounts || null,
      seats: v.seats, seniority: v.seniority, savedPerSeat: v.savedPerSeat,
      hoursPerSeat: v.hoursPerSeat, hours: v.hours, reduction: v.reduction, scenario: v.scenario,
      touchedBefore: num((r.prod || {}).touchedBefore), touchedAfter: num((r.prod || {}).touchedAfter),
      seatsBasis: clean(r.seatsBasis), cashNote: r.cashNote ? clean(r.cashNote) : "",
      rate: num(VM.rate, 2222), label: VM.label || "Modelled estimate, to be validated in discovery"
    } : null;
    d.governingStandards = "";
    d.citations = d.sources;
    d.provenance = "Built from Hindalco's FY26 Integrated Annual Report, Novelis' FY26 annual report, FY27 earnings calls and presentations, and our red-teamed role research. Every \u20B9 is a modelled estimate, to be validated in discovery. Names and photos are illustrative.";
    DETAIL[id] = d;
  });

  window.PERSONA_INDEX = INDEX;
  window.PERSONA_REGISTRY = {
    domains: DOM, domainOrder: ["novelis", "india_copper", "india_aluminium"],
    groupOrder: { novelis: GROUPS, india_copper: GROUPS, india_aluminium: GROUPS },
    personas: REGP
  };
  window.PERSONA_GROUPS = GROUPS;
  /* Same lever wording as data/hindalco_matrix.js (the persona map). */
  window.VALUE_LEVERS = {
    order: ["productivity", "uptime", "integrity", "recovery"],
    productivity: { label: "Process efficiency", counts: "Shorter source-to-pay cycle times and fewer manual touches, so buyers spend their time on judgement", metric: "Cost to serve" },
    uptime: { label: "Supply assurance", counts: "Coal, ore, scrap and critical spares arrive on time and in full, so smelters, mills and mines never stop for supply", metric: "Plant hours on the critical path" },
    integrity: { label: "Leakage & compliance", counts: "Pay exactly what the contract says: overbilling, wrong settlements, scope gaps and carbon penalties caught before money leaves", metric: "Leakage and audit findings" },
    recovery: { label: "Cost reduction", counts: "Lower total cost of ownership: better timing, mix, should-cost and landed cost on metal, ore, coal and freight", metric: "Margin per tonne bought" }
  };
  /* Live-agents hook: none built for Hindalco yet. Add entries here when one is. */
  window.LIVE_AGENTS = window.LIVE_AGENTS || [];
  window.liveAgentsFor = function (id) {
    return (window.LIVE_AGENTS || []).filter(function (a) { return (a.personas || []).indexOf(id) >= 0; });
  };
})();
