// How to Use tab + interactive tour. Added alongside the existing dashboard code;
// navigation is driven by clicking the dashboard's own tabs so existing behavior is unchanged.
(function () {
  const $ = (id) => document.getElementById(id);
  const howto = $("howtoWrap");
  if (!howto) return;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));

  // ---------- Playbooks ----------
  const HU_PLAYS = {
    dfs: { title: "DFS pick'em slips", chip: "PrizePicks · Underdog · Pick6", jumps: [["view:pp", "Open PrizePicks →"], ["section:slip", "Open Bet Slips →"]], steps: [
      "<b>Pick the app and sport.</b> Stay on <b>DFS</b>, choose PrizePicks, Underdog, or Pick6, and set the <b>Sport</b> filter to NFL, NBA, or another sport.",
      "<b>Match the pick size.</b> Set the pick-size menu to the slip you plan to play so the break-even, % to Hit colors, and Edge match that payout.",
      "<b>Sort by Edge.</b> Green % to Hit and Edge rows clear the break-even. Keep the tier filter on <b>PP Standard</b> unless you want Demons, Goblins, or Alternates.",
      "<b>Check the player.</b> Click the player name and read the <b>Bet</b> verdict, <b>Chart</b>, <b>Game log</b>, <b>Usage</b>, and <b>DVP</b>. Use the <b>Also</b> row to compare the player's other lines.",
      "<b>Build the slip.</b> Click <b>+ slip</b> on each leg, then open <b>Bet Slips</b> to see Cash % against the break-even for each slip size."
    ] },
    exchange: { title: "Exchanges", chip: "ProphetX · Novig · Kalshi · Polymarket", jumps: [["group:exchanges", "Open Exchanges →"], ["section:volume", "Open Volume →"]], steps: [
      "<b>Switch to Exchanges</b> at the top, then pick ProphetX, Novig, Kalshi, or Polymarket.",
      "<b>Read Edge.</b> Edge is the traditional-book fair at this exact line minus the effective exchange cost, net of platform fees.",
      "<b>Check the book count.</b> One book cannot make the edge. A book more than 8 points off the rest is ignored.",
      "<b>Use Min edge</b> to hide rows under your edge threshold.",
      "<b>Confirm with Volume.</b> Open <b>Volume</b> to see where Kalshi money is going by market."
    ] },
    books: { title: "Traditional books & arbitrage", chip: "Best price · Arb", jumps: [["view:books", "Best price →"], ["view:arb", "Arb →"]], steps: [
      "<b>Switch to Traditional</b> at the top.",
      "<b>Best price</b> compares each sportsbook price with the fair market price. Sort by Edge to see the biggest gaps.",
      "<b>Open Arb</b> to find an Over and an Under at different books that lock a profit.",
      "<b>Pick an arb desk:</b> Traditional, DFS, Exchange, or DFS vs books.",
      "<b>Set Stake $</b> to see $ on Over, $ on Under, and Profit for your stake."
    ] }
  };
  function huRenderPlay(key) {
    const box = $("huPlay");
    const d = HU_PLAYS[key] || HU_PLAYS.dfs;
    if (!box) return;
    box.innerHTML = '<div class="hu-play-top"><b>' + d.title + '</b><span class="hu-chip">' + d.chip + '</span></div><ol class="hu-check">' + d.steps.map((s) => "<li><span>" + s + "</span></li>").join("") + '</ol><div class="hu-links">' + d.jumps.map((j) => '<button type="button" class="hu-jump" data-hu-jump="' + j[0] + '">' + j[1] + "</button>").join("") + "</div>";
    document.querySelectorAll("[data-hu-play]").forEach((b) => { const on = b.dataset.huPlay === key; b.classList.toggle("on", on); b.setAttribute("aria-selected", on ? "true" : "false"); });
  }
  document.querySelectorAll("[data-hu-play]").forEach((b) => b.addEventListener("click", () => huRenderPlay(b.dataset.huPlay)));
  huRenderPlay("dfs");

  // ---------- Navigation helpers (click the real controls) ----------
  const visible = (el) => {
    if (!el || !el.isConnected) return false;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      if (n.hidden) return false;
      const cs = getComputedStyle(n);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
    }
    const r = el.getBoundingClientRect();
    return r.width > 2 && r.height > 2;
  };
  const sectionSel = () => $("section");
  function currentSection() { return sectionSel() ? sectionSel().value : "props"; }
  function setSection(sec) {
    const s = sectionSel();
    if (!s || s.value === sec) return;
    s.value = sec;
    s.dispatchEvent(new Event("change", { bubbles: true }));
  }
  function openSection(sec) {
    const tab = document.querySelector('.tab[data-section="' + sec + '"]');
    if (tab) tab.click(); else setSection(sec);
  }
  function openView(view) {
    const tab = document.querySelector('.tab[data-view="' + view + '"]');
    if (!tab) return;
    if (tab.hidden) {
      const g = document.querySelector('.mgroup[data-group="' + tab.dataset.group + '"]');
      if (g) g.click();
    }
    const t2 = document.querySelector('.tab[data-view="' + view + '"]');
    if (t2 && !t2.hidden) t2.click();
  }
  function openGroup(group) {
    const g = document.querySelector('.mgroup[data-group="' + group + '"]');
    if (g) g.click();
  }
  function jump(target) {
    const [kind, val] = String(target || "").split(":");
    if (kind === "view") openView(val);
    else if (kind === "group") openGroup(val);
    else if (kind === "section") openSection(val);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  document.addEventListener("click", (e) => {
    const j = e.target.closest && e.target.closest("[data-hu-jump]");
    if (!j) return;
    e.preventDefault();
    jump(j.dataset.huJump);
  });

  // ---------- How to Use panel visibility ----------
  function revealHowtoTab() {
    const tab = document.querySelector('.tab[data-section="howto"]');
    const nav = tab && tab.closest(".tool-tabs");
    if (!nav || nav.scrollWidth <= nav.clientWidth + 2) return;
    const tr = tab.getBoundingClientRect(), nr = nav.getBoundingClientRect();
    if (tr.right > nr.right - 1) nav.scrollLeft += tr.right - nr.right + 6;
    else if (tr.left < nr.left + 1) nav.scrollLeft -= nr.left - tr.left + 6;
  }
  function syncHowto() {
    const on = currentSection() === "howto";
    howto.style.display = on ? "grid" : "none";
    if (!on) return;
    const ft = document.querySelector(".filter-toggle");
    if (ft) ft.style.display = "none";
    const filters = document.querySelector(".filters");
    if (filters) filters.style.display = "none";
    const tick = $("newsTicker");
    if (tick) tick.hidden = true;
    const c = $("count");
    if (c) c.textContent = "";
    revealHowtoTab();
  }
  function unsyncHowtoChrome() {
    const ft = document.querySelector(".filter-toggle");
    if (ft && ft.style.display === "none") ft.style.display = "";
    const filters = document.querySelector(".filters");
    if (filters && filters.style.display === "none") filters.style.display = "";
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest(".tab, .mgroup, .layout-btn");
    if (!t || t.dataset.section === "howto") return;
    if (currentSection() !== "howto") return;
    // Leaving How to Use through a tab that does not change the section menu itself.
    setTimeout(() => { if (currentSection() === "howto" && t.matches(".tab[data-view], .mgroup")) setSection("props"); unsyncHowtoChrome(); syncHowto(); }, 0);
  }, true);
  if (sectionSel()) sectionSel().addEventListener("change", () => setTimeout(() => { unsyncHowtoChrome(); syncHowto(); }, 0));
  // Tab clicks set the section menu's value without firing "change", so re-sync after every click.
  document.addEventListener("click", () => setTimeout(() => { unsyncHowtoChrome(); syncHowto(); }, 0));
  document.addEventListener("change", () => setTimeout(() => { unsyncHowtoChrome(); syncHowto(); }, 0));
  const countEl = $("count");
  if (countEl && window.MutationObserver) new MutationObserver(() => { if (currentSection() === "howto") syncHowto(); }).observe(countEl, { childList: true, characterData: true, subtree: true });
  const tickEl = $("newsTicker");
  if (tickEl && window.MutationObserver) new MutationObserver(() => { if (currentSection() === "howto" && !tickEl.hidden) tickEl.hidden = true; }).observe(tickEl, { attributes: true, attributeFilter: ["hidden"] });
  setTimeout(syncHowto, 0);

  // ---------- Interactive tour ----------
  const root = $("tourRoot");
  if (!root) return;
  const spot = $("tourSpot");
  const blocker = $("tourBlocker");
  const pop = $("tourPop");
  const q = (sel) => document.querySelector(sel);
  const isMobile = () => window.innerWidth <= 800;
  const popupOpen = () => { const p = $("popup"); return !!(p && !p.hidden); };

  function filtersShown() { const f = q(".filters"); return visible(f); }
  function ensureFilters() {
    if (filtersShown()) return;
    const ft = q(".filter-toggle");
    if (ft && !filtersShown()) ft.click();
  }
  function ensureTable() {
    // On phones the default board is Player cards; switching to the table rebuilds
    // every row behind the loading screen, so keep whichever board is showing.
    if (isMobile()) return;
    if (visible($("cardGrid")) && !visible($("propsWrap"))) {
      const b = q('.layout-btn[data-layout="table"]');
      if (b) b.click();
    }
  }
  function closePopupIfOpen() {
    if (!popupOpen()) return;
    const x = $("popupClose");
    if (x) x.click(); else $("popup").hidden = true;
  }
  async function openFirstPlayer() {
    if (popupOpen()) return;
    const btn = [...document.querySelectorAll("#propsWrap .player-btn, #cardGrid [data-player]")].find((b) => visible(b) && b.dataset.player);
    if (btn) { btn.click(); await sleep(350); }
  }
  const loaderBusy = () => {
    const l = $("loader");
    if (!l || l.hidden || getComputedStyle(l).display === "none") return false;
    // "out" starts a 0.35s fade; wait until the overlay is actually invisible.
    return !l.classList.contains("out") || (getComputedStyle(l).visibility !== "hidden" && getComputedStyle(l).opacity !== "0");
  };
  async function settle() {
    // layout switches repaint behind a short loader
    for (let i = 0; i < 20 && loaderBusy(); i++) await sleep(80);
    await sleep(120);
    await nextFrame();
  }
  function boardEl() { return visible($("propsWrap")) ? $("propsWrap") : $("cardGrid"); }
  // Phone "Books and the board": the Books panel stacks into a tall block, so frame
  // the end of the Books panel together with the top of the board below it.
  function mobileBoardRect() {
    const books = q(".books-bar"), board = boardEl();
    if (!visible(books) || !visible(board)) return null;
    const b = books.getBoundingClientRect(), d = board.getBoundingClientRect();
    return { left: Math.min(b.left, d.left), right: Math.max(b.right, d.right), top: Math.max(b.top, d.top - 170), bottom: d.top + 230 };
  }
  function closeMobileFilters() {
    const f = q(".filters");
    if (isMobile() && f && f.classList.contains("open")) f.classList.remove("open");
  }

  const STEPS = [
    { title: "Market groups", nav: { props: true },
      text: "Switch between <b>DFS</b> (PrizePicks, Underdog, Pick6, Dabble, Betr), <b>Exchanges</b> (ProphetX, Novig, Kalshi, Polymarket), and <b>Traditional</b> (Best price and Arb). The view tabs below change to match.",
      targets: () => [q(".market-switch")] },
    { title: "Tool tabs", nav: { props: true },
      text: "<b>Game Preview</b>, <b>Bet Slips</b>, <b>My Bets</b>, and <b>Volume</b> open the dashboard's tools. <b>How to Use</b> brings you back to this guide. On a phone, swipe this row to reach every tab.",
      targets: () => [q(".tool-tabs")] },
    { title: "Views", nav: { group: "dfs" },
      text: "Inside <b>DFS</b>, pick a view: <b>PrizePicks</b>, <b>Underdog</b>, <b>Pick6</b>, <b>Dabble</b>, <b>Betr</b>, <b>+EV</b>, <b>All props</b>, or <b>Middles</b>. Exchanges and Traditional show their own views here.",
      targets: () => [$("viewTabs")] },
    { title: "Filters", nav: { props: true, filters: true },
      text: "Narrow the board by <b>Sport</b> (NFL, NBA, and more), team, game, stat, side, PrizePicks tier, pick size, and date. <b>Min %</b> hides low hit rates, and <b>Search players…</b> finds a player. The pick size sets the break-even used for Edge.",
      targets: () => [q(".filters"), q(".filter-toggle")] },
    { title: "Books and the board", nav: { props: true, table: true, mobileBoard: true },
      text: "Turn book columns on or off in the <b>Books</b> row. On the board, click a column header to sort, and read <b>% to Hit</b>, <b>Edge</b>, <b>Tier</b>, and <b>Best</b>. <b>+ slip</b> adds a leg to Bet Slips and <b>+ bet</b> saves it to My Bets. Switch between <b>Table</b> and <b>Player cards</b> in the filters.",
      targets: () => [q(".books-bar"), visible($("propsWrap")) ? $("propsWrap") : $("cardGrid")], clipRows: 6 },
    { title: "Player popup", nav: { props: true, popup: true },
      text: "Click any player name to open the popup. <b>This bet</b> shows To hit, Edge, and Last 5, and the <b>Also</b> row switches to the player's other lines, including basic lines like Rush Yds or Pass Yds.",
      targets: () => [q("#popupCard .popup-top"), q("#popupCard .popup-bet"), q("#popupCard .prop-switch")], fallback: () => [visible($("propsWrap")) ? $("propsWrap") : $("cardGrid")] },
    { title: "Game log, chart, and lines", nav: { props: true, popup: true, popTab: "log" },
      text: "The popup tabs hold the details: <b>Bet</b> verdict, <b>Chart</b> of recent games against the line, <b>Game log</b>, <b>Usage</b>, <b>DVP</b>, <b>Projections</b> (NBA), and <b>Lines</b> from every book. This step opens the <b>Game log</b>.",
      targets: () => [q("#popupCard .pop-tabs"), q('#popupCard [data-pop-pane="log"]')], fallback: () => [visible($("propsWrap")) ? $("propsWrap") : $("cardGrid")], clipPane: true },
    { title: "Game Preview", nav: { section: "preview" },
      text: "Pick a game on the left to see the spread, total, moneyline, best book prices, Kalshi volume, <b>Hot hit rates</b> and <b>Cold hit rates</b> (PrizePicks standard lines only), best props, and correlated ideas.",
      targets: () => [$("previewWrap")], clipRows: 0 },
    { title: "Bet Slips and My Bets", nav: { section: "slip" },
      text: "<b>Bet Slips</b> builds PrizePicks slips from <b>+ slip</b> and compares each slip size's Cash % with its break-even. <b>My Bets</b> keeps plays saved with <b>+ bet</b>, with filters for sport, date, type, and book.",
      targets: () => [$("slipPanel")] },
    { title: "Volume", nav: { section: "volume" },
      text: "<b>Volume</b> ranks Kalshi markets by money traded, with Price ¢, $ Traded, share of the event and slate, 24h $, and open interest. Filter by game bets, moneyline, spread, totals, or props. Finish to return to where you were.",
      targets: () => [$("volumeWrap")] }
  ];

  let idx = 0, active = false, opener = null, seq = 0, raf = 0, saved = null, popupOpenedByTour = false;
  const bar = $("tourBar");
  bar.innerHTML = STEPS.map(() => "<i></i>").join("");

  function snapshot() {
    const view = q(".tab[data-view].on");
    const layout = q(".layout-btn.on");
    return {
      section: currentSection(),
      view: view ? view.dataset.view : null,
      group: (q(".mgroup.on") || {}).dataset ? q(".mgroup.on").dataset.group : null,
      layout: layout ? layout.dataset.layout : null,
      filtersOpen: !!(q(".filters") && q(".filters").classList.contains("open")),
      popupOpen: popupOpen(),
      popTab: (q("#popupCard .pop-tab.on") || {}).dataset ? q("#popupCard .pop-tab.on").dataset.popTab : null,
      scrollY: window.scrollY
    };
  }
  async function restore(s) {
    if (!s) return;
    if (popupOpenedByTour && !s.popupOpen) closePopupIfOpen();
    if (s.popupOpen && s.popTab) { const t = q('#popupCard [data-pop-tab="' + s.popTab + '"]'); if (t) t.click(); }
    popupOpenedByTour = false;
    if (s.layout && !isMobile()) { const lb = q('.layout-btn[data-layout="' + s.layout + '"]'); if (lb && !lb.classList.contains("on")) lb.click(); }
    if (s.section && s.section !== "props") {
      openSection(s.section);
    } else {
      if (s.view) openView(s.view); else setSection("props");
      if (currentSection() !== "props") setSection("props");
    }
    const f = q(".filters");
    if (f && isMobile()) f.classList.toggle("open", !!s.filtersOpen);
    await settle();
    unsyncHowtoChrome(); syncHowto();
    window.scrollTo({ top: s.scrollY || 0, behavior: "auto" });
  }

  async function applyNav(step) {
    const n = step.nav || {};
    if (!n.popup) closePopupIfOpen();
    if (n.props || n.group) {
      if (n.group) {
        const on = q(".mgroup.on");
        if (currentSection() !== "props" || !on || on.dataset.group !== n.group) openGroup(n.group);
      } else if (currentSection() !== "props") {
        const v = q(".tab[data-view].on");
        if (v) v.click(); else setSection("props");
      }
    }
    if (n.section) openSection(n.section);
    if (n.filters) ensureFilters();
    if (n.table) ensureTable();
    if (n.mobileBoard) closeMobileFilters();
    await settle();
    if (n.popup) {
      if (!popupOpen()) { await openFirstPlayer(); if (popupOpen()) popupOpenedByTour = true; }
      await settle();
      if (popupOpen()) {
        const want = n.popTab || "bet";
        const t = q('#popupCard [data-pop-tab="' + want + '"]');
        if (t && !t.classList.contains("on")) { t.click(); await sleep(150); }
        const card = $("popupCard");
        if (card) card.scrollTop = 0;
      }
    }
  }

  function unionRect(els) {
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    els.forEach((el) => { const k = el.getBoundingClientRect(); l = Math.min(l, k.left); t = Math.min(t, k.top); r = Math.max(r, k.right); b = Math.max(b, k.bottom); });
    return { left: l, top: t, right: r, bottom: b };
  }
  function targetRect(step) {
    let els = [];
    try { els = (step.targets() || []).filter(visible); } catch (e) { els = []; }
    if (!els.length && step.fallback) { try { els = (step.fallback() || []).filter(visible); } catch (e) { els = []; } }
    if (step.nav && step.nav.mobileBoard && isMobile()) {
      const mr = mobileBoardRect();
      if (mr) return { rect: mr, els: [] };
    }
    if (!els.length) return { rect: null, els: [] };
    const rect = unionRect(els);
    if (step.clipRows) {
      const rows = [...els[els.length - 1].querySelectorAll("tbody tr")].filter(visible);
      if (rows.length > step.clipRows) rect.bottom = Math.min(rect.bottom, rows[step.clipRows - 1].getBoundingClientRect().bottom);
    }
    return { rect, els };
  }
  function headerBottom() {
    let b = 0;
    document.querySelectorAll(".bar").forEach((h) => { const cs = getComputedStyle(h); if (cs.position === "sticky" || cs.position === "fixed") b = Math.max(b, h.getBoundingClientRect().bottom); });
    return b;
  }
  function scrollToTarget(step) {
    if (popupOpen() && step.nav && step.nav.popup) {
      const card = $("popupCard");
      const tabs = q("#popupCard .pop-tabs");
      if (card && tabs && step.nav.popTab) card.scrollTop = Math.max(0, card.scrollTop + tabs.getBoundingClientRect().top - card.getBoundingClientRect().top - 8);
      else if (card) card.scrollTop = 0;
      return;
    }
    const { rect, els } = targetRect(step);
    if (!rect) { window.scrollTo({ top: 0, behavior: "auto" }); return; }
    if (step.nav && step.nav.mobileBoard && isMobile()) {
      const board = boardEl();
      if (visible(board)) {
        const top = window.scrollY + board.getBoundingClientRect().top - Math.round(window.innerHeight * 0.5);
        window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
      }
      return;
    }
    const inScroller = els.some((el) => { const w = el.closest(".table-wrap"); return w && w.scrollHeight > w.clientHeight + 4; });
    els.forEach((el) => { const w = el.closest(".table-wrap"); if (w) w.scrollTop = 0; });
    const hb = headerBottom();
    let y = window.scrollY + rect.top - hb - 12;
    if (rect.top >= hb && rect.top < window.innerHeight * 0.5 && !inScroller) return;
    window.scrollTo({ top: Math.max(0, y), behavior: "auto" });
  }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function place() {
    if (!active) return;
    const step = STEPS[idx];
    const vw = window.innerWidth, vh = window.innerHeight;
    const { rect, els } = targetRect(step);
    const pad = 6;
    let s = null;
    if (rect) {
      let top = rect.top, bottom = rect.bottom;
      // keep the spotlight inside a scrolling table container
      els.forEach((el) => { const w = el.closest(".table-wrap"); if (w && w !== el) { const wr = w.getBoundingClientRect(); top = Math.max(top, wr.top); bottom = Math.min(bottom, wr.bottom); } });
      const l = clamp(rect.left - pad, 4, vw - 4), t = clamp(top - pad, 4, vh - 4);
      const r = clamp(rect.right + pad, 4, vw - 4), b = clamp(bottom + pad, 4, vh - 4);
      if (r - l > 8 && b - t > 8) s = { l, t, r, b };
    }
    pop.style.visibility = "hidden";
    const pw = pop.offsetWidth, ph = pop.offsetHeight;
    const gap = 14, m = vw <= 800 ? 10 : 12;
    let x, y;
    if (!s) { x = (vw - pw) / 2; y = (vh - ph) / 2; }
    else if (vw <= 800) {
      x = (vw - pw) / 2;
      const bottomY = vh - ph - m, topY = m;
      const fitsBottom = s.b + gap + ph <= vh - m;
      const fitsTop = s.t - gap - ph >= m;
      // Popup steps: keep the popup tab bar at the top of the card uncovered.
      const keepPopTabs = popupOpen() && step.nav && step.nav.popup && s.t < vh * 0.3 && vh - m - s.t > ph + gap + 120;
      if (keepPopTabs) { y = bottomY; if (s.b > bottomY - gap) s = { l: s.l, t: s.t, r: s.r, b: Math.max(s.t + 60, bottomY - gap) }; }
      else if (fitsBottom) y = bottomY;
      else if (fitsTop) y = topY;
      else {
        const roomBelow = (vh - m - ph - gap) - s.t;
        const roomAbove = s.b - (topY + ph + gap);
        if (roomBelow >= roomAbove) { y = bottomY; s = { l: s.l, t: s.t, r: s.r, b: Math.max(s.t + 60, bottomY - gap) }; }
        else { y = topY; s = { l: s.l, t: Math.min(s.b - 60, topY + ph + gap), r: s.r, b: s.b }; }
      }
    } else {
      const cx = (s.l + s.r) / 2;
      if (s.b + gap + ph <= vh - m) { y = s.b + gap; x = cx - pw / 2; }
      else if (s.t - gap - ph >= m) { y = s.t - gap - ph; x = cx - pw / 2; }
      else if (s.r + gap + pw <= vw - m) { x = s.r + gap; y = (s.t + s.b) / 2 - ph / 2; }
      else if (s.l - gap - pw >= m) { x = s.l - gap - pw; y = (s.t + s.b) / 2 - ph / 2; }
      else {
        const roomBelow = (vh - m - ph - gap) - s.t;
        if (roomBelow >= 150) { s = { l: s.l, t: s.t, r: s.r, b: vh - m - ph - gap }; y = s.b + gap; }
        else { s = { l: s.l, t: m + ph + gap, r: s.r, b: s.b }; y = m; }
        x = cx - pw / 2;
      }
    }
    if (s && s.b - s.t > 8) {
      spot.hidden = false; blocker.classList.add("cut");
      spot.style.left = s.l + "px"; spot.style.top = s.t + "px";
      spot.style.width = (s.r - s.l) + "px"; spot.style.height = (s.b - s.t) + "px";
    } else { spot.hidden = true; blocker.classList.remove("cut"); }
    pop.style.left = clamp(x, m, Math.max(m, vw - pw - m)) + "px";
    pop.style.top = clamp(y, m, Math.max(m, vh - ph - m)) + "px";
    pop.style.visibility = "visible";
  }
  function schedule() { if (!active || raf) return; raf = requestAnimationFrame(() => { raf = 0; place(); }); }

  function paintStep() {
    const step = STEPS[idx];
    $("tourCount").textContent = "Step " + (idx + 1) + " of " + STEPS.length;
    $("tourTitle").textContent = step.title;
    $("tourText").innerHTML = step.text;
    [...bar.children].forEach((d, i) => d.classList.toggle("on", i <= idx));
    $("tourBack").hidden = idx === 0;
    $("tourNext").innerHTML = idx === STEPS.length - 1 ? "Finish" : "Next &rarr;";
  }
  async function go(n) {
    if (!active) return;
    if (n >= STEPS.length) { end(true); return; }
    if (n < 0) return;
    idx = n;
    const my = ++seq;
    paintStep();
    pop.style.visibility = "hidden";
    await applyNav(STEPS[idx]);
    if (!active || my !== seq) return;
    scrollToTarget(STEPS[idx]);
    await sleep(60);
    if (!active || my !== seq) return;
    place();
    try { pop.focus({ preventScroll: true }); } catch (e) {}
  }
  function start(btn) {
    if (active) return;
    opener = btn || document.activeElement;
    saved = snapshot();
    popupOpenedByTour = false;
    active = true;
    root.hidden = false; root.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("tour-open");
    go(0);
  }
  async function end() {
    if (!active) return;
    active = false; seq++;
    root.hidden = true; root.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove("tour-open");
    spot.hidden = true;
    await restore(saved);
    const back = opener;
    if (back && back.focus && visible(back)) { try { back.focus({ preventScroll: true }); } catch (e) {} }
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-tour-start]");
    if (!b) return;
    e.preventDefault();
    start(b);
  });
  $("tourNext").addEventListener("click", () => go(idx + 1));
  $("tourBack").addEventListener("click", () => go(idx - 1));
  $("tourExit").addEventListener("click", () => end());
  $("tourClose").addEventListener("click", () => end());
  document.addEventListener("keydown", (e) => {
    if (!active) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); end(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); go(idx + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); e.stopPropagation(); go(idx - 1); }
    else if (e.key === "Enter") {
      const t = e.target;
      if (t && (t.id === "tourBack" || t.id === "tourExit" || t.id === "tourClose")) return;
      e.preventDefault(); go(idx + 1);
    } else if (e.key === "Tab") {
      const f = [...pop.querySelectorAll("button")].filter((b) => !b.hidden && b.offsetParent !== null);
      if (!f.length) return;
      const i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  }, true);
  window.addEventListener("resize", schedule);
  window.addEventListener("scroll", schedule, { passive: true, capture: true });
  window.addEventListener("orientationchange", schedule);
})();
