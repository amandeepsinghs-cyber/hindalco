/* deck.js — single source of truth for the merged Hindalco deck.
   Every page includes this file. It injects the O&G-style header bar and floating
   dock, sets Prev/Next, the stage title and the page counter from DECK below,
   and handles keyboard (←/→, T theme, N notes). Reorder the deck here only. */
(function () {
  var DECK = [
    { f: "01_cover.html",          t: "COVER",                    act: "I · WHY THE SUPPLY CHAIN" },
    { f: "02_value_levers.html",   t: "HOW AI CREATES VALUE",     act: "I · WHY THE SUPPLY CHAIN" },
    { f: "03_money_flow.html",     t: "WHERE THE MONEY GOES",     act: "I · WHY THE SUPPLY CHAIN" },
    { f: "04_growth_cost.html",    t: "GROWTH VS INPUT COST",     act: "I · WHY THE SUPPLY CHAIN" },
    { f: "05_three_businesses.html", t: "THREE BUSINESSES",       act: "I · WHY THE SUPPLY CHAIN" },
    { f: "05b_value_chain.html",   t: "SAVINGS IN EVERY AREA",    act: "II · WHERE VALUE LEAKS" },
    { f: "06_six_decisions.html",  t: "AGENT EXAMPLES",           act: "II · WHERE VALUE LEAKS" },
    { f: "09_demo.html",           t: "ONE AGENT, ONE DECISION",  act: "III · WHAT AN AGENT IS" },
    { f: "10_one_to_many.html",    t: "ONE AGENT TO MANY",        act: "IV · THE WORKFORCE" },
    { f: "11_persona_map.html",    t: "ROLES & WORKFLOWS",        act: "IV · THE WORKFORCE" },
    { f: "13_build.html",          t: "HOW AGENTS ARE BUILT",     act: "V · BUILD & GOVERN" },
    { f: "14_architecture.html",   t: "ARCHITECTURE",             act: "V · BUILD & GOVERN" },
    { f: "17b_resilience.html",    t: "STRUCTURAL RESILIENCE",    act: "V · BUILD & GOVERN" },
    { f: "18_why_google.html",     t: "WHY GOOGLE CLOUD",         act: "V · BUILD & GOVERN" },
    { f: "19b_engagement_v2.html", t: "TRANSFORMATION ROADMAP", act: "VI · THE ASK" },
    { f: "20b_ask_v2.html",        t: "THE ASK",                  act: "VI · THE ASK" }
  ];
  var APPX = [
    { f: "a0_appendix.html",       t: "APPENDIX" },
    { f: "08_what_an_agent_does.html", t: "A1 · WHAT AN AGENT DOES" },
    { f: "15_models.html",         t: "A2 · MODEL ORCHESTRATION" },
    { f: "16_govern.html",         t: "A3 · GOVERNANCE" },
    { f: "17_surface.html",        t: "A4 · WHERE PEOPLE MEET THE AGENT" },
    { f: "18c_priorities_v2.html", t: "A5 · WHICH AGENTS FIRST" },
    { f: "a1_industry_sources.html", t: "A6 · INDUSTRY SOURCES" },
    { f: "a2_hindalco_reference.html", t: "A7 · HINDALCO REFERENCE" },
    { f: "a3_six_domain_evidence.html", t: "A8 · SIX-DOMAIN EVIDENCE" },
    { f: "a4_macro.html",          t: "A9 · MACRO" },
    { f: "a5_how_numbers_built.html", t: "A10 · HOW THE NUMBERS ARE BUILT" },
    { f: "a6_agent_catalogue.html", t: "A11 · AGENT CATALOGUE" },
    { f: "a7_plant_floor.html",    t: "A12 · PLANT FLOOR NEXT" },
    { f: "18b_priorities.html",    t: "A13 · TWELVE AGENTS RANKED (DETAIL)" },
    { f: "11b_value_proof.html",   t: "A14 · FIND · BUILD · PROVE" },
    { f: "19_100_days.html",       t: "A15 · 100 DAYS TO PROOF (DETAIL)" },
    { f: "20_ask.html",            t: "A16 · THE ASK (DETAIL)" },
    { f: "a8_three_businesses_detail.html", t: "A17 · THREE BUSINESSES (DETAIL)" },
    { f: "07_seams.html",          t: "A18 · GAPS BETWEEN SYSTEMS" }
  ];
  var ARCH = [];
  /* Drill-downs: not in the Prev/Next chain, but get the chrome. */
  var DRILL = [{ f: "11a_role_profile.html", t: "ROLE PROFILE", back: "11_persona_map.html" }];

  window.HINDALCO_DECK = { main: DECK, appendix: APPX, archive: ARCH, drill: DRILL };

  var file = (location.pathname.split("/").pop() || "").toLowerCase();
  var chain = DECK.concat(APPX, ARCH);
  var idx = -1;
  for (var i = 0; i < chain.length; i++) if (chain[i].f === file) idx = i;
  var drill = DRILL.filter(function (d) { return d.f === file; })[0];
  var isMain = idx > -1 && idx < DECK.length;
  var cur = idx > -1 ? chain[idx] : (drill || { t: "" });
  var prev = idx > 0 ? chain[idx - 1].f : (drill ? drill.back : "../index.html");
  var next = idx > -1 && idx < chain.length - 1 ? chain[idx + 1].f : (drill ? drill.back : "01_cover.html");
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var stage = isMain ? "STAGE " + pad(idx + 1) + " // " + cur.t : cur.t;
  var isArch = idx >= DECK.length + APPX.length;
  var counter = isMain ? pad(idx + 1) + " / " + pad(DECK.length) : (drill ? "DRILL-DOWN" : (isArch ? "ARCHIVE" : "APPENDIX"));

  /* Theme: light default, html.theme-dark for dark (Aurora convention). */
  try { if (localStorage.getItem("deck-theme") === "dark" || /[?&]theme=dark/.test(location.search)) document.documentElement.classList.add("theme-dark"); } catch (e) {}
  function toggleTheme() {
    var dark = document.documentElement.classList.toggle("theme-dark");
    try { localStorage.setItem("deck-theme", dark ? "dark" : "light"); } catch (e) {}
    var b = document.getElementById("hx-theme"); if (b) b.textContent = dark ? "☀ Light" : "☾ Dark";
  }
  function toggleNotes() { document.body.classList.toggle("show-notes"); }
  window.deckToggleTheme = toggleTheme;

  function inject() {
    var dark = document.documentElement.classList.contains("theme-dark");
    var hdr = document.createElement("header");
    hdr.className = "hx-top";
    hdr.innerHTML =
      '<a class="hx-brand" href="01_cover.html" title="Back to the cover">' +
        '<img src="../assets/media/wip/image25.png" alt="Google Cloud"><span class="hx-x">×</span>' +
        '<span class="hx-hin"><img class="hx-hin-logo" src="../assets/media/brand/hindalco_logo.png" alt="Aditya Birla Hindalco"></span></a>' +
      '<span class="hx-div"></span><span class="hx-stage">' + stage + '</span>' +
      (cur.act ? '<span class="hx-act">ACT ' + cur.act + '</span>' : '') +
      '<nav class="hx-nav">' +
        '<button id="hx-notes" type="button" title="Speaker notes (N)">Notes</button>' +
        '<button id="hx-theme" type="button" title="Theme (T)">' + (dark ? "☀ Light" : "☾ Dark") + '</button>' +
        '<a class="hx-prev" href="' + prev + '">← Prev</a>' +
        '<span class="hx-count">' + counter + '</span>' +
        '<a class="hx-next" href="' + next + '">Next →</a>' +
        '<a class="hx-all" href="../index.html">All pages ↗</a>' +
      '</nav>';
    document.body.insertBefore(hdr, document.body.firstChild);

    var dock = document.createElement("aside");
    dock.className = "hx-dock";
    dock.innerHTML = '<a class="hx-dprev" href="' + prev + '" aria-label="Previous page">◀</a>' +
      '<span class="hx-dstage">' + stage + '</span>' +
      '<a class="hx-dnext" href="' + next + '"><span>Next</span><span>▶</span></a>';
    document.body.appendChild(dock);

    document.getElementById("hx-theme").onclick = toggleTheme;
    document.getElementById("hx-notes").onclick = toggleNotes;
  }

  document.addEventListener("keydown", function (e) {
    if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") location.href = next;
    else if (e.key === "ArrowLeft" || e.key === "PageUp") location.href = prev;
    else if (e.key === "t" || e.key === "T") toggleTheme();
    else if (e.key === "n" || e.key === "N") toggleNotes();
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inject);
  else inject();
})();
