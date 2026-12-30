// NBA Schedule, Box Score & Gamecast (self-contained module)
// Primary data: ESPN public NBA API (CORS-enabled). Fallback: NBA CDN.
(function () {
  const ESPN_BASE = "https://site.api.espn.com/apis/site/v2/sports/basketball/nba";
  const NBA_CDN_SCOREBOARD = "https://cdn.nba.com/static/json/liveData/scoreboard/todaysScoreboard_00.json";
  const POLL_MS = 45000;

  const NBA_TEAMS = [
    ["ATL", "Atlanta Hawks", "Hawks", "ATL"],
    ["BOS", "Boston Celtics", "Celtics", "BOS"],
    ["BKN", "Brooklyn Nets", "Nets", "BKN", "BRK"],
    ["CHA", "Charlotte Hornets", "Hornets", "CHA", "CHO"],
    ["CHI", "Chicago Bulls", "Bulls", "CHI"],
    ["CLE", "Cleveland Cavaliers", "Cavaliers", "Cavs", "CLE"],
    ["DAL", "Dallas Mavericks", "Mavericks", "Mavs", "DAL"],
    ["DEN", "Denver Nuggets", "Nuggets", "DEN"],
    ["DET", "Detroit Pistons", "Pistons", "DET"],
    ["GSW", "Golden State Warriors", "Warriors", "GS", "GSW"],
    ["HOU", "Houston Rockets", "Rockets", "HOU"],
    ["IND", "Indiana Pacers", "Pacers", "IND"],
    ["LAC", "LA Clippers", "Los Angeles Clippers", "Clippers", "LAC"],
    ["LAL", "Los Angeles Lakers", "LA Lakers", "Lakers", "LAL"],
    ["MEM", "Memphis Grizzlies", "Grizzlies", "MEM"],
    ["MIA", "Miami Heat", "Heat", "MIA"],
    ["MIL", "Milwaukee Bucks", "Bucks", "MIL"],
    ["MIN", "Minnesota Timberwolves", "Timberwolves", "Wolves", "MIN"],
    ["NOP", "New Orleans Pelicans", "Pelicans", "NO", "NOP"],
    ["NYK", "New York Knicks", "Knicks", "NY", "NYK"],
    ["OKC", "Oklahoma City Thunder", "Thunder", "OKC"],
    ["ORL", "Orlando Magic", "Magic", "ORL"],
    ["PHI", "Philadelphia 76ers", "76ers", "Sixers", "PHI"],
    ["PHX", "Phoenix Suns", "Suns", "PHX", "PHO"],
    ["POR", "Portland Trail Blazers", "Trail Blazers", "Blazers", "POR"],
    ["SAC", "Sacramento Kings", "Kings", "SAC"],
    ["SAS", "San Antonio Spurs", "Spurs", "SA", "SAS"],
    ["TOR", "Toronto Raptors", "Raptors", "TOR"],
    ["UTA", "Utah Jazz", "Jazz", "UTAH", "UTA"],
    ["WAS", "Washington Wizards", "Wizards", "WSH", "WAS"],
  ];

  const TEAM_MAP = new Map();
  for (const row of NBA_TEAMS) {
    const code = row[0];
    for (const alias of row) {
      TEAM_MAP.set(alias.toLowerCase(), code);
    }
  }

  function canonicalTeam(raw) {
    if (!raw) return "";
    const s = String(raw).trim().toLowerCase();
    if (TEAM_MAP.has(s)) return TEAM_MAP.get(s);
    const cleaned = s.replace(/[^a-z0-9 ]/g, "").trim();
    if (TEAM_MAP.has(cleaned)) return TEAM_MAP.get(cleaned);
    const last = cleaned.split(" ").pop();
    if (last && TEAM_MAP.has(last)) return TEAM_MAP.get(last);
    return String(raw).trim().toUpperCase();
  }

  function esc(s) {
    if (typeof escapeHtml === "function") return escapeHtml(s);
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normPlayer(name) {
    if (!name) return "";
    const base = typeof normName === "function"
      ? normName(name)
      : String(name).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
    return base;
  }

  function normPlayerLoose(name) {
    return normPlayer(name).replace(/\b(jr|sr|ii|iii|iv|v)\b/g, "").replace(/\s+/g, " ").trim();
  }

  function todayCT() {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Chicago",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(new Date());
    const y = parts.find((p) => p.type === "year").value;
    const m = parts.find((p) => p.type === "month").value;
    const d = parts.find((p) => p.type === "day").value;
    return `${y}-${m}-${d}`;
  }

  function shiftDate(ymd, deltaDays) {
    const [y, m, d] = ymd.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + deltaDays, 12, 0, 0));
    const yy = dt.getUTCFullYear();
    const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(dt.getUTCDate()).padStart(2, "0");
    return `${yy}-${mm}-${dd}`;
  }

  function fmtDateLabel(ymd) {
    const [y, m, d] = ymd.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "UTC",
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(dt);
  }

  function fmtTimeCT(iso) {
    if (!iso) return "";
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return "";
    const t = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Chicago",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(dt);
    return `${t} CT`;
  }

  function fmtAmerican(n) {
    if (n == null || n === "" || Number.isNaN(Number(n))) return "—";
    const v = Math.round(Number(n));
    return v > 0 ? `+${v}` : String(v);
  }

  function fmtMinSec(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, "0")}`;
  }

  function fmtPM(v) {
    if (v == null || Number.isNaN(Number(v))) return { text: "0", cls: "gc-pm-zero" };
    const n = Number(v);
    if (n > 0) return { text: `+${n}`, cls: "gc-pm-pos" };
    if (n < 0) return { text: String(n), cls: "gc-pm-neg" };
    return { text: "0", cls: "gc-pm-zero" };
  }

  // ---------- Local state ----------
  const gc = {
    date: todayCT(),
    games: [],
    source: "espn",
    loadingSched: false,
    schedError: "",
    selectedId: null,
    summary: null,
    loadingGame: false,
    gameError: "",
    subtab: "box", // "box" | "gamecast"
    teamFilter: "all", // "all" | "away" | "home"
    propsOnly: false,
    search: "",
    subTeamFilter: "all", // "all" | "away" | "home"
    lastUpdated: null,
    pollTimer: null,
    schedCache: new Map(), // ymd -> { games, fetchedAt, source }
  };

  function getWrap() {
    return document.getElementById("gamecastWrap");
  }

  function isSectionActive() {
    return typeof state !== "undefined" && state.section === "gamecast";
  }

  // ---------- Dashboard odds & props lookup ----------
  function findDashboardGameOdds(awayCode, homeCode, isoDate) {
    if (typeof state === "undefined" || !state.data) return null;
    const targetMs = isoDate ? new Date(isoDate).getTime() : 0;
    const games = state.data.games || [];
    for (const g of games) {
      const a = canonicalTeam(g.away_team);
      const h = canonicalTeam(g.home_team);
      if (a !== awayCode || h !== homeCode) continue;
      if (targetMs && g.commence_time) {
        const diffH = Math.abs(new Date(g.commence_time).getTime() - targetMs) / 3600000;
        if (diffH > 18) continue;
      }
      return g;
    }
    return null;
  }

  function formatLinesForGame(game) {
    const dash = findDashboardGameOdds(game.away.code, game.home.code, game.date);
    const chips = [];
    if (dash) {
      if (dash.spread != null && !Number.isNaN(Number(dash.spread))) {
        const sp = Number(dash.spread);
        // dash.spread is home team spread
        const fav = sp <= 0 ? game.home.abbr : game.away.abbr;
        const val = sp <= 0 ? sp : -sp;
        chips.push({ label: "Spread", val: `${fav} ${val > 0 ? "+" : ""}${val}` });
      }
      if (dash.total != null && !Number.isNaN(Number(dash.total))) {
        chips.push({ label: "Total", val: `O/U ${Number(dash.total)}` });
      }
      if (dash.ml_away != null || dash.ml_home != null) {
        chips.push({
          label: "ML",
          val: `${game.away.abbr} ${fmtAmerican(dash.ml_away)} / ${game.home.abbr} ${fmtAmerican(dash.ml_home)}`,
        });
      }
      return { chips, fromDashboard: true };
    }
    if (game.espnOdds) {
      if (game.espnOdds.details) chips.push({ label: "Line", val: game.espnOdds.details });
      if (game.espnOdds.overUnder != null) chips.push({ label: "Total", val: `O/U ${game.espnOdds.overUnder}` });
    }
    return { chips, fromDashboard: false };
  }

  const PROP_STAT_PRIORITY = [
    "Points",
    "Rebounds",
    "Assists",
    "Pts+Rebs+Asts",
    "3-PT Made",
    "3-Pointers Made",
    "Pts+Rebs",
    "Points + Rebounds",
    "Pts+Asts",
    "Points + Assists",
    "Rebs+Asts",
    "Rebounds + Assists",
    "Steals",
    "Blocks",
    "Stocks",
    "Blks+Stls",
    "Turnovers",
    "Fantasy Score",
  ];

  const PROP_SHORT_LABEL = {
    "Points": "PTS",
    "Rebounds": "REB",
    "Assists": "AST",
    "Pts+Rebs+Asts": "PRA",
    "3-PT Made": "3PM",
    "3-Pointers Made": "3PM",
    "Pts+Rebs": "P+R",
    "Points + Rebounds": "P+R",
    "Pts+Asts": "P+A",
    "Points + Assists": "P+A",
    "Rebs+Asts": "R+A",
    "Rebounds + Assists": "R+A",
    "Steals": "STL",
    "Blocks": "BLK",
    "Stocks": "STK",
    "Blks+Stls": "B+S",
    "Turnovers": "TO",
    "Field Goals": "FGM",
    "FG Attempted": "FGA",
    "3-PT Attempted": "3PA",
    "Free Throws Made": "FTM",
    "Frees Made": "FTM",
    "Free Throws Attempted": "FTA",
    "Frees Attempts": "FTA",
    "Offensive Rebounds": "OREB",
    "Defensive Rebounds": "DREB",
    "Personal Fouls": "PF",
    "Double-Double": "DD",
    "Triple-Double": "TD",
    "Fantasy Score": "FPTS",
  };

  function canonicalPropStat(stat) {
    const s = String(stat || "").trim();
    if (s === "3-Pointers Made") return "3-PT Made";
    if (s === "Points + Rebounds") return "Pts+Rebs";
    if (s === "Points + Assists") return "Pts+Asts";
    if (s === "Rebounds + Assists") return "Rebs+Asts";
    if (s === "Blks+Stls") return "Stocks";
    if (s === "Frees Made") return "Free Throws Made";
    if (s === "Frees Attempts") return "Free Throws Attempted";
    return s;
  }

  function getPropsMapForGame(awayCode, homeCode, isoDate) {
    const byExact = new Map();
    const byLoose = new Map();
    const allPlayers = new Map(); // norm -> { player, props[] }
    if (typeof state === "undefined" || !state.data || !Array.isArray(state.data.props)) {
      return { byExact, byLoose, allPlayers, count: 0 };
    }
    const targetMs = isoDate ? new Date(isoDate).getTime() : 0;
    const rawByPlayerStat = new Map();

    for (const r of state.data.props) {
      if (String(r.sport || "").toUpperCase() !== "NBA") continue;
      const a = canonicalTeam(r.away_team);
      const h = canonicalTeam(r.home_team);
      if (a !== awayCode || h !== homeCode) continue;
      if (targetMs && r.commence_time) {
        const diffH = Math.abs(new Date(r.commence_time).getTime() - targetMs) / 3600000;
        if (diffH > 18) continue;
      }
      if (r.line == null || Number.isNaN(Number(r.line))) continue;
      const cStat = canonicalPropStat(r.stat);
      if (!PROP_SHORT_LABEL[cStat]) continue; // skip combo-player or exotic quarter props in box score column
      const pKey = normPlayer(r.player);
      if (!pKey) continue;

      // Score candidate quality: prefer Standard non-alternate Over props
      const tier = String(r.pp_tier || "");
      let rank = 0;
      if (tier === "Standard") rank += 100;
      else if (!tier && !r.is_alternate) rank += 80;
      else if (tier === "Goblin" || tier === "Demon") rank += 20;
      else if (tier === "Alternate" || r.is_alternate) rank += 5;
      if (String(r.side || "").toLowerCase() === "over") rank += 10;
      if (r.books && Object.keys(r.books).length) rank += Math.min(9, Object.keys(r.books).length);

      const psKey = `${pKey}|${cStat}`;
      const prev = rawByPlayerStat.get(psKey);
      if (!prev || rank > prev.rank) {
        rawByPlayerStat.set(psKey, {
          rank,
          player: r.player,
          pKey,
          pLoose: normPlayerLoose(r.player),
          stat: cStat,
          shortStat: PROP_SHORT_LABEL[cStat] || cStat,
          line: Number(r.line),
          tier: tier || (r.is_alternate ? "Alt" : "Std"),
          ev: r.ev,
          pct: r.pct_to_hit,
          row: r,
        });
      }
    }

    let count = 0;
    for (const item of rawByPlayerStat.values()) {
      // Skip pure alternates when better props exist, or keep if it's a main stat
      if (item.rank < 20) continue;
      count++;
      if (!byExact.has(item.pKey)) byExact.set(item.pKey, []);
      byExact.get(item.pKey).push(item);
      if (!byLoose.has(item.pLoose)) byLoose.set(item.pLoose, []);
      byLoose.get(item.pLoose).push(item);
      if (!allPlayers.has(item.pKey)) allPlayers.set(item.pKey, { player: item.player, props: [] });
      allPlayers.get(item.pKey).props.push(item);
    }

    const sortProps = (arr) =>
      arr.sort((a, b) => {
        const ia = PROP_STAT_PRIORITY.indexOf(a.stat);
        const ib = PROP_STAT_PRIORITY.indexOf(b.stat);
        return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
      });
    for (const arr of byExact.values()) sortProps(arr);
    for (const arr of byLoose.values()) sortProps(arr);
    for (const obj of allPlayers.values()) sortProps(obj.props);

    return { byExact, byLoose, allPlayers, count };
  }

  function lookupPlayerProps(propsMap, displayName) {
    if (!propsMap || !propsMap.count) return [];
    const k1 = normPlayer(displayName);
    if (propsMap.byExact.has(k1)) return propsMap.byExact.get(k1);
    const k2 = normPlayerLoose(displayName);
    if (propsMap.byLoose.has(k2)) return propsMap.byLoose.get(k2);
    return [];
  }

  function statValueForProp(boxStats, statName) {
    if (!boxStats) return null;
    const n = (v) => (v == null || Number.isNaN(Number(v)) ? 0 : Number(v));
    const pts = n(boxStats.pts);
    const reb = n(boxStats.reb);
    const ast = n(boxStats.ast);
    const stl = n(boxStats.stl);
    const blk = n(boxStats.blk);
    const to = n(boxStats.to);
    switch (statName) {
      case "Points": return pts;
      case "Rebounds": return reb;
      case "Assists": return ast;
      case "Pts+Rebs+Asts": return pts + reb + ast;
      case "3-PT Made": return n(boxStats.tpm);
      case "Pts+Rebs": return pts + reb;
      case "Pts+Asts": return pts + ast;
      case "Rebs+Asts": return reb + ast;
      case "Steals": return stl;
      case "Blocks": return blk;
      case "Stocks": return blk + stl;
      case "Turnovers": return to;
      case "Field Goals": return n(boxStats.fgm);
      case "FG Attempted": return n(boxStats.fga);
      case "3-PT Attempted": return n(boxStats.tpa);
      case "Free Throws Made": return n(boxStats.ftm);
      case "Free Throws Attempted": return n(boxStats.fta);
      case "Offensive Rebounds": return n(boxStats.oreb);
      case "Defensive Rebounds": return n(boxStats.dreb);
      case "Personal Fouls": return n(boxStats.pf);
      case "Double-Double": return [pts, reb, ast, stl, blk].filter((x) => x >= 10).length >= 2 ? 1 : 0;
      case "Triple-Double": return [pts, reb, ast, stl, blk].filter((x) => x >= 10).length >= 3 ? 1 : 0;
      case "Fantasy Score": return Number((pts + reb * 1.2 + ast * 1.5 + stl * 3 + blk * 3 - to).toFixed(1));
      default: return null;
    }
  }

  // ---------- ESPN + NBA CDN Fetching ----------
  function parseEspnScoreboard(json) {
    const events = json.events || [];
    return events.map((ev) => {
      const comp = (ev.competitions && ev.competitions[0]) || {};
      const competitors = comp.competitors || [];
      const homeRaw = competitors.find((c) => c.homeAway === "home") || competitors[0] || {};
      const awayRaw = competitors.find((c) => c.homeAway === "away") || competitors[1] || {};
      const mapTeam = (c) => {
        const t = c.team || {};
        const rec = (c.records || []).find((r) => r.type === "total") || (c.records || [])[0];
        return {
          id: String(t.id || ""),
          abbr: t.abbreviation || "",
          code: canonicalTeam(t.displayName || t.abbreviation),
          name: t.displayName || t.shortDisplayName || t.abbreviation || "",
          shortName: t.shortDisplayName || t.name || t.abbreviation || "",
          logo: t.logo || "",
          score: c.score != null && c.score !== "" ? Number(c.score) : null,
          record: rec ? rec.summary : "",
          winner: !!c.winner,
          linescores: (c.linescores || []).map((ls) => Number(ls.value ?? ls.displayValue ?? 0)),
        };
      };
      const st = ev.status || comp.status || {};
      const stType = st.type || {};
      const stateStr = stType.state || "pre"; // "pre" | "in" | "post"
      const bcasts = (comp.broadcasts || []).flatMap((b) => b.names || []).filter(Boolean);
      const odds0 = (comp.odds && comp.odds[0]) || null;
      return {
        id: String(ev.id),
        date: ev.date || comp.date || "",
        state: stateStr,
        statusDetail: stType.shortDetail || stType.detail || "",
        period: st.period || 0,
        clock: st.displayClock || "",
        away: mapTeam(awayRaw),
        home: mapTeam(homeRaw),
        broadcast: bcasts.slice(0, 2).join(", "),
        venue: comp.venue ? comp.venue.fullName : "",
        espnOdds: odds0 ? { details: odds0.details, overUnder: odds0.overUnder } : null,
      };
    });
  }

  function parseNbaCdnScoreboard(json) {
    const games = (json.scoreboard && json.scoreboard.games) || [];
    return games.map((g) => {
      const stateStr = g.gameStatus === 2 ? "in" : g.gameStatus === 3 ? "post" : "pre";
      const mapTeam = (t) => ({
        id: String(t.teamId || ""),
        abbr: t.teamTricode || "",
        code: canonicalTeam(t.teamTricode || t.teamName),
        name: `${t.teamCity || ""} ${t.teamName || ""}`.trim(),
        shortName: t.teamName || t.teamTricode || "",
        logo: "",
        score: g.gameStatus > 1 ? Number(t.score || 0) : null,
        record: t.wins != null ? `${t.wins}-${t.losses}` : "",
        winner: false,
        linescores: (t.periods || []).map((p) => Number(p.score || 0)),
      });
      return {
        id: String(g.gameId),
        date: g.gameTimeUTC || "",
        state: stateStr,
        statusDetail: g.gameStatusText || "",
        period: g.period || 0,
        clock: g.gameClock || "",
        away: mapTeam(g.awayTeam || {}),
        home: mapTeam(g.homeTeam || {}),
        broadcast: "",
        venue: "",
        espnOdds: null,
        isNbaCdn: true,
      };
    });
  }

  async function fetchSchedule(ymd, force) {
    const cached = gc.schedCache.get(ymd);
    if (!force && cached && Date.now() - cached.fetchedAt < 20000) {
      gc.games = cached.games;
      gc.source = cached.source;
      gc.schedError = "";
      return;
    }
    gc.loadingSched = true;
    gc.schedError = "";
    renderUI();

    const espnDate = ymd.replace(/-/g, "");
    try {
      const res = await fetch(`${ESPN_BASE}/scoreboard?dates=${espnDate}`);
      if (!res.ok) throw new Error(`ESPN HTTP ${res.status}`);
      const json = await res.json();
      const games = parseEspnScoreboard(json);
      gc.games = games;
      gc.source = "espn";
      gc.lastUpdated = new Date();
      gc.schedCache.set(ymd, { games, fetchedAt: Date.now(), source: "espn" });
    } catch (espnErr) {
      // Fallback to NBA CDN only if requesting today's slate
      if (ymd === todayCT()) {
        try {
          const r2 = await fetch(NBA_CDN_SCOREBOARD);
          if (!r2.ok) throw new Error(`NBA CDN HTTP ${r2.status}`);
          const j2 = await r2.json();
          const games = parseNbaCdnScoreboard(j2);
          gc.games = games;
          gc.source = "nba-cdn";
          gc.lastUpdated = new Date();
          gc.schedCache.set(ymd, { games, fetchedAt: Date.now(), source: "nba-cdn" });
        } catch (cdnErr) {
          gc.games = [];
          gc.schedError = `Live NBA schedule unavailable right now (${espnErr.message}).`;
        }
      } else {
        gc.games = [];
        gc.schedError = `Live NBA schedule unavailable right now (${espnErr.message}).`;
      }
    } finally {
      gc.loadingSched = false;
      renderUI();
      syncPolling();
    }
  }

  async function fetchGameSummary(eventId, silent) {
    if (!silent) {
      gc.loadingGame = true;
      gc.gameError = "";
      renderUI();
    }
    try {
      const res = await fetch(`${ESPN_BASE}/summary?event=${encodeURIComponent(eventId)}`);
      if (!res.ok) throw new Error(`ESPN summary HTTP ${res.status}`);
      const json = await res.json();
      if (gc.selectedId !== eventId) return; // user switched games mid-flight
      gc.summary = parseEspnSummary(json, eventId);
      gc.gameError = "";
      gc.lastUpdated = new Date();
      // Sync live score back to schedule card list
      const g = gc.games.find((x) => x.id === eventId);
      if (g && gc.summary) {
        g.state = gc.summary.state;
        g.statusDetail = gc.summary.statusDetail;
        g.away.score = gc.summary.away.score;
        g.home.score = gc.summary.home.score;
      }
    } catch (err) {
      if (gc.selectedId !== eventId) return;
      gc.gameError = `Game box score and play-by-play data unavailable right now (${err.message}).`;
    } finally {
      gc.loadingGame = false;
      renderUI();
      syncPolling();
    }
  }

  // ---------- ESPN Summary + Play-by-Play Parser ----------
  function parseMadeAtt(str) {
    if (!str || typeof str !== "string") return [0, 0];
    const parts = str.split("-");
    return [Number(parts[0]) || 0, Number(parts[1]) || 0];
  }

  function parseClockToSec(clockStr) {
    if (!clockStr) return 0;
    const s = String(clockStr).trim();
    if (s.includes(":")) {
      const [m, sec] = s.split(":");
      return (Number(m) || 0) * 60 + (Number(sec) || 0);
    }
    return Number(s) || 0;
  }

  function periodLen(p) {
    return p <= 4 ? 720 : 300;
  }

  function periodStartSec(p) {
    if (p <= 1) return 0;
    if (p <= 4) return (p - 1) * 720;
    return 2880 + (p - 5) * 300;
  }

  function playElapsedSec(period, clockStr) {
    const p = Math.max(1, Number(period) || 1);
    const rem = Math.min(periodLen(p), Math.max(0, parseClockToSec(clockStr)));
    return periodStartSec(p) + (periodLen(p) - rem);
  }

  function parseBoxPlayers(summaryJson) {
    const out = new Map(); // teamId -> { teamId, abbr, code, name, players: [] }
    const boxPlayers = (summaryJson.boxscore && summaryJson.boxscore.players) || [];
    for (const block of boxPlayers) {
      const t = block.team || {};
      const teamId = String(t.id || "");
      const statBlock = (block.statistics && block.statistics[0]) || {};
      const labels = statBlock.labels || [];
      const idx = (name) => labels.indexOf(name);
      const iMin = idx("MIN");
      const iPts = idx("PTS");
      const iFg = idx("FG");
      const i3pt = idx("3PT");
      const iFt = idx("FT");
      const iReb = idx("REB");
      const iAst = idx("AST");
      const iTo = idx("TO");
      const iStl = idx("STL");
      const iBlk = idx("BLK");
      const iOreb = idx("OREB");
      const iDreb = idx("DREB");
      const iPf = idx("PF");
      const iPm = idx("+/-");

      const players = (statBlock.athletes || []).map((a) => {
        const ath = a.athlete || {};
        const st = a.stats || [];
        const [fgm, fga] = parseMadeAtt(iFg >= 0 ? st[iFg] : "");
        const [tpm, tpa] = parseMadeAtt(i3pt >= 0 ? st[i3pt] : "");
        const [ftm, fta] = parseMadeAtt(iFt >= 0 ? st[iFt] : "");
        const minStr = iMin >= 0 ? st[iMin] || "" : "";
        const dnp = !!a.didNotPlay || !st.length;
        return {
          id: String(ath.id || ""),
          name: ath.displayName || ath.shortName || "",
          shortName: ath.shortName || ath.displayName || "",
          jersey: ath.jersey || "",
          pos: (ath.position && ath.position.abbreviation) || "",
          starter: !!a.starter,
          active: !!a.active,
          dnp,
          reason: a.reason || "",
          teamId,
          stats: dnp ? null : {
            minStr,
            min: Number(minStr) || 0,
            pts: Number(st[iPts]) || 0,
            fg: iFg >= 0 ? st[iFg] || "0-0" : "0-0",
            fgm, fga,
            tp: i3pt >= 0 ? st[i3pt] || "0-0" : "0-0",
            tpm, tpa,
            ft: iFt >= 0 ? st[iFt] || "0-0" : "0-0",
            ftm, fta,
            reb: Number(st[iReb]) || 0,
            ast: Number(st[iAst]) || 0,
            to: Number(st[iTo]) || 0,
            stl: Number(st[iStl]) || 0,
            blk: Number(st[iBlk]) || 0,
            oreb: Number(st[iOreb]) || 0,
            dreb: Number(st[iDreb]) || 0,
            pf: Number(st[iPf]) || 0,
            pm: iPm >= 0 ? Number(String(st[iPm] || "0").replace("+", "")) || 0 : 0,
          },
        };
      });

      out.set(teamId, {
        teamId,
        abbr: t.abbreviation || "",
        code: canonicalTeam(t.displayName || t.abbreviation),
        name: t.displayName || t.abbreviation || "",
        logo: t.logo || "",
        players,
      });
    }
    return out;
  }

  function analyzeGamecast(summaryJson, awayInfo, homeInfo, boxByTeam, gameState) {
    const plays = summaryJson.plays || [];
    const playerById = new Map();
    const playerTeam = new Map();

    const initTeam = (info) => {
      const box = boxByTeam.get(info.id);
      const players = box ? box.players : [];
      const starters = players.filter((p) => p.starter && !p.dnp).map((p) => p.id);
      for (const p of players) {
        playerById.set(p.id, p);
        playerTeam.set(p.id, info.id);
      }
      return {
        teamId: info.id,
        abbr: info.abbr,
        onCourt: new Set(starters),
        stintStartSec: 0,
        stintStartFor: 0,
        stintStartAgainst: 0,
        runningSec: new Map(),
        lastSubOutSec: new Map(),
        lastSubInSec: new Map(starters.map((id) => [id, 0])),
        maxBenchSec: new Map(),
        lineups: new Map(), // key -> { ids, durSec, ptsFor, ptsAgainst, pm, stints }
        fouls: new Map(), // pid -> { q1, h1, q3, total }
        timeline: new Map(), // pid -> { stints: [], fouls: [] }
        enteredFor: new Map(),
      };
    };

    const teams = new Map();
    teams.set(awayInfo.id, initTeam(awayInfo));
    teams.set(homeInfo.id, initTeam(homeInfo));

    const timelineFor = (tState, pid) => {
      let tl = tState.timeline.get(pid);
      if (!tl) {
        tl = { stints: [], fouls: [] };
        tState.timeline.set(pid, tl);
      }
      return tl;
    };

    const scoreFor = (tid, awayScore, homeScore) =>
      tid === awayInfo.id ? awayScore : homeScore;
    const scoreAgainst = (tid, awayScore, homeScore) =>
      tid === awayInfo.id ? homeScore : awayScore;

    const closeStint = (tState, nowSec, awayScore, homeScore) => {
      const dt = Math.max(0, nowSec - tState.stintStartSec);
      const sf = scoreFor(tState.teamId, awayScore, homeScore);
      const sa = scoreAgainst(tState.teamId, awayScore, homeScore);
      const dFor = sf - tState.stintStartFor;
      const dAg = sa - tState.stintStartAgainst;

      if (dt > 0 || dFor !== 0 || dAg !== 0) {
        const ids = [...tState.onCourt].sort();
        for (const pid of ids) {
          tState.runningSec.set(pid, (tState.runningSec.get(pid) || 0) + dt);
          const list = timelineFor(tState, pid).stints;
          const last = list[list.length - 1];
          if (last && last.active) {
            last.end += dt;
            last.pm += dFor - dAg;
          } else if (dt > 0) {
            list.push({
              start: tState.stintStartSec,
              end: tState.stintStartSec + dt,
              pm: dFor - dAg,
              active: true,
              enteredFor: tState.enteredFor.get(pid) || "",
              exitedFor: "",
            });
          }
        }
        if (ids.length > 0) {
          const key = ids.join(",");
          const cur = tState.lineups.get(key) || {
            ids,
            durSec: 0,
            ptsFor: 0,
            ptsAgainst: 0,
            pm: 0,
            stints: 0,
          };
          cur.durSec += dt;
          cur.ptsFor += dFor;
          cur.ptsAgainst += dAg;
          cur.pm += dFor - dAg;
          cur.stints += 1;
          tState.lineups.set(key, cur);
        }
      }
      tState.stintStartSec = nowSec;
      tState.stintStartFor = sf;
      tState.stintStartAgainst = sa;
    };

    const subFeed = [];
    let maxElapsed = 0;
    let lastAwayScore = 0;
    let lastHomeScore = 0;
    let maxPeriod = 1;

    for (const p of plays) {
      const period = (p.period && p.period.number) || 1;
      if (period > maxPeriod) maxPeriod = period;
      const clock = (p.clock && p.clock.displayValue) || "0:00";
      const elapsed = playElapsedSec(period, clock);
      if (elapsed > maxElapsed) maxElapsed = elapsed;

      const awayScore = p.awayScore != null ? Number(p.awayScore) : lastAwayScore;
      const homeScore = p.homeScore != null ? Number(p.homeScore) : lastHomeScore;
      lastAwayScore = awayScore;
      lastHomeScore = homeScore;

      const typeText = (p.type && p.type.text) || "";
      const text = p.text || "";
      const tid = p.team && p.team.id ? String(p.team.id) : "";

      // Track fouls by quarter/half
      if (/foul/i.test(typeText) && !/technical|delay|defense 3-second|team/i.test(typeText)) {
        const pid = p.participants && p.participants[0] && p.participants[0].athlete
          ? String(p.participants[0].athlete.id)
          : "";
        const ptid = playerTeam.get(pid) || tid;
        const tState = teams.get(ptid);
        if (pid && tState) {
          const f = tState.fouls.get(pid) || { q1: 0, h1: 0, q3: 0, total: 0 };
          f.total += 1;
          if (period === 1) f.q1 += 1;
          if (period <= 2) f.h1 += 1;
          if (period <= 3) f.q3 += 1;
          tState.fouls.set(pid, f);
          timelineFor(tState, pid).fouls.push({ period, clock, elapsed, text: text || typeText });
        }
      }

      // Track substitutions
      const isSub = typeText === "Substitution" || /enters the game for/i.test(text);
      if (isSub) {
        const parts = p.participants || [];
        const inId = parts[0] && parts[0].athlete ? String(parts[0].athlete.id) : "";
        const outId = parts[1] && parts[1].athlete ? String(parts[1].athlete.id) : "";
        const subTid = playerTeam.get(inId) || playerTeam.get(outId) || tid;
        const tState = teams.get(subTid);
        if (tState && (inId || outId)) {
          closeStint(tState, elapsed, awayScore, homeScore);
          if (outId) {
            tState.onCourt.delete(outId);
            const outList = timelineFor(tState, outId).stints;
            const outLast = outList[outList.length - 1];
            if (outLast && outLast.active) {
              outLast.active = false;
              const repl = playerById.get(inId);
              outLast.exitedFor = repl ? repl.name : "substitution";
            }
            tState.lastSubOutSec.set(outId, elapsed);
          }
          if (inId) {
            if (tState.lastSubOutSec.has(inId)) {
              const benchDur = elapsed - tState.lastSubOutSec.get(inId);
              if (benchDur > (tState.maxBenchSec.get(inId) || 0)) {
                tState.maxBenchSec.set(inId, benchDur);
              }
            }
            tState.onCourt.add(inId);
            tState.lastSubInSec.set(inId, elapsed);
            const replaced = playerById.get(outId);
            tState.enteredFor.set(inId, replaced ? replaced.name : "");
          }
          const inP = playerById.get(inId);
          const outP = playerById.get(outId);
          subFeed.push({
            period,
            clock,
            elapsed,
            teamId: subTid,
            teamSide: subTid === awayInfo.id ? "away" : "home",
            teamAbbr: tState.abbr,
            inName: inP ? inP.name : text.split(" enters ")[0] || "Player",
            outName: outP ? outP.name : (text.split(" for ")[1] || ""),
            inId,
            outId,
            awayScore,
            homeScore,
          });
        }
      }
    }

    // Determine final clock for closing open stints
    const finalSec = gameState === "post"
      ? periodStartSec(maxPeriod) + periodLen(maxPeriod)
      : maxElapsed;
    const finalAway = awayInfo.score != null ? awayInfo.score : lastAwayScore;
    const finalHome = homeInfo.score != null ? homeInfo.score : lastHomeScore;

    for (const tState of teams.values()) {
      closeStint(tState, finalSec, finalAway, finalHome);
    }

    // Build flags (Foul Trouble & Long Bench Stretch)
    const alerts = [];
    const flagsByPlayer = new Map(); // pid -> [{ text, cls }]

    const addFlag = (pid, p, teamAbbr, text, cls) => {
      if (!flagsByPlayer.has(pid)) flagsByPlayer.set(pid, []);
      flagsByPlayer.get(pid).push({ text, cls });
      alerts.push({ pid, name: p.name, teamAbbr, text, cls });
    };

    for (const tState of teams.values()) {
      const box = boxByTeam.get(tState.teamId);
      if (!box) continue;
      for (const p of box.players) {
        if (p.dnp || !p.stats) continue;
        const f = tState.fouls.get(p.id) || { q1: 0, h1: 0, q3: 0, total: p.stats.pf || 0 };
        const totalPf = p.stats.pf != null ? p.stats.pf : f.total;
        const q1Pf = Math.min(f.q1, totalPf);
        const h1Pf = Math.min(f.h1, totalPf);
        const q3Pf = Math.min(f.q3, totalPf);
        if (totalPf >= 6) {
          addFlag(p.id, p, tState.abbr, "Fouled Out (6 PF)", "danger");
        } else if (totalPf >= 5) {
          addFlag(p.id, p, tState.abbr, `Foul Trouble (${totalPf} PF)`, "danger");
        } else if (q3Pf >= 4 && (gameState === "in" ? maxPeriod <= 3 : true)) {
          addFlag(p.id, p, tState.abbr, `${q3Pf} PF thru Q3`, "danger");
        } else if (h1Pf >= 3) {
          addFlag(p.id, p, tState.abbr, `${h1Pf} PF in 1H`, "warn");
        } else if (q1Pf >= 2) {
          addFlag(p.id, p, tState.abbr, `${q1Pf} PF in Q1`, "warn");
        }

        const isRotation = p.starter || p.stats.min >= 10;
        if (isRotation) {
          if (gameState === "in" && !tState.onCourt.has(p.id) && tState.lastSubOutSec.has(p.id)) {
            const curBench = Math.max(0, finalSec - tState.lastSubOutSec.get(p.id));
            if (curBench >= 480) {
              addFlag(p.id, p, tState.abbr, `Bench ${fmtMinSec(curBench)}`, "bench");
            }
          } else if (gameState === "post") {
            const longest = tState.maxBenchSec.get(p.id) || 0;
            if (longest >= 720) {
              addFlag(p.id, p, tState.abbr, `Sat ${fmtMinSec(longest)} straight`, "bench");
            }
          }
        }
      }
    }

    return {
      teams,
      playerById,
      subFeed: subFeed.reverse(),
      alerts,
      flagsByPlayer,
      elapsedSec: finalSec,
      maxPeriod,
      hasPlays: plays.length > 0,
    };
  }

  function parseEspnSummary(json, eventId) {
    const header = json.header || {};
    const comp = (header.competitions && header.competitions[0]) || {};
    const competitors = comp.competitors || [];
    const homeRaw = competitors.find((c) => c.homeAway === "home") || competitors[0] || {};
    const awayRaw = competitors.find((c) => c.homeAway === "away") || competitors[1] || {};
    const mapTeam = (c) => {
      const t = c.team || {};
      const rec = (c.record || []).find((r) => r.type === "total") || (c.record || [])[0];
      return {
        id: String(t.id || ""),
        abbr: t.abbreviation || "",
        code: canonicalTeam(t.displayName || t.abbreviation),
        name: t.displayName || t.location || t.abbreviation || "",
        logo: (t.logos && t.logos[0] && t.logos[0].href) || "",
        score: c.score != null && c.score !== "" ? Number(c.score) : null,
        record: rec ? rec.displayValue || rec.summary || "" : "",
        winner: !!c.winner,
        linescores: (c.linescores || []).map((ls) => ls.displayValue ?? ls.value ?? "—"),
      };
    };
    const away = mapTeam(awayRaw);
    const home = mapTeam(homeRaw);
    const st = comp.status || {};
    const stType = st.type || {};
    const stateStr = stType.state || "pre";
    const boxByTeam = parseBoxPlayers(json);
    const gamecast = analyzeGamecast(json, away, home, boxByTeam, stateStr);

    const pick0 = (json.pickcenter && json.pickcenter[0]) || null;
    return {
      id: String(eventId),
      date: comp.date || "",
      state: stateStr,
      statusDetail: stType.shortDetail || stType.detail || "",
      period: st.period || 0,
      clock: st.displayClock || "",
      venue: json.gameInfo && json.gameInfo.venue ? json.gameInfo.venue.fullName : "",
      away,
      home,
      boxByTeam,
      gamecast,
      espnOdds: pick0 ? { details: pick0.details, overUnder: pick0.overUnder } : null,
    };
  }

  // ---------- Polling ----------
  function stopPolling() {
    if (gc.pollTimer) {
      clearInterval(gc.pollTimer);
      gc.pollTimer = null;
    }
  }

  function hasAnyLiveGame() {
    if (gc.selectedId && gc.summary) {
      return gc.summary.state === "in";
    }
    return gc.games.some((g) => g.state === "in");
  }

  function syncPolling() {
    stopPolling();
    if (!isSectionActive()) return;
    if (!hasAnyLiveGame()) return;
    gc.pollTimer = setInterval(() => {
      if (!isSectionActive() || !hasAnyLiveGame()) {
        stopPolling();
        return;
      }
      if (gc.selectedId) {
        fetchGameSummary(gc.selectedId, true);
      } else {
        fetchSchedule(gc.date, true);
      }
    }, POLL_MS);
  }

  // ---------- Rendering ----------
  function renderStatusBadge(game) {
    if (game.state === "in") {
      return `<span class="gc-live-pill"><span class="gc-live-dot"></span>${esc(game.statusDetail || "LIVE")}</span>`;
    }
    if (game.state === "post") {
      return `<span class="gc-status-pill final">${esc(game.statusDetail || "Final")}</span>`;
    }
    const ct = fmtTimeCT(game.date);
    return `<span class="gc-status-pill pre">${esc(ct || game.statusDetail || "Scheduled")}</span>`;
  }

  function renderScheduleView() {
    const liveCount = gc.games.filter((g) => g.state === "in").length;
    const isToday = gc.date === todayCT();
    let body = "";

    if (gc.loadingSched && !gc.games.length) {
      body = `<div class="gc-empty">Loading NBA schedule for ${esc(fmtDateLabel(gc.date))}…</div>`;
    } else if (gc.schedError) {
      body = `<div class="gc-empty">
        <div style="margin-bottom:10px">${esc(gc.schedError)}</div>
        <button type="button" class="gc-btn" data-gc-action="refresh">Retry</button>
      </div>`;
    } else if (!gc.games.length) {
      body = `<div class="gc-empty">No NBA games scheduled for ${esc(fmtDateLabel(gc.date))}.</div>`;
    } else {
      body = `<div class="gc-sched-grid">${gc.games.map((g) => {
        const lines = formatLinesForGame(g);
        const propsMap = getPropsMapForGame(g.away.code, g.home.code, g.date);
        const showScore = g.state !== "pre";
        const awayCls = g.state === "post" ? (g.away.winner ? "winner" : "loser") : "";
        const homeCls = g.state === "post" ? (g.home.winner ? "winner" : "loser") : "";
        return `<button type="button" class="gc-game-card ${g.state === "in" ? "is-live" : ""}" data-gc-open="${esc(g.id)}">
          <div class="gc-card-head">
            ${renderStatusBadge(g)}
            <span class="gc-card-bcast">${esc(g.broadcast || (g.state === "pre" ? "" : fmtTimeCT(g.date)))}</span>
          </div>
          <div class="gc-teams">
            <div class="gc-team-row ${awayCls}">
              <div class="gc-team-left">
                ${g.away.logo ? `<img class="gc-team-logo" src="${esc(g.away.logo)}" alt="" loading="lazy" />` : ""}
                <div>
                  <span class="gc-team-abbr">${esc(g.away.abbr)}</span>
                  <span class="gc-team-name">${esc(g.away.shortName)}</span>
                  ${g.away.record ? `<span class="gc-team-rec">(${esc(g.away.record)})</span>` : ""}
                </div>
              </div>
              <div class="gc-team-score">${showScore && g.away.score != null ? g.away.score : "—"}</div>
            </div>
            <div class="gc-team-row ${homeCls}">
              <div class="gc-team-left">
                ${g.home.logo ? `<img class="gc-team-logo" src="${esc(g.home.logo)}" alt="" loading="lazy" />` : ""}
                <div>
                  <span class="gc-team-abbr">${esc(g.home.abbr)}</span>
                  <span class="gc-team-name">${esc(g.home.shortName)}</span>
                  ${g.home.record ? `<span class="gc-team-rec">(${esc(g.home.record)})</span>` : ""}
                </div>
              </div>
              <div class="gc-team-score">${showScore && g.home.score != null ? g.home.score : "—"}</div>
            </div>
          </div>
          ${lines.chips.length ? `<div class="gc-card-lines">${lines.chips.map((c) => `<span class="gc-line-chip"><b>${esc(c.label)}</b>${esc(c.val)}</span>`).join("")}</div>` : ""}
          <div class="gc-card-foot">
            <span>${propsMap.count ? `${propsMap.allPlayers.size} players with props` : (g.state === "post" ? "Box Score & Gamecast" : "View matchup")}</span>
            <span>Open &rarr;</span>
          </div>
        </button>`;
      }).join("")}</div>`;
    }

    return `
      <div class="gc-topbar">
        <div class="gc-title-group">
          <div>
            <div class="gc-title">NBA Schedule &amp; Live Gamecast</div>
            <div class="gc-sub">${esc(fmtDateLabel(gc.date))} · ${gc.games.length} game${gc.games.length === 1 ? "" : "s"} · All times CT${liveCount ? ` · Auto-refreshing every 45s` : ""}</div>
          </div>
          ${liveCount ? `<span class="gc-live-pill"><span class="gc-live-dot"></span>${liveCount} Live</span>` : ""}
        </div>
        <div class="gc-date-nav">
          <button type="button" class="gc-btn" data-gc-date="-1">&larr; Prev</button>
          <input type="date" class="gc-date-input" id="gcDateInput" value="${esc(gc.date)}" aria-label="NBA schedule date" />
          ${!isToday ? `<button type="button" class="gc-btn" data-gc-date="today">Today</button>` : ""}
          <button type="button" class="gc-btn" data-gc-date="1">Next &rarr;</button>
          <button type="button" class="gc-btn" data-gc-action="refresh" title="Refresh scores">↻</button>
        </div>
      </div>
      ${body}
    `;
  }

  function renderPropChips(playerProps, boxStats, gameState, elapsedSec) {
    if (!playerProps || !playerProps.length) return `<span class="gc-sub">—</span>`;
    const elapsedMin = elapsedSec / 60;
    const shown = playerProps.slice(0, 4);
    return `<div class="gc-props-list">${shown.map((pr) => {
      const cur = boxStats ? statValueForProp(boxStats, pr.stat) : null;
      const line = pr.line;
      const pct = cur != null && line > 0 ? Math.min(100, Math.max(0, (cur / line) * 100)) : 0;
      const isHit = cur != null && cur > line;
      const isMiss = gameState === "post" && cur != null && cur <= line;
      const cls = isHit ? "hit" : isMiss ? "miss" : "";
      let meta = "";
      if (gameState === "pre" || cur == null) {
        meta = pr.pct != null ? `${Number(pr.pct).toFixed(0)}% hit` : pr.tier;
      } else if (isHit) {
        meta = "OVER ✓";
      } else if (gameState === "in" && elapsedMin >= 3) {
        const pace = (cur / elapsedMin) * 48;
        meta = `Pace ${pace.toFixed(1)}`;
      } else if (gameState === "post") {
        meta = "UNDER";
      }
      const valText = cur != null ? `${cur} / ${line}` : String(line);
      return `<div class="gc-prop-chip ${cls}" title="${esc(pr.stat)} line ${line}">
        <div class="gc-prop-top">
          <span class="gc-prop-stat">${esc(pr.shortStat)}</span>
          <span class="gc-prop-val">${esc(valText)}</span>
        </div>
        <div class="gc-prop-bar"><div class="gc-prop-fill" style="width:${pct.toFixed(0)}%"></div></div>
        <div class="gc-prop-meta"><span>${esc(meta)}</span>${pr.ev != null && gameState === "pre" ? `<span>${Number(pr.ev) >= 0 ? "+" : ""}${Number(pr.ev).toFixed(1)}% EV</span>` : ""}</div>
      </div>`;
    }).join("")}${playerProps.length > 4 ? `<span class="gc-status-pill">+${playerProps.length - 4} more</span>` : ""}</div>`;
  }

  function renderBoxTeamCard(teamInfo, boxBlock, propsMap, summary, embedded) {
    const gcData = summary.gamecast;
    const tState = gcData && gcData.teams.get(teamInfo.id);
    const onCourtSet = tState ? tState.onCourt : new Set();
    const q = embedded ? "" : gc.search.trim().toLowerCase();

    let players = boxBlock ? boxBlock.players.slice() : [];
    // Sort: active/played first (starters then by MIN desc), DNPs last
    players.sort((a, b) => {
      if (a.dnp !== b.dnp) return a.dnp ? 1 : -1;
      if (a.starter !== b.starter) return a.starter ? -1 : 1;
      return ((b.stats && b.stats.min) || 0) - ((a.stats && a.stats.min) || 0);
    });

    if (q) {
      players = players.filter((p) => p.name.toLowerCase().includes(q));
    }
    if (!embedded && gc.propsOnly) {
      players = players.filter((p) => lookupPlayerProps(propsMap, p.name).length > 0);
    }

    const rowsHtml = players.map((p) => {
      const pProps = lookupPlayerProps(propsMap, p.name);
      const isOnCourt = summary.state === "in" && (onCourtSet.has(p.id) || p.active);
      const flags = (gcData && gcData.flagsByPlayer.get(p.id)) || [];
      const canOpenPopup = !embedded && pProps.length > 0 && typeof openPlayerPopup === "function";
      const nameHtml = canOpenPopup
        ? `<button type="button" class="gc-player-btn" data-gc-popup="${esc(pProps[0].player)}">${esc(p.name)}</button>`
        : `<span style="font-weight:750">${esc(p.name)}</span>`;

      if (p.dnp || !p.stats) {
        return `<tr class="is-dnp">
          <td><div class="gc-player-cell">${nameHtml}<span class="gc-pos">${esc(p.pos)}</span></div></td>
          <td colspan="12" style="text-align:left;color:var(--muted)">${esc(p.reason || "DNP")}</td>
          <td class="gc-props-col">${renderPropChips(pProps, null, summary.state, gcData.elapsedSec)}</td>
        </tr>`;
      }
      const s = p.stats;
      const pm = fmtPM(s.pm);
      return `<tr class="${isOnCourt ? "is-oncourt" : ""}${embedded && embedded.focusId === p.id ? " pb-focus" : ""}">
        <td>
          <div class="gc-player-cell">
            ${isOnCourt ? `<span class="gc-oncourt-dot" title="On court now"></span>` : ""}
            ${nameHtml}
            ${p.pos ? `<span class="gc-pos">${esc(p.pos)}</span>` : ""}
            ${p.starter ? `<span class="gc-starter-tag">S</span>` : ""}
            ${flags.map((f) => `<span class="gc-flag ${f.cls}">${esc(f.text)}</span>`).join("")}
          </div>
        </td>
        <td>${esc(s.minStr || "0")}</td>
        <td style="font-weight:800;color:#fff">${s.pts}</td>
        <td>${s.reb}</td>
        <td>${s.ast}</td>
        <td>${esc(s.tp)}</td>
        <td>${esc(s.fg)}</td>
        <td>${esc(s.ft)}</td>
        <td>${s.stl}</td>
        <td>${s.blk}</td>
        <td>${s.to}</td>
        <td>${s.pf}</td>
        <td class="${pm.cls}">${pm.text}</td>
        <td class="gc-props-col">${renderPropChips(pProps, s, summary.state, gcData.elapsedSec)}</td>
      </tr>`;
    }).join("");

    return `<div class="gc-box-card">
      <div class="gc-box-head">
        <div class="gc-box-head-left">
          ${teamInfo.logo ? `<img class="gc-team-logo" src="${esc(teamInfo.logo)}" alt="" />` : ""}
          <span>${esc(teamInfo.name)}</span>
          ${teamInfo.score != null && summary.state !== "pre" ? `<span class="gc-status-pill final">${teamInfo.score}</span>` : ""}
        </div>
        <span class="gc-sub">${players.length} players</span>
      </div>
      <div class="gc-box-scroll">
        <table class="gc-box-table">
          <thead>
            <tr>
              <th>Player</th>
              <th>MIN</th>
              <th>PTS</th>
              <th>REB</th>
              <th>AST</th>
              <th>3PT</th>
              <th>FG</th>
              <th>FT</th>
              <th>STL</th>
              <th>BLK</th>
              <th>TO</th>
              <th>PF</th>
              <th>+/-</th>
              <th class="gc-props-col">Tonight's Props</th>
            </tr>
          </thead>
          <tbody>${rowsHtml || `<tr><td colspan="14" style="text-align:center;padding:18px;color:var(--muted)">No matching players.</td></tr>`}</tbody>
        </table>
      </div>
    </div>`;
  }

  function renderPreGamePropsBoard(summary, propsMap) {
    if (!propsMap.count) {
      return `<div class="gc-empty">Tip-off at ${esc(fmtTimeCT(summary.date) || summary.statusDetail)}. Box score and live prop tracking will appear once the game starts.</div>`;
    }
    const q = gc.search.trim().toLowerCase();
    let entries = [...propsMap.allPlayers.values()];
    if (q) entries = entries.filter((e) => e.player.toLowerCase().includes(q));
    entries.sort((a, b) => b.props.length - a.props.length || a.player.localeCompare(b.player));

    const rows = entries.map((e) => `<tr>
      <td>
        <div class="gc-player-cell">
          ${typeof openPlayerPopup === "function"
            ? `<button type="button" class="gc-player-btn" data-gc-popup="${esc(e.player)}">${esc(e.player)}</button>`
            : `<span style="font-weight:750">${esc(e.player)}</span>`}
        </div>
      </td>
      <td class="gc-props-col">${renderPropChips(e.props, null, "pre", 0)}</td>
    </tr>`).join("");

    return `<div class="gc-box-card">
      <div class="gc-box-head">
        <div class="gc-box-head-left"><span>Pre-Game Prop Board · ${esc(summary.away.abbr)} @ ${esc(summary.home.abbr)}</span></div>
        <span class="gc-sub">Tip-off ${esc(fmtTimeCT(summary.date))} · ${entries.length} players with lines</span>
      </div>
      <div class="gc-box-scroll">
        <table class="gc-box-table">
          <thead><tr><th>Player</th><th class="gc-props-col">Tonight's Standard Lines (Live progress starts at tip-off)</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>`;
  }

  function renderBoxScoreTab(summary, propsMap) {
    const awayBox = summary.boxByTeam.get(summary.away.id);
    const homeBox = summary.boxByTeam.get(summary.home.id);
    const hasStats = (awayBox && awayBox.players.some((p) => !p.dnp)) || (homeBox && homeBox.players.some((p) => !p.dnp));
    if (!hasStats) {
      return renderPreGamePropsBoard(summary, propsMap);
    }
    const parts = [];
    if (gc.teamFilter === "all" || gc.teamFilter === "away") {
      parts.push(renderBoxTeamCard(summary.away, awayBox, propsMap, summary));
    }
    if (gc.teamFilter === "all" || gc.teamFilter === "home") {
      parts.push(renderBoxTeamCard(summary.home, homeBox, propsMap, summary));
    }
    if (!propsMap.count && summary.state === "post") {
      parts.push(`<div class="gc-note">Note: Tonight's prop board only holds active upcoming slate lines, so historical finished games show box scores without prop overlays.</div>`);
    }
    return parts.join("");
  }

  function renderOnCourtPanel(teamInfo, tState, gcData, gameState) {
    const title = gameState === "in" ? `On Court Now · ${teamInfo.abbr}` : `Closing 5 · ${teamInfo.abbr}`;
    const onIds = tState ? [...tState.onCourt] : [];
    const key = onIds.slice().sort().join(",");
    const lineup = tState && tState.lineups.get(key);
    const pm = fmtPM(lineup ? lineup.pm : 0);

    const rows = onIds.map((pid) => {
      const p = gcData.playerById.get(pid);
      if (!p) return "";
      const runSec = (tState && tState.runningSec.get(pid)) || 0;
      const inSec = (tState && tState.lastSubInSec.get(pid)) ?? 0;
      const stintSec = Math.max(0, gcData.elapsedSec - inSec);
      const s = p.stats || {};
      const flags = gcData.flagsByPlayer.get(pid) || [];
      return `<div class="gc-court-row">
        <div class="gc-court-left">
          <span class="gc-oncourt-dot"></span>
          <span style="font-weight:750">${esc(p.name)}</span>
          <span class="gc-pos">${esc(p.pos)}</span>
          ${flags.map((f) => `<span class="gc-flag ${f.cls}">${esc(f.text)}</span>`).join("")}
        </div>
        <div class="gc-court-stats">
          <span><b>${s.pts ?? 0}</b>p <b>${s.reb ?? 0}</b>r <b>${s.ast ?? 0}</b>a</span>
          <span>PF <b>${s.pf ?? 0}</b></span>
          <span title="Running minutes (current stint)"><b>${fmtMinSec(runSec)}</b> <span style="font-size:10px">(${fmtMinSec(stintSec)})</span></span>
        </div>
      </div>`;
    }).join("");

    return `<div class="gc-panel">
      <div class="gc-sec-title">
        <span>${esc(title)}</span>
        <span class="gc-status-pill">${onIds.length} on floor</span>
      </div>
      <div class="gc-court-list">${rows || `<div class="gc-sub">No lineup data yet.</div>`}</div>
      ${lineup ? `<div class="gc-lineup-summary">
        <span>5-man unit together: <b>${fmtMinSec(lineup.durSec)}</b> (${lineup.ptsFor}-${lineup.ptsAgainst})</span>
        <span class="${pm.cls}">Lineup +/- ${pm.text}</span>
      </div>` : ""}
    </div>`;
  }

  function renderLineupsPanel(summary, gcData) {
    const renderTeamLineups = (teamInfo) => {
      const tState = gcData.teams.get(teamInfo.id);
      if (!tState) return "";
      const list = [...tState.lineups.values()]
        .filter((l) => l.durSec >= 30)
        .sort((a, b) => b.durSec - a.durSec)
        .slice(0, 6);
      if (!list.length) return `<div class="gc-sub">No lineups recorded.</div>`;
      return list.map((l) => {
        const pm = fmtPM(l.pm);
        const names = l.ids.map((id) => {
          const p = gcData.playerById.get(id);
          return p ? p.shortName : id;
        }).join(" · ");
        return `<div class="gc-stint-row">
          <div class="gc-stint-top">
            <span><b>${esc(teamInfo.abbr)}</b> · ${fmtMinSec(l.durSec)} (${l.stints} stint${l.stints === 1 ? "" : "s"})</span>
            <span>${l.ptsFor}-${l.ptsAgainst} · <span class="${pm.cls}">${pm.text}</span></span>
          </div>
          <div class="gc-stint-players">${esc(names)}</div>
        </div>`;
      }).join("");
    };

    return `<div class="gc-panel">
      <div class="gc-sec-title"><span>Lineup Plus-Minus (Top Units)</span><span class="gc-sub">From PBP stints</span></div>
      ${renderTeamLineups(summary.away)}
      <div style="height:8px"></div>
      ${renderTeamLineups(summary.home)}
      <div class="gc-note">Derived from ESPN play-by-play substitution events; minor clock-sync gaps can make totals approximate.</div>
    </div>`;
  }

  function periodLabel(p) {
    return p <= 4 ? `Q${p}` : (p === 5 ? "OT" : `OT${p - 4}`);
  }

  function renderSubFeedPanel(summary, gcData, embedded) {
    const onlyPlayer = !!(embedded && embedded.player && !embedded.allSubs);
    const filtered = embedded
      ? (onlyPlayer
        ? gcData.subFeed.filter((s) => s.inId === embedded.player.id || s.outId === embedded.player.id).slice().reverse()
        : gcData.subFeed)
      : (gc.subTeamFilter === "all"
        ? gcData.subFeed
        : gcData.subFeed.filter((s) => s.teamSide === gc.subTeamFilter));
    const embeddedControls = embedded
      ? (embedded.player
        ? `<div style="display:flex;gap:4px;flex-wrap:wrap"><button type="button" class="gc-btn sm ${onlyPlayer ? "on" : ""}" data-pb-subs="player">Only ${esc(embedded.player.name)}</button><button type="button" class="gc-btn sm ${!onlyPlayer ? "on" : ""}" data-pb-subs="all">All</button></div>`
        : "")
      : null;
    return `<div class="gc-panel">
      <div class="gc-sec-title">
        <span>Substitution Feed (${filtered.length})</span>
        ${embedded ? embeddedControls : `        <div style="display:flex;gap:4px">
          <button type="button" class="gc-btn sm ${gc.subTeamFilter === "all" ? "on" : ""}" data-gc-subteam="all">All</button>
          <button type="button" class="gc-btn sm ${gc.subTeamFilter === "away" ? "on" : ""}" data-gc-subteam="away">${esc(summary.away.abbr)}</button>
          <button type="button" class="gc-btn sm ${gc.subTeamFilter === "home" ? "on" : ""}" data-gc-subteam="home">${esc(summary.home.abbr)}</button>
        </div>
`}
      </div>
      <div class="gc-sub-feed">
        ${filtered.length ? filtered.map((s) => `<div class="gc-sub-row">
          <span class="gc-sub-time">${embedded ? periodLabel(s.period) : "Q" + s.period} ${esc(s.clock)}</span>
          <span class="gc-sub-team">${esc(s.teamAbbr)}</span>
          <div><span class="gc-sub-in">▲ ${esc(s.inName)}</span> <span class="gc-sub-out">▼ ${esc(s.outName)}</span></div>
          <span class="gc-sub-score">${s.awayScore}-${s.homeScore}</span>
        </div>`).join("") : `<div class="gc-sub">${embedded ? 'No substitutions recorded.' : 'No substitutions logged yet.'}</div>`}
      </div>
    </div>`;
  }

  function renderRunningMinutesPanel(summary, gcData, firstTeamId) {
    const renderTeam = (teamInfo) => {
      const tState = gcData.teams.get(teamInfo.id);
      const box = summary.boxByTeam.get(teamInfo.id);
      if (!tState || !box) return "";
      const activePlayers = box.players
        .filter((p) => !p.dnp && p.stats)
        .sort((a, b) => (tState.runningSec.get(b.id) || 0) - (tState.runningSec.get(a.id) || 0));
      const maxSec = Math.max(2880, gcData.elapsedSec || 2880);
      const rows = activePlayers.map((p) => {
        const on = tState.onCourt.has(p.id);
        const runSec = tState.runningSec.get(p.id) || 0;
        const pct = Math.min(100, (runSec / maxSec) * 100);
        const f = tState.fouls.get(p.id) || { q1: 0, h1: 0, q3: 0, total: p.stats.pf || 0 };
        const flags = gcData.flagsByPlayer.get(p.id) || [];
        let stretchText = "—";
        if (on) {
          const inAt = tState.lastSubInSec.get(p.id) ?? 0;
          stretchText = `On ${fmtMinSec(Math.max(0, gcData.elapsedSec - inAt))}`;
        } else if (tState.lastSubOutSec.has(p.id)) {
          const outAt = tState.lastSubOutSec.get(p.id);
          stretchText = summary.state === "in"
            ? `Off ${fmtMinSec(Math.max(0, gcData.elapsedSec - outAt))}`
            : `Max off ${fmtMinSec(tState.maxBenchSec.get(p.id) || 0)}`;
        }
        return `<tr class="${on && summary.state === "in" ? "is-oncourt" : ""}">
          <td><div class="gc-player-cell"><b>${esc(p.name)}</b> <span class="gc-pos">${esc(p.pos)}</span></div></td>
          <td><span class="gc-flag ${on ? "ok" : "bench"}">${on ? (summary.state === "in" ? "ON COURT" : "FINISHED") : "BENCH"}</span></td>
          <td>
            <div class="gc-min-bar-wrap">
              <span>${fmtMinSec(runSec)}</span>
              <span class="gc-min-bar"><span class="gc-min-fill" style="width:${pct.toFixed(0)}%"></span></span>
            </div>
          </td>
          <td>${esc(p.stats.minStr || "0")}</td>
          <td>${esc(stretchText)}</td>
          <td>${p.stats.pf ?? f.total} <span class="gc-sub">(1H: ${Math.min(f.h1, p.stats.pf ?? f.total)})</span></td>
          <td style="text-align:left">${flags.length ? flags.map((fl) => `<span class="gc-flag ${fl.cls}">${esc(fl.text)}</span>`).join(" ") : `<span class="gc-sub">—</span>`}</td>
        </tr>`;
      }).join("");

      return `<div class="gc-box-card">
        <div class="gc-box-head">
          <div class="gc-box-head-left">
            ${teamInfo.logo ? `<img class="gc-team-logo" src="${esc(teamInfo.logo)}" alt="" />` : ""}
            <span>Running Minutes &amp; Rotation · ${esc(teamInfo.name)}</span>
          </div>
        </div>
        <div class="gc-box-scroll">
          <table class="gc-box-table">
            <thead>
              <tr>
                <th>Player</th>
                <th>Status</th>
                <th>PBP Min</th>
                <th>Box Min</th>
                <th>Stint / Bench</th>
                <th>Fouls</th>
                <th style="text-align:left">Flags</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>`;
    };

    if (firstTeamId && firstTeamId === summary.home.id) {
      return renderTeam(summary.home) + renderTeam(summary.away);
    }
    return renderTeam(summary.away) + renderTeam(summary.home);
  }

  function renderGamecastTab(summary, embedded) {
    const gcData = summary.gamecast;
    if (!gcData || !gcData.hasPlays) {
      if (embedded) return '<div class="gc-empty">Play-by-play and substitution data is unavailable for this game.</div>';
      return `<div class="gc-empty">Play-by-play and substitution tracking will appear once the game tips off (${esc(fmtTimeCT(summary.date) || summary.statusDetail)}).</div>`;
    }

    const alertsHtml = `<div class="gc-alerts-bar">
      <div class="gc-sec-title"><span>Foul Trouble &amp; Bench Watch</span><span class="gc-sub">${gcData.alerts.length} flag${gcData.alerts.length === 1 ? "" : "s"}</span></div>
      ${gcData.alerts.length
        ? `<div class="gc-alerts-grid">${gcData.alerts.map((a) => `<div class="gc-alert-card"><b>${esc(a.teamAbbr)}</b><span>${esc(a.name)}</span><span class="gc-flag ${a.cls}">${esc(a.text)}</span></div>`).join("")}</div>`
        : `<div class="gc-sub">No foul-trouble or extended bench alerts right now.</div>`}
    </div>`;

    return `
      ${alertsHtml}
      <div class="gc-two-col">
        ${renderOnCourtPanel(summary.away, gcData.teams.get(summary.away.id), gcData, summary.state)}
        ${renderOnCourtPanel(summary.home, gcData.teams.get(summary.home.id), gcData, summary.state)}
      </div>
      <div class="gc-two-col">
        ${renderLineupsPanel(summary, gcData)}
        ${embedded && embedded.hideSubs ? "" : renderSubFeedPanel(summary, gcData, embedded)}
      </div>
      ${renderRunningMinutesPanel(summary, gcData, embedded && embedded.teamId)}
    `;
  }

  function renderGameDetailView() {
    const switcher = gc.games.length > 1
      ? `<div class="gc-switcher">${gc.games.map((g) => {
          const on = g.id === gc.selectedId ? "on" : "";
          const sc = g.state === "pre" ? fmtTimeCT(g.date).replace(" CT", "") : `${g.away.score ?? 0}-${g.home.score ?? 0}`;
          return `<button type="button" class="gc-sw-pill ${on}" data-gc-open="${esc(g.id)}">
            <span>${esc(g.away.abbr)} @ ${esc(g.home.abbr)}</span>
            <span style="color:var(--muted)">${esc(sc)}</span>
          </button>`;
        }).join("")}</div>`
      : "";

    if (gc.loadingGame && !gc.summary) {
      return `${switcher}
        <div class="gc-topbar">
          <button type="button" class="gc-btn" data-gc-action="back">&larr; Back to Schedule</button>
          <span class="gc-sub">Loading box score &amp; play-by-play…</span>
        </div>
        <div class="gc-empty">Loading live game data…</div>`;
    }

    if (gc.gameError && !gc.summary) {
      return `${switcher}
        <div class="gc-topbar">
          <button type="button" class="gc-btn" data-gc-action="back">&larr; Back to Schedule</button>
          <button type="button" class="gc-btn" data-gc-action="refresh">Retry</button>
        </div>
        <div class="gc-empty">${esc(gc.gameError)}</div>`;
    }

    const s = gc.summary;
    if (!s) return renderScheduleView();

    const lines = formatLinesForGame(s);
    const propsMap = getPropsMapForGame(s.away.code, s.home.code, s.date);
    const periods = Math.max(s.away.linescores.length, s.home.linescores.length);
    const linescoreHtml = periods > 0
      ? `<div class="gc-linescore"><table>
          <thead><tr><th>Team</th>${Array.from({ length: periods }, (_, i) => `<th>${i < 4 ? `Q${i + 1}` : `OT${i - 3}`}</th>`).join("")}<th>T</th></tr></thead>
          <tbody>
            <tr><td>${esc(s.away.abbr)}</td>${Array.from({ length: periods }, (_, i) => `<td>${esc(s.away.linescores[i] ?? "—")}</td>`).join("")}<td>${s.away.score ?? "—"}</td></tr>
            <tr><td>${esc(s.home.abbr)}</td>${Array.from({ length: periods }, (_, i) => `<td>${esc(s.home.linescores[i] ?? "—")}</td>`).join("")}<td>${s.home.score ?? "—"}</td></tr>
          </tbody>
        </table></div>`
      : "";

    const body = gc.subtab === "gamecast"
      ? renderGamecastTab(s)
      : renderBoxScoreTab(s, propsMap);

    return `
      ${switcher}
      <div class="gc-hero">
        <div class="gc-hero-top">
          <button type="button" class="gc-btn" data-gc-action="back">&larr; Schedule (${esc(fmtDateLabel(gc.date))})</button>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            ${s.state === "in" ? `<span class="gc-sub">Auto-refreshing every 45s</span>` : ""}
            ${gc.lastUpdated ? `<span class="gc-sub">Updated ${esc(fmtTimeCT(gc.lastUpdated.toISOString()))}</span>` : ""}
            <button type="button" class="gc-btn sm" data-gc-action="refresh">↻ Refresh</button>
          </div>
        </div>
        <div class="gc-hero-main">
          <div class="gc-hero-team away">
            ${s.away.logo ? `<img class="gc-hero-logo" src="${esc(s.away.logo)}" alt="" />` : ""}
            <div>
              <div class="gc-hero-tname">${esc(s.away.name)}</div>
              <div class="gc-hero-tmeta">Away ${s.away.record ? `· ${esc(s.away.record)}` : ""}</div>
            </div>
            ${s.state !== "pre" ? `<div class="gc-hero-score" style="margin-left:auto">${s.away.score ?? 0}</div>` : ""}
          </div>
          <div class="gc-hero-center">
            ${renderStatusBadge(s)}
            ${s.venue ? `<div class="gc-sub">${esc(s.venue)}</div>` : ""}
          </div>
          <div class="gc-hero-team home">
            ${s.state !== "pre" ? `<div class="gc-hero-score" style="margin-right:auto">${s.home.score ?? 0}</div>` : ""}
            <div>
              <div class="gc-hero-tname">${esc(s.home.name)}</div>
              <div class="gc-hero-tmeta">Home ${s.home.record ? `· ${esc(s.home.record)}` : ""}</div>
            </div>
            ${s.home.logo ? `<img class="gc-hero-logo" src="${esc(s.home.logo)}" alt="" />` : ""}
          </div>
        </div>
        ${linescoreHtml}
        ${lines.chips.length ? `<div class="gc-hero-lines">${lines.chips.map((c) => `<span class="gc-line-chip"><b>${esc(c.label)}</b>${esc(c.val)}</span>`).join("")}</div>` : ""}
      </div>

      <div class="gc-subtabs">
        <div class="gc-subtab-btns">
          <button type="button" class="gc-subtab ${gc.subtab === "box" ? "on" : ""}" data-gc-subtab="box">Box Score ${propsMap.count ? `&amp; Props (${propsMap.allPlayers.size})` : ""}</button>
          <button type="button" class="gc-subtab ${gc.subtab === "gamecast" ? "on" : ""}" data-gc-subtab="gamecast">Gamecast &amp; Lineups</button>
        </div>
        ${gc.subtab === "box" ? `<div class="gc-filters">
          <button type="button" class="gc-btn sm ${gc.teamFilter === "all" ? "on" : ""}" data-gc-team="all">Both</button>
          <button type="button" class="gc-btn sm ${gc.teamFilter === "away" ? "on" : ""}" data-gc-team="away">${esc(s.away.abbr)}</button>
          <button type="button" class="gc-btn sm ${gc.teamFilter === "home" ? "on" : ""}" data-gc-team="home">${esc(s.home.abbr)}</button>
          ${propsMap.count ? `<button type="button" class="gc-btn sm ${gc.propsOnly ? "on" : ""}" data-gc-action="toggle-props">Props only</button>` : ""}
          <input type="search" class="gc-search" id="gcSearchInput" placeholder="Filter player…" value="${esc(gc.search)}" />
        </div>` : ""}
      </div>

      ${body}
    `;
  }

  function renderUI() {
    const wrap = getWrap();
    if (!wrap) return;
    if (!isSectionActive()) {
      wrap.style.display = "none";
      document.body.classList.remove("gc-active");
      stopPolling();
      return;
    }
    document.body.classList.add("gc-active");
    wrap.style.display = "block";
    const activeEl = document.activeElement;
    const preserveSearch = activeEl && activeEl.id === "gcSearchInput";
    const selStart = preserveSearch ? activeEl.selectionStart : null;

    wrap.innerHTML = gc.selectedId ? renderGameDetailView() : renderScheduleView();

    if (preserveSearch) {
      const inp = document.getElementById("gcSearchInput");
      if (inp) {
        inp.focus();
        if (selStart != null) inp.setSelectionRange(selStart, selStart);
      }
    }
  }

  // ---------- Event Delegation ----------
  document.addEventListener("click", (e) => {
    const wrap = getWrap();
    if (!wrap || !wrap.contains(e.target)) return;

    const openBtn = e.target.closest("[data-gc-open]");
    if (openBtn) {
      const id = openBtn.dataset.gcOpen;
      if (id) {
        gc.selectedId = id;
        gc.summary = null;
        gc.teamFilter = "all";
        gc.subTeamFilter = "all";
        gc.search = "";
        fetchGameSummary(id, false);
      }
      return;
    }

    const dateBtn = e.target.closest("[data-gc-date]");
    if (dateBtn) {
      const v = dateBtn.dataset.gcDate;
      gc.selectedId = null;
      gc.summary = null;
      gc.date = v === "today" ? todayCT() : shiftDate(gc.date, Number(v));
      fetchSchedule(gc.date, false);
      return;
    }

    const subtabBtn = e.target.closest("[data-gc-subtab]");
    if (subtabBtn) {
      gc.subtab = subtabBtn.dataset.gcSubtab;
      renderUI();
      return;
    }

    const teamBtn = e.target.closest("[data-gc-team]");
    if (teamBtn) {
      gc.teamFilter = teamBtn.dataset.gcTeam;
      renderUI();
      return;
    }

    const subTeamBtn = e.target.closest("[data-gc-subteam]");
    if (subTeamBtn) {
      gc.subTeamFilter = subTeamBtn.dataset.gcSubteam;
      renderUI();
      return;
    }

    const popBtn = e.target.closest("[data-gc-popup]");
    if (popBtn && typeof openPlayerPopup === "function") {
      openPlayerPopup(popBtn.dataset.gcPopup);
      return;
    }

    const actBtn = e.target.closest("[data-gc-action]");
    if (actBtn) {
      const act = actBtn.dataset.gcAction;
      if (act === "back") {
        gc.selectedId = null;
        gc.summary = null;
        renderUI();
        syncPolling();
      } else if (act === "refresh") {
        if (gc.selectedId) fetchGameSummary(gc.selectedId, false);
        else fetchSchedule(gc.date, true);
      } else if (act === "toggle-props") {
        gc.propsOnly = !gc.propsOnly;
        renderUI();
      }
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target && e.target.id === "gcDateInput" && e.target.value) {
      gc.selectedId = null;
      gc.summary = null;
      gc.date = e.target.value;
      fetchSchedule(gc.date, false);
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target && e.target.id === "gcSearchInput") {
      gc.search = e.target.value || "";
      renderUI();
    }
  });

  // ---------- Completed-game research inside the player popup ----------
  const pbSchedCache = new Map();
  const pbSummaryCache = new Map();
  let pbView = null;

  async function pbFetchJson(url) {
    const ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctl ? setTimeout(() => ctl.abort(), 15000) : null;
    try {
      const res = await fetch(url, ctl ? { signal: ctl.signal } : undefined);
      if (!res.ok) throw new Error("ESPN HTTP " + res.status);
      return await res.json();
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function pbCached(map, key, loader, isFinal, limit) {
    const hit = map.get(key);
    if (hit && (hit.pending || hit.final || Date.now() - hit.at < 30000)) return hit.promise;
    const entry = { pending: true, final: false, at: Date.now(), promise: null };
    entry.promise = (async () => {
      try {
        const value = await loader();
        entry.pending = false;
        entry.at = Date.now();
        entry.final = isFinal(value);
        return value;
      } catch (err) {
        if (map.get(key) === entry) map.delete(key);
        throw err;
      }
    })();
    map.delete(key);
    map.set(key, entry);
    while (map.size > limit) map.delete(map.keys().next().value);
    return entry.promise;
  }

  // Game-log dates are US calendar dates, not UTC instants. Keep their day unchanged.
  function pbGameDate(raw) {
    const s = String(raw || "").trim();
    let y, m, d;
    let hit = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (hit) {
      m = Number(hit[1]); d = Number(hit[2]); y = Number(hit[3]);
    } else if ((hit = s.match(/^(\d{4})-(\d{2})-(\d{2})$/))) {
      y = Number(hit[1]); m = Number(hit[2]); d = Number(hit[3]);
    } else if (/^\d{4}-\d{2}-\d{2}T/.test(s)) {
      const dt = new Date(s);
      if (Number.isNaN(dt.getTime())) return "";
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Chicago", year: "numeric", month: "numeric", day: "numeric",
      }).formatToParts(dt);
      const get = (type) => Number(parts.find((p) => p.type === type).value);
      y = get("year"); m = get("month"); d = get("day");
    } else {
      return "";
    }
    const check = new Date(Date.UTC(y, m - 1, d));
    if (check.getUTCFullYear() !== y || check.getUTCMonth() !== m - 1 || check.getUTCDate() !== d) return "";
    return y + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0");
  }

  function pbSchedule(ymd) {
    return pbCached(pbSchedCache, ymd, async () => {
      const json = await pbFetchJson(ESPN_BASE + "/scoreboard?dates=" + ymd.replace(/-/g, ""));
      return parseEspnScoreboard(json);
    }, (games) => games.length > 0 && games.every((g) => g.state === "post"), 100);
  }

  function pbSummary(id) {
    return pbCached(pbSummaryCache, id, async () => {
      const json = await pbFetchJson(ESPN_BASE + "/summary?event=" + encodeURIComponent(id));
      const summary = parseEspnSummary(json, id);
      if (![...summary.boxByTeam.values()].some((b) => b.players.length)) {
        throw new Error("ESPN has no box score for this game yet.");
      }
      return summary;
    }, (s) => s.state === "post" && s.gamecast && s.gamecast.hasPlays, 30);
  }

  async function pbLoad(view) {
    const g = view.game;
    const ymd = pbGameDate(g.date);
    if (!ymd) throw new Error("This game log row does not have a usable date.");
    const parts = String(g.match || "").trim().split(/\s+/).filter(Boolean);
    const team = canonicalTeam(parts.length === 3 ? parts[0] : g.team);
    const opp = canonicalTeam(parts.length === 3 ? parts[2] : g.opp);
    if (!team || !opp) throw new Error("This game log row does not identify both teams.");
    view.ymd = ymd;

    const find = (games) => {
      const matches = games.filter((x) =>
        (x.home.code === team && x.away.code === opp) ||
        (x.home.code === opp && x.away.code === team));
      const rank = (x) => {
        if (/postpon|cancel/i.test(x.statusDetail)) return 3;
        return x.state === "post" ? 0 : x.state === "in" ? 1 : 2;
      };
      return matches.slice().sort((a, b) => rank(a) - rank(b))[0] || null;
    };

    let event = find(await pbSchedule(ymd));
    // Only if the recorded date has no match, allow for a one-day difference in time zones.
    if (!event) {
      for (const delta of [-1, 1]) {
        event = find(await pbSchedule(shiftDate(ymd, delta)));
        if (event) break;
      }
    }
    if (!event) throw new Error("No ESPN game was found for " + team + " vs " + opp + " on " + fmtDateLabel(ymd) + ".");
    view.eventId = event.id;
    if (event.state === "pre") throw new Error("This game has not started, or ESPN marked it " + (event.statusDetail || "as not started") + ".");
    const summary = await pbSummary(event.id);
    const codes = [summary.home.code, summary.away.code];
    if (!codes.includes(team) || !codes.includes(opp)) throw new Error("The ESPN box score does not match the teams in this game log.");
    const teamInfo = summary.home.code === team ? summary.home : summary.away;
    const oppInfo = summary.home.code === team ? summary.away : summary.home;

    const compact = (n) => normPlayer(n).replace(/\s+/g, "");
    const loose = (n) => normPlayerLoose(n).replace(/\s+/g, "");
    let player = null;
    const own = summary.boxByTeam.get(teamInfo.id);
    const other = summary.boxByTeam.get(oppInfo.id);
    for (const group of [own ? own.players : [], other ? other.players : []]) {
      for (const fn of [normPlayer, compact, loose]) {
        const hits = group.filter((p) => fn(p.name) && fn(p.name) === fn(g.player));
        if (hits.length === 1) { player = hits[0]; break; }
      }
      if (player) break;
    }
    return { summary, teamInfo, oppInfo, player };
  }

  function pbClock(sec, period) {
    const rem = Math.max(0, periodStartSec(period) + periodLen(period) - sec);
    if (rem > 0 && rem < 60 && Math.abs(rem - Math.round(rem)) > 0.001) return rem.toFixed(1);
    return fmtMinSec(rem);
  }

  function pbRenderTimeline(data) {
    const { summary, teamInfo, player } = data;
    const gcData = summary.gamecast;
    if (!gcData.hasPlays) return '<div class="gc-empty">Play-by-play data is unavailable for this game, so the stint timeline cannot be shown.</div>';
    if (!player) return "";
    if (player.dnp || !player.stats) return '<div class="gc-note">' + esc(player.name) + " did not play: " + esc(player.reason || "DNP") + "</div>";
    const tState = gcData.teams.get(player.teamId) || gcData.teams.get(teamInfo.id);
    const tl = (tState && tState.timeline.get(player.id)) || { stints: [], fouls: [] };
    if (!tl.stints.length) return '<div class="gc-note">No stint data is available for this player.</div>';

    const periodOf = (sec) => {
      let p = 1;
      while (p < gcData.maxPeriod && sec >= periodStartSec(p + 1)) p += 1;
      return p;
    };
    const rows = [];
    for (let p = 1; p <= gcData.maxPeriod; p += 1) {
      const qs = periodStartSec(p);
      const len = periodLen(p);
      const qe = qs + len;
      const segs = tl.stints
        .map((st) => ({ st, a: Math.max(qs, st.start), b: Math.min(qe, st.end) }))
        .filter((x) => x.b > x.a);
      const fouls = tl.fouls.filter((f) => f.period === p);
      const total = segs.reduce((n, x) => n + x.b - x.a, 0);
      const bars = segs.map((x) => {
        const label = periodLabel(p) + " " + pbClock(x.a, p) + " → " + pbClock(x.b, p);
        return `<span class="pb-bar-on" style="left:${((x.a - qs) / len * 100).toFixed(2)}%;width:${((x.b - x.a) / len * 100).toFixed(2)}%" title="${esc(label)}"></span>`;
      }).join("");
      const foulMarks = fouls.map((f) => {
        const left = Math.max(0, Math.min(100, (f.elapsed - qs) / len * 100));
        return `<span class="pb-foul-mark" style="left:${left.toFixed(2)}%" title="${esc(periodLabel(p) + " " + f.clock + " · " + f.text)}"></span>`;
      }).join("");
      const details = segs.map((x) => {
        let enter, leave;
        if (x.st.start < qs) enter = "Stayed on court";
        else if (x.st.start === 0 && player.starter) enter = "Started";
        else enter = x.st.enteredFor ? "In for " + x.st.enteredFor : "Checked in";
        if (x.st.end > qe) leave = "Stayed on court";
        else if (x.st.exitedFor) leave = x.st.exitedFor === "substitution" ? "Checked out" : "Out for " + x.st.exitedFor;
        else if (x.st.end >= gcData.elapsedSec && summary.state === "post") leave = "Finished game";
        else leave = "Checked out";
        return `<div class="pb-seg"><b>${esc(pbClock(x.a, p))} → ${esc(pbClock(x.b, p))}</b><span>${esc(enter)} · ${esc(leave)}</span><span class="gc-sub">${fmtMinSec(x.b - x.a)}</span></div>`;
      }).join("");
      rows.push(`<div class="pb-quarter">
        <div class="pb-q">${periodLabel(p)}</div>
        <div class="pb-q-main">
          <div class="pb-bar" aria-label="${periodLabel(p)}: ${fmtMinSec(total)} on court">${bars}${foulMarks}</div>
          <div class="pb-segs">${details || '<div class="gc-sub">Did not play this period</div>'}</div>
          ${fouls.length ? `<div class="pb-fouls">Fouls: ${fouls.map((f) => esc(f.clock)).join(", ")}</div>` : ""}
        </div>
        <div class="pb-q-total">${fmtMinSec(total)}</div>
      </div>`);
    }
    const stintRows = tl.stints.map((st, i) => {
      const startP = periodOf(st.start);
      const endP = periodOf(Math.max(st.start, st.end - 0.001));
      const pm = fmtPM(st.pm);
      return `<tr><td>Stint ${i + 1}</td><td>${periodLabel(startP)} ${esc(pbClock(st.start, startP))}</td><td>${periodLabel(endP)} ${esc(pbClock(st.end, endP))}</td><td>${fmtMinSec(st.end - st.start)}</td><td class="${pm.cls}">${pm.text}</td></tr>`;
    }).join("");
    const total = tl.stints.reduce((n, st) => n + st.end - st.start, 0);
    return `<div class="pb-timeline">
      <div class="gc-sec-title"><span>Stint Timeline</span><span class="pb-legend"><i class="pb-key"></i>On court <i class="pb-key foul"></i>Foul · ${fmtMinSec(total)} total</span></div>
      ${rows.join("")}
      <details class="pb-details">
        <summary>All ${tl.stints.length} continuous stint${tl.stints.length === 1 ? "" : "s"} and plus-minus</summary>
        <div class="gc-box-scroll"><table class="gc-box-table">
          <thead><tr><th>Stint</th><th>In</th><th>Out</th><th>Time</th><th>+/-</th></tr></thead>
          <tbody>${stintRows}</tbody>
        </table></div>
      </details>
      <div class="gc-note">Times are game-clock time remaining. Stints are derived from ESPN play-by-play and may differ slightly from official minutes.</div>
    </div>`;
  }

  function pbRenderPlayer(data, fallbackName) {
    const { summary, teamInfo, player } = data;
    if (!player) return `<div class="gc-empty">${esc(fallbackName)} was not found in this ESPN box score. The full game is shown below.</div>`;
    const gcData = summary.gamecast;
    const flags = gcData.flagsByPlayer.get(player.id) || [];
    const st = player.stats;
    const pm = st ? fmtPM(st.pm) : null;
    const stats = st ? [
      ["MIN", st.minStr || "0"], ["PTS", st.pts], ["REB", st.reb], ["AST", st.ast],
      ["STL", st.stl], ["BLK", st.blk], ["TO", st.to], ["PF", st.pf],
      ["FG", st.fg], ["3PT", st.tp], ["FT", st.ft], ["+/-", pm.text],
    ] : [];
    return `<section class="gc-panel pb-player">
      <div class="pb-player-head">
        <h3>${esc(player.name)}</h3>
        <span class="gc-sub">${esc(teamInfo.abbr)} · ${player.dnp ? "Did not play" : player.starter ? "Starter" : "Bench"}</span>
        ${flags.map((f) => `<span class="gc-flag ${f.cls}">${esc(f.text)}</span>`).join("")}
      </div>
      ${stats.length ? `<div class="pb-stats">${stats.map(([k, v]) => `<div><span>${k}</span><b>${esc(v)}</b></div>`).join("")}</div>` : ""}
      ${pbRenderTimeline(data)}
    </section>`;
  }

  function pbRender(view) {
    if (!view || view !== pbView || !view.panel) return;
    const g = view.game;
    const ymd = view.ymd || pbGameDate(g.date);
    const dateLabel = ymd ? fmtDateLabel(ymd) : String(g.date || "");
    let body = "";
    if (view.error) {
      body = `<div class="gc-empty" role="status"><b>Game data unavailable.</b><div style="margin-top:6px">${esc(view.error)}</div><button type="button" class="gc-btn" data-pb-retry="1" style="margin-top:14px">Retry</button></div>`;
    } else if (!view.data) {
      body = '<div class="gc-empty" role="status">Loading box score and gamecast…</div>';
    } else {
      const { summary: s, teamInfo, oppInfo, player } = view.data;
      const embedded = { focusId: player ? player.id : "", player, teamId: teamInfo.id, allSubs: view.allSubs };
      const emptyProps = { count: 0 };
      const box = (t) => {
        const b = s.boxByTeam.get(t.id);
        return b ? renderBoxTeamCard(t, b, emptyProps, s, embedded)
          : `<div class="gc-empty">Box score data unavailable for ${esc(t.name)}.</div>`;
      };
      const subs = s.gamecast.hasPlays
        ? renderSubFeedPanel(s, s.gamecast, embedded)
        : '<div class="gc-empty">Substitution data is unavailable for this game.</div>';
      const periods = Math.max(s.away.linescores.length, s.home.linescores.length);
      const linescore = periods ? `<details class="pb-details"><summary>Scoring by quarter</summary><div class="gc-box-scroll"><table class="gc-box-table">
        <thead><tr><th>Team</th>${Array.from({ length: periods }, (_, i) => "<th>" + periodLabel(i + 1) + "</th>").join("")}<th>T</th></tr></thead>
        <tbody>${[s.away, s.home].map((t) => `<tr><td>${esc(t.abbr)}</td>${Array.from({ length: periods }, (_, i) => "<td>" + esc(t.linescores[i] ?? "—") + "</td>").join("")}<td>${esc(t.score ?? "—")}</td></tr>`).join("")}</tbody>
      </table></div></details>` : "";
      body = `
        <section class="gc-panel pb-score">
          <div class="pb-score-main">
            <span>${esc(s.away.name)} <b>${esc(s.away.score ?? "—")}</b></span>
            <span class="gc-sub">@</span>
            <span>${esc(s.home.name)} <b>${esc(s.home.score ?? "—")}</b></span>
          </div>
          <div class="gc-sub">${esc(dateLabel)} · ${esc(s.statusDetail || (s.state === "post" ? "Final" : ""))}${s.venue ? " · " + esc(s.venue) : ""}</div>
          ${linescore}
        </section>
        ${pbRenderPlayer(view.data, g.player)}
        <div class="pb-subs">${subs}</div>
        <div class="gc-subtabs">
          <div class="gc-subtab-btns">
            <button type="button" class="gc-subtab ${view.tab === "box" ? "on" : ""}" data-pb-tab="box">Full Box Score</button>
            <button type="button" class="gc-subtab ${view.tab === "gamecast" ? "on" : ""}" data-pb-tab="gamecast">Gamecast &amp; Lineups</button>
          </div>
        </div>
        <div class="pb-game-content">${view.tab === "gamecast"
          ? renderGamecastTab(s, { ...embedded, hideSubs: true })
          : box(teamInfo) + box(oppInfo)}</div>`;
    }
    const opened = [...view.panel.querySelectorAll("details")].map((d) => d.open);
    view.panel.innerHTML = `
      <div class="pb-top">
        <button type="button" class="gc-btn" data-pb-back="1">← Back to game log</button>
        <span class="pb-title">${esc(g.match || (g.team + " vs " + g.opp))} · ${esc(dateLabel)}</span>
      </div>
      ${body}`;
    [...view.panel.querySelectorAll("details")].forEach((d, i) => { if (opened[i]) d.open = true; });
    view.panel.querySelectorAll(".gc-box-table tbody tr").forEach((tr) => {
      const first = tr.querySelector("td:first-child b");
      if (first && view.data && view.data.player && first.textContent.trim() === view.data.player.name) tr.classList.add("pb-focus");
    });
  }

  function pbMount(view) {
    const card = document.getElementById("popupCard");
    const pane = card && card.querySelector('.pop-pane[data-pop-pane="log"]');
    if (!pane) return false;
    const list = document.createElement("div");
    list.className = "pb-original";
    while (pane.firstChild) list.appendChild(pane.firstChild);
    list.hidden = true;
    const panel = document.createElement("div");
    panel.className = "pb-view";
    pane.append(list, panel);
    view.pane = pane;
    view.list = list;
    view.panel = panel;
    pbRender(view);
    return true;
  }

  function pbShowTop(view) {
    const card = document.getElementById("popupCard");
    const body = view.pane && view.pane.closest(".pop-body");
    if (body) body.scrollTop = 0;
    if (card && view.panel && card.scrollHeight > card.clientHeight) {
      const tabs = card.querySelector(".pop-tabs");
      if (tabs) tabs.scrollIntoView({ block: "start" });
    }
  }

  async function pbStart(view) {
    view.error = "";
    view.data = null;
    pbRender(view);
    try {
      const data = await pbLoad(view);
      if (pbView !== view) return;
      view.data = data;
    } catch (err) {
      if (pbView !== view) return;
      view.error = err && err.name === "AbortError"
        ? "ESPN took too long to respond. Try again."
        : (err && err.message) || "The game could not be loaded.";
    }
    try {
      pbRender(view);
    } catch (err) {
      view.data = null;
      view.error = "The game data could not be displayed.";
      pbRender(view);
    }
  }

  function pbBack() {
    const view = pbView;
    if (!view) return;
    pbView = null;
    if (view.pane && view.pane.isConnected) {
      while (view.list.firstChild) view.pane.appendChild(view.list.firstChild);
      view.list.remove();
      view.panel.remove();
      const card = document.getElementById("popupCard");
      const body = view.pane.closest(".pop-body");
      if (body) body.scrollTop = view.bodyScroll;
      if (card) card.scrollTop = view.cardScroll;
      const button = view.button && view.button.isConnected
        ? view.button
        : [...view.pane.querySelectorAll("[data-pb-game]")].find((b) => b.dataset.pbGame === view.raw);
      if (button) button.focus({ preventScroll: true });
      if (body) body.scrollTop = view.bodyScroll;
      if (card) card.scrollTop = view.cardScroll;
    }
  }

  document.addEventListener("click", (e) => {
    if (!e.target || !e.target.closest) return;
    const open = e.target.closest("#popupCard [data-pb-game]");
    if (open) {
      let game;
      try { game = JSON.parse(open.dataset.pbGame); } catch (_) { return; }
      const card = document.getElementById("popupCard");
      const body = open.closest(".pop-body");
      if (pbView) pbBack();
      const view = {
        game,
        raw: open.dataset.pbGame,
        button: open,
        key: typeof state !== "undefined" ? state.popupKey : "",
        bodyScroll: body ? body.scrollTop : 0,
        cardScroll: card ? card.scrollTop : 0,
        tab: "box",
        allSubs: false,
        data: null,
        error: "",
      };
      pbView = view;
      if (!pbMount(view)) { pbView = null; return; }
      pbShowTop(view);
      const back = view.panel.querySelector("[data-pb-back]");
      if (back) back.focus({ preventScroll: true });
      pbStart(view);
      return;
    }
    const control = e.target.closest("#popupCard .pb-view button");
    if (!control || !pbView) return;
    if (control.hasAttribute("data-pb-back")) {
      pbBack();
    } else if (control.hasAttribute("data-pb-retry")) {
      if (pbView.ymd) {
        [pbView.ymd, shiftDate(pbView.ymd, -1), shiftDate(pbView.ymd, 1)].forEach((d) => pbSchedCache.delete(d));
      }
      if (pbView.eventId) pbSummaryCache.delete(pbView.eventId);
      pbStart(pbView);
    } else if (control.hasAttribute("data-pb-tab")) {
      pbView.tab = control.dataset.pbTab;
      pbRender(pbView);
      const again = pbView.panel.querySelector('[data-pb-tab="' + pbView.tab + '"]');
      if (again) again.focus({ preventScroll: true });
    } else if (control.hasAttribute("data-pb-subs")) {
      pbView.allSubs = control.dataset.pbSubs === "all";
      pbRender(pbView);
    }
  });

  window.nbaPastBox = {
    toEspnDate: (raw) => pbGameDate(raw).replace(/-/g, ""),
    preparePopup(key) {
      if (!pbView) return;
      const popup = document.getElementById("popup");
      if (!popup || popup.hidden || pbView.key !== key) pbView = null;
    },
    restorePopup() {
      if (!pbView) return;
      if (!pbMount(pbView)) { pbView = null; return; }
      if (typeof state !== "undefined") {
        state.popupTab = "log";
        const card = document.getElementById("popupCard");
        card.querySelectorAll("[data-pop-tab]").forEach((b) => b.classList.toggle("on", b.dataset.popTab === "log"));
        card.querySelectorAll("[data-pop-pane]").forEach((p) => { p.hidden = p.dataset.popPane !== "log"; });
      }
    },
    reset() { pbView = null; },
  };

  // ---------- Public Hooks for app.js ----------
  window.renderNbaGamecast = function () {
    renderUI();
    if (!gc.games.length && !gc.loadingSched && !gc.schedError) {
      fetchSchedule(gc.date, false);
    } else {
      syncPolling();
    }
  };

  window.stopNbaGamecastPolling = function () { document.body.classList.remove("gc-active"); stopPolling(); };
})();
