const DATA_URLS = {
  nfl: "./data/nfl-props.json",
  cfb: "./data/cfb-props.json",
  mlb: "./data/mlb-props.json",
  soccer: "./data/soccer-props.json",
  wnba: "./data/wnba-props.json",
  nba: "./data/nba-props.json",
  cbb: "./data/cbb-props.json",
  nhl: "./data/nhl-props.json",
};
const INTEL_URL = "./data/nfl-intel.json";
const NBA_INTEL_URL = "./data/nba-intel.json";
const NBA_LINKS_URL = "https://raw.githubusercontent.com/925Sports/odds-pipeline/main/data/nba_links.json";
const SPORT_LABEL = { nfl: "NFL", cfb: "CFB", mlb: "MLB", soccer: "SOCCER", wnba: "WNBA", nba: "NBA", cbb: "CBB", nhl: "NHL" };

const BOOKS = [
  { key: "prizepicks", label: "PP", name: "PrizePicks", color: "#6D28FF", dfs: true, on: true, tile: "#6D28FF", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBa_IfAC9uxHYxj3nRDqyo09hGsSkT4crW1duodUEJTw&s=10" },
  { key: "underdog", label: "UD", name: "Underdog", color: "#FFE500", dfs: true, on: true, tile: "#FFE500", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT72uOdgpjWIynJRaFuKdRKhojBxPd54jbqPeLErnwYRg&s" },
  { key: "pick6", label: "P6", name: "Pick6", color: "#FF6A00", dfs: true, on: true, tile: "#FF6A00", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbqxkzAMYVivcvVOqljmDRMjW0xq78Wu_YksmtYFcaPg&s=10" },
  { key: "draftkings", label: "DK", name: "DraftKings", color: "#53D337", dfs: false, on: true, logo: "https://play-lh.googleusercontent.com/Aqu9BtAN0cgtogg7AJErJ0RT82ivWsA2EiBI4iloW6kPfnBMZ-gmoj8Iy8_Z1nmxYkgOSQatDI57zdhq4an0Rg=s0-br30" },
  { key: "fanduel", label: "FD", name: "FanDuel", color: "#1493FF", dfs: false, on: true, logo: "https://play-lh.googleusercontent.com/dg5hlupv1IDaHY2ibnZH1OJNCsw4dEac6jfeFxcVPpxs8rViIRgycCzduFTfiRS9HSNCJRVEBJMZ8YJAJw_T6vk" },
  { key: "williamhill_us", label: "CZR", name: "Caesars", color: "#C4A35A", dfs: false, on: true, logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsnSJDGtHOCIv5imAbtjXUGGjsdjVRhCfgpGD651QsDg&s" },
  { key: "novig", label: "NOV", name: "Novig", color: "#9B7DFF", dfs: false, on: true, exchange: true, logo: "https://play-lh.googleusercontent.com/q65mzlKmwoQiqMqwpamDZ12bgt1YpOc_nTH_N0waJ-6oOd1tUdMT8YGSdYsmEaTeIkdhTNC7hFDqq8T5OvAwi1I=w240-h480-rw" },
  { key: "betrivers", label: "RIV", name: "BetRivers", color: "#E23B3B", dfs: false, on: false, logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRUZHtfy1YTi8HJghX7jST2Z8b-cJTZokW7i2vONeU1A&s=10" },
  { key: "espnbet", label: "ESPN", name: "theScore Bet", color: "#1B4FA3", dfs: false, on: false, logo: "https://elitesportsny.com/app/uploads/2023/11/cgen-partner-icon-thescorebet-300x300-1.png" },
  { key: "betparx", label: "PARX", name: "BetParx", color: "#2BB0A6", dfs: false, on: false, logo: "./book-logos/betparx.png" },
  { key: "ballybet", label: "BAL", name: "Bally Bet", color: "#E6C200", dfs: false, on: false, logo: "https://assets.actionnetwork.com/261589_BallyBet.png" },
  { key: "betonlineag", label: "BOL", name: "BetOnline", color: "#3D7BFF", dfs: false, on: false, logo: "https://mma.prnewswire.com/media/2323695/betonline_logo.jpg?p=facebook" },
  { key: "prophetx", label: "PX", name: "ProphetX", color: "#4CC9F0", dfs: false, on: true, exchange: true, logo: "https://play-lh.googleusercontent.com/zeTZent4Try2Ck1Rl93lOPtLpO6y5jAZ6IZTid-x4eDA-k_sGX6PQAO8XoHL5cETPVnUxddoR_kHASzg6riBxQ" },
  { key: "betmgm", label: "MGM", name: "BetMGM", color: "#C4A35A", dfs: false, on: false, logo: "https://play-lh.googleusercontent.com/8GjU4o5tBpLJ5AT_4eqEiwTz9dy_nVFsLsmlPpsMjMIOCrskJSNLzZkpsgHQp1c1cNhRqfsZns1BPK9Qywh8eXY" },
  { key: "bovada", label: "BOV", name: "Bovada", color: "#E10600", dfs: false, on: true, logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKaEtH4vUZ5xn5VsCjTI83Mtg-2HRmiyRiDPrp6qCfzQ&s" },
  { key: "fliff", label: "FLF", name: "Fliff", color: "#2BB8C8", dfs: false, on: false, logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm10PVwjP3RMEzbVw2-Jjulm10qZEKA8R5MpZZWYnwrg&s=10" },
  { key: "hardrockbet", label: "HRB", name: "Hard Rock Bet", color: "#7B4BFF", dfs: false, on: true, logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1_S4jfOi856zdvQpLs4_tikOvNEH8skoe7DHw5djbqg&s=10" },
  { key: "ladbrokes", label: "LAD", name: "Ladbrokes", color: "#E10600", dfs: false, on: false, logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgkaiy5fl7ApBmt52nq9bGUqJj3kAvH7HwBWaSndj1KA&s=10" },
  { key: "pinnacle", label: "PIN", name: "Pinnacle", color: "#F26A21", dfs: false, on: true, logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt9kxbJqjWvs-TSUYr-fKUvsn4x5q-uuuQzADsBRIijQ&s=10" },
  { key: "kalshi", label: "KAL", name: "Kalshi", color: "#00D4AA", dfs: false, on: true, exchange: true, logo: "https://kalshi.com/favicon.ico" },
  { key: "pointsbet", label: "PB", name: "PointsBet", color: "#E1062A", dfs: false, on: false, logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhU5K6C-Bvro0jHJm4wDxyHL7-0kkKfpnKxraxVCoXjg&s=10" },
  { key: "rebet", label: "REB", name: "ReBet", color: "#FF6A00", dfs: false, on: false, logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyaJLsiu_ZP8O7szIrosaofgPNwxAWnUX--JNk9EkKIw&s" },
  { key: "sportsbet", label: "SB", name: "Sportsbet", color: "#1A73E8", dfs: false, on: false, logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC5PiimMuDZXrn-cs1LiQZetRIa5apk47uXL8nzXyABw&s=10" },
  { key: "lowvig", label: "LV", name: "LowVig", color: "#6AA8FF", dfs: false, on: false, logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn_v2-jq2tK8KhaK22Y1nzy-eKS64xKPQxAdRLd02hgg&s=10" },
  { key: "betus", label: "BUS", name: "BetUS", color: "#2E7D32", dfs: false, on: false, logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxDsdHZiNvjwjr9siD-voOquXBP8n4Gn1PnKGA7Nij9w&s" },
  { key: "fanatics", label: "FAN", name: "Fanatics", color: "#E1062A", dfs: false, on: false, logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSux_F3VXmZFaIhASk929Dlir6zaoojrqsQnny1bU_w7kr428BXiCWnv0&s=10" },
  { key: "mybookieag", label: "MB", name: "MyBookie", color: "#F5A623", dfs: false, on: false, logo: "https://play-lh.googleusercontent.com/4xoo_moz_ctNrvD9dwcZhUKBOxD6fJJlL1z6LBlRe1NvAS_Ga2ahPlJpY10nNVEtVZbvp7jpC6brEF6PCA6V" },
  { key: "dabble", label: "DAB", name: "Dabble", color: "#7B61FF", dfs: true, on: false, logo: "./book-logos/dabble.png" },
  { key: "betr", label: "BETR", name: "Betr", color: "#00D084", dfs: true, on: false, logo: "./book-logos/betr.png" },
  { key: "polymarket", label: "POLY", name: "Polymarket", color: "#2E5CFF", dfs: false, exchange: true, on: false, logo: "./book-logos/polymarket.png" },
];

const PP_BE = { 2: 57.74, 3: 58.48, 4: 56.23, 5: 54.93, 6: 54.09 };
const UD_BE = { 2: 57.74, 3: 55.03, 4: 56.23, 5: 54.93, 6: 54.09 };
const P6_BE = { 2: 57.74, 3: 56.55, 4: 55.78, 5: 54.93, 6: 54.09 };

const TEAM_ABBR = {
  "Arizona Cardinals": "ARI", "Atlanta Falcons": "ATL", "Baltimore Ravens": "BAL",
  "Buffalo Bills": "BUF", "Carolina Panthers": "CAR", "Chicago Bears": "CHI",
  "Cincinnati Bengals": "CIN", "Cleveland Browns": "CLE", "Dallas Cowboys": "DAL",
  "Denver Broncos": "DEN", "Detroit Lions": "DET", "Green Bay Packers": "GB",
  "Houston Texans": "HOU", "Indianapolis Colts": "IND", "Jacksonville Jaguars": "JAX",
  "Kansas City Chiefs": "KC", "Las Vegas Raiders": "LV", "Los Angeles Chargers": "LAC",
  "Los Angeles Rams": "LAR", "Miami Dolphins": "MIA", "Minnesota Vikings": "MIN",
  "New England Patriots": "NE", "New Orleans Saints": "NO", "New York Giants": "NYG",
  "New York Jets": "NYJ", "Philadelphia Eagles": "PHI", "Pittsburgh Steelers": "PIT",
  "San Francisco 49ers": "SF", "Seattle Seahawks": "SEA", "Tampa Bay Buccaneers": "TB",
  "Tennessee Titans": "TEN", "Washington Commanders": "WAS",
};

const TEAM_NICK = {};
Object.entries(TEAM_ABBR).forEach(([full, ab]) => {
  TEAM_NICK[full.toLowerCase()] = ab;
  TEAM_NICK[ab.toLowerCase()] = ab;
  const nick = full.split(" ").pop();
  if (nick && !["York", "Angeles", "Bay", "England", "Orleans", "City"].includes(nick)) {
    TEAM_NICK[nick.toLowerCase()] = ab;
  }
});

const STADIUMS = {
  ARI: "State Farm Stadium · Glendale, AZ", ATL: "Mercedes-Benz Stadium · Atlanta, GA",
  BAL: "M&T Bank Stadium · Baltimore, MD", BUF: "Highmark Stadium · Orchard Park, NY",
  CAR: "Bank of America Stadium · Charlotte, NC", CHI: "Soldier Field · Chicago, IL",
  CIN: "Paycor Stadium · Cincinnati, OH", CLE: "Huntington Bank Field · Cleveland, OH",
  DAL: "AT&T Stadium · Arlington, TX", DEN: "Empower Field at Mile High · Denver, CO",
  DET: "Ford Field · Detroit, MI", GB: "Lambeau Field · Green Bay, WI",
  HOU: "NRG Stadium · Houston, TX", IND: "Lucas Oil Stadium · Indianapolis, IN",
  JAX: "EverBank Stadium · Jacksonville, FL", KC: "GEHA Field at Arrowhead · Kansas City, MO",
  LV: "Allegiant Stadium · Las Vegas, NV", LAC: "SoFi Stadium · Inglewood, CA",
  LAR: "SoFi Stadium · Inglewood, CA", MIA: "Hard Rock Stadium · Miami Gardens, FL",
  MIN: "U.S. Bank Stadium · Minneapolis, MN", NE: "Gillette Stadium · Foxborough, MA",
  NO: "Caesars Superdome · New Orleans, LA", NYG: "MetLife Stadium · East Rutherford, NJ",
  NYJ: "MetLife Stadium · East Rutherford, NJ", PHI: "Lincoln Financial Field · Philadelphia, PA",
  PIT: "Acrisure Stadium · Pittsburgh, PA", SF: "Levi's Stadium · Santa Clara, CA",
  SEA: "Lumen Field · Seattle, WA", TB: "Raymond James Stadium · Tampa, FL",
  TEN: "Nissan Stadium · Nashville, TN", WAS: "Northwest Stadium · Landover, MD",
};

const PASS_STATS = new Set(["Pass Yds", "Pass TDs", "Pass+Rush Yds", "Pass Att", "Completions", "Fantasy Score"]);
const CATCH_STATS = new Set(["Rec Yds", "Receptions", "Rush+Rec Yds", "Targets"]);
const RUSH_STATS = new Set(["Rush Yds", "Rush Att", "Anytime TD", "Rush+Rec Yds"]);

const CORE_STATS = new Set([
  "Pass Yds", "Rush Yds", "Receptions", "Rec Yds", "Rush+Rec Yds",
  "Pass TDs", "Anytime TD", "Fantasy Score", "Pass+Rush Yds",
  "Shots", "Shots On Target", "Goals", "Assists", "Goal + Assist", "Anytime Goal", "Goalie Saves",
  "Points", "Rebounds", "Pts+Rebs+Asts", "Pts+Rebs", "Pts+Asts", "3-PT Made",
]);
const FALLBACK_HEAD = "https://www.freeiconspng.com/uploads/--tie-user-users-work-worker-working-icon--icon-search-engine-6.png";

const DEFAULT_ON = new Set(BOOKS.filter((b) => b.on).map((b) => b.key));
const BOOK_BY_KEY = Object.fromEntries(BOOKS.map((b) => [b.key, b]));

// Display-only logos for additional books; these do not change book filters or odds calculations.
const EXTRA_BOOK_LOGOS = {
  "betano": {"key": "betano", "label": "BET", "name": "Betano", "color": "#94a3b8", "logo": "./book-logos/betano.png"},
  "betclic": {"key": "betclic", "label": "BET", "name": "Betclic", "color": "#94a3b8", "logo": "./book-logos/betclic.png"},
  "betfair": {"key": "betfair", "label": "BET", "name": "Betfair", "color": "#94a3b8", "logo": "./book-logos/betfair.png"},
  "betfred": {"key": "betfred", "label": "BET", "name": "Betfred", "color": "#94a3b8", "logo": "./book-logos/betfred.png"},
  "betopenly": {"key": "betopenly", "label": "BET", "name": "BetOpenly", "color": "#94a3b8", "logo": "./book-logos/betopenly.png"},
  "betright": {"key": "betright", "label": "BET", "name": "BetRight", "color": "#94a3b8", "logo": "./book-logos/betright.png"},
  "betsson": {"key": "betsson", "label": "BET", "name": "Betsson", "color": "#94a3b8", "logo": "./book-logos/betsson.png"},
  "betvictor": {"key": "betvictor", "label": "BET", "name": "BetVictor", "color": "#94a3b8", "logo": "./book-logos/betvictor.png"},
  "betway": {"key": "betway", "label": "BET", "name": "Betway", "color": "#94a3b8", "logo": "./book-logos/betway.png"},
  "betwhale": {"key": "betwhale", "label": "BET", "name": "BetWhale", "color": "#94a3b8", "logo": "./book-logos/betwhale.png"},
  "boylesports": {"key": "boylesports", "label": "BOY", "name": "BoyleSports", "color": "#94a3b8", "logo": "./book-logos/boylesports.png"},
  "casumo": {"key": "casumo", "label": "CAS", "name": "Casumo", "color": "#94a3b8", "logo": "./book-logos/casumo.png"},
  "circasports": {"key": "circasports", "label": "CIR", "name": "Circa Sports", "color": "#94a3b8", "logo": "./book-logos/circasports.png"},
  "codere": {"key": "codere", "label": "COD", "name": "Codere", "color": "#94a3b8", "logo": "./book-logos/codere.png"},
  "coolbet": {"key": "coolbet", "label": "COO", "name": "Coolbet", "color": "#94a3b8", "logo": "./book-logos/coolbet.png"},
  "coral": {"key": "coral", "label": "COR", "name": "Coral", "color": "#94a3b8", "logo": "./book-logos/coral.png"},
  "courtside": {"key": "courtside", "label": "COU", "name": "Courtside", "color": "#94a3b8", "logo": "./book-logos/courtside.png"},
  "everygame": {"key": "everygame", "label": "EVE", "name": "Everygame", "color": "#94a3b8", "logo": "./book-logos/everygame.png"},
  "grosvenor": {"key": "grosvenor", "label": "GRO", "name": "Grosvenor", "color": "#94a3b8", "logo": "./book-logos/grosvenor.png"},
  "gtbets": {"key": "gtbets", "label": "GTB", "name": "GTbets", "color": "#94a3b8", "logo": "./book-logos/gtbets.png"},
  "leovegas": {"key": "leovegas", "label": "LEO", "name": "LeoVegas", "color": "#94a3b8", "logo": "./book-logos/leovegas.png"},
  "limitless": {"key": "limitless", "label": "LIM", "name": "Limitless", "color": "#94a3b8", "logo": "./book-logos/limitless.png"},
  "livescorebet": {"key": "livescorebet", "label": "LIV", "name": "LiveScore Bet", "color": "#94a3b8", "logo": "./book-logos/livescorebet.png"},
  "marathonbet": {"key": "marathonbet", "label": "MAR", "name": "Marathonbet", "color": "#94a3b8", "logo": "./book-logos/marathonbet.png"},
  "matchbook": {"key": "matchbook", "label": "MAT", "name": "Matchbook", "color": "#94a3b8", "logo": "./book-logos/matchbook.png"},
  "neds": {"key": "neds", "label": "NED", "name": "Neds", "color": "#94a3b8", "logo": "./book-logos/neds.png"},
  "nordicbet": {"key": "nordicbet", "label": "NOR", "name": "NordicBet", "color": "#94a3b8", "logo": "./book-logos/nordicbet.png"},
  "onexbet": {"key": "onexbet", "label": "1XB", "name": "1xBet", "color": "#94a3b8", "logo": "./book-logos/onexbet.png"},
  "paddypower": {"key": "paddypower", "label": "PAD", "name": "Paddy Power", "color": "#94a3b8", "logo": "./book-logos/paddypower.png"},
  "parlayplay": {"key": "parlayplay", "label": "PAR", "name": "ParlayPlay", "color": "#94a3b8", "logo": "./book-logos/parlayplay.png"},
  "picklebet": {"key": "picklebet", "label": "PIC", "name": "Picklebet", "color": "#94a3b8", "logo": "./book-logos/picklebet.png"},
  "playup": {"key": "playup", "label": "PLA", "name": "PlayUp", "color": "#94a3b8", "logo": "./book-logos/playup.png"},
  "pmu": {"key": "pmu", "label": "PMU", "name": "PMU", "color": "#94a3b8", "logo": "./book-logos/pmu.png"},
  "skybet": {"key": "skybet", "label": "SKY", "name": "Sky Bet", "color": "#94a3b8", "logo": "./book-logos/skybet.png"},
  "smarkets": {"key": "smarkets", "label": "SMA", "name": "Smarkets", "color": "#94a3b8", "logo": "./book-logos/smarkets.png"},
  "sport888": {"key": "sport888", "label": "888", "name": "888sport", "color": "#94a3b8", "logo": "./book-logos/sport888.png"},
  "swiftbet": {"key": "swiftbet", "label": "SWI", "name": "Swiftbet", "color": "#94a3b8", "logo": "./book-logos/swiftbet.png"},
  "tab": {"key": "tab", "label": "TAB", "name": "TAB", "color": "#94a3b8", "logo": "./book-logos/tab.png"},
  "tabtouch": {"key": "tabtouch", "label": "TAB", "name": "TABtouch", "color": "#94a3b8", "logo": "./book-logos/tabtouch.png"},
  "tipico": {"key": "tipico", "label": "TIP", "name": "Tipico", "color": "#94a3b8", "logo": "./book-logos/tipico.png"},
  "unibet": {"key": "unibet", "label": "UNI", "name": "Unibet", "color": "#94a3b8", "logo": "./book-logos/unibet.png"},
  "virginbet": {"key": "virginbet", "label": "VIR", "name": "Virgin Bet", "color": "#94a3b8", "logo": "./book-logos/virginbet.png"},
  "winamax": {"key": "winamax", "label": "WIN", "name": "Winamax", "color": "#94a3b8", "logo": "./book-logos/winamax.png"},
};
const EXTRA_BOOK_LOGO_ALIASES = {"betano_uk": "betano", "betclic_fr": "betclic", "betfair_ex_au": "betfair", "betfair_ex_eu": "betfair", "betfair_ex_uk": "betfair", "betfair_sb_uk": "betfair", "betfred_uk": "betfred", "codere_it": "codere", "leovegas_se": "leovegas", "picklebet_au": "picklebet", "pmu_fr": "pmu", "tipico_de": "tipico", "unibet_fr": "unibet", "unibet_nl": "unibet", "unibet_se": "unibet", "unibet_uk": "unibet", "winamax_de": "winamax", "winamax_fr": "winamax"};
function extraBookMeta(key) {
  const k = String(key || "");
  if (Object.prototype.hasOwnProperty.call(BOOK_BY_KEY, k)) return BOOK_BY_KEY[k];
  const c = typeof BOOK_ALIAS !== "undefined" ? canonBook(k) : k;
  if (c && Object.prototype.hasOwnProperty.call(BOOK_BY_KEY, c)) return BOOK_BY_KEY[c];
  const a = Object.prototype.hasOwnProperty.call(EXTRA_BOOK_LOGO_ALIASES, k) ? EXTRA_BOOK_LOGO_ALIASES[k] : k;
  if (Object.prototype.hasOwnProperty.call(BOOK_BY_KEY, a)) return BOOK_BY_KEY[a];
  return Object.prototype.hasOwnProperty.call(EXTRA_BOOK_LOGOS, a) ? EXTRA_BOOK_LOGOS[a] : null;
}
EXTRA_BOOK_LOGO_ALIASES.hardrockbet_oh = "hardrockbet";
EXTRA_BOOK_LOGO_ALIASES.draftkings_predictions = "draftkings";

const state = {
  data: null,
  intel: null,
  sortKey: "ev",
  sortDir: "desc",
  view: "pp", sport: "all", section: "props",
  groupView: { dfs: "pp", exchanges: "prophetx", books: "books" },
  savedMin: { dfs: "50", exchanges: "0", books: "0" },
  minGroup: "dfs",
  market: "dfs",
  booksOn: new Set(DEFAULT_ON),
  slip: [],
  slipSize: 5,
  picks: [],
  corrStacks: [],
  gpSelected: new Map(),
  gpCollapsed: new Set(),
  autoPrunedCount: 0,
  previewGame: "",
  minBooks: true,
  alignedOnly: false,
  volFilter: "game",
  volSource: "all",
  arbShowUnverified: false,
  arbLiveCache: {},
  arbVerifying: false,
  popupChartAll: false,
  layout: localStorage.getItem("ev_layout") || "table",
  mobileCardMode: readMobilePicksMode(),
  mobileCardIdx: 0,
  mobileBoardSig: "",
  popupKey: "",
  hotN: 5,
  arbDesk: "traditional",
  betsBook: "all",
  betsSport: "all",
  betsDate: "all",
  betsType: "all",
  betsGroupGame: false,
  moversFilter: "all",
  activePreset: "",
  presetPopoverOpen: false,
  bankroll: Math.max(10, Number(localStorage.getItem("ev_bankroll")) || 1000),
  kellyMode: ["quarter", "half", "unit"].includes(localStorage.getItem("ev_kelly_mode")) ? localStorage.getItem("ev_kelly_mode") : "quarter",
  popupList: [],
  popupIdx: -1,
  nbaLinks: null,
  bookState: localStorage.getItem("ev_book_state") || "",
};

const $ = (id) => document.getElementById(id);

function american(price) {
  if (price == null || price === "") return "—";
  const n = Number(price);
  if (Number.isNaN(n)) return "—";
  return n > 0 ? `+${Math.round(n)}` : String(Math.round(n));
}

function pickSize() { return Number($("picks").value || 5); }
function breakEven() {
  if (state.view === "ud") return UD_BE[pickSize()] || 54.93;
  if (state.view === "pick6") return P6_BE[pickSize()] || 54.93;
  if (["prophetx", "novig", "kalshi", "polymarket"].includes(state.view)) return 50;
  return PP_BE[pickSize()] || 54.93;
}

function ppImpliedAmerican() {
  const p = (PP_BE[pickSize()] || 54.93) / 100;
  return Math.round((-100 * p) / (1 - p));
}

function hasAnyDfs(r) {
  const d = r?.dfs;
  if (!d) return false;
  return Boolean(d.prizepicks || d.underdog || d.pick6 || d.dabble || d.betr);
}

function ppLineMismatch(row) {
  const pp = row?.dfs?.prizepicks?.line;
  if (pp == null || pp === "") return false;
  const ppl = Number(pp);
  const rl = Number(row?.line);
  return Number.isFinite(ppl) && Number.isFinite(rl) && Math.abs(ppl - rl) > 0.01;
}

// Line-match guard for cached data: PrizePicks offers copied onto sportsbook
// alternate-line rows (same PP id/line, different row line) made those alt rows show
// as the PP bet with the alt line's inflated hit %. Drop the copied offer when the
// real PP-line row already carries it, and give Standard back to that PP-line row.
const EXACT_LINE_TOL = 0.01;
function sameExactLine(a, b) {
  const x = Number(a);
  const y = Number(b);
  if (a == null || b == null || a === "" || b === "" || !Number.isFinite(x) || !Number.isFinite(y)) return true;
  return Math.abs(x - y) <= EXACT_LINE_TOL;
}
function dfsOfferAtRowLine(row) {
  const dfs = row?.dfs || {};
  return Object.values(dfs).some((o) => o && (o.line == null || sameExactLine(o.line, row.line)));
}
// Missing-line guard: a site that has no line is sometimes stored as 0 (or "").
// Number(null) === 0 and Number("") === 0, so check the raw value first. A real
// posted line is a finite number strictly > 0 (0.25 / 0.5 lines stay valid).
function postedLineNumber(v) {
  if (v == null) return null;
  if (typeof v === "string" && v.trim() === "") return null;
  if (typeof v !== "number" && typeof v !== "string") return null;
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : null;
}
// True only when an offer explicitly carries a bogus line (0, negative, "", NaN).
// Offers with no line at all (null / absent, e.g. price-only moneylines or Anytime TD) are left alone.
function offerHasZeroLine(o) {
  if (!o || typeof o !== "object" || !("line" in o)) return false;
  const v = o.line;
  if (v == null) return false;
  return postedLineNumber(v) == null;
}
// Root cleanup on load: drop every DFS/book offer whose line is <= 0 / blank, and
// clear fantasy comparisons built from a 0 Underdog line, so "0" lines never reach
// Middles, Underdog, Game Preview Best Bets, Bet Slips, or any other view.
function stripZeroLineOffers(props) {
  if (!Array.isArray(props)) return props;
  props.forEach((r) => {
    if (!r || typeof r !== "object") return;
    ["dfs", "books"].forEach((grp) => {
      const m = r[grp];
      if (!m || typeof m !== "object") return;
      Object.keys(m).forEach((k) => {
        if (offerHasZeroLine(m[k])) delete m[k];
      });
    });
    const f = r.fantasy_cmp;
    if (f && typeof f === "object") {
      const udBad = (f.ud != null && postedLineNumber(f.ud) == null) || (f.ud_as_pp != null && postedLineNumber(f.ud_as_pp) == null);
      if (udBad || (!r.dfs?.underdog && (f.ud != null || f.ud_as_pp != null) && postedLineNumber(f.ud ?? f.ud_as_pp) == null)) {
        delete f.ud;
        delete f.ud_as_pp;
        delete f.diff_pp;
        delete f.diff_ud;
      }
    }
  });
  return props;
}

function repairMismatchedPpRows(props) {
  if (!Array.isArray(props) || !props.length) return props;
  const nkey = (r) => `${normName(r.player)}|${normName(r.stat)}|${r.side || ""}`;
  const carriers = new Map();
  props.forEach((r) => {
    const pp = r?.dfs?.prizepicks;
    if (!pp) return;
    const ppLine = pp.line ?? r.line;
    if (!sameExactLine(ppLine, r.line)) return;
    const k = `${nkey(r)}|${Number(ppLine)}`;
    if (!carriers.has(k)) carriers.set(k, []);
    carriers.get(k).push(r);
  });
  const demoted = new Set();
  props.forEach((r) => {
    const pp = r?.dfs?.prizepicks;
    if (!pp) return;
    const ppLine = pp.line ?? r.line;
    if (sameExactLine(ppLine, r.line)) return;
    const k = `${nkey(r)}|${Number(ppLine)}`;
    if (!carriers.has(k)) return;
    const pid = String(pp.id || r.pp_id || "");
    if (/^\d+$/.test(pid)) demoted.add(`${pid}|${normName(r.player)}|${normName(r.stat)}`);
    delete r.dfs.prizepicks;
    if ((r.pp_tier || "Standard") === "Standard") {
      // This row's number is a sportsbook alternate, not the PrizePicks line.
      r.pp_tier = "Alternate";
      r.is_alternate = true;
    }
  });
  if (demoted.size) {
    props.forEach((r) => {
      const pp = r?.dfs?.prizepicks;
      if (!pp || r.pp_tier !== "Alternate") return;
      const ppLine = pp.line ?? r.line;
      if (!sameExactLine(ppLine, r.line)) return;
      const pid = String(pp.id || r.pp_id || "");
      if (demoted.has(`${pid}|${normName(r.player)}|${normName(r.stat)}`)) {
        r.pp_tier = "Standard";
        r.is_alternate = false;
      }
    });
  }
  return props;
}

function isNoveltyNoUnder(row) {
  const side = String(row?.side || "");
  if (side !== "No" && side !== "Under") return false;
  const s = String(row?.stat || "");
  return yesNoMarket(s) || /red card|last goal|first goal|1st td|first td|anytime|to score/i.test(s);
}

function noVigGuardIdx() {
  if (state._nvIdx && state._nvSrc === state.data) return state._nvIdx;
  const lineSets = new Map();
  const oppBooks = new Map();
  const props = state.data?.props || [];
  for (let i = 0; i < props.length; i++) {
    const r = props[i];
    if (!r || !r.books) continue;
    const pk = nameKey(r.player);
    const sk = normName(r.stat);
    const gk = gameKeyOf(r);
    const rl = Number(r.line);
    const mb = mergeBooks(r.books);
    if (Number.isFinite(rl) && r.side) {
      const ok = pk + "|" + sk + "|" + rl + "|" + gk + "|" + r.side;
      if (!oppBooks.has(ok)) oppBooks.set(ok, mb);
    }
    if (!Number.isFinite(rl)) continue;
    for (const [k, b] of Object.entries(mb)) {
      if (!b || b.no_vig == null) continue;
      let nv = Number(b.no_vig);
      if (!Number.isFinite(nv)) continue;
      if (nv > 0 && nv <= 1) nv *= 100;
      if (nv <= 5 || nv >= 95) continue;
      const key = pk + "|" + sk + "|" + (r.side || "") + "|" + gk + "|" + nv.toFixed(1);
      let set = lineSets.get(key);
      if (!set) { set = new Set(); lineSets.set(key, set); }
      set.add(rl);
    }
  }
  const copied = new Set();
  lineSets.forEach((set, key) => {
    if (set.size >= 2) copied.add(key);
  });
  const out = { copied, oppBooks };
  state._nvIdx = out;
  state._nvSrc = state.data;
  return out;
}

function cleanBookProb(row, bookKey, b, maxNvDiff = 12) {
  if (!b) return null;
  const ip = b.price != null ? bookImplied(b.price) : null;
  const idx = noVigGuardIdx();
  const rl = Number(row?.line);
  let nv = Number(b.no_vig);
  const placeholder = !Number.isFinite(nv) || nv === 0.5 || nv === 50;
  if (Number.isFinite(nv) && nv > 0 && nv <= 1) nv *= 100;
  let nvValid = !placeholder && Number.isFinite(nv) && nv > 5 && nv < 95;
  if (nvValid && Number.isFinite(rl)) {
    const ck = nameKey(row.player) + "|" + normName(row.stat) + "|" + (row.side || "") + "|" + gameKeyOf(row) + "|" + nv.toFixed(1);
    if (idx.copied.has(ck)) nvValid = false;
  }
  if (nvValid && (ip == null || Math.abs(nv - ip) <= maxNvDiff)) {
    return nv;
  }
  if (ip != null && Number.isFinite(rl) && row?.side) {
    const oppSide = row.side === "Over" ? "Under" : row.side === "Under" ? "Over" : row.side === "Yes" ? "No" : row.side === "No" ? "Yes" : "";
    if (oppSide) {
      const oppMap = idx.oppBooks.get(nameKey(row.player) + "|" + normName(row.stat) + "|" + rl + "|" + gameKeyOf(row) + "|" + oppSide);
      const ob = oppMap?.[bookKey];
      if (ob && ob.price != null) {
        const oip = bookImplied(ob.price);
        if (oip != null && ip + oip > 0) {
          const dv = (ip / (ip + oip)) * 100;
          if (dv > 5 && dv < 95) return dv;
        }
      }
    }
  }
  return ip != null && ip > 5 && ip < 95 ? ip : null;
}

function sameLineMarketMedian(row) {
  const rl = Number(row?.line);
  if (!Number.isFinite(rl)) return null;
  const collect = (booksMap, rRef) => {
    const trad = [];
    const allNonDfs = [];
    Object.entries(mergeBooks(booksMap) || {}).forEach(([k, b]) => {
      if (!b || b.price == null || DFS_KEYS.has(k)) return;
      const bl = Number(b.line);
      if (Number.isFinite(bl) && Math.abs(bl - rl) > 0.05) return;
      const p = cleanBookProb(rRef, k, b, 12) ?? bookImplied(b.price);
      if (p == null || p <= 1 || p >= 99) return;
      allNonDfs.push(p);
      if (!EXCHANGE_KEYS.has(k)) trad.push(p);
    });
    const use = trad.length ? trad : allNonDfs;
    if (!use.length) return null;
    use.sort((a, b) => a - b);
    return +use[Math.floor(use.length / 2)].toFixed(1);
  };
  const direct = collect(row.books, row);
  if (direct != null) return direct;
  const oppSide = row.side === "Over" ? "Under" : row.side === "Under" ? "Over" : "";
  if (oppSide) {
    const idx = noVigGuardIdx();
    const oppMap = idx.oppBooks.get(nameKey(row.player) + "|" + normName(row.stat) + "|" + rl + "|" + gameKeyOf(row) + "|" + oppSide);
    if (oppMap) {
      const om = collect(oppMap, { ...row, side: oppSide, books: oppMap });
      if (om != null) return +(100 - om).toFixed(1);
    }
  }
  return null;
}

// Sharp-weighted consensus fair probability configuration.
// Sharp sportsbooks & low-vig exchanges carry 3x weight; mainstream US books 1x;
// liquid prediction exchanges (Kalshi/Polymarket >= $1,000 traded/liquidity) 2x, else 0.75x;
// soft, offshore, international, and DFS-derived books 0.5x.
const SHARP_FAIR_WEIGHTS = {
  // Sharp tier (3x)
  pinnacle: 3.0,
  circasports: 3.0,
  circa: 3.0,
  lowvig: 3.0,
  novig: 3.0,
  prophetx: 3.0,
  betfair: 3.0,
  betfair_ex_eu: 3.0,
  betfair_ex_uk: 3.0,
  betfair_ex_au: 3.0,
  matchbook: 3.0,
  smarkets: 3.0,
  // Mainstream US books (1x)
  draftkings: 1.0,
  fanduel: 1.0,
  betmgm: 1.0,
  williamhill_us: 1.0,
  betrivers: 1.0,
  espnbet: 1.0,
  fanatics: 1.0,
  hardrockbet: 1.0,
  betparx: 1.0,
  ballybet: 1.0,
  pointsbet: 1.0,
  // Prediction exchanges (upgraded to 2x when liquid >= $1,000)
  kalshi: 0.75,
  polymarket: 0.75,
  polymarket_us: 0.75,
  betopenly: 0.75,
  // Soft / offshore / international / DFS-derived (0.5x)
  bovada: 0.5,
  betonlineag: 0.5,
  mybookieag: 0.5,
  betus: 0.5,
  betwhale: 0.5,
  fliff: 0.5,
  rebet: 0.5,
  parlayplay: 0.5,
  courtside: 0.5,
  dabble_au: 0.5,
  betright: 0.5,
  sportsbet: 0.5,
  neds: 0.5,
  ladbrokes: 0.5,
  tab: 0.5,
  tabtouch: 0.5,
  unibet: 0.5,
  betway: 0.5,
  coral: 0.5,
  sport888: 0.5,
  paddypower: 0.5,
  picklebet_au: 0.5,
};
const SHARP_FAIR_LIQUID_USD = 1000;
const SHARP_FAIR_LIQUID_WEIGHT = 2.0;
const SHARP_FAIR_DEFAULT_WEIGHT = 0.5;
const SHARP_FAIR_MAX_SINGLE_SHARE = 0.55;
const SHARP_FAIR_TOOLTIP = "Fair: sharp-weighted (Pinnacle/Circa/Novig/ProphetX 3x, liquid Kalshi/Polymarket 2x, US books 1x, soft/offshore 0.5x; outliers >8 pts dropped, single-book weight capped)";

function sharpBookWeight(key, row) {
  const k = typeof canonBook === "function" ? canonBook(key) : String(key || "").toLowerCase();
  if (k === "polymarket" || k === "polymarket_us") {
    const pm = typeof rowPolymarketVol === "function" ? rowPolymarketVol(row) : null;
    if (pm && (Number(pm.dollar || 0) >= SHARP_FAIR_LIQUID_USD || Number(pm.liquidity || 0) >= SHARP_FAIR_LIQUID_USD)) {
      return SHARP_FAIR_LIQUID_WEIGHT;
    }
    return SHARP_FAIR_WEIGHTS[k] ?? 0.75;
  }
  if (k === "kalshi") {
    const kv = typeof rowKalshiVol === "function" ? rowKalshiVol(row) : null;
    if (kv && Number(kv.dollar || 0) >= SHARP_FAIR_LIQUID_USD) return SHARP_FAIR_LIQUID_WEIGHT;
    return SHARP_FAIR_WEIGHTS[k] ?? 0.75;
  }
  return SHARP_FAIR_WEIGHTS[k] ?? SHARP_FAIR_DEFAULT_WEIGHT;
}

function weightedConsensusProb(entries) {
  if (!entries || !entries.length) return null;
  const sorted = entries.map((e) => e.prob).sort((a, b) => a - b);
  const mid = sorted[Math.floor(sorted.length / 2)];
  const tight = entries.filter((e) => Math.abs(e.prob - mid) <= 8);
  const pool = tight.length >= 2 ? tight : entries;
  const totalW = pool.reduce((s, e) => s + (e.w > 0 ? e.w : SHARP_FAIR_DEFAULT_WEIGHT), 0);
  if (!(totalW > 0)) return +mid.toFixed(1);
  let wSum = 0;
  let wProb = 0;
  for (const e of pool) {
    let ew = e.w > 0 ? e.w : SHARP_FAIR_DEFAULT_WEIGHT;
    if (pool.length >= 3 && ew / totalW > SHARP_FAIR_MAX_SINGLE_SHARE) {
      ew = (SHARP_FAIR_MAX_SINGLE_SHARE / (1 - SHARP_FAIR_MAX_SINGLE_SHARE)) * (totalW - ew);
    }
    wSum += ew;
    wProb += e.prob * ew;
  }
  return wSum > 0 ? +(wProb / wSum).toFixed(1) : +mid.toFixed(1);
}

// Legacy unweighted median fair probability (kept for before/after comparison).
function bookNoVigUnweighted(row) {
  const line = Number(row.line);
  const vals = Object.entries(mergeBooks(row.books) || {})
    .filter(([k, b]) => {
      if (!b || DFS_KEYS.has(k)) return false;
      const bl = Number(b.line);
      const tol = isWholeLine(line) ? 0.05 : 0.6;
      if (Number.isFinite(line) && Number.isFinite(bl) && Math.abs(bl - line) > tol) return false;
      return true;
    })
    .map(([k, b]) => cleanBookProb(row, k, b, 12))
    .filter((n) => Number.isFinite(n) && n > 5 && n < 95);
  if (!vals.length) return null;
  vals.sort((a, b) => a - b);
  const mid = vals[Math.floor(vals.length / 2)];
  const tight = vals.filter((n) => Math.abs(n - mid) <= 8);
  const pool = tight.length >= 2 ? tight : vals;
  pool.sort((a, b) => a - b);
  return +pool[Math.floor(pool.length / 2)].toFixed(1);
}

function bookNoVig(row) {
  const line = Number(row.line);
  const entries = [];
  Object.entries(mergeBooks(row.books) || {}).forEach(([k, b]) => {
    if (!b || DFS_KEYS.has(k)) return;
    const bl = Number(b.line);
    // Whole number lines must match exactly. Do not borrow a .5 line.
    const tol = isWholeLine(line) ? 0.05 : 0.6;
    if (Number.isFinite(line) && Number.isFinite(bl) && Math.abs(bl - line) > tol) return;
    const prob = cleanBookProb(row, k, b, 12);
    if (!Number.isFinite(prob) || prob <= 5 || prob >= 95) return;
    entries.push({ k, prob, w: sharpBookWeight(k, row) });
  });
  return weightedConsensusProb(entries);
}

function offerImplied(row) {
  if (state.view === "ud") {
    const u = row.dfs?.underdog || {};
    if (u.multiplier != null && Number(u.multiplier) > 0) {
      const m = Number(u.multiplier);
      return +((100 / (m >= 1 ? m : 1 + m))).toFixed(1);
    }
    if (u.price != null && Number(u.price) !== -112) return bookImplied(u.price);
  }
  if (state.view === "prophetx") return bookImplied(row.books?.prophetx?.price);
  if (state.view === "novig") return bookImplied(row.books?.novig?.price);
  const prices = Object.values(mergeBooks(row.books) || {}).map((b) => b?.price).filter((p) => p != null);
  const impl = prices.map(bookImplied).filter((n) => n != null);
  if (!impl.length) return null;
  return +Math.min(...impl).toFixed(1);
}

function exchangeFairUnweighted(row, skip) {
  const pack = fairQuotes(row, skip);
  if (!pack.vals.length) return null;
  const vals = pack.vals.slice().sort((a, b) => a - b);
  const lo = Math.floor(vals.length * 0.1);
  const hi = Math.ceil(vals.length * 0.9);
  const pool = vals.slice(lo, hi);
  const use = pool.length ? pool : vals;
  return +(use.reduce((a, b) => a + b, 0) / use.length).toFixed(1);
}

function exchangeFair(row, skip) {
  const pack = fairQuotes(row, skip);
  if (pack.weighted && pack.weighted.length) return weightedConsensusProb(pack.weighted);
  if (!pack.vals.length) return null;
  const vals = pack.vals.slice().sort((a, b) => a - b);
  return +vals[Math.floor(vals.length / 2)].toFixed(1);
}

const DFS_KEYS = new Set(["prizepicks", "underdog", "pick6", "betr", "dabble"]);
const EXCHANGE_KEYS = new Set(["prophetx", "novig", "kalshi", "polymarket"]);

function isExchangeView(view) {
  const v = arguments.length ? view : state.view;
  return EXCHANGE_KEYS.has(v);
}

function isPricedView(view) {
  const v = arguments.length ? view : state.view;
  return EXCHANGE_KEYS.has(v) || v === "dabble" || v === "betr";
}

function quoteLine(row, key) {
  if (key === "kalshi") {
    const k = kalshiOffer(row);
    if (!k) return null;
    const title = String(k.title || "");
    const n = kalshiThreshold(title);
    if (!Number.isFinite(n)) return null;
    return /\d\s*\+/.test(title) ? n - 0.5 : n;
  }
  const b = bookOffer(row, key);
  const line = Number(b?.line);
  return Number.isFinite(line) ? line : null;
}

function fairLine(row, skip) {
  if (isPricedView(skip)) {
    const line = quoteLine(row, skip);
    if (line != null) return line;
  }
  return Number(row?.line);
}

function fairQuotes(row, skip) {
  const line = fairLine(row, skip);
  const books = [];
  Object.entries(mergeBooks(row.books) || {}).forEach(([k, b]) => {
    if (!b || k === skip || DFS_KEYS.has(k) || EXCHANGE_KEYS.has(k)) return;
    if (b.price == null) return;
    const bl = Number(b.line);
    if (Number.isFinite(line) && Number.isFinite(bl) && Math.abs(bl - line) > 0.2) return;
    const ip = bookImplied(b.price);
    if (ip == null || ip <= 5 || ip >= 95) return;
    const use = cleanBookProb(row, k, b, 12) ?? ip;
    books.push({ k, use });
  });
  let pool = books;
  let dropped = 0;
  let split = false;
  if (books.length >= 3) {
    const sorted = books.map((b) => b.use).sort((a, c) => a - c);
    const mid = sorted[Math.floor(sorted.length / 2)];
    const kept = books.filter((b) => Math.abs(b.use - mid) <= 8);
    if (kept.length >= 2 && kept.length < books.length) {
      dropped = books.length - kept.length;
      pool = kept;
    } else if (kept.length < 2) {
      split = true;
      pool = [];
    }
  } else if (books.length === 2 && Math.abs(books[0].use - books[1].use) > 8) {
    split = true;
    pool = [];
  } else if (books.length < 2) {
    pool = [];
  }
  const vals = [];
  const weighted = [];
  pool.forEach((b) => {
    vals.push(b.use);
    weighted.push({ k: b.k, prob: b.use, w: sharpBookWeight(b.k, row) });
  });
  return { vals, weighted, nBooks: pool.length, seen: books.length, dropped, split, stale: dropped > 0 };
}

function exchangeEffectiveImplied(key, rawPct) {
  const p = Number(rawPct) / 100;
  if (!Number.isFinite(p) || p <= 0 || p >= 1) return rawPct;
  if (key === "kalshi") {
    // Kalshi taker fee curve: 7% * p * (1 - p) per $1 contract
    const feePct = 7 * p * (1 - p);
    return +(rawPct + feePct).toFixed(2);
  }
  if (key === "prophetx") {
    // ProphetX 2% commission on net winnings
    return +((p / (p + 0.98 * (1 - p))) * 100).toFixed(2);
  }
  if (key === "novig") {
    // Novig ~1% commission on net winnings
    return +((p / (p + 0.99 * (1 - p))) * 100).toFixed(2);
  }
  return rawPct;
}

function exchangeOffer(row) {
  const key = state.view;
  if (key === "kalshi") {
    const k = kalshiOffer(row);
    if (!k || k.cents == null) return null;
    const c = Number(k.cents);
    const line = quoteLine(row, "kalshi");
    const rowLine = Number(row.line);
    if (!Number.isFinite(c) || c < 3 || c > 97 || line == null) return null;
    if (Number.isFinite(rowLine) && Math.abs(line - rowLine) > 0.05) return null;
    return exchangeEffectiveImplied("kalshi", c);
  }
  const b = bookOffer(row, key);
  if (!b || b.price == null) return null;
  const line = Number(row.line);
  const bl = Number(b.line);
  if (Number.isFinite(line) && Number.isFinite(bl) && Math.abs(bl - line) > 0.2) return null;
  const px = Number(b.price);
  const ip = bookImplied(px);
  if (!Number.isFinite(px) || Math.abs(px) < 100 || Math.abs(px) >= 2500) return null;
  if (ip == null || ip <= 2 || ip >= 98) return null;
  return exchangeEffectiveImplied(key, ip);
}

function gradedLine(row) {
  if (state.view === "pp" || state.view === "ev") {
    const pp = Number(row?.dfs?.prizepicks?.line);
    if (Number.isFinite(pp)) return pp;
  }
  return Number(row?.line);
}

function consistentProb(b) {
  if (!b || b.price == null) return null;
  const ip = bookImplied(b.price);
  let nv = Number(b.no_vig);
  if (Number.isFinite(nv) && nv > 0 && nv <= 1) nv *= 100;
  if (ip != null && Number.isFinite(nv) && nv > 5 && nv < 95 && Math.abs(nv - ip) <= 5) return nv;
  if (ip != null && ip > 5 && ip < 95) return ip;
  return null;
}
function isWholeLine(n) {
  const x = Number(n);
  return Number.isFinite(x) && Math.abs(x - Math.round(x)) < 1e-6;
}

function poissonPmf(k, lam) {
  if (k < 0 || lam <= 0) return 0;
  let x = Math.exp(-lam);
  for (let i = 1; i <= k; i += 1) x *= lam / i;
  return x;
}

function poissonCdf(k, lam) {
  let s = 0;
  for (let i = 0; i <= k; i += 1) s += poissonPmf(i, lam);
  return s;
}

function lambdaFromCdf(k, p) {
  p = Math.min(0.97, Math.max(0.03, p));
  let lo = 0.01, hi = 80;
  for (let i = 0; i < 40; i += 1) {
    const mid = (lo + hi) / 2;
    if (poissonCdf(k, mid) > p) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

function nearestHalfLine(row) {
  const L = Number(row.line);
  const nums = Object.values(mergeBooks(row.books) || {})
    .map((b) => Number(b?.line))
    .filter((n) => Number.isFinite(n) && Math.abs((n * 2) % 2 - 1) < 0.05);
  if (row.book_line != null) nums.push(Number(row.book_line));
  if (row.avg_line != null) nums.push(Number(row.avg_line));
  const near = nums.filter((n) => Math.abs(n - L) <= 0.6);
  const pool = near.length ? near : nums.filter((n) => Math.abs(n - L) <= 1.1);
  if (!pool.length) return null;
  pool.sort((a, b) => Math.abs(a - L) - Math.abs(b - L));
  return pool[0];
}

function nvAtHalf(row, half) {
  const vals = [];
  Object.values(mergeBooks(row.books) || {}).forEach((b) => {
    if (!b || Math.abs(Number(b.line) - half) > 0.2) return;
    let n = Number(b.no_vig);
    const placeholder = !Number.isFinite(n) || n === 0.5 || n === 50;
    if (Number.isFinite(n) && n > 0 && n <= 1) n = n * 100;
    if (placeholder || !Number.isFinite(n) || n <= 5 || n >= 95) {
      const ip = bookImplied(b.price);
      if (ip != null) n = ip;
    }
    if (Number.isFinite(n) && n > 5 && n < 95) vals.push(n);
  });
  if (!vals.length) return null;
  vals.sort((a, b) => a - b);
  return vals[Math.floor(vals.length / 2)];
}

function lineNv(row) {
  const line = Number(row.line);
  const vals = [];
  Object.values(mergeBooks(row.books) || {}).forEach((b) => {
    if (!b || Math.abs(Number(b.line) - line) > 0.2) return;
    const n = consistentProb(b);
    if (n != null) vals.push(n);
  });
  if (!vals.length) return null;
  vals.sort((a, b) => a - b);
  return vals[Math.floor(vals.length / 2)];
}

function halfBuckets() {
  const props = state.data?.props || [];
  if (state._halfSrc === props && state._halfBuckets) return state._halfBuckets;
  const map = new Map();
  for (const r of props) {
    const line = Number(r.line);
    if (!Number.isFinite(line) || isWholeLine(line)) continue;
    const key = `${normName(r.player)}|${normName(r.stat)}`;
    let list = map.get(key);
    if (!list) { list = []; map.set(key, list); }
    list.push(r);
  }
  state._halfSrc = props;
  state._halfBuckets = map;
  return map;
}

function siblingOverPct(row, target) {
  const L = Number(target ?? row.line);
  const list = halfBuckets().get(`${normName(row.player)}|${normName(row.stat)}`);
  if (!list) return null;
  let best = null;
  for (const r of list) {
    const line = Number(r.line);
    const dist = Math.abs(line - L);
    if (!Number.isFinite(line) || dist > 0.6 || dist < 0.2) continue;
    const nv = lineNv(r);
    if (nv == null) continue;
    const books = sportsbookCount(r);
    const pOver = String(r.side || "").toLowerCase() === "under" ? 100 - nv : nv;
    if (!best || books > best.books || (books === best.books && dist < best.dist)) {
      best = { half: line, pOver, dist, books };
    }
  }
  return best;
}

function ownHalfMarket(row, L) {
  const buckets = new Map();
  Object.values(mergeBooks(row.books) || {}).forEach((b) => {
    const line = Number(b?.line);
    if (!Number.isFinite(line) || isWholeLine(line) || Math.abs(line - L) > 0.6) return;
    const p = consistentProb(b);
    if (p == null) return;
    if (!buckets.has(line)) buckets.set(line, []);
    buckets.get(line).push(p);
  });
  let best = null;
  buckets.forEach((vals, line) => {
    if (!best || vals.length > best.n) {
      vals.sort((a, b) => a - b);
      best = { half: line, p: vals[Math.floor(vals.length / 2)], n: vals.length };
    }
  });
  if (!best) return null;
  const under = ["under", "no"].includes(String(row.side || "").toLowerCase());
  return { half: best.half, pOver: under ? 100 - best.p : best.p };
}

function ppCashPct(row) {
  const Lnum = gradedLine(row);
  if (isFantasyStat(row.stat) || !isWholeLine(Lnum)) return null;
  const L = Math.round(Lnum);
  const own = ownHalfMarket(row, L);
  const sib = own || siblingOverPct(row, L);
  const half = sib?.half;
  const pOver = sib?.pOver;
  if (half != null && pOver != null && pOver > 3 && pOver < 97) {
    const under = ["under", "no"].includes(String(row.side || "").toLowerCase());
    const p = Math.min(0.97, Math.max(0.03, pOver / 100));
    if (Math.abs(half - (L - 0.5)) <= 0.2) {
      if (under) return +((1 - p) * 100).toFixed(1);
      const lam = lambdaFromCdf(L - 1, 1 - p);
      return +((1 - poissonCdf(L, lam)) * 100).toFixed(1);
    }
    if (Math.abs(half - (L + 0.5)) <= 0.2) {
      if (!under) return +(p * 100).toFixed(1);
      const lam = lambdaFromCdf(L, 1 - p);
      return +(poissonCdf(L - 1, lam) * 100).toFixed(1);
    }
  }
  return null;
}

function fantasyAdjustedPct(row) {
  if (!isFantasyStat(row.stat)) return null;
  const cmp = fantasyCmp(row);
  const trueVal = Number(row.true_point ?? row.avg_line ?? row.projection);
  if (!Number.isFinite(trueVal)) return null;
  let line = null;
  if (state.view === "ud") line = Number(cmp?.ud_as_pp ?? cmp?.ud ?? row.dfs?.underdog?.line ?? row.line);
  else line = Number(cmp?.pp ?? row.dfs?.prizepicks?.line ?? row.line);
  if (!Number.isFinite(line)) return null;
  const under = ["under", "no"].includes(String(row.side || "").toLowerCase());
  const diff = trueVal - line;
  const raw = 50 + (under ? -diff : diff) * 1.8;
  return +Math.max(8, Math.min(92, raw)).toFixed(1);
}

function saneSheet(n) {
  return Number.isFinite(n) && n > 0.5 && n < 99;
}

function nbaEdgePack(row) {
  if (!state.nbaEdgeIdx || state.nbaEdgeSrc !== state.data) {
    const idx = new Map();
    (state.data?.props || []).forEach((r) => {
      if (sportOf(r) !== "NBA" && sportOf(r) !== "CBB") return;
      const e = Number(r.pp_sheet_edge);
      if (!saneSheet(e)) return;
      const key = `${nameKey(r.player)}|${r.stat}|${r.line}`;
      if (!idx.has(key)) idx.set(key, {});
      idx.get(key)[r.side] = e;
    });
    state.nbaEdgeIdx = idx;
    state.nbaEdgeSrc = state.data;
  }
  return state.nbaEdgeIdx.get(`${nameKey(row.player)}|${row.stat}|${row.line}`) || null;
}

function sanityCheckSheet(row, val) {
  if (val == null || isFantasyStat(row.stat)) return val;
  const mkt = sameLineMarketMedian(row);
  if (mkt != null && Math.abs(val - mkt) > 20) {
    return bookNoVig(row) ?? mkt;
  }
  return val;
}

function nbaSheetHit(row) {
  if ((state.view === "pp" || state.view === "ev") && ppLineMismatch(row)) return null;
  // A whole PrizePicks number pushes on a tie. The sheet Edge % counts that
  // tie as a win, so it is not the chance the pick cashes.
  if (!isFantasyStat(row.stat) && isWholeLine(gradedLine(row))) {
    if (row.hit_model === "cash_no_push") {
      const cash = Number(row.pct_to_hit);
      if (saneSheet(cash)) return sanityCheckSheet(row, +cash.toFixed(1));
    }
    return null;
  }
  const side = String(row.side || "");
  const over = Number(row.sheet_over);
  const under = Number(row.sheet_under);
  let val = null;
  if (side === "Under" && saneSheet(under)) val = +under.toFixed(1);
  else if ((side === "Over" || side === "Yes") && saneSheet(over)) val = +over.toFixed(1);
  else {
    const direct = Number(row.pp_sheet_edge);
    if (saneSheet(direct)) val = +direct.toFixed(1);
    else {
      const pack = nbaEdgePack(row);
      if (pack) {
        if (saneSheet(pack[side])) val = +Number(pack[side]).toFixed(1);
        else {
          const other = side === "Under" ? "Over" : side === "Over" ? "Under" : "";
          if (other && saneSheet(pack[other])) val = +(100 - Number(pack[other])).toFixed(1);
        }
      }
      if (val == null) {
        const stored = Number(row.pct_to_hit);
        if (saneSheet(stored)) val = +stored.toFixed(1);
      }
    }
  }
  return sanityCheckSheet(row, val);
}

function hitPct(row) {
  if ((state.view === "pp" || state.view === "ev") && ppLineMismatch(row)) return null;
  if ((state.view === "pp" || state.view === "ev") && (sportOf(row) === "NBA" || sportOf(row) === "CBB")) {
    // Whole-number PP lines push at the number. Use the nearby book .5 line
    // so Under 5 is P(X < 5), not the sheet under that still counts the push.
    if (!isFantasyStat(row.stat) && isWholeLine(gradedLine(row))) {
      const cash = ppCashPct(row);
      if (cash != null) return cash;
    }
    const sheet = nbaSheetHit(row);
    if (sheet != null) return sheet;
  }
  const sheet = Number(row.pct_to_hit);
  const sheetOk = Number.isFinite(sheet) && sheet > 5 && sheet < 95;
  if (state.view === "pp" || state.view === "ev") {
    if (sheetOk) return sanityCheckSheet(row, +sheet.toFixed(1));
    const cash = ppCashPct(row);
    if (cash != null) return cash;
    const nv = bookNoVig(row);
    if (nv != null) return nv;
  }
  if (state.view === "ud") {
    if (isFantasyStat(row.stat)) {
      const adj = fantasyAdjustedPct(row);
      if (adj != null) return adj;
      if (row.pct_ud != null) return row.pct_ud;
      return bookNoVig(row);
    }
    const nv = bookNoVig(row);
    if (nv != null) return nv;
    const udLine = row.dfs?.underdog?.line;
    if (udLine != null && !sameExactLine(udLine, row.line)) return null;
    if (row.pct_ud != null && Number(row.pct_ud) !== 50) return row.pct_ud;
    if (row.pct_to_hit != null && Number(row.pct_to_hit) !== 50) return row.pct_to_hit;
  }
  if (state.view === "pp" && isFantasyStat(row.stat)) {
    const adj = fantasyAdjustedPct(row);
    if (adj != null && row.pct_to_hit == null) return adj;
  }
  if (isPricedView()) {
    const fair = exchangeFair(row, state.view);
    if (fair != null) return fair;
    return null;
  }
  if (state.view === "pp" || state.view === "ev" || state.view === "pick6") {
    const bk = state.view === "pick6" ? "pick6" : "prizepicks";
    const bl = row.dfs?.[bk]?.line;
    if (bl != null && !sameExactLine(bl, row.line) && !isFantasyStat(row.stat)) return null;
  }
  return row.pct_to_hit;
}

function rowEdge(row) {
  if (state.view === "ud") {
    const fair = isFantasyStat(row.stat) ? (hitPct(row) ?? bookNoVig(row)) : (bookNoVig(row) ?? hitPct(row));
    if (fair == null) return null;
    return +(fair - breakEven()).toFixed(1);
  }
  if (isPricedView()) {
    const pack = fairQuotes(row, state.view);
    const fair = exchangeFair(row, state.view);
    const offer = exchangeOffer(row);
    if (fair == null || offer == null || pack.nBooks < 2 || pack.split) return null;
    return +(fair - offer).toFixed(1);
  }
  if (state.view === "all" && !hasAnyDfs(row) && isNoveltyNoUnder(row)) return null;
  const pct = hitPct(row);
  if (pct == null) return null;
  return +(pct - breakEven()).toFixed(1);
}

function withView(view, fn) {
  const prev = state.view;
  state.view = view;
  try { return fn(); } finally { state.view = prev; }
}

let _alignedCache = new Map();
let _alignedCacheStamp = "";

function clearAlignedCache() {
  _alignedCache.clear();
  _alignedCacheStamp = "";
  _boardSignals = null;
}

// All Signals Agree eligibility: only standard bets (PrizePicks Standard, Underdog
// Standard, Pick6 / Dabble / Betr standard, traditional sportsbook standard lines)
// or PrizePicks Demon Overs. Courtside, exchanges / prediction markets, Goblins,
// Alternates, Demon Unders and lines <= 0 are never eligible.
const ALIGNED_EXCLUDED_BOOKS = new Set(["courtside", "parlayplay", "betopenly"]);

function alignedBookExcluded(book) {
  const k = canonBook(String(book || "").toLowerCase());
  return ALIGNED_EXCLUDED_BOOKS.has(k) || EXCHANGE_KEYS.has(k);
}

function alignedSourceForView(view) {
  if (view === "pp" || view === "ev" || view === "all" || view === "middles") return "pp";
  if (view === "ud") return "ud";
  if (view === "pick6" || view === "dabble" || view === "betr") return view;
  if (view === "books") return "books";
  return ""; // exchanges / prediction markets / arb are not standard bets
}

function alignedEligible(row, line, src) {
  if (!row) return false;
  const n = Number(line);
  if (!Number.isFinite(n) || n <= 0) return false;
  const side = String(row.side || "");
  const tier = String(row.pp_tier || "");
  if (src === "pp-demon") return tier === "Demon" && side === "Over" && !!row.dfs?.prizepicks;
  if (src === "pp") {
    if (tier === "Demon") return side === "Over";
    if (tier === "Goblin" || tier === "Alternate") return false;
    if (row.is_alternate && !isFantasyStat(row.stat)) return false;
    return true;
  }
  if (src === "ud") {
    const u = row.dfs?.underdog;
    if (!isStandardUd(row)) return false;
    const m = Number(u?.multiplier);
    if (u?.multiplier != null && Number.isFinite(m) && Math.abs(m - 1) > 0.001) return false;
    return true;
  }
  if (src === "pick6" || src === "dabble" || src === "betr") {
    if (row.is_alternate || tier === "Alternate" || tier === "Goblin") return false;
    return !!bookOffer(row, src);
  }
  if (src === "books") {
    if (row.is_alternate || tier === "Alternate" || tier === "Goblin" || tier === "Demon") return false;
    const best = bestBookEdge(row);
    if (best && alignedBookExcluded(best.book)) return false;
    return true;
  }
  return false;
}

const SIGNAL_TIERS = {
  aligned: { minEdgeExclusive: 0, maxPreviewRows: 10 },
  shared: { recentGames: 5, minHits: 4, minGraded: 4, minHitPct: 80, projectionMargin: 0.05 },
  lean: { minFairPctExclusive: 50, maxEdgeInclusive: 0 },
  sports: ["NBA", "NFL", "CBB"],
};

function signalSportSupported(sport) {
  return SIGNAL_TIERS.sports.includes(String(sport || "").toUpperCase());
}

let _sportSignalCache = new WeakMap();

function otherSportSignalData(row, line, side) {
  const sport = sportOf(row);
  const deps = [state.intel, state.nflSnapFeed, state.cbbGameLogs, state.cbbMinFeed, state.cbbOddsTeams];
  let cached = _sportSignalCache.get(row);
  const key = `${line}|${side}`;
  if (!cached || !cached.deps.every((d, i) => d === deps[i])) {
    cached = { deps, values: new Map() };
    _sportSignalCache.set(row, cached);
  }
  if (cached.values.has(key)) return cached.values.get(key);
  const focus = { ...row, line, side };
  let values = [];
  if (sport === "NFL") {
    const meta = intelPlayer(row.player);
    const logs = orderedLogs(intelLogs(row.gsis_id || meta?.gsis_id));
    values = logs.slice(-SIGNAL_TIERS.shared.recentGames).map((g) => logValue(g, row.stat));
  } else if (sport === "CBB") {
    const sk = cbbStatKey(row.stat);
    if (sk) values = cbbPlayerLogs(focus).slice(-SIGNAL_TIERS.shared.recentGames).map((g) => cbbStatValue(g, sk));
  }
  let hits = 0, graded = 0;
  values.forEach((v) => {
    if (v == null || !Number.isFinite(Number(v))) return;
    graded++;
    if (Number(v) === line) return;
    if (side === "Over" ? Number(v) > line : Number(v) < line) hits++;
  });
  const result = {
    hit: graded ? { hits, graded, pct: (hits / graded) * 100 } : null,
    projection() {
      if (sport === "NFL") {
        const direct = projPos(row.projection);
        if (direct != null) return { proj: direct, projLabel: "PP Proj" };
        const d = nflProjectionData(focus, true);
        if (d && typeof d !== "string" && d.snapProj != null) return { proj: d.snapProj, projLabel: "Snap Proj" };
      } else if (sport === "CBB") {
        const d = cbbProjectionData(focus);
        if (d && typeof d !== "string" && d.minutesProj != null) return { proj: d.minutesProj, projLabel: "Minutes Proj" };
      }
      return null;
    }
  };
  cached.values.set(key, result);
  return result;
}

function alignedSignal(row, opts = {}) {
  if (!row || !row.player || !row.stat) return null;
  const sport = sportOf(row);
  if (!signalSportSupported(sport)) return null;
  {
    const eligLine = Number(opts.line ?? displayLine(row) ?? row.line);
    const eligSrc = opts.src || alignedSourceForView(state.view);
    if (!alignedEligible(row, eligLine, eligSrc)) return null;
  }
  if (sport === "NBA" && (!state.nbaLogMap || !state.nbaSheetProj)) return null;

  const side = String(row.side || "");
  if (side !== "Over" && side !== "Under") return null;

  const line = Number(opts.line ?? displayLine(row) ?? row.line);
  if (!Number.isFinite(line)) return null;

  const edge = opts.edge !== undefined ? opts.edge : rowEdge(row);
  if (edge == null || !Number.isFinite(Number(edge))) return null;
  let fairPct = null;
  if (opts.lean) {
    if (Number(edge) > SIGNAL_TIERS.lean.maxEdgeInclusive) return null;
    fairPct = hitPct(row);
    if (fairPct == null || fairPct === "" || !Number.isFinite(Number(fairPct)) || !(Number(fairPct) > SIGNAL_TIERS.lean.minFairPctExclusive)) return null;
    fairPct = Number(fairPct);
  } else if (Number(edge) <= SIGNAL_TIERS.aligned.minEdgeExclusive) return null;

  const stamp = `${state.view}|${state.nbaLogMap ? 1 : 0}|${state.nbaSheetProj?.size || 0}|${state.nbaRoster?.length || 0}|${state.nbaOnOff?.length || 0}|${state.nbaWithWithout?.length || 0}`;
  if (stamp !== _alignedCacheStamp) {
    _alignedCache.clear();
    _alignedCacheStamp = stamp;
  }
  const cacheKey = `${normName(row.player)}|${normName(row.stat)}|${side}|${line.toFixed(2)}|${Number(edge).toFixed(1)}|${opts.src || ""}|${row.pp_tier || ""}` + (opts.lean ? `|lean|${fairPct}` : "");
  const other = sport !== "NBA" ? otherSportSignalData(row, line, side) : null;
  if (!other && _alignedCache.has(cacheKey)) return _alignedCache.get(cacheKey);

  // 2. Last 5 game log hit rate (same math as popup Chart/Game Log & Hot/Cold)
  const hit = other ? other.hit : nbaRecentHit({ ...row, line, side }, SIGNAL_TIERS.shared.recentGames);
  if (!hit || hit.graded < SIGNAL_TIERS.shared.minGraded || hit.hits < SIGNAL_TIERS.shared.minHits || hit.pct < SIGNAL_TIERS.shared.minHitPct) {
    (!other && _alignedCache.set(cacheKey, null));
    return null;
  }

  let proj = null;
  let projLabel = "Proj";
  let onOffProj = null;
  if (other) {
    const otherProj = other.projection();
    if (otherProj && Number.isFinite(Number(otherProj.proj))) {
      proj = Number(otherProj.proj);
      projLabel = otherProj.projLabel;
    }
  } else {
    // 3. Projection data (same lookup as renderProjectionsChart)
    const focus = { ...row, line, side };
    const sk = nbaProjStatKey(row.stat);
    const sheetRec = nbaSheetProjOf(row.player, row.stat, line);
    const roster = nbaRosterOf(row.player);
    const rosterStat = roster?.stats?.[sk] || {};
    const isFp = isFantasyStat(row.stat);
    const totalProjection = sheetRec?.totalProjection ?? posSheetNum(row.projection) ?? rosterStat.totalProjection ?? (isFp ? (roster?.totalProjection ?? roster?.fp) : null);
    const avgProjected = sheetRec?.avgProjected ?? rosterStat.avgProjected ?? (isFp ? roster?.avgProjected : null);
    const dvpAdjusted = sheetRec?.dvpAdjusted ?? rosterStat.dvpAdjusted ?? (isFp ? roster?.dvpAdjusted : null);
    if (totalProjection != null && Number.isFinite(Number(totalProjection))) {
      proj = Number(totalProjection);
      projLabel = "Total Proj";
    } else if (avgProjected != null && Number.isFinite(Number(avgProjected))) {
      proj = Number(avgProjected);
      projLabel = "Avg Proj";
    } else if (dvpAdjusted != null && Number.isFinite(Number(dvpAdjusted))) {
      proj = Number(dvpAdjusted);
      projLabel = "DVP Adj";
    } else {
      const oo = nbaOnOffCourtProjection(focus);
      onOffProj = oo && oo.adjProj > 0 ? oo.adjProj : null;
      if (onOffProj != null && Number.isFinite(Number(onOffProj))) {
        proj = Number(onOffProj);
        projLabel = "On/Off Proj";
      }
    }
  }
  if (proj == null) {
    (!other && _alignedCache.set(cacheKey, null));
    return null;
  }

  const over = side === "Over";
  const projAgrees = over ? proj > line + SIGNAL_TIERS.shared.projectionMargin : proj < line - SIGNAL_TIERS.shared.projectionMargin;
  if (!projAgrees) {
    (!other && _alignedCache.set(cacheKey, null));
    return null;
  }

  const res = {
    edge: +Number(edge).toFixed(1),
    line,
    side,
    hits: hit.hits,
    graded: hit.graded,
    hitPct: hit.pct,
    perfect: hit.hits === 5 && hit.graded === 5,
    proj: +proj.toFixed(1),
    projLabel,
    onOffProj: onOffProj != null ? +Number(onOffProj).toFixed(1) : null,
    ...(opts.lean ? { fairPct } : {}),
  };
  (!other && _alignedCache.set(cacheKey, res));
  return res;
}

function alignedBadgeHtml(sig, compact) {
  if (!sig) return "";
  const cls = sig.perfect ? "aligned-badge perfect" : "aligned-badge";
  const tip = `All 3 signals agree (${sig.side} ${sig.line}): Edge +${sig.edge.toFixed(1)} · Last 5: ${sig.hits}/${sig.graded} · ${sig.projLabel}: ${sig.proj.toFixed(1)}${sig.onOffProj != null ? ` · On/Off: ${sig.onOffProj.toFixed(1)}` : ""}`;
  if (compact) {
    return `<span class="${cls} pline-aligned" title="${escapeHtml(tip)}">★ ${sig.hits}/${sig.graded}</span>`;
  }
  return `<span class="${cls}" title="${escapeHtml(tip)}">★ 3/3 Aligned <small>L5 ${sig.hits}/${sig.graded} · Proj ${sig.proj.toFixed(1)}</small></span>`;
}

function edgeNote(row) {
  if (!isPricedView()) return "";
  const pack = fairQuotes(row, state.view);
  if (pack.split) return ` <span class="line-note">split</span>`;
  if (pack.nBooks < 2) {
    const thin = pack.seen === 1 ? "1 book" : "thin";
    return ` <span class="line-note">${thin}</span>`;
  }
  const n = pack.nBooks;
  const stale = pack.stale ? " · stale" : "";
  return ` <span class="line-note" title="${escapeHtml(SHARP_FAIR_TOOLTIP)}">${n} book${n === 1 ? "" : "s"}${stale} · Fair: sharp-weighted</span>`;
}

function pctClass(pct) {
  if (pct == null) return "pct";
  if (pct >= breakEven()) return "pct good";
  if (pct >= breakEven() - 2) return "pct ok";
  return "pct bad";
}

function edgeClass(edge) {
  if (edge == null) return "pct";
  if (edge >= 5) return "pct elite";
  if (edge >= 2.5) return "pct strong";
  if (edge >= 0) return "pct good";
  if (edge >= -2) return "pct ok";
  return "pct bad";
}

function sideTag(side) {
  const s = String(side || "");
  const cls = s === "Over" || s === "Yes" ? "over" : (s === "Under" || s === "No" ? "under" : "");
  return `<span class="tag ${cls}">${escapeHtml(s || "—")}</span>`;
}

const TZ = "America/Chicago";

function parseWhen(iso) {
  if (!iso) return null;
  let s = String(iso).trim();
  if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(s)) s = s.replace(" ", "T");
  if (/^\d{4}-\d{2}-\d{2}T/.test(s) && !/[zZ]|[+-]\d{2}:?\d{2}$/.test(s)) s += "Z";
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d;
}

function fmtWhen(iso) {
  const d = parseWhen(iso);
  if (!d) return "";
  return d.toLocaleString("en-US", {
    timeZone: TZ,
    weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit",
  }) + " CT";
}

function fmtFreshness(iso) {
  const d = parseWhen(iso);
  if (!d) return "Unknown";
  const base = fmtWhen(iso);
  const mins = Math.max(0, Math.round((Date.now() - d.getTime()) / 60000));
  if (mins < 1) return `${base} (just now)`;
  if (mins < 60) return `${base} (${mins}m ago)${mins > 45 ? " · stale" : ""}`;
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  return `${base} (${hrs}h ${rem}m ago · stale)`;
}

function hasStarted(iso) {
  const d = parseWhen(iso);
  return !!(d && d.getTime() <= Date.now());
}

function posTag(row) {
  const p = String(row.position || "").trim();
  if (!p) return "";
  return ` (${escapeHtml(p)})`;
}

function venueIcon(row) {
  const raw = `${row.venue_type || ""} ${row.venue_name || ""}`.toLowerCase();
  if (!raw.trim()) return "";
  let mark = "🏟️", label = row.venue_type || row.venue_name || "Venue";
  if (/retract/.test(raw)) { mark = "🔃"; label = row.venue_type || "Retractable"; }
  else if (/indoor|dome|domed|closed/.test(raw)) { mark = "🏟️"; label = row.venue_type || "Dome"; }
  else if (/outdoor|open/.test(raw)) { mark = "🌤️"; label = row.venue_type || "Outdoor"; }
  const extra = row.venue_name ? ` · ${row.venue_name}` : "";
  return `<span class="venue-ico" title="${escapeHtml(label + extra)}">${mark}</span>`;
}

function weatherIcon(row) {
  const cond = String(row.weather || "").trim();
  const temp = String(row.temp || "").trim();
  if (!cond && !temp) return "";
  const low = cond.toLowerCase();
  let mark = "🌡️";
  if (/thunder|storm/.test(low)) mark = "⛈️";
  else if (/snow|sleet|ice/.test(low)) mark = "❄️";
  else if (/drizzle/.test(low)) mark = "🌦️";
  else if (/rain|shower/.test(low)) mark = "🌧️";
  else if (/fog|mist|haze/.test(low)) mark = "🌫️";
  else if (/partly/.test(low)) mark = "⛅";
  else if (/overcast|cloud/.test(low)) mark = "☁️";
  else if (/clear|sunny|mainly clear/.test(low)) mark = "☀️";
  else if (/dome|indoor/.test(low)) mark = "🏟️";
  else if (/wind/.test(low)) mark = "💨";
  const tip = [cond || "Weather", temp ? `${temp}°` : ""].filter(Boolean).join(" · ");
  return `<span class="venue-ico" title="${escapeHtml(tip)}">${mark}</span>`;
}

function ymdInCT(iso) {
  const d = iso ? parseWhen(iso) || new Date(iso) : new Date();
  if (Number.isNaN(d.getTime())) return "";
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(d);
  const get = (t) => parts.find((p) => p.type === t)?.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

function shiftYmd(offset) {
  const [y, m, day] = ymdInCT().split("-").map(Number);
  const d = new Date(Date.UTC(y, m - 1, day + offset, 12));
  return ymdInCT(d.toISOString());
}

function dateLabel(ymd) {
  if (!ymd) return "";
  const d = new Date(`${ymd}T12:00:00`);
  return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}

function matchesWhen(iso) {
  const sel = $("when")?.value || "";
  if (!sel) return true;
  const day = ymdInCT(iso);
  if (!day) return false;
  if (sel === "today") return day === ymdInCT();
  if (sel === "tomorrow") return day === shiftYmd(1);
  return day === sel;
}

function isFantasyStat(stat) {
  return /fantasy/i.test(String(stat || ""));
}

const BOOK_ALIAS = {
  hardrockbet_fl: "hardrockbet",
  hardrock_fl: "hardrockbet",
  williamhill: "williamhill_us",
  caesars: "williamhill_us",
  ladbrokes_uk: "ladbrokes",
  ladbrokes_au: "ladbrokes",
  pointsbetus: "pointsbet",
  pointsbetau: "pointsbet",
  sportsbetio: "sportsbet",
  lowvig_ag: "lowvig",
  mybookie: "mybookieag",
  dabble_au: "dabble",
  dabble_us: "dabble",
  dabble_us_dfs: "dabble",
  dabble_dfs: "dabble",
  betr_au: "betr",
  betr_us: "betr",
  betr_us_dfs: "betr",
  betr_dfs: "betr",
  polymarket_us: "polymarket",
};
function canonBook(k) { return BOOK_ALIAS[String(k || "")] || k; }

function mergeBooks(map) {
  const out = {};
  Object.entries(map || {}).forEach(([k, v]) => {
    const c = canonBook(k);
    if (!out[c] || (v?.price != null && out[c].price == null)) out[c] = v;
  });
  return out;
}

function sportsbookCount(row) {
  if (row?.flipped_books_count != null) return row.flipped_books_count;
  return Object.entries(mergeBooks(row.books) || {}).filter(([k, b]) => {
    if (!b || b.price == null) return false;
    const c = canonBook(k);
    return !DFS_KEYS.has(c) && !EXCHANGE_KEYS.has(c);
  }).length;
}

const TEAM_CODE_NICK = {};
Object.entries(TEAM_ABBR).forEach(([full, ab]) => {
  TEAM_CODE_NICK[ab] = full.split(" ").pop();
});

function sportOf(row) {
  return String(row?.sport || row?.league || "").toUpperCase();
}

function isNflContext(row) {
  const s = sportOf(row);
  return !s || s === "NFL";
}

function abbr(team, row) {
  const raw = String(team || "").trim();
  if (!raw) return "";
  if (row && !isNflContext(row)) return raw.replace(/\s+/g, " ");
  const low = raw.toLowerCase();
  if (TEAM_NICK[low]) return TEAM_NICK[low];
  if (TEAM_ABBR[raw]) return TEAM_ABBR[raw];
  const parts = raw.split(/[\s/@-]+/).filter(Boolean);
  if (parts.length >= 2 && TEAM_NICK[parts[0].toLowerCase()]) return TEAM_NICK[parts[0].toLowerCase()];
  return raw;
}

function teamLabel(team, row) {
  if (row && !isNflContext(row)) return String(team || "").replace(/\s+/g, " ").trim();
  const code = abbr(team, row);
  if (!code) return "";
  const nick = TEAM_CODE_NICK[code];
  return nick && nick.toLowerCase() !== code.toLowerCase() ? `${code} ${nick}` : code;
}

function matchup(row) {
  const away = teamLabel(row.away_team, row) || teamLabel(String(row.game || "").split("@")[0], row);
  const home = teamLabel(row.home_team, row) || teamLabel(String(row.game || "").split("@")[1], row);
  if (!away && !home) return row.game || "";
  return `${away} @ ${home}`;
}

function unique(arr) { return [...new Set(arr.filter(Boolean))]; }

function escapeHtml(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function normName(s) {
  return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
}

function intelPlayer(name) {
  const intel = state.intel;
  if (!intel?.players || !name) return null;
  const hit = intel.players[normName(name)];
  if (hit) return hit;
  // nfl-intel player keys drop punctuation (Ja'Marr -> jamarr, Amon-Ra -> amonra), while normName turns it into spaces.
  const compact = (v) => normName(v).replace(/\s+/g, "");
  const want = compact(name);
  if (!want) return null;
  if (!intelPlayersCompact || intelPlayersCompact.src !== intel.players) {
    const map = new Map();
    Object.entries(intel.players).forEach(([k, v]) => { const c = compact(k); if (!map.has(c)) map.set(c, v); });
    intelPlayersCompact = { src: intel.players, map };
  }
  return intelPlayersCompact.map.get(want) || null;
}
let intelPlayersCompact = null;

function intelStamp() {
  const updated = state.intel?.updated || state.intel?.pulled_at;
  const season = currentSeason();
  const weeks = state.intel?.log_seasons?.length ? ` · logs through ${season}` : "";
  if (!updated) return `Injuries / usage · ${season}${weeks}`;
  return `Injuries / usage as of ${fmtWhen(updated)}${weeks}`;
}

function currentSeason() {
  if (state.intel?.injury_season) return Number(state.intel.injury_season);
  if (state.intel?.has_2026_logs) return 2026;
  const seasons = state.intel?.log_seasons || [];
  return seasons.length ? Math.max(...seasons.map(Number)) : 2026;
}

// Season of the NFL game logs. injury_season can lag (e.g. 2025 wk 22 reports while 2026 logs exist),
// so log lookups must follow log_seasons / has_2026_logs rather than currentSeason().
function logSeason() {
  const intel = state.intel;
  if (intel?.has_2026_logs) return 2026;
  const seasons = (intel?.log_seasons || []).map(Number).filter((n) => Number.isFinite(n) && n > 0);
  if (seasons.length) return Math.max(...seasons);
  return currentSeason();
}

function intelLogs(gsis) {
  if (!gsis) return [];
  const season = logSeason();
  return (state.intel?.logs?.[gsis] || []).filter((g) => !g.season || Number(g.season) === season);
}

function injClass(status) {
  const s = String(status || "").toLowerCase();
  if (s.includes("out") || s === "ir") return "out";
  if (s.includes("doubt")) return "doubtful";
  if (s.includes("question")) return "questionable";
  return "";
}

function injPill(inj) {
  if (!inj?.status) return "";
  const label = inj.status;
  return `<span class="inj-pill ${injClass(label)}" title="${escapeHtml(inj.injury || "")}">${escapeHtml(label)}</span>`;
}

function playerNewsItems(row) {
  const meta = intelPlayer(row.player);
  const gsis = row.gsis_id || meta?.gsis_id;
  const name = String(row.player || "").toLowerCase();
  return (state.intel?.news || []).filter((n) => {
    if (gsis && (n.players || []).includes(gsis)) return true;
    const blob = `${n.headline || ""} ${n.description || ""}`.toLowerCase();
    return name && blob.includes(name);
  }).slice(0, 3);
}

function flagIcons(row) {
  const bits = [];
  if (row.injury?.status) {
    const cls = injClass(row.injury.status);
    const body = `<b>${escapeHtml(row.injury.status)}</b>${row.injury.injury ? ` · ${escapeHtml(row.injury.injury)}` : ""}${row.injury.season ? `<div>${row.injury.season}w${row.injury.week || ""}</div>` : ""}`;
    bits.push(`<span class="flag inj ${cls}" data-tip="1" aria-label="Injury"><svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M8 1.5A6.5 6.5 0 1 0 8 14.5 6.5 6.5 0 0 0 8 1.5zm.75 3v2.75H11.5v1.5H8.75V12h-1.5V8.75H4.5v-1.5h2.75V4.5h1.5z"/></svg><span class="tip-src" hidden>${body}</span></span>`);
  }
  const news = playerNewsItems(row);
  if (news.length) {
    const body = news.map((n) => `<b>${escapeHtml(n.source || "News")}</b><div>${escapeHtml(n.headline || "")}</div>${n.published ? `<div class="muted">${escapeHtml(n.published)}</div>` : ""}`).join("");
    bits.push(`<span class="flag news" data-tip="1" aria-label="News"><svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M2 3.5h9.5A1.5 1.5 0 0 1 13 5v7.5h1V5a2.5 2.5 0 0 0-2.5-2.5H2v1zm0 2h8v1H2v-1zm0 2.5h8v1H2V8zm0 2.5h5v1H2v-1zM1 3v11h10.5A1.5 1.5 0 0 0 13 12.5v-7H2.5V3H1z"/></svg><span class="tip-src" hidden>${body}</span></span>`);
  }
  return bits.length ? `<span class="flags">${bits.join("")}</span>` : "";
}

function avgLogs(recs, key) {
  const list = (recs || []).slice(-5);
  if (!list.length) return null;
  const sum = list.reduce((a, r) => a + (Number(r[key]) || 0), 0);
  return +(sum / list.length).toFixed(1);
}

function usagePack(recs) {
  const last = (recs || []).slice(-5);
  if (!last.length) return null;
  const avg = (k) => {
    const nums = last.map((g) => Number(g[k])).filter((n) => Number.isFinite(n));
    if (!nums.length) return null;
    return +(nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(1);
  };
  const lastG = last[last.length - 1] || {};
  return {
    n: last.length,
    snap: avg("off_snaps"),
    snapPct: avg("off_pct"),
    routes: avg("routes"),
    routePct: avg("route_pct"),
    tgt: avg("tgt"),
    lastSnap: lastG.off_snaps,
    lastSnapPct: lastG.off_pct,
    lastRoutes: lastG.routes,
    lastTgt: lastG.tgt,
    lastOpp: lastG.opp,
    lastWeek: lastG.week,
  };
}

function usageStrip(recs, pos) {
  const u = usagePack(recs);
  if (!u || (u.snap == null && u.routes == null && u.tgt == null)) return "";
  const qb = /^QB$/i.test(pos || "");
  const cell = (lab, v, extra) => `<div class="popup-stat"><b>${lab}</b>${v == null ? "—" : v}${extra || ""}</div>`;
  return `<div class="popup-grid usage-grid">
    ${cell("L5 snaps", u.snap, u.snapPct != null ? ` <span class="muted">(${Math.round(u.snapPct)}%)</span>` : "")}
    ${qb ? "" : cell("L5 routes", u.routes, u.routePct != null ? ` <span class="muted">(${Math.round(u.routePct)}%)</span>` : "")}
    ${qb ? "" : cell("L5 targets", u.tgt)}
    ${cell(`Last (w${u.lastWeek || "—"}${u.lastOpp ? ` vs ${u.lastOpp}` : ""})`, [u.lastSnap != null ? `${u.lastSnap} sn` : "", !qb && u.lastRoutes != null ? `${u.lastRoutes} rte` : "", !qb && u.lastTgt != null ? `${u.lastTgt} tgt` : ""].filter(Boolean).join(" · ") || "—")}
  </div>`;
}

function playerByGsis(gsis) {
  const players = state.intel?.players || {};
  return Object.values(players).find((p) => p.gsis_id === gsis) || null;
}

const LOG_STAT = {
  "Receptions": (g) => g.rec,
  "Rec Yds": (g) => g.rec_yds,
  "Targets": (g) => g.tgt,
  "Rush Yds": (g) => g.rush_yds,
  "Rush Att": (g) => g.car,
  "Pass Yds": (g) => g.pass_yds,
  "Pass TDs": (g) => g.pass_td,
  "Pass Att": (g) => g.att,
  "Completions": (g) => g.cmp,
  "INTs": (g) => g.int,
  "Rush+Rec Yds": (g) => (g.rush_yds || 0) + (g.rec_yds || 0),
  "Pass+Rush Yds": (g) => (g.pass_yds || 0) + (g.rush_yds || 0),
  "Fantasy Score": (g) => (g.ppr != null ? g.ppr : g.fant),
  "Anytime TD": (g) => (g.rush_td || 0) + (g.rec_td || 0),
  "Rec TDs": (g) => g.rec_td,
  "Rush TDs": (g) => g.rush_td,
};

function logValue(g, stat) {
  if (g?.nba) {
    const v = nbaStatValue(g, stat);
    return v == null ? null : v;
  }
  const fn = LOG_STAT[stat];
  if (fn) return Number(fn(g) || 0);
  return null;
}

function orderedLogs(recs) {
  return (recs || []).slice().sort((a, b) => {
    const key = (g) => {
      if (g?.date) {
        const d = nbaDateKey(g.date);
        if (d) return d;
      }
      return (Number(g?.season) || 0) * 100 + (Number(g?.week) || 0);
    };
    return key(a) - key(b);
  });
}

function splitStats(games, stat, line, side) {
  const vals = (games || []).map((g) => ({ g, v: logValue(g, stat) })).filter((x) => x.v != null);
  if (!vals.length) return null;
  const ln = line == null ? null : Number(line);
  const over = String(side || "Over").toLowerCase() !== "under";
  function pack(label, list) {
    if (!list.length) return { label, n: 0, avg: null, hit: null, hits: 0, pushes: 0 };
    const nums = list.map((x) => x.v);
    const avg = +(nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(1);
    let hits = 0, pushes = 0, graded = 0;
    if (ln != null) {
      list.forEach((x) => {
        if (x.v === ln) { pushes += 1; return; }
        graded += 1;
        if (over ? x.v > ln : x.v < ln) hits += 1;
      });
    }
    const hit = list.length ? +((hits / list.length) * 100).toFixed(0) : null;
    return { label, n: list.length, avg, hit, hits, pushes };
  }
  const last = (n) => pack(`L${n}`, vals.slice(-n));
  const home = pack("Home", vals.filter((x) => x.g.home === true));
  const away = pack("Away", vals.filter((x) => x.g.home === false));
  return {
    L4: last(4), L5: last(5), L8: last(8), L10: last(10), L12: last(12), L16: last(16), L20: last(20),
    home, away, all: pack("Avg", vals),
  };
}

function vsOppSplit(games, stat, line, side, opp) {
  if (!opp) return null;
  const needle = String(opp).toUpperCase();
  const list = (games || []).filter((g) => String(g.opp || "").toUpperCase() === needle);
  const pack = splitStats(list, stat, line, side);
  return pack ? { ...pack.all, label: `vs ${needle}` } : null;
}

function upcomingOpp(focus) {
  if (sportOf(focus) === "NBA") {
    const rawMine = nbaLogs(focus.player)[0]?.team || nbaRosterOf(focus.player)?.team || "";
    const mine = nbaStdTeamCode(rawMine);
    const home = nbaTeamCodeOf(focus.home_team);
    const away = nbaTeamCodeOf(focus.away_team);
    if (mine && home && mine === home) return away;
    if (mine && away && mine === away) return home;
  }
  const team = focus.nfl_team || intelPlayer(focus.player)?.team || "";
  const home = abbr(focus.home_team, focus);
  const away = abbr(focus.away_team, focus);
  if (team && home && team === home) return away;
  if (team && away && team === away) return home;
  return "";
}

function teamTargetShare(g) {
  if (!g?.team || g.week == null) return null;
  const tgt = Number(g.tgt || 0);
  let teamTgt = 0;
  Object.values(state.intel?.logs || {}).forEach((list) => {
    (list || []).forEach((x) => {
      if (x.team === g.team && x.week === g.week && x.season === g.season) teamTgt += Number(x.tgt || 0);
    });
  });
  if (!teamTgt) return null;
  return Math.round((tgt / teamTgt) * 100);
}

function logBarLabel(g) {
  if (g?.date && String(g.date).includes("/")) return shortLogDate(g.date);
  if (g?.date) {
    const d = new Date(g.date);
    if (!Number.isNaN(+d)) {
      return `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    }
    return String(g.date).slice(5, 10) || String(g.date);
  }
  return g?.week != null ? `W${g.week}` : "";
}


const NBA_PROJ_STAT_ALIAS = {
  "pts+rebs+asts": "pts+rebs+asts",
  "points+rebounds+assists": "pts+rebs+asts",
  "pointsreboundsassists": "pts+rebs+asts",
  "pra": "pts+rebs+asts",
  "pts+rebs": "pts+rebs",
  "points+rebounds": "pts+rebs",
  "pointsrebounds": "pts+rebs",
  "pr": "pts+rebs",
  "pts+asts": "pts+asts",
  "points+assists": "pts+asts",
  "pointsassists": "pts+asts",
  "pa": "pts+asts",
  "rebs+asts": "rebs+asts",
  "rebounds+assists": "rebs+asts",
  "reboundsassists": "rebs+asts",
  "ra": "rebs+asts",
  "points": "points",
  "pts": "points",
  "rebounds": "rebounds",
  "rebs": "rebounds",
  "reb": "rebounds",
  "assists": "assists",
  "asts": "assists",
  "ast": "assists",
  "3-pt made": "3-pt made",
  "3pt made": "3-pt made",
  "3-pointers made": "3-pt made",
  "three pointers made": "3-pt made",
  "threes": "3-pt made",
  "3pm": "3-pt made",
  "3-pt attempted": "3-pt attempted",
  "3pt attempted": "3-pt attempted",
  "3pa": "3-pt attempted",
  "blocked shots": "blocked shots",
  "blocks": "blocked shots",
  "blks": "blocked shots",
  "blk": "blocked shots",
  "steals": "steals",
  "stls": "steals",
  "stl": "steals",
  "blks+stls": "blks+stls",
  "blocks+steals": "blks+stls",
  "blockssteals": "blks+stls",
  "stocks": "blks+stls",
  "turnovers": "turnovers",
  "tos": "turnovers",
  "tov": "turnovers",
  "fantasy score": "fantasy score",
  "nba fantasy score": "fantasy score",
  "fantasy": "fantasy score",
  "fp": "fantasy score",
  "free throws made": "free throws made",
  "frees made": "free throws made",
  "ftm": "free throws made",
  "free throws attempted": "free throws attempted",
  "frees attempts": "free throws attempted",
  "fta": "free throws attempted",
  "fg made": "fg made",
  "field goals": "fg made",
  "field goals made": "fg made",
  "fgm": "fg made",
  "fg attempted": "fg attempted",
  "field goals attempted": "fg attempted",
  "fga": "fg attempted",
  "points q1": "points q1",
  "pointsq1": "points q1",
  "1q points": "points q1",
  "rebounds q1": "rebounds q1",
  "reboundsq1": "rebounds q1",
  "1q rebounds": "rebounds q1",
  "assists q1": "assists q1",
  "assistsq1": "assists q1",
  "1q assists": "assists q1",
};

function nbaProjStatKey(stat) {
  const raw = String(stat || "").toLowerCase().replace(/\s+/g, " ").trim();
  if (!raw) return "";
  if (NBA_PROJ_STAT_ALIAS[raw]) return NBA_PROJ_STAT_ALIAS[raw];
  const compact = raw.replace(/\s*\+\s*/g, "+").replace(/[^a-z0-9+ -]/g, "").trim();
  if (NBA_PROJ_STAT_ALIAS[compact]) return NBA_PROJ_STAT_ALIAS[compact];
  const tight = compact.replace(/[^a-z0-9+]/g, "");
  return NBA_PROJ_STAT_ALIAS[tight] || compact;
}

function posSheetNum(v) {
  if (v == null) return null;
  const s = String(v).trim();
  if (!s || /^#/.test(s) || /^(n\/a|na|null|nan|-)$/i.test(s)) return null;
  const n = Number(s.replace(/,/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
}

function indexNbaSheetProj(rows) {
  const map = new Map();
  (rows || []).forEach((row) => {
    const player = String(row["Player Name"] || "").trim();
    const statRaw = String(row["Stat Type"] || "").trim();
    if (!player || !statRaw) return;
    const sk = nbaProjStatKey(statRaw);
    if (!sk) return;
    const key = `${normName(player)}|${sk}`;
    const odds = String(row["Odds Type"] || "").trim().toLowerCase();
    const isStandard = odds === "standard" || odds === "";
    const lineScore = posSheetNum(row["Line Score"]);
    const rec = {
      player,
      stat: statRaw,
      oddsType: odds || "standard",
      isStandard,
      line: lineScore,
      avgProjected: posSheetNum(row["Average Projected"]),
      dvpAdjusted: posSheetNum(row["DVP Adjusted"]),
      totalProjection: posSheetNum(row["Total Projection"]),
      underdogLine: posSheetNum(row["Underdog Line"]),
      dvpProj: posSheetNum(row["DvP Projection"]),
      avgLine: posSheetNum(row["Average Line"]),
      truePointLine: posSheetNum(row["True Point Average Line"]),
      fantasyScore: posSheetNum(row["NBA Fantasy Score"]),
    };
    const bucket = map.get(key) || { standard: null, byLine: new Map(), fallback: null };
    if (lineScore != null) {
      const lk = lineScore.toFixed(1);
      const prev = bucket.byLine.get(lk);
      if (!prev || (isStandard && !prev.isStandard) || (!prev.totalProjection && rec.totalProjection)) {
        bucket.byLine.set(lk, rec);
      }
    }
    if (isStandard) {
      if (!bucket.standard || (!bucket.standard.totalProjection && rec.totalProjection)) {
        bucket.standard = rec;
      }
    } else if (!bucket.fallback || (!bucket.fallback.totalProjection && rec.totalProjection)) {
      bucket.fallback = rec;
    }
    map.set(key, bucket);
  });
  if (map.size) state.nbaSheetProj = map;
  return map;
}

// PrizePicks standard-line index built from the live PP+CD sheets (NBA + NFL).
// Used by the Game Preview Hot / Cold hit rates so only verified standard lines count.
const PP_STD_STAT_ALIAS = {
  blocks: "blockedshots", blockedshots: "blockedshots",
  stocks: "blks+stls", "blks+stls": "blks+stls", blockssteals: "blks+stls",
  receivingyards: "recyds", recyds: "recyds",
  rushyards: "rushyds", rushyds: "rushyds",
  passingyards: "passyds", passyards: "passyds", passyds: "passyds",
  rushattempts: "rushatt", rushatt: "rushatt",
  passcompletions: "completions", completions: "completions",
  passattempts: "passatt", passatt: "passatt",
  longestreception: "longestrec", longestrec: "longestrec",
  rectargets: "targets", targets: "targets",
  kickingpoints: "kickingpts", kickingpts: "kickingpts",
  int: "ints", ints: "ints", interceptions: "ints",
  fgmade: "fgmade", fieldgoals: "fgmade", fieldgoalsmade: "fgmade",
  tacklesassists: "tackles+ast", "tackles+ast": "tackles+ast", tacklesasts: "tackles+ast",
  longestcompletion: "longestpass", longestpass: "longestpass",
  nbafantasyscore: "fantasyscore", fantasyscore: "fantasyscore", fantasy: "fantasyscore",
};
function ppStdStatKey(stat) {
  const k = String(stat || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9+]+/g, "");
  return PP_STD_STAT_ALIAS[k] || k;
}
function ppStdNameParts(name) {
  return normName(name).replace(/\b(jr|sr|ii|iii|iv)\b/g, " ").trim().split(" ").filter(Boolean);
}
function ppStdNameKey(name) {
  return ppStdNameParts(name).join("");
}
function indexPpStandardLines(sport, rows) {
  const sp = String(sport || "").toUpperCase();
  const byKey = new Map();
  const byId = new Map();
  const byLast = new Map();
  (rows || []).forEach((row) => {
    const player = String(row["Player Name"] || "").trim();
    const stat = String(row["Stat Type"] || "").trim();
    if (!player || !stat) return;
    const line = Number(String(row["Line Score"] ?? "").replace(/,/g, ""));
    if (!Number.isFinite(line)) return;
    const tier = String(row["Odds Type"] || "").trim().toLowerCase() || "standard";
    const pk = ppStdNameKey(player);
    const sk = ppStdStatKey(stat);
    const key = pk + "|" + sk;
    const list = byKey.get(key) || [];
    const avgRaw = String(row["Average Line"] ?? "").replace(/,/g, "").trim();
    const avg = Number(avgRaw);
    list.push({ tier, line, stat, avg: avgRaw !== "" && Number.isFinite(avg) ? avg : null });
    byKey.set(key, list);
    const id = String(row["Data ID"] || "").trim();
    if (id) byId.set(id, { tier, line, key });
    const parts = ppStdNameParts(player);
    if (parts.length >= 2) {
      const lk = parts[parts.length - 1] + "|" + parts[0][0] + "|" + sk;
      const set = byLast.get(lk) || new Set();
      set.add(pk);
      byLast.set(lk, set);
    }
  });
  if (!byKey.size) return null;
  state.ppStdLines = state.ppStdLines || {};
  state.ppStdLines[sp] = { byKey, byId, byLast };
  return state.ppStdLines[sp];
}
function ppStdSheetRows(sport, player, stat) {
  const idx = state.ppStdLines?.[String(sport || "").toUpperCase()];
  if (!idx) return undefined; // sheet not loaded
  const sk = ppStdStatKey(stat);
  const direct = idx.byKey.get(ppStdNameKey(player) + "|" + sk);
  if (direct) return direct;
  const parts = ppStdNameParts(player);
  if (parts.length >= 2) {
    // Nickname fallback (Herb Jones -> Herbert Jones, Matt Hibner -> Matthew Hibner):
    // same last name + first initial, only if exactly one sheet player matches.
    const set = idx.byLast.get(parts[parts.length - 1] + "|" + parts[0][0] + "|" + sk);
    if (set && set.size === 1) return idx.byKey.get([...set][0] + "|" + sk) || null;
  }
  return null; // player + stat not on the sheet
}
// Returns the verified PrizePicks standard line for this row, or null if the row
// is not a PrizePicks standard line.
function ppStandardLineFor(row) {
  const pp = row?.dfs?.prizepicks;
  if (!pp || !row.player) return null;
  const ppLine = Number(pp.line ?? row.line);
  if (!Number.isFinite(ppLine)) return null;
  const tier = row.pp_tier;
  if (tier && tier !== "Standard") return null;
  const sport = sportOf(row);
  const idx = state.ppStdLines?.[sport];
  if (!idx) {
    // Sheet unavailable: fall back to the row's own tier flags, graded on the PP line.
    return (!row.is_alternate || isFantasyStat(row.stat)) ? ppLine : null;
  }
  const id = String(pp.id || row.pp_id || "").trim();
  const idRec = id ? idx.byId.get(id) : null;
  if (idRec && idRec.tier !== "standard") return null;
  const rows = ppStdSheetRows(sport, row.player, row.stat);
  if (!rows) {
    if (idRec && idRec.tier === "standard" && Math.abs(idRec.line - ppLine) < 1e-6) return ppLine;
    return null;
  }
  const stds = rows.filter((x) => x.tier === "standard").map((x) => x.line);
  if (!stds.length) return null;
  return stds.some((l) => Math.abs(l - ppLine) < 1e-6) ? ppLine : null;
}

function nbaSheetProjOf(player, stat, line) {
  const map = state.nbaSheetProj;
  if (!map || !map.size || !player || !stat) return null;
  const sk = nbaProjStatKey(stat);
  if (!sk) return null;
  const bucket = map.get(`${normName(player)}|${sk}`);
  if (!bucket) return null;
  const lineNum = Number(line);
  const exact = Number.isFinite(lineNum) ? bucket.byLine.get(lineNum.toFixed(1)) : null;
  const std = bucket.standard;
  const base = std || exact || bucket.fallback;
  if (!base) return null;
  return {
    stat: base.stat,
    standardLine: std?.line ?? null,
    matchedLine: exact?.line ?? base.line ?? null,
    isStandardMatch: Boolean(std),
    avgProjected: std?.avgProjected ?? exact?.avgProjected ?? bucket.fallback?.avgProjected ?? null,
    dvpAdjusted: std?.dvpAdjusted ?? exact?.dvpAdjusted ?? bucket.fallback?.dvpAdjusted ?? null,
    totalProjection: std?.totalProjection ?? exact?.totalProjection ?? bucket.fallback?.totalProjection ?? null,
    underdogLine: std?.underdogLine ?? exact?.underdogLine ?? bucket.fallback?.underdogLine ?? null,
    dvpProj: std?.dvpProj ?? exact?.dvpProj ?? bucket.fallback?.dvpProj ?? null,
    avgLine: std?.avgLine ?? exact?.avgLine ?? bucket.fallback?.avgLine ?? null,
    truePointLine: std?.truePointLine ?? exact?.truePointLine ?? bucket.fallback?.truePointLine ?? null,
  };
}

function nbaBaselineProjection(focus, sheetRec, roster) {
  const sk = nbaProjStatKey(focus?.stat);
  const rosterStat = roster?.stats?.[sk] || {};
  const isFp = isFantasyStat(focus?.stat);
  const candidates = [
    sheetRec?.totalProjection,
    posSheetNum(focus?.projection),
    rosterStat.totalProjection,
    isFp ? roster?.fp : null,
    sheetRec?.standardLine,
    posSheetNum(displayLine(focus) ?? focus?.line),
  ];
  for (const v of candidates) {
    if (v != null && Number.isFinite(Number(v)) && Number(v) > 0) return Number(v);
  }
  return null;
}

function nbaOnOffAbsence(injury) {
  const s = String(injury || "").trim().toLowerCase();
  if (!s) return { w: 0, label: "" };
  if (s === "out" || s === "o" || s === "ofs") return { w: 1, label: "Out" };
  if (s.startsWith("doubt")) return { w: 0.75, label: "Doubtful" };
  if (s.startsWith("ques") || s === "q") return { w: 0.3, label: "Questionable" };
  return { w: 0, label: "" };
}

function nbaLogSplitWithWithout(mateName, starName, team, stat) {
  const logs = state.nbaLogMap;
  if (!logs || !mateName || !starName) return null;
  const mateGames = logs[normName(mateName)] || [];
  const starGames = logs[normName(starName)] || [];
  if (!mateGames.length || !starGames.length) return null;
  const t = String(team || "").toUpperCase();
  const starDates = new Set(
    starGames
      .filter((g) => (g.min || 0) > 0 && (!t || !g.team || g.team.toUpperCase() === t))
      .map((g) => nbaDateKey(g.date))
      .filter(Boolean)
  );
  if (!starDates.size) return null;
  const withVals = [];
  const withoutVals = [];
  const withMins = [];
  const withoutMins = [];
  mateGames.forEach((g) => {
    if (!(g.min > 0)) return;
    if (t && g.team && g.team.toUpperCase() !== t) return;
    const dk = nbaDateKey(g.date);
    if (!dk) return;
    const v = nbaStatValue(g, stat);
    if (v == null) return;
    if (starDates.has(dk)) {
      withVals.push(v);
      withMins.push(g.min);
    } else {
      withoutVals.push(v);
      withoutMins.push(g.min);
    }
  });
  if (withoutVals.length < 2 || !withVals.length) return null;
  const avg = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length;
  const withAvg = avg(withVals);
  const withoutAvg = avg(withoutVals);
  const withMin = avg(withMins);
  const withoutMin = avg(withoutMins);
  const shrink = withoutVals.length / (withoutVals.length + 4);
  const share = withVals.length / (withVals.length + withoutVals.length);
  return {
    source: "games",
    withGp: withVals.length,
    withoutGp: withoutVals.length,
    withAvg,
    withoutAvg,
    withMin,
    withoutMin,
    delta: (withoutAvg - withAvg) * shrink * share,
    minDelta: (withoutMin - withMin) * shrink * share,
  };
}

function nbaOnOffEffectForStat(starName, mateName, team, baseProj, stat) {
  const starKey = normName(starName);
  const mateKey = normName(mateName);
  const t = String(team || "").toUpperCase();
  const isFp = isFantasyStat(stat);
  const ww = (state.nbaWithWithout || []).find(
    (r) => normName(r.absent) === starKey && normName(r.mate) === mateKey && (!t || r.team === t)
  );
  // Tier 1: Game-level With/Without when withoutGp >= 2 (ported from 925Sports/nba-dfs-data)
  if (isFp && ww && ww.withoutGp >= 2) {
    const total = ww.withGp + ww.withoutGp;
    const share = total > 0 ? ww.withGp / total : 0;
    return {
      source: "games",
      withGp: ww.withGp,
      withoutGp: ww.withoutGp,
      withAvg: ww.withFp,
      withoutAvg: ww.withoutFp,
      withMin: ww.withMin,
      withoutMin: ww.withoutMin,
      delta: ww.fpShr * share,
      minDelta: ww.minShr * share,
    };
  }
  // Fantasy Score also falls back to the game-log with/without split when nba_with_without.csv
  // has no row (e.g. an absent teammate with only 1 game played this season, like a rookie).
  {
    const logSplit = nbaLogSplitWithWithout(mateName, starName, t, stat);
    if (logSplit) return logSplit;
    if (!isFp && ww && ww.withoutGp >= 2 && ww.baseFp > 0 && baseProj > 0) {
      const total = ww.withGp + ww.withoutGp;
      const share = total > 0 ? ww.withGp / total : 0;
      const pct = Math.max(-0.2, Math.min(0.2, (ww.fpShr * share) / ww.baseFp));
      return {
        source: "games",
        withGp: ww.withGp,
        withoutGp: ww.withoutGp,
        withAvg: +(baseProj * (1 - pct * 0.5)).toFixed(2),
        withoutAvg: +(baseProj * (1 + pct)).toFixed(2),
        withMin: ww.withMin,
        withoutMin: ww.withoutMin,
        delta: baseProj * pct,
        minDelta: ww.minShr * share,
      };
    }
  }
  // Tier 2: Bench-stint On/Off rate from nba_onoff.csv using full-season FP_ON/MIN_ON & FP_OFF/MIN_OFF
  // Clamped to 0.80..1.20 and shrunk by 0.25 * min(1, minOff / 150) (ported from 925Sports/nba-dfs-data)
  const link = (state.nbaOnOff || []).find(
    (r) => normName(r.player) === starKey && normName(r.teammate) === mateKey && (!t || r.team === t)
  );
  if (link && link.minOn >= 30 && link.minOff >= 18) {
    const on = link.fpOn / link.minOn;
    const off = link.fpOff / link.minOff;
    if (on >= 0.35 && baseProj > 0) {
      const ratio = Math.min(1.2, Math.max(0.8, off / on));
      const trust = 0.25 * Math.min(1, link.minOff / 150);
      return {
        source: "stints",
        onRate: on,
        offRate: off,
        minOn: link.minOn,
        minOff: link.minOff,
        ratio,
        trust,
        delta: (ratio - 1) * trust * baseProj,
        minDelta: 0,
      };
    }
  }
  return null;
}

function onOffHtml(focus) {
  if (sportOf(focus) !== "NBA") return "";
  const roster = nbaRosterOf(focus.player);
  const team = String(roster?.team || "").toUpperCase();
  const projMin = roster?.projMin || roster?.min || 30;
  const name = focus.player;
  const nameKey = normName(name);
  const line = Number(displayLine(focus) ?? focus.line);
  const sheetRec = nbaSheetProjOf(name, focus.stat, line);
  const baseProj = nbaBaselineProjection(focus, sheetRec, roster);
  const isFp = isFantasyStat(focus.stat);

  const pairs = (state.nbaOnOff || []).filter(
    (r) => normName(r.teammate) === nameKey && (!team || r.team === team) && r.minOn >= 30 && r.minOff >= 18 && (r.fpOn / r.minOn) >= 0.35
  );
  const wwMine = (state.nbaWithWithout || []).filter(
    (r) => normName(r.mate) === nameKey && (!team || r.team === team) && r.withoutGp >= 2
  );
  if (!pairs.length && !wwMine.length) return "";

  const teamRoster = (state.nbaRoster || []).filter(
    (p) => (!team || String(p.team || "").toUpperCase() === team) && normName(p.name) !== nameKey
  );
  const injByStar = new Map();
  teamRoster.forEach((p) => {
    const abs = nbaOnOffAbsence(p.injury);
    if (abs.w > 0) injByStar.set(normName(p.name), { p, ...abs });
  });

  // Compute combined On/Off adjustment for currently Out / Doubtful / Questionable teammates
  const activeParts = [];
  if (baseProj > 0) {
    teamRoster.forEach((p) => {
      const abs = nbaOnOffAbsence(p.injury);
      if (!(abs.w > 0.01)) return;
      const mins = Math.max(p.projMin || 0, p.min || 0);
      if (mins > 0 && mins < 14) return;
      const eff = nbaOnOffEffectForStat(p.name, name, team, baseProj, focus.stat);
      if (!eff) return;
      activeParts.push({ star: p.name, label: abs.label, w: abs.w, eff, deltaW: eff.delta * abs.w, minW: (eff.minDelta || 0) * abs.w });
    });
  }
  activeParts.sort((a, b) => Math.abs(b.deltaW) - Math.abs(a.deltaW));
  let totalDelta = 0;
  let totalMinDelta = 0;
  activeParts.forEach((x, i) => {
    const damp = 1 / (1 + 0.45 * i);
    x.applied = x.deltaW * damp;
    totalDelta += x.applied;
    totalMinDelta += x.minW * damp;
  });
  if (baseProj > 0) {
    const capDown = isFp ? Math.min(12, baseProj * 0.25) : baseProj * 0.25;
    const capUp = isFp ? Math.min(12, baseProj * 0.35) : baseProj * 0.35;
    totalDelta = Math.max(-capDown, Math.min(capUp, totalDelta));
  }
  const adjProj = baseProj > 0 ? Math.max(0, baseProj + totalDelta) : null;

  // Build teammate table combining full-season FP/min stint rates + shrunk/game-level stat projections
  const seen = new Set();
  const rows = [];
  const addTeammate = (starName, link) => {
    const sk = normName(starName);
    if (!sk || seen.has(sk)) return;
    seen.add(sk);
    const onR = link && link.minOn > 0 ? link.fpOn / link.minOn : null;
    const offR = link && link.minOff > 0 ? link.fpOff / link.minOff : null;
    const eff = baseProj > 0 ? nbaOnOffEffectForStat(starName, name, team, baseProj, focus.stat) : null;
    if (!eff && (onR == null || offR == null)) return;
    const withProj = eff?.source === "games"
      ? +eff.withAvg.toFixed(1)
      : (baseProj > 0 ? +baseProj.toFixed(1) : (onR != null ? +(onR * projMin).toFixed(1) : null));
    const withoutProj = eff?.source === "games"
      ? +eff.withoutAvg.toFixed(1)
      : (baseProj > 0 && eff ? +(baseProj + eff.delta).toFixed(1) : (offR != null ? +(offR * projMin).toFixed(1) : null));
    const diffRate = (onR != null && offR != null) ? (offR - onR) : null;
    const delta = eff ? eff.delta : (withoutProj != null && withProj != null ? withoutProj - withProj : 0);
    const inj = injByStar.get(sk);
    rows.push({
      star: starName,
      injLabel: inj?.label || "",
      onR,
      offR,
      diffRate,
      withProj,
      withoutProj,
      delta,
      source: eff?.source || "stints",
      sample: eff?.source === "games"
        ? `${eff.withGp}/${eff.withoutGp} GP`
        : (link ? `${Math.round(link.minOn)}/${Math.round(link.minOff)}m` : ""),
    });
  };
  pairs.forEach((r) => addTeammate(r.player, r));
  wwMine.forEach((w) => addTeammate(w.absent, null));
  if (!rows.length) return "";

  const boostWhenOff = rows.filter((r) => r.delta > 0.05 || (r.diffRate != null && r.diffRate > 0.001)).sort((a, b) => b.delta - a.delta);
  const helpsWhenOn = rows.filter((r) => !(r.delta > 0.05 || (r.diffRate != null && r.diffRate > 0.001))).sort((a, b) => a.delta - b.delta);

  const table = (list, title) => list.length ? `<h4 class="popup-h" style="margin-top:12px">${title}</h4>
    <table class="popup-table"><thead><tr><th>Teammate</th><th>On FP/m</th><th>Off FP/m</th><th>Sample</th><th>With</th><th>Without</th><th>Est. Δ</th></tr></thead>
    <tbody>${list.slice(0, 8).map((r) => `<tr>
      <td>${escapeHtml(r.star)}${r.injLabel ? ` <span class="badge">${escapeHtml(r.injLabel)}</span>` : ""}</td>
      <td>${r.onR != null ? r.onR.toFixed(2) : "—"}</td>
      <td>${r.offR != null ? r.offR.toFixed(2) : "—"}</td>
      <td>${escapeHtml(r.sample)}</td>
      <td>${r.withProj != null ? r.withProj.toFixed(1) : "—"}</td>
      <td>${r.withoutProj != null ? r.withoutProj.toFixed(1) : "—"}</td>
      <td class="${r.delta > 0 ? "pct good" : r.delta < 0 ? "pct bad" : ""}">${r.delta > 0 ? "+" : ""}${r.delta.toFixed(1)}</td>
    </tr>`).join("")}</tbody></table>` : "";

  const driverText = activeParts.length
    ? `<div class="corr-why" style="margin-top:4px">Active injury impact: ${activeParts.map((x) => `${escapeHtml(x.star)} (${escapeHtml(x.label)}) ${x.applied >= 0 ? "+" : ""}${x.applied.toFixed(1)}`).join(" · ")}</div>`
    : "";

  return `<div class="popup-stat" style="margin:10px 0">
    <b>On/Off Court</b> · proj min ${projMin.toFixed(0)}${Math.abs(totalMinDelta) >= 0.5 ? ` → ${(projMin + totalMinDelta).toFixed(0)}` : ""}
    ${baseProj != null ? `<div>Baseline proj: <b>${baseProj.toFixed(1)}</b>${activeParts.length && adjProj != null ? ` · Injury-adj proj: <b>${adjProj.toFixed(1)}</b> (${totalDelta >= 0 ? "+" : ""}${totalDelta.toFixed(1)})` : ""}</div>` : ""}
    ${driverText}
  </div>
  ${table(boostWhenOff, "Boost when teammate is off")}
  ${table(helpsWhenOn, "Better with teammate on")}
  <div class="corr-why" style="margin-top:6px">Uses full-season game splits when ≥2 games missed, or clamped/shrunk FP/min stints (min 30 on / 18 off) anchored to this stat's baseline.</div>`;
}

// On/Off Court projection: baseline projection moved by the combined on/off effect of
// teammates who are currently Out / Doubtful / Questionable (same math as the On/Off Court block).
function nbaOnOffCourtProjection(focus) {
  if (sportOf(focus) !== "NBA") return null;
  const roster = nbaRosterOf(focus.player);
  const team = String(roster?.team || "").toUpperCase();
  const name = focus.player;
  const nameKey = normName(name);
  const line = Number(displayLine(focus) ?? focus.line);
  const sheetRec = nbaSheetProjOf(name, focus.stat, line);
  const baseProj = nbaBaselineProjection(focus, sheetRec, roster);
  if (!(baseProj > 0)) return null;
  const isFp = isFantasyStat(focus.stat);
  const teamRoster = (state.nbaRoster || []).filter(
    (p) => (!team || String(p.team || "").toUpperCase() === team) && normName(p.name) !== nameKey
  );
  const activeParts = [];
  teamRoster.forEach((p) => {
    const abs = nbaOnOffAbsence(p.injury);
    if (!(abs.w > 0.01)) return;
    const mins = Math.max(p.projMin || 0, p.min || 0);
    if (mins > 0 && mins < 14) return;
    const eff = nbaOnOffEffectForStat(p.name, name, team, baseProj, focus.stat);
    if (!eff) return;
    activeParts.push({ star: p.name, label: abs.label, deltaW: eff.delta * abs.w });
  });
  activeParts.sort((a, b) => Math.abs(b.deltaW) - Math.abs(a.deltaW));
  let totalDelta = 0;
  activeParts.forEach((x, i) => { totalDelta += x.deltaW / (1 + 0.45 * i); });
  const capDown = isFp ? Math.min(12, baseProj * 0.25) : baseProj * 0.25;
  const capUp = isFp ? Math.min(12, baseProj * 0.35) : baseProj * 0.35;
  totalDelta = Math.max(-capDown, Math.min(capUp, totalDelta));
  return {
    baseProj,
    adjProj: Math.max(0, baseProj + totalDelta),
    delta: totalDelta,
    active: activeParts.length > 0,
    parts: activeParts.map((x) => `${x.star} (${x.label})`),
  };
}

function renderProjectionsChart(focus) {
  if (sportOf(focus) !== "NBA") return "";
  const roster = nbaRosterOf(focus.player);
  const line = Number(displayLine(focus) ?? focus.line);
  if (!Number.isFinite(line)) return `<div class="muted">No line on this bet.</div>`;
  const side = String(focus.side || "Over").toLowerCase();
  const sk = nbaProjStatKey(focus.stat);
  const sheetRec = nbaSheetProjOf(focus.player, focus.stat, line);
  const rosterStat = roster?.stats?.[sk] || {};
  const isFp = isFantasyStat(focus.stat);

  if (!sheetRec && !roster) {
    return `<div class="muted">${state.nbaSheetProjLoading || state.nbaRosterLoading ? "Loading NBA projections…" : "No projection data for this player yet."}</div>`;
  }

  const stdLine = sheetRec?.standardLine ?? null;
  const dvpAdjusted = sheetRec?.dvpAdjusted ?? rosterStat.dvpAdjusted ?? (isFp ? roster?.dvpAdjusted : null);
  const totalProjection = sheetRec?.totalProjection ?? posSheetNum(focus.projection) ?? rosterStat.totalProjection ?? (isFp ? (roster?.totalProjection ?? roster?.fp) : null);
  const avgProjected = sheetRec?.avgProjected ?? rosterStat.avgProjected ?? (isFp ? roster?.avgProjected : null);
  const trueAvgLine = sheetRec?.truePointLine ?? sheetRec?.avgLine ?? null;
  const underdogLine = sheetRec?.underdogLine ?? rosterStat.underdogLine ?? (isFp ? roster?.underdogLine : null);

  // On/Off Court projection (baseline moved by absent teammates' on/off effects).
  const oo = nbaOnOffCourtProjection(focus);
  const onOffProj = oo && oo.adjProj > 0 ? oo.adjProj : null;

  // The stat line is drawn as a horizontal line across the chart instead of its own bar.
  const bars = [
    { label: "DVP Adj", value: dvpAdjusted },
    { label: "Total Proj", value: totalProjection },
    { label: "Avg Proj", value: avgProjected },
    ...((dvpAdjusted == null && avgProjected == null && trueAvgLine != null) ? [{ label: "True Avg", value: trueAvgLine }] : []),
    { label: "On/Off Proj", value: onOffProj },
    { label: "UD Line", value: underdogLine },
  ].filter((b) => b.value != null && Number.isFinite(Number(b.value)));

  if (!bars.length) {
    return `<div class="muted">No matching PP+CD projection data for ${escapeHtml(focus.player)} (${escapeHtml(focus.stat || "this stat")}).</div>`;
  }

  const trackH = 140;
  const max = Math.max(...bars.map((b) => Number(b.value)), line) * 1.15;
  const linePx = Math.max(1, Math.min(trackH - 1, Math.round((line / max) * trackH)));
  const barHtml = bars.map((b) => {
    const v = Number(b.value);
    const hPx = Math.max(3, Math.round((v / max) * trackH));
    // Color strictly by position vs the line: above = green, below = red, equal = gray.
    const rel = Math.abs(v - line) < 0.05 ? "push" : (v > line ? "over" : "under");
    const tip = b.label === "On/Off Proj" && oo
      ? (oo.active ? `On/Off Court projection: ${v.toFixed(1)} (baseline ${oo.baseProj.toFixed(1)}, ${oo.delta >= 0 ? "+" : ""}${oo.delta.toFixed(1)} from ${oo.parts.join(", ")})` : `On/Off Court projection: ${v.toFixed(1)} (no teammate absences moving it)`)
      : `${b.label}: ${v.toFixed(1)}`;
    return `<div class="log-col" title="${escapeHtml(tip)}">
      <div class="log-val ${rel}">${v.toFixed(1)}</div>
      <div class="log-track">
        <b class="log-bar ${rel}" style="height:${hPx}px"></b>
      </div>
      <div class="log-lab">${escapeHtml(b.label)}</div>
    </div>`;
  }).join("");

  const metaBits = [
    escapeHtml(sheetRec?.stat || focus.stat || ""),
    stdLine != null ? `<span class="proj-meta-bit">PP Std Line: <b>${stdLine.toFixed(1)}</b></span>` : "",
    Math.abs((stdLine ?? line) - line) > 0.01 ? `<span class="proj-meta-bit">Bet Line: <b>${line.toFixed(1)}</b></span>` : "",
    totalProjection != null ? `<span class="proj-meta-bit">Total Proj: <b>${Number(totalProjection).toFixed(1)}</b></span>` : "",
    onOffProj != null ? `<span class="proj-meta-bit">On/Off Proj: <b>${onOffProj.toFixed(1)}</b></span>` : "",
  ].filter(Boolean).join(" · ");

  return `${metaBits ? `<div class="popup-stat proj-meta" style="margin-bottom:8px">${metaBits}</div>` : ""}
  <div class="chart-row proj-chart">
    <div class="proj-plot">
      <div class="log-bars proj-bars" style="--slots:${bars.length}">${barHtml}</div>
      <div class="proj-line-layer" aria-hidden="true">
        <i class="proj-hline" style="bottom:${linePx}px"></i>
        <span class="proj-hline-pill" style="bottom:${linePx}px">Line ${line.toFixed(1)}</span>
      </div>
    </div>
  </div>
  <div class="corr-why" style="margin-top:6px">Matched by player + stat type from PP+CD standard lines. Green is above the line. Red is below it.</div>`;
}

// ---------------------------------------------------------------------------
// NFL + CBB versions of the popup "Projections" tab.
// The NBA tab (renderProjectionsChart / onOffHtml) is unchanged.
// ---------------------------------------------------------------------------
const NFL_SNAP_FEED_URL = "https://raw.githubusercontent.com/925Sports/925Sports-nfl-dfs-data/main/projections_feed.json";
const CBB_GAME_LOG_URL = "https://raw.githubusercontent.com/925Sports/925Sports-cbb-dfs-data/main/cbb_game_log.csv";

function projNameKey(name) {
  return normName(name).replace(/\b(jr|sr|ii|iii|iv|v)\b/g, " ").replace(/\s+/g, "");
}

function projNum(v) {
  if (v == null) return null;
  const s = String(v).trim();
  if (!s) return null;
  const n = Number(s.replace(/,/g, ""));
  return Number.isFinite(n) ? n : null;
}

function projPos(v) {
  const n = projNum(v);
  return n != null && n > 0 ? n : null;
}

function projMean(nums) {
  const list = (nums || []).filter((n) => n != null && Number.isFinite(n));
  if (!list.length) return null;
  return list.reduce((a, b) => a + b, 0) / list.length;
}

function projFmt(v, d = 1) {
  return v == null ? "" : Number(v).toFixed(d);
}

// Shared chart markup, same structure and colors as the NBA projections chart.
function projChartHtml(bars, line, metaBits, footer) {
  const trackH = 140;
  const max = Math.max(...bars.map((b) => Number(b.value)), line) * 1.15;
  const linePx = Math.max(1, Math.min(trackH - 1, Math.round((line / max) * trackH)));
  const barHtml = bars.map((b) => {
    const v = Number(b.value);
    const hPx = Math.max(3, Math.round((v / max) * trackH));
    const rel = Math.abs(v - line) < 0.05 ? "push" : (v > line ? "over" : "under");
    return `<div class="log-col" title="${escapeHtml(b.tip || `${b.label}: ${v.toFixed(1)}`)}">
      <div class="log-val ${rel}">${v.toFixed(1)}</div>
      <div class="log-track">
        <b class="log-bar ${rel}" style="height:${hPx}px"></b>
      </div>
      <div class="log-lab">${escapeHtml(b.label)}</div>
    </div>`;
  }).join("");
  const meta = (metaBits || []).filter(Boolean).join(" · ");
  return `${meta ? `<div class="popup-stat proj-meta" style="margin-bottom:8px">${meta}</div>` : ""}
  <div class="chart-row proj-chart">
    <div class="proj-plot">
      <div class="log-bars proj-bars" style="--slots:${bars.length}">${barHtml}</div>
      <div class="proj-line-layer" aria-hidden="true">
        <i class="proj-hline" style="bottom:${linePx}px"></i>
        <span class="proj-hline-pill" style="bottom:${linePx}px">Line ${line.toFixed(1)}</span>
      </div>
    </div>
  </div>
  <div class="corr-why" style="margin-top:6px">${footer}</div>`;
}

function projMetaBit(label, value) {
  return `<span class="proj-meta-bit">${label}: <b>${value}</b></span>`;
}

// Other rows for the same player + stat (alternate / demon / goblin lines carry the same
// Underdog line and sheet values, so a missing field on the focused row can come from a sibling).
function projSiblingRows(focus) {
  const sport = sportOf(focus);
  const key = nameKey(focus.player);
  const sk = ppStdStatKey(focus.stat);
  return (state.data?.props || []).filter((r) => sportOf(r) === sport && nameKey(r.player) === key && ppStdStatKey(r.stat) === sk);
}

function projFirstField(focus, pick) {
  const own = pick(focus);
  if (own != null) return own;
  for (const r of projSiblingRows(focus)) {
    const v = pick(r);
    if (v != null) return v;
  }
  return null;
}

function projUnderdogLine(focus) {
  return projFirstField(focus, (r) => postedLineNumber(r.dfs?.underdog?.line));
}

// ----- NFL: snap-based projections -----

async function loadNflSnapFeed() {
  if (state.nflSnapFeed || state.nflSnapFeedLoading) return state.nflSnapFeed || null;
  state.nflSnapFeedLoading = true;
  try {
    const res = await fetch(NFL_SNAP_FEED_URL, { cache: "no-cache" });
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    const byName = new Map();
    Object.values(data?.slates || {}).forEach((slate) => {
      Object.values(slate?.players || {}).forEach((p) => {
        if (!p?.name) return;
        const k = projNameKey(p.name);
        const list = byName.get(k) || [];
        const team = String(p.team || "").toUpperCase();
        // Same player repeats across slates with identical snap projections; keep one per team.
        if (!list.some((x) => x.team === team)) {
          list.push({
            name: p.name,
            team,
            opp: String(p.opp || "").toUpperCase(),
            pos: String(p.pos || "").toUpperCase(),
            snaps: projNum(p.projected_snaps),
            teamSnaps: projNum(p.projected_team_snaps),
            snapPct: projNum(p.snap_pct),
            archetype: String(p.archetype || ""),
          });
        }
        byName.set(k, list);
      });
    });
    state.nflSnapFeed = byName;
  } catch (_) {
    state.nflSnapFeed = state.nflSnapFeed || new Map();
    state.nflSnapFeedFailed = true;
  }
  state.nflSnapFeedLoading = false;
  refreshNbaViews();
  return state.nflSnapFeed;
}

function nflSnapFeedOf(focus) {
  const map = state.nflSnapFeed;
  if (!map || !map.size) return null;
  const alias = { LA: "LAR", JAC: "JAX", WSH: "WAS" };
  const rawTeam = String(focus.nfl_team || intelPlayer(focus.player)?.team || "").toUpperCase();
  const team = alias[rawTeam] || rawTeam;
  let list = map.get(projNameKey(focus.player));
  if (!list || !list.length) {
    // Nickname fallback (Matt Hibner -> Matthew Hibner): same team, same last name and first
    // initial, only when exactly one feed player matches.
    const parts = normName(focus.player).replace(/\b(jr|sr|ii|iii|iv|v)\b/g, " ").split(" ").filter(Boolean);
    if (parts.length >= 2 && team) {
      const last = parts[parts.length - 1];
      const initial = parts[0][0];
      const hits = [];
      map.forEach((entries) => {
        entries.forEach((x) => {
          const xp = normName(x.name).replace(/\b(jr|sr|ii|iii|iv|v)\b/g, " ").split(" ").filter(Boolean);
          if (x.team === team && xp.length >= 2 && xp[xp.length - 1] === last && xp[0][0] === initial) hits.push(x);
        });
      });
      if (hits.length === 1) list = hits;
    }
  }
  if (!list || !list.length) return null;
  if (team) {
    const hit = list.find((x) => x.team === team);
    if (hit) return hit;
  }
  return list.length === 1 ? list[0] : null;
}

function nflSnapLogs(focus) {
  const meta = intelPlayer(focus.player);
  const gsis = focus.gsis_id || meta?.gsis_id;
  return orderedLogs(intelLogs(gsis)).filter((g) => g && g.off_snaps != null && Number(g.off_snaps) > 0);
}

// Opponent DvP factor: what the opponent allows per game to this position, divided by the
// league average allowed per game to that position (same grouping as the DVP tab).
function nflDvpFactor(focus) {
  const meta = intelPlayer(focus.player);
  const pos = String(focus.nfl_pos || meta?.pos || focus.position || "").toUpperCase();
  if (!["QB", "RB", "WR", "TE"].includes(pos)) return null;
  const opp = upcomingOpp(focus) || nflSnapFeedOf(focus)?.opp || "";
  if (!opp || !state.intel?.logs || !state.intel?.players) return null;
  const byOpp = {};
  Object.values(state.intel.players).forEach((p) => {
    if (String(p.pos || "").toUpperCase() !== pos) return;
    (state.intel.logs[p.gsis_id] || []).forEach((g) => {
      if (g.season && Number(g.season) !== logSeason()) return;
      const o = abbr(g.opp, focus);
      if (!o) return;
      const v = logValue(g, focus.stat);
      if (v == null || !Number.isFinite(Number(v))) return;
      const gameKey = `${g.season}|${g.week}|${o}`;
      if (!byOpp[o]) byOpp[o] = {};
      byOpp[o][gameKey] = (byOpp[o][gameKey] || 0) + Number(v);
    });
  });
  const avgs = Object.entries(byOpp).map(([o, games]) => {
    const totals = Object.values(games);
    return { opp: o, avg: totals.reduce((a, b) => a + b, 0) / totals.length };
  });
  const hit = avgs.find((x) => x.opp === opp);
  const league = projMean(avgs.map((x) => x.avg));
  if (!hit || !(league > 0)) return null;
  const rank = avgs.slice().sort((a, b) => b.avg - a.avg).findIndex((x) => x.opp === opp) + 1;
  return { opp, pos, factor: hit.avg / league, allowed: hit.avg, league, rank, of: avgs.length };
}

function nflProjectionData(focus, signalOnly = false) {
  const line = Number(displayLine(focus) ?? focus.line);
  if (!Number.isFinite(line)) return `<div class="muted">No line on this bet.</div>`;
  const statSupported = logValue({ off_snaps: 1 }, focus.stat) != null;
  if (!statSupported) {
    return `<div class="muted">No projection data for ${escapeHtml(focus.stat || "this stat")}. Snap-based projections cover the stats in the NFL game logs.</div>`;
  }
  const logs = nflSnapLogs(focus);
  const feed = nflSnapFeedOf(focus);
  const loading = state.nflSnapFeedLoading || (!state.nflSnapFeed && !state.nflSnapFeedFailed);

  const snapGames = logs.map((g) => Number(g.off_snaps));
  const avgSnaps = projMean(snapGames);
  const l3Snaps = projMean(snapGames.slice(-3));
  const avgSnapPct = projMean(logs.map((g) => projNum(g.off_pct)));

  let projSnaps = null;
  let projSnapsSrc = "";
  if (feed && feed.snaps != null && feed.snaps > 0) {
    projSnaps = feed.snaps;
    projSnapsSrc = "DFS projections feed";
  } else if (feed && feed.archetype === "OUT_INACTIVE") {
    projSnapsSrc = "out";
  } else if (l3Snaps != null && l3Snaps > 0) {
    projSnaps = l3Snaps;
    projSnapsSrc = "last 3 games average (no feed projection)";
  }

  const statTotal = logs.reduce((a, g) => a + (Number(logValue(g, focus.stat)) || 0), 0);
  const snapTotal = snapGames.reduce((a, b) => a + b, 0);
  const perSnap = snapTotal > 0 ? statTotal / snapTotal : null;
  const seasonAvg = projMean(logs.map((g) => {
    const v = logValue(g, focus.stat);
    return v == null ? null : Number(v);
  }));

  const snapProj = perSnap != null && projSnaps != null ? perSnap * projSnaps : null;
  if (signalOnly) return { snapProj };
  const ppProj = projFirstField(focus, (r) => projPos(r.projection));
  const dvp = snapProj != null ? nflDvpFactor(focus) : null;
  const dvpAdj = snapProj != null && dvp ? snapProj * dvp.factor : null;
  const trueAvg = projFirstField(focus, (r) => projPos(r.true_point));
  const udLine = projUnderdogLine(focus);

  return { line, statSupported, logs, feed, loading, snapGames, avgSnaps, l3Snaps, avgSnapPct, projSnaps, projSnapsSrc, statTotal, snapTotal, perSnap, seasonAvg, snapProj, dvp, dvpAdj, ppProj, trueAvg, udLine };
}

function renderNflProjectionsChart(focus) {
  const data = nflProjectionData(focus);
  if (typeof data === "string") return data;
  const { line, statSupported, logs, feed, loading, snapGames, avgSnaps, l3Snaps, avgSnapPct, projSnaps, projSnapsSrc, statTotal, snapTotal, perSnap, seasonAvg, snapProj, dvp, dvpAdj, ppProj, trueAvg, udLine } = data;
  const perSnapTxt = perSnap != null ? `${perSnap.toFixed(3)} ${focus.stat} per snap over ${logs.length} game${logs.length === 1 ? "" : "s"} (${statTotal} on ${snapTotal} snaps)` : "";
  const bars = [
    { label: "DVP Adj", value: dvpAdj, tip: dvp ? `DVP Adj: Snap Proj ${projFmt(snapProj)} × ${dvp.opp} DvP factor ${dvp.factor.toFixed(2)} (${dvp.opp} allows ${dvp.allowed.toFixed(1)} ${focus.stat} per game to ${dvp.pos}, league avg ${dvp.league.toFixed(1)}; rank ${dvp.rank} of ${dvp.of}, 1 allows the most)` : "" },
    { label: "Snap Proj", value: snapProj, tip: `Snap Proj: ${perSnapTxt} × ${projFmt(projSnaps)} projected snaps (${projSnapsSrc})` },
    { label: "Avg Proj", value: seasonAvg, tip: `Season average ${focus.stat} over ${logs.length} game${logs.length === 1 ? "" : "s"} with snaps` },
    { label: "PP Proj", value: ppProj, tip: `Projection column on the NFL PrizePicks sheet: ${projFmt(ppProj)}` },
    { label: "True Avg", value: trueAvg, tip: `True Point from the NFL PrizePicks sheet: ${projFmt(trueAvg)}` },
    { label: "UD Line", value: udLine, tip: `Underdog line: ${projFmt(udLine)}` },
  ].filter((b) => b.value != null && Number.isFinite(Number(b.value)));

  if (!bars.length) {
    if (loading) return `<div class="muted">Loading NFL projections…</div>`;
    return `<div class="muted">No projection data for ${escapeHtml(focus.player)} (${escapeHtml(focus.stat || "this stat")}).</div>`;
  }

  const snapShare = feed && feed.snapPct != null && feed.snapPct > 0
    ? feed.snapPct
    : (feed && feed.snaps > 0 && feed.teamSnaps > 0 ? (feed.snaps / feed.teamSnaps) * 100 : null);
  const metaBits = [
    escapeHtml(focus.stat || ""),
    projSnaps != null
      ? projMetaBit(projSnapsSrc.startsWith("last 3") ? "Proj snaps (L3 avg)" : "Proj snaps", projFmt(projSnaps))
      : (projSnapsSrc === "out" ? projMetaBit("Proj snaps", "0 (listed out)") : ""),
    avgSnaps != null ? projMetaBit("Avg snaps", `${projFmt(avgSnaps)}${avgSnapPct != null ? ` (${Math.round(avgSnapPct)}%)` : ""}`) : "",
    snapShare != null ? projMetaBit("Proj snap share", `${Math.round(snapShare)}%`) : "",
    perSnap != null ? projMetaBit("Per snap", perSnap.toFixed(2)) : "",
    dvp ? projMetaBit(`DvP ${escapeHtml(dvp.opp)}`, `×${dvp.factor.toFixed(2)}`) : "",
    projMetaBit("Bet Line", line.toFixed(1)),
  ];
  const notes = [
    "Snap Proj = season stat per snap × projected snaps.",
    dvp ? "DVP Adj = Snap Proj × opponent DvP factor." : "",
    "Avg Proj = season average.",
    projSnapsSrc.startsWith("last 3") ? "Projected snaps were not in the DFS feed, so the last 3 games' average snaps are used." : "",
    "Green is above the line. Red is below it.",
  ].filter(Boolean).join(" ");
  return projChartHtml(bars, line, metaBits, notes);
}

// ----- CBB: same layout as NBA, from the CBB PP sheet + CBB game logs -----

function indexCbbSheetProj(rows) {
  const map = new Map();
  (rows || []).forEach((row) => {
    const player = String(row["Player Name"] || "").trim();
    const statRaw = String(row["Stat Type"] || "").trim();
    if (!player || !statRaw) return;
    const sk = nbaProjStatKey(statRaw);
    if (!sk) return;
    const key = `${projNameKey(player)}|${sk}`;
    const odds = String(row["Odds Type"] || "").trim().toLowerCase();
    const isStandard = odds === "standard" || odds === "";
    const rec = {
      stat: statRaw,
      isStandard,
      line: projPos(row["Line Score"]),
      totalProjection: projPos(row["Total Projection"]),
      dvpProj: projPos(row["DvP Projection"]),
      oppDiff: projNum(row["Opp +/-"]),
      avgProjected: projPos(row["Average Projected"]),
      underdogLine: projPos(row["Underdog Line"]),
      avgLine: projPos(row["Average Line"]),
      truePointLine: projPos(row["True Point Average Line"]),
      minAvg: projPos(row["MIN Avg"]),
    };
    const list = map.get(key) || [];
    list.push(rec);
    map.set(key, list);
  });
  state.cbbSheetProj = map;
  return map;
}

async function loadCbbSheetProj() {
  if (state.cbbSheetProj || state.cbbSheetProjLoading || !PP_SHEET_CSV.CBB) return state.cbbSheetProj || null;
  state.cbbSheetProjLoading = true;
  try {
    const res = await fetch(PP_SHEET_CSV.CBB, { cache: "no-cache" });
    if (!res.ok) throw new Error(String(res.status));
    const rows = parseCsvRows(await res.text());
    indexCbbSheetProj(rows);

  } catch (_) {
    state.cbbSheetProj = state.cbbSheetProj || new Map();
    state.cbbSheetProjFailed = true;
  }
  state.cbbSheetProjLoading = false;
  refreshNbaViews();
  return state.cbbSheetProj;
}

// ----- CBB: minutes-based projections computed from the CBB game logs -----
// The CBB PP sheet's projection columns are not trusted (Average Projected is always 0,
// DVP Adjusted is Opp +/-, and some rows repeat Opp +/-). The sheet is only used for
// PP Std Line, Underdog Line and the True Point fallback.

const CBB_MIN_FEED_URL = "https://raw.githubusercontent.com/925Sports/925Sports-cbb-dfs-data/main/projections_feed.json";
const CBB_ODDS_URL = "https://raw.githubusercontent.com/925Sports/925Sports-cbb-dfs-data/main/cbb_odds.csv";

// Name key that keeps suffixes, so "John Mobley" and "John Mobley Jr." stay different players.
function cbbExactKey(name) {
  return normName(name).replace(/\s+/g, "");
}

function cbbDateKey(s) {
  const m = String(s || "").trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) return Number(m[3]) * 10000 + Number(m[1]) * 100 + Number(m[2]);
  const d = parseWhen(s);
  if (!d) return null;
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: TZ, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(d);
  const get = (t) => Number(parts.find((p) => p.type === t)?.value);
  return get("year") * 10000 + get("month") * 100 + get("day");
}

function cbbLogDateKey(g) {
  const [m, d, y] = String(g["GAME DATE"] || "").split("/").map(Number);
  return (y || 0) * 10000 + (m || 0) * 100 + (d || 0);
}

function cbbOpponentOf(g) {
  const parts = String(g["MATCH UP"] || "").split(/\s+/).filter(Boolean);
  if (parts.length !== 3) return "";
  if (parts[0] === g.TEAM) return parts[2];
  if (parts[2] === g.TEAM) return parts[0];
  return "";
}

async function loadCbbGameLogs() {
  if (state.cbbGameLogs || state.cbbGameLogsLoading) return state.cbbGameLogs || null;
  state.cbbGameLogsLoading = true;
  try {
    const res = await fetch(CBB_GAME_LOG_URL, { cache: "no-cache" });
    if (!res.ok) throw new Error(String(res.status));
    const rows = parseCsvRows(await res.text());
    const exact = new Map();
    const base = new Map();
    const byTeamGame = new Map();
    rows.forEach((r) => {
      const e = cbbExactKey(r.PLAYER);
      if (e) {
        const l = exact.get(e) || [];
        l.push(r);
        exact.set(e, l);
      }
      const b = projNameKey(r.PLAYER);
      if (b) {
        const l = base.get(b) || [];
        l.push(r);
        base.set(b, l);
      }
      const tg = [r.TEAM, r["GAME DATE"], r["MATCH UP"]].join("|");
      const l = byTeamGame.get(tg) || [];
      l.push(r);
      byTeamGame.set(tg, l);
    });
    state.cbbGameLogs = { exact, base, byTeamGame, rows: rows.length };
    state.cbbDvpCache = new Map();
  } catch (_) {
    state.cbbGameLogs = state.cbbGameLogs || { exact: new Map(), base: new Map(), byTeamGame: new Map(), rows: 0 };
    state.cbbGameLogsFailed = true;
  }
  state.cbbGameLogsLoading = false;
  refreshNbaViews();
  return state.cbbGameLogs;
}

async function loadCbbMinutesFeed() {
  if (state.cbbMinFeed || state.cbbMinFeedLoading) return state.cbbMinFeed || null;
  state.cbbMinFeedLoading = true;
  try {
    const res = await fetch(CBB_MIN_FEED_URL, { cache: "no-cache" });
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    const exact = new Map();
    const base = new Map();
    Object.values(data?.players || {}).forEach((p) => {
      if (!p?.name) return;
      const rec = {
        name: p.name,
        team: String(p.team_espn || p.team || "").toUpperCase(),
        opp: String(p.opponent || "").toUpperCase(),
        date: String(p.slate_date || ""),
        minutes: projNum(p.minutes),
        source: String(p.minutes_source || p.source || ""),
        status: String(p.status || ""),
      };
      const e = cbbExactKey(p.name);
      exact.set(e, [...(exact.get(e) || []), rec]);
      const b = projNameKey(p.name);
      base.set(b, [...(base.get(b) || []), rec]);
    });
    state.cbbMinFeed = { exact, base };
  } catch (_) {
    state.cbbMinFeed = state.cbbMinFeed || { exact: new Map(), base: new Map() };
    state.cbbMinFeedFailed = true;
  }
  state.cbbMinFeedLoading = false;
  refreshNbaViews();
  return state.cbbMinFeed;
}

async function loadCbbOddsTeams() {
  if (state.cbbOddsTeams || state.cbbOddsTeamsLoading) return state.cbbOddsTeams || null;
  state.cbbOddsTeamsLoading = true;
  try {
    const res = await fetch(CBB_ODDS_URL, { cache: "no-cache" });
    if (!res.ok) throw new Error(String(res.status));
    state.cbbOddsTeams = parseCsvRows(await res.text()).map((r) => ({
      home: String(r.home_team || ""),
      away: String(r.away_team || ""),
      homeAbbr: String(r.home_abbr || "").toUpperCase(),
      awayAbbr: String(r.away_abbr || "").toUpperCase(),
      time: String(r.commence_time || ""),
    }));
  } catch (_) {
    state.cbbOddsTeams = state.cbbOddsTeams || [];
    state.cbbOddsTeamsFailed = true;
  }
  state.cbbOddsTeamsLoading = false;
  refreshNbaViews();
  return state.cbbOddsTeams;
}

// Upcoming game for a CBB prop: full team names + tip time from the odds file when it matches.
function cbbGameOf(focus) {
  const list = state.cbbOddsTeams || [];
  const home = String(focus.home_team || String(focus.game || "").split("@")[1] || "").trim().toLowerCase();
  const away = String(focus.away_team || String(focus.game || "").split("@")[0] || "").trim().toLowerCase();
  if (!home || !away) return null;
  // Prop rows use short names ("GA Tech", "Ohio St", "UNC", "Va Tech", "ECU", "Colorado St").
  const alias = { "ga tech": "georgia tech", "ohio st": "ohio state", "unc": "north carolina", "va tech": "virginia tech", "ecu": "east carolina", "colorado st": "colorado state" };
  const norm = (x) => String(x || "").toLowerCase().replace(/[.'’]/g, "").replace(/\s+/g, " ").trim();
  const starts = (full, short) => {
    const f = norm(full);
    let sh = norm(short);
    sh = alias[sh] || sh;
    if (f === sh || f.startsWith(sh + " ")) return true;
    const expanded = sh.replace(/st/g, "state");
    return f === expanded || f.startsWith(expanded + " ");
  };
  const hits = list.filter((g) => starts(g.home, home) && starts(g.away, away));
  if (!hits.length) return null;
  const day = cbbDateKey(focus.commence_time);
  const sameDay = day ? hits.filter((g) => cbbDateKey(g.time) === day) : [];
  return sameDay[0] || hits[hits.length - 1];
}

// Game-log rows for this player. Exact name first (suffix kept), then a suffix-insensitive
// match only if it points to one player. Multiple teams: keep the team in this game.
function cbbPlayerLogs(focus) {
  const logs = state.cbbGameLogs;
  if (!logs) return [];
  const game0 = cbbGameOf(focus);
  const gameTeams = game0 ? [game0.homeAbbr, game0.awayAbbr] : [];
  const idOf = (g) => cbbExactKey(g.PLAYER) + "|" + g.TEAM;
  let list = logs.exact.get(cbbExactKey(focus.player)) || [];
  // An exact name can be a different player (logs have "John Mobley" at BBU and
  // "John Mobley Jr." at OSU). If that player is not in this game, use the suffix variant who is.
  if (list.length && gameTeams.length && !list.some((g) => gameTeams.includes(g.TEAM))) {
    const inGame = (logs.base.get(projNameKey(focus.player)) || []).filter((g) => gameTeams.includes(g.TEAM));
    if (new Set(inGame.map(idOf)).size === 1) list = inGame;
  }
  if (!list.length) {
    const cand = logs.base.get(projNameKey(focus.player)) || [];
    const ids = new Set(cand.map(idOf));
    if (ids.size === 1) list = cand;
    else if (ids.size > 1) {
      const inGame = cand.filter((g) => gameTeams.includes(g.TEAM));
      if (new Set(inGame.map(idOf)).size === 1) list = inGame;
    }
  }
  const teams = [...new Set(list.map((g) => g.TEAM))];
  if (teams.length > 1) {
    const game = cbbGameOf(focus);
    const hit = game ? teams.find((t) => t === game.homeAbbr || t === game.awayAbbr) : null;
    if (hit) list = list.filter((g) => g.TEAM === hit);
    else {
      const latest = list.slice().sort((a, b) => cbbLogDateKey(b) - cbbLogDateKey(a))[0];
      list = list.filter((g) => g.TEAM === latest.TEAM);
    }
  }
  return list.slice().sort((a, b) => cbbLogDateKey(a) - cbbLogDateKey(b)).filter((g) => (projNum(g.MIN) || 0) > 0);
}

function cbbFeedOf(focus, team) {
  const feed = state.cbbMinFeed;
  if (!feed) return null;
  let list = feed.exact.get(cbbExactKey(focus.player)) || [];
  if (!list.length) {
    const cand = feed.base.get(projNameKey(focus.player)) || [];
    const ids = new Set(cand.map((p) => cbbExactKey(p.name) + "|" + p.team));
    if (ids.size === 1) list = cand;
  }
  if (!list.length) return null;
  if (team) {
    const hit = list.find((p) => p.team === team);
    if (hit) return hit;
    if (list.length > 1) return null;
  }
  return list.length === 1 ? list[0] : null;
}

function cbbSheetProjOf(player, stat) {
  const map = state.cbbSheetProj;
  if (!map || !player || !stat) return null;
  const list = map.get(`${projNameKey(player)}|${nbaProjStatKey(stat)}`);
  if (!list || !list.length) return null;
  // Prefer the standard row, then any row that carries a projection.
  const ordered = list.slice().sort((a, b) => ((b.isStandard ? 1 : 0) - (a.isStandard ? 1 : 0)) || ((b.totalProjection != null ? 1 : 0) - (a.totalProjection != null ? 1 : 0)));
  const pick = (field, positive = true) => {
    for (const r of ordered) {
      const v = r[field];
      if (v == null) continue;
      if (positive && !(v > 0)) continue;
      return v;
    }
    return null;
  };
  const std = ordered.find((r) => r.isStandard && r.line != null);
  return {
    stat: ordered[0].stat,
    standardLine: std ? std.line : null,
    totalProjection: pick("totalProjection"),
    dvpProj: pick("dvpProj"),
    oppDiff: pick("oppDiff", false),
    avgProjected: pick("avgProjected"),
    underdogLine: pick("underdogLine"),
    avgLine: pick("avgLine"),
    truePointLine: pick("truePointLine"),
    minAvg: pick("minAvg"),
  };
}

const CBB_LOG_PARTS = {
  "points": ["PTS"],
  "rebounds": ["REB"],
  "assists": ["AST"],
  "3-pt made": ["3sPM"],
  "steals": ["STL"],
  "blocked shots": ["BLK"],
  "turnovers": ["TOV"],
  "fantasy score": ["FP"],
  "pts+rebs": ["PTS", "REB"],
  "pts+asts": ["PTS", "AST"],
  "rebs+asts": ["REB", "AST"],
  "pts+rebs+asts": ["PTS", "REB", "AST"],
  "blks+stls": ["BLK", "STL"],
};

function cbbStatKey(stat) {
  const k = nbaProjStatKey(stat);
  return CBB_LOG_PARTS[k] ? k : "";
}

function cbbStatValue(g, key) {
  const parts = CBB_LOG_PARTS[key];
  if (!parts) return null;
  let sum = 0;
  for (const p of parts) {
    const v = projNum(g[p]);
    if (v == null) return null;
    sum += v;
  }
  return sum;
}

// Opponent defense factor: what the opponent allows per game to the player's position (G or F)
// for this stat, divided by the league average allowed per game to that position.
// Shrunk toward 1.0 by games / (games + 5), then capped to 0.80 - 1.20.
function cbbDvpFactor(opp, pos, statKey) {
  const logs = state.cbbGameLogs;
  if (!logs || !opp || !statKey) return null;
  const cacheKey = statKey + "|" + (pos || "ALL");
  state.cbbDvpCache = state.cbbDvpCache || new Map();
  let table = state.cbbDvpCache.get(cacheKey);
  if (!table) {
    const byDef = new Map();
    logs.byTeamGame.forEach((players) => {
      const def = cbbOpponentOf(players[0]);
      if (!def) return;
      let sum = 0;
      players.forEach((g) => {
        if (pos && String(g.POS || "").toUpperCase() !== pos) return;
        const v = cbbStatValue(g, statKey);
        if (v == null) return;
        sum += v;
      });
      const rec = byDef.get(def) || { total: 0, games: 0 };
      rec.total += sum;
      rec.games += 1;
      byDef.set(def, rec);
    });
    const avgs = [...byDef.entries()].map(([t, r]) => ({ team: t, avg: r.games ? r.total / r.games : null, games: r.games })).filter((x) => x.avg != null);
    table = { byTeam: new Map(avgs.map((x) => [x.team, x])), league: projMean(avgs.map((x) => x.avg)) };
    state.cbbDvpCache.set(cacheKey, table);
  }
  const hit = table.byTeam.get(opp);
  if (!hit || !(table.league > 0)) return null;
  const raw = hit.avg / table.league;
  const weight = hit.games / (hit.games + 5);
  const shrunk = 1 + (raw - 1) * weight;
  const factor = Math.max(0.8, Math.min(1.2, shrunk));
  const rank = [...table.byTeam.values()].sort((a, b) => b.avg - a.avg).findIndex((x) => x.team === opp) + 1;
  return { opp, pos, raw, factor, allowed: hit.avg, league: table.league, games: hit.games, rank, of: table.byTeam.size };
}

function cbbProjectionData(focus) {
  const line = Number(displayLine(focus) ?? focus.line);
  if (!Number.isFinite(line)) return '<div class="muted">No line on this bet.</div>';
  const statKey = cbbStatKey(focus.stat);
  if (!statKey) {
    return '<div class="muted">No projection data for ' + escapeHtml(focus.stat || "this stat") + '. CBB projections cover the stats in the CBB game logs.</div>';
  }
  const loading = (!state.cbbGameLogs && !state.cbbGameLogsFailed) || (!state.cbbMinFeed && !state.cbbMinFeedFailed);
  const logs = cbbPlayerLogs(focus);
  const team = logs.length ? logs[0].TEAM : "";
  const pos = logs.length ? String(logs[logs.length - 1].POS || "").toUpperCase() : "";
  const vals = logs.map((g) => cbbStatValue(g, statKey)).filter((v) => v != null);
  const mins = logs.map((g) => projNum(g.MIN)).filter((v) => v != null && v > 0);
  const seasonAvg = projMean(vals);
  const l5 = vals.slice(-5);
  const l5Avg = l5.length ? projMean(l5) : null;
  const avgMin = projMean(mins);
  const minTotal = mins.reduce((a, b) => a + b, 0);
  const statTotal = vals.reduce((a, b) => a + b, 0);
  const perMin = minTotal > 0 && vals.length === logs.length ? statTotal / minTotal : null;

  const feed = cbbFeedOf(focus, team);
  const game = cbbGameOf(focus);
  const gameDay = game ? parseWhen(game.time) : parseWhen(focus.commence_time);
  const feedDay = feed?.date ? feed.date : "";
  const gameDayIso = gameDay ? new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(gameDay) : "";
  const feedSameDay = !feedDay || !gameDayIso || feedDay === gameDayIso;
  let projMin = null;
  let projMinSrc = "";
  const feedMin = feed && feedSameDay && feed.minutes != null && feed.minutes > 0 ? feed.minutes : null;
  // A feed value far below the player's own minutes (e.g. 3.0 vs a 28.9 season average) is not usable.
  const feedSuspect = feedMin != null && avgMin != null && avgMin >= 10 && feedMin < 0.4 * avgMin;
  if (feedMin != null && !feedSuspect) {
    projMin = feedMin;
    projMinSrc = "DFS projections feed";
  } else {
    const l5m = mins.slice(-5);
    if (l5m.length) {
      projMin = projMean(l5m);
      projMinSrc = "last " + l5m.length + " games average (" + (feedSuspect ? "feed projection of " + projFmt(feedMin) + " min is far below his average" : "no feed projection") + ")";
    }
  }
  const minutesProj = perMin != null && projMin != null ? perMin * projMin : null;

  let opp = "";
  if (team && game) opp = team === game.homeAbbr ? game.awayAbbr : (team === game.awayAbbr ? game.homeAbbr : "");
  if (!opp && feed && feedSameDay && feed.opp) {
    const dk = { SHU: "HALL", DPU: "DEP", GU: "GTWN", UL: "LOU", STJN: "SJU" };
    opp = dk[feed.opp] || feed.opp;
    if (feed.team && team && feed.team !== team) opp = "";
  }
  const dvp = minutesProj != null && opp ? cbbDvpFactor(opp, ["G", "F"].includes(pos) ? pos : "", statKey) : null;
  const dvpAdj = minutesProj != null && dvp ? minutesProj * dvp.factor : null;

  return { line, statKey, loading, logs, team, pos, vals, mins, seasonAvg, l5, l5Avg, avgMin, minTotal, statTotal, perMin, feed, game, gameDay, feedDay, gameDayIso, feedSameDay, projMin, projMinSrc, feedMin, feedSuspect, minutesProj, opp, dvp, dvpAdj };
}

function renderCbbProjectionsChart(focus) {
  const data = cbbProjectionData(focus);
  if (typeof data === "string") return data;
  const { line, statKey, loading, logs, team, pos, vals, mins, seasonAvg, l5, l5Avg, avgMin, minTotal, statTotal, perMin, feed, game, gameDay, feedDay, gameDayIso, feedSameDay, projMin, projMinSrc, feedMin, feedSuspect, minutesProj, opp, dvp, dvpAdj } = data;
  const sheetRec = cbbSheetProjOf(focus.player, focus.stat);
  const stdLine = sheetRec?.standardLine ?? null;
  const underdogLine = sheetRec?.underdogLine ?? projUnderdogLine(focus);
  const trueAvgLine = sheetRec?.truePointLine ?? sheetRec?.avgLine ?? projFirstField(focus, (r) => projPos(r.true_point));

  const perMinTxt = perMin != null ? perMin.toFixed(3) + " " + focus.stat + " per minute over " + logs.length + " game" + (logs.length === 1 ? "" : "s") + " (" + statTotal + " in " + minTotal + " min)" : "";
  const bars = [
    { label: "DVP Adj", value: dvpAdj, tip: dvp ? "DVP Adj: Minutes Proj " + projFmt(minutesProj) + " × " + dvp.opp + " factor " + dvp.factor.toFixed(2) + " (raw " + dvp.raw.toFixed(2) + ", " + dvp.games + " games, shrunk toward 1.0, capped 0.80-1.20). " + dvp.opp + " allows " + dvp.allowed.toFixed(1) + " " + focus.stat + " per game to " + (dvp.pos || "all") + " players, league avg " + dvp.league.toFixed(1) + "; rank " + dvp.rank + " of " + dvp.of + ", 1 allows the most." : "" },
    { label: "Minutes Proj", value: minutesProj, tip: "Minutes Proj: " + perMinTxt + " × " + projFmt(projMin) + " projected minutes (" + projMinSrc + ")" },
    { label: "Season Avg", value: seasonAvg, tip: "Season average " + focus.stat + " over " + vals.length + " game" + (vals.length === 1 ? "" : "s") + " in the CBB game logs" },
    { label: "L5 Avg", value: l5Avg, tip: "Average " + focus.stat + " over the last " + l5.length + " game" + (l5.length === 1 ? "" : "s") + " in the CBB game logs" },
    ...((seasonAvg == null && l5Avg == null && trueAvgLine != null) ? [{ label: "True Avg", value: trueAvgLine, tip: "True Point Average Line from the CBB PP sheet: " + projFmt(trueAvgLine) }] : []),
    { label: "UD Line", value: underdogLine, tip: "Underdog line: " + projFmt(underdogLine) },
  ].filter((b) => b.value != null && Number.isFinite(Number(b.value)) && Number(b.value) >= 0);

  const hasModel = bars.some((b) => ["DVP Adj", "Minutes Proj", "Season Avg", "L5 Avg"].includes(b.label));
  if (!hasModel) {
    if (loading) return '<div class="muted">Loading CBB projections…</div>';
    return '<div class="muted">No projection data for ' + escapeHtml(focus.player) + " (" + escapeHtml(focus.stat || "this stat") + ").</div>";
  }

  const metaBits = [
    escapeHtml(focus.stat || ""),
    projMin != null ? projMetaBit(projMinSrc.startsWith("last") ? "Proj min (L" + Math.min(5, mins.length) + " avg)" : "Proj min", projFmt(projMin)) : "",
    avgMin != null ? projMetaBit("Avg min", projFmt(avgMin)) : "",
    perMin != null ? projMetaBit("Per min", perMin.toFixed(2)) : "",
    dvp ? projMetaBit("DvP " + escapeHtml(dvp.opp), "×" + dvp.factor.toFixed(2)) : "",
    stdLine != null ? projMetaBit("PP Std Line", stdLine.toFixed(1)) : "",
    projMetaBit("Bet Line", line.toFixed(1)),
  ];
  const notes = [
    "Minutes Proj = season stat per minute × projected minutes" + (projMinSrc.startsWith("last") ? " (" + "projected minutes = average minutes over the last games, " + (feedSuspect ? "the DFS feed projection of " + projFmt(feedMin) + " min is far below his average" : "no DFS projection found") + ")." : " (projected minutes from the CBB DFS projections feed)."),
    dvp ? "DVP Adj = Minutes Proj × " + dvp.opp + "'s factor: what " + dvp.opp + " allows per game to " + (dvp.pos || "all") + " players for this stat ÷ the league average, pulled toward 1.0 for small samples and kept between 0.80 and 1.20." : "",
    "Season Avg and L5 Avg come from the CBB game logs.",
    "Green is above the line. Red is below it.",
  ].filter(Boolean).join(" ");
  return projChartHtml(bars, line, metaBits, notes);
}

// CBB popup header time. Some CBB rows carry a date only ("12/30/2026"), which parses as
// midnight and showed "12:00 AM CT". Use a real tip time from another row of the same game
// or from the CBB odds file; otherwise show the date without a time.
function cbbHasClock(t) {
  const s = String(t || "").trim();
  return /T\d{2}:\d{2}/.test(s) || /\d{1,2}:\d{2}/.test(s);
}

function cbbPopupWhen(focus) {
  const t = focus?.commence_time || "";
  if (cbbHasClock(t)) return fmtWhen(t);
  const game = String(focus?.game || "");
  const home = String(focus?.home_team || "");
  const away = String(focus?.away_team || "");
  const sameGame = (r) => (game && r.game === game) || (home && away && r.home_team === home && r.away_team === away);
  const sib = (state.data?.props || []).find((r) => sportOf(r) === "CBB" && cbbHasClock(r.commence_time) && (sameGame(r) || r.player === focus.player));
  if (sib) return fmtWhen(sib.commence_time);
  const odds = typeof cbbGameOf === "function" ? cbbGameOf(focus) : null;
  if (odds && cbbHasClock(odds.time)) return fmtWhen(odds.time);
  const day = cbbDateKey(t);
  if (!day) return "";
  const d = new Date(Date.UTC(Math.floor(day / 10000), Math.floor(day / 100) % 100 - 1, day % 100, 12));
  return d.toLocaleDateString("en-US", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric" });
}

function renderSportProjectionsPane(focus) {
  const sport = sportOf(focus);
  if (sport === "NBA") return renderProjectionsChart(focus) + onOffHtml(focus);
  if (sport === "NFL") return renderNflProjectionsChart(focus);
  if (sport === "CBB") return renderCbbProjectionsChart(focus);
  return `<div class="muted">Projections are available for NBA, NFL and CBB only.</div>`;
}

function ensureProjTabData(focus) {
  const sport = sportOf(focus);
  if (sport === "NFL") loadNflSnapFeed();
  if (sport === "CBB") {
    loadCbbSheetProj();
    loadCbbGameLogs();
    loadCbbMinutesFeed();
    loadCbbOddsTeams();
  }
}

function renderSplitChart(focus, recs, mode) {
  recs = orderedLogs(recs);
  if (!recs.length || !focus?.stat) return "";
  const splits = splitStats(recs, focus.stat, focus.line, focus.side);
  if (!splits) return "";
  const full = mode === "full";
  const oppSplit = vsOppSplit(recs, focus.stat, focus.line, focus.side, upcomingOpp(focus));
  const ln = focus.line == null ? null : Number(focus.line);
  const lhRange = state.logHist?.range || "l20";
  const all = lhRange === "season" || lhRange === "both" ? recs : recs.slice(-20);
  const barsSrc = full ? all : all.slice(-5);
  const bars = barsSrc.slice().reverse().map((g) => {
    const v = logValue(g, focus.stat);
    let cls = "void";
    if (v == null || ln == null) cls = "void";
    else if (v === ln) cls = "push";
    else if (v > ln) cls = "over";
    else cls = "under";
    return { g, v, cls, lab: logBarLabel(g) };
  });
  const maxV = Math.max(...bars.map((b) => Number(b.v) || 0), ln || 0, 1);
  const trackH = 128;
  const linePx = ln == null ? 0 : Math.max(2, Math.min(trackH - 2, Math.round((ln / maxV) * trackH)));
  const card = (title, s, extra) => {
    if (!s || !s.n) return `<div class="hit-card empty"><span>${escapeHtml(title)}</span><b>—</b><em>${escapeHtml(extra || "No games")}</em></div>`;
    return `<div class="hit-card">
      <span>${escapeHtml(title)}</span>
      <b class="${s.hit == null ? "" : pctClass(s.hit)}">${s.hit == null ? "—" : `${s.hit}%`}</b>
      <em>${s.n} game${s.n === 1 ? "" : "s"}${s.avg != null ? ` · avg ${s.avg}` : ""}${s.pushes ? ` · ${s.pushes} push` : ""}</em>
    </div>`;
  };
  const barHtml = bars.length ? `<div class="chart-row">
    <div class="log-bars" style="--slots:${Math.max(bars.length, 1)}">
      ${bars.map((b) => {
        const hPx = b.v == null ? 4 : Math.max(8, Math.round((Number(b.v) / maxV) * trackH));
        return `<div class="log-col" title="${escapeHtml(b.lab)} vs ${escapeHtml(b.g.opp || "")}: ${b.v ?? "—"}">
          <div class="log-val ${b.cls}">${b.v == null ? "—" : b.v}</div>
          <div class="log-track">
            ${ln != null ? `<i class="log-line" style="bottom:${linePx}px"></i>` : ""}
            <b class="log-bar ${b.cls}" style="height:${hPx}px"></b>
          </div>
          <div class="log-lab">${escapeHtml(b.lab)}</div>
          <div class="log-opp">${escapeHtml(b.g.opp || "")}</div>
        </div>`;
      }).join("")}
    </div>
  </div>` : "";
  const note = `<div class="split-note">Green is over the line. Red is under it. Gray is a push. Left bar is the most recent game.</div>`;
  if (mode === "splits") {
    const season = splits.all?.n ? splits.all : null;
    return `<h4 class="popup-h">Season, home, away</h4>
      <div class="hit-grid">
        ${card(season ? `${logHistCardLabel()} (${season.n})` : "Season", season)}
        ${card("Home", splits.home)}
        ${card("Away", splits.away)}
        ${oppSplit ? card(oppSplit.label, oppSplit) : card("vs opponent", null, "No prior meeting in these logs")}
      </div>`;
  }
  if (!full) {
    return `<h4 class="popup-h">Last 5 vs ${escapeHtml(focus.side || "")} ${focus.line ?? ""} ${escapeHtml(focus.stat || "")}</h4>
      ${note}
      ${barHtml}`;
  }
  const season = splits.all?.n ? splits.all : null;
  const showAll = !!state.popupChartAll;
  const limited = showAll ? bars : bars.slice(0, 5);
  const limitedHtml = limited.length ? `<div class="chart-row">
    <div class="log-bars" style="--slots:${Math.max(limited.length, 1)}">
      ${limited.map((b) => {
        const hPx = b.v == null ? 4 : Math.max(8, Math.round((Number(b.v) / maxV) * trackH));
        return `<div class="log-col" title="${escapeHtml(b.lab)} vs ${escapeHtml(b.g.opp || "")}: ${b.v ?? "—"}">
          <div class="log-val ${b.cls}">${b.v == null ? "—" : b.v}</div>
          <div class="log-track">
            ${ln != null ? `<i class="log-line" style="bottom:${linePx}px"></i>` : ""}
            <b class="log-bar ${b.cls}" style="height:${hPx}px"></b>
          </div>
          <div class="log-lab">${escapeHtml(b.lab)}</div>
          <div class="log-opp">${escapeHtml(b.g.opp || "")}</div>
        </div>`;
      }).join("")}
    </div>
  </div>` : "";
  return `<h4 class="popup-h">${showAll ? "Every game" : "Last 5 games"}</h4>
    ${note}
    ${limitedHtml}
    ${all.length > 5 ? `<button type="button" class="book-pick" data-chart-more="${showAll ? "less" : "more"}" style="margin-top:8px">${showAll ? "Show last 5" : "Show more games"}</button>` : ""}
    <h4 class="popup-h" style="margin-top:14px">Season, home, away</h4>
    <button type="button" class="splits-toggle">Show splits</button>
    <div class="hit-grid">
      ${card(season ? `${logHistCardLabel()} (${season.n})` : "Season", season)}
      ${card("Home", splits.home)}
      ${card("Away", splits.away)}
      ${oppSplit ? card(oppSplit.label, oppSplit) : card("vs opponent", null, "No prior meeting in these logs")}
    </div>`;
}

function bookMark(book, size) {
  const cls = size === "sm" ? "book-logo sm" : "book-logo";
  const tile = book.tile ? ` style="background:${book.tile}"` : "";
  if (book.logo) {
    return `<img class="${cls}"${tile} src="${book.logo}" alt="${escapeHtml(book.label)}" title="${escapeHtml(book.name)}" referrerpolicy="no-referrer" loading="lazy" onerror="this.classList.add('hide');this.nextElementSibling?.classList.remove('hide');" /><span class="book-mark ${size === "sm" ? "sm" : ""} hide" style="--c:${book.color}">${escapeHtml(book.label)}</span>`;
  }
  return `<span class="book-mark ${size === "sm" ? "sm" : ""}" style="--c:${book.color}" title="${escapeHtml(book.name)}">${escapeHtml(book.label)}</span>`;
}

function kalshiKind(stat) {
  const s = String(stat || "").toLowerCase().trim();
  if (!s || /fantasy/.test(s)) return null;
  if (/\b(q[1-4]|[1-4]q|1st\s*q|first\s*quarter|1h|2h|first\s*half|1st\s*half|half)\b/.test(s)) {
    if (/point|pts/.test(s)) return "pts_period";
    if (/rebound|reb/.test(s)) return "reb_period";
    if (/assist|ast/.test(s)) return "ast_period";
    return "period_other";
  }
  if (/\blongest\b/.test(s)) return "longest";
  if (/\b(interception|ints?)\b/.test(s)) return "pass_int";
  if (/\b(1st|first)\b/.test(s) && /td|touchdown/.test(s)) return "first_td";
  if (/\blast\b/.test(s) && /td|touchdown/.test(s)) return "last_td";
  if (/pass/.test(s) && /rush/.test(s) && /rec/.test(s)) return "pass_rush_rec_yds";
  if (/pass/.test(s) && /rush/.test(s)) return "pass_rush_yds";
  if (/scrimmage|rush\s*(?:\+|&|and|\s)\s*rec/.test(s)) return "rush_rec_yds";
  if (/pass/.test(s) && /yard/.test(s)) return "pass_yds";
  if (/pass/.test(s) && /td|touch/.test(s)) return "pass_td";
  if (/pass/.test(s) && /att/.test(s)) return "pass_att";
  if (/pass/.test(s) && /comp/.test(s)) return "pass_comp";
  if (/rush/.test(s) && /yard/.test(s)) return "rush_yds";
  if (/rush/.test(s) && /att|carry/.test(s)) return "rush_att";
  if (/rec/.test(s) && /yard/.test(s)) return "rec_yds";
  if (/^receptions?$|^recs?$/.test(s)) return "rec";
  if (/anytime/.test(s) && /td|touchdown/.test(s)) return "td";
  if (/sack/.test(s)) return "sacks";
  if (/tackle/.test(s)) return "tackles";
  if (/touchdown|^tds?$/.test(s)) return "td";
  if (/pts\+rebs\+asts|points\+rebounds\+assists|points,\s*rebounds,\s*and\s*assists|\bpra\b/.test(s)) return "pra";
  if (/pts\+rebs|points\+rebounds|\bpr\b/.test(s)) return "pr";
  if (/pts\+asts|points\+assists|\bpa\b/.test(s)) return "pa";
  if (/rebs\+asts|rebounds\+assists|\bra\b/.test(s)) return "ra";
  if (/stock|blks?\+stls?|steals?\+blocks?|blocks?\+steals?/.test(s)) return "stocks";
  if (/\+/.test(s)) return null;
  if (/3|three/.test(s)) return "threes";
  if (/steal/.test(s)) return "stl";
  if (/block/.test(s)) return "blk";
  if (/rebound/.test(s)) return "reb";
  if (/assist/.test(s)) return "ast";
  if (/point/.test(s)) return "pts";
  return null;
}

function centsToAmerican(cents) {
  const p = Number(cents) / 100;
  if (!(p > 0.01 && p < 0.99)) return null;
  if (p >= 0.5) return Math.round(-100 * p / (1 - p));
  return Math.round(100 * (1 - p) / p);
}

// Implied American odds for an exchange contract price in cents (58.5¢ -> -141, 39¢ -> +156).
function centsImpliedAmerican(cents) {
  if (cents == null || cents === "") return null;
  const p = Number(cents) / 100;
  if (!Number.isFinite(p) || !(p > 0 && p < 1)) return null;
  return p >= 0.5 ? -Math.round((p / (1 - p)) * 100) : Math.round(((1 - p) / p) * 100);
}
function centsWithAmerican(cents, digits) {
  if (cents == null || cents === "" || !Number.isFinite(Number(cents))) return "—";
  const txt = (digits != null ? Number(cents).toFixed(digits) : String(cents)) + "¢";
  const amer = centsImpliedAmerican(cents);
  return amer == null ? txt : `${txt} <span class="px-amer">(${american(amer)})</span>`;
}

function kalshiThreshold(title) {
  const t = String(title || "");
  const plus = t.match(/(\d+(?:\.\d+)?)\s*\+/);
  if (plus) return Number(plus[1]);
  const n = t.match(/(\d+(?:\.\d+)?)/);
  return n ? Number(n[1]) : null;
}

function kalshiOffer(row) {
  if (state.view !== "kalshi" && !state.booksOn.has("kalshi")) return null;
  const player = nameKey(row.player);
  const last = player.split(" ").pop();
  const list = state.kalshiByFull?.get(player)
    || ((last && (state.kalshiByLast?.get(last) || []).length === 1) ? state.kalshiByLast.get(last) : [])
    || [];
  if (!list.length || !row?.player) return null;
  const kind = kalshiKind(row.stat);
  if (!kind) return null;
  const line = Number(row.line);
  if (!Number.isFinite(line)) return null;
  const under = ["under", "no"].includes(String(row.side || "").toLowerCase());
  const contractLineOf = (title) => {
    const s = String(title || "");
    const n = kalshiThreshold(s);
    if (!Number.isFinite(n)) return null;
    return /\d\s*\+/.test(s) ? n - 0.5 : n;
  };
  const hits = list.filter((m) => {
    const t = nameKey(`${m.title || ""} ${m.subtitle || ""}`);
    if (!(t.includes(player) || (last && last.length > 3 && t.includes(last)))) return false;
    const mk = m.kind || kalshiKind(m.title);
    if (!mk || mk !== kind) return false;
    const cl = contractLineOf(m.title);
    if (cl == null || Math.abs(cl - line) > 0.05) return false;
    return true;
  });
  if (!hits.length) return null;
  hits.sort((a, b) => (b.dollar || 0) - (a.dollar || 0));
  const m = hits[0];
  let cents = m.implied;
  if (under && cents != null) cents = +(100 - cents).toFixed(1);
  const pool = hits.reduce((s, x) => s + (x.dollar || 0), 0);
  return {
    line: kalshiThreshold(m.title),
    price: centsToAmerican(cents),
    cents,
    dollar: m.dollar,
    vol_pct: volShare(m.dollar, pool || m.event_dollar),
    title: m.title,
    ticker: m.ticker || "",
    event: m.event || "",
    yes_bid: m.yes_bid,
    yes_ask: m.yes_ask,
    oi: m.oi,
    url: kalshiMarketUrl(m),
  };
}

const EXCHANGE_SITE_URLS = {
  kalshi: "https://kalshi.com/sports",
  polymarket: "https://polymarket.com/sports",
  novig: "https://www.novig.us/",
  prophetx: "https://www.prophetx.co/",
};

function kalshiMarketUrl(m) {
  if (!m) return EXCHANGE_SITE_URLS.kalshi;
  const ev = String(m.event || "").trim().toLowerCase();
  const tk = String(m.ticker || "").trim().toLowerCase();
  const series = (ev || tk).split("-")[0];
  if (series && ev) return `https://kalshi.com/markets/${encodeURIComponent(series)}/${encodeURIComponent(ev)}`;
  if (series) return `https://kalshi.com/markets/${encodeURIComponent(series)}`;
  return EXCHANGE_SITE_URLS.kalshi;
}

function polymarketUrl(m) {
  if (!m) return EXCHANGE_SITE_URLS.polymarket;
  if (m.url && /^https?:\/\//i.test(m.url)) return m.url;
  const slug = String(m.event_slug || m.event || "").trim();
  return slug ? `https://polymarket.com/event/${encodeURIComponent(slug)}` : EXCHANGE_SITE_URLS.polymarket;
}

// Executable-ask Kalshi quote specifically for Arbitrage (never midpoint, rejects wide spreads & dead markets)
function kalshiArbOffer(row) {
  const player = nameKey(row?.player);
  const last = player.split(" ").pop();
  const list = state.kalshiByFull?.get(player)
    || ((last && (state.kalshiByLast?.get(last) || []).length === 1) ? state.kalshiByLast.get(last) : [])
    || [];
  if (!list.length || !row?.player) return null;
  const kind = kalshiKind(row.stat);
  if (!kind) return null;
  const line = Number(row.line);
  if (!Number.isFinite(line)) return null;
  const under = ["under", "no"].includes(String(row.side || "").toLowerCase());
  const contractLineOf = (title) => {
    const s = String(title || "");
    const n = kalshiThreshold(s);
    if (!Number.isFinite(n)) return null;
    return /\d\s*\+/.test(s) ? n - 0.5 : n;
  };
  const hits = list.filter((m) => {
    const t = nameKey(`${m.title || ""} ${m.subtitle || ""}`);
    if (!(t.includes(player) || (last && last.length > 3 && t.includes(last)))) return false;
    const mk = m.kind || kalshiKind(m.title);
    if (!mk || mk !== kind) return false;
    const cl = contractLineOf(m.title);
    if (cl == null || Math.abs(cl - line) > 0.01) return false;
    // Liquidity / volume hygiene
    if ((Number(m.dollar) || 0) < 50 && (Number(m.oi) || 0) < 50) return false;
    // Bid-ask spread hygiene
    const bid = m.yes_bid != null ? Number(m.yes_bid) : null;
    const ask = m.yes_ask != null ? Number(m.yes_ask) : null;
    if (bid != null && ask != null && (ask - bid) > 0.15) return false;
    // Executable ask must exist
    const execAsk = under ? (bid != null ? +(1 - bid).toFixed(4) : null) : ask;
    if (execAsk == null || !(execAsk >= 0.02 && execAsk <= 0.98)) return false;
    return true;
  });
  if (!hits.length) return null;
  hits.sort((a, b) => (Number(b.dollar) || 0) - (Number(a.dollar) || 0));
  const m = hits[0];
  const execAsk = under ? +(1 - Number(m.yes_bid)).toFixed(4) : Number(m.yes_ask);
  const cents = +(execAsk * 100).toFixed(1);
  return {
    line,
    price: centsToAmerican(cents),
    cents,
    dollar: Number(m.dollar || 0),
    ticker: m.ticker || "",
    event: m.event || "",
    url: kalshiMarketUrl(m),
    title: m.title || "",
  };
}

function polymarketMatch(row) {
  if (!row || !state.pmByFull || !state.pmByFull.size) return null;
  const player = nameKey(row.player);
  const kind = kalshiKind(row.stat);
  const line = Number(displayLine(row) ?? row.line);
  if (!player || !kind || !Number.isFinite(line)) return null;
  const last = player.split(" ").pop();
  const list = state.pmByFull.get(player)
    || ((last && (state.pmByLast?.get(last) || []).length === 1) ? state.pmByLast.get(last) : [])
    || [];
  if (!list.length) return null;
  const statHits = list.filter((m) => (m.kind || kalshiKind(m.title)) === kind);
  if (!statHits.length) return null;
  const exact = statHits.filter((m) => {
    const ml = m.line != null ? Number(m.line) : kalshiThreshold(m.title);
    return Number.isFinite(ml) && Math.abs(ml - line) <= 0.05;
  });
  const pool = exact.length ? exact : statHits;
  pool.sort((a, b) => (Number(b.dollar) || 0) - (Number(a.dollar) || 0) || (Number(b.liquidity) || 0) - (Number(a.liquidity) || 0));
  return { market: pool[0], exact: exact.length > 0, statHits };
}

const _pmVolCache = new Map();
let _pmVolStamp = -1;

function rowPolymarketVol(row) {
  if (!row || !state.pmByFull || !state.pmByFull.size) return null;
  const stamp = state.pmIndexStamp || 0;
  if (stamp !== _pmVolStamp) {
    _pmVolCache.clear();
    _pmVolStamp = stamp;
  }
  const line = Number(displayLine(row) ?? row.line);
  const player = nameKey(row.player);
  const kind = kalshiKind(row.stat);
  if (!player || !kind || !Number.isFinite(line)) return null;
  const cKey = `${player}|${kind}|${line.toFixed(2)}`;
  if (_pmVolCache.has(cKey)) return _pmVolCache.get(cKey);
  const hit = polymarketMatch(row);
  if (!hit) { _pmVolCache.set(cKey, null); return null; }
  const { market: m, exact, statHits } = hit;
  const pool = statHits.reduce((s, x) => s + (Number(x.dollar) || 0), 0);
  const dollar = exact ? Number(m.dollar || 0) : pool;
  if (!(dollar > 0)) { _pmVolCache.set(cKey, null); return null; }
  const res = {
    dollar,
    dollar_24h: exact ? Number(m.dollar_24h || 0) : statHits.reduce((s, x) => s + (Number(x.dollar_24h) || 0), 0),
    liquidity: Number(m.liquidity || 0),
    vol_pct: exact ? volShare(dollar, pool || m.event_dollar) : null,
    exact,
    title: m.title || "",
    slug: m.slug || "",
    url: polymarketUrl(m),
    source: "polymarket",
  };
  _pmVolCache.set(cKey, res);
  return res;
}

function rowExchangeVol(row) {
  const k = rowKalshiVol(row);
  const pm = rowPolymarketVol(row);
  const kd = Number(k?.dollar || 0);
  const pd = Number(pm?.dollar || 0);
  if (kd > 0 && pd > 0) {
    return {
      dollar: +(kd + pd).toFixed(2),
      kalshi: k,
      polymarket: pm,
      source: "both",
      vol_pct: k.vol_pct ?? pm.vol_pct,
      url: kd >= pd ? k.url : pm.url,
    };
  }
  if (kd > 0) return { ...k, kalshi: k, polymarket: null, source: "kalshi" };
  if (pd > 0) return { ...pm, kalshi: null, polymarket: pm, source: "polymarket" };
  return null;
}

function exchangeCopyText(row, bookKey, side, price) {
  const name = BOOK_BY_KEY[bookKey]?.name || bookKey;
  const ln = row?.line != null ? row.line : "";
  const px = price != null ? ` @ ${american(price)}` : "";
  return `${row?.player || ""} ${row?.stat || ""} ${side || row?.side || ""} ${ln}${px} (${name})`.replace(/\s+/g, " ").trim();
}

function copyBetText(text, btn) {
  if (!text) return;
  const done = () => {
    if (btn) {
      const prev = btn.dataset.origLabel || btn.textContent;
      btn.dataset.origLabel = prev;
      btn.textContent = "Copied ✓";
      btn.classList.add("copied");
      clearTimeout(btn._cpTimer);
      btn._cpTimer = setTimeout(() => {
        btn.textContent = prev;
        btn.classList.remove("copied");
      }, 1500);
    }
    if (typeof toast === "function") toast(`Copied: ${text}`);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        done();
      } catch (_) {}
    });
  } else {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      done();
    } catch (_) {}
  }
}

function exchangeLegActionsHtml(row, bookKey, side, price, meta = {}) {
  if (bookKey === "kalshi") {
    const url = meta.url || EXCHANGE_SITE_URLS.kalshi;
    return `<a class="ex-mini-btn" href="${escapeHtml(url)}" target="_blank" rel="noopener" title="Open Kalshi market">Kalshi ↗</a>`;
  }
  if (bookKey === "polymarket") {
    const url = meta.url || EXCHANGE_SITE_URLS.polymarket;
    return `<a class="ex-mini-btn" href="${escapeHtml(url)}" target="_blank" rel="noopener" title="Open Polymarket event">PM ↗</a>`;
  }
  if (bookKey === "novig" || bookKey === "prophetx") {
    const cp = exchangeCopyText(row, bookKey, side, price);
    const url = EXCHANGE_SITE_URLS[bookKey];
    const lbl = bookKey === "novig" ? "Novig" : "ProphetX";
    return `<button type="button" class="ex-mini-btn copy-bet-btn" data-copy="${escapeHtml(cp)}" title="Copy bet details for ${lbl}">Copy</button><a class="ex-mini-btn" href="${escapeHtml(url)}" target="_blank" rel="noopener" title="Open ${lbl}">${lbl} ↗</a>`;
  }
  return "";
}

const _kalshiVolCache = new Map();
let _kalshiVolStamp = -1;

function rowKalshiVol(row) {
  if (!row || !state.kalshiByFull || !state.kalshiByFull.size) return null;
  const stamp = state.kalshiIndexStamp || 0;
  if (stamp !== _kalshiVolStamp) {
    _kalshiVolCache.clear();
    _kalshiVolStamp = stamp;
  }
  const line = Number(displayLine(row) ?? row.line);
  const player = nameKey(row.player);
  const kind = kalshiKind(row.stat);
  if (!player || !kind || !Number.isFinite(line)) return null;
  const cKey = `${player}|${kind}|${line.toFixed(2)}`;
  if (_kalshiVolCache.has(cKey)) return _kalshiVolCache.get(cKey);
  const last = player.split(" ").pop();
  const list = state.kalshiByFull.get(player)
    || ((last && (state.kalshiByLast?.get(last) || []).length === 1) ? state.kalshiByLast.get(last) : [])
    || [];
  if (!list.length) {
    _kalshiVolCache.set(cKey, null);
    return null;
  }
  const statHits = list.filter((m) => {
    const mk = m.kind || kalshiKind(m.title);
    return mk === kind && Number(m.dollar || 0) > 0;
  });
  if (!statHits.length) {
    _kalshiVolCache.set(cKey, null);
    return null;
  }
  const exactHits = statHits.filter((m) => {
    const cl = kalshiThreshold(m.title);
    return cl != null && Math.abs(cl - line) <= 0.05;
  });
  const pool = statHits.reduce((s, x) => s + (Number(x.dollar) || 0), 0);
  if (exactHits.length) {
    exactHits.sort((a, b) => (b.dollar || 0) - (a.dollar || 0));
    const m = exactHits[0];
    const dollar = Number(m.dollar || 0);
    const res = {
      dollar,
      dollar_24h: Number(m.dollar_24h || 0),
      oi: Number(m.oi || 0),
      vol_pct: volShare(dollar, pool || m.event_dollar),
      exact: true,
      count: exactHits.length,
      title: m.title || "",
      ticker: m.ticker || "",
      event: m.event || "",
      url: kalshiMarketUrl(m),
    };
    _kalshiVolCache.set(cKey, res);
    return res;
  }
  statHits.sort((a, b) => (b.dollar || 0) - (a.dollar || 0));
  const m = statHits[0];
  const res = {
    dollar: pool,
    dollar_24h: statHits.reduce((s, x) => s + (Number(x.dollar_24h) || 0), 0),
    oi: statHits.reduce((s, x) => s + (Number(x.oi) || 0), 0),
    vol_pct: null,
    exact: false,
    count: statHits.length,
    title: m.title || "",
    ticker: m.ticker || "",
    event: m.event || "",
    url: kalshiMarketUrl(m),
  };
  _kalshiVolCache.set(cKey, res);
  return res;
}

function volTier(dollar, bucket) {
  const n = Number(dollar || 0);
  if (!Number.isFinite(n) || n <= 0) return null;
  if (bucket === "game") {
    if (n >= 25000) return "hot";
    if (n >= 2500) return "mid";
    return "low";
  }
  if (n >= 500) return "hot";
  if (n >= 50) return "mid";
  return "low";
}

function volBadgeHtml(dollar, opts = {}) {
  const n = Number(dollar || 0);
  if (!Number.isFinite(n) || n <= 0) return `<span class="muted">—</span>`;
  const tier = volTier(n, opts.bucket);
  const label = moneyShort(n) || ("$" + Math.round(n));
  const tierTxt = tier === "hot" ? "High" : tier === "mid" ? "Active" : "Light";
  const pctPart = opts.pct != null && opts.pct > 0 ? `<small>${opts.pct}%</small>` : "";
  const tierTag = tier === "hot" ? `<span class="vol-dot" aria-hidden="true"></span>` : "";
  const src = opts.source || "";
  const srcTag = src === "polymarket"
    ? `<span class="vol-src-tag pm">PM</span>`
    : src === "both"
      ? `<span class="vol-src-tag both">K+PM</span>`
      : src === "kalshi"
        ? `<span class="vol-src-tag kal">KAL</span>`
        : "";
  const srcName = src === "polymarket" ? "Polymarket" : src === "both" ? "Kalshi + Polymarket" : "Kalshi";
  let breakdown = "";
  if (src === "both" && opts.kalshi?.dollar && opts.polymarket?.dollar) {
    breakdown = ` (Kalshi ${moneyShort(opts.kalshi.dollar)} + Polymarket ${moneyShort(opts.polymarket.dollar)})`;
  }
  const tip = `${srcName} ${tierTxt} volume: ${label}${breakdown}${opts.pct != null ? ` (${opts.pct}% of market)` : ""}`;
  return `<span class="vol-badge ${tier}" title="${escapeHtml(tip)}">${srcTag}${tierTag}${escapeHtml(label)}${pctPart}</span>`;
}

function confidenceCueHtml(row, { edge, sig, kv } = {}) {
  const e = Number(edge);
  const d = Number(kv?.dollar || 0);
  if (Number.isFinite(e) && e >= 1.5 && d >= 500) {
    return `<span class="conf-cue hi" title="High Kalshi liquidity (${escapeHtml(moneyShort(d))}) + strong +${e.toFixed(1)} edge">High Vol +EV</span>`;
  }
  if (sig && d >= 50) {
    return `<span class="conf-cue" title="All signals agree with active Kalshi volume (${escapeHtml(moneyShort(d))})">Vol Confirmed</span>`;
  }
  return "";
}

function yesNoMarket(stat) {
  return /anytime|1st td|first td|first goal|double-double|triple-double|to score/i.test(String(stat || ""));
}

function samePropStat(a, b) {
  const x = normName(a);
  const y = normName(b);
  if (x === y) return true;
  const td = (s) => /anytime/.test(s) && /td|touchdown/.test(s);
  return td(x) && td(y);
}

function boardLine(stat, bookLine, rowLine) {
  const raw = bookLine != null && bookLine !== "" ? bookLine : rowLine;
  const n = Number(raw);
  if (raw != null && raw !== "" && Number.isFinite(n)) return n;
  if (yesNoMarket(stat)) return 0.5;
  return null;
}

function siblingBooksIdx() {
  const pool = state.liveProps || state.data?.props || [];
  if (state._sibIdx && state._sibSrc === pool) return state._sibIdx;
  const byPlayerSide = new Map();
  for (let i = 0; i < pool.length; i++) {
    const m = pool[i];
    if (!m || !m.books || !Object.keys(m.books).length) continue;
    const k = normName(m.player) + "|" + (m.side || "");
    let arr = byPlayerSide.get(k);
    if (!arr) { arr = []; byPlayerSide.set(k, arr); }
    arr.push(m);
  }
  state._sibIdx = byPlayerSide;
  state._sibSrc = pool;
  return byPlayerSide;
}

function siblingBooks(row) {
  if (row?.books && Object.keys(row.books).length) return row.books;
  const key = normName(row?.player);
  const side = row?.side;
  let line = Number(row?.line);
  if (!Number.isFinite(line) && yesNoMarket(row?.stat)) line = 0.5;
  if (!key || !Number.isFinite(line)) return row?.books || {};
  const list = siblingBooksIdx().get(key + "|" + (side || "")) || [];
  const hit = list.find((m) => {
    if (!m || m === row) return false;
    if (!samePropStat(m.stat, row.stat)) return false;
    const ml = boardLine(m.stat, m.line, m.line);
    return ml != null && Math.abs(ml - line) <= 0.51;
  });
  return hit?.books || row?.books || {};
}

function bookOffer(row, key) {
  if (key === "kalshi") return kalshiOffer(row);
  const meta = BOOK_BY_KEY[key];
  if (meta?.dfs) {
    const dfsMap = mergeBooks(row.dfs);
    const src = dfsMap[key] || row.dfs?.[key] || null;
    if (src) {
      if (key === "prizepicks") return { ...src, price: -117 };
      return src;
    }
  }
  const books = mergeBooks(siblingBooks(row));
  return books[key] || row.books?.[key] || null;
}

function isYesNoLongshot(r) {
  const line = Number(r.dfs?.underdog?.line ?? r.books?.prophetx?.line ?? r.books?.novig?.line ?? r.line);
  if (line !== 0.5 && line !== 0) return false;
  return /home run|stolen|touchdown|^hr$|hits|goals?(?!ie)/i.test(String(r.stat || ""));
}

function isStandardUd(r) {
  const u = r.dfs?.underdog;
  if (!u || u.line == null) return false;
  if (postedLineNumber(u.line) == null) return false;
  if (u.source !== "filter") return false;
  if (r.is_alternate) return false;
  if (isYesNoLongshot(r)) return false;
  const nv = bookNoVig(r);
  if (nv != null && (nv < 42 || nv > 58)) return false;
  return true;
}

function isStandardExchange(r, key) {
  const b = mergeBooks(r.books)?.[key] || r.books?.[key];
  if (!b || b.price == null) return false;
  const px = Number(b.price);
  if (!Number.isFinite(px) || Math.abs(px) < 100 || Math.abs(px) >= 2500) return false;
  const ip = bookImplied(px);
  if (ip == null || ip <= 2 || ip >= 98) return false;
  if (isYesNoLongshot(r) && Math.abs(px) >= 180) return false;
  return true;
}

function pickemQuote(row, key) {
  const b = bookOffer(row, key);
  if (!b || b.price == null) return null;
  const px = Number(b.price);
  if (!Number.isFinite(px) || Math.abs(px) < 100 || Math.abs(px) >= 2500) return null;
  const ip = bookImplied(px);
  if (ip == null || ip <= 2 || ip >= 98) return null;
  return b;
}

function isHalfLine(n) {
  const x = Number(n);
  return Number.isFinite(x) && Math.abs((x * 2) % 2 - 1) < 0.05;
}

function leanSide(row, oppIndex) {
  if (state.view !== "pp" && state.view !== "ev") return row;
  if (!isHalfLine(row.line)) return row;
  const p = row.pct_to_hit;
  if (p == null || p >= 50) return row;
  const newSide = row.side === "Under" ? "Over" : "Under";
  if (oppIndex) {
    const oppKey = `${normName(row.player)}|${normName(row.stat)}|${row.line}|${gameKeyOf(row)}|${newSide}`;
    if (oppIndex.has(oppKey)) return null;
  }
  return {
    ...row,
    side: newSide,
    pct_to_hit: +(100 - p).toFixed(1),
    flipped_from: row.side,
    flipped_books_count: sportsbookCount(row),
    books: {},
  };
}

function applyFilters(rows) {
  const game = $("game").value;
  const team = $("team")?.value || "";
  const stat = $("stat").value;
  const side = $("side").value;
  const tier = $("tier").value;
  const minPct = Number($("minPct").value || 0);
  const q = $("q").value.trim().toLowerCase();
  const be = breakEven();

  let oppIndex = null;
  if (state.view === "pp" || state.view === "ev") {
    oppIndex = new Set();
    rows.forEach((r) => {
      if (r && r.line != null && r.side) oppIndex.add(`${normName(r.player)}|${normName(r.stat)}|${r.line}|${gameKeyOf(r)}|${r.side}`);
    });
  }
  return rows.map((r) => leanSide(r, oppIndex)).filter((r) => {
    if (!r) return false;
    if (state.view === "pp" && (!r.dfs?.prizepicks || ppLineMismatch(r))) return false;
    if (state.view === "ud" && !isStandardUd(r)) return false;
    if (state.view === "pick6" && !r.dfs?.pick6) return false;
    if (state.view === "prophetx" && !isStandardExchange(r, "prophetx")) return false;
    if (state.view === "novig" && !isStandardExchange(r, "novig")) return false;
    if (state.view === "kalshi" && !kalshiOffer(r)) return false;
    if (state.view === "polymarket" && !isStandardExchange(r, "polymarket")) return false;
    if (state.view === "dabble" && !pickemQuote(r, "dabble")) return false;
    if (state.view === "betr" && !pickemQuote(r, "betr")) return false;
    if (state.view === "ev") {
      if (!hasAnyDfs(r) || ppLineMismatch(r)) return false;
      if (!isFantasyStat(r.stat) && !dfsOfferAtRowLine(r)) return false;
      const p = hitPct(r);
      if (p == null || p < be) return false;
    }
    if (state.view === "pp" || state.view === "ud" || state.view === "pick6" || state.view === "ev") {
      if (tier === "standard" && r.pp_tier && r.pp_tier !== "Standard") return false;
      if (tier === "standard" && r.is_alternate && !isFantasyStat(r.stat)) return false;
      if (tier === "demon" && r.pp_tier !== "Demon") return false;
      if (tier === "goblin" && r.pp_tier !== "Goblin") return false;
      if (tier === "alternate" && r.pp_tier !== "Alternate" && !r.is_alternate) return false;
    }
    if (hasStarted(r.commence_time)) return false;
    if (!matchesWhen(r.commence_time)) return false;
    if (!q && state.minBooks && !isFantasyStat(r.stat) && !["dabble", "betr"].includes(state.view) && sportsbookCount(r) < 2) return false;
    if (team && !rowHasTeam(r, team)) return false;
    if (game && gameKeyOf(r) !== game && r.game !== game) return false;
    if (stat && r.stat !== stat) return false;
    if (side === "ou" && r.side !== "Over" && r.side !== "Under") return false;
    if (side && side !== "ou" && side !== "all" && r.side !== side) return false;
    if (!q && isPricedView()) {
      const edge = rowEdge(r);
      const pack = fairQuotes(r, state.view);
      const min = Number($("minPct")?.value || 0);
      const pickem = state.view === "dabble" || state.view === "betr";
      if (edge == null && !pickem && !pack.split) return false;
      if (edge != null && edge < min) return false;
    }
    if (!q && !isPricedView()) {
      const hp = hitPct(r);
      if (minPct > 0 && hp == null) return false;
      if (hp != null && hp < minPct) return false;
    }
    if (!boardSignalMatches(r)) return false;
    if (q && !`${r.player} ${r.stat} ${r.game} ${r.side}`.toLowerCase().includes(q)) return false;
    // When searching, show all standard lines for that player.
    if (q && r.is_alternate && !isFantasyStat(r.stat)) return false;
    return true;
  });
}

function sortRows(rows) {
  const dir = state.sortDir === "asc" ? 1 : -1;
  return [...rows].sort((a, b) => {
    let va = a[state.sortKey];
    let vb = b[state.sortKey];
    if (state.sortKey === "ev") { va = rowEdge(a); vb = rowEdge(b); }
    if (state.sortKey === "pct_to_hit") { va = hitPct(a); vb = hitPct(b); }
    if (state.sortKey === "kalshi_vol") { va = rowExchangeVol(a)?.dollar ?? null; vb = rowExchangeVol(b)?.dollar ?? null; }
    if (va == null && vb == null) return 0;
    if (va == null) return 1;
    if (vb == null) return -1;
    if (typeof va === "number" && typeof vb === "number") return (va - vb) * dir;
    return String(va).localeCompare(String(vb)) * dir;
  });
}

function collapseOffers(rows) {
  if (!["pp", "ev"].includes(state.view)) return rows;
  const best = new Map();
  rows.forEach((r) => {
    const key = `${normName(r.player)}|${normName(r.stat)}|${r.side}|${displayLine(r)}|${gameKeyOf(r)}`;
    const prev = best.get(key);
    const exactNew = !ppLineMismatch(r);
    const exactPrev = prev ? !ppLineMismatch(prev) : false;
    if (!prev || (exactNew && !exactPrev) || (exactNew === exactPrev && sportsbookCount(r) > sportsbookCount(prev))) {
      best.set(key, r);
    }
  });
  return [...best.values()];
}

function displayLine(row) {
  if (row?.popupLine != null && row.popupLine !== "") return Number(row.popupLine);
  if ((state.view === "pp" || state.view === "ev") && row.dfs?.prizepicks?.line != null) return row.dfs.prizepicks.line;
  if (state.view === "ud" && row.dfs?.underdog?.line != null) return row.dfs.underdog.line;
  if (state.view === "pick6" && row.dfs?.pick6?.line != null) return row.dfs.pick6.line;
  if (state.view === "prophetx" && row.books?.prophetx?.line != null) return row.books.prophetx.line;
  if (state.view === "novig" && row.books?.novig?.line != null) return row.books.novig.line;
  if (state.view === "polymarket" && row.books?.polymarket?.line != null) return row.books.polymarket.line;
  if (state.view === "dabble" || state.view === "betr") {
    const b = bookOffer(row, state.view);
    if (b?.line != null) return b.line;
  }
  if (state.view === "kalshi") {
    const k = kalshiOffer(row);
    if (k?.line != null) return k.line;
  }
  return row.line;
}

function recTrue(row) {
  const f = row.fantasy_cmp || {};
  if (f.recs != null && f.recs !== "") {
    const fr = Number(f.recs);
    if (Number.isFinite(fr) && fr >= 0 && fr <= 15) return fr;
  }
  const meta = intelPlayer(row.player);
  const avg = avgLogs(intelLogs(row.gsis_id || meta?.gsis_id), "rec");
  if (avg != null && avg >= 0 && avg <= 15) return avg;
  const key = nameKey(row.player);
  const g = gameKeyOf(row);
  const hit = (state.liveProps || state.data?.props || []).find((p) =>
    nameKey(p.player) === key && gameKeyOf(p) === g && /^receptions?$/i.test(String(p.stat || "").trim())
  );
  if (!hit) return null;
  const n = Number(hit.avg_line ?? hit.book_line ?? hit.line);
  return Number.isFinite(n) && n >= 0 && n <= 15 ? n : null;
}

function fantasyCmp(row) {
  if (!isFantasyStat(row.stat)) return null;
  const f = { ...(row.fantasy_cmp || {}) };
  const pp = f.pp ?? row.dfs?.prizepicks?.line ?? null;
  const ud = f.ud ?? row.dfs?.underdog?.line ?? null;
  const sport = String(row.sport || "").toUpperCase();
  const qb = /QB/i.test(row.pos || row.position || "");
  const recs = recTrue(row);
  let udAsPp = f.ud_as_pp;
  let ppAsUd = f.pp_as_ud;
  let mode = f.mode || "same";
  if ((sport === "NFL" || sport === "CFB") && !qb) {
    mode = recs != null ? "ppr_vs_half" : "ppr_vs_half_no_recs";
    if (recs != null) {
      if (ud != null) udAsPp = +(Number(ud) + 0.5 * recs).toFixed(2);
      if (pp != null) ppAsUd = +(Number(pp) - 0.5 * recs).toFixed(2);
    }
  }
  return { ...f, pp, ud, recs, ud_as_pp: udAsPp, pp_as_ud: ppAsUd, mode };
}

function fantasyNote(row) {
  const f = fantasyCmp(row);
  if (!f) return "";
  const bits = [];
  if (f.recs != null) bits.push(`${f.recs} rec`);
  if (f.walks != null) bits.push(`${f.walks} bb`);
  if (f.doubles != null) bits.push(`${f.doubles} 2b`);
  if (f.steals != null) bits.push(`${f.steals} sb`);
  const extra = bits.length ? ` · ${bits.join(" / ")}` : "";
  if (state.view === "pp" && f.ud != null) {
    const shown = f.ud_as_pp != null ? f.ud_as_pp : f.ud;
    const txt = Number(f.ud) === Number(shown) ? `UD ${f.ud}` : `UD ${f.ud} → ${shown} PP`;
    return `<div class="line-note">${txt}${extra}</div>`;
  }
  if (state.view === "ud" && f.pp != null) {
    const shown = f.pp_as_ud != null ? f.pp_as_ud : f.pp;
    const txt = Number(f.pp) === Number(shown) ? `PP ${f.pp}` : `PP ${f.pp} → ${shown} UD`;
    return `<div class="line-note">${txt}${extra}</div>`;
  }
  return "";
}

function bookCell(row, key) {
  const src = bookOffer(row, key);
  if (!src) return `<td class="muted">—</td>`;
  const px = Number(src.price);
  if (!Number.isFinite(px) || Math.abs(px) < 100 || Math.abs(px) >= 2500) return `<td class="muted">—</td>`;
  const shown = displayLine(row);
  const cmp = fantasyCmp(row);
  let offerLine = src.line;
  if (cmp) {
    if (state.view === "pp" && key === "underdog" && cmp.ud_as_pp != null) offerLine = cmp.ud_as_pp;
    if (state.view === "ud" && key === "prizepicks" && cmp.pp_as_ud != null) offerLine = cmp.pp_as_ud;
  }
  const same = offerLine == null || shown == null || Number(offerLine) === Number(shown);
  const note = same ? "" : `<div class="line-note">${offerLine}</div>`;
  const vol = key === "kalshi" && src.vol_pct != null
    ? `<div class="line-note">${src.vol_pct}% vol${src.dollar ? ` · ${moneyShort(src.dollar)}` : ""}</div>`
    : "";
  const betMini = bookBetBtnHtml(row, key, { line: offerLine, mini: true });
  return `<td class="price">${american(src.price)}${note}${vol}${betMini ? `<div>${betMini}</div>` : ""}</td>`;
}

function fillWhen(all) {
  const sel = $("when");
  if (!sel) return;
  const current = sel.value;
  const days = unique((all || []).map((r) => ymdInCT(r.commence_time)).filter(Boolean)).sort();
  sel.innerHTML = [
    ["", "All dates"],
    ["today", "Today"],
    ["tomorrow", "Tomorrow"],
    ...days.map((d) => [d, dateLabel(d)]),
  ].map(([v, lab]) => `<option value="${escapeHtml(v)}">${escapeHtml(lab)}</option>`).join("");
  if ([...sel.options].some((o) => o.value === current)) sel.value = current;
}

function fillStats(pool) {
  const base = (pool || []).filter((r) => matchesWhen(r.commence_time) && !hasStarted(r.commence_time));
  const game = $("game")?.value || "";
  const team = $("team")?.value || "";
  const scoped = base.filter((r) => (!game || gameKeyOf(r) === game) && rowHasTeam(r, team));
  const stats = unique(scoped.map((r) => r.stat).filter(Boolean));
  const coreFirst = [...stats.filter((s) => CORE_STATS.has(s)).sort(), ...stats.filter((s) => !CORE_STATS.has(s)).sort()];
  if ($("stat")) fillSelect($("stat"), coreFirst, "All props");
}

function fillSelect(sel, values, allLabel) {
  const current = sel.value;
  sel.innerHTML = `<option value="">${allLabel}</option>` +
    values.map((v) => `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join("");
  if ([...sel.options].some((o) => o.value === current)) sel.value = current;
}

function teamNames(row) {
  const raw = [row.away_team, row.home_team]
    .map((t) => String(t || "").replace(/\s+/g, " ").trim())
    .filter((t) => t.length > 1);
  if (sportOf(row) === "NBA") {
    return unique(raw.map((t) => {
      const full = canonicalNbaTeam(t);
      return NBA_FULL.has(full) ? full : t;
    }));
  }
  return unique(raw);
}

function rowHasTeam(row, team) {
  if (!team) return true;
  const names = [row.away_team, row.home_team];
  if (sportOf(row) === "NBA") {
    const want = canonicalNbaTeam(team);
    return names.some((n) => {
      const full = canonicalNbaTeam(n);
      return (NBA_FULL.has(full) && full === want) || normName(n) === normName(team);
    });
  }
  const needle = String(team).toLowerCase();
  return `${row.away_team || ""} ${row.home_team || ""} ${row.game || ""} ${gameKeyOf(row)} ${matchup(row)}`.toLowerCase().includes(needle);
}

function fillGameAndTeam(pool) {
  const base = (pool || []).filter((r) => matchesWhen(r.commence_time) && !hasStarted(r.commence_time));
  const teams = unique(base.flatMap(teamNames)).sort((a, b) => a.localeCompare(b));
  if ($("team")) fillSelect($("team"), teams, "All teams");
  const team = $("team")?.value || "";
  const q = ($("gameQ")?.value || "").trim().toLowerCase();
  let games = unique(base.filter((r) => rowHasTeam(r, team)).map((r) => gameKeyOf(r)).filter(Boolean))
    .sort((a, b) => a.localeCompare(b));
  if (q) games = games.filter((g) => g.toLowerCase().includes(q));
  if ($("game")) {
    const prev = $("game").value;
    fillSelect($("game"), games, games.length ? "All games" : "No matching games");
    if (prev && ![...$("game").options].some((o) => o.value === prev)) $("game").value = "";
  }
}

function visibleBooks() {
  return BOOKS.filter((b) => state.booksOn.has(b.key));
}

function renderBookPicks() {
  $("bookPicks").innerHTML = BOOKS.map((b) => {
    const on = state.booksOn.has(b.key) ? "on" : "";
    const ex = b.exchange ? " ex" : "";
    return `<button type="button" class="book-pick ${on}${ex}" data-book="${b.key}">
      ${bookMark(b, "sm")}<span>${escapeHtml(b.name)}${b.exchange ? " · EX" : ""}</span>
    </button>`;
  }).join("");
  const cnt = $("booksOnCount");
  if (cnt) cnt.textContent = String(state.booksOn.size);
}

function syncSortIndicators() {
  const sel = $("sortSelect");
  if (sel) {
    const valid = [...sel.options].some((o) => o.value === state.sortKey);
    if (valid && sel.value !== state.sortKey) sel.value = state.sortKey;
  }
  $("headrow")?.querySelectorAll("th[data-key]").forEach((th) => {
    const active = th.dataset.key === state.sortKey;
    th.classList.toggle("sort-active", active);
    th.classList.toggle("sort-asc", active && state.sortDir === "asc");
    th.classList.toggle("sort-desc", active && state.sortDir !== "asc");
  });
}

function renderHead() {
  const fixed = `
    <th data-key="player">Player</th>
    <th data-key="stat">Stat</th>
    <th data-key="line">Line</th>
    <th data-key="pp_tier">Tier</th>
    <th data-key="pct_to_hit" title="${escapeHtml(SHARP_FAIR_TOOLTIP)}">% to Hit</th>
    <th data-key="ev" title="${escapeHtml(SHARP_FAIR_TOOLTIP)}">Edge</th>
    <th data-key="kalshi_vol" title="Exchange traded volume — Kalshi + Polymarket (click to sort)">Vol</th>
    <th>Best</th>`;
  const books = visibleBooks().map((b) =>
    `<th data-book="${b.key}">${bookMark(b)}</th>`
  ).join("");
  $("headrow").innerHTML = fixed + books;
  $("headrow").querySelectorAll("th[data-key]").forEach((th) => {
    th.addEventListener("click", () => {
      const key = th.dataset.key;
      if (state.sortKey === key) state.sortDir = state.sortDir === "desc" ? "asc" : "desc";
      else {
        state.sortKey = key;
        state.sortDir = (key === "player" || key === "stat") ? "asc" : "desc";
      }
      render();
    });
  });
  syncSortIndicators();
}

function tierBadge(row) {
  if (state.view === "pp" || state.view === "ev") {
    const tier = row.pp_tier;
    if (!tier) return `<span class="muted">—</span>`;
    const cls = tier === "Demon" ? "tier demon" : tier === "Goblin" ? "tier goblin" : tier === "Alternate" ? "tier alt" : "tier std";
    return `<span class="${cls}">${tier}</span>`;
  }
  if (row.is_alternate) return `<span class="tier alt">Alt</span>`;
  return `<span class="tier std">Standard</span>`;
}

function bestCell(row) {
  const b = row.best;
  if (!b) return `<td class="muted">—</td>`;
  const key = canonBook(b.book);
  const meta = extraBookMeta(key);
  const mark = meta ? bookMark(meta, "sm") : `<span class="muted">${escapeHtml(key)}</span>`;
  const betBtn = bookBetBtnHtml(row, key, { line: b.line });
  return `<td class="price"><div>${mark} ${american(b.price)}</div>${betBtn ? `<div>${betBtn}</div>` : ""}</td>`;
}

function spreadCell(row) {
  if (row.spread == null) return `<td class="muted">—</td>`;
  const home = abbr(row.home_team);
  const n = Number(row.spread);
  const txt = n > 0 ? `${home} +${n}` : `${home} ${n}`;
  return `<td>${escapeHtml(txt)}</td>`;
}

function totalCell(row) {
  if (row.total == null) return `<td class="muted">—</td>`;
  return `<td>${Number(row.total)}</td>`;
}


function scriptLine(row) {
  const bits = [];
  if (row.spread != null) {
    const home = abbr(row.home_team);
    const n = Number(row.spread);
    bits.push(n > 0 ? `${home} +${n}` : `${home} ${n}`);
  }
  if (row.total != null) bits.push(`O/U ${Number(row.total)}`);
  return bits.join(" · ") || "—";
}

function moneyShort(n) {
  const x = Number(n);
  if (!Number.isFinite(x) || x <= 0) return "";
  if (x >= 1e6) return `$${(x / 1e6).toFixed(1)}M`;
  if (x >= 1e3) return `$${(x / 1e3).toFixed(1)}k`;
  return `$${Math.round(x)}`;
}

function teamTokens(name) {
  const raw = String(name || "").trim();
  const skip = new Set(["the", "pro", "football", "team", "game"]);
  const out = new Set();
  const add = (s) => String(s || "").toLowerCase().split(/[^a-z0-9]+/).forEach((w) => {
    if (w.length >= 2 && !skip.has(w)) out.add(w);
  });
  add(raw);
  const canon = canonicalNbaTeam(raw);
  if (canon) add(canon);
  const nba = nbaTeam(raw);
  if (nba?.abbr) add(nba.abbr);
  const up = raw.toUpperCase();
  Object.entries(TEAM_ABBR).forEach(([full, ab]) => {
    if (up === ab || raw.toLowerCase() === full.toLowerCase()) add(full);
  });
  return [...out];
}

function hasTeamToken(text, tokens) {
  return tokens.filter((tok) => tok.length >= 3 && new RegExp(`(?:^|[^a-z0-9])${tok}(?:[^a-z0-9]|$)`).test(text)).length;
}

function kalshiMatch(list, game) {
  const sides = kalshiSides(list, game);
  return sides.home || sides.away || null;
}

function outcomeClause(m) {
  const raw = `${m.subtitle || ""} ${m.title || ""}`;
  const parts = raw.split(":");
  return parts[parts.length - 1].toLowerCase();
}

function parseKalshiPts(m) {
  const t = `${m.title || ""} ${m.subtitle || ""}`;
  const hit = t.match(/over\s+(\d+(?:\.\d+)?)/i) || t.match(/by\s+(\d+(?:\.\d+)?)/i);
  return hit ? Number(hit[1]) : null;
}

function kalshiSides(list, game, kind) {
  kind = kind || "win";
  const homeAb = nbaTeam(game?.home_team)?.abbr;
  const awayAb = nbaTeam(game?.away_team)?.abbr;
  let source = list || [];
  if (homeAb && awayAb) {
    const tagged = source.filter((m) => {
      const ev = String(m.event || "").toUpperCase();
      return ev.includes(homeAb) && ev.includes(awayAb);
    });
    if (tagged.length) source = tagged;
  }
  const homeTok = teamTokens(game.home_team);
  const awayTok = teamTokens(game.away_team);
  const spread = Math.abs(Number(game.spread));
  const scored = source.map((m) => {
    const clause = outcomeClause(m);
    const full = `${m.title || ""} ${m.subtitle || ""}`.toLowerCase();
    const isSpread = /wins by|cover|over \d/.test(`${clause} ${full}`);
    if (kind === "win" && isSpread) return null;
    if (kind === "cover" && !isSpread) return null;
    if (kind === "total" && !/over|under|total/.test(full)) return null;
    const tick = String(m.ticker || "").toUpperCase().match(/-([A-Z]{2,4})\d*$/);
    const code = tick ? tick[1] : "";
    if (code && homeAb && awayAb && (code === homeAb || code === awayAb)) {
      return { m, side: code === homeAb ? "home" : "away", pts: parseKalshiPts(m), dollar: m.dollar || 0 };
    }
    const text = clause.length > 6 ? clause : full;
    const h = hasTeamToken(text, homeTok);
    const a = hasTeamToken(text, awayTok);
    let side = null;
    if (h > a) side = "home";
    else if (a > h) side = "away";
    return { m, side, pts: parseKalshiPts(m), dollar: m.dollar || 0 };
  }).filter(Boolean);

  const pickSide = (side) => {
    let pool = scored.filter((x) => x.side === side);
    if (kind === "cover" && Number.isFinite(spread)) {
      pool = [...pool].sort((a, b) => {
        const da = a.pts == null ? 99 : Math.abs(a.pts - spread);
        const db = b.pts == null ? 99 : Math.abs(b.pts - spread);
        return da - db || b.dollar - a.dollar;
      });
    } else {
      pool.sort((a, b) => b.dollar - a.dollar);
    }
    return pool[0]?.m || null;
  };
  let homeM = pickSide("home");
  let awayM = pickSide("away");
  if (homeM && !awayM) awayM = flipKalshi(homeM);
  else if (awayM && !homeM) homeM = flipKalshi(awayM);
  return { home: homeM, away: awayM };
}

function flipKalshi(m) {
  if (!m || m.implied == null) return null;
  return {
    ...m,
    implied: +(100 - Number(m.implied)).toFixed(1),
    title: `${m.title || ""} (No side)`,
    dollar: null,
    flipped: true,
  };
}

function volShare(part, total) {
  if (!total) return null;
  return Math.round(1000 * (Number(part) || 0) / total) / 10;
}

function kalshiPairBlock(m, label, pairCash, marketWord) {
  if (!m) return `<div class="line-note muted">${escapeHtml(label)} —</div>`;
  const share = volShare(m.dollar, pairCash);
  return `<div class="line-note">
    <b>${escapeHtml(label)}</b>
    ${m.implied != null ? `${m.implied}¢ price` : ""}
    ${moneyShort(m.dollar) ? ` · ${moneyShort(m.dollar)} traded` : ""}
    ${share != null ? ` · ${share}% of ${marketWord} $` : ""}
  </div>`;
}

function kalshiCell(list, game, kind) {
  if (typeof game === "string") {
    const hit = (list || []).find((m) => (m.title || "").toLowerCase().includes(game.toLowerCase()));
    if (!hit) return `<span class="muted">—</span>`;
    return `<div class="price">${hit.implied != null ? hit.implied + "¢ price" : "—"}</div>
      <div class="line-note">${moneyShort(hit.dollar) || ""}</div>`;
  }
  if (kind === "total") {
    const homeAb = nbaTeam(game?.home_team)?.abbr;
    const awayAb = nbaTeam(game?.away_team)?.abbr;
    const line = Number(game?.total);
    const hits = (list || []).filter((m) => {
      const ev = String(m.event || "").toUpperCase();
      return homeAb && awayAb && ev.includes(homeAb) && ev.includes(awayAb);
    });
    if (hits.length) {
      const traded = hits.reduce((s, m) => s + (m.dollar || 0), 0);
      hits.sort((a, b) => {
        const pa = parseKalshiPts(a);
        const pb = parseKalshiPts(b);
        const da = pa == null ? 99 : Math.abs(pa - (Number.isFinite(line) ? line : pa));
        const db = pb == null ? 99 : Math.abs(pb - (Number.isFinite(line) ? line : pb));
        return da - db || (b.dollar || 0) - (a.dollar || 0);
      });
      const m = hits[0];
      return `<div class="price">Over ${parseKalshiPts(m) ?? ""} · ${m.implied != null ? m.implied + "¢" : "—"}</div>
        <div class="line-note">${moneyShort(traded) || ""} traded</div>`;
    }
  }
  const sides = kalshiSides(list, game || {}, kind || "win");
  if (!sides.home && !sides.away) return `<span class="muted">—</span>`;
  const pair = (sides.away?.dollar || 0) + (sides.home?.dollar || 0);
  return `${kalshiPairBlock(sides.away, abbr(game.away_team) || "Away", pair, "this market")}
    ${kalshiPairBlock(sides.home, abbr(game.home_team) || "Home", pair, "this market")}`;
}
function bookImplied(price) {
  if (price == null) return null;
  const n = Number(price);
  if (Number.isNaN(n) || n === 0) return null;
  return n < 0 ? (Math.abs(n) / (Math.abs(n) + 100)) * 100 : (100 / (n + 100)) * 100;
}
function gameBestEdge(g, k) {
  const mlHomeImp = bookImplied(g.ml_home);
  const mlAwayImp = bookImplied(g.ml_away);
  const kHome = kalshiMatch(k.ml, g);
  let best = null;
  if (kHome && kHome.implied != null && mlHomeImp != null) {
    best = +(kHome.implied - mlHomeImp).toFixed(1);
  }
  return best;
}
function headshotTag(url) {
  const src = url || FALLBACK_HEAD;
  return `<img class="headshot" src="${escapeHtml(src)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.fb)return;this.dataset.fb=1;this.src='${FALLBACK_HEAD}'" />`;
}
function ppId(row) {
  const raw = String(row?.pp_id || row?.dfs?.prizepicks?.id || "").trim();
  if (!raw || raw.startsWith("http") || !/^\d+$/.test(raw)) return "";
  return raw;
}

const SLIP_STAT_ALIAS = {
  "pass completions": "completions", "pass completion": "completions", "passing completions": "completions", "completions": "completions",
  "pass attempts": "pass att", "passing attempts": "pass att", "pass att": "pass att",
  "rush attempts": "rush att", "rushing attempts": "rush att", "rush att": "rush att",
  "ints": "ints", "int": "ints", "interceptions": "ints", "ints thrown": "ints",
  "receiving yards": "rec yds", "rec yards": "rec yds", "rec yds": "rec yds",
  "pass yards": "pass yds", "passing yards": "pass yds", "pass yds": "pass yds",
  "rush yards": "rush yds", "rushing yards": "rush yds", "rush yds": "rush yds",
  "kicking points": "kicking pts", "kicking pts": "kicking pts",
  "fg made": "field goals", "field goals made": "field goals", "field goals": "field goals",
  "anytime td": "anytime td", "anytime tds": "anytime td",
  "receptions": "receptions",
};

function slipStatKey(stat) {
  const raw = String(stat || "").replace(/[_+]/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
  return SLIP_STAT_ALIAS[raw] || raw;
}

function slipLegKey(player, stat, line) {
  const n = Number(line);
  return `${normName(player)}|${slipStatKey(stat)}|${Number.isFinite(n) ? n.toFixed(1) : ""}`;
}

const PP_SHEET_CSV = {
  NFL: "https://docs.google.com/spreadsheets/d/e/2PACX-1vR5CGYxMTghCulNtsHaMDKjkkbbYKaEWt0tJ2ie7iu-Mx2YpBClXzIZaZeYRdkg7LJlt8r_6nrxdqYa/pub?gid=2102978132&single=true&output=csv",
  CFB: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV0x8a_qRCwt9t2MRmRph7MwHioKNrZTN00niOF2spzpMzxrlaz3cKr5oE_soDhjkeH8NbU4UxsIqe/pub?gid=2102978132&single=true&output=csv",
  MLB: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSLw3UZqoWqheDXCENlKhAGk8adRqvYH8LFik2LFAhKV4785KLw3a4e6jACDYPoKzqfquYDn5Tg1pB0/pub?gid=0&single=true&output=csv",
  WNBA: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRsopuNNvgPQEQBFP3JGqYf9LXHTO1sGdip73gkFTEjFw_RVVie4_ycGHC7g6RuunLvCk7yJdFp4ZxQ/pub?gid=0&single=true&output=csv",
  NBA: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSptSZasyTv6ao6maRZ2lUPu3My2_T1gi5gm--1nQ2aGWHO2sVKjxHUPDe461SRXtVCt4iWJ3sl6lqX/pub?gid=0&single=true&output=csv",
  CBB: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQx_BIRvb4w8yfASiJAmasowTnHHrHZQbKyQ6G-Nc7t1Igzx1IH-SLiOizclSV8zgThZ9qMbu7fKclo/pub?gid=0&single=true&output=csv",
  SOCCER: "https://docs.google.com/spreadsheets/d/e/2PACX-1vR9cof5aKuKsPbVlQ8rvoVrF2-ROXq096CrSIxIOO9swtl3smSUJ2JOtNcbdpX46RVx1HuqdIGeY57S/pub?gid=0&single=true&output=csv",
};
let ppCatalog = new Map();
let ppCatalogPending = null;
const ppCatalogDone = new Set();

function parseCsvRows(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let q = false;
  const src = String(text || "");
  for (let i = 0; i < src.length; i += 1) {
    const c = src[i];
    if (q) {
      if (c === '"') {
        if (src[i + 1] === '"') { cell += '"'; i += 1; }
        else q = false;
      } else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else if (c !== "\r") cell += c;
  }
  if (cell.length || row.length) { row.push(cell); rows.push(row); }
  if (!rows.length) return [];
  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1).filter((r) => r.some((c) => c !== "")).map((r) => {
    const obj = {};
    headers.forEach((h, i) => { obj[h] = r[i] || ""; });
    return obj;
  });
}

function rememberPpId(player, stat, line, id) {
  if (!/^\d+$/.test(String(id || ""))) return;
  ppCatalog.set(slipLegKey(player, stat, line), String(id));
}

function indexLoadedPpIds() {
  for (const r of state.data?.props || []) {
    const id = ppId(r);
    if (!id) continue;
    rememberPpId(r.player, r.stat, slipLine(r), id);
  }
}

async function ensurePpCatalog(rows) {
  indexLoadedPpIds();
  const sports = [...new Set((rows || []).flatMap((r) => {
    const s = String(r.sport || "").toUpperCase();
    return s && PP_SHEET_CSV[s] ? [s] : ["NFL", "CFB", "NBA"];
  }))].filter((s) => PP_SHEET_CSV[s]);
  const needed = sports.filter((s) => !ppCatalogDone.has(s) && (rows || []).some((r) => {
    const rs = String(r.sport || "").toUpperCase();
    const sportOk = rs ? rs === s : true;
    return sportOk && !ppId(r) && !ppCatalog.get(slipLegKey(r.player, r.stat, slipLine(r)));
  }));
  if (!needed.length) return ppCatalog;
  if (ppCatalogPending) return ppCatalogPending;
  needed.forEach((s) => ppCatalogDone.add(s));
  ppCatalogPending = Promise.all(needed.map(async (sport) => {
    try {
      const res = await fetch(PP_SHEET_CSV[sport]);
      if (!res.ok) return;
      const parsed = parseCsvRows(await res.text());
      parsed.forEach((row) => {
        const id = String(row["Data ID"] || "").trim();
        if (!/^\d+$/.test(id)) return;
        rememberPpId(row["Player Name"], row["Stat Type"], row["Line Score"], id);
      });
    } catch (_) {}
  })).then(() => {
    ppCatalogPending = null;
    return ppCatalog;
  });
  return ppCatalogPending;
}

function findPpId(row) {
  const direct = ppId(row);
  if (direct) return direct;
  const hit = ppCatalog.get(slipLegKey(row.player, row.stat, slipLine(row)));
  if (hit) {
    row.pp_id = hit;
    if (row.dfs?.prizepicks) row.dfs.prizepicks.id = hit;
    return hit;
  }
  return "";
}
const SLIP_PAY = {
  2: { label: "3X", be: 1 / 3, mult: 3 },
  3: { label: "6X", be: 1 / 6, mult: 6 },
  4: { label: "10X", be: 0.10, mult: 10 },
  5: { label: "10X", be: 0.10, mult: 10 },
  6: { label: "25X", be: 0.04, mult: 25 },
};

function slipLine(r) {
  const raw = r?.dfs?.prizepicks?.line ?? r?.pp_line;
  const pp = Number(raw);
  return Number.isFinite(pp) ? pp : r?.line;
}

function ppShareLink(rows) {
  const parts = rows.map((r) => {
    const id = findPpId(r);
    if (!id || !/^\d+$/.test(id)) return "";
    const dir = String(r.side || "").toLowerCase() === "under" ? "u" : "o";
    const line = slipLine(r) ?? "";
    return `${id},${id}-${dir}-${line}`;
  }).filter(Boolean);
  if (parts.length !== rows.length) return "";
  return `https://prizepicks.onelink.me/gCQS/shareEntry?projections=${parts.join(",")}`;
}

function ppSlipLink(row) {
  const href = ppShareLink([row]);
  return href || "https://app.prizepicks.com/";
}

/* ---- Sportsbook Deep Links (The Odds API includeLinks) ---- */
const STAT_TO_ODDS_MARKET = {
  "points": "player_points",
  "points q1": "player_points_q1",
  "1q points": "player_points_q1",
  "rebounds": "player_rebounds",
  "rebounds q1": "player_rebounds_q1",
  "1q rebounds": "player_rebounds_q1",
  "assists": "player_assists",
  "assists q1": "player_assists_q1",
  "3 pt made": "player_threes",
  "3 pointers made": "player_threes",
  "blocks": "player_blocks",
  "steals": "player_steals",
  "stocks": "player_blocks_steals",
  "blks stls": "player_blocks_steals",
  "turnovers": "player_turnovers",
  "pts rebs asts": "player_points_rebounds_assists",
  "pts rebs": "player_points_rebounds",
  "points rebounds": "player_points_rebounds",
  "pts asts": "player_points_assists",
  "points assists": "player_points_assists",
  "rebs asts": "player_rebounds_assists",
  "rebounds assists": "player_rebounds_assists",
  "field goals": "player_field_goals",
  "frees made": "player_frees_made",
  "free throws made": "player_frees_made",
  "frees attempts": "player_frees_attempts",
  "free throws attempted": "player_frees_attempts",
  "double double": "player_double_double",
  "triple double": "player_triple_double",
};

let nbaLinksPromise = null;
function loadNbaLinks(force) {
  if (nbaLinksPromise && !force) return nbaLinksPromise;
  const bust = force ? `?t=${Date.now()}` : `?t=${Math.floor(Date.now() / 60000)}`;
  nbaLinksPromise = fetch(NBA_LINKS_URL + bust, { cache: "no-cache" })
    .then((r) => (r.ok ? r.json() : null))
    .then((doc) => {
      if (doc && doc.events) {
        state.nbaLinks = doc;
        state._nbaLinkEvIdx = null;
        if (state.data) {
          if (state.section === "bets") renderBets();
          else if (state.section === "slip") renderSlip();
          else render();
        }
      }
      return doc;
    })
    .catch(() => null);
  return nbaLinksPromise;
}

function fmtLinkPoint(v) {
  if (v == null || v === "") return "";
  const n = Number(v);
  if (!Number.isFinite(n)) return String(v).trim();
  return Number.isInteger(n) ? String(n) : String(Number(n.toFixed(4)));
}

function nbaTeamPairKey(away, home) {
  const norm = (t) => {
    const c = typeof canonicalNbaTeam === "function" ? canonicalNbaTeam(t) : t;
    return normName(c || t);
  };
  const a = norm(away);
  const h = norm(home);
  return a && h ? `${a}|${h}` : "";
}

function nbaLinkEventIndex() {
  if (!state.nbaLinks?.events) return null;
  if (state._nbaLinkEvIdx) return state._nbaLinkEvIdx;
  const byPair = new Map();
  Object.values(state.nbaLinks.events).forEach((ev) => {
    const k = nbaTeamPairKey(ev.away, ev.home);
    if (k) byPair.set(k, ev);
  });
  state._nbaLinkEvIdx = byPair;
  return byPair;
}

function findNbaLinkEvent(row) {
  const idx = nbaLinkEventIndex();
  if (!idx || !row) return null;
  let away = row.away_team || "";
  let home = row.home_team || "";
  if ((!away || !home) && row.game) {
    const parts = String(row.game).split(/\s*(?:@|vs\.?)\s*/i);
    if (parts.length === 2) {
      away = away || parts[0];
      home = home || parts[1];
    }
  }
  const key = nbaTeamPairKey(away, home);
  if (key && idx.has(key)) return idx.get(key);
  const rev = nbaTeamPairKey(home, away);
  if (rev && idx.has(rev)) return idx.get(rev);
  return null;
}

function resolveBookLinkUrl(rawUrl, overrideState) {
  if (!rawUrl) return { url: "", needsState: false };
  let url = String(rawUrl)
    .replaceAll("{pickType}", "single")
    .replaceAll("{wagerAmount}", "")
    .replaceAll("/{wager}", "")
    .replaceAll("{wager}", "");
  if (url.includes("{state}")) {
    const st = String(overrideState ?? state.bookState ?? "").trim().toLowerCase();
    if (!st) return { url, needsState: true };
    url = url.replaceAll("{state}", st);
  }
  return { url, needsState: false };
}

function findBookLink(row, bookKey, opts) {
  if (!state.nbaLinks?.events || !row || !bookKey) return null;
  const sp = String(row.sport || "").toUpperCase();
  if (sp && sp !== "NBA") return null;
  const ev = findNbaLinkEvent(row);
  if (!ev?.books) return null;
  const canon = canonBook(bookKey);
  const bm = ev.books[canon] || ev.books[bookKey] || (canon === "polymarket" ? ev.books.polymarket_us : null);
  if (!bm) return null;

  const market = row.market || STAT_TO_ODDS_MARKET[normName(row.stat)] || "";
  const side = String(opts?.side ?? row.side ?? "").trim().toLowerCase();
  const pNorm = normName(row.player);
  const pNoSuf = pNorm.replace(/\b(jr|sr|ii|iii|iv|v)\b/g, " ").replace(/\s+/g, " ").trim();
  const names = pNoSuf && pNoSuf !== pNorm ? [pNorm, pNoSuf] : [pNorm];

  const candLines = [];
  const addLine = (v) => {
    const s = fmtLinkPoint(v);
    if (!candLines.includes(s)) candLines.push(s);
  };
  if (opts?.line != null) addLine(opts.line);
  const off = typeof bookOffer === "function" ? bookOffer(row, canon) : null;
  if (off?.line != null) addLine(off.line);
  if (row.line != null) addLine(row.line);
  if (row.book_line != null) addLine(row.book_line);
  addLine("");

  if (bm.o && market && pNorm) {
    for (const nm of names) {
      for (const ln of candLines) {
        const k1 = `${market}|${nm}|${side}|${ln}`;
        if (bm.o[k1]) {
          const r = resolveBookLinkUrl(bm.o[k1]);
          return { ...r, rawUrl: bm.o[k1], level: "slip" };
        }
        if (side) {
          const k2 = `${market}|${nm}||${ln}`;
          if (bm.o[k2]) {
            const r = resolveBookLinkUrl(bm.o[k2]);
            return { ...r, rawUrl: bm.o[k2], level: "slip" };
          }
        }
      }
    }
  }
  if (bm.m && market && bm.m[market]) {
    const r = resolveBookLinkUrl(bm.m[market]);
    return { ...r, rawUrl: bm.m[market], level: "market" };
  }
  if (bm.e) {
    const r = resolveBookLinkUrl(bm.e);
    return { ...r, rawUrl: bm.e, level: "event" };
  }
  return null;
}

function bookBetBtnHtml(row, bookKey, opts) {
  const hit = findBookLink(row, bookKey, opts);
  if (!hit) return "";
  const canon = canonBook(bookKey);
  const meta = BOOK_BY_KEY[canon];
  const short = meta?.label || canon.toUpperCase();
  const full = meta?.name || short;
  const mini = !!opts?.mini;
  const isFallback = hit.level !== "slip";
  let text = "";
  let title = "";
  if (hit.level === "slip") {
    text = mini ? "Bet ↗" : `Bet at ${short}`;
    title = `Add to bet slip on ${full}${hit.needsState ? " (select state)" : ""}`;
  } else if (hit.level === "market") {
    text = mini ? "Mkt ↗" : `Open market at ${short}`;
    title = `Open market on ${full}${hit.needsState ? " (select state)" : ""}`;
  } else {
    text = mini ? "Game ↗" : `Open game at ${short}`;
    title = `Open game page on ${full}${hit.needsState ? " (select state)" : ""}`;
  }
  const linkMeta = meta || extraBookMeta(canon);
  const logo = !mini && linkMeta ? bookMark(linkMeta, "sm") : "";
  const cls = `bet-link-btn${isFallback ? " is-fallback" : ""}${mini ? " is-mini" : ""}`;
  const href = hit.needsState ? "#" : hit.url;
  const extra = hit.needsState
    ? ` data-needs-state="1" data-raw-url="${escapeHtml(hit.rawUrl)}" data-book-name="${escapeHtml(full)}"`
    : "";
  return `<a class="${cls}" href="${escapeHtml(href)}" target="_blank" rel="noopener" title="${escapeHtml(title)}"${extra}>${logo}<span>${escapeHtml(text)}</span></a>`;
}

function bestSlipBookForRow(row) {
  if (!row) return "";
  if (row.bookKey) return row.bookKey;
  if (row.best?.book) return row.best.book;
  const pref = ["draftkings", "fanduel", "williamhill_us", "betmgm", "betrivers", "espnbet", "fanatics", "hardrockbet", "prophetx", "novig"];
  for (const k of pref) {
    if (row.books?.[k] && findBookLink(row, k)?.level === "slip") return k;
  }
  return "";
}

document.addEventListener("click", (e) => {
  const a = e.target.closest("a.bet-link-btn");
  if (!a) return;
  e.stopPropagation();
  if (a.dataset.needsState === "1") {
    e.preventDefault();
    const sel = $("bookState");
    const bookName = a.dataset.bookName || "this sportsbook";
    const typed = window.prompt(`Enter your 2-letter state code (e.g. IL, NJ, PA, OH, MI, NY) to open ${bookName}:`, state.bookState || "");
    const clean = String(typed || "").trim().toLowerCase().replace(/[^a-z]/g, "").slice(0, 2);
    if (!clean) {
      if (sel) sel.focus();
      return;
    }
    state.bookState = clean;
    localStorage.setItem("ev_book_state", clean);
    if (sel) {
      if (![...sel.options].some((o) => o.value === clean)) {
        const opt = document.createElement("option");
        opt.value = clean;
        opt.textContent = clean.toUpperCase();
        sel.appendChild(opt);
      }
      sel.value = clean;
    }
    const resolved = resolveBookLinkUrl(a.dataset.rawUrl, clean);
    if (resolved.url && !resolved.needsState) {
      window.open(resolved.url, "_blank", "noopener");
    }
    if (state.section === "bets") renderBets();
    else if (state.section === "slip") renderSlip();
    else render();
  }
});

(function wireBookStateSelect() {
  const initSel = () => {
    const sel = $("bookState");
    if (!sel) return;
    if (state.bookState) {
      if (![...sel.options].some((o) => o.value === state.bookState)) {
        const opt = document.createElement("option");
        opt.value = state.bookState;
        opt.textContent = state.bookState.toUpperCase();
        sel.appendChild(opt);
      }
      sel.value = state.bookState;
    }
    sel.addEventListener("change", () => {
      state.bookState = sel.value || "";
      if (state.bookState) localStorage.setItem("ev_book_state", state.bookState);
      else localStorage.removeItem("ev_book_state");
      if (state.section === "bets") renderBets();
      else if (state.section === "slip") renderSlip();
      else render();
      toast(state.bookState ? `Sportsbook state set to ${state.bookState.toUpperCase()}` : "Sportsbook state cleared");
    });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initSel);
  else initSel();
})();


function slipLines(row) {
  return [row?.line, row?.pp_line, row?.dfs?.prizepicks?.line]
    .map(Number)
    .filter((n) => Number.isFinite(n));
}

function sameSlipLeg(a, b) {
  if (!a || !b) return false;
  if (normName(a.player) !== normName(b.player)) return false;
  if (slipStatKey(a.stat) !== slipStatKey(b.stat)) return false;
  if (String(a.side || "").toLowerCase() !== String(b.side || "").toLowerCase()) return false;
  const al = slipLines(a);
  const bl = slipLines(b);
  if (!al.length || !bl.length) return true;
  return al.some((x) => bl.some((y) => Math.abs(x - y) <= 0.26));
}

function boardProps() {
  const out = [];
  const seen = new Set();
  const push = (r) => {
    if (!r || seen.has(r)) return;
    seen.add(r);
    out.push(r);
  };
  (state.data?.props || []).forEach(push);
  Object.values(state.boardCache || {}).forEach((b) => (b?.props || []).forEach(push));
  return out;
}

function hydrateSlipRow(row) {
  if (!row) return row;
  const sheet = Number(row.pct_to_hit);
  if (Number.isFinite(sheet) && sheet > 5 && sheet < 95 && row.books) return row;
  const hit = boardProps().find((p) => sameSlipLeg(row, p) && p.pct_to_hit != null);
  if (!hit) return row;
  const id = ppId(row) || ppId(hit);
  row.pct_to_hit = row.pct_to_hit ?? hit.pct_to_hit;
  row.true_point = row.true_point ?? hit.true_point;
  row.books = row.books || hit.books;
  row.sport = row.sport || hit.sport;
  if (!row.dfs?.prizepicks && hit.dfs?.prizepicks) row.dfs = { ...(row.dfs || {}), prizepicks: { ...hit.dfs.prizepicks } };
  if (id) {
    row.pp_id = id;
    if (!row.dfs) row.dfs = {};
    if (!row.dfs.prizepicks) row.dfs.prizepicks = {};
    row.dfs.prizepicks.id = id;
  }
  return row;
}

function slipProb(row) {
  hydrateSlipRow(row);
  const prev = state.view;
  state.view = "pp";
  const p = hitPct(row);
  state.view = prev;
  const n = Number(p);
  if (!Number.isFinite(n)) return null;
  return Math.min(0.97, Math.max(0.03, n / 100));
}

function chooseCombos(items, k) {
  const out = [];
  const cur = [];
  function walk(start) {
    if (cur.length === k) {
      out.push(cur.slice());
      return;
    }
    for (let i = start; i < items.length; i += 1) {
      cur.push(items[i]);
      walk(i + 1);
      cur.pop();
    }
  }
  walk(0);
  return out;
}

function slipPool() {
  return state.slip
    .map((r) => ({ r, p: slipProb(r) }))
    .filter((x) => x.p != null)
    .sort((a, b) => b.p - a.p)
    .slice(0, 8);
}

function slipCombos(size) {
  const pay = SLIP_PAY[size];
  const pool = slipPool();
  if (!pay || pool.length < size) return [];
  return chooseCombos(pool, size).map((combo) => {
    const names = new Set();
    let prod = 1;
    for (const x of combo) {
      const name = normName(x.r.player);
      if (names.has(name)) return null;
      names.add(name);
      prod *= x.p;
    }
    return { combo, cash: prod * 100, edge: (prod - pay.be) * 100, pay };
  }).filter(Boolean).sort((a, b) => b.edge - a.edge).slice(0, 15);
}

function ctDateKey(val) {
  const d = val instanceof Date ? val : parseWhen(val);
  if (!d || Number.isNaN(d.getTime())) return "";
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit",
    }).formatToParts(d);
    const y = parts.find((p) => p.type === "year")?.value || "";
    const m = parts.find((p) => p.type === "month")?.value || "";
    const day = parts.find((p) => p.type === "day")?.value || "";
    return y && m && day ? `${y}-${m}-${day}` : "";
  } catch (_) {
    return d.toISOString().slice(0, 10);
  }
}

function betStartMs(item) {
  if (!item) return null;
  if (Number.isFinite(Number(item.startMs)) && Number(item.startMs) > 0) return Number(item.startMs);
  const raw = item.when || item.commence_time || "";
  const d = parseWhen(raw);
  return d ? d.getTime() : null;
}

function normGameLabel(g) {
  return String(g || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function activeUpcomingGameSet() {
  const set = new Set();
  const props = state.liveProps || [];
  props.forEach((r) => {
    const m = matchup(r);
    if (m) set.add(normGameLabel(m));
    if (r.game) set.add(normGameLabel(r.game));
    const gk = gameKeyOf(r);
    if (gk) set.add(normGameLabel(gk));
  });
  (state.data?.games || []).forEach((g) => {
    if (hasStarted(g.commence_time)) return;
    const m = matchup(g);
    if (m) set.add(normGameLabel(m));
    if (g.game) set.add(normGameLabel(g.game));
  });
  return set;
}

function isExpiredBet(item, activeGames) {
  if (!item) return true;
  const ms = betStartMs(item);
  if (ms != null) return ms <= Date.now();
  const todayCt = ctDateKey(new Date());
  if (item.slateDate && todayCt && String(item.slateDate) < todayCt) return true;
  if (activeGames && activeGames.size > 0) {
    const g = normGameLabel(item.game || item.gameKey || "");
    if (g && !activeGames.has(g)) return true;
  }
  return false;
}

function saveCorrStacks() {
  try { localStorage.setItem("ev_corr_stacks", JSON.stringify(state.corrStacks || [])); } catch (_) {}
}

function restoreCorrStacks() {
  try {
    const saved = JSON.parse(localStorage.getItem("ev_corr_stacks") || "[]");
    state.corrStacks = Array.isArray(saved)
      ? saved.filter((s) => s && Array.isArray(s.legs) && s.legs.length)
      : [];
  } catch (_) {
    state.corrStacks = [];
  }
}

function renderPrunedNotes() {
  const n = state.autoPrunedCount || 0;
  ["slipPrunedNote", "betsPrunedNote"].forEach((id) => {
    const el = $(id);
    if (!el) return;
    if (!n) {
      el.hidden = true;
      el.innerHTML = "";
      return;
    }
    el.hidden = false;
    el.innerHTML = `<span>Auto-cleared <b>${n}</b> expired bet${n === 1 ? "" : "s"} from past slates.</span><button type="button" data-dismiss-pruned aria-label="Dismiss">&times;</button>`;
  });
}

function pruneExpiredBets(opts) {
  const useActiveGames = !!(opts && opts.useActiveGames);
  const activeGames = useActiveGames ? activeUpcomingGameSet() : null;
  let removed = 0;

  // 1. Prune My Bets
  const prevPicks = state.picks || [];
  const nextPicks = prevPicks.filter((p) => {
    if (isExpiredBet(p, activeGames)) { removed++; return false; }
    return true;
  });
  if (nextPicks.length !== prevPicks.length) {
    state.picks = nextPicks;
    savePicks();
  }

  // 2. Prune PrizePicks Slip
  const prevSlip = state.slip || [];
  const nextSlip = prevSlip.filter((r) => {
    if (isExpiredBet(r, activeGames)) { removed++; return false; }
    return true;
  });
  if (nextSlip.length !== prevSlip.length) {
    state.slip = nextSlip;
    saveSlip();
  }

  // 3. Prune Correlated Stacks (and drop empty stacks)
  const prevStacks = state.corrStacks || [];
  let stacksChanged = false;
  const nextStacks = [];
  prevStacks.forEach((st) => {
    if (isExpiredBet(st, activeGames)) {
      removed += (st.legs?.length || 1);
      stacksChanged = true;
      return;
    }
    const keptLegs = (st.legs || []).filter((leg) => {
      if (isExpiredBet(leg, activeGames)) { removed++; stacksChanged = true; return false; }
      return true;
    });
    if (keptLegs.length) {
      nextStacks.push(keptLegs.length === st.legs.length ? st : { ...st, legs: keptLegs });
    } else {
      stacksChanged = true;
    }
  });
  if (stacksChanged) {
    state.corrStacks = nextStacks;
    saveCorrStacks();
  }

  if (removed > 0) {
    state.autoPrunedCount = (state.autoPrunedCount || 0) + removed;
  }
  updateBetsTab();
  updateSlipTab();
  renderPrunedNotes();
  return removed;
}

function updateSlipTab() {
  const tab = document.querySelector('.tab[data-section="slip"]');
  if (!tab) return;
  const n = (state.slip?.length || 0) + (state.corrStacks?.length || 0);
  tab.textContent = n ? `Bet Slips (${n})` : "Bet Slips";
}

function getDisplayCorrStacks() {
  const explicit = (state.corrStacks || []).map((st) => ({ ...st, auto: false }));
  const explicitGames = new Set(explicit.map((st) => normGameLabel(st.game || st.gameKey)));
  const explicitLegs = new Set();
  explicit.forEach((st) => (st.legs || []).forEach((l) => {
    explicitLegs.add(`${normName(l.player)}|${normName(l.stat)}|${String(l.side || "").toLowerCase()}|${l.line}`);
  }));

  // Auto-group any 2+ legs in My Bets or Bet Slips that share the same game
  const byGame = new Map();
  const seenLeg = new Set();
  const pushLeg = (leg) => {
    const g = leg.game || "";
    const gn = normGameLabel(g);
    if (!gn || explicitGames.has(gn)) return;
    const baseKey = `${normName(leg.player)}|${normName(leg.stat)}|${String(leg.side || "").toLowerCase()}|${leg.line}`;
    if (explicitLegs.has(baseKey)) return;
    const lk = `${baseKey}|${leg.bookKey || "pp"}`;
    if (seenLeg.has(lk)) return;
    seenLeg.add(lk);
    if (!byGame.has(gn)) byGame.set(gn, { game: g, sport: leg.sport || "", when: leg.when || "", legs: [] });
    byGame.get(gn).legs.push(leg);
  };
  (state.picks || []).forEach(pushLeg);
  (state.slip || []).forEach((r) => pushLeg({
    player: r.player, stat: r.stat, side: r.side, line: slipLine(r) ?? r.line,
    bookKey: "prizepicks", book: "PrizePicks", price: null,
    sport: r.sport || "", game: r.game || matchup(r), when: r.commence_time || r.when || "",
    headshot: r.headshot || "", event_id: r.event_id || "", market: r.market || "",
    pp_id: typeof ppId === "function" ? ppId(r) : (r.pp_id || ""),
    pct_to_hit: r.pct_to_hit,
  }));

  const autoStacks = [];
  byGame.forEach((grp, gn) => {
    if (grp.legs.length < 2) return;
    const books = [...new Set(grp.legs.map((l) => l.book || BOOK_BY_KEY[l.bookKey]?.name || "Board").filter(Boolean))];
    const platform = books.length === 1 ? books[0] : "Multi-Book";
    const sides = [...new Set(grp.legs.map((l) => l.side).filter(Boolean))];
    const sideWord = sides.length === 1 ? `${sides[0]}s` : "Legs";
    autoStacks.push({
      id: `auto_${gn}`,
      auto: true,
      game: grp.game,
      sport: grp.sport,
      when: grp.when,
      platform,
      label: `Same Game · ${grp.legs.length} ${platform} ${sideWord}`,
      legs: grp.legs,
    });
  });

  return [...explicit, ...autoStacks];
}

function renderCorrStacksHtml() {
  const stacks = getDisplayCorrStacks();
  if (!stacks.length) {
    return `<div class="corr-sec-head">
        <h3>Correlated Bets · Game Stacks <span class="gp-count-pill">0</span></h3>
      </div>
      <div class="corr-empty-tip">Select 2+ plays in <b>Game Preview</b> (or tap a one-click <b>⚡ Stack</b> button like <b>Stack Underdog</b>) to build a correlated same-game stack here and in My Bets. Any 2+ saved bets from the same game also auto-group here.</div>`;
  }
  const cards = stacks.map((st, stIdx) => {
    const edges = st.legs.map((l) => Number(l.edge)).filter((n) => Number.isFinite(n));
    const avgEdge = edges.length ? (edges.reduce((a, b) => a + b, 0) / edges.length) : null;
    const sumEdge = edges.length ? edges.reduce((a, b) => a + b, 0) : null;
    const edgePill = avgEdge != null
      ? `<span class="corr-edge-pill">Avg ${avgEdge >= 0 ? "+" : ""}${avgEdge.toFixed(1)} · Sum ${sumEdge >= 0 ? "+" : ""}${sumEdge.toFixed(1)}</span>`
      : `<span class="corr-edge-pill">${st.legs.length} Legs</span>`;
    const legsHtml = st.legs.map((leg) => {
      const bm = extraBookMeta(leg.bookKey);
      const bTag = bm ? bookMark(bm, "sm") : (leg.book ? `<span class="gp-pill src">${escapeHtml(leg.book)}</span>` : "");
      const edgeTxt = Number.isFinite(Number(leg.edge))
        ? `<span class="${edgeClass(Number(leg.edge))}">${Number(leg.edge) >= 0 ? "+" : ""}${Number(leg.edge).toFixed(1)}</span>`
        : (leg.pct_to_hit != null ? `<span class="gp-price-pill">${Number(leg.pct_to_hit).toFixed(1)}%</span>` : "");
      return `<div class="corr-leg-row">
        <div class="corr-leg-left">
          <img src="${escapeHtml(leg.headshot || FALLBACK_HEAD)}" alt="" loading="lazy" decoding="async" onerror="this.src='${FALLBACK_HEAD}'">
          <button type="button" class="player-btn" data-player="${escapeHtml(leg.player)}" data-eid="${escapeHtml(leg.event_id || "")}" data-market="${escapeHtml(leg.market || "")}" data-side="${escapeHtml(leg.side || "")}" data-line="${escapeHtml(String(leg.line ?? ""))}">${escapeHtml(leg.player)}</button>
          ${sideTag(leg.side)} <span class="line-num">${leg.line ?? ""}</span> <span>${escapeHtml(leg.stat)}</span>
        </div>
        <div class="corr-leg-right">
          ${bTag}
          ${leg.price != null ? `<span class="gp-price-pill">${escapeHtml(String(leg.price))}</span>` : ""}
          ${edgeTxt}
          ${leg.bookKey ? bookBetBtnHtml(leg, leg.bookKey, { line: leg.line, mini: true }) : ""}
        </div>
      </div>`;
    }).join("");
    const ppLegs = st.legs.filter((l) => l.bookKey === "prizepicks");
    const ppLink = ppLegs.length >= 2 ? ppShareLink(ppLegs) : "";
    const whenTxt = st.when ? fmtWhen(st.when) : "";
    return `<article class="corr-card slip-zoomable" data-slip-zoom="corr" data-slip-idx="${stIdx}" title="Click to enlarge this slip">
      <div class="corr-card-head">
        <div>
          <div class="corr-badges">
            <span class="corr-badge-game">${escapeHtml(st.game || "Same Game")}</span>
            <span class="corr-badge-plat">${escapeHtml(st.platform || "Stack")}</span>
            ${st.auto ? `<span class="corr-badge-auto">Auto-Grouped</span>` : ""}
          </div>
          <div class="corr-card-title">${escapeHtml(st.label || `Same Game · ${st.legs.length} Legs`)}</div>
          ${whenTxt ? `<div class="corr-card-sub">${escapeHtml(st.sport || "")}${st.sport ? " · " : ""}${escapeHtml(whenTxt)}</div>` : ""}
        </div>
        <div class="corr-head-right">
          ${edgePill}
          ${SLIP_ZOOM_ICO}
        </div>
      </div>
      <div class="corr-legs">${legsHtml}</div>
      <div class="corr-card-foot">
        ${ppLink ? `<a class="slip-cta" style="width:auto;padding:7px 12px" href="${escapeHtml(ppLink)}" target="_blank" rel="noopener">Open PrizePicks Slip →</a>` : `<span class="line-note">${st.legs.length} correlated legs</span>`}
        ${st.auto ? "" : `<button type="button" class="gp-stack-clear" data-rm-stack="${escapeHtml(st.id)}">Remove Stack</button>`}
      </div>
    </article>`;
  }).join("");
  return `<div class="corr-sec-head">
      <h3>Correlated Bets · Game Stacks <span class="gp-count-pill">${stacks.length}</span></h3>
      <span class="line-note">Same-game legs stacked together for quick entry across Bet Slips &amp; My Bets.</span>
    </div>
    <div class="corr-grid">${cards}</div>`;
}

/* ---- Slip Spotlight: click-to-enlarge Bet Slips cards (video-friendly) ---- */
const SLIP_ZOOM_ICO = `<span class="slip-zoom-ico" aria-hidden="true" title="Enlarge slip"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg></span>`;
let slipZoomReturnFocus = null;

function slipZoomEl() {
  let el = $("slipZoom");
  if (el) return el;
  el = document.createElement("div");
  el.id = "slipZoom";
  el.className = "slip-zoom";
  el.hidden = true;
  el.innerHTML = `<div class="slip-zoom-card" id="slipZoomCard" role="dialog" aria-modal="true" aria-labelledby="slipZoomTitle" tabindex="-1"></div>`;
  document.body.appendChild(el);
  el.addEventListener("click", (e) => {
    if (e.target === el || e.target.closest("[data-slip-zoom-close]")) closeSlipZoom();
  });
  return el;
}

function slipZoomSidePill(side) {
  const s = String(side || "");
  const cls = s === "Over" || s === "Yes" ? "over" : (s === "Under" || s === "No" ? "under" : "");
  return `<span class="sz-side ${cls}">${escapeHtml(s || "—")}</span>`;
}

function slipZoomEdgePill(edge) {
  const n = Number(edge);
  if (!Number.isFinite(n)) return "";
  return `<span class="sz-edge ${n >= 0 ? "pos" : "neg"}"><small>Edge</small>${n >= 0 ? "+" : ""}${n.toFixed(1)}</span>`;
}

function slipZoomHead(kicker) {
  return `<div class="slip-zoom-accent" aria-hidden="true"></div>
    <div class="slip-zoom-top">
      <div class="slip-zoom-brand"><span class="slip-zoom-dot" aria-hidden="true"></span><span>NineToFiveSports · +EV Optimizer</span>${kicker ? `<span class="slip-zoom-kicker">${escapeHtml(kicker)}</span>` : ""}</div>
      <button type="button" class="slip-zoom-x" data-slip-zoom-close aria-label="Close enlarged slip" title="Close (Esc)">&times;</button>
    </div>`;
}

function slipZoomCorrHtml(st) {
  const edges = st.legs.map((l) => Number(l.edge)).filter((n) => Number.isFinite(n));
  const avgEdge = edges.length ? edges.reduce((a, b) => a + b, 0) / edges.length : null;
  const sumEdge = edges.length ? edges.reduce((a, b) => a + b, 0) : null;
  const edgeBadge = avgEdge != null
    ? `<div class="sz-summary ${avgEdge >= 0 ? "pos" : "neg"}"><span>Avg Edge</span><b>${avgEdge >= 0 ? "+" : ""}${avgEdge.toFixed(1)}</b><i></i><span>Sum</span><b>${sumEdge >= 0 ? "+" : ""}${sumEdge.toFixed(1)}</b></div>`
    : `<div class="sz-summary"><b>${st.legs.length}</b><span>Legs</span></div>`;
  const legsHtml = st.legs.map((leg, i) => {
    const bm = extraBookMeta(leg.bookKey);
    const bTag = bm ? bookMark(bm) : (leg.book ? `<span class="gp-pill src">${escapeHtml(leg.book)}</span>` : "");
    let valPill = "";
    if (Number.isFinite(Number(leg.edge))) {
      valPill = slipZoomEdgePill(leg.edge);
    } else if (leg.pct_to_hit != null && Number.isFinite(Number(leg.pct_to_hit))) {
      valPill = `<span class="sz-hit"><small>Hit</small>${Number(leg.pct_to_hit).toFixed(1)}%</span>`;
    }
    const gm = leg.game && leg.game !== st.game ? `<div class="sz-leg-game">${escapeHtml(leg.game)}</div>` : "";
    return `<div class="sz-leg">
      <div class="sz-leg-num">${i + 1}</div>
      <img class="sz-head" src="${escapeHtml(leg.headshot || FALLBACK_HEAD)}" alt="" loading="lazy" decoding="async" onerror="this.src='${FALLBACK_HEAD}'">
      <div class="sz-leg-main">
        <div class="sz-leg-player">${escapeHtml(leg.player)}</div>
        <div class="sz-leg-line">${slipZoomSidePill(leg.side)} <span class="sz-line">${escapeHtml(String(leg.line ?? ""))}</span> <span class="sz-stat">${escapeHtml(leg.stat || "")}</span></div>
        ${gm}
      </div>
      <div class="sz-leg-right">
        ${bTag}
        ${leg.price != null ? `<span class="sz-price">${escapeHtml(String(leg.price))}</span>` : ""}
        ${valPill}
      </div>
    </div>`;
  }).join("");
  const ppLegs = st.legs.filter((l) => l.bookKey === "prizepicks");
  const ppLink = ppLegs.length >= 2 ? ppShareLink(ppLegs) : "";
  const whenTxt = st.when ? fmtWhen(st.when) : "";
  return `${slipZoomHead("Correlated Slip")}
    <div class="slip-zoom-hero">
      <div class="sz-hero-main">
        <div class="sz-badges">
          <span class="corr-badge-game">${escapeHtml(st.game || "Same Game")}</span>
          <span class="corr-badge-plat">${escapeHtml(st.platform || "Stack")}</span>
          ${st.auto ? `<span class="corr-badge-auto">Auto-Grouped</span>` : ""}
        </div>
        <h2 class="sz-title" id="slipZoomTitle">${escapeHtml(st.label || `Same Game · ${st.legs.length} Legs`)}</h2>
        <div class="sz-sub">${[st.sport, whenTxt, `${st.legs.length} leg${st.legs.length === 1 ? "" : "s"}`].filter(Boolean).map((t) => escapeHtml(String(t))).join(" · ")}</div>
      </div>
      ${edgeBadge}
    </div>
    <div class="sz-legs">${legsHtml}</div>
    <div class="slip-zoom-foot">
      ${ppLink ? `<a class="slip-cta sz-cta" href="${escapeHtml(ppLink)}" target="_blank" rel="noopener">Open PrizePicks Slip →</a>` : `<span class="sz-foot-note">${st.legs.length} correlated legs${st.platform ? ` · ${escapeHtml(st.platform)}` : ""}</span>`}
      <button type="button" class="sz-close-btn" data-slip-zoom-close>Close</button>
    </div>`;
}

function slipZoomComboHtml(c, idx) {
  const gameKeys = c.combo.map((x) => gameKeyOf(x.r)).filter(Boolean);
  const hasSameGame = new Set(gameKeys).size < gameKeys.length;
  const href = ppShareLink(c.combo.map((x) => x.r));
  const missing = c.combo.filter((x) => !findPpId(x.r)).map((x) => x.r.player);
  const cta = href
    ? `<a class="slip-cta sz-cta" href="${escapeHtml(href)}" target="_blank" rel="noopener">Open PrizePicks Slip →</a>`
    : `<span class="sz-foot-note">${ppCatalogPending ? "Loading projection id…" : missing.length ? `Missing projection id: ${escapeHtml(missing.join(", "))}` : "No projection id"}</span>`;
  const cls = c.edge >= 0 ? "pos" : "neg";
  const legsHtml = c.combo.map((x, i) => {
    const gm = x.r.game || (typeof matchup === "function" ? matchup(x.r) : "") || "";
    return `<div class="sz-leg">
      <div class="sz-leg-num">${i + 1}</div>
      <img class="sz-head" src="${escapeHtml(x.r.headshot || FALLBACK_HEAD)}" alt="" loading="lazy" decoding="async" onerror="this.src='${FALLBACK_HEAD}'">
      <div class="sz-leg-main">
        <div class="sz-leg-player">${escapeHtml(x.r.player)}</div>
        <div class="sz-leg-line">${slipZoomSidePill(x.r.side)} <span class="sz-line">${escapeHtml(String(slipLine(x.r) ?? ""))}</span> <span class="sz-stat">${escapeHtml(x.r.stat || "")}</span></div>
        ${gm ? `<div class="sz-leg-game">${escapeHtml(gm)}</div>` : ""}
      </div>
      <div class="sz-leg-right">
        <span class="sz-hit"><small>Hit</small>${(x.p * 100).toFixed(1)}%</span>
      </div>
    </div>`;
  }).join("");
  return `${slipZoomHead("PrizePicks Combo")}
    <div class="slip-zoom-hero">
      <div class="sz-hero-main">
        <div class="sz-badges">
          <span class="corr-badge-plat">#${idx + 1} · ${state.slipSize}-Pick ${escapeHtml(c.pay.label)}</span>
          ${hasSameGame ? `<span class="corr-badge-game">Same-Game Correlated</span>` : ""}
          <span class="corr-badge-game">PrizePicks</span>
        </div>
        <h2 class="sz-title" id="slipZoomTitle">${state.slipSize}-Pick PrizePicks Slip · ${escapeHtml(c.pay.label)}</h2>
        <div class="sz-sub">Rank #${idx + 1} · ${c.combo.length} legs · Break-even ${(c.pay.be * 100).toFixed(1)}%</div>
      </div>
      <div class="sz-summary ${cls}"><span>Edge</span><b>${c.edge >= 0 ? "+" : ""}${c.edge.toFixed(1)}%</b></div>
    </div>
    <div class="sz-legs">${legsHtml}</div>
    <div class="sz-metrics">
      <div><span>Cash %</span><b>${c.cash.toFixed(1)}%</b></div>
      <div><span>Break-Even</span><b>${(c.pay.be * 100).toFixed(1)}%</b></div>
      <div><span>Edge</span><b class="${cls}">${c.edge >= 0 ? "+" : ""}${c.edge.toFixed(1)}%</b></div>
      <div><span>Payout</span><b>${escapeHtml(c.pay.label)}</b></div>
    </div>
    <div class="slip-zoom-foot">
      ${cta}
      <button type="button" class="sz-close-btn" data-slip-zoom-close>Close</button>
    </div>`;
}

function openSlipZoom(kind, idx) {
  let html = "";
  if (kind === "corr") {
    const st = getDisplayCorrStacks()[idx];
    if (!st) return;
    html = slipZoomCorrHtml(st);
  } else if (kind === "combo") {
    const c = slipCombos(state.slipSize)[idx];
    if (!c) return;
    html = slipZoomComboHtml(c, idx);
  } else return;
  const el = slipZoomEl();
  const card = $("slipZoomCard");
  card.innerHTML = html;
  // Keep the footer pinned below a separately scrolling body so it never covers legs.
  const foot = card.querySelector(".slip-zoom-foot");
  const body = document.createElement("div");
  body.className = "slip-zoom-scroll";
  while (card.firstChild && card.firstChild !== foot) body.appendChild(card.firstChild);
  card.insertBefore(body, foot || null);
  card.dataset.kind = kind;
  slipZoomReturnFocus = document.activeElement;
  el.hidden = false;
  document.body.classList.add("slip-zoom-open");
  card.scrollTop = 0;
  const sc = card.querySelector(".slip-zoom-scroll");
  if (sc) sc.scrollTop = 0;
  requestAnimationFrame(() => { el.classList.add("in"); card.focus({ preventScroll: true }); });
}

function closeSlipZoom() {
  const el = $("slipZoom");
  if (!el || el.hidden) return;
  el.hidden = true;
  el.classList.remove("in");
  document.body.classList.remove("slip-zoom-open");
  try { if (slipZoomReturnFocus) slipZoomReturnFocus.focus({ preventScroll: true }); } catch (_) {}
  slipZoomReturnFocus = null;
}

function slipZoomIsOpen() {
  const el = $("slipZoom");
  return !!(el && !el.hidden);
}

document.addEventListener("click", (e) => {
  const card = e.target.closest(".slip-zoomable[data-slip-zoom]");
  if (!card) return;
  if (e.target.closest("button, a, input, select, textarea, label")) return;
  if (window.getSelection && String(window.getSelection()).length > 0) return;
  openSlipZoom(card.dataset.slipZoom, Number(card.dataset.slipIdx));
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && slipZoomIsOpen()) {
    e.stopPropagation();
    closeSlipZoom();
  }
}, true);

function createCorrelatedStackFromLegs(legs, opts) {
  const clean = (legs || []).filter((l) => l && l.player);
  if (!clean.length) return null;
  const books = [...new Set(clean.map((l) => l.book || BOOK_BY_KEY[l.bookKey]?.name || "Board").filter(Boolean))];
  const platform = opts?.platform || (books.length === 1 ? books[0] : "Multi-Book");
  const bookKey = books.length === 1 ? (clean[0].bookKey || "board") : "mixed";
  const sides = [...new Set(clean.map((l) => l.side).filter(Boolean))];
  const sideWord = sides.length === 1 ? `${sides[0]}s` : "Plays";
  const game = opts?.game || clean[0].game || "Same Game";
  const sport = opts?.sport || clean[0].sport || "";
  const when = clean.map((l) => l.when).filter(Boolean).sort()[0] || opts?.when || "";
  const startMs = betStartMs({ when }) || null;
  const slateDate = ctDateKey(when || new Date());
  const normalizedLegs = clean.map((l) => ({
    ...l,
    when: l.when || when,
    startMs: betStartMs(l) || startMs,
    slateDate: l.slateDate || ctDateKey(l.when || when || new Date()),
  }));

  const stack = {
    id: `stack_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    createdAt: Date.now(),
    game,
    gameKey: opts?.gameKey || clean[0].gameKey || "",
    sport,
    when,
    startMs,
    slateDate,
    platform,
    bookKey,
    label: `Same Game · ${normalizedLegs.length} ${platform} ${sideWord}`,
    legs: normalizedLegs,
  };
  state.corrStacks = [stack, ...(state.corrStacks || [])].slice(0, 20);
  saveCorrStacks();

  // Also save individual legs to My Bets (deduplicated) and PP legs to Slip
  const stackMoveIndex = mbIndex(normalizedLegs);
  let addedPicks = 0;
  normalizedLegs.forEach((leg) => {
    const pickObj = {
      player: leg.player,
      stat: leg.stat,
      side: leg.side,
      line: leg.line,
      bookKey: leg.bookKey || "board",
      book: leg.book || BOOK_BY_KEY[leg.bookKey]?.name || "Board",
      price: leg.price ?? null,
      sport: leg.sport || sport,
      game: leg.game || game,
      when: leg.when || when,
      startMs: leg.startMs || startMs,
      slateDate: leg.slateDate || slateDate,
      headshot: leg.headshot || "",
      event_id: leg.event_id || "",
      market: leg.market || "",
      pp_id: leg.pp_id || "",
      pct_to_hit: leg.pct_to_hit ?? null,
      edge: leg.edge ?? null,
    };
    const id = pickId(pickObj);
    if (!state.picks.some((p) => p.id === id)) {
      state.picks.unshift({ ...withSavedBetSnapshot(pickObj, stackMoveIndex), id });
      addedPicks++;
    }
    if (leg.bookKey === "prizepicks") {
      const liveRow = rowForPick({ player: leg.player, stat: leg.stat, side: leg.side, line: leg.line });
      addToSlip(liveRow || {
        player: leg.player, stat: leg.stat, side: leg.side, line: leg.line,
        sport: leg.sport || sport, game: leg.game || game, headshot: leg.headshot || "",
        event_id: leg.event_id || "", market: leg.market || "",
        commence_time: leg.when || when, when: leg.when || when,
        startMs: leg.startMs || startMs, slateDate: leg.slateDate || slateDate,
        pct_to_hit: leg.pct_to_hit, pp_id: leg.pp_id || "",
      }, { quiet: true });
    }
  });
  if (addedPicks) savePicks();
  updateBetsTab();
  updateSlipTab();
  renderSlip();
  renderBets();
  toast(`Stacked ${normalizedLegs.length} ${platform} legs into Bet Slips & My Bets`);
  return stack;
}

function saveSlip() {
  try {
    localStorage.setItem("ev_pp_slip", JSON.stringify(state.slip.map((r) => {
      const when = r.commence_time || r.when || "";
      return {
        player: r.player, stat: r.stat, side: r.side, line: r.line,
        pp_line: slipLine(r),
        pp_id: ppId(r), sport: r.sport, game: r.game || matchup(r), headshot: r.headshot,
        event_id: r.event_id, market: r.market,
        when, startMs: betStartMs({ when, startMs: r.startMs }), slateDate: r.slateDate || ctDateKey(when || new Date()),
        pct_to_hit: r.pct_to_hit, true_point: r.true_point,
      };
    })));
  } catch (_) {}
}

function restoreSlip() {
  if (state.slip.length) return;
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem("ev_pp_slip") || "[]"); } catch (_) { return; }
  if (!Array.isArray(saved) || !saved.length) return;
  const props = boardProps();
  state.slip = saved.map((s) => {
    const want = Number(s?.pp_line ?? s?.line);
    const exact = Number.isFinite(want) ? props.find((r) => r.dfs?.prizepicks && sameSlipLeg(s, r)
      && Math.abs(Number(r.dfs.prizepicks.line ?? r.line) - want) <= 0.01) : null;
    return exact || s;
  }).filter(Boolean).slice(0, 10);
  state.slip.forEach(hydrateSlipRow);
}

function renderSlip() {
  updateSlipTab();
  renderPrunedNotes();
  renderSizingBar("slipSizingBar");

  const corrWrap = $("slipCorrWrap");
  if (corrWrap) corrWrap.innerHTML = renderCorrStacksHtml();

  const legCount = $("slipLegCount");
  if (legCount) legCount.textContent = `${state.slip.length} leg${state.slip.length === 1 ? "" : "s"}`;

  const list = $("slipList");
  if (list) {
    list.innerHTML = state.slip.length ? state.slip.map((r, i) => {
      const pct = slipProb(r);
      const gm = r.game || matchup(r) || "";
      return `<div class="slip-leg">
        <img src="${escapeHtml(r.headshot || FALLBACK_HEAD)}" alt="" loading="lazy" decoding="async" onerror="this.src='${FALLBACK_HEAD}'">
        <div class="slip-leg-info">
          <div class="player">${escapeHtml(r.player)}</div>
          <div class="slip-leg-meta">
            ${sideTag(r.side)} <span class="line-num">${slipLine(r) ?? ""}</span> <span>${escapeHtml(r.stat)}</span>
            ${pct != null ? `<span class="gp-price-pill">${(pct * 100).toFixed(1)}%</span>` : ""}
          </div>
          ${gm ? `<div class="game" style="margin-top:2px">${escapeHtml(gm)}</div>` : ""}
          ${(() => { const bk = bestSlipBookForRow(r); const btn = bk ? bookBetBtnHtml(r, bk, { line: slipLine(r) }) : ""; return btn ? `<div class="slip-leg-links">${btn}</div>` : ""; })()}
        </div>
        <button type="button" class="slip-leg-rm" data-slip="${i}" title="Remove leg" aria-label="Remove leg">&times;</button>
      </div>`;
    }).join("") : `<div class="line-note" style="grid-column:1/-1;padding:6px 2px">No PrizePicks builder legs yet — click <b>+ slip</b> on any board row or player popup to compute multi-pick cash % combos.</div>`;
  }

  const sizes = $("slipSizes");
  if (sizes) {
    sizes.innerHTML = [2, 3, 4, 5, 6].map((n) => {
      const best = slipCombos(n)[0];
      const mark = !best ? "need legs" : `best ${best.edge >= 0 ? "+" : ""}${best.edge.toFixed(1)}%`;
      return `<button type="button" data-slip-size="${n}" class="${state.slipSize === n ? "on" : ""}">${n}-Pick · ${SLIP_PAY[n].label}<small>${mark}</small></button>`;
    }).join("");
  }

  const rows = slipCombos(state.slipSize);
  const bestEdgeOverall = rows[0]?.edge ?? null;
  const kpis = $("slipKpis");
  if (kpis) {
    const corrCount = getDisplayCorrStacks().length;
    kpis.innerHTML = `
      <div class="slip-kpi"><span>Stacks</span><b>${corrCount}</b></div>
      <div class="slip-kpi"><span>PP Legs</span><b>${state.slip.length}</b></div>
      <div class="slip-kpi"><span>Best ${state.slipSize}P Edge</span><b class="${bestEdgeOverall != null && bestEdgeOverall >= 0 ? "good" : ""}">${bestEdgeOverall == null ? "—" : `${bestEdgeOverall >= 0 ? "+" : ""}${bestEdgeOverall.toFixed(1)}%`}</b></div>
    `;
  }

  const slipRows = state.slip || [];
  const unresolved = slipRows.filter((r) => !findPpId(r));
  if (unresolved.length && !ppCatalogPending) {
    const sportsLeft = [...new Set(unresolved.flatMap((r) => {
      const s = String(r.sport || "").toUpperCase();
      return s && PP_SHEET_CSV[s] ? [s] : ["NFL", "CFB", "NBA"];
    }))].filter((s) => PP_SHEET_CSV[s] && !ppCatalogDone.has(s));
    if (sportsLeft.length) ensurePpCatalog(slipRows).then(() => renderSlip());
  }

  const combosWrap = $("slipCombosWrap");
  if (combosWrap) {
    combosWrap.innerHTML = rows.map((c, idx) => {
      const gameKeys = c.combo.map((x) => gameKeyOf(x.r)).filter(Boolean);
      const hasSameGame = new Set(gameKeys).size < gameKeys.length;
      const href = ppShareLink(c.combo.map((x) => x.r));
      const missing = c.combo.filter((x) => !findPpId(x.r)).map((x) => x.r.player);
      const cta = href
        ? `<a class="slip-cta" href="${escapeHtml(href)}" target="_blank" rel="noopener">Place ${state.slipSize}-Pick on PrizePicks →</a>`
        : `<span class="line-note">${ppCatalogPending ? "Loading projection id…" : missing.length ? `Missing projection id: ${escapeHtml(missing.join(", "))}` : "No projection id"}</span>`;
      const cls = c.edge >= 0 ? "good" : "bad";
      const legsHtml = c.combo.map((x) => `<div class="slip-combo-leg">
        <div><b>${escapeHtml(x.r.player)}</b> ${sideTag(x.r.side)} <span class="line-num">${slipLine(x.r) ?? ""}</span> ${escapeHtml(x.r.stat)}</div>
        <span class="gp-price-pill">${(x.p * 100).toFixed(1)}%</span>
      </div>`).join("");
      return `<article class="slip-combo-card slip-zoomable ${c.edge >= 0 ? "ev-pos" : ""}" data-slip-zoom="combo" data-slip-idx="${idx}" title="Click to enlarge this slip">
        <div class="slip-combo-head">
          <div class="slip-combo-badges">
            <span class="corr-badge-plat">#${idx + 1} · ${state.slipSize}-Pick ${c.pay.label}</span>
            ${hasSameGame ? `<span class="corr-badge-game">Same-Game Correlated</span>` : ""}
          </div>
          <div class="corr-head-right">
            <span class="pct ${cls}">${c.edge >= 0 ? "+" : ""}${c.edge.toFixed(1)}%</span>
            ${SLIP_ZOOM_ICO}
          </div>
        </div>
        <div class="slip-combo-legs">${legsHtml}</div>
        <div class="slip-metrics">
          <div><span>Cash %</span><b>${c.cash.toFixed(1)}%</b></div>
          <div><span>Break-Even</span><b>${(c.pay.be * 100).toFixed(1)}%</b></div>
          <div><span>Edge</span><b class="${cls}">${c.edge >= 0 ? "+" : ""}${c.edge.toFixed(1)}%</b></div>
          <div><span>Payout</span><b>${c.pay.label}</b></div>
        </div>
        ${(() => {
          const ks = kellyStakeFor({ p: c.cash / 100, mult: c.pay.mult || (1 / c.pay.be) });
          const evCls = ks.evDollar >= 0 ? "good" : "bad";
          return `<div class="slip-kelly-row"><div><span>Rec Stake (${ks.modeLabel})</span><b>$${ks.stake.toFixed(2)}</b></div><div><span>Expected EV</span><b class="${evCls}">${ks.evDollar >= 0 ? "+$" + ks.evDollar.toFixed(2) : "-$" + Math.abs(ks.evDollar).toFixed(2)}</b></div><div><span>Est. Payout</span><b>$${ks.estPayout.toFixed(2)}</b></div></div>`;
        })()}
        <div class="slip-combo-foot">${cta}</div>
      </article>`;
    }).join("");
  }

  const empty = $("slipEmpty");
  if (empty) {
    const need = state.slipSize - state.slip.length;
    const quiet = state.slip.filter((r) => slipProb(r) == null).map((r) => r.player);
    empty.style.display = rows.length ? "none" : "block";
    empty.textContent = state.slip.length < 2
      ? "Add at least 2 PrizePicks props with + slip to generate ranked combos."
      : need > 0
        ? `Add ${need} more leg${need === 1 ? "" : "s"} for a ${state.slipSize}-pick.`
        : quiet.length
          ? `${quiet.join(", ")} ${quiet.length === 1 ? "has" : "have"} no hit rate, so a ${state.slipSize}-pick cannot include ${quiet.length === 1 ? "that leg" : "those legs"}.`
          : "No combo at this size. Two props on the same player are not paired.";
  }
  saveSlip();
}

function addToSlip(row, opts) {
  if (!row) return false;
  const quiet = !!(opts && opts.quiet);
  const key = `${row.player}|${row.stat}|${row.side}|${row.line}`;
  if (state.slip.some((s) => `${s.player}|${s.stat}|${s.side}|${s.line}` === key)) {
    if (!quiet) toast(`${row.player} is already on the slip`);
    return false;
  }
  if (state.slip.length >= 10) {
    if (!quiet) toast("Slip is full at 10 legs");
    return false;
  }
  state.slip.push(row);
  renderSlip();
  if (!quiet) toast(`Added ${row.player} ${row.side} ${slipLine(row) ?? ""} ${row.stat}`);
  return true;
}

function toast(msg) {
  let el = $("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    el.style.cssText = "position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#173056;color:#fff;padding:10px 16px;border-radius:8px;font-size:13px;font-weight:700;z-index:100;box-shadow:0 4px 12px rgba(0,0,0,.4);";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(el._t);
  el._t = setTimeout(() => { el.hidden = true; }, 1600);
}

function renderGames() {
  const wrap = $("gamesWrap");
  if (!wrap) return;
  const showGames = state.section === "games";
  wrap.style.display = showGames ? "block" : "none";
  if (!showGames) return;
  const games = (state.data.games || []).filter((g) => !hasStarted(g.commence_time) && matchesWhen(g.commence_time));
  const k = state.data.kalshi || {};
  const ranked = games.map((g) => {
    const edge = gameBestEdge(g, k);
    return { ...g, edge };
  }).sort((a, b) => (b.edge ?? -999) - (a.edge ?? -999));
  const hot = [...(k.ml || []), ...(k.spread || []), ...(k.total || [])]
    .filter((m) => (m.dollar || 0) > 0)
    .sort((a, b) => (b.dollar || 0) - (a.dollar || 0))
    .slice(0, 8);
  const slateCash = hot[0]?.slate_dollar;
  const hotHtml = hot.length ? `<div class="ticker" style="margin-bottom:10px">${hot.map((m) =>
    `<span class="tick"><b>kalshi</b> ${escapeHtml((m.title || "").slice(0, 36))} ${m.implied != null ? m.implied + "¢" : ""} ${moneyShort(m.dollar)}${m.pct_slate != null ? ` · ${m.pct_slate}% slate` : ""}</span>`
  ).join("")}${slateCash ? `<span class="tick"><b>slate</b> ${moneyShort(slateCash)}</span>` : ""}</div>` : "";
  wrap.querySelector(".kalshi-hot")?.remove();
  if (hotHtml) {
    const div = document.createElement("div");
    div.className = "kalshi-hot";
    div.innerHTML = hotHtml;
    wrap.insertBefore(div, wrap.firstChild);
  }
  $("gamesBody").innerHTML = ranked.map((g) => {
    const edge = g.edge;
    return `<tr>
      <td><div class="player">${escapeHtml(g.game)}</div><div class="game"><span class="sport-tag">${escapeHtml(g.sport || "")}</span> ${escapeHtml(fmtWhen(g.commence_time))}</div></td>
      <td class="line-stack"><div class="line-num">${g.spread == null ? "—" : `${escapeHtml(abbr(g.home_team, g) || "Home")} ${Number(g.spread) > 0 ? "+" : ""}${g.spread}`}</div>${g.spread_proj != null ? `<div class="line-note">proj ${g.spread_proj}</div>` : ""}</td>
      <td class="line-stack"><div class="line-num">${g.total ?? "—"}</div>${g.total_proj != null ? `<div class="line-note">proj ${g.total_proj}</div>` : ""}</td>
      <td class="price">${american(g.ml_away)}<div class="line-note">${bookImplied(g.ml_away) != null ? bookImplied(g.ml_away).toFixed(1) + "%" : ""}</div></td>
      <td class="price">${american(g.ml_home)}<div class="line-note">${bookImplied(g.ml_home) != null ? bookImplied(g.ml_home).toFixed(1) + "%" : ""}</div></td>
      <td>${kalshiCell(k.ml, g, "win")}</td>
      <td>${kalshiCell(k.spread, g, "cover")}</td>
      <td>${kalshiCell(k.total, g, "total")}</td>
      <td class="${edge != null && edge >= 0 ? "" : "muted"}">${edge == null ? "—" : (edge > 0 ? "+" : "") + edge.toFixed(1)}</td>
    </tr>`;
  }).join("");
  $("gamesEmpty").style.display = games.length ? "none" : "block";
  $("count").textContent = `${games.length} games · Kalshi ML ${(k.ml || []).length}`;
  renderSlip();
}

function allKalshiMarkets() {
  const k = state.data?.kalshi || {};
  return [
    ...(k.ml || []).map((m) => ({ ...m, kind: m.kind || "ml", bucket: "game", source: "kalshi", url: kalshiMarketUrl(m) })),
    ...(k.spread || []).map((m) => ({ ...m, kind: m.kind || "spread", bucket: "game", source: "kalshi", url: kalshiMarketUrl(m) })),
    ...(k.total || []).map((m) => ({ ...m, kind: m.kind || "total", bucket: "game", source: "kalshi", url: kalshiMarketUrl(m) })),
    ...(k.props || []).map((m) => ({ ...m, bucket: "props", source: "kalshi", url: kalshiMarketUrl(m) })),
  ];
}

function allPolymarketMarkets() {
  const pm = state.data?.polymarket || {};
  const raw = [
    ...(pm.ml || []).map((m) => ({ ...m, kind: m.kind || "ml", bucket: "game", source: "polymarket", url: polymarketUrl(m) })),
    ...(pm.spread || []).map((m) => ({ ...m, kind: m.kind || "spread", bucket: "game", source: "polymarket", url: polymarketUrl(m) })),
    ...(pm.total || []).map((m) => ({ ...m, kind: m.kind || "total", bucket: "game", source: "polymarket", url: polymarketUrl(m) })),
    ...(pm.props || []).map((m) => ({ ...m, bucket: "props", source: "polymarket", url: polymarketUrl(m) })),
  ];
  const seen = new Set();
  return raw.filter((m) => {
    const k = m.slug || m.id || `${m.event_slug}|${m.title}`;
    if (!k || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

function renderVolume() {
  const wrap = $("volumeWrap");
  if (!wrap) return;
  wrap.style.display = state.section === "volume" ? "block" : "none";
  if (state.section !== "volume") return;
  const kAll = allKalshiMarkets();
  const pmAll = allPolymarketMarkets();
  const srcPicks = $("volSourcePicks");
  if (srcPicks) {
    const srcOpts = [
      ["all", `All (${kAll.length + pmAll.length})`],
      ["kalshi", `Kalshi (${kAll.length})`],
      ["polymarket", `Polymarket (${pmAll.length})`],
    ];
    srcPicks.innerHTML = srcOpts.map(([k, lab]) =>
      `<button type="button" class="book-pick ${(state.volSource || "all") === k ? "on" : ""}" data-vsrc="${k}">${lab}</button>`
    ).join("");
  }
  const picks = $("volPicks");
  if (picks) {
    const opts = [
      ["all", "All"],
      ["game", "Game bets"],
      ["ml", "Moneyline"],
      ["spread", "Spread"],
      ["total", "Totals"],
      ["props", "Props"],
    ];
    picks.innerHTML = opts.map(([k, lab]) =>
      `<button type="button" class="book-pick ${state.volFilter === k ? "on" : ""}" data-vol="${k}">${lab}</button>`
    ).join("");
  }
  const q = ($("q")?.value || "").trim().toLowerCase();
  const filt = state.volFilter || "game";
  const srcFilt = state.volSource || "all";
  const combined = srcFilt === "kalshi" ? kAll : srcFilt === "polymarket" ? pmAll : [...kAll, ...pmAll];
  const rows = combined
    .filter((m) => {
      if (filt === "all") return true;
      if (filt === "game") return m.bucket === "game";
      if (filt === "props") return m.bucket === "props";
      return m.kind === filt;
    })
    .filter((m) => !q || `${m.title} ${m.subtitle} ${m.kind} ${m.source}`.toLowerCase().includes(q))
    .sort((a, b) => {
      const key = state.volSortKey || "dollar";
      const dir = state.volSortDir === "asc" ? 1 : -1;
      const va = Number(a[key] ?? (key === "oi" ? a.liquidity : null) ?? -Infinity);
      const vb = Number(b[key] ?? (key === "oi" ? b.liquidity : null) ?? -Infinity);
      return (va - vb) * dir;
    });
  const slate = rows.reduce((s, m) => s + (Number(m.dollar) || 0), 0);
  const vKey = state.volSortKey || "dollar";
  const vDir = state.volSortDir || "desc";
  $("volumeWrap")?.querySelectorAll("th[data-vsort]").forEach((th) => {
    const on = th.dataset.vsort === vKey;
    th.classList.toggle("sort-active", on);
    th.classList.toggle("sort-asc", on && vDir === "asc");
    th.classList.toggle("sort-desc", on && vDir !== "asc");
  });
  $("volumeBody").innerHTML = rows.slice(0, 200).map((m, i) => {
    const srcCls = m.source === "polymarket" ? "pm" : "kal";
    const srcLbl = m.source === "polymarket" ? "PM" : "KAL";
    const oiOrLiq = m.oi != null ? Math.round(m.oi).toLocaleString() : (m.liquidity != null && m.liquidity > 0 ? moneyShort(m.liquidity) : "—");
    return `<tr>
    <td>${i + 1}</td>
    <td><div class="player"><span class="vol-src-tag ${srcCls}">${srcLbl}</span><a class="mkt-link" href="${escapeHtml(m.url || "#")}" target="_blank" rel="noopener">${escapeHtml(m.title || m.ticker || "")}<span class="ext-arr">↗</span></a></div>
      <div class="game">${escapeHtml((m.kind || "").toUpperCase())} · ${escapeHtml((m.subtitle || "").slice(0, 44))}</div></td>
    <td class="price">${centsWithAmerican(m.implied)}</td>
    <td>${volBadgeHtml(m.dollar, { bucket: m.bucket, showTier: true })}</td>
    <td>${m.pct_event != null ? m.pct_event + "%" : "—"}</td>
    <td>${m.pct_slate != null ? m.pct_slate + "%" : "—"}</td>
    <td>${moneyShort(m.dollar_24h) || "—"}</td>
    <td>${oiOrLiq}</td>
  </tr>`;
  }).join("");
  $("volumeEmpty").style.display = rows.length ? "none" : "block";
  const srcDesc = srcFilt === "kalshi" ? "Kalshi" : srcFilt === "polymarket" ? "Polymarket" : (pmAll.length ? "Kalshi + Polymarket" : "Kalshi");
  $("count").textContent = `${rows.length} ${srcDesc} markets · ${moneyShort(slate) || "$0"} shown`;
  $("updated").textContent = `Updated ${fmtFreshness(state.data?.updated)} · ${srcDesc} volume`;
}

function renderTicker() {
  const bar = $("newsTicker");
  const track = $("tickerTrack");
  if (!bar || !track) return;
  const news = state.intel?.news || [];
  const show = news.length && state.section !== "games";
  bar.hidden = !show;
  if (!show) return;
  const sig = news.slice(0, 18).map((n) => n.headline || "").join("|");
  if (state._tickerSig === sig && track.childElementCount) return;
  state._tickerSig = sig;
  track.innerHTML = news.slice(0, 18).map((n) =>
    `<a class="ticker-item" href="${escapeHtml(n.url || "#")}" target="_blank" rel="noopener"><b>${escapeHtml(n.source || "")}</b> ${escapeHtml(n.headline || "")}</a>`
  ).join("");
}

function renderNews() {
  const wrap = $("newsWrap");
  if (!wrap) return;
  wrap.style.display = state.section === "news" ? "block" : "none";
  if (state.section !== "news") return;
  const news = state.intel?.news || [];
  const q = ($("q")?.value || "").trim().toLowerCase();
  const rows = news.filter((n) => !q || `${n.headline} ${n.description} ${n.source}`.toLowerCase().includes(q));
  $("newsBody").innerHTML = rows.map((n) => {
    const names = (n.players || []).map((id) => playerByGsis(id)?.name || id).filter(Boolean);
    return `<tr>
      <td>${escapeHtml(n.source || "")}</td>
      <td><a class="player-btn" href="${escapeHtml(n.url || "#")}" target="_blank" rel="noopener">${escapeHtml(n.headline || "")}</a>
        <div class="game">${escapeHtml((n.description || "").slice(0, 140))}</div></td>
      <td class="muted">${escapeHtml(n.published || "")}</td>
      <td>${escapeHtml(names.join(", ") || "—")}</td>
    </tr>`;
  }).join("");
  $("newsEmpty").style.display = rows.length ? "none" : "block";
  $("count").textContent = `${rows.length} headlines · pulled ${fmtWhen(state.intel?.news_pulled_at)}`;
}

function renderInjuries() {
  const wrap = $("injWrap");
  if (!wrap) return;
  wrap.style.display = state.section === "injuries" ? "block" : "none";
  if (state.section !== "injuries") return;
  const q = ($("q")?.value || "").trim().toLowerCase();
  const rows = (state.intel?.injuries || []).filter((r) =>
    !q || `${r.name} ${r.team} ${r.report_status} ${r.report_injury}`.toLowerCase().includes(q)
  );
  $("injBody").innerHTML = rows.map((r) => `<tr>
    <td><div class="player-row">${headshotTag(r.headshot)}<button type="button" class="player-btn" data-player="${escapeHtml(r.name)}">${escapeHtml(r.name || "")}</button></div></td>
    <td>${escapeHtml(r.team || "")}</td>
    <td>${escapeHtml(r.pos || "")}</td>
    <td>${injPill({ status: r.report_status, injury: r.report_injury }) || "—"}</td>
    <td>${escapeHtml(r.report_injury || r.practice_injury || "—")}</td>
    <td class="muted">${escapeHtml(r.practice_status || "—")}</td>
    <td class="muted">${r.season || ""} w${r.week || "—"}</td>
  </tr>`).join("");
  $("injEmpty").style.display = rows.length ? "none" : "block";
  const note = state.intel?.has_2026_logs ? "" : " · 2025 season file until Week 1 2026";
  $("count").textContent = `${rows.length} injury rows · latest ${state.intel?.injury_season || ""}w${state.intel?.injury_week || ""}${note}`;
}

function renderLogs() {
  const wrap = $("logsWrap");
  if (!wrap) return;
  wrap.style.display = state.section === "logs" ? "block" : "none";
  if (state.section !== "logs") return;
  const q = ($("q")?.value || "").trim().toLowerCase();
  const team = ($("team")?.value || "").trim();
  const teamAb = team ? abbr(team, { sport: "NFL" }) : "";
  const players = Object.values(state.intel?.players || {}).filter((p) => {
    if (!["QB", "RB", "WR", "TE", "K"].includes(p.pos)) return false;
    if (teamAb && abbr(p.team, { sport: "NFL" }) !== teamAb) return false;
    if (q && !`${p.name} ${p.team} ${p.pos}`.toLowerCase().includes(q)) return false;
    return (state.intel?.logs?.[p.gsis_id] || []).length;
  });
  const ranked = players.map((p) => {
    const recs = intelLogs(p.gsis_id);
    const last = recs[recs.length - 1];
    const inj = (state.intel?.injuries || []).find((i) => i.gsis_id === p.gsis_id);
    return {
      ...p, last, inj,
      rec: avgLogs(recs, "rec"), tgt: avgLogs(recs, "tgt"), recy: avgLogs(recs, "rec_yds"),
      rush: avgLogs(recs, "rush_yds"), car: avgLogs(recs, "car"),
      pass: avgLogs(recs, "pass_yds"), ppr: avgLogs(recs, "ppr"),
    };
  }).sort((a, b) => {
    const key = state.logsSortKey || "ppr";
    const dir = state.logsSortDir === "asc" ? 1 : -1;
    const va = a[key];
    const vb = b[key];
    if (typeof va === "string" || typeof vb === "string") return String(va || "").localeCompare(String(vb || "")) * dir;
    return ((Number(va) || 0) - (Number(vb) || 0)) * dir;
  });
  $("logsBody").innerHTML = ranked.map((p) => `<tr>
    <td><div class="player-row">${headshotTag(p.headshot)}<button type="button" class="player-btn" data-player="${escapeHtml(p.name)}">${escapeHtml(p.name)}</button></div></td>
    <td>${escapeHtml(p.pos || "")}</td>
    <td>${escapeHtml(p.team || "")}</td>
    <td class="logs-mini">${p.last ? `${p.last.season} w${p.last.week} vs ${escapeHtml(p.last.opp || "")}` : "—"}</td>
    <td class="logs-mini">${p.rec ?? "—"} / ${p.tgt ?? "—"}</td>
    <td class="logs-mini">${p.recy ?? "—"}</td>
    <td class="logs-mini">${p.car ?? "—"}-${p.rush ?? "—"}</td>
    <td class="logs-mini">${p.pass ?? "—"}</td>
    <td class="logs-mini">${p.ppr ?? "—"}</td>
    <td>${p.inj ? injPill({ status: p.inj.report_status, injury: p.inj.report_injury }) : `<span class="muted">${state.intel?.has_2026_logs ? "" : "2025 logs"}</span>`}</td>
  </tr>`).join("");
  $("logsEmpty").style.display = ranked.length ? "none" : "block";
  $("count").textContent = `${ranked.length} skill players · seasons ${(state.intel?.log_seasons || []).join(", ") || "n/a"}`;
}

function bestOver(rows, stats) {
  return rows
    .filter((r) => r.side === "Over" || r.side === "Yes")
    .filter((r) => !stats || stats.has(r.stat))
    .sort((a, b) => (b.pct_to_hit || 0) - (a.pct_to_hit || 0));
}

function playerTeamGuess(row) {
  return row.nfl_team || intelPlayer(row.player)?.team || "";
}

function buildStackGames() {
  const rows = (state.data?.props || []).filter((r) =>
    String(r.sport || "").toUpperCase() === "NFL" && !hasStarted(r.commence_time) && r.dfs?.prizepicks
  );
  const byGame = {};
  rows.forEach((r) => {
    const key = r.game || `${r.away_team} @ ${r.home_team}`;
    (byGame[key] ||= { game: key, row: r, players: {} }).players[r.player] ||= [];
    byGame[key].players[r.player].push(r);
    byGame[key].row = r;
  });
  const shape = $("stackShape")?.value || "all";
  return Object.values(byGame).map((g) => {
    const all = Object.values(g.players).flat();
    const passers = bestOver(all, PASS_STATS);
    const qbName = passers[0]?.player;
    const wr = bestOver(all.filter((r) => r.player !== qbName), CATCH_STATS);
    const rush = bestOver(all.filter((r) => r.player !== qbName), RUSH_STATS);
    const qbTeam = playerTeamGuess(passers[0] || {});
    const bring = rush.find((r) => {
      const team = playerTeamGuess(r);
      return team && qbTeam && team !== qbTeam;
    }) || rush[0];
    const mini = [passers[0], wr[0]].filter(Boolean);
    const dbl = [passers[0], wr[0], wr[1]].filter(Boolean);
    const gameStack = [passers[0], wr[0], wr[1], bring].filter(Boolean);
    const picks = shape === "mini" ? mini : shape === "double" ? dbl : shape === "game" ? gameStack : gameStack;
    const uniq = [];
    picks.forEach((p) => { if (p && !uniq.some((u) => u.player === p.player && u.stat === p.stat)) uniq.push(p); });
    const score = uniq.length ? uniq.reduce((s, r) => s + (r.pct_to_hit || 0), 0) / uniq.length : 0;
    return {
      game: g.game,
      total: g.row.total,
      spread: g.row.spread,
      home: g.row.home_team,
      away: g.row.away_team,
      when: g.row.commence_time,
      qb: passers[0],
      pass: wr.slice(0, 3),
      rush: rush.slice(0, 3),
      bring,
      picks: uniq,
      score,
    };
  }).filter((g) => g.qb || g.pass.length).sort((a, b) => (b.total || 0) - (a.total || 0) || b.score - a.score);
}

function renderStacks() {
  const wrap = $("stacksWrap");
  if (!wrap) return;
  wrap.style.display = state.section === "stacks" ? "block" : "none";
  if (state.section !== "stacks") return;
  const games = buildStackGames();
  $("stacksBody").innerHTML = games.map((g) => `
    <article class="stack-card">
      <div class="stack-top">
        <div>
          <div class="stack-game">${escapeHtml(g.game)}</div>
          <div class="stack-meta">${escapeHtml(fmtWhen(g.when))} · ${g.spread != null ? `spread ${g.spread}` : ""} ${g.total != null ? `· O/U ${g.total}` : ""}</div>
        </div>
        <div class="stack-score">${g.score ? g.score.toFixed(1) + "% avg hit" : ""}</div>
      </div>
      <div class="stack-grid">
        <div class="stack-col">
          <h4>QB / pass</h4>
          ${g.qb ? `<div class="stack-pick"><button type="button" class="player-btn" data-player="${escapeHtml(g.qb.player)}">${escapeHtml(g.qb.player)}</button><span>${escapeHtml(g.qb.stat)} ${g.qb.line ?? ""} · ${g.qb.pct_to_hit?.toFixed(1) || "—"}%</span></div>` : `<div class="muted">—</div>`}
        </div>
        <div class="stack-col">
          <h4>Same-team receivers</h4>
          ${g.pass.slice(0, 3).map((r) => `<div class="stack-pick"><button type="button" class="player-btn" data-player="${escapeHtml(r.player)}">${escapeHtml(r.player)}</button><span>${escapeHtml(r.stat)} ${r.line ?? ""} · ${r.pct_to_hit?.toFixed(1) || "—"}%</span></div>`).join("") || `<div class="muted">—</div>`}
        </div>
        <div class="stack-col">
          <h4>Bring-back / rush</h4>
          ${g.bring ? `<div class="stack-pick"><button type="button" class="player-btn" data-player="${escapeHtml(g.bring.player)}">${escapeHtml(g.bring.player)}</button><span>${escapeHtml(g.bring.stat)} ${g.bring.line ?? ""} · ${g.bring.pct_to_hit?.toFixed(1) || "—"}%</span></div>` : `<div class="muted">—</div>`}
        </div>
      </div>
    </article>
  `).join("");
  $("stacksEmpty").style.display = games.length ? "none" : "block";
  $("count").textContent = `${games.length} stack games`;
}

function setTab(view) {
  document.querySelectorAll(".tab[data-view]").forEach((b) => b.classList.toggle("on", b.dataset.view === view));
  document.querySelectorAll(".tab[data-section]").forEach((b) => b.classList.remove("on"));
  state.view = view;
}

function syncTabs() {
  const group = groupOf(state.view);
  const sectionOn = ["preview", "slip", "bets", "volume", "howto", "gamecast"].includes(state.section);
  document.querySelectorAll(".mgroup").forEach((b) => b.classList.toggle("on", !sectionOn && b.dataset.group === group));
  document.querySelectorAll(".tab[data-view]").forEach((b) => {
    const g = b.dataset.group;
    b.hidden = !!(g && g !== group);
    b.classList.toggle("on", !sectionOn && b.dataset.view === state.view);
  });
  document.querySelectorAll(".tab[data-section]").forEach((b) => b.classList.toggle("on", b.dataset.section === state.section));
  const note = $("groupNote");
  if (note) {
    const priced = group === "exchanges" || state.view === "dabble" || state.view === "betr";
    note.hidden = !priced || sectionOn;
    if (!note.hidden) {
      note.textContent = state.view === "dabble" || state.view === "betr"
        ? "Fair: sharp-weighted (Pinnacle/Circa 3x, US books 1x, soft 0.5x). Edge is sharp-weighted fair at this line minus this book's price. Outliers >8 pts are dropped."
        : "Fair: sharp-weighted (Pinnacle/Circa 3x, US books 1x, soft 0.5x). Edge is sharp-weighted traditional-book fair at this exact line minus effective exchange cost, net of platform fees (Kalshi 7%·p·(1-p), ProphetX 2% on win, Novig 1% on win). Outliers >8 pts are dropped.";
    }
  }
  const picksSel = $("picks");
  if (picksSel) {
    const prefix = state.view === "ud" ? "UD" : state.view === "pick6" ? "P6" : "PP";
    const table = state.view === "ud" ? UD_BE : state.view === "pick6" ? P6_BE : PP_BE;
    [...picksSel.options].forEach((opt) => {
      const n = Number(opt.value);
      if (table[n]) opt.textContent = `${prefix} ${n}-Pick (BE ${table[n].toFixed(1)}%)`;
    });
  }
  setMinMode(sectionOn ? state.market : group);
}

const MARKET_GROUPS = {
  dfs: ["pp", "ud", "pick6", "dabble", "betr", "ev", "all", "middles"],
  exchanges: ["prophetx", "novig", "kalshi", "polymarket"],
  books: ["books", "arb"],
};

function groupOf(view) {
  const hit = Object.entries(MARKET_GROUPS).find(([, views]) => views.includes(view));
  return hit ? hit[0] : "dfs";
}

function setMinMode(group) {
  const input = $("minPct");
  const name = document.querySelector("#minPctLabel .min-name");
  if (!input) return;
  if (group === "dfs" || group === "exchanges" || group === "books") state.market = group;
  const market = state.market || "dfs";
  const edge = market === "exchanges" || state.view === "dabble" || state.view === "betr";
  const key = edge ? "exchanges" : (market === "books" ? "books" : "dfs");
  const prev = state.minGroup || "dfs";
  if (prev !== key) {
    state.savedMin[prev] = input.value;
    input.value = state.savedMin[key] ?? (key === "exchanges" ? "0" : "50");
    state.minGroup = key;
  }
  if (name) name.textContent = edge ? "Min edge" : "Min %";
}

const NBA_CANON = {
  hawks: "Atlanta Hawks", celtics: "Boston Celtics", nets: "Brooklyn Nets",
  hornets: "Charlotte Hornets", bulls: "Chicago Bulls", cavaliers: "Cleveland Cavaliers",
  cavs: "Cleveland Cavaliers", mavericks: "Dallas Mavericks", mavs: "Dallas Mavericks",
  nuggets: "Denver Nuggets", pistons: "Detroit Pistons", warriors: "Golden State Warriors",
  rockets: "Houston Rockets", pacers: "Indiana Pacers", clippers: "LA Clippers",
  lakers: "Los Angeles Lakers", grizzlies: "Memphis Grizzlies", heat: "Miami Heat",
  bucks: "Milwaukee Bucks", timberwolves: "Minnesota Timberwolves", wolves: "Minnesota Timberwolves",
  pelicans: "New Orleans Pelicans", knicks: "New York Knicks", thunder: "Oklahoma City Thunder",
  magic: "Orlando Magic", "76ers": "Philadelphia 76ers", sixers: "Philadelphia 76ers",
  suns: "Phoenix Suns", blazers: "Portland Trail Blazers", kings: "Sacramento Kings",
  spurs: "San Antonio Spurs", raptors: "Toronto Raptors", jazz: "Utah Jazz",
  wizards: "Washington Wizards",
};

const NBA_ABBR = {
  "Atlanta Hawks": "ATL", "Boston Celtics": "BOS", "Brooklyn Nets": "BKN",
  "Charlotte Hornets": "CHA", "Chicago Bulls": "CHI", "Cleveland Cavaliers": "CLE",
  "Dallas Mavericks": "DAL", "Denver Nuggets": "DEN", "Detroit Pistons": "DET",
  "Golden State Warriors": "GSW", "Houston Rockets": "HOU", "Indiana Pacers": "IND",
  "LA Clippers": "LAC", "Los Angeles Lakers": "LAL", "Memphis Grizzlies": "MEM",
  "Miami Heat": "MIA", "Milwaukee Bucks": "MIL", "Minnesota Timberwolves": "MIN",
  "New Orleans Pelicans": "NOP", "New York Knicks": "NYK", "Oklahoma City Thunder": "OKC",
  "Orlando Magic": "ORL", "Philadelphia 76ers": "PHI", "Phoenix Suns": "PHX",
  "Portland Trail Blazers": "POR", "Sacramento Kings": "SAC", "San Antonio Spurs": "SAS",
  "Toronto Raptors": "TOR", "Utah Jazz": "UTA", "Washington Wizards": "WAS",
};

const NBA_FULL = new Set(Object.values(NBA_CANON));

function canonicalNbaTeam(name) {
  const raw = String(name || "").replace(/\s+/g, " ").trim();
  const low = raw.toLowerCase();
  if (!low) return "";
  if (low.includes("clipper")) return "LA Clippers";
  if (low.includes("laker")) return "Los Angeles Lakers";
  if (low.includes("trail blazer") || low === "blazers") return "Portland Trail Blazers";
  if (low.includes("76er") || low === "sixers") return "Philadelphia 76ers";
  if (NBA_CANON[low]) return NBA_CANON[low];
  const last = low.split(" ").pop();
  const full = NBA_CANON[last];
  if (!full) return raw;
  if (raw.split(" ").length === 1) return full;
  const words = low.split(" ");
  if (words.every((w) => full.toLowerCase().includes(w))) return full;
  return raw;
}

function gameKeyOf(row) {
  let away = row?.away_team;
  let home = row?.home_team;
  const g = String(row?.game || "");
  if ((!away || !home) && g.includes("@")) {
    const parts = g.split("@");
    away = away || parts[0].trim();
    home = home || parts.slice(1).join("@").trim();
  }
  away = away || "";
  home = home || "";
  if (sportOf(row) === "NBA") {
    const ca = canonicalNbaTeam(away);
    const ch = canonicalNbaTeam(home);
    if (NBA_FULL.has(ca)) away = ca;
    if (NBA_FULL.has(ch)) home = ch;
  }
  const a = abbr(away, row);
  const h = abbr(home, row);
  if (a && h) return `${a} @ ${h}`;
  return g.trim();
}

function teamPairKey(row) {
  const key = gameKeyOf(row);
  const parts = String(key || "").split("@").map((s) => s.trim()).filter(Boolean);
  if (parts.length !== 2) return key;
  return parts.slice().sort().join("|");
}

function richerGame(a, b) {
  const score = (r) => [r.spread, r.total, r.ml_home, r.ml_away, r.player, r.books].filter((x) => x != null && x !== "").length;
  return score(b) > score(a) ? b : a;
}

function upcomingGames() {
  const map = new Map();
  const add = (r) => {
    if (!r) return;
    if (r.commence_time && hasStarted(r.commence_time)) return;
    if (r.commence_time && !matchesWhen(r.commence_time)) return;
    const key = gameKeyOf(r);
    if (!key || key === "@") return;
    const pair = teamPairKey(r) || key;
    map.set(pair, map.has(pair) ? richerGame(map.get(pair), r) : r);
  };
  (state.data?.games || []).forEach(add);
  (state.data?.props || []).forEach(add);
  return [...map.values()].sort((a, b) => String(a.commence_time || "").localeCompare(String(b.commence_time || "")));
}

function rowsForGame(game) {
  const want = gameKeyOf({ game }) || String(game || "");
  if (!want) return [];
  return (state.data?.props || []).filter((r) => {
    if (hasStarted(r.commence_time)) return false;
    return gameKeyOf(r) === want;
  });
}

function previewBest(rows) {
  return withView("pp", () => {
    const byKey = new Map();
    (rows || []).forEach((r) => {
      const stdLine = ppStandardLineFor(r);
      if (stdLine == null) return;
      if (ppLineMismatch(r)) return;
      const rl = Number(r.line);
      if (!Number.isFinite(rl) || Math.abs(stdLine - rl) > 0.01) return;
      if (!isFantasyStat(r.stat) && sportsbookCount(r) < 2) return;
      const edge = rowEdge(r);
      const hp = hitPct(r);
      if (edge == null || hp == null) return;
      const key = `${normName(r.player)}|${normName(r.stat)}|${String(r.side || "").toLowerCase()}|${stdLine.toFixed(2)}`;
      const prev = byKey.get(key);
      if (!prev || edge > prev.edge) byKey.set(key, { r, edge, hp, line: stdLine });
    });
    const all = [...byKey.values()];
    const pos = all.filter((x) => x.edge > 0).sort((a, b) => b.edge - a.edge);
    const list = pos.length ? pos : all.sort((a, b) => b.edge - a.edge);
    return list.slice(0, 12);
  });
}

function gpCollapsible(id, title, countLabel, bodyHtml, opts) {
  const isOpen = !(state.gpCollapsed && state.gpCollapsed.has(id)) && (opts?.defaultOpen !== false);
  const extra = opts?.extraClass ? ` ${opts.extraClass}` : "";
  const styleAttr = opts?.style ? ` style="${opts.style}"` : "";
  return `<details class="preview-card gp-collapse${extra}" data-gp-sec="${escapeHtml(id)}"${isOpen ? " open" : ""}${styleAttr}>
    <summary class="gp-collapse-sum">
      <div class="gp-collapse-title">
        <h3>${title}</h3>
        ${countLabel ? `<span class="gp-count-pill">${countLabel}</span>` : ""}
      </div>
      <span class="gp-chev" aria-hidden="true">▾</span>
    </summary>
    <div class="gp-collapse-body">${bodyHtml}</div>
  </details>`;
}

function gpLegFromRow(r, info) {
  const bookKey = info?.bookKey || "board";
  const bm = BOOK_BY_KEY[bookKey];
  const book = info?.book || bm?.name || (bookKey === "board" ? "Board" : bookKey);
  const line = info?.line ?? r.line;
  const side = info?.side || r.side || "Over";
  const when = r.commence_time || r.when || "";
  const selKey = `${normName(r.player)}|${normName(r.stat)}|${String(side).toLowerCase()}|${line}|${bookKey}`;
  return {
    selKey,
    player: r.player || "",
    stat: r.stat || "",
    side,
    line,
    bookKey,
    book,
    price: info?.price ?? null,
    edge: info?.edge != null ? +Number(info.edge).toFixed(1) : null,
    sport: r.sport || "",
    game: matchup(r) || r.game || "",
    gameKey: gameKeyOf(r) || state.previewGame || "",
    when,
    startMs: betStartMs({ when }),
    slateDate: ctDateKey(when || new Date()),
    headshot: r.headshot || "",
    event_id: r.event_id || "",
    market: r.market || "",
    pp_id: typeof ppId === "function" ? ppId(r) : "",
    pct_to_hit: r.pct_to_hit ?? null,
  };
}

function signalPlayKey(r, sig) {
  return `${normName(r.player)}|${normName(r.stat)}|${sig.side}|${sig.line.toFixed(2)}`;
}

function collectPreviewSignals(rows) {
  rows = (rows || []).filter((r) => r && signalSportSupported(sportOf(r)));
  const byKey = new Map();
  const leanByKey = new Map();
  const consider = (r, line, edge, src, srcKey) => {
    if (edge == null || !Number.isFinite(Number(line))) return;
    if (!Number.isFinite(Number(line)) || Number(line) <= 0) return;
    if (/courtside/i.test(String(src || ""))) return;
    const lean = edge <= SIGNAL_TIERS.lean.maxEdgeInclusive;
    const sig = alignedSignal(r, lean ? { line, edge, src: srcKey, lean: true } : { line, edge, src: srcKey });
    if (!sig) return;
    const key = signalPlayKey(r, sig);
    const target = lean ? leanByKey : byKey;
    const prev = target.get(key);
    if (!prev || sig.edge > prev.sig.edge) target.set(key, { r, sig, src });
  };

  // 1. Standard PrizePicks lines first
  withView("pp", () => {
    (rows || []).forEach((r) => {
      const stdLine = ppStandardLineFor(r);
      if (stdLine == null || ppLineMismatch(r)) return;
      const rl = Number(r.line);
      if (!Number.isFinite(rl) || Math.abs(stdLine - rl) > 0.01) return;
      if (!isFantasyStat(r.stat) && sportsbookCount(r) < 2) return;
      consider(r, stdLine, rowEdge(r), "PP Std", "pp");
    });
  });

  // 2. Standard Underdog lines
  withView("ud", () => {
    (rows || []).forEach((r) => {
      if (!isStandardUd(r)) return;
      if (!isFantasyStat(r.stat) && sportsbookCount(r) < 2) return;
      consider(r, displayLine(r), rowEdge(r), "UD Std", "ud");
    });
  });

  // 3. PrizePicks Demon Overs (Demon line is easier to clear on the Over only)
  withView("pp", () => {
    (rows || []).forEach((r) => {
      if (r.pp_tier !== "Demon" || r.side !== "Over" || !r.dfs?.prizepicks) return;
      if (!isFantasyStat(r.stat) && sportsbookCount(r) < 2) return;
      const dl = Number(r.dfs.prizepicks.line ?? r.line);
      consider(r, dl, rowEdge(r), "PP Demon", "pp-demon");
    });
  });

  // 4. Traditional Best Price lines (standard lines only; never Courtside / exchanges)
  (rows || []).forEach((r) => {
    if (r.is_alternate) return;
    const best = bestBookEdge(r);
    if (!best || alignedBookExcluded(best.book)) return;
    const bm = BOOK_BY_KEY[best.book];
    const bLabel = bm ? (bm.short || bm.name) : String(best.book || "").replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    consider(r, r.line, best.edge, bLabel, "books");
  });

  // Exclude every full-tier play, including any beyond the top-tier display limit.
  const leans = [...leanByKey.entries()]
    .filter(([key]) => !byKey.has(key))
    .map(([, value]) => value)
    .sort((a, b) => (b.sig.perfect ? 1 : 0) - (a.sig.perfect ? 1 : 0) || b.sig.hits - a.sig.hits || b.sig.fairPct - a.sig.fairPct || b.sig.edge - a.sig.edge);
  return { byKey, leans };
}

function previewSignalRow({ r, sig, src }, lean = false) {
      const bKey = src === "PP Std" ? "prizepicks" : src === "UD Std" ? "underdog" : "board";
      const leg = gpLegFromRow(r, { line: sig.line, side: sig.side, bookKey: bKey, book: src, edge: sig.edge });
      const sel = state.gpSelected.has(leg.selKey);
      return `<div class="gp-aligned-row ${sig.perfect ? "perfect" : ""} ${sel ? "is-selected" : ""}">
      <div class="gp-aligned-left">
        <button type="button" class="gp-sel-btn ${sel ? "on" : ""}" data-gp-sel="${encodeURIComponent(JSON.stringify(leg))}" title="Select for correlated stack" aria-label="Select ${escapeHtml(r.player)}">&#10003;</button>
        ${headshotTag(r.headshot)}
        <button type="button" class="player-btn" data-player="${escapeHtml(r.player)}" data-eid="${escapeHtml(r.event_id || "")}" data-market="${escapeHtml(r.market || "")}" data-side="${escapeHtml(sig.side)}" data-line="${escapeHtml(String(sig.line))}">${escapeHtml(r.player)}</button>
        ${sideTag(sig.side)} <span class="line-num">${sig.line}</span> <span>${escapeHtml(r.stat)}</span>
        <span class="gp-pill src${src === "PP Demon" ? " demon" : ""}">${escapeHtml(src)}</span>
      </div>
      <div class="gp-sig-pills">
        ${lean ? `<span class="gp-pill lean-hit" title="${escapeHtml(SHARP_FAIR_TOOLTIP)}">To Hit ${sig.fairPct.toFixed(1)}%</span>` : ""}
        <span class="gp-pill edge${lean ? " lean-edge" : ""}">Edge ${lean ? (sig.edge > 0 ? "+" : "") + sig.edge.toFixed(1) : "+" + sig.edge.toFixed(1)}</span>
        <span class="gp-pill l5 ${sig.perfect ? "perfect" : ""}">L5 ${sig.hits}/${sig.graded}</span>
        <span class="gp-pill proj">Proj ${sig.proj.toFixed(1)} vs ${sig.line}</span>
      </div>
    </div>`;
}

function popupStrongLean(focus) {
  if (!focus || !signalSportSupported(sportOf(focus)) || (sportOf(focus) === "NBA" && (!state.nbaLogMap || !state.nbaSheetProj))) return null;
  const line = Number(displayLine(focus) ?? focus.line);
  const edge = rowEdge(focus);
  const pct = hitPct(focus);
  if (!Number.isFinite(line) || line <= 0 || edge == null || !Number.isFinite(Number(edge)) || Number(edge) > SIGNAL_TIERS.lean.maxEdgeInclusive) return null;
  if (pct == null || !Number.isFinite(Number(pct)) || !(Number(pct) > SIGNAL_TIERS.lean.minFairPctExclusive)) return null;
  const key = signalPlayKey(focus, { side: String(focus.side || ""), line });
  const game = gameKeyOf(focus);
  const rows = (state.data?.props || []).filter((r) =>
    sportOf(r) === sportOf(focus) && normName(r.player) === normName(focus.player) &&
    (!game || gameKeyOf(r) === game)
  );
  const collected = collectPreviewSignals(rows);
  const found = collected.leans.find(({ r, sig }) => signalPlayKey(r, sig) === key);
  return found ? found.sig : null;
}


const SIGNAL_FILTER_KEY = "ev_signal_filter";
const SIGNAL_FILTER_VALUES = ["all", "aligned", "lean", "both"];
let _boardSignals = null;

function signalFilterValue() {
  return SIGNAL_FILTER_VALUES.includes(state.signalFilter) ? state.signalFilter : "all";
}

function setSignalFilter(value, persist = true) {
  const v = SIGNAL_FILTER_VALUES.includes(value) ? value : "all";
  state.signalFilter = v;
  state.alignedOnly = v === "aligned" || v === "both";
  if ($("signalFilter")) $("signalFilter").value = v;
  if ($("alignedOnly")) $("alignedOnly").checked = v === "aligned";
  if (persist) {
    try { localStorage.setItem(SIGNAL_FILTER_KEY, v); } catch (_) {}
  }
}

function restoreSignalFilter() {
  let v = "all";
  try { v = localStorage.getItem(SIGNAL_FILTER_KEY) || "all"; } catch (_) {}
  setSignalFilter(v, false);
}

function ensureBoardSignalData(sports, includeNba = false) {
  const selected = String($("sport")?.value || state.sport || "all").toUpperCase();
  const wanted = sports || SIGNAL_TIERS.sports.filter((sp) => selected === "ALL" || selected === sp);
  wanted.forEach((sport) => {
    if (sport === "NBA" && includeNba) {
      if (!state.nbaLogMap && !state.nbaLogLoading && !_signalLoadStarted.nba) {
        _signalLoadStarted.nba = true;
        loadNbaLogs();
        if (!state.nbaSheetProj && !state.nbaSheetProjLoading) loadNbaSheetProj();
        if (!state.nbaRoster) loadNbaRoster();
      }
    }
    if (sport === "NFL" && !_signalLoadStarted.nfl && state.data) {
      _signalLoadStarted.nfl = true;
      loadNflSnapFeed();
    }
    if (sport === "CBB" && !_signalLoadStarted.cbb && state.data) {
      _signalLoadStarted.cbb = true;
      ensureProjTabData({ sport: "CBB" });
    }
  });
}
const _signalLoadStarted = {};

function boardSignalIndex() {
  const props = state.data?.props;
  const deps = [
    props, props?.length, state.nbaLogMap, state.nbaSheetProj, state.nbaRoster,
    state.nbaOnOff, state.nbaWithWithout, state.ppStdLines, state.ppStdLines?.NBA,
    state.ppStdLines?.NFL, state.ppStdLines?.CBB, state.intel, state.nflSnapFeed,
    state.cbbGameLogs, state.cbbMinFeed, state.cbbOddsTeams, pickSize(),
  ];
  if (!_boardSignals || !_boardSignals.deps.every((d, i) => d === deps[i]) || Date.now() - _boardSignals.time > 60000) {
    const games = new Map();
    (props || []).forEach((r) => {
      if (!r || !signalSportSupported(sportOf(r)) || hasStarted(r.commence_time)) return;
      const g = sportOf(r) + "|" + gameKeyOf(r);
      if (!games.has(g)) games.set(g, []);
      games.get(g).push(r);
    });
    _boardSignals = { deps, games, computed: new Map(), time: Date.now() };
  }
  return _boardSignals;
}

function boardSignal(row) {
  if (!row || !row.player || !row.stat || !signalSportSupported(sportOf(row))) return null;
  if (["arb", "middles"].includes(state.view)) return null;
  if (!["pp", "ev", "all", "ud", "books", "pick6", "dabble", "betr"].includes(state.view)) return null;
  const shown = state.view === "books" ? row.line : (displayLine(row) ?? row.line);
  if (shown == null || shown === "" || !Number.isFinite(Number(shown))) return null;
  const index = boardSignalIndex();
  const g = sportOf(row) + "|" + gameKeyOf(row);
  let plays = index.computed.get(g);
  if (!plays) {
    plays = new Map();
    const currentView = state.view;
    const collected = withView("pp", () => collectPreviewSignals(index.games.get(g) || []));
    state.view = currentView;
    collected.byKey.forEach((item, key) => plays.set(key, { ...item, tier: "aligned" }));
    collected.leans.forEach((item) => plays.set(signalPlayKey(item.r, item.sig), { ...item, tier: "lean" }));
    index.computed.set(g, plays);
  }
  const found = plays.get(signalPlayKey(row, { side: String(row.side || ""), line: Number(shown) }));
  if (!found) return null;
  if ((row.is_alternate || row.pp_tier === "Goblin" || row.pp_tier === "Alternate") && !isFantasyStat(row.stat)) {
    if (row !== found.r) return null;
  }
  // In a book-specific view, use the same Game Preview signal only if the displayed
  // price supports that tier. This avoids marking a PrizePicks 49.9% row as a lean
  // merely because the Underdog offer on the same line is above 50%.
  if (["pp", "ud", "ev", "all"].includes(state.view) && row !== found.r) {
    const matchesSource = found.src === "UD Std" ? state.view === "ud"
      : found.src === "PP Std" || found.src === "PP Demon" ? ["pp", "ev"].includes(state.view)
      : state.view === "books";
    if (!matchesSource) {
      const edge = rowEdge(row);
      const pct = hitPct(row);
      if (found.tier === "aligned") {
        if (edge == null || Number(edge) <= SIGNAL_TIERS.aligned.minEdgeExclusive) return null;
      } else {
        if (edge == null || pct == null || !(Number(pct) > SIGNAL_TIERS.lean.minFairPctExclusive)) return null;
      }
    }
  }
  if (state.view === "pp" || state.view === "ev" || state.view === "all" || state.view === "ud") {
    const edge = rowEdge(row);
    const pct = hitPct(row);
    if (found.tier === "lean" && pct != null && !(Number(pct) > SIGNAL_TIERS.lean.minFairPctExclusive)) return null;
    if (found.tier === "aligned" && edge != null && Number(edge) <= SIGNAL_TIERS.aligned.minEdgeExclusive) return null;
  }
  return found;
}

function boardSignalMatches(row) {
  const f = signalFilterValue();
  if (f === "all") return true;
  const found = boardSignal(row);
  return !!found && (f === "both" || found.tier === f);
}

function boardSignalBadge(row) {
  const found = boardSignal(row);
  if (!found) return "";
  const { sig, tier, src } = found;
  const lean = tier === "lean";
  const label = lean ? "Strong Lean" : "All Signals Agree";
  const fair = lean && sig.fairPct != null ? ` · To Hit ${sig.fairPct.toFixed(1)}%` : "";
  const tip = `${label} (${sig.side} ${sig.line}, ${src})${fair} · Edge ${sig.edge > 0 ? "+" : ""}${sig.edge.toFixed(1)} · Last 5: ${sig.hits}/${sig.graded} · ${sig.projLabel}: ${sig.proj.toFixed(1)}`;
  return `<span class="board-signal ${lean ? "lean" : "aligned"}" data-signal="${tier}" title="${escapeHtml(tip)}" aria-label="${escapeHtml(tip)}">${lean ? "◆" : "★"}</span>`;
}

function signalSportAvailability(sport) {
  sport = String(sport || "").toUpperCase();
  if (sport === "NBA") return state.nbaSheetProj?.size || (state.nbaRoster?.length) ? "" :
    (!state.nbaSheetProj || state.nbaLogLoading ? "NBA projections are loading." : "NBA projections are not available right now.");
  if (sport === "NFL") {
    if (state.intel?.logs || state.nflSnapFeed?.size || (state.data?.props || []).some((r) => sportOf(r) === "NFL" && projPos(r.projection) != null)) return "";
    return "NFL has no projection data available, so signal filters cannot match NFL plays.";
  }
  if (sport === "CBB") {
    if (state.cbbGameLogsFailed || (state.cbbGameLogs && !state.cbbGameLogs.rows)) return "CBB game logs are unavailable, so CBB projections and signal filters cannot be calculated.";
    return "";
  }
  if (sport === "CFB" && (state.data?.props || []).some((r) => sportOf(r) === "CFB" && projPos(r.projection) != null)) {
    return "CFB has some projections but no Last 5 game logs on this dashboard, so signal filters cannot match CFB plays.";
  }
  return `${sport} has no projection data on this dashboard, so signal filters cannot match ${sport} plays.`;
}

function syncSignalFilterUI() {
  const select = $("signalFilter");
  if (!select) return;
  select.value = signalFilterValue();
  const selected = String($("sport")?.value || state.sport || "all").toUpperCase();
  const sports = selected !== "ALL" ? [selected] : [...new Set((state.data?.props || []).map(sportOf).filter(Boolean))];
  const messages = sports.map(signalSportAvailability).filter(Boolean);
  const base = "All: show every play. ★ All Signals Agree: positive edge, Last 5 at least 4/5, and projections agree. ◆ Strong Lean: books favor the side (To Hit above 50%), Last 5 at least 4/5, and projections agree, but the edge is not positive. ★ + ◆: show both tiers.";
  const tip = base + (messages.length ? "\n\n" + messages.join("\n") : "");
  select.title = tip;
  const info = $("signalFilterInfo");
  if (info) {
    info.title = tip;
    info.setAttribute("aria-label", tip);
    info.textContent = messages.length && selected !== "ALL" ? "No signals ⓘ" : "ⓘ";
  }
  const note = $("signalFilterNote");
  if (note) {
    const loading = sportLoadingSignals(sports);
    let text = "";
    if (signalFilterValue() !== "all") {
      if (selected !== "ALL" && messages.length) text = messages.join(" ");
      else if (loading.length) text = `Loading projections and game logs for ${loading.join(", ")}…`;
      else if (["arb", "middles"].includes(state.view) || EXCHANGE_KEYS.has(state.view)) text = "Signal filters apply to DFS, +EV, All props, and Traditional views. Exchanges, arbitrage, and middles are not eligible for these signals.";
    }
    note.textContent = text;
    note.title = tip;
    note.hidden = !text;
    note.style.display = text && state.section === "props" ? "block" : "none";
  }
}

function sportLoadingSignals(sports) {
  return sports.filter((sp) =>
    (sp === "NBA" && (state.nbaLogLoading || state.nbaSheetProjLoading)) ||
    (sp === "NFL" && state.nflSnapFeedLoading) ||
    (sp === "CBB" && (state.cbbGameLogsLoading || state.cbbMinFeedLoading))
  );
}

function previewAligned(rows) {
  const sport = sportOf((rows || []).find((r) => sportOf(r)) || {});
  if (!signalSportSupported(sport)) return "";
  if (sport !== "NBA") ensureBoardSignalData([sport], true);
  if (sport === "NBA" && ((state.nbaLogLoading && !state.nbaLogMap) || (state.nbaSheetProjLoading && !state.nbaSheetProj))) {
    return `<div class="preview-card gp-aligned-card">
      <div class="gp-aligned-head"><h3>★ All Signals Agree · Edge + L5 + Proj</h3></div>
      <div class="muted">Loading Last 5 game logs and projections…</div>
    </div>`;
  }
  const { byKey, leans } = collectPreviewSignals(rows);
  const hits = [...byKey.values()]
    .sort((a, b) => (b.sig.perfect ? 1 : 0) - (a.sig.perfect ? 1 : 0) || b.sig.hits - a.sig.hits || b.sig.edge - a.sig.edge)
    .slice(0, SIGNAL_TIERS.aligned.maxPreviewRows);

  const bodyHtml = `<div class="corr-why">Plays in this game where +EV Edge is positive, the player hit at least 4 of their Last 5 games on this line, and Projections agree with the bet side.</div>
    ${hits.length ? `<div class="gp-aligned-list">${hits.map((item) => previewSignalRow(item)).join("")}</div>` : `<div class="muted" style="margin-top:8px">No plays in this game have +EV Edge, Last 5 (4/5+), and Projections all agreeing right now.</div>`}`;
  const alignedHtml = gpCollapsible("aligned", "★ All Signals Agree · Edge + Last 5 + Projections", `${hits.length} aligned`, bodyHtml, { extraClass: "gp-aligned-card" });
  const leanHtml = `<div class="corr-why">Books lean this way, the last 5 hit, and projections agree, but the price is below the +EV break-even.</div>
    ${leans.length ? `<div class="gp-aligned-list">${leans.map((item) => previewSignalRow(item, true)).join("")}</div>` : `<div class="muted" style="margin-top:8px">No additional lean plays in this game have the books, Last 5 (4/5+), and Projections agreeing right now.</div>`}`;
  return alignedHtml + gpCollapsible("strong-lean", "◆ Strong Lean · Books Favor + Last 5 + Projections", `${leans.length} leaning`, leanHtml, { extraClass: "gp-lean-card" });
}

function previewBestMarkets(rows) {
  const list = rows || [];

  // 1. Best DFS (PP standard, UD standard, Pick6, Dabble, Betr)
  const dfsByPlay = new Map();
  const dfsViews = [
    { view: "pp", book: "prizepicks", ok: (r) => {
      const stdLine = ppStandardLineFor(r);
      if (stdLine == null || ppLineMismatch(r)) return false;
      const rl = Number(r.line);
      if (!Number.isFinite(rl) || Math.abs(stdLine - rl) > 0.01) return false;
      return isFantasyStat(r.stat) || sportsbookCount(r) >= 2;
    }},
    { view: "ud", book: "underdog", ok: (r) => isStandardUd(r) && (isFantasyStat(r.stat) || sportsbookCount(r) >= 2) },
    { view: "pick6", book: "pick6", ok: (r) => Boolean(r.dfs?.pick6) && !r.is_alternate && sportsbookCount(r) >= 2 },
    { view: "dabble", book: "dabble", ok: (r) => Boolean(pickemQuote(r, "dabble")) },
    { view: "betr", book: "betr", ok: (r) => Boolean(pickemQuote(r, "betr")) },
  ];
  dfsViews.forEach(({ view, book, ok }) => {
    withView(view, () => {
      list.forEach((r) => {
        if (!ok(r)) return;
        const edge = rowEdge(r);
        if (edge == null || edge <= 0) return;
        const line = displayLine(r) ?? r.line;
        const key = `${normName(r.player)}|${normName(r.stat)}|${String(r.side || "").toLowerCase()}|${line}`;
        const prev = dfsByPlay.get(key);
        if (!prev || edge > prev.edge) dfsByPlay.set(key, { r, book, line, edge });
      });
    });
  });
  const bestDfs = [...dfsByPlay.values()].sort((a, b) => b.edge - a.edge).slice(0, 6);

  // 2. Best Exchange (Novig, ProphetX, Kalshi, Polymarket)
  const exByPlay = new Map();
  ["novig", "prophetx", "kalshi", "polymarket"].forEach((exKey) => {
    withView(exKey, () => {
      list.forEach((r) => {
        if (exKey === "kalshi" ? !kalshiOffer(r) : !isStandardExchange(r, exKey)) return;
        const edge = rowEdge(r);
        if (edge == null || edge <= 0) return;
        let priceTxt = "";
        if (exKey === "kalshi") {
          const k = kalshiOffer(r);
          priceTxt = k?.cents != null ? `${k.cents}¢` : "";
        } else {
          const b = bookOffer(r, exKey);
          priceTxt = b?.price != null ? american(b.price) : "";
        }
        const line = r.line;
        const key = `${normName(r.player)}|${normName(r.stat)}|${String(r.side || "").toLowerCase()}|${line}`;
        const prev = exByPlay.get(key);
        if (!prev || edge > prev.edge) exByPlay.set(key, { r, book: exKey, line, priceTxt, edge });
      });
    });
  });
  const bestEx = [...exByPlay.values()].sort((a, b) => b.edge - a.edge).slice(0, 6);

  // 3. Best Traditional Sportsbook
  const tradByPlay = new Map();
  list.forEach((r) => {
    const best = bestBookEdge(r);
    if (!best) return;
    const key = `${normName(r.player)}|${normName(r.stat)}|${String(r.side || "").toLowerCase()}|${r.line}`;
    const prev = tradByPlay.get(key);
    if (!prev || best.edge > prev.edge) {
      tradByPlay.set(key, { r, book: best.book, line: r.line, priceTxt: american(best.price), edge: best.edge });
    }
  });
  const bestTrad = [...tradByPlay.values()].sort((a, b) => b.edge - a.edge).slice(0, 6);

  // 4. Best Arb (check traditional, exchange, cross, dfs)
  const arbByKey = new Map();
  const prevDesk = state.arbDesk;
  try {
    const stdOnlyList = list.filter((r) => !r.dfs?.prizepicks || ppStandardLineFor(r) != null);
    [["traditional", "Trad"], ["exchange", "Exch"], ["cross", "DFS×Book"], ["dfs", "DFS"]].forEach(([desk, tag]) => {
      state.arbDesk = desk;
      const pool = (desk === "cross" || desk === "dfs") ? stdOnlyList : list;
      arbPairs(pool).forEach((p) => {
        const key = `${normName(p.player)}|${normName(p.stat)}|${p.line}|${p.over.book}|${p.under.book}`;
        const prev = arbByKey.get(key);
        if (!prev || p.arb > prev.p.arb) arbByKey.set(key, { p, tag });
      });
    });
  } finally {
    state.arbDesk = prevDesk;
  }
  const bestArb = [...arbByKey.values()].sort((a, b) => b.p.arb - a.p.arb).slice(0, 6);

  const renderRow = (x) => {
    const bm = extraBookMeta(x.book);
    const bLabel = bm ? bm.name : String(x.book || "").replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    const bBadge = bm ? bookMark(bm, "sm") : `<span class="gp-pill src">${escapeHtml(bLabel)}</span>`;
    const leg = gpLegFromRow(x.r, { line: x.line, side: x.r.side, bookKey: x.book, book: bLabel, price: x.priceTxt || null, edge: x.edge });
    const sel = state.gpSelected.has(leg.selKey);
    return `<div class="gp-market-row ${sel ? "is-selected" : ""}">
      <div class="gp-market-left">
        <button type="button" class="gp-sel-btn ${sel ? "on" : ""}" data-gp-sel="${encodeURIComponent(JSON.stringify(leg))}" title="Select for correlated stack" aria-label="Select ${escapeHtml(x.r.player)}">&#10003;</button>
        ${bBadge}
        <button type="button" class="player-btn" data-player="${escapeHtml(x.r.player)}" data-eid="${escapeHtml(x.r.event_id || "")}" data-market="${escapeHtml(x.r.market || "")}" data-side="${escapeHtml(x.r.side)}" data-line="${escapeHtml(String(x.line ?? ""))}">${escapeHtml(x.r.player)}</button>
        ${sideTag(x.r.side)} <span class="line-num">${x.line ?? ""}</span> <span>${escapeHtml(x.r.stat)}</span>
      </div>
      <div class="gp-market-right">
        ${x.priceTxt ? `<span class="gp-price-pill">${escapeHtml(x.priceTxt)}</span>` : ""}
        <span class="${edgeClass(x.edge)}">+${x.edge.toFixed(1)}</span>
      </div>
    </div>`;
  };

  const quickStackChips = (items) => {
    const byBook = new Map();
    items.forEach((x) => {
      const bm = BOOK_BY_KEY[x.book];
      const bLabel = bm ? bm.name : String(x.book || "").replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      const leg = gpLegFromRow(x.r, { line: x.line, side: x.r.side, bookKey: x.book, book: bLabel, price: x.priceTxt || null, edge: x.edge });
      if (!byBook.has(x.book)) byBook.set(x.book, { label: bLabel, legs: [] });
      byBook.get(x.book).legs.push(leg);
    });
    const chips = [...byBook.values()].filter((g) => g.legs.length >= 2);
    if (!chips.length) return "";
    return `<div class="gp-quick-stack-row">${chips.map((g) => `<button type="button" class="gp-quick-stack" data-gp-stack-group="${encodeURIComponent(JSON.stringify({ platform: g.label, legs: g.legs }))}">⚡ Stack ${escapeHtml(g.label)} (${g.legs.length})</button>`).join("")}</div>`;
  };

  const renderArb = ({ p, tag }) => {
    const om = extraBookMeta(p.over.book);
    const um = extraBookMeta(p.under.book);
    return `<div class="gp-arb-row">
      <div class="gp-arb-top">
        <div class="gp-market-left">
          <span class="gp-pill src">${escapeHtml(tag)}</span>
          <button type="button" class="player-btn" data-player="${escapeHtml(p.player)}" data-eid="${escapeHtml(p.event_id || "")}" data-market="${escapeHtml(p.market || "")}" data-side="Over" data-line="${escapeHtml(String(p.line ?? ""))}">${escapeHtml(p.player)}</button>
          <span class="line-num">${p.line ?? ""}</span> <span>${escapeHtml(p.stat)}</span>
        </div>
        <span class="pct good">+${p.arb.toFixed(2)}%</span>
      </div>
      <div class="gp-arb-legs">
        <span class="gp-arb-leg">${sideTag("Over")} ${om ? bookMark(om, "sm") : escapeHtml(p.over.book)} <b>${american(p.over.price)}</b>${exchangeCentsHtml(p.over.book, p.over.price, p.over.cents)}</span>
        <span class="gp-arb-leg">${sideTag("Under")} ${um ? bookMark(um, "sm") : escapeHtml(p.under.book)} <b>${american(p.under.price)}</b>${exchangeCentsHtml(p.under.book, p.under.price, p.under.cents)}</span>
      </div>
    </div>`;
  };

  const totalFound = bestDfs.length + bestEx.length + bestTrad.length + bestArb.length;
  const bodyHtml = `<div class="corr-why" style="margin-bottom:10px">Top +EV edges across DFS, Exchanges, Traditional books &amp; Arbitrage. Check any plays or tap <b>⚡ Stack</b> to add correlated legs to Bet Slips &amp; My Bets.</div>
    <div class="gp-markets-grid">
      <div class="gp-market-box">
        <div class="gp-market-head"><h4>Best DFS</h4><span class="gp-count-pill">${bestDfs.length}</span></div>
        ${quickStackChips(bestDfs)}
        ${bestDfs.length ? bestDfs.map(renderRow).join("") : `<div class="muted">No +EV DFS plays for this game right now.</div>`}
      </div>
      <div class="gp-market-box">
        <div class="gp-market-head"><h4>Best Exchange</h4><span class="gp-count-pill">${bestEx.length}</span></div>
        ${quickStackChips(bestEx)}
        ${bestEx.length ? bestEx.map(renderRow).join("") : `<div class="muted">No +EV Exchange plays for this game right now.</div>`}
      </div>
      <div class="gp-market-box">
        <div class="gp-market-head"><h4>Best Traditional</h4><span class="gp-count-pill">${bestTrad.length}</span></div>
        ${quickStackChips(bestTrad)}
        ${bestTrad.length ? bestTrad.map(renderRow).join("") : `<div class="muted">No +EV Traditional book plays for this game right now.</div>`}
      </div>
      <div class="gp-market-box">
        <div class="gp-market-head"><h4>Best Arb</h4><span class="gp-count-pill">${bestArb.length}</span></div>
        ${bestArb.length ? bestArb.map(renderArb).join("") : `<div class="muted">No arbs for this game right now.</div>`}
      </div>
    </div>`;
  return gpCollapsible("best-markets", "Best bets for this game", `${totalFound} plays`, bodyHtml, { extraClass: "gp-markets-wrap" });
}

function rowTeam(r) {
  return r.nfl_team || intelPlayer(r.player)?.team || "";
}

function gameScript(sample) {
  const sp = Number(sample.spread);
  if (sample.spread == null || Number.isNaN(sp)) return null;
  const homeFav = sp < 0;
  return {
    homeFav,
    margin: Math.abs(sp),
    fav: homeFav ? abbr(sample.home_team) : abbr(sample.away_team),
    dog: homeFav ? abbr(sample.away_team) : abbr(sample.home_team),
    favName: homeFav ? sample.home_team : sample.away_team,
    dogName: homeFav ? sample.away_team : sample.home_team,
  };
}

function rankedOvers(rows, team, stats) {
  return rows
    .filter((r) => r.side === "Over" && r.dfs?.prizepicks && (!stats || stats.has(r.stat)) && (!team || rowTeam(r) === team))
    .sort((a, b) => (b.pct_to_hit || 0) - (a.pct_to_hit || 0));
}

function previewCorrelates(rows, sample) {
  const out = [];
  const script = gameScript(sample);
  if (script && script.margin >= 3) {
    const favRush = rankedOvers(rows, script.fav, RUSH_STATS);
    const dogPass = rankedOvers(rows, script.dog, PASS_STATS);
    const dogCatch = rankedOvers(rows, script.dog, CATCH_STATS);
    const whyBase = `${script.favName} are ${script.margin}-point favorites. If they stay in front they should lean on the run and chew clock. ${script.dogName} are more likely to play from behind and throw.`;
    if (favRush[0] && (dogCatch[0] || dogPass[0])) {
      const b = dogCatch[0] || dogPass[0];
      out.push({ a: favRush[0], b, why: `${whyBase} Pair ${favRush[0].player} rush volume with ${b.player} ${b.stat}.` });
    }
    if (favRush[1] && dogPass[0] && dogPass[0].player !== (out[0]?.b?.player)) {
      out.push({ a: favRush[1], b: dogPass[0], why: `Same script: extra ${script.fav} carries plus ${script.dog} dropbacks.` });
    }
    if (dogPass[0] && dogCatch[0] && dogPass[0].player !== dogCatch[0].player) {
      out.push({ a: dogPass[0], b: dogCatch[0], why: `${script.dogName} trailing-script stack: QB yards with a pass catcher.` });
    }
  }
  const top = previewBest(rows).map((x) => x.r);
  if (top[0] && top[1] && top[0].player !== top[1].player) {
    out.push({
      a: top[0],
      b: top[1],
      why: `Two highest-edge standard props on this slate. Confirm they do not fight the same game script before combining.`,
    });
  }
  const seen = new Set();
  return out.filter((p) => {
    if (!p.a || !p.b) return false;
    const k = `${p.a.player}|${p.a.stat}|${p.b.player}|${p.b.stat}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  }).slice(0, 8);
}

function previewInjuries(sample) {
  const nfl = !sportOf(sample) || sportOf(sample) === "NFL";
  if (!nfl) return [];
  const teams = new Set([abbr(sample.away_team, sample), abbr(sample.home_team, sample)].filter((t) => TEAM_CODE_NICK[t] || t));
  const roster = new Set(rowsForGame(gameKeyOf(sample)).map((r) => nameKey(r.player)));
  const season = currentSeason();
  const rank = (s) => {
    const t = String(s || "").toLowerCase();
    if (t.includes("out") || t === "ir") return 0;
    if (t.includes("doubt")) return 1;
    if (t.includes("question")) return 2;
    return 3;
  };
  const fromIntel = (state.intel?.injuries || []).filter((inj) => {
    if (inj.season && Number(inj.season) !== season) return false;
    const t = abbr(inj.team);
    if (teams.size && t && teams.has(t)) return true;
    return roster.has(nameKey(inj.name));
  });
  const seen = new Set(fromIntel.map((i) => nameKey(i.name)));
  rowsForGame(gameKeyOf(sample)).forEach((r) => {
    if (!r.injury?.status || seen.has(nameKey(r.player))) return;
    if (r.injury.season && Number(r.injury.season) !== season) return;
    seen.add(nameKey(r.player));
    fromIntel.push({
      name: r.player,
      team: r.nfl_team || "",
      pos: r.position || r.nfl_pos || "",
      headshot: r.headshot,
      report_status: r.injury.status,
      report_injury: r.injury.injury,
      season: r.injury.season,
      week: r.injury.week,
    });
  });
  return fromIntel.sort((a, b) => rank(a.report_status) - rank(b.report_status) || String(a.name).localeCompare(String(b.name))).slice(0, 24);
}

function previewUsage(sample) {
  if (sportOf(sample) && sportOf(sample) !== "NFL") return "";
  const home = abbr(sample.home_team, sample);
  const away = abbr(sample.away_team, sample);
  const season = state.intel?.has_2026_logs ? 2026 : (state.intel?.log_seasons || []).slice(-1)[0] || 2026;
  const weekSet = new Set();
  const byTeam = { [away]: [], [home]: [] };
  const seen = new Set();
  const addPlayer = (name, meta, recs, row) => {
    const key = nameKey(name);
    if (!key || seen.has(key)) return;
    seen.add(key);
    const team = abbr(meta?.team || row?.nfl_team || "");
    if (team !== home && team !== away) return;
    const pos = String(meta?.pos || row?.position || row?.nfl_pos || "").toUpperCase();
    if (pos && !["QB", "RB", "WR", "TE", "FB", "HB"].includes(pos)) return;
    const weeks = (recs || []).filter((g) => Number(g.season) === Number(season) && g.off_pct != null);
    weeks.forEach((g) => weekSet.add(g.week));
    const snapPcts = weeks.map((g) => Number(g.off_pct)).filter((n) => Number.isFinite(n));
    const seasonPct = snapPcts.length ? snapPcts.reduce((a, b) => a + b, 0) / snapPcts.length : null;
    if (seasonPct == null && !weeks.length) return;
    byTeam[team].push({
      name,
      pos,
      meta,
      row,
      recs,
      seasonPct,
      byWeek: Object.fromEntries(weeks.map((g) => [g.week, g.off_pct])),
    });
  };
  rowsForGame(gameKeyOf(sample)).forEach((r) => {
    const meta = intelPlayer(r.player);
    addPlayer(r.player, meta, intelLogs(r.gsis_id || meta?.gsis_id), r);
  });
  Object.values(state.intel?.players || {}).forEach((p) => {
    const team = abbr(p.team);
    if (team !== home && team !== away) return;
    addPlayer(p.name, p, intelLogs(p.gsis_id), null);
  });
  const weeks = [...weekSet].filter(Boolean).sort((a, b) => a - b).slice(-6);
  const tone = (n, avg) => {
    if (n == null) return "snap-miss";
    if (avg == null) return "";
    if (n >= avg + 8) return "snap-up";
    if (n <= avg - 8) return "snap-down";
    return "snap-ok";
  };
  const table = (team, list) => {
    if (!list.length) return "";
    list.sort((a, b) => (b.seasonPct || 0) - (a.seasonPct || 0));
    const label = TEAM_CODE_NICK[team] ? `${team} ${TEAM_CODE_NICK[team]}` : team;
    return `<div class="snap-board">
      <h3>${escapeHtml(label)}</h3>
      <table class="popup-table snap-table">
        <thead><tr><th>Player</th><th>Pos</th><th>Season snap %</th>${weeks.map((w) => `<th>W${w}</th>`).join("")}</tr></thead>
        <tbody>${list.slice(0, 18).map((p) => {
          const pct = p.seasonPct == null ? 0 : Math.round(p.seasonPct);
          const row = p.row || { player: p.name, event_id: "", market: "", side: "", headshot: p.meta?.headshot };
          return `<tr class="popup-line" data-player="${escapeHtml(p.name)}" data-event="${escapeHtml(row.event_id || "")}" data-market="${escapeHtml(row.market || row.stat || "")}" data-side="${escapeHtml(row.side || "")}">
            <td>${headshotTag(row.headshot || p.meta?.headshot)} ${escapeHtml(p.name)}</td>
            <td>${escapeHtml(p.pos || "")}</td>
            <td><div class="snap-bar-wrap"><span class="snap-bar" style="width:${Math.min(100, pct)}%"></span><b>${p.seasonPct == null ? "—" : `${pct}%`}</b></div></td>
            ${weeks.map((w) => {
              const n = p.byWeek[w];
              const v = n == null ? "—" : `${Math.round(n)}%`;
              return `<td class="${tone(n, p.seasonPct)}">${v}</td>`;
            }).join("")}
          </tr>`;
        }).join("")}</tbody>
      </table>
    </div>`;
  };
  const html = `${table(away, byTeam[away] || [])}${table(home, byTeam[home] || [])}`;
  if (!html) return "";
  return `<div class="preview-card snap-card">
    <h3>Snaps by team <span class="muted" style="font-weight:400;font-size:12px">${escapeHtml(intelStamp())}</span></h3>
    <div class="corr-why">${season} offensive snap %. Green / red is vs that player's own season average. QBs do not show routes.</div>
    ${html}
  </div>`;
}

function bestGameBook(books, market, side, targetLine) {
  let best = null;
  const want = targetLine != null && Number.isFinite(Number(targetLine)) ? Number(targetLine) : null;
  Object.entries(books || {}).forEach(([k, pack]) => {
    const rec = pack?.[market];
    const price = Number(rec?.[side]);
    if (!Number.isFinite(price) || Math.abs(price) < 100 || Math.abs(price) > 2000) return;
    if (want != null && rec?.line != null && Number.isFinite(Number(rec.line)) && Math.abs(Number(rec.line) - want) > 0.05) return;
    const book = canonBook(k);
    if (!best || price > Number(best.price)) best = { book, price, line: rec.line };
  });
  if (!best && want != null) return bestGameBook(books, market, side, null);
  return best;
}

function marketSideCard(label, best, hot, kalshiM, share, marketWord) {
  const meta = best ? extraBookMeta(best.book) : null;
  const book = best
    ? `${meta ? `${bookMark(meta, "sm")} ` : ""}${escapeHtml(meta?.name || best.book)} <b>${american(best.price)}</b>`
    : `<span class="muted">No price</span>`;
  let kLine = "";
  if (kalshiM && kalshiM.implied != null) {
    const cash = kalshiM.flipped ? "other side" : (moneyShort(kalshiM.dollar) || "");
    const pct = !kalshiM.flipped && share != null ? ` · ${share}% of ${marketWord} $` : "";
    kLine = `<div class="line-note">Kalshi ${kalshiM.implied}¢ ${american(centsToAmerican(kalshiM.implied))}${cash ? ` · ${cash}` : ""}${pct}</div>`;
  }
  return `<div class="gm-side ${hot ? "hot" : ""}">
    <div class="gm-line">${escapeHtml(label)}</div>
    <div class="gm-book">${book}</div>
    ${kLine}
  </div>`;
}

function sameGame(a, b) {
  if (!a || !b) return false;
  if (gameKeyOf(a) && gameKeyOf(a) === gameKeyOf(b)) return true;
  const an = [normName(a.away_team), normName(a.home_team)];
  const bn = [normName(b.away_team), normName(b.home_team)];
  const hit = (x, y) => x && y && (x === y || x.endsWith(y) || y.endsWith(x));
  return (hit(an[0], bn[0]) && hit(an[1], bn[1])) || (hit(an[0], bn[1]) && hit(an[1], bn[0]));
}

function espnGame(sample) {
  return (state.nbaIntel?.game_odds || []).find((g) => sameGame(g, sample)) || null;
}

function previewGameMarkets(sample) {
  const rawListed = (state.data?.games || []).find((g) => sameGame(g, sample)) || sample;
  const listed = { ...rawListed };
  const espn = espnGame(sample);
  const home = abbr(listed.home_team, listed) || listed.home_team || "Home";
  const away = abbr(listed.away_team, listed) || listed.away_team || "Away";
  const books = { ...(listed.books || {}) };
  if (espn) {
    const dk = { ...(books.draftkings || {}) };
    if (espn.ml_home != null || espn.ml_away != null) {
      dk.ml = { home: espn.ml_home, away: espn.ml_away };
      if (listed.ml_home == null) listed.ml_home = espn.ml_home;
      if (listed.ml_away == null) listed.ml_away = espn.ml_away;
    }
    if (espn.total_over != null || espn.total_under != null) {
      dk.total = { ...(dk.total || {}), line: espn.total ?? dk.total?.line, over: espn.total_over, under: espn.total_under };
    }
    if (espn.spread_home != null || espn.spread_away != null) {
      dk.spread = { ...(dk.spread || {}), line: espn.spread ?? dk.spread?.line, home: espn.spread_home, away: espn.spread_away };
    }
    books.draftkings = dk;
  }
  const hasBooks = Object.keys(books).length > 0;
  const n = listed.spread != null ? Number(listed.spread) : null;
  const t = listed.total != null ? Number(listed.total) : null;
  const homeSpread = n == null ? home : (n > 0 ? `${home} +${n}` : `${home} ${n}`);
  const awaySpread = n == null ? away : (n > 0 ? `${away} ${-n}` : `${away} +${Math.abs(n)}`);
  const rows = [];
  if (n != null || bestGameBook(books, "spread", "home") || bestGameBook(books, "spread", "away") || espn) {
    rows.push({
      market: "Spread",
      a: homeSpread,
      b: awaySpread,
      oa: bestGameBook(books, "spread", "home", n),
      ob: bestGameBook(books, "spread", "away", n),
      leanA: listed.spread_proj != null && n != null ? Number(listed.spread_proj) < n : null,
      ka: null, kb: null, kkind: "cover",
    });
  }
  if (t != null || bestGameBook(books, "total", "over") || bestGameBook(books, "total", "under") || espn) {
    rows.push({
      market: "Total",
      a: t != null ? `Over ${t}` : "Over",
      b: t != null ? `Under ${t}` : "Under",
      oa: bestGameBook(books, "total", "over", t),
      ob: bestGameBook(books, "total", "under", t),
      leanA: listed.total_proj != null && t != null ? Number(listed.total_proj) > t : null,
    });
  }
  const mlHome = bestGameBook(books, "ml", "home");
  const mlAway = bestGameBook(books, "ml", "away");
  if (listed.ml_home != null || listed.ml_away != null || mlHome || mlAway || espn) {
    rows.push({
      market: "Moneyline",
      a: `${home} ${listed.ml_home != null ? american(listed.ml_home) : ""}`.trim(),
      b: `${away} ${listed.ml_away != null ? american(listed.ml_away) : ""}`.trim(),
      oa: mlHome || (listed.ml_home != null ? { book: "consensus", price: listed.ml_home } : null),
      ob: mlAway || (listed.ml_away != null ? { book: "consensus", price: listed.ml_away } : null),
      leanA: listed.ml_home != null && listed.ml_away != null ? Number(listed.ml_home) < Number(listed.ml_away) : null,
    });
  }
  const k = state.data?.kalshi || {};
  const kWin = kalshiSides(k.ml, listed, "win");
  const kCov = kalshiSides(k.spread, listed, "cover");
  const kTot = kalshiSides(k.total, listed, "total");
  const winPair = (kWin.home?.dollar || 0) + (kWin.away?.dollar || 0);
  const covPair = (kCov.home?.dollar || 0) + (kCov.away?.dollar || 0);
  const totPair = (kTot.over?.dollar || 0) + (kTot.under?.dollar || 0);
  rows.forEach((r) => {
    if (r.market === "Moneyline") {
      r.ka = kWin.home; r.kb = kWin.away;
      r.sa = volShare(kWin.home?.dollar, winPair);
      r.sb = volShare(kWin.away?.dollar, winPair);
      r.kw = "ML";
    }
    if (r.market === "Spread") {
      r.ka = kCov.home; r.kb = kCov.away;
      r.sa = volShare(kCov.home?.dollar, covPair);
      r.sb = volShare(kCov.away?.dollar, covPair);
      r.kw = "spread";
    }
    if (r.market === "Total") {
      r.ka = kTot.over; r.kb = kTot.under;
      r.sa = volShare(kTot.over?.dollar, totPair);
      r.sb = volShare(kTot.under?.dollar, totPair);
      r.kw = "total";
    }
  });
  const marketsHtml = rows.length ? gpCollapsible("game-markets", "Game markets · best book", `${rows.length} markets`, `<div class="gm-board">
      ${rows.map((r) => {
        let hotA = r.leanA === true;
        let hotB = r.leanA === false;
        if (r.leanA == null && r.oa?.price != null && r.ob?.price != null) {
          const pa = Number(r.oa.price);
          const pb = Number(r.ob.price);
          hotA = pa > pb;
          hotB = pb > pa;
        }
        return `<div class="gm-col">
          <div class="gm-lab">${escapeHtml(r.market)}</div>
          <div class="gm-pair">
            ${marketSideCard(r.a, r.oa, hotA, r.ka, r.sa, r.kw)}
            ${marketSideCard(r.b, r.ob, hotB, r.kb, r.sb, r.kw)}
          </div>
        </div>`;
      }).join("")}
    </div>
    <div class="corr-why">${hasBooks ? "Each market is a column. Left / right inside it are the two sides. Green = lean." : "Run Update NFL Props so per-book game odds are written into the JSON."}</div>`) : "";
  return marketsHtml + previewKalshi(sample);
}

function formatKalshiProp(m, side) {
  const raw = String(m?.title || "").replace(/\s+/g, " ").trim();
  const parts = raw.split(":");
  const player = (parts[0] || "").trim();
  let rest = (parts.slice(1).join(":") || raw).trim();
  rest = rest.replace(/^(over|under)\s+/i, "");
  rest = rest.replace(/\b([a-z])/g, (ch) => ch.toUpperCase());
  const under = /under|no/i.test(String(side || "Over"));
  const mark = under
    ? `<span class="tag under" title="Under">↓</span>`
    : `<span class="tag over" title="Over">↑</span>`;
  if (player && rest && player.toLowerCase() !== rest.toLowerCase()) {
    return `${escapeHtml(player)} ${mark} ${escapeHtml(rest)}`;
  }
  return `${mark} ${escapeHtml(raw)}`;
}

function gameTeams(sample) {
  const set = new Set();
  const bump = (t) => {
    const nba = nbaTeam(t);
    if (nba?.abbr) { set.add(nba.abbr); return; }
    const a = abbr(t);
    if (a && TEAM_CODE_NICK[a]) set.add(a);
  };
  bump(sample?.home_team);
  bump(sample?.away_team);
  String(sample?.game || "").split("@").forEach(bump);
  String(gameKeyOf(sample) || "").split("@").forEach(bump);
  return set;
}

function gameRosterNames(sample) {
  const teams = gameTeams(sample);
  if (teams.size < 2) return new Set();
  const names = new Set();
  const add = (name, team) => {
    const n = nameKey(name);
    const t = abbr(team);
    if (!n || !t || !teams.has(t)) return;
    names.add(n);
  };
  rowsForGame(gameKeyOf(sample)).forEach((r) => add(r.player, rowTeam(r) || r.team));
  (state.nbaRoster || []).forEach((p) => add(p.name, p.team));
  Object.values(state.intel?.players || {}).forEach((p) => {
    add(p.full_name || p.name || p.display_name, p.team);
  });
  return names;
}

function kalshiNameMatch(title, name) {
  const t = nameKey(title);
  const n = nameKey(name);
  if (!t || !n) return false;
  if (t.includes(n)) return true;
  const toks = n.split(" ");
  if (toks.length < 2) return false;
  const first = toks[0];
  const last = toks[toks.length - 1];
  if (last.length < 4) return false;
  const initial = first[0];
  return t.includes(last) && (t.includes(`${initial} ${last}`) || t.includes(`${initial}${last}`) || t.startsWith(`${initial} `));
}

function kalshiPropsForGame(sample) {
  const list = state.data?.kalshi?.props || [];
  if (!list.length || !sample) return [];
  const homeAb = nbaTeam(sample.home_team)?.abbr;
  const awayAb = nbaTeam(sample.away_team)?.abbr;
  if (homeAb && awayAb) {
    const tagged = list.filter((m) => {
      const ev = String(m.event || "").toUpperCase();
      return ev.includes(homeAb) && ev.includes(awayAb);
    });
    if (tagged.length) return tagged.sort((a, b) => (b.dollar || 0) - (a.dollar || 0));
  }
  const roster = gameRosterNames(sample);
  if (!roster.size) return [];
  const teams = gameTeams(sample);
  return list.filter((m) => {
    const player = (m.title || "").split(":")[0];
    const key = nameKey(player);
    if (roster.has(key)) return true;
    for (const name of roster) {
      if (kalshiNameMatch(player, name)) return true;
    }
    const blob = `${m.title || ""} ${m.subtitle || ""}`.toUpperCase();
    return [...teams].some((t) => blob.includes(` ${t} `) || blob.startsWith(`${t} `));
  }).sort((a, b) => (b.dollar || 0) - (a.dollar || 0));
}

function kalshiPropsForPlayer(player) {
  const list = state.data?.kalshi?.props || [];
  const key = nameKey(player);
  if (!key) return [];
  return list.filter((m) => kalshiNameMatch(`${m.title || ""} ${m.subtitle || ""}`, player))
    .sort((a, b) => (b.dollar || 0) - (a.dollar || 0));
}

function kalshiActionNote(m, best, sample) {
  const title = nameKey(m.title);
  const match = (best || []).find((x) => {
    const n = nameKey(x.r.player);
    return n && title.includes(n);
  });
  if (match) return `Best prop: ${match.r.player} ${match.r.side} ${match.r.line ?? ""} ${match.r.stat}`;
  const script = gameScript(sample);
  if (!script) return "";
  const t = `${m.title || ""} ${m.subtitle || ""}`.toLowerCase();
  if (/rush|carry/.test(t) && nameKey(script.favName).split(" ").pop() && t.includes(nameKey(script.favName).split(" ").pop())) {
    return `Script: ${script.fav} favorite run`;
  }
  if (/(pass|rec|receiving|passing)/.test(t) && nameKey(script.dogName).split(" ").pop() && t.includes(nameKey(script.dogName).split(" ").pop())) {
    return `Script: ${script.dog} trailing pass`;
  }
  return "";
}

function previewAction(sample, best) {
  const props = kalshiPropsForGame(sample);
  if (!props.length) return "";
  const total = props.reduce((s, m) => s + (m.dollar || 0), 0);
  const script = gameScript(sample);
  const hits = props.slice(0, 8).map((m) => {
    const title = nameKey(m.title);
    const match = (best || []).find((x) => {
      const n = nameKey(x.r.player);
      return n && (title.includes(n) || title.includes(n.split(" ").pop()));
    });
    let why = "";
    if (match) why = `Also in Best Props: ${match.r.player} ${match.r.side} ${match.r.line ?? ""} ${match.r.stat}`;
    else if (script) {
      const t = `${m.title || ""} ${m.subtitle || ""}`.toLowerCase();
      if (/rush|carry/.test(t) && nameKey(script.favName).split(" ").pop() && t.includes(nameKey(script.favName).split(" ").pop())) {
        why = `Fits the script: ${script.fav} favorite should run if they lead.`;
      } else if (/(pass|rec|receiving|passing)/.test(t) && nameKey(script.dogName).split(" ").pop() && t.includes(nameKey(script.dogName).split(" ").pop())) {
        why = `Fits the script: ${script.dog} trailing and throwing.`;
      }
    }
    return { m, why, share: volShare(m.dollar, total) };
  });
  return `<div class="preview-card">
    <details class="preview-fold">
      <summary>Where the prop action is <span class="muted">${hits.length}</span></summary>
      ${hits.map(({ m, why, share }) => `<div class="preview-prop">
        <div><b>${formatKalshiProp(m, "Over")}</b>
          <div class="corr-why">Yes ${m.implied != null ? m.implied + "¢" : ""} (${american(centsToAmerican(m.implied))}) · ${moneyShort(m.dollar) || "$0"}${share != null ? ` · ${share}% of this game's Kalshi prop $` : ""}</div>
          ${why ? `<div class="corr-why">${escapeHtml(why)}</div>` : ""}
        </div>
        <span>${share != null ? share + "%" : "—"}</span>
      </div>`).join("")}
    </details>
  </div>`;
}

function previewKalshi(sample) {
  const k = state.data?.kalshi || {};
  const away = abbr(sample.away_team) || "Away";
  const home = abbr(sample.home_team) || "Home";
  const blocks = [
    ["Win", k.ml, "win"],
    ["Cover", k.spread, "cover"],
    ["Total", k.total, "total"],
  ];
  const rows = [];
  blocks.forEach(([lab, list, kind]) => {
    if (kind === "total") {
      const homeAb = nbaTeam(sample.home_team)?.abbr;
      const awayAb = nbaTeam(sample.away_team)?.abbr;
      const line = Number(sample.total);
      const hits = (list || []).filter((m) => {
        const ev = String(m.event || "").toUpperCase();
        return homeAb && awayAb && ev.includes(homeAb) && ev.includes(awayAb);
      });
      if (!hits.length) return;
      const traded = hits.reduce((s, m) => s + (m.dollar || 0), 0);
      hits.sort((a, b) => {
        const da = a && parseKalshiPts(a) == null ? 99 : Math.abs(parseKalshiPts(a) - (Number.isFinite(line) ? line : parseKalshiPts(a)));
        const db = b && parseKalshiPts(b) == null ? 99 : Math.abs(parseKalshiPts(b) - (Number.isFinite(line) ? line : parseKalshiPts(b)));
        return da - db || (b.dollar || 0) - (a.dollar || 0);
      });
      const m = hits[0];
      rows.push({
        market: "Total",
        name: `Over ${parseKalshiPts(m) ?? ""}`.trim(),
        verb: "",
        cents: m.implied,
        amer: centsToAmerican(m.implied),
        dollar: traded,
        share: null,
        pts: null,
        flipped: false,
      });
      return;
    }
    const sides = kalshiSides(list, sample, kind);
    const pair = (sides.away?.dollar || 0) + (sides.home?.dollar || 0);
    [["away", away, sides.away], ["home", home, sides.home]].forEach(([, name, m]) => {
      if (!m) return;
      rows.push({
        market: lab,
        name,
        verb: kind === "cover" ? "covers" : "wins",
        cents: m.implied,
        amer: centsToAmerican(m.implied),
        dollar: m.flipped ? null : m.dollar,
        share: m.flipped ? null : volShare(m.dollar, pair),
        pts: parseKalshiPts(m),
        flipped: !!m.flipped,
        url: kalshiMarketUrl(m),
      });
    });
  });
  const best = previewBest(rowsForGame(gameKeyOf(sample)));
  const allProps = kalshiPropsForGame(sample);
  const props = allProps.slice(0, 10);
  if (!rows.length && !props.length) return "";
  const table = rows.length ? `<table class="popup-table" style="margin-top:8px">
    <thead><tr><th>Bet</th><th>Price</th><th>American</th><th>$ traded</th><th>Share of that market</th></tr></thead>
    <tbody>${rows.map((r) => `<tr>
      <td><a class="mkt-link" href="${escapeHtml(r.url || EXCHANGE_SITE_URLS.kalshi)}" target="_blank" rel="noopener"><b>${escapeHtml(r.name)} ${r.verb}</b>${r.pts != null && r.market === "Cover" ? ` ${r.pts}` : ""}<span class="ext-arr">↗</span></a></td>
      <td>${r.cents != null ? r.cents + "¢" : "—"}</td>
      <td>${american(r.amer)}</td>
      <td>${r.flipped ? "same contract" : volBadgeHtml(r.dollar, { bucket: "game", showTier: true })}</td>
      <td>${r.flipped ? "No side" : (r.share != null ? r.share + "%" : "—")}</td>
    </tr>`).join("")}</tbody>
  </table>
  <div class="corr-why">Price ¢ = chance that bet hits. Share = this side’s $ vs the other side in the same market. A 13.5 alt is not the game spread.</div>` : "";
  const propPool = allProps.reduce((s, m) => s + (m.dollar || 0), 0);
  const who = escapeHtml(matchup(sample) || gameKeyOf(sample) || "this game");
  const propHtml = props.length
    ? `<details class="gp-sub-collapse" data-gp-sec="kalshi-props"${state.gpCollapsed?.has("kalshi-props") ? "" : " open"}>
      <summary><span>Player props on Kalshi · Over / Yes <span class="gp-count-pill" style="margin-left:6px">${allProps.length} matched</span></span><span class="gp-chev" aria-hidden="true">▾</span></summary>
      <div class="gp-sub-body">
        <div class="corr-why">${who} only · ${allProps.length} matched</div>
        <table class="popup-table">
          <thead><tr><th>Over bet</th><th>Yes ¢</th><th>American</th><th>$ traded</th><th>% of game prop $</th><th>Action</th></tr></thead>
          <tbody>${props.map((m) => `<tr>
          <td><a class="mkt-link" href="${escapeHtml(kalshiMarketUrl(m))}" target="_blank" rel="noopener">${formatKalshiProp(m, "Over")}<span class="ext-arr">↗</span></a></td>
          <td>${m.implied != null ? m.implied + "¢" : ""}</td>
          <td>${american(centsToAmerican(m.implied))}</td>
          <td>${moneyShort(m.dollar) || "—"}</td>
          <td>${volShare(m.dollar, propPool) != null ? volShare(m.dollar, propPool) + "%" : "—"}</td>
          <td class="corr-why">${escapeHtml(kalshiActionNote(m, best, sample) || "—")}</td>
        </tr>`).join("")}</tbody></table>
        <div class="corr-why">Only players on this roster. Each row is the Over (Yes).</div>
      </div>
    </details>`
    : "";
  const pmAll = allPolymarketMarkets();
  const aLow = String(away || "").toLowerCase().split(" ").pop();
  const hLow = String(home || "").toLowerCase().split(" ").pop();
  const pmGame = (aLow && hLow) ? pmAll.filter((m) => {
    const hay = `${m.event_title || ""} ${m.title || ""} ${m.event_slug || ""}`.toLowerCase();
    return hay.includes(aLow) && hay.includes(hLow) && Number(m.dollar || 0) > 0;
  }).sort((a, b) => (Number(b.dollar) || 0) - (Number(a.dollar) || 0)).slice(0, 10) : [];
  const pmHtml = pmGame.length
    ? `<details class="gp-sub-collapse" data-gp-sec="pm-volume"${state.gpCollapsed?.has("pm-volume") ? "" : " open"}>
      <summary><span><span class="vol-src-tag pm">PM</span>Polymarket volume <span class="gp-count-pill" style="margin-left:6px">${pmGame.length} markets</span></span><span class="gp-chev" aria-hidden="true">▾</span></summary>
      <div class="gp-sub-body">
        <table class="popup-table">
          <thead><tr><th>Market</th><th>Yes ¢</th><th>$ traded</th><th>24h $</th></tr></thead>
          <tbody>${pmGame.map((m) => `<tr>
            <td><a class="mkt-link" href="${escapeHtml(polymarketUrl(m))}" target="_blank" rel="noopener">${escapeHtml((m.title || "").slice(0, 64))}<span class="ext-arr">↗</span></a></td>
            <td class="price">${centsWithAmerican(m.implied)}</td>
            <td>${volBadgeHtml(m.dollar, { bucket: m.bucket, showTier: true })}</td>
            <td>${moneyShort(m.dollar_24h) || "—"}</td>
          </tr>`).join("")}</tbody>
        </table>
      </div>
    </details>`
    : "";
  const totalMkts = rows.length + allProps.length + pmGame.length;
  const secTitle = pmGame.length ? "Exchange volume (Kalshi + Polymarket)" : "Kalshi volume";
  return gpCollapsible("kalshi-volume", secTitle, `${totalMkts} markets`, `${table}${propHtml}${pmHtml}`, { style: "margin-top:10px" });
}

function nbaTeam(name) {
  const raw = String(name || "").trim();
  if (!raw) return null;
  const up = raw.toUpperCase();
  const byAbbr = Object.entries(NBA_ABBR).find(([, ab]) => ab === up);
  if (byAbbr) return { abbr: up, name: byAbbr[0], short: byAbbr[0].split(" ").pop() };
  const canon = canonicalNbaTeam(raw);
  const ab = NBA_ABBR[canon];
  if (ab) return { abbr: ab, name: canon, short: canon.split(" ").pop() };
  const intel = state.nbaIntel;
  if (!intel) return null;
  const n = normName(canon || raw);
  const nick = normName(raw).split(" ").pop();
  return (intel.teams || []).find((t) => {
    const full = normName(t.name);
    const short = normName(t.short);
    const code = normName(t.abbr);
    return full === n || short === n || code === n || short === nick || full.endsWith(` ${nick}`);
  }) || null;
}

function nbaRosterOf(name) {
  const key = normName(name);
  return (state.nbaRoster || []).find((p) => normName(p.name) === key) || null;
}


// ESPN team codes (nba-intel.json, nba_game_log.csv) -> standard codes used by nba_stats.csv / projected_starters.csv
const NBA_ESPN_CODE = { GS: "GSW", SA: "SAS", NO: "NOP", NY: "NYK", UTAH: "UTA", WSH: "WAS", PHO: "PHX", BRK: "BKN", CHO: "CHA" };

function nbaStdTeamCode(code) {
  const up = String(code || "").trim().toUpperCase();
  if (!up) return "";
  if (NBA_ESPN_CODE[up]) return NBA_ESPN_CODE[up];
  if (Object.values(NBA_ABBR).includes(up)) return up;
  const t = nbaTeam(up);
  const ab = String(t?.abbr || "").toUpperCase();
  return NBA_ESPN_CODE[ab] || ab || up;
}

function nbaTeamCodeOf(name) {
  return nbaStdTeamCode(nbaTeam(name)?.abbr || name);
}

function nbaIntelDvpBoard(code) {
  const dvp = state.nbaIntel?.dvp;
  if (!dvp || !code) return null;
  const std = nbaStdTeamCode(code);
  if (dvp[std]) return dvp[std];
  const key = Object.keys(dvp).find((k) => nbaStdTeamCode(k) === std);
  return key ? dvp[key] : null;
}

function nbaIntelLineupFor(code) {
  const lineups = state.nbaIntel?.lineups;
  if (!lineups || !code) return [];
  const std = nbaStdTeamCode(code);
  if (lineups[std]) return lineups[std];
  const key = Object.keys(lineups).find((k) => nbaStdTeamCode(k) === std);
  return key ? lineups[key] : [];
}

function nbaTeamOnSlate(name) {
  const code = nbaTeamCodeOf(name);
  return !!code && (state.nbaRoster || []).some((p) => nbaStdTeamCode(p.team) === code);
}

function nbaIntelInjuryOf(name) {
  const key = normName(name);
  return (state.nbaIntel?.injuries || []).find((i) => normName(i.name) === key) || null;
}

function nbaIntelHeadshot(name) {
  const key = normName(name);
  const inj = nbaIntelInjuryOf(name);
  if (inj?.headshot) return inj.headshot;
  const lineups = state.nbaIntel?.lineups || {};
  for (const list of Object.values(lineups)) {
    const hit = (list || []).find((p) => normName(p.name) === key && p.headshot);
    if (hit) return hit.headshot;
  }
  return "";
}

function nbaLogFp(g) {
  if (g?.fp != null && Number.isFinite(Number(g.fp))) return Number(g.fp);
  const n = (v) => (v == null || !Number.isFinite(Number(v)) ? null : Number(v));
  const pts = n(g?.pts);
  if (pts == null) return null;
  const reb = n(g.reb) || 0, ast = n(g.ast) || 0, stl = n(g.stl) || 0, blk = n(g.blk) || 0;
  let fp = pts + 1.25 * reb + 1.5 * ast + 2 * stl + 2 * blk - 0.5 * (n(g.to) || 0) + 0.5 * (n(g.fg3) || 0);
  const dd = [pts, reb, ast, stl, blk].filter((v) => v >= 10).length;
  if (dd >= 2) fp += 1.5;
  if (dd >= 3) fp += 3;
  return fp;
}

// Recent average minutes / DK fantasy points over the player's last `n` games this season.
function nbaRecentGames(name) {
  const key = normName(name);
  const fromCsv = state.nbaLogMap ? (state.nbaLogMap[key] || []) : null;
  if (fromCsv && fromCsv.length) return fromCsv;
  const intel = (state.nbaIntel?.logs || {})[key] || [];
  if (intel.length) return intel;
  return fromCsv || nbaLogs(name);
}

function nbaRecentAvg(name, n = 10) {
  const games = nbaRecentGames(name).filter((g) => g && (g.min == null || Number(g.min) > 0)).slice(0, n);
  if (!games.length) return null;
  const mean = (vals) => {
    const v = vals.filter((x) => x != null && Number.isFinite(Number(x))).map(Number);
    return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
  };
  return {
    min: mean(games.map((g) => g.min)),
    fp: mean(games.map((g) => nbaLogFp(g))),
    games: games.length,
    team: nbaStdTeamCode(games[0].team),
    pos: games.find((g) => g.pos)?.pos || "",
    lastDate: games[0].date || "",
  };
}

function nbaLogDateKey(s) {
  const raw = String(s || "");
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return Number(raw.slice(0, 10).replace(/-/g, ""));
  return nbaDateKey(raw);
}

// Players on `code` from the game log: [{ name, key, games }] with games newest first.
function nbaLoggedTeamPlayers(code) {
  const std = nbaStdTeamCode(code);
  const byPlayer = new Map();
  const add = (key, name, g) => {
    if (!byPlayer.has(key)) byPlayer.set(key, { name: name || "", games: [] });
    const rec = byPlayer.get(key);
    if (!rec.name && name) rec.name = name;
    rec.games.push(g);
  };
  if (state.nbaLogMap && Object.keys(state.nbaLogMap).length) {
    Object.entries(state.nbaLogMap).forEach(([key, games]) => (games || []).forEach((g) => add(key, g.name, g)));
    // Players missing from this season's CSV log (e.g. returning from injury) fall back to ESPN intel logs.
    Object.entries(state.nbaIntel?.logs || {}).forEach(([key, games]) => {
      if ((state.nbaLogMap[key] || []).length) return;
      (games || []).forEach((g) => add(key, "", g));
    });
  } else {
    Object.entries(state.nbaIntel?.logs || {}).forEach(([key, games]) => (games || []).forEach((g) => add(key, "", g)));
  }
  const out = [];
  byPlayer.forEach((rec, key) => {
    const games = rec.games.slice().sort((a, b) => nbaLogDateKey(b.date) - nbaLogDateKey(a.date));
    if (nbaStdTeamCode(games[0]?.team) !== std) return; // player's current team = team of most recent game
    out.push({ key, name: rec.name, games });
  });
  return out;
}

function nbaIntelTeamInjuries(code) {
  const std = nbaStdTeamCode(code);
  return (state.nbaIntel?.injuries || []).filter((i) => nbaTeamCodeOf(i.team) === std);
}

function nbaIntelInjuryRow(i) {
  return {
    name: i.name,
    team: nbaTeamCodeOf(i.team),
    pos: i.pos || "",
    headshot: i.headshot || "",
    injury: nbaInjuryLabel(i.status),
    comment: i.detail || i.injury || "",
    intelInjury: true,
  };
}

function nbaLineup(name) {
  const team = nbaTeam(name);
  const code = team?.abbr;
  // Prefer projected_starters.csv when available
  if (code && state.nbaStarters?.length) {
    const five = state.nbaStarters.filter(s => s.team === code).slice(0, 5);
    if (five.length) {
      return five.map(s => {
        const r = nbaRosterOf(s.name) || {};
        return { name: s.name, pos: s.pos || r.pos || "", headshot: r.headshot || nbaIntelHeadshot(s.name) };
      });
    }
  }
  if (code && state.nbaRoster?.length) {
    const pool = state.nbaRoster.filter((p) => p.team === code && p.injury !== "Out" && p.injury !== "Doubtful");
    const starters = pool.filter((p) => p.starter);
    const order = ["PG", "SG", "SF", "PF", "C"];
    const used = new Set();
    const five = [];
    const take = (p, pos) => {
      if (!p || used.has(normName(p.name)) || five.length >= 5) return;
      used.add(normName(p.name));
      five.push({ name: p.name, pos: pos || p.pos || "", headshot: p.headshot });
    };
    order.forEach((pos) => take(starters.find((p) => p.pos === pos && !used.has(normName(p.name))), pos));
    starters.forEach((p) => take(p, p.pos));
    if (five.length < 5) {
      const rest = pool.filter((p) => !used.has(normName(p.name))).sort((a, b) => (b.min || 0) - (a.min || 0));
      order.forEach((pos) => {
        if (five.some((p) => p.pos === pos)) return;
        take(rest.find((p) => p.pos === pos && !used.has(normName(p.name))), pos);
      });
      rest.forEach((p) => take(p, p.pos));
    }
    if (five.length) return five;
  }
  return team ? nbaIntelLineupFor(team.abbr) : [];
}

function nbaTeamBoard(name) {
  const code = nbaTeamCodeOf(name);
  const onSlate = nbaTeamOnSlate(name);
  if (!code || (!onSlate && !state.nbaStarters?.length && !state.nbaIntel)) return { starters: [], bench: [], out: [], onSlate };
  const pool = onSlate ? state.nbaRoster.filter((p) => nbaStdTeamCode(p.team) === code) : [];
  const sidelined = (p) => p.injury === "Out" || p.injury === "Doubtful";
  const five = nbaLineup(name);
  const used = new Set(five.map((p) => normName(p.name)));
  const intelInj = nbaIntelTeamInjuries(code);
  const intelByName = new Map(intelInj.map((i) => [normName(i.name), i]));
  // Injury from ESPN only when nba_stats.csv does not already list one for this player.
  const withIntelInjury = (p) => {
    const hit = intelByName.get(normName(p.name));
    const next = { ...p };
    if (!next.headshot) next.headshot = hit?.headshot || nbaIntelHeadshot(p.name);
    if (!next.injury && hit) {
      next.injury = nbaInjuryLabel(hit.status);
      if (!next.comment) next.comment = hit.detail || hit.injury || "";
    }
    return next;
  };
  const fillRecent = (p) => {
    const next = { ...p };
    const hasMin = !!(next.projMin || next.min);
    const hasFp = next.fp != null && Number(next.fp) > 0;
    if (hasMin && hasFp) return next;
    const avg = nbaRecentAvg(p.name);
    if (!avg) return next;
    if (!hasMin && avg.min != null) { next.min = avg.min; next.recentAvg = true; }
    if (!hasFp && avg.fp != null) { next.fp = avg.fp; next.recentAvg = true; }
    if (!next.pos && avg.pos) next.pos = avg.pos;
    return next;
  };
  let starters = five.map((p) => {
    const r = nbaRosterOf(p.name) || {};
    return { ...r, name: p.name, pos: p.pos || r.pos || "", headshot: p.headshot || r.headshot || "" };
  });
  let bench;
  let out;
  if (onSlate) {
    const available = pool.filter((p) => !sidelined(p) && !used.has(normName(p.name)));
    available.sort((a, b) => (b.fp || 0) - (a.fp || 0) || (b.projMin || b.min || 0) - (a.projMin || a.min || 0));
    const withRole = available.filter((p) => (p.projMin || p.min || 0) >= 8 || (p.fp || 0) >= 8);
    bench = (withRole.length ? withRole : available).slice(0, 8);
    out = pool.filter(sidelined).sort((a, b) => (b.fp || 0) - (a.fp || 0) || String(a.name).localeCompare(String(b.name)));
    starters = starters.map(withIntelInjury);
    bench = bench.map(withIntelInjury);
  } else {
    starters = starters.map((p) => fillRecent(withIntelInjury(p)));
    const outIntel = intelInj.filter((i) => ["Out", "Doubtful"].includes(nbaInjuryLabel(i.status)));
    const outNames = new Set(outIntel.map((i) => normName(i.name)));
    const logged = nbaLoggedTeamPlayers(code);
    // Team's recent games: a bench candidate must have played in one of the last 10.
    const teamDates = [...new Set(logged.flatMap((p) => p.games.filter((g) => nbaStdTeamCode(g.team) === code).map((g) => nbaLogDateKey(g.date))))].sort((a, b) => b - a);
    const cutoff = teamDates.length ? teamDates[Math.min(9, teamDates.length - 1)] : 0;
    const cands = [];
    logged.forEach((p) => {
      if (!p.name || used.has(p.key) || outNames.has(p.key)) return;
      if (nbaLogDateKey(p.games[0]?.date) < cutoff) return;
      const avg = nbaRecentAvg(p.name);
      if (!avg) return;
      if (!((avg.min || 0) >= 8 || (avg.fp || 0) >= 8)) return;
      const hit = intelByName.get(p.key);
      cands.push({
        name: p.name,
        team: code,
        pos: avg.pos || hit?.pos || "",
        headshot: hit?.headshot || nbaIntelHeadshot(p.name),
        min: avg.min,
        fp: avg.fp,
        recentAvg: true,
        injury: hit ? nbaInjuryLabel(hit.status) : "",
        comment: hit ? (hit.detail || hit.injury || "") : "",
      });
    });
    cands.sort((a, b) => (b.fp || 0) - (a.fp || 0) || (b.min || 0) - (a.min || 0));
    bench = cands.slice(0, 8);
    out = outIntel.map((i) => fillRecent(nbaIntelInjuryRow(i)))
      .sort((a, b) => (b.fp || 0) - (a.fp || 0) || String(a.name).localeCompare(String(b.name)));
  }
  if (onSlate) {
    // Add ESPN Out/Doubtful players the slate sheet does not list at all.
    const listed = new Set(pool.filter((p) => p.injury || p.comment).map((p) => injuryNameKey(p.name)));
    const extraSeen = new Set();
    const extra = intelInj
      .filter((i) => ["Out", "Doubtful"].includes(nbaInjuryLabel(i.status)) && !listed.has(injuryNameKey(i.name)))
      .filter((i) => !pool.some((p) => injuryNameKey(p.name) === injuryNameKey(i.name) && p.injury))
      .filter((i) => { const k = injuryNameKey(i.name); if (extraSeen.has(k)) return false; extraSeen.add(k); return true; })
      .map(nbaIntelInjuryRow);
    if (extra.length) out = out.concat(extra);
  }
  const recent = !onSlate || [...starters, ...bench].some((p) => p.recentAvg);
  return { starters, bench, out, onSlate, recent };
}

const NBA_LOG_CSV = "https://raw.githubusercontent.com/925Sports/nba-dfs-data/refs/heads/main/nba_game_log.csv";
const NBA_STATS_CSV = "https://raw.githubusercontent.com/925Sports/nba-dfs-data/main/nba_stats.csv";
const NBA_ONOFF_CSV = "https://raw.githubusercontent.com/925Sports/nba-dfs-data/main/nba_onoff.csv";
const NBA_WW_CSV = "https://raw.githubusercontent.com/925Sports/nba-dfs-data/main/nba_with_without.csv";
const NBA_STARTERS_CSV = "https://raw.githubusercontent.com/925Sports/nba-dfs-data/main/projected_starters.csv";
const NBA_SEASON_START = Date.UTC(2026, 9, 1);

function nbaDateKey(s) {
  const [m, d, y] = String(s || "").split("/").map(Number);
  if (!y || !m || !d) return 0;
  return y * 10000 + m * 100 + d;
}

function nbaInSeason(dateStr) {
  const [m, d, y] = String(dateStr || "").split("/").map(Number);
  if (!y || !m || !d) return false;
  return Date.UTC(y, m - 1, d) >= NBA_SEASON_START;
}

function nbaOppCode(match) {
  const hit = String(match || "").match(/(?:vs\.?|@)\s*([A-Za-z]{2,4})/);
  return hit ? hit[1].toUpperCase() : "";
}

function nbaStatValue(g, stat) {
  const s = String(stat || "").toLowerCase().replace(/\s+/g, "");
  const num = (v) => {
    if (v == null || v === "") return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  };
  const sum = (...parts) => (parts.some((n) => n == null) ? null : parts.reduce((a, b) => a + b, 0));
  const pts = num(g.pts);
  const reb = num(g.reb);
  const ast = num(g.ast);
  const stl = num(g.stl);
  const blk = num(g.blk);
  const fg3 = num(g.fg3);
  const fg3a = num(g.fg3a);
  const fga = num(g.fga);
  const fgm = num(g.fgm);
  const fta = num(g.fta);
  const ftm = num(g.ftm);
  const fg2a = num(g.fg2a);
  const fg2m = num(g.fg2m);
  const oreb = num(g.oreb);
  const dreb = num(g.dreb);
  const to = num(g.to);
  const pf = num(g.pf);
  const attempt = /att|attempt/.test(s);
  if (s.includes("fantasy")) {
    if (g.fp != null && Number.isFinite(Number(g.fp))) return Number(g.fp);
    if (pts == null || reb == null || ast == null) return null;
    return +((pts + 1.2 * reb + 1.5 * ast + 3 * (stl || 0) + 3 * (blk || 0) - (to || 0)).toFixed(1));
  }
  if (s.includes("pts+rebs+asts") || s.includes("points+rebounds+assists")) return sum(pts, reb, ast);
  if (s.includes("pts+rebs") || s.includes("points+rebounds")) return sum(pts, reb);
  if (s.includes("pts+asts") || s.includes("points+assists")) return sum(pts, ast);
  if (s.includes("rebs+asts") || s.includes("rebounds+assists")) return sum(reb, ast);
  if (s.includes("stock") || ((s.includes("blk") || s.includes("block")) && (s.includes("stl") || s.includes("steal")))) return sum(stl, blk);
  if ((s.includes("3") || s.includes("three")) && attempt) return fg3a;
  if ((s.includes("free") || s.includes("ft")) && attempt) return fta;
  // Two-pointers (made vs attempts)
  if ((s.includes("2") || s.includes("two")) && (s.includes("point") || s.includes("fg") || s.includes("field"))) {
    if (attempt) return fg2a;
    return fg2m;
  }
  if ((s.includes("field") || s.includes("fga") || s.includes("fgatt")) && attempt) return fga;
  if (s.includes("3") || s.includes("three")) return fg3;
  if (s.includes("freethrow") || s === "ftm" || s.includes("freethrowsmade")) return ftm;
  if (s.includes("steal")) return stl;
  if (s.includes("block")) return blk;
  if (s.includes("turnover")) return to;
  if (s.includes("foul")) return pf;
  // Offensive / Defensive rebounds before total
  if ((s.includes("off") || s.includes("oreb")) && s.includes("rebound")) return oreb;
  if ((s.includes("def") || s.includes("dreb")) && s.includes("rebound")) return dreb;
  if (s.includes("rebound")) return reb;
  if (s.includes("assist")) return ast;
  if ((s.includes("fieldgoal") || s.includes("fgmade")) && !attempt) return fgm;
  if (s.includes("point")) return pts;
  if (s.includes("minute")) return g.min == null ? null : Number(g.min);
  return null;
}

function nbaChartRecs(name) {
  return nbaLogs(name).slice().reverse().map((g) => ({ ...g, nba: true }));
}

function parseCsvGrid(text) {
  const rows = [];
  let row = [];
  let cur = "";
  let q = false;
  const s = String(text || "");
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (q) {
      if (ch === '"') {
        if (s[i + 1] === '"') { cur += '"'; i += 1; }
        else q = false;
      } else cur += ch;
    } else if (ch === '"') q = true;
    else if (ch === ",") { row.push(cur); cur = ""; }
    else if (ch === "\n") { row.push(cur); rows.push(row); row = []; cur = ""; }
    else if (ch !== "\r") cur += ch;
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows;
}

function parseNbaLogCsv(text) {
  const rows = parseCsvGrid(text);
  if (!rows.length) return {};
  const head = rows[0].map((h) => h.trim());
  const idx = Object.fromEntries(head.map((h, i) => [h, i]));
  const need = ["PLAYER", "GAME DATE", "PTS", "REB", "AST"];
  if (need.some((k) => idx[k] == null)) return {};
  const num = (v) => {
    const n = parseFloat(String(v ?? "").replace(/%/g, ""));
    return Number.isFinite(n) ? n : null;
  };
  const map = new Map();
  const hist = new Map();
  rows.slice(1).forEach((c) => {
    const name = c[idx.PLAYER];
    const date = c[idx["GAME DATE"]] || "";
    if (!name || !nbaDateKey(date)) return;
    const inSeason = nbaInSeason(date);
    const match = c[idx["MATCH UP"]] || "";
    const fgm = num(c[idx.FGM]);
    const fga = num(c[idx.FGA]);
    const fg3 = num(c[idx["3sPM"]]);
    const fg3a = num(c[idx["3PA"]]);
    const rec = {
      name,
      date,
      team: c[idx.TEAM] || "",
      match,
      opp: nbaOppCode(match),
      home: /vs\.?/i.test(match) && !/@/.test(match),
      min: num(c[idx.MIN]),
      pts: num(c[idx.PTS]),
      reb: num(c[idx.REB]),
      ast: num(c[idx.AST]),
      stl: num(c[idx.STL]),
      blk: num(c[idx.BLK]),
      to: num(c[idx.TOV]),
      pf: num(c[idx.PF]),
      fgm, fga, fg3, fg3a,
      fg2m: fgm != null && fg3 != null ? fgm - fg3 : null,
      fg2a: fga != null && fg3a != null ? fga - fg3a : null,
      oreb: num(c[idx.OREB]),
      dreb: num(c[idx.DREB]),
      ftm: num(c[idx.FTM]),
      fta: num(c[idx.FTA]),
      minRaw: String(c[idx.MIN] || "").trim(),
      fp: num(c[idx.FP]),
      nba: true,
    };
    const key = normName(name);
    if (!hist.has(key)) hist.set(key, []);
    hist.get(key).push(rec);
    if (!inSeason) return;
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(rec);
  });
  const out = {};
  map.forEach((rows, key) => {
    rows.sort((a, b) => nbaDateKey(b.date) - nbaDateKey(a.date));
    out[key] = rows.slice(0, 20);
  });
  const histOut = {};
  hist.forEach((rows, key) => {
    rows.sort((a, b) => nbaDateKey(b.date) - nbaDateKey(a.date));
    histOut[key] = rows;
  });
  state.nbaLogHistory = histOut;
  return out;
}

function nbaPrimaryPos(pos) {
  const first = String(pos || "").toUpperCase().split(/[/,]/)[0].trim();
  return ["PG", "SG", "SF", "PF", "C"].includes(first) ? first : "";
}

function nbaInjuryLabel(s) {
  const u = String(s || "").trim().toUpperCase();
  if (!u) return "";
  if (u === "Q" || u === "GTD" || u.startsWith("QUES") || u.startsWith("GAME TIME")) return "Questionable";
  if (u === "O" || u === "OUT" || u === "OFS") return "Out";
  if (u === "D" || u.startsWith("DOUBT")) return "Doubtful";
  if (u === "P" || u.startsWith("PROB")) return "Probable";
  return String(s).trim();
}

function parseNbaStatsCsv(text) {
  const rows = parseCsvGrid(text);
  if (!rows.length) return [];
  const head = rows[0].map((h) => h.trim());
  const idx = Object.fromEntries(head.map((h, i) => [h, i]));
  const need = ["Player Name", "Position", "Team"];
  if (need.some((k) => idx[k] == null)) return [];
  const minIdx = head.indexOf("MIN Avg");
  const by = new Map();
  rows.slice(1).forEach((c) => {
    const name = c[idx["Player Name"]];
    const posRaw = c[idx.Position] || "";
    if (!name || posRaw === "CPT" || posRaw === "UTIL") return;
    const key = normName(name);
    const rec = by.get(key) || {
      name, team: "", opp: "", pos: "", starter: false,
      injury: "", comment: "", dvpRank: "", dvpProj: null, headshot: "", min: 0, projMin: null, fp: null,
      avgProjected: null, dvpAdjusted: null, totalProjection: null, underdogLine: null,
    };
    const pos = nbaPrimaryPos(posRaw);
    const slot = ["PG", "SG", "SF", "PF", "C"].includes(posRaw) ? posRaw : "";
    if ((c[idx.Starter] || "").toLowerCase() === "yes") {
      rec.starter = true;
      if (slot) rec.pos = slot;
    } else if (!rec.pos) rec.pos = slot || pos;
    if (!rec.team && c[idx.Team]) rec.team = c[idx.Team];
    const oppIdx = head.indexOf("Opp");
    if (!rec.opp && oppIdx >= 0 && c[oppIdx]) rec.opp = c[oppIdx];
    if (!rec.injury && c[idx["Injury Status"]]) rec.injury = nbaInjuryLabel(c[idx["Injury Status"]]);
    if (!rec.comment && c[idx.Comment]) rec.comment = c[idx.Comment];
    if (!rec.dvpRank && c[idx["DVP Rank"]]) rec.dvpRank = String(c[idx["DVP Rank"]]).trim();
    const proj = Number(c[idx["DvP Projection"]]);
    if (rec.dvpProj == null && Number.isFinite(proj)) rec.dvpProj = proj;
    if (!rec.headshot && c[idx["Headshot URL"]]) rec.headshot = c[idx["Headshot URL"]];
    const mins = Number(minIdx >= 0 ? c[minIdx] : "");
    if (Number.isFinite(mins)) rec.min = Math.max(rec.min || 0, mins);
    const pminIdx = head.indexOf("Projected Minutes");
    const pmin = Number(pminIdx >= 0 ? c[pminIdx] : "");
    if (Number.isFinite(pmin) && pmin > 0) rec.projMin = Math.max(rec.projMin || 0, pmin);
    const fp = Number(c[idx["Projected FP"]]);
    if (Number.isFinite(fp) && fp > 0 && (rec.fp == null || fp > rec.fp)) rec.fp = fp;
    if (!rec.stats) rec.stats = {};
    const statType = (c[idx["Stat Type"]] || "").trim();
    const oddsType = (c[idx["Odds Type"]] || "").toLowerCase();
    const isStandard = oddsType === "standard" || oddsType === "";
    const avgP = posSheetNum(c[idx["Average Projected"]]);
    const dvpA = posSheetNum(c[idx["DVP Adjusted"]]);
    const totP = posSheetNum(c[idx["Total Projection"]]);
    const udL = posSheetNum(c[idx["Underdog Line"]]);
    if (statType && isStandard) {
      const sk = nbaProjStatKey(statType);
      if (sk) {
        if (!rec.stats[sk]) rec.stats[sk] = {};
        if (avgP != null) rec.stats[sk].avgProjected = avgP;
        if (dvpA != null) rec.stats[sk].dvpAdjusted = dvpA;
        if (totP != null) rec.stats[sk].totalProjection = totP;
        if (udL != null) rec.stats[sk].underdogLine = udL;
      }
    } else if (!statType && (avgP != null || dvpA != null || totP != null || udL != null)) {
      // nba_stats.csv without Stat Type holds Fantasy Score projections
      const fsk = "fantasy score";
      if (!rec.stats[fsk]) rec.stats[fsk] = {};
      if (avgP != null && rec.stats[fsk].avgProjected == null) rec.stats[fsk].avgProjected = avgP;
      if (dvpA != null && rec.stats[fsk].dvpAdjusted == null) rec.stats[fsk].dvpAdjusted = dvpA;
      if (totP != null && rec.stats[fsk].totalProjection == null) rec.stats[fsk].totalProjection = totP;
      if (udL != null && rec.stats[fsk].underdogLine == null) rec.stats[fsk].underdogLine = udL;
    }
    const statCols = [
      ["Points", "points"], ["Rebounds", "rebounds"], ["Assists", "assists"], ["Threes", "3-pt made"],
      ["Blocks", "blocked shots"], ["Steals", "steals"], ["Turnovers", "turnovers"],
      ["PointsReboundsAssists", "pts+rebs+asts"], ["PointsRebounds", "pts+rebs"],
      ["PointsAssists", "pts+asts"], ["ReboundsAssists", "rebs+asts"], ["BlocksSteals", "blks+stls"],
      ["FreeThrowsAttempts", "free throws attempted"], ["FreeThrowsMade", "free throws made"],
      ["FieldGoals", "fg made"], ["AssistsQ1", "assists q1"], ["ReboundsQ1", "rebounds q1"],
      ["PointsQ1", "points q1"], ["Fantasy Score", "fantasy score"],
    ];
    statCols.forEach(([col, sk]) => {
      if (idx[col] == null) return;
      const val = posSheetNum(c[idx[col]]);
      if (val == null) return;
      if (!rec.stats[sk]) rec.stats[sk] = {};
      if (rec.stats[sk].totalProjection == null) rec.stats[sk].totalProjection = val;
    });
    if (avgP != null && rec.avgProjected == null) rec.avgProjected = avgP;
    if (dvpA != null && rec.dvpAdjusted == null) rec.dvpAdjusted = dvpA;
    if (totP != null && rec.totalProjection == null) rec.totalProjection = totP;
    if (udL != null && rec.underdogLine == null) rec.underdogLine = udL;
    by.set(key, rec);
  });
  return [...by.values()];
}

function refreshNbaViews() {
  clearAlignedCache();
  if (state.section === "props") render();
  if (state.section === "preview") renderPreview();
  if (!$("popup")?.hidden && state.popupKey) {
    const parts = state.popupKey.split("|");
    if (parts[0]) openPlayerPopup(parts[0], parts[1], parts[2], parts[3], parts[4], parts[5]);
  }
}

async function loadNbaLogs() {
  if (state.nbaLogMap || state.nbaLogLoading) return state.nbaLogMap || {};
  state.nbaLogLoading = true;
  try {
    const res = await fetch(NBA_LOG_CSV, { cache: "no-cache" });
    if (!res.ok) throw new Error(String(res.status));
    state.nbaLogMap = parseNbaLogCsv(await res.text());
  } catch (_) {
    state.nbaLogMap = {};
  }
  state.nbaLogLoading = false;
  refreshNbaViews();
  return state.nbaLogMap;
}

async function loadNbaRoster() {
  if (state.nbaRoster || state.nbaRosterLoading) return state.nbaRoster || [];
  state.nbaRosterLoading = true;
  try {
    const res = await fetch(NBA_STATS_CSV, { cache: "no-cache" });
    if (!res.ok) throw new Error(String(res.status));
    state.nbaRoster = parseNbaStatsCsv(await res.text());
  } catch (_) {
    state.nbaRoster = [];
  }
  state.nbaRosterLoading = false;
  refreshNbaViews();
  return state.nbaRoster;
}


async function loadNbaOnOff() {
  if (state.nbaOnOff || state.nbaOnOffLoading) return state.nbaOnOff || [];
  state.nbaOnOffLoading = true;
  try {
    const res = await fetch(NBA_ONOFF_CSV, { cache: "no-cache" });
    if (!res.ok) throw new Error(String(res.status));
    const rows = parseCsvGrid(await res.text());
    if (!rows.length) { state.nbaOnOff = []; return state.nbaOnOff; }
    const head = rows[0].map((h) => h.trim());
    const idx = Object.fromEntries(head.map((h, i) => [h, i]));
    const num = (c, k) => (idx[k] != null ? (Number(c[idx[k]]) || 0) : 0);
    state.nbaOnOff = rows.slice(1).map((c) => ({
      team: String(c[idx.TEAM] || "").trim().toUpperCase(),
      player: String(c[idx.PLAYER] || "").trim(),
      teammate: String(c[idx.TEAMMATE] || "").trim(),
      minOn: num(c, "MIN_ON"),
      minOff: num(c, "MIN_OFF"),
      fpOn: num(c, "FP_ON"),
      fpOff: num(c, "FP_OFF"),
      repl: num(c, "REPL_MIN"),
      playGp: num(c, "PLAY_GP"),
      playMin: num(c, "PLAY_MIN"),
      missGp: num(c, "MISS_GP"),
      missMin: num(c, "MISS_MIN"),
    })).filter((r) => r.player && r.teammate);
  } catch (_) { state.nbaOnOff = []; }
  state.nbaOnOffLoading = false;
  refreshNbaViews();
  return state.nbaOnOff;
}

async function loadNbaWithWithout() {
  if (state.nbaWithWithout || state.nbaWwLoading) return state.nbaWithWithout || [];
  state.nbaWwLoading = true;
  try {
    const res = await fetch(NBA_WW_CSV, { cache: "no-cache" });
    if (!res.ok) throw new Error(String(res.status));
    const rows = parseCsvGrid(await res.text());
    if (!rows.length) { state.nbaWithWithout = []; return state.nbaWithWithout; }
    const head = rows[0].map((h) => h.trim());
    const idx = Object.fromEntries(head.map((h, i) => [h, i]));
    const num = (c, k) => (idx[k] != null ? (Number(c[idx[k]]) || 0) : 0);
    state.nbaWithWithout = rows.slice(1).map((c) => ({
      team: String(c[idx.TEAM] || "").trim().toUpperCase(),
      absent: String(c[idx.ABSENT_PLAYER] || "").trim(),
      mate: String(c[idx.TEAMMATE] || "").trim(),
      absentGp: num(c, "ABSENT_GP"),
      absentMin: num(c, "ABSENT_AVG_MIN"),
      withGp: num(c, "WITH_GP"),
      withMin: num(c, "WITH_MIN"),
      withFp: num(c, "WITH_FP"),
      withFppm: num(c, "WITH_FPPM"),
      withUsg: num(c, "WITH_USG40"),
      withoutGp: num(c, "WITHOUT_GP"),
      withoutMin: num(c, "WITHOUT_MIN"),
      withoutFp: num(c, "WITHOUT_FP"),
      withoutFppm: num(c, "WITHOUT_FPPM"),
      withoutUsg: num(c, "WITHOUT_USG40"),
      baseGp: num(c, "BASE_GP"),
      baseMin: num(c, "BASE_MIN"),
      baseFp: num(c, "BASE_FP"),
      minShr: num(c, "MIN_DELTA_SHRUNK"),
      fpShr: num(c, "FP_DELTA_SHRUNK"),
      lastWithout: String(c[idx.LAST_WITHOUT] || "").trim(),
    })).filter((r) => r.absent && r.mate && r.team);
  } catch (_) { state.nbaWithWithout = []; }
  state.nbaWwLoading = false;
  refreshNbaViews();
  return state.nbaWithWithout;
}

async function loadNbaSheetProj() {
  if (state.nbaSheetProj || state.nbaSheetProjLoading || !PP_SHEET_CSV.NBA) return state.nbaSheetProj || new Map();
  state.nbaSheetProjLoading = true;
  try {
    const res = await fetch(PP_SHEET_CSV.NBA, { cache: "no-cache" });
    if (!res.ok) throw new Error(String(res.status));
    const nbaSheetRows = parseCsvRows(await res.text());
    indexNbaSheetProj(nbaSheetRows);
    indexPpStandardLines("NBA", nbaSheetRows);
  } catch (_) {
    if (!state.nbaSheetProj) state.nbaSheetProj = new Map();
  }
  state.nbaSheetProjLoading = false;
  refreshNbaViews();
  return state.nbaSheetProj;
}

async function loadPpStandardNfl() {
  if (state.ppStdLines?.NFL || !PP_SHEET_CSV.NFL) return;
  try {
    const res = await fetch(PP_SHEET_CSV.NFL, { cache: "no-cache" });
    if (!res.ok) return;
    indexPpStandardLines("NFL", parseCsvRows(await res.text()));
    if (state.section === "preview") renderPreview();
  } catch (_) {}
}

async function loadNbaStarters() {
  if (state.nbaStarters || state.nbaStartersLoading) return state.nbaStarters || [];
  state.nbaStartersLoading = true;
  try {
    const res = await fetch(NBA_STARTERS_CSV, { cache: "no-cache" });
    if (!res.ok) throw new Error(String(res.status));
    const rows = parseCsvGrid(await res.text());
    if (!rows.length) { state.nbaStarters = []; return state.nbaStarters; }
    const head = rows[0].map(h => h.trim());
    const idx = Object.fromEntries(head.map((h,i)=>[h,i]));
    state.nbaStarters = rows.slice(1).map(c => ({
      team: c[idx.Team] || "",
      pos: c[idx.Position] || "",
      name: c[idx["Player Name"]] || "",
      source: c[idx.Source] || "",
    })).filter(r => r.name);
  } catch (_) { state.nbaStarters = []; }
  state.nbaStartersLoading = false;
  refreshNbaViews();
  return state.nbaStarters;
}

function nbaLogs(name) {
  const key = normName(name);
  if (state.nbaLogMap) return state.nbaLogMap[key] || [];
  return (state.nbaIntel?.logs || {})[key] || [];
}

function nbaSameTeam(name, team) {
  const hit = nbaTeam(name);
  const other = nbaTeam(team);
  if (hit && other) return hit.abbr === other.abbr;
  const a = normName(canonicalNbaTeam(name) || name);
  const b = normName(canonicalNbaTeam(team) || team);
  return a && b && (a === b || a.endsWith(b) || b.endsWith(a));
}

// Injury-name key that ignores generational suffixes ("Jimmy Butler" vs "Jimmy Butler III").
function injuryNameKey(name) {
  return normName(name).replace(/\b(jr|sr|ii|iii|iv|v)\b/g, " ").replace(/\s+/g, " ").trim();
}

function nbaInjuriesFor(sample) {
  const codes = new Set([nbaTeam(sample.away_team)?.abbr, nbaTeam(sample.home_team)?.abbr].filter(Boolean));
  const fromRosterRaw = (state.nbaRoster || []).filter((p) => codes.has(p.team) && (p.injury || p.comment));
  const seenInj = new Set();
  const fromRoster = fromRosterRaw.filter((p) => {
    const k = `${p.team}|${injuryNameKey(p.name)}`;
    if (!injuryNameKey(p.name) || seenInj.has(k)) return false;
    seenInj.add(k);
    return true;
  });
  if (fromRoster.length || state.nbaRoster) {
    return fromRoster.map((p) => ({
      name: p.name,
      team: p.team,
      pos: p.pos,
      headshot: p.headshot,
      status: p.injury || "Note",
      injury: p.comment || p.injury,
      detail: p.comment || "",
    }));
  }
  return (state.nbaIntel?.injuries || []).filter((i) => nbaSameTeam(sample.away_team, i.team) || nbaSameTeam(sample.home_team, i.team));
}

function nbaNewsFor(sample) {
  const away = nbaTeam(sample.away_team);
  const home = nbaTeam(sample.home_team);
  const tokens = [
    sample.away_team, sample.home_team,
    canonicalNbaTeam(sample.away_team), canonicalNbaTeam(sample.home_team),
    away?.name, home?.name, away?.short, home?.short, away?.abbr, home?.abbr,
  ].filter(Boolean).map((s) => String(s).toLowerCase());
  return (state.nbaIntel?.news || []).filter((n) => {
    const blob = `${n.headline || ""} ${n.description || ""} ${(n.categories || []).join(" ")}`.toLowerCase();
    return tokens.some((t) => t.length > 2 && blob.includes(t));
  }).slice(0, 6);
}

function dvpCell(cell) {
  if (!cell) return "—";
  const soft = cell.rank <= Math.ceil(cell.of / 3);
  const tough = cell.rank > Math.ceil((cell.of * 2) / 3);
  const cls = soft ? "pct good" : tough ? "pct bad" : "";
  return `<span class="${cls}">${cell.avg}</span> <span class="line-note">${cell.rank}/${cell.of}</span>`;
}

function dvpRankPill(rank) {
  const n = parseInt(String(rank ?? "").replace(/[^\d]/g, ""), 10);
  if (!Number.isFinite(n) || n <= 0) return "—";
  const cls = n <= 10 ? "pct good" : n >= 21 ? "pct bad" : "";
  return `<b class="${cls}">#${n}</b>`;
}

function previewNba(sample) {
  if (sportOf(sample) !== "NBA") return "";
  const hasRoster = (state.nbaRoster || []).length > 0;
  const loading = !hasRoster && (state.nbaRosterLoading || !state.nbaRoster);
  if (!hasRoster && !state.nbaIntel) {
    return `<div class="preview-card"><h3>Lineups, DVP, injuries</h3><div class="muted">${loading ? "Loading lineups and injuries…" : "Lineups and injuries did not load."}</div></div>`;
  }
  const sides = [
    { name: sample.away_team, team: nbaTeam(sample.away_team) },
    { name: sample.home_team, team: nbaTeam(sample.home_team) },
  ];
  const numTxt = (n, digits) => n == null || !Number.isFinite(Number(n)) ? "—" : Number(n).toFixed(digits);
  const row = (p) => {
    const mins = p.projMin || p.min;
    const pill = p.injury ? injPill({ status: p.injury, injury: p.comment }) : "";
    const note = p.comment && (p.injury === "Out" || p.injury === "Doubtful") ? `<div class="corr-why">${escapeHtml(p.comment)}</div>` : "";
    return `<div class="preview-prop">
      <div class="player-row">${headshotTag(p.headshot)}<div><button type="button" class="player-btn" data-player="${escapeHtml(p.name)}" data-open="points">${escapeHtml(p.name)}</button>${pill}${note}</div></div>
      <div class="lu-meta"><span class="tag">${escapeHtml(p.pos || "")}</span><b>${mins ? Math.round(mins) : "—"}</b><span>min</span><b>${numTxt(p.fp, 1)}</b><span>FP</span></div>
    </div>`;
  };
  const group = (title, rows, empty) => `<div class="lu-label">${title}</div>${rows.length ? rows.map(row).join("") : `<div class="muted">${empty}</div>`}`;
  const canLineup = hasRoster || (state.nbaStarters || []).length > 0 || !!state.nbaIntel;
  const lineup = (side) => {
    if (!canLineup) return `<div class="muted">${state.nbaRosterLoading ? "Loading lineup…" : "No projected lineup yet."}</div>`;
    const board = nbaTeamBoard(side.name);
    if (!board.starters.length && !board.bench.length && !board.out.length) return `<div class="muted">No roster rows for this team.</div>`;
    return `${group("Starters", board.starters, "No projected five yet.")}
      ${group("Bench", board.bench, "No bench minutes yet.")}
      ${group("Out / Doubtful", board.out, "Nobody listed out or doubtful.")}`;
  };
  const lineupNote = (side) => {
    const board = canLineup ? nbaTeamBoard(side.name) : null;
    if (board && !board.onSlate) {
      const waiting = state.nbaLogLoading && !state.nbaLogMap ? " Loading game log…" : "";
      return `Recent avg minutes &amp; FP over each player's last 10 games (slate projections not posted yet).${waiting} Out and doubtful are under the bench.`;
    }
    return "Minutes and FP are the slate projection. Out and doubtful are under the bench.";
  };
  const dvpTable = (side) => {
    const five = nbaLineup(side.name);
    const oppName = side.name === sample.away_team ? sample.home_team : sample.away_team;
    const opp = nbaTeam(oppName)?.abbr || oppName || "opponent";
    const hasSheetDvp = five.some((p) => {
      const r = nbaRosterOf(p.name);
      return !!(r && (String(r.dvpRank || "").trim() || r.dvpProj != null));
    });
    if (five.length && hasSheetDvp && nbaTeamOnSlate(side.name)) {
      const body = five.map((p) => {
        const r = nbaRosterOf(p.name);
        const proj = r?.dvpProj != null ? Number(r.dvpProj).toFixed(1) : "—";
        return `<tr>
          <td>${escapeHtml(p.pos || "")}</td>
          <td><button type="button" class="player-btn" data-player="${escapeHtml(p.name)}">${escapeHtml(p.name)}</button></td>
          <td>${dvpRankPill(r?.dvpRank)}</td>
          <td>${proj}</td>
        </tr>`;
      }).join("");
      return `<table class="popup-table">
        <thead><tr><th>Pos</th><th>Player</th><th>DVP</th><th>FP allowed</th></tr></thead>
        <tbody>${body}</tbody>
      </table>
      <div class="corr-why">What ${escapeHtml(opp)} allows to that spot. Rank 1 allows the most. Green is 1–10. Red is 21–30.</div>`;
    }
    const board = nbaIntelDvpBoard(opp);
    if (!board) return `<div class="muted">${state.nbaRosterLoading ? "Loading DVP…" : "No DVP yet."}</div>`;
    const rows = ["G", "F", "C"].map((pos) => {
      const slot = board.pos?.[pos] || {};
      return `<tr><td>${pos}</td><td>${dvpCell(slot.pts)}</td><td>${dvpCell(slot.reb)}</td><td>${dvpCell(slot.ast)}</td></tr>`;
    }).join("");
    return `<table class="popup-table">
      <thead><tr><th>Pos</th><th>Pts</th><th>Reb</th><th>Ast</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <div class="corr-why">${board.games || 0} games. Rank 1 allows the most.</div>`;
  };
  return `<div class="preview-grid">
    ${sides.map((side) => `<div class="preview-card"><h3>Projected lineup · ${escapeHtml(side.team?.abbr || side.name || "")}</h3>${lineup(side)}<div class="corr-why">${lineupNote(side)}</div></div>`).join("")}
  </div>
  <div class="preview-grid">
    ${sides.map((side) => {
      const oppName = side.name === sample.away_team ? sample.home_team : sample.away_team;
      const opp = nbaTeam(oppName)?.abbr || "";
      return `<div class="preview-card"><h3>${escapeHtml(side.team?.abbr || side.name || "")} offense vs ${escapeHtml(opp)} DVP</h3>${dvpTable(side)}</div>`;
    }).join("")}
  </div>`;
}

function nbaRecentHit(row, n) {
  const games = nbaLogs(row.player).slice(0, n);
  const line = Number(row.line);
  if (!games.length || !Number.isFinite(line)) return null;
  const over = String(row.side || "Over").toLowerCase() !== "under";
  let hits = 0, graded = 0;
  games.forEach((g) => {
    const v = nbaStatValue(g, row.stat);
    if (v == null) return;
    graded += 1;
    if (v === line) return;
    if (over ? v > line : v < line) hits += 1;
  });
  if (!graded) return null;
  return { hits, graded, pct: (hits / graded) * 100 };
}

function previewHotCold(rows) {
  const sport = sportOf((rows || []).find((r) => sportOf(r)) || {});
  if (sport !== "NBA" && sport !== "NFL") return "";
  // Standard lines only: verified against the live PP+CD sheet (Odds Type = standard),
  // and graded/displayed on the PrizePicks line, not the sportsbook line on the row.
  const stdRows = [];
  const stdSeen = new Set();
  (rows || []).forEach((r) => {
    const stdLine = ppStandardLineFor(r);
    if (stdLine == null) return;
    const key = `${normName(r.player)}|${ppStdStatKey(r.stat)}|${String(r.side || "").toLowerCase()}`;
    if (stdSeen.has(key)) {
      // Prefer the row whose own line is the standard line (cleaner popup focus).
      const i = stdRows.findIndex((x) => x._stdKey === key);
      if (i >= 0 && Number(stdRows[i].line) !== stdLine && Number(r.line) === stdLine) stdRows[i] = { ...r, line: stdLine, _stdKey: key };
      return;
    }
    stdSeen.add(key);
    stdRows.push({ ...r, line: stdLine, _stdKey: key });
  });
  const line = (x, kind) => `<div class="preview-prop">
    <div class="player-row">${headshotTag(x.r.headshot)}<button type="button" class="player-btn" data-player="${escapeHtml(x.r.player)}" data-eid="${escapeHtml(x.r.event_id || "")}" data-market="${escapeHtml(x.r.market || "")}" data-side="${escapeHtml(x.r.side)}" data-line="${escapeHtml(x.r.line ?? "")}">${escapeHtml(x.r.player)}</button>
      ${sideTag(x.r.side)} <span class="line-num">${x.r.line ?? ""}</span> ${escapeHtml(x.r.stat)}</div>
    <span class="${kind === "hot" ? "pct good" : "pct bad"}">${x.pct.toFixed(1)}%${x.graded != null ? ` <span class="line-note">${x.hits}/${x.graded}</span>` : ""}</span>
  </div>`;
  if (sport === "NBA") {
    const n = state.hotN === 20 ? 20 : 5;
    const toggle = `<div class="hot-toggle">
      <button type="button" class="hot-btn ${n === 5 ? "on" : ""}" data-hotn="5">Last 5</button>
      <button type="button" class="hot-btn ${n === 20 ? "on" : ""}" data-hotn="20">Last 20</button>
    </div>`;
    if ((state.nbaLogLoading && !state.nbaLogMap) || (state.nbaSheetProjLoading && !state.ppStdLines?.NBA)) {
      return `<div class="preview-card"><h3>Hot / cold</h3>${toggle}<div class="muted">Loading the 2026-27 game log…</div></div>`;
    }
    const scored = [];
    stdRows.forEach((r) => {
      const hit = nbaRecentHit(r, n);
      if (!hit) return;
      scored.push({ r, ...hit });
    });
    const hot = scored.filter((x) => x.pct >= 60).sort((a, b) => b.pct - a.pct || b.graded - a.graded).slice(0, 8);
    const cold = scored.filter((x) => x.pct <= 40).sort((a, b) => a.pct - b.pct || b.graded - a.graded).slice(0, 8);
    const note = `PrizePicks standard lines only. Cleared this line in the last ${n} games. Early season samples are short.`;
    return `<div class="preview-grid">
      <div class="preview-card"><h3>Hot hit rates</h3>
        ${toggle}
        <div class="corr-why">${note}</div>
        ${hot.length ? hot.map((x) => line(x, "hot")).join("") : `<div class="muted">None at 60% or better yet.</div>`}
      </div>
      <div class="preview-card"><h3>Cold hit rates</h3>
        ${toggle}
        <div class="corr-why">Same window. 40% or worse.</div>
        ${cold.length ? cold.map((x) => line(x, "cold")).join("") : `<div class="muted">None at 40% or worse yet.</div>`}
      </div>
    </div>`;
  }
  if (!state.ppStdLines?.NFL && !state.ppStdNflTried) {
    state.ppStdNflTried = true;
    loadPpStandardNfl();
  }
  const scored = stdRows
    .filter((r) => hitPct(r) != null)
    .map((r) => ({ r, pct: hitPct(r) }));
  const hot = scored.filter((x) => x.pct >= 56).sort((a, b) => b.pct - a.pct).slice(0, 8);
  const cold = scored.filter((x) => x.pct <= 48).sort((a, b) => a.pct - b.pct).slice(0, 8);
  if (!hot.length && !cold.length) return "";
  return `<div class="preview-grid">
    <div class="preview-card"><h3>Hot hit rates</h3>
      <div class="corr-why">PrizePicks standard lines only. Sheet hit rate, 56% or better.</div>
      ${hot.length ? hot.map((x) => line(x, "hot")).join("") : `<div class="muted">None on this game.</div>`}
    </div>
    <div class="preview-card"><h3>Cold hit rates</h3>
      <div class="corr-why">PrizePicks standard lines only. Same sheet, 48% or worse.</div>
      ${cold.length ? cold.map((x) => line(x, "cold")).join("") : `<div class="muted">None on this game.</div>`}
    </div>
  </div>`;
}

function previewNews(sample) {
  const rows = rowsForGame(gameKeyOf(sample));
  const names = rows.map((r) => String(r.player || "").toLowerCase()).filter(Boolean);
  const tokens = [sample.away_team, sample.home_team, abbr(sample.away_team), abbr(sample.home_team)]
    .filter(Boolean).map((s) => String(s).toLowerCase());
  return (state.intel?.news || []).filter((n) => {
    const blob = `${n.headline || ""} ${n.description || ""}`.toLowerCase();
    if (tokens.some((t) => t.length > 2 && blob.includes(t))) return true;
    return names.some((nm) => nm && blob.includes(nm));
  }).slice(0, 8);
}

function injuryItem(r) {
  return `<div class="preview-inj">
    <button type="button" class="preview-inj-head" data-inj="1">
      <div class="player-row">${headshotTag(r.headshot)}
        <div>
          <span class="player">${escapeHtml(r.name || "")}</span>
          <div class="corr-why">${escapeHtml(r.pos || "")}</div>
        </div>
      </div>
      ${injPill({ status: r.report_status, injury: r.report_injury }) || "—"}
    </button>
    <div class="preview-inj-body" hidden>
      <div>${escapeHtml(r.report_injury || r.practice_injury || "No injury detail")}</div>
      <div class="corr-why">${escapeHtml(r.practice_status || r.report_injury || "")}</div>
      <button type="button" class="player-btn" data-player="${escapeHtml(r.name || "")}">Open ${escapeHtml(r.name || "")}</button>
    </div>
  </div>`;
}

const RECORD_LEAGUES = {
  NFL: "football/nfl",
  NBA: "basketball/nba",
  CFB: "football/college-football",
  CBB: "basketball/mens-college-basketball",
  NHL: "hockey/nhl",
  MLB: "baseball/mlb",
  WNBA: "basketball/wnba",
};

function teamRecord(sport, team) {
  const map = state.records?.[String(sport || "").toUpperCase()];
  if (!map || !team) return "";
  const nba = typeof nbaTeam === "function" ? nbaTeam(team) : null;
  const tries = [team, abbr(team), nba?.abbr, nba?.name, nba?.short].filter(Boolean);
  for (const t of tries) {
    if (map[normName(t)]) return map[normName(t)];
    if (map[String(t).toUpperCase()]) return map[String(t).toUpperCase()];
  }
  return "";
}

async function ensureRecords(sport) {
  const key = String(sport || "").toUpperCase();
  const path = RECORD_LEAGUES[key];
  if (!path) return;
  state.records = state.records || {};
  state.recordLoading = state.recordLoading || {};
  if (state.records[key] || state.recordLoading[key]) return;
  state.recordLoading[key] = true;
  try {
    const res = await fetch(`https://site.api.espn.com/apis/v2/sports/${path}/standings`);
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    const map = {};
    const put = (name, rec) => {
      if (!name) return;
      map[normName(name)] = rec;
      map[String(name).toUpperCase()] = rec;
    };
    (data.children || []).forEach((conf) => {
      (conf.standings?.entries || []).forEach((ent) => {
        const team = ent.team || {};
        const stats = Object.fromEntries((ent.stats || []).map((s) => [s.name, s]));
        const w = stats.wins?.displayValue;
        const l = stats.losses?.displayValue;
        const t = stats.ties?.displayValue;
        if (w == null || l == null) return;
        const rec = t && t !== "0" ? `${w}-${l}-${t}` : `${w}-${l}`;
        put(team.abbreviation, rec);
        put(team.displayName, rec);
        put(team.shortDisplayName, rec);
        put(team.name, rec);
        put(team.location, rec);
        const nbaAb = NBA_ABBR[team.displayName];
        if (nbaAb) put(nbaAb, rec);
      });
    });
    state.records[key] = map;
  } catch (_) {
    state.records[key] = {};
  }
  state.recordLoading[key] = false;
  if (state.section === "preview") renderPreview();
}

function updateGpStackBar() {
  const bar = $("gpStackBar");
  const info = $("gpStackInfo");
  if (!bar || !info) return;
  const legs = [...(state.gpSelected?.values() || [])];
  bar.hidden = legs.length === 0;
  if (!legs.length) return;
  const books = [...new Set(legs.map((l) => l.book).filter(Boolean))];
  const plat = books.length === 1 ? books[0] : `${books.length} books`;
  const games = [...new Set(legs.map((l) => l.game).filter(Boolean))];
  const gm = games.length === 1 ? games[0] : `${games.length} games`;
  info.innerHTML = `<span class="gp-stack-count">${legs.length} selected</span> <b>${escapeHtml(plat)}</b> <span class="muted">· ${escapeHtml(gm)}</span>`;
}

function renderPreview() {
  const wrap = $("previewWrap");
  if (!wrap) return;
  wrap.style.display = state.section === "preview" ? "block" : "none";
  if (state.section !== "preview") return;
  const games = upcomingGames();
  const q = ($("q")?.value || "").trim().toLowerCase();
  const shown = games.filter((g) => !q || `${g.game} ${g.away_team} ${g.home_team} ${g.sport}`.toLowerCase().includes(q));
  if (!state.previewGame || !shown.some((g) => gameKeyOf(g) === state.previewGame)) {
    state.previewGame = shown[0] ? gameKeyOf(shown[0]) : "";
  }
  $("previewList").innerHTML = shown.map((g) => {
    const key = gameKeyOf(g);
    const on = key === state.previewGame ? "on" : "";
    return `<button type="button" class="preview-game ${on}" data-game="${escapeHtml(key)}">
      <b>${escapeHtml(matchup(g) || key)}</b>
      <span>${escapeHtml(g.sport || "")} · ${escapeHtml(fmtWhen(g.commence_time))}</span>
    </button>`;
  }).join("") || `<div class="empty">No upcoming games.</div>`;
  const sample = shown.find((g) => gameKeyOf(g) === state.previewGame);
  const main = $("previewMain");
  if (!sample) {
    main.innerHTML = `<div class="empty" id="previewEmpty">Pick a game to open the preview.</div>`;
    $("count").textContent = `${shown.length} games`;
    return;
  }
  const rows = rowsForGame(state.previewGame);
  const best = previewBest(rows);
  const corr = previewCorrelates(rows, sample);
  const inj = sportOf(sample) === "NBA" ? nbaInjuriesFor(sample).map((r) => ({
    name: r.name, team: r.team, pos: r.pos, headshot: r.headshot,
    report_status: r.status, report_injury: r.injury || r.detail, practice_status: r.detail,
  })) : previewInjuries(sample);
  const news = sportOf(sample) === "NBA" ? nbaNewsFor(sample) : previewNews(sample);
  const listed = (state.data?.games || []).find((g) =>
    gameKeyOf(g) === gameKeyOf(sample) || (g.home_team === sample.home_team && g.away_team === sample.away_team)
  ) || sample;
  const homeAbbr = abbr(sample.home_team);
  const wxRow = rows.find((r) => r.weather || r.venue_name || r.venue_type) || sample;
  const loc = STADIUMS[homeAbbr] || wxRow.venue_name || `${sample.home_team || "Home"} stadium`;
  const wx = [wxRow.venue_type, wxRow.weather, wxRow.temp != null ? `${wxRow.temp}°` : ""].filter(Boolean).join(" · ");
  const sportKey = String(sample.sport || "").toLowerCase();
  ensureRecords(sample.sport);
  const recAway = teamRecord(sample.sport, sample.away_team);
  const recHome = teamRecord(sample.sport, sample.home_team);
  const recordLine = (recAway || recHome)
    ? `<div class="script">${escapeHtml(abbr(sample.away_team, sample) || sample.away_team)} ${escapeHtml(recAway || "—")} · ${escapeHtml(abbr(sample.home_team, sample) || sample.home_team)} ${escapeHtml(recHome || "—")}</div>`
    : "";
  const lineBits = [
    sample.spread != null ? `<div class="preview-chip"><b>Spread</b>${escapeHtml(scriptLine(sample).split(" · ")[0] || String(sample.spread))}</div>` : "",
    sample.total != null ? `<div class="preview-chip"><b>Total</b>O/U ${Number(sample.total)}</div>` : "",
    listed.ml_away != null || listed.ml_home != null ? `<div class="preview-chip"><b>Moneyline</b>${escapeHtml(abbr(sample.away_team))} ${american(listed.ml_away)} · ${escapeHtml(abbr(sample.home_team))} ${american(listed.ml_home)}</div>` : "",
    sample.spread_proj != null ? `<div class="preview-chip"><b>Spread proj</b>${sample.spread_proj}</div>` : "",
    sample.total_proj != null ? `<div class="preview-chip"><b>Total proj</b>${sample.total_proj}</div>` : "",
  ].join("");
  main.innerHTML = `
    <div class="preview-hero" data-sport="${escapeHtml(sportKey)}">
      <div class="sport-tag">${escapeHtml(sample.sport || "")}</div>
      <h2>${escapeHtml(matchup(sample) || state.previewGame)}</h2>
      <div class="game">${escapeHtml(fmtWhen(sample.commence_time))}${sample.broadcasts ? ` · ${escapeHtml(sample.broadcasts)}` : ""}</div>
      ${recordLine}
      <div class="script">${venueIcon(wxRow)} ${escapeHtml(loc)}${wx ? ` · ${weatherIcon(wxRow)} ${escapeHtml(wx)}` : ""}</div>
      <div class="preview-lines">${lineBits || `<span class="muted">No consensus game line yet</span>`}</div>
    </div>
    ${previewGameMarkets(sample)}
    ${previewAligned(rows)}
    ${previewBestMarkets(rows)}
    ${previewNba(sample)}
    ${previewHotCold(rows)}
    ${previewAction(sample, best)}
    <div class="preview-grid">
      ${gpCollapsible("best-props", "Best props", `${best.length} PP std`, `<div class="corr-why" style="margin:-4px 0 6px">PrizePicks standard lines only. Check plays to stack into a correlated slip.</div>
        ${best.length ? best.map(({ r, edge, hp, line }) => {
          const leg = gpLegFromRow(r, { line: line ?? r.line, side: r.side, bookKey: "prizepicks", book: "PrizePicks", edge });
          const sel = state.gpSelected.has(leg.selKey);
          return `<div class="preview-prop ${sel ? "is-selected" : ""}">
          <div class="player-row">
            <button type="button" class="gp-sel-btn ${sel ? "on" : ""}" data-gp-sel="${encodeURIComponent(JSON.stringify(leg))}" title="Select for correlated stack" aria-label="Select ${escapeHtml(r.player)}">&#10003;</button>
            ${headshotTag(r.headshot)}<button type="button" class="player-btn" data-player="${escapeHtml(r.player)}" data-eid="${escapeHtml(r.event_id || "")}" data-market="${escapeHtml(r.market || "")}" data-side="${escapeHtml(r.side)}" data-line="${escapeHtml(String(line ?? r.line ?? ""))}">${escapeHtml(r.player)}</button>
            ${sideTag(r.side)} <span class="line-num">${line ?? r.line ?? ""}</span> ${escapeHtml(r.stat)}</div>
          <span class="${edgeClass(edge)}">${edge == null ? (hp != null ? hp.toFixed(1) + "%" : "—") : `${edge > 0 ? "+" : ""}${edge.toFixed(1)}`}</span>
        </div>`;
        }).join("") : `<div class="muted">No standard PP props with a hit rate yet.</div>`}`)}
      ${gpCollapsible("correlated-ideas", "Correlated ideas", `${corr.length} pairs`, `${corr.length ? corr.map((p) => `<div class="preview-corr">
          <div>
            <button type="button" class="player-btn" data-player="${escapeHtml(p.a.player)}" data-eid="${escapeHtml(p.a.event_id || "")}" data-market="${escapeHtml(p.a.market || "")}" data-side="${escapeHtml(p.a.side)}">${escapeHtml(p.a.player)} ${escapeHtml(p.a.side)} ${p.a.line ?? ""} ${escapeHtml(p.a.stat)}</button>
            <div class="corr-why">+ ${escapeHtml(p.b.player)} ${escapeHtml(p.b.side)} ${p.b.line ?? ""} ${escapeHtml(p.b.stat)}</div>
            <div class="corr-why">${escapeHtml(p.why)}</div>
          </div>
        </div>`).join("") : `<div class="muted">Not enough overlapping stats to build stacks yet.</div>`}`)}
    </div>
    ${previewUsage(sample)}
    <div class="preview-grid">
      ${sportOf(sample) === "NBA" ? "" : gpCollapsible("injuries", `Injuries / availability <span class="muted" style="font-weight:400;font-size:12px">${escapeHtml(intelStamp())}</span>`, `${inj.length}`, `${inj.length ? inj.map(injuryItem).join("") : `<div class="muted">${sample.sport === "NFL" || !sample.sport ? "No matching injury rows." : "Injury feed is NFL-only right now."}</div>`}`)}
      ${gpCollapsible("news", "News", `${news.length}`, `${news.length ? news.map((n) => `<div class="preview-prop">
          <div><a class="player-btn" href="${escapeHtml(n.url || "#")}" target="_blank" rel="noopener">${escapeHtml(n.headline || "")}</a>
          <div class="corr-why">${escapeHtml(n.source || "")} · ${escapeHtml(n.published || "")}</div></div>
        </div>`).join("") : `<div class="muted">${sportOf(sample) === "NBA" && !state.nbaIntel ? "No NBA headlines loaded." : "No tagged headlines for this matchup."}</div>`}`)}
    </div>
    <div class="gp-stack-bar" id="gpStackBar"${state.gpSelected.size ? "" : " hidden"}>
      <div class="gp-stack-info" id="gpStackInfo"></div>
      <div class="gp-stack-actions">
        <button type="button" class="gp-stack-submit" id="gpStackAddBtn">Add to Correlated Slip →</button>
        <button type="button" class="gp-stack-clear" id="gpStackClearBtn">Clear selection</button>
      </div>
    </div>`;
  updateGpStackBar();
  $("count").textContent = `${shown.length} games · ${rows.length} props`;
  $("updated").textContent = `Updated ${fmtFreshness(state.data?.updated)} · BE ${breakEven()}%`;
}

function showSectionWraps() {
  const intel = ["news", "injuries", "logs"].includes(state.section);
  const propsWrap = $("propsWrap");
  const books = document.querySelector(".books-bar");
  const filt = document.querySelector(".filters");
  const arbWrap = $("arbStakeWrap");
  const arbDeskEl = $("arbDesk");
  if (arbWrap) arbWrap.hidden = state.view !== "arb" || state.section !== "props";
  if (arbDeskEl) arbDeskEl.hidden = state.view !== "arb" || state.section !== "props";
  const arbBannerEl = $("arbBanner");
  if (arbBannerEl) arbBannerEl.hidden = state.view !== "arb" || state.section !== "props";
  const effLayout = effectiveLayout();
  if (propsWrap) propsWrap.style.display = state.section === "props" && effLayout !== "cards" ? "block" : "none";
  const cards = $("cardGrid");
  if (cards) {
    const on = state.section === "props" && effLayout === "cards";
    cards.hidden = !on;
    if (!on) {
      cards.style.display = "none";
      cards.classList.remove("swipe-mode", "has-next");
      cards.innerHTML = "";
    } else {
      cards.style.display = isMobileViewport() && state.mobileCardMode === "swipe" ? "block" : "grid";
    }
  }
  if (state.section !== "props" || effLayout !== "cards") {
    const bar = $("mobileCardBar");
    const nav = $("mobileCardNav");
    if (bar) bar.hidden = true;
    if (nav) nav.hidden = true;
  }
  const slip = $("slipPanel");
  if (slip) slip.hidden = state.section !== "slip";
  const bets = $("betsPanel");
  if (bets) bets.hidden = state.section !== "bets";
  if (state.section !== "gamecast" && typeof window.stopNbaGamecastPolling === "function") window.stopNbaGamecastPolling();
  ["previewWrap", "gamesWrap", "volumeWrap", "moversWrap", "newsWrap", "injWrap", "logsWrap", "stacksWrap", "gamecastWrap"].forEach((id) => {
    const el = $(id);
    if (el) el.style.display = "none";
  });
  const presetsBar = $("presetsBar");
  if (presetsBar) presetsBar.style.display = state.section === "props" ? "flex" : "none";
  if (books) books.style.display = state.section === "props" ? "flex" : "none";
  if (filt) filt.style.display = state.section === "gamecast" ? "none" : "";
  if (filt) [...filt.querySelectorAll("select, label, input")].forEach((el) => {
    if (el.id === "sport" || el.id === "section" || el.id === "q") return;
    if (el.id === "when") {
      el.style.display = intel || state.section === "stacks" ? "none" : "";
      return;
    }
    if (el.id === "sortSelect") {
      const hideSort = state.section !== "props" || ["books", "arb", "middles"].includes(state.view);
      el.style.display = hideSort ? "none" : "";
      return;
    }
    el.style.display = intel || ["games", "stacks", "preview", "volume", "movers", "slip", "bets"].includes(state.section) ? "none" : "";
  });
}

function indexKalshi() {
  const byFull = new Map();
  const byLast = new Map();
  (state.data?.kalshi?.props || []).forEach((m) => {
    const playerPart = nameKey((m.title || "").split(":")[0]);
    if (!playerPart) return;
    if (!byFull.has(playerPart)) byFull.set(playerPart, []);
    byFull.get(playerPart).push(m);
    const last = playerPart.split(" ").pop();
    if (!last) return;
    if (!byLast.has(last)) byLast.set(last, []);
    byLast.get(last).push(m);
  });
  state.kalshiByFull = byFull;
  state.kalshiByLast = byLast;
  state.kalshiIndexStamp = (state.kalshiIndexStamp || 0) + 1;
  _kalshiVolCache.clear();
  indexPolymarket();
}

function indexPolymarket() {
  const byFull = new Map();
  const byLast = new Map();
  (state.data?.polymarket?.props || []).forEach((m) => {
    const playerPart = nameKey((m.title || "").split(":")[0]);
    if (!playerPart) return;
    if (!byFull.has(playerPart)) byFull.set(playerPart, []);
    byFull.get(playerPart).push(m);
    const last = playerPart.split(" ").pop();
    if (!last) return;
    if (!byLast.has(last)) byLast.set(last, []);
    byLast.get(last).push(m);
  });
  state.pmByFull = byFull;
  state.pmByLast = byLast;
  state.pmIndexStamp = (state.pmIndexStamp || 0) + 1;
  _pmVolCache.clear();
}

function bestBookEdge(row) {
  const fair = exchangeFair(row, "");
  if (fair == null || fair < 15 || fair > 85) return null;
  const pack = fairQuotes(row, "");
  if (pack.nBooks < 2 || pack.split) return null;
  const rowLine = Number(row.line);
  let best = null;
  Object.entries(mergeBooks(row.books) || {}).forEach(([k, b]) => {
    if (!b || b.price == null || DFS_KEYS.has(k) || EXCHANGE_KEYS.has(k)) return;
    if (b.line != null && Number.isFinite(Number(b.line)) && Number.isFinite(rowLine) && Math.abs(Number(b.line) - rowLine) > 0.05) return;
    const px = Number(b.price);
    if (!Number.isFinite(px) || px > 250 || px < -300) return;
    const ip = bookImplied(px);
    if (ip == null || ip < 20 || ip > 80) return;
    const edge = +(fair - ip).toFixed(1);
    if (edge > 8 || edge < -5) return;
    if (!best || edge > best.edge) best = { book: k, price: px, ip, edge, fair };
  });
  return best && best.edge > 1 ? best : null;
}

const ARB_DESKS = {
  traditional: ["draftkings", "fanduel", "betmgm", "williamhill_us", "betrivers", "espnbet", "bovada", "hardrockbet", "pinnacle", "betonlineag", "fanatics", "fliff", "betparx", "ballybet", "pointsbet", "mybookieag", "lowvig", "betus", "ladbrokes", "rebet", "sportsbet"],
  exchange: ["novig", "prophetx", "kalshi", "polymarket"],
  dfs: ["prizepicks", "underdog", "pick6", "dabble", "betr"],
};

function arbDesk() {
  if (state.arbDesk === "cross") return "cross";
  return ARB_DESKS[state.arbDesk] ? state.arbDesk : "traditional";
}

function arbQuoteMeta(row, book, line) {
  if (!row) return null;
  if (book === "prizepicks") {
    const pp = row.dfs?.prizepicks;
    if (!pp || pp.line == null) return null;
    if (line != null && Math.abs(Number(pp.line) - Number(line)) > 0.01) return null;
    return { price: ppImpliedAmerican() };
  }
  if (book === "underdog" || book === "pick6" || book === "dabble" || book === "betr") {
    const src = mergeBooks(row.dfs || {})[book] || row.dfs?.[book];
    const px = Number(src?.price);
    if (!src || !Number.isFinite(px) || Math.abs(px) < 100) return null;
    if (src.line != null && line != null && Math.abs(Number(src.line) - Number(line)) > 0.01) return null;
    return { price: px };
  }
  if (book === "kalshi") {
    const k = typeof kalshiArbOffer === "function" ? kalshiArbOffer(row) : null;
    const px = Number(k?.price);
    if (!Number.isFinite(px)) return null;
    if (k.line != null && line != null && Math.abs(Number(k.line) - Number(line)) > 0.01) return null;
    return { price: px, cents: k.cents != null ? Math.round(k.cents) : null, url: k.url, ticker: k.ticker, event: k.event, dollar: k.dollar };
  }
  const merged = mergeBooks(row.books || {});
  const b = merged[book] || (book === "polymarket" ? merged.polymarket_us : null);
  const px = Number(b?.price);
  if (!Number.isFinite(px)) return null;
  if (b.line != null && b.line !== "" && line != null && Math.abs(Number(b.line) - Number(line)) > 0.01) return null;
  if (book === "polymarket") {
    const hit = polymarketArbMatch(row, line);
    const m = hit?.market || null;
    const ip = bookImplied(px);
    return {
      price: px,
      cents: ip != null ? Math.round(ip) : null,
      url: m ? polymarketUrl(m) : EXCHANGE_SITE_URLS.polymarket,
      slug: m?.slug || "",
      dollar: m?.dollar || 0,
      liveEligible: !!(m && m.slug),
      pmMatchedBy: hit?.matchedBy || "",
    };
  }
  const ip = EXCHANGE_KEYS.has(book) ? bookImplied(px) : null;
  return { price: px, cents: ip != null ? Math.round(ip) : null };
}

function arbQuote(row, book, line) {
  return arbQuoteMeta(row, book, line)?.price ?? null;
}

function bestArbQuote(row, books, line, cap) {
  let best = null;
  (books || []).forEach((k) => {
    const q = arbQuoteMeta(row, k, line);
    const px = q?.price;
    if (px == null || Math.abs(px) >= cap || Math.abs(px) < 100) return;
    const ip = bookImplied(px);
    if (ip == null) return;
    if (!best || ip < best.ip) best = { book: k, price: px, ip, cents: q.cents ?? Math.round(ip), url: q.url || "", slug: q.slug || "", ticker: q.ticker || "", event: q.event || "", liveEligible: !!q.liveEligible, pmMatchedBy: q.pmMatchedBy || "" };
  });
  return best;
}

function dataAgeMinutes() {
  const raw = state.data?.updated;
  if (!raw) return null;
  const ms = Date.parse(raw);
  if (!Number.isFinite(ms)) return null;
  return Math.max(0, Math.round((Date.now() - ms) / 60000));
}

function arbPairKey(p) {
  return `${nameKey(p.player)}|${p.stat}|${p.line}|${p.over?.book}|${p.under?.book}`;
}

function arbPairs(rows) {
  const desk = arbDesk();
  const groups = new Map();
  rows.forEach((r) => {
    if (!r.player || r.line == null) return;
    const key = `${nameKey(r.player)}|${r.stat}|${r.line}|${gameKeyOf(r)}`;
    if (!groups.has(key)) groups.set(key, { over: null, under: null, sample: r });
    const g = groups.get(key);
    const mergeSide = (prev, cur) => !prev ? cur : ({ ...prev, books: { ...(prev.books || {}), ...(cur.books || {}) }, dfs: { ...(prev.dfs || {}), ...(cur.dfs || {}) } });
    if (String(r.side).toLowerCase() === "over") g.over = mergeSide(g.over, r);
    else if (String(r.side).toLowerCase() === "under") g.under = mergeSide(g.under, r);
  });
  const out = [];
  const cap = desk === "traditional" ? 400 : desk === "exchange" ? 450 : 500;
  let hiddenPhantom = 0;
  groups.forEach((g) => {
    if (!g.over || !g.under) return;
    const line = Number(g.sample.line);
    let bestOver = null;
    let bestUnder = null;
    if (desk === "cross") {
      const legs = [
        [bestArbQuote(g.over, ARB_DESKS.dfs, line, cap), bestArbQuote(g.under, ARB_DESKS.traditional, line, cap)],
        [bestArbQuote(g.over, ARB_DESKS.traditional, line, cap), bestArbQuote(g.under, ARB_DESKS.dfs, line, cap)],
      ];
      let bestSum = 999;
      legs.forEach(([over, under]) => {
        if (!over || !under || over.book === under.book) return;
        const sum = over.ip + under.ip;
        if (sum < bestSum) {
          bestSum = sum;
          bestOver = over;
          bestUnder = under;
        }
      });
    } else {
      const books = ARB_DESKS[desk] || ARB_DESKS.traditional;
      bestOver = bestArbQuote(g.over, books, line, cap);
      bestUnder = bestArbQuote(g.under, books, line, cap);
    }
    if (!bestOver || !bestUnder || bestOver.book === bestUnder.book) return;
    const sum = bestOver.ip + bestUnder.ip;
    if (sum >= 99.5 || sum < 86) return;
    const arb = +(((100 / sum) - 1) * 100).toFixed(2);
    if (desk === "exchange" && arb > 8 && !state.arbShowUnverified) {
      hiddenPhantom += 1;
      return;
    }
    const overStake = +(bestOver.ip / sum * 100).toFixed(1);
    const underStake = +(bestUnder.ip / sum * 100).toFixed(1);
    const pair = { ...g.sample, over: bestOver, under: bestUnder, arb, overStake, underStake };
    pair._arbKey = arbPairKey(pair);
    out.push(pair);
  });
  state._arbHiddenPhantom = hiddenPhantom;
  return out.sort((a, b) => b.arb - a.arb);
}

function exchangeCentsValue(book, americanPrice, exactCents) {
  const k = typeof canonBook === "function" ? canonBook(book) : String(book || "").toLowerCase();
  if (!EXCHANGE_KEYS.has(k)) return null;
  if (exactCents != null && Number.isFinite(Number(exactCents))) {
    const c = Math.round(Number(exactCents));
    if (c >= 1 && c <= 99) return c;
  }
  const ip = bookImplied(americanPrice);
  if (ip == null || !Number.isFinite(ip)) return null;
  const c = Math.round(ip);
  return c >= 1 && c <= 99 ? c : null;
}

function exchangeCentsHtml(book, americanPrice, exactCents) {
  const c = exchangeCentsValue(book, americanPrice, exactCents);
  if (c == null) return "";
  return `<span class="arb-cents" title="Exchange contract price">${c}¢</span>`;
}

function polymarketArbMatch(row, targetLine) {
  const direct = polymarketMatch(row);
  if (direct?.exact && direct.market?.slug) return { market: direct.market, matchedBy: "exact" };
  const pmProps = state.data?.polymarket?.props || [];
  if (!row || !pmProps.length) return null;
  const player = nameKey(row.player);
  const parts = player.split(" ").filter(Boolean);
  const last = parts.at(-1) || "";
  const firstInit = parts[0]?.[0] || "";
  const kind = kalshiKind(row.stat);
  const ln = Number(targetLine ?? row.line);
  if (!last || last.length < 3 || !kind || !Number.isFinite(ln)) return null;
  const gameTok = nameKey(matchup(row) || row.game || "").split(" ").filter((w) => w.length >= 3);
  const rowDay = row.commence_time ? String(row.commence_time).slice(0, 10) : "";
  const cands = pmProps.filter((m) => {
    if (!m || !m.slug) return false;
    const mk = m.kind || kalshiKind(m.title);
    if (mk !== kind) return false;
    const ml = m.line != null ? Number(m.line) : kalshiThreshold(m.title);
    if (!Number.isFinite(ml) || Math.abs(ml - ln) > 0.05) return false;
    const hay = nameKey(`${m.title || ""} ${m.subtitle || ""} ${m.slug || ""}`);
    if (!hay.includes(last)) return false;
    if (firstInit && !hay.includes(parts[0]) && !new RegExp(`\\b${firstInit}[a-z]*\\s+${last}`).test(hay)) return false;
    if (gameTok.length) {
      const evHay = nameKey(`${m.event_title || ""} ${m.event_slug || ""} ${m.slug || ""}`);
      const teamHit = gameTok.some((t) => evHay.includes(t));
      const dayHit = rowDay && String(m.expires || m.event_slug || "").includes(rowDay);
      if (!teamHit && !dayHit) return false;
    }
    return true;
  });
  if (!cands.length) return null;
  cands.sort((a, b) => (Number(b.dollar) || 0) - (Number(a.dollar) || 0));
  return { market: cands[0], matchedBy: "fallback" };
}

async function verifyArbPairLive(pair) {
  if (!pair || !pair._arbKey) return;
  const pmOver = pair.over?.book === "polymarket" && pair.over?.slug;
  const pmUnder = pair.under?.book === "polymarket" && pair.under?.slug;
  const slug = pmOver ? pair.over.slug : pmUnder ? pair.under.slug : "";
  if (!slug) return;
  const snapCents = pmOver
    ? exchangeCentsValue("polymarket", pair.over.price, pair.over.cents)
    : exchangeCentsValue("polymarket", pair.under.price, pair.under.cents);
  state.arbLiveCache[pair._arbKey] = { status: "checking", snapCents };
  try {
    const resp = await fetch(`https://gamma-api.polymarket.com/markets?slug=${encodeURIComponent(slug)}`, { mode: "cors" });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const list = await resp.json();
    const m = Array.isArray(list) ? list[0] : null;
    if (!m || m.closed) {
      state.arbLiveCache[pair._arbKey] = { status: "gone", reason: m?.closed ? "Closed" : "Not found", snapCents, checkedAt: Date.now() };
      return;
    }
    const ask = m.bestAsk != null ? Number(m.bestAsk) : null;
    const bid = m.bestBid != null ? Number(m.bestBid) : null;
    let overPrice = pair.over.price;
    let underPrice = pair.under.price;
    let liveCents = null;
    if (pmOver) {
      if (ask == null || !(ask >= 0.02 && ask <= 0.98)) {
        state.arbLiveCache[pair._arbKey] = { status: "gone", reason: "No ask", snapCents, checkedAt: Date.now() };
        return;
      }
      liveCents = Math.round(ask * 100);
      overPrice = centsToAmerican(ask * 100);
    }
    if (pmUnder) {
      const noAsk = bid != null ? +(1 - bid).toFixed(4) : null;
      if (noAsk == null || !(noAsk >= 0.02 && noAsk <= 0.98)) {
        state.arbLiveCache[pair._arbKey] = { status: "gone", reason: "No ask", snapCents, checkedAt: Date.now() };
        return;
      }
      liveCents = Math.round(noAsk * 100);
      underPrice = centsToAmerican(noAsk * 100);
    }
    const oip = bookImplied(overPrice);
    const uip = bookImplied(underPrice);
    if (oip == null || uip == null) {
      state.arbLiveCache[pair._arbKey] = { status: "gone", reason: "No quote", snapCents, liveCents, checkedAt: Date.now() };
      return;
    }
    const sum = oip + uip;
    const liveArb = +(((100 / sum) - 1) * 100).toFixed(2);
    const moved = snapCents != null && liveCents != null && Math.abs(liveCents - snapCents) >= 1;
    const status = liveArb <= 0 ? "gone" : moved ? "moved" : "live";
    state.arbLiveCache[pair._arbKey] = {
      status,
      overPrice,
      underPrice,
      overCents: pmOver ? liveCents : exchangeCentsValue(pair.over.book, overPrice, pair.over.cents),
      underCents: pmUnder ? liveCents : exchangeCentsValue(pair.under.book, underPrice, pair.under.cents),
      snapCents,
      liveCents,
      arb: liveArb,
      overStake: +(oip / sum * 100).toFixed(1),
      underStake: +(uip / sum * 100).toFixed(1),
      checkedAt: Date.now(),
    };
  } catch (_) {
    state.arbLiveCache[pair._arbKey] = { status: "error", snapCents, checkedAt: Date.now() };
  }
}

let _arbAutoVerifyTimer = null;
function scheduleAutoVerifyArbs() {
  if (_arbAutoVerifyTimer || state.arbVerifying) return;
  const now = Date.now();
  const stale = (state._lastArbPairs || [])
    .filter((p) => (p.over?.liveEligible || p.under?.liveEligible))
    .filter((p) => {
      const c = state.arbLiveCache?.[p._arbKey];
      return !c || (c.status !== "checking" && (!c.checkedAt || now - c.checkedAt > 90000));
    })
    .slice(0, 12);
  if (!stale.length) return;
  _arbAutoVerifyTimer = setTimeout(() => {
    _arbAutoVerifyTimer = null;
    if (state.view === "arb" && arbDesk() === "exchange") verifyVisibleArbsLive({ auto: true });
  }, 150);
}

async function verifyVisibleArbsLive(opts = {}) {
  if (state.arbVerifying) return;
  const now = Date.now();
  const eligible = (state._lastArbPairs || []).filter((p) => (p.over?.liveEligible || p.under?.liveEligible));
  const pairs = (opts.auto
    ? eligible.filter((p) => {
        const c = state.arbLiveCache?.[p._arbKey];
        return !c || (!c.checkedAt || now - c.checkedAt > 90000);
      })
    : eligible
  ).slice(0, 12);
  if (!pairs.length) {
    if (!opts.auto && typeof toast === "function") toast("No live-verifiable Polymarket legs on screen right now.");
    return;
  }
  state.arbVerifying = true;
  if (!opts.auto) render();
  try {
    for (let i = 0; i < pairs.length; i += 4) {
      await Promise.all(pairs.slice(i, i + 4).map((p) => verifyArbPairLive(p)));
    }
  } finally {
    state.arbVerifying = false;
    if (state.view === "arb") render();
  }
}

function viewOffer(row) {
  if (row?.popupBook) {
    const src = bookOffer(row, row.popupBook);
    return {
      bookKey: row.popupBook,
      line: row.popupLine ?? src?.line ?? row.line,
      price: src?.price ?? (row.popupBook === "prizepicks" ? -117 : null),
    };
  }
  const dfsView = { pp: "prizepicks", ud: "underdog", pick6: "pick6", dabble: "dabble", betr: "betr" };
  const v = state.view;
  if (dfsView[v]) {
    const src = bookOffer(row, dfsView[v]);
    if (src) return { bookKey: dfsView[v], line: src.line ?? row.line, price: src.price };
  }
  if (v === "ev" || v === "all") {
    const src = bookOffer(row, "prizepicks");
    if (src) return { bookKey: "prizepicks", line: src.line ?? displayLine(row), price: src.price };
  }
  if (v === "novig" || v === "prophetx" || v === "kalshi" || v === "polymarket") {
    const src = bookOffer(row, v);
    if (src) return { bookKey: v, line: src.line ?? row.line, price: src.price };
  }
  if (v === "books") {
    const best = bestBookEdge(row);
    if (best) return { bookKey: best.book, line: row.line, price: best.price };
  }
  return { bookKey: "board", line: displayLine(row) ?? row.line, price: null };
}

function pickId(p) {
  return [normName(p.player), normName(p.stat), String(p.side || "").toLowerCase(), String(p.line), p.bookKey].join("|");
}

function pickFromRow(row, offer) {
  const bookKey = offer?.bookKey || "board";
  const meta = BOOK_BY_KEY[bookKey];
  return {
    player: row.player || "",
    stat: row.stat || "",
    side: row.side || "",
    line: offer?.line ?? row.line,
    bookKey,
    book: meta?.name || (bookKey === "board" ? "Shown line" : bookKey),
    price: offer?.price ?? null,
    sport: row.sport || "",
    game: matchup(row),
    when: row.commence_time || "",
    startMs: betStartMs({ when: row.commence_time || "" }),
    slateDate: ctDateKey(row.commence_time || new Date()),
    headshot: row.headshot || "",
    event_id: row.event_id || "",
    market: row.market || "",
    pp_id: typeof ppId === "function" ? ppId(row) : "",
    pct_to_hit: row.pct_to_hit,
  };
}

function savePicks() {
  try { localStorage.setItem("ev_my_bets", JSON.stringify(state.picks)); } catch (_) {}
  if (typeof _myBetMovesStore !== "undefined" && _myBetMovesStore) {
    const active = new Set((state.picks || []).map(mbKey));
    let changed = false;
    Object.keys(_myBetMovesStore).forEach((k) => {
      if (!active.has(k)) { delete _myBetMovesStore[k]; changed = true; }
    });
    if (changed) mbPersist(_myBetMovesStore);
  }
}

function restorePicks() {
  try {
    const saved = JSON.parse(localStorage.getItem("ev_my_bets") || "[]");
    state.picks = Array.isArray(saved) ? saved.filter((p) => p && p.player) : [];
  } catch (_) {
    state.picks = [];
  }
}

function updateBetsTab() {
  const tab = document.querySelector('.tab[data-section="bets"]');
  if (tab) tab.textContent = state.picks.length ? `My Bets (${state.picks.length})` : "My Bets";
}

function rowForPick(pick) {
  if (!pick?.player) return null;
  const line = Number(pick.line);
  if (!Number.isFinite(line)) return null;
  // PrizePicks slip legs must be the exact PrizePicks line that was clicked, never a
  // nearby Demon / Goblin / Alternate line for the same player + stat + side.
  const hits = boardProps().filter((r) => {
    if (normName(r.player) !== normName(pick.player)) return false;
    if (!samePropStat(r.stat, pick.stat)) return false;
    if (String(r.side || "").toLowerCase() !== String(pick.side || "").toLowerCase()) return false;
    if (!r.dfs?.prizepicks) return false;
    const pp = Number(r.dfs.prizepicks.line ?? r.line);
    return Number.isFinite(pp) && Math.abs(pp - line) <= 0.01;
  });
  if (!hits.length) return null;
  const tierRank = (r) => (r.pp_tier === "Demon" || r.pp_tier === "Goblin" || r.pp_tier === "Alternate" ? 1 : 0);
  return hits.sort((a, b) => tierRank(a) - tierRank(b))[0];
}

function togglePick(pick) {
  if (!pick?.player) return;
  const id = pickId(pick);
  const had = state.picks.some((p) => p.id === id);
  state.picks = had ? state.picks.filter((p) => p.id !== id) : state.picks.concat([{ ...withSavedBetSnapshot(pick), id }]);
  savePicks();
  updateBetsTab();
  let extra = "";
  if (!had && pick.bookKey === "prizepicks") {
    const src = rowForPick(pick) || {
      player: pick.player, stat: pick.stat, side: pick.side, line: pick.line,
      sport: pick.sport, game: pick.game, headshot: pick.headshot,
      event_id: pick.event_id, market: pick.market, pct_to_hit: pick.pct_to_hit,
      dfs: { prizepicks: { line: pick.line, price: -117, id: pick.pp_id || "" } },
      pp_id: pick.pp_id || "",
    };
    if (addToSlip(src, { quiet: true })) extra = " and the PrizePicks slip";
  }
  toast(had ? "Removed from My Bets" : `Added to My Bets${extra}`);
  if (state.section === "bets") {
    renderBets();
    return;
  }
  const on = !had;
  document.querySelectorAll("[data-pick]").forEach((btn) => {
    let p;
    try { p = JSON.parse(decodeURIComponent(btn.getAttribute("data-pick") || "")); } catch (_) { return; }
    if (pickId(p) !== id) return;
    btn.classList.toggle("on", on);
    const label = btn.dataset.label || "";
    if (btn.classList.contains("like-btn")) btn.textContent = label ? (on ? `Saved ${label}` : `Add ${label}`) : (on ? "On My Bets" : "Add to My Bets");
    else if (btn.classList.contains("bet-add")) btn.textContent = on ? "Saved" : "+ bet";
    else btn.textContent = on ? "✓" : "+";
  });
}

function likeButton(pick, kind, label) {
  const id = pickId(pick);
  const on = state.picks.some((p) => p.id === id);
  const text = label
    ? (on ? `Saved ${label}` : `Add ${label}`)
    : kind === "hero" ? (on ? "On My Bets" : "Add to My Bets") : kind === "row" ? (on ? "Saved" : "+ bet") : (on ? "✓" : "+");
  const cls = kind === "row" ? "bet-add" : kind === "hero" ? "like-btn" : "like-line";
  const lab = label ? ` data-label="${escapeHtml(label)}"` : "";
  return `<button type="button" class="${cls}${on ? " on" : ""}"${lab} data-pick="${encodeURIComponent(JSON.stringify(pick))}">${text}</button>`;
}

/* -------- MY BETS: SAVED VS CURRENT MOVEMENT -------- */
const MY_BET_MOVES_KEY = "ev_my_bets_moves_v1";
let _myBetMovesStore = null;
let _myBetMoveResults = new Map();

function mbNum(v) {
  if (v == null || v === "" || typeof v === "boolean") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}
function mbPrice(v) {
  const n = mbNum(v);
  return n != null && Math.abs(n) >= 100 ? n : null;
}
function mbProb(v) {
  const n = mbNum(v);
  return n != null && n > 0 && n < 100 ? n : null;
}
function mbSame(a, b) {
  return a != null && b != null && Math.abs(a - b) <= 0.01;
}
function mbTier(r) {
  if (r.is_alternate || r.pp_tier === "Alternate") return "Alternate";
  if (r.pp_tier === "Demon" || r.pp_tier === "Goblin") return r.pp_tier;
  return r.pp_tier === "Standard" ? "Standard" : "Unknown";
}
function mbSpecial(t) {
  return t === "Alternate" || t === "Demon" || t === "Goblin";
}
function mbBook(p) {
  return canonBook(p?.bookKey || "board") || "board";
}
function mbSameStat(a, b) {
  if (samePropStat(a, b) || slipStatKey(a) === slipStatKey(b)) return true;
  const key = (s) => normName(s).replace(/\b(pts|points)\b/g, "points")
    .replace(/\b(rebs|rebounds)\b/g, "rebounds")
    .replace(/\b(asts|assists)\b/g, "assists");
  return key(a) === key(b);
}
function mbSameGame(a, b) {
  if (!a || !b || a === "Same Game" || b === "Same Game") return true;
  if (!String(a).includes("@") || !String(b).includes("@")) return normName(a) === normName(b);
  const aa = String(a).split("@").map(normName);
  const bb = String(b).split("@").map(normName);
  return aa.every((x, i) => {
    const y = bb[i] || "";
    return x === y || x.endsWith(" " + y) || y.endsWith(" " + x);
  });
}
function mbGameCompatible(p, r) {
  if (p.sport && r.sport && String(p.sport).toUpperCase() !== String(r.sport).toUpperCase()) return false;
  const pm = p.when === "Same Game" ? null : betStartMs(p);
  const rd = parseWhen(r.commence_time);
  const rm = rd ? rd.getTime() : null;
  if (pm && rm && Math.abs(pm - rm) > 90 * 60 * 1000) return false;
  if (!pm && p.slateDate && rm && ctDateKey(r.commence_time) !== p.slateDate) return false;
  const rg = matchup(r);
  if (p.game && rg && !mbSameGame(p.game, rg) && !mbSameGame(p.game, r.game)) return false;
  return true;
}
function mbSaved(p) {
  const line = mbNum(p.savedLine ?? p.line);
  const price = mbPrice(p.savedPrice ?? p.price);
  const fair = mbProb(p.savedFair ?? p.pct_to_hit);
  let edge = mbNum(p.savedEdge);
  if (p.savedEdge === undefined || p.savedEdge === null) edge = mbEdge(fair, price);
  return { line, price, fair, edge };
}
function mbEdge(fair, price) {
  if (fair == null || price == null) return null;
  const imp = bookImplied(price);
  return imp == null ? null : +(fair - imp).toFixed(1);
}
function mbIndex(picks) {
  const players = new Set((picks || []).map((p) => normName(p.player)));
  const byPlayer = new Map();
  const sports = new Set();
  const seen = new Set();
  const current = state.data?.props || [];
  current.forEach((r) => { if (r?.sport) sports.add(String(r.sport).toUpperCase()); });
  const add = (r) => {
    if (!r || !r.player || seen.has(r)) return;
    seen.add(r);
    const k = normName(r.player);
    if (!players.has(k)) return;
    if (!byPlayer.has(k)) byPlayer.set(k, []);
    byPlayer.get(k).push(r);
  };
  current.forEach(add);
  const currentSports = new Set(sports);
  Object.entries(state.boardCache || {}).forEach(([key, b]) => {
    const label = String(SPORT_LABEL[key] || key).toUpperCase();
    if (currentSports.has(label)) return;
    (b?.props || []).forEach((r) => {
      if (r?.sport) sports.add(String(r.sport).toUpperCase());
      else sports.add(label);
      add(r);
    });
  });
  return { byPlayer, sports };
}
function mbBookOffer(r, book) {
  if (book === "board") {
    const line = mbNum(r.line) ?? (yesNoMarket(r.stat) ? 0.5 : null);
    return { line, price: null, raw: null };
  }
  const find = (map) => {
    if (!map) return null;
    if (map[book]) return map[book];
    for (const [k, v] of Object.entries(map)) {
      if (v && canonBook(k) === book) return v;
    }
    return null;
  };
  let o = BOOK_BY_KEY[book]?.dfs ? find(r.dfs) : null;
  if (!o) o = find(r.books);
  if (!o && book === "kalshi") o = kalshiOffer(r);
  if (!o) return null;
  const line = mbNum(o.line) ?? mbNum(r.line) ?? (yesNoMarket(r.stat) ? 0.5 : null);
  const price = book === "prizepicks" ? -117 : mbPrice(o.price);
  if (line == null && price == null) return null;
  return { line, price, raw: o };
}
function mbMatch(p, idx, exactOnly = false) {
  const saved = mbSaved(p);
  const book = mbBook(p);
  const side = String(p.side || "").toLowerCase();
  const peers = (idx.byPlayer.get(normName(p.player)) || []).filter((r) =>
    String(r.side || "").toLowerCase() === side &&
    mbSameStat(r.stat, p.stat) &&
    mbGameCompatible(p, r)
  );
  const candidates = [];
  peers.forEach((r) => {
    const o = mbBookOffer(r, book);
    if (!o) return;
    if (exactOnly && saved.line != null && !mbSame(o.line, saved.line)) return;
    candidates.push({ r, ...o, tier: mbTier(r) });
  });
  if (!candidates.length) return null;

  let knownTier = p.savedTier || (!exactOnly && p._mbOriginTier) || "";
  // Older saved bets did not record a tier. A former main line can remain on
  // the board as a Demon, Goblin or alternate after the main line moves.
  if (!knownTier && !exactOnly) {
    const exactStandard = candidates.some((c) => c.tier === "Standard" && mbSame(c.line, saved.line));
    const standards = candidates.filter((c) => c.tier === "Standard");
    if (exactStandard) knownTier = "Standard";
    else if (standards.length) {
      const openedHere = peers.some((r) => mbTier(r) === "Standard" && mbSame(mbNum(r.ol), saved.line));
      const exactSpecial = candidates.find((c) => mbSame(c.line, saved.line) && c.tier !== "Standard");
      const specialFair = exactSpecial ? mbProb(exactSpecial.r.pct_to_hit) : null;
      const implied = saved.price != null ? bookImplied(saved.price) : null;
      const normalPrice = book === "board" || book === "prizepicks" || (implied != null && implied >= 35 && implied <= 65);
      const savedNearMain = saved.fair != null && saved.fair >= 43 && saved.fair <= 57;
      const probabilityShift = savedNearMain && specialFair != null && Math.abs(specialFair - saved.fair) >= 4;
      if (openedHere || (normalPrice && probabilityShift)) knownTier = "Standard";
      else if (exactSpecial) knownTier = exactSpecial.tier;
      else knownTier = "Standard";
    }
  }
  const rank = (c) => {
    const exact = saved.line == null || mbSame(c.line, saved.line);
    const aligned = c.line == null || mbNum(c.r.line) == null || mbSame(c.line, mbNum(c.r.line));
    const distance = saved.line != null && c.line != null ? Math.abs(c.line - saved.line) : 0;
    let group;
    if (exactOnly) group = c.tier === "Standard" ? 0 : c.tier === "Unknown" ? 1 : 2;
    else if (mbSpecial(knownTier)) group = c.tier === knownTier && exact ? 0 : 99;
    else if (knownTier === "Standard") group = c.tier === "Standard" ? 0 : 99;
    else if (exact && c.tier === "Standard") group = 0;
    else if (exact && mbSpecial(c.tier)) group = 1;
    else if (c.tier === "Standard") group = 2;
    else if (book === "board" || knownTier === "Unknown") {
      if (exact && c.tier === "Unknown") group = knownTier === "Unknown" ? 0 : 1;
      else if (c.tier === "Unknown") group = 3;
      else group = 99;
    } else group = 99;
    // Legacy board saves often come from rows without a PrizePicks tier.
    if (!exactOnly && knownTier === "Unknown" && c.tier === "Standard" && group === 99) group = 2;
    return [group, distance, aligned ? 0 : 1, exact ? 0 : 1, mbProb(c.r.pct_to_hit) != null ? 0 : 1];
  };
  const scored = candidates.map((c) => ({ c, s: rank(c) })).filter((x) => x.s[0] < 99);
  scored.sort((a, b) => {
    for (let i = 0; i < a.s.length; i++) {
      if (a.s[i] !== b.s[i]) return a.s[i] - b.s[i];
    }
    return 0;
  });
  if (!scored.length) return null;
  const hit = scored[0].c;
  let fair = null;
  if (hit.line == null || mbNum(hit.r.line) == null || mbSame(hit.line, mbNum(hit.r.line))) fair = mbProb(hit.r.pct_to_hit);
  if (fair == null) {
    const same = peers.find((r) => hit.line != null && mbSame(mbNum(r.line), hit.line) && mbProb(r.pct_to_hit) != null);
    if (same) fair = mbProb(same.pct_to_hit);
  }
  if (fair == null && hit.raw) {
    const nv = mbNum(hit.raw.no_vig);
    if (nv != null) fair = mbProb(nv <= 1 ? nv * 100 : nv);
  }
  return {
    line: hit.line,
    price: hit.price,
    fair,
    edge: mbEdge(fair, hit.price),
    tier: hit.tier,
    row: hit.r,
  };
}
function withSavedBetSnapshot(p, idx) {
  const now = Date.now();
  const base = { ...p };
  // A newly added bet always takes a new snapshot.
  delete base.savedLine;
  delete base.savedPrice;
  delete base.savedFair;
  delete base.savedEdge;
  delete base.savedTier;
  const saved = mbSaved({ line: p.line, price: p.price, pct_to_hit: p.pct_to_hit });
  let hit = null;
  try { hit = mbMatch(base, idx || mbIndex([base]), true); } catch (_) {}
  const fair = hit ? (hit.fair ?? saved.fair) : saved.fair;
  const edge = mbEdge(fair, saved.price) ?? mbNum(p.edge);
  return {
    ...base,
    savedLine: saved.line,
    savedPrice: saved.price,
    savedAt: now,
    savedFair: fair,
    savedEdge: edge,
    savedTier: hit?.tier || "",
  };
}
function mbKey(p) {
  return JSON.stringify([p.id || pickId(p), p.sport || "", p.when || "", p.slateDate || "", p.savedAt || ""]);
}
function mbStore() {
  if (_myBetMovesStore) return _myBetMovesStore;
  try {
    const v = JSON.parse(localStorage.getItem(MY_BET_MOVES_KEY) || "{}");
    _myBetMovesStore = v && typeof v === "object" && !Array.isArray(v) ? v : {};
  } catch (_) {
    _myBetMovesStore = {};
  }
  return _myBetMovesStore;
}
function mbPersist(store) {
  try { localStorage.setItem(MY_BET_MOVES_KEY, JSON.stringify(store)); } catch (_) {}
}
function mbDirection(p, saved, current) {
  const side = String(p.side || "").toLowerCase();
  const under = side === "under" || side === "no";
  const spread = /spread|handicap|run line|puck line/i.test(String(p.stat || "")) && !["over", "under", "yes", "no"].includes(side);
  const dl = saved.line != null && current.line != null ? +(current.line - saved.line).toFixed(2) : 0;
  const lineMoved = Math.abs(dl) > 0.01;
  const signedLine = lineMoved ? ((under || spread) ? -dl : dl) : 0;
  const priceMoved = saved.price != null && current.price != null && Math.round(saved.price) !== Math.round(current.price);
  const priceDir = priceMoved ? Math.sign(bookImplied(current.price) - bookImplied(saved.price)) : 0;
  return { dl, lineMoved, signedLine, priceMoved, priceDir, direction: lineMoved ? Math.sign(signedLine) : priceDir };
}
function mbStart(p, match) {
  const saved = betStartMs(p);
  if (saved) return saved;
  const d = parseWhen(match?.row?.commence_time);
  return d ? d.getTime() : null;
}
function updateMyBetMoves() {
  const picks = state.picks || [];
  const store = mbStore();
  const results = new Map();
  let changed = false;
  const idx = picks.length ? mbIndex(picks) : { byPlayer: new Map(), sports: new Set() };
  const now = Date.now();
  const active = new Set();
  picks.forEach((p) => {
    try {
      const key = mbKey(p);
      active.add(key);
      const saved = mbSaved(p);
      let prev = store[key] || null;
      const start = mbStart(p, null);
      if ((start && now >= start) || prev?.closed) {
        if (prev && !prev.closed) {
          prev = { ...prev, closed: true };
          store[key] = prev;
          changed = true;
        }
        results.set(p, mbResult(p, saved, prev?.closed ? prev : null, "closed"));
        return;
      }
      const sport = String(p.sport || "").toUpperCase();
      if (!state.data || (sport && !idx.sports.has(sport))) {
        results.set(p, { state: state.data ? "unavailable" : "loading", saved });
        return;
      }
      const lookup = !p.savedTier && prev?.originTier ? { ...p, _mbOriginTier: prev.originTier } : p;
      const hit = mbMatch(lookup, idx);
      if (!hit) {
        results.set(p, { state: "pulled", saved, last: prev });
        return;
      }
      const matchedStart = mbStart(p, hit);
      const rowStart = parseWhen(hit.row?.commence_time)?.getTime();
      if ((matchedStart && now >= matchedStart) || (rowStart && now >= rowStart)) {
        if (prev && !prev.closed) {
          prev = { ...prev, closed: true };
          store[key] = prev;
          changed = true;
        }
        results.set(p, mbResult(p, saved, prev, "closed"));
        return;
      }
      const originTier = p.savedTier || prev?.originTier || hit.tier;
      const next = { line: hit.line, price: hit.price, fair: hit.fair, edge: hit.edge, tier: hit.tier, originTier, seenAt: now, closed: false };
      // Keep legacy alternate/standard classification stable if the market later moves.
      const old = prev;
      if (!old || old.line !== next.line || old.price !== next.price || old.fair !== next.fair || old.edge !== next.edge || old.tier !== next.tier || old.originTier !== next.originTier) {
        store[key] = next;
        changed = true;
      }
      results.set(p, mbResult(p, saved, next, "current"));
    } catch (err) {
      console.warn("My Bets movement unavailable", err);
      results.set(p, { state: "unavailable", saved: mbSaved(p) });
    }
  });
  Object.keys(store).forEach((key) => {
    if (!active.has(key)) { delete store[key]; changed = true; }
  });
  if (changed) mbPersist(store);
  _myBetMoveResults = results;
  return results;
}
function mbResult(p, saved, current, status) {
  if (!current) return { state: status, saved, current: null };
  return { state: status, saved, current, ...mbDirection(p, saved, current) };
}
function mbCls(dir) {
  return dir > 0 ? "bm-for" : dir < 0 ? "bm-against" : "bm-neutral";
}
function mbFmtLine(v) {
  return v == null ? "—" : String(+(+v).toFixed(2));
}
function mbSigned(v) {
  if (v == null) return "—";
  const n = +Number(v).toFixed(1);
  return (n > 0 ? "+" : "") + n.toFixed(1);
}
function mbTime(ms) {
  try {
    return new Date(ms).toLocaleString("en-US", { timeZone: "America/Chicago", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + " CT";
  } catch (_) { return ""; }
}
function myBetMoveHtml(p) {
  let m = _myBetMoveResults.get(p);
  if (!m) m = { state: "loading", saved: mbSaved(p) };
  const s = m.saved || mbSaved(p);
  const e = (v) => escapeHtml(String(v ?? ""));
  const savedLabel = s.line != null ? mbFmtLine(s.line) : american(s.price);
  const tips = [];
  if (p.savedAt) tips.push("Saved " + mbTime(p.savedAt));
  tips.push("Compared with " + (mbBook(p) === "board" ? "the current board" : (BOOK_BY_KEY[mbBook(p)]?.name || p.book || mbBook(p))) + " for the same player, stat, side and game.");
  let main = "";
  let price = "";
  let detail = "";
  if (m.state === "loading") main = '<span class="bm-neutral">Checking current line…</span>';
  else if (m.state === "unavailable") main = '<span class="bm-neutral">Current ' + e(p.sport || "") + ' board unavailable</span>';
  else if (m.state === "pulled") {
    main = '<span class="bm-pulled">Line pulled / not on board</span>';
    detail = '<span class="bm-neutral">Saved ' + e(savedLabel) + (s.price != null && s.line != null ? " · " + e(american(s.price)) : "") + '</span>';
    if (m.last) detail += '<span class="bm-neutral">Last seen ' + e(m.last.line != null ? mbFmtLine(m.last.line) : american(m.last.price)) + '</span>';
  } else if (m.state === "closed" && !m.current) {
    main = '<span class="bm-neutral">Closed · no pre-game line recorded</span>';
  } else if (m.current) {
    const c = m.current;
    const closed = m.state === "closed";
    if (closed) {
      let result = "same as saved";
      if (m.lineMoved) result = (m.direction > 0 ? "beat close by " : "worse than close by ") + Math.abs(m.signedLine).toFixed(1);
      else if (m.priceMoved) result = m.direction > 0 ? "beat close on price" : "worse than close on price";
      main = '<span class="' + mbCls(m.direction) + '">Saved ' + e(savedLabel) + ' → Closed ' + e(c.line != null ? mbFmtLine(c.line) : american(c.price)) + ' (' + e(result) + ')</span>';
      tips.push("Closing line is the last pre-game value seen in this browser.");
    } else if (!m.lineMoved && !m.priceMoved) {
      main = '<span class="bm-neutral">No change · ' + e(savedLabel) + (s.price != null && s.line != null ? " · " + e(american(s.price)) : "") + '</span>';
    } else {
      const arrow = m.lineMoved ? (m.dl > 0 ? " ▲" : " ▼") + Math.abs(m.dl).toFixed(1) : "";
      main = '<span class="' + mbCls(Math.sign(m.signedLine)) + '">Saved ' + e(savedLabel) + ' → Now ' + e(c.line != null ? mbFmtLine(c.line) : american(c.price)) + arrow + '</span>';
    }
    if (m.priceMoved) {
      price = '<span class="' + mbCls(m.priceDir) + '">' + e(american(s.price)) + ' → ' + e(american(c.price)) + '</span>';
    } else if (closed && c.price != null) {
      price = '<span class="bm-neutral">' + e(american(c.price)) + '</span>';
    }
    if (s.edge != null || c.edge != null) {
      detail = '<span class="bm-neutral">Edge ' + e(mbSigned(s.edge)) + ' → ' + e(mbSigned(c.edge)) + '</span>';
      tips.push("Edge = fair win chance minus the implied probability of the odds. Current edge refers to the current market line.");
    } else if (s.fair != null || c.fair != null) {
      detail = '<span class="bm-neutral">Fair ' + e(s.fair != null ? Number(s.fair).toFixed(1) + "%" : "—") + ' → ' + e(c.fair != null ? Number(c.fair).toFixed(1) + "%" : "—") + '</span>';
    }
  }
  return '<div class="bet-move" data-bet-move="' + e(m.state) + '" data-move-dir="' + e(m.direction || 0) + '" title="' + e(tips.join(" ")) + '"><div class="bet-move-row">' + main + price + '</div>' + (detail ? '<div class="bet-move-row bet-move-detail">' + detail + '</div>' : '') + '</div>';
}
function renderMyBetMoveSummary(rows) {
  const grid = $("betsGrid");
  if (!grid) return;
  let el = $("betsMoveSummary");
  if (!el) {
    el = document.createElement("div");
    el.id = "betsMoveSummary";
    el.className = "bets-move-summary";
    const head = grid.closest(".bets-panel")?.querySelector(".slip-head");
    if (head) head.insertAdjacentElement("afterend", el);
    else grid.insertAdjacentElement("beforebegin", el);
  }
  el.hidden = !rows.length;
  if (!rows.length) { el.innerHTML = ""; return; }
  let favorable = 0, against = 0, unchanged = 0, pulled = 0, compared = 0, sum = 0;
  rows.forEach(({ p }) => {
    const m = _myBetMoveResults.get(p);
    if (!m) return;
    if (m.state === "pulled") pulled++;
    if (!m.current) return;
    compared++;
    sum += m.signedLine || 0;
    if (m.direction > 0) favorable++;
    else if (m.direction < 0) against++;
    else unchanged++;
  });
  const avg = compared ? sum / compared : null;
  const avgDir = avg == null ? 0 : Math.abs(avg) < 0.05 ? 0 : Math.sign(avg);
  el.title = "Movement since each bet was saved. Average is the side-aware line change across bets with a current or closing line; positive favors your bets. Price-only changes have a line change of 0.";
  el.innerHTML = '<b class="' + (favorable ? "bm-for" : "bm-neutral") + '">' + favorable + ' of ' + rows.length + ' moved your way</b>' +
    '<span class="' + mbCls(avgDir) + '">avg ' + (avg == null ? "—" : mbSigned(avg)) + '</span>' +
    (against ? '<span class="bm-against">' + against + ' against</span>' : '') +
    (unchanged ? '<span class="bm-neutral">' + unchanged + ' no change</span>' : '') +
    (pulled ? '<span class="bm-pulled">' + pulled + ' pulled / not on board</span>' : '');
}
setInterval(() => {
  if (state.section !== "bets" || !state.data) return;
  const now = Date.now();
  const due = (state.picks || []).some((p) => {
    const m = _myBetMoveResults.get(p);
    const start = betStartMs(p);
    return m && m.state !== "closed" && start && now >= start;
  });
  if (due) renderBets();
}, 15000);

function renderBets() {
  updateBetsTab();
  renderPrunedNotes();
  renderSizingBar("betsSizingBar");
  const corrWrap = $("betsCorrWrap");
  if (corrWrap) corrWrap.innerHTML = renderCorrStacksHtml();
  const grid = $("betsGrid");
  const empty = $("betsEmpty");
  const picks = state.picks || [];

  // Populate book filter
  const bookFilter = $("betsBook");
  if (bookFilter) {
    const keys = [];
    picks.forEach((p) => { if (p.bookKey && !keys.includes(p.bookKey)) keys.push(p.bookKey); });
    const current = state.betsBook || "all";
    bookFilter.innerHTML = `<option value="all">All books</option>` + keys.map((k) => {
      const name = BOOK_BY_KEY[k]?.name || k;
      return `<option value="${escapeHtml(k)}">${escapeHtml(name)}</option>`;
    }).join("");
    if (current !== "all" && !keys.includes(current)) state.betsBook = "all";
    bookFilter.value = state.betsBook || "all";
  }

  // Populate sport filter
  const sportFilter = $("betsSport");
  if (sportFilter) {
    const sports = [];
    picks.forEach((p) => { if (p.sport && !sports.includes(p.sport)) sports.push(p.sport); });
    sportFilter.innerHTML = `<option value="all">All sports</option>` + sports.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("");
    sportFilter.value = state.betsSport || "all";
  }

  // Populate date filter
  const dateFilter = $("betsDate");
  if (dateFilter) {
    const dates = [];
    picks.forEach((p) => {
      const d = p.when ? String(p.when).slice(0, 10) : "";
      if (d && !dates.includes(d)) dates.push(d);
    });
    dates.sort();
    dateFilter.innerHTML = `<option value="all">All dates</option>` + dates.map((d) => `<option value="${escapeHtml(d)}">${escapeHtml(d)}</option>`).join("");
    dateFilter.value = state.betsDate || "all";
  }

  const typeFilter = $("betsType");
  if (typeFilter) typeFilter.value = state.betsType || "all";
  const groupChk = $("betsGroupGame");
  if (groupChk) groupChk.checked = !!state.betsGroupGame;

  let rows = picks.map((p, i) => ({ p, i }));

  // Apply filters
  rows = rows.filter(({ p }) => {
    if (state.betsBook && state.betsBook !== "all" && p.bookKey !== state.betsBook) return false;
    if (state.betsSport && state.betsSport !== "all" && p.sport !== state.betsSport) return false;
    if (state.betsDate && state.betsDate !== "all") {
      const d = p.when ? String(p.when).slice(0, 10) : "";
      if (d !== state.betsDate) return false;
    }
    if (state.betsType && state.betsType !== "all") {
      const meta = BOOK_BY_KEY[p.bookKey] || {};
      if (state.betsType === "dfs" && !meta.dfs) return false;
      if (state.betsType === "exchange" && !meta.exchange) return false;
      if (state.betsType === "traditional" && (meta.dfs || meta.exchange)) return false;
    }
    return true;
  });

  if (empty) empty.style.display = picks.length ? "none" : "block";
  if (!grid) return;

  updateMyBetMoves();
  renderMyBetMoveSummary(rows);
  if (state.betsGroupGame) {
    const byGame = new Map();
    rows.forEach((item) => {
      const g = item.p.game || "Other";
      if (!byGame.has(g)) byGame.set(g, []);
      byGame.get(g).push(item);
    });
    grid.innerHTML = [...byGame.entries()].map(([game, items]) => {
      const cards = items.map(({ p, i }) => betCardHtml(p, i)).join("");
      return `<div class="game-group"><div class="game-group-h">${escapeHtml(game)}</div>${cards}</div>`;
    }).join("");
  } else {
    grid.innerHTML = rows.map(({ p, i }) => betCardHtml(p, i)).join("");
  }

  if (!rows.length && picks.length) grid.innerHTML = `<div class="muted">No saved bets match the current filters.</div>`;
  const shown = rows.length;
  $("count").textContent = `${shown} saved bet${shown === 1 ? "" : "s"}`;
}

function betCardHtml(p, i) {
  const sideClass = p.side === "Over" || p.side === "Yes" ? "over" : "under";
  const meta = extraBookMeta(p.bookKey);
  return `<article class="bet-card" data-player="${escapeHtml(p.player)}" data-eid="${escapeHtml(p.event_id || "")}" data-market="${escapeHtml(p.market || "")}" data-side="${escapeHtml(p.side || "")}">
    <div class="who">${headshotTag(p.headshot)}<span>${escapeHtml(p.player)}</span></div>
    <div class="play"><span class="tag ${sideClass}">${escapeHtml(p.side || "")}</span><span class="num">${p.line ?? ""}</span></div>
    <div class="stat">${escapeHtml(p.stat || "")}</div>
    <div class="where">${meta ? bookMark(meta, "sm") + " " : ""}${escapeHtml(p.book || "")}${p.price != null ? ` · ${american(p.price)}` : ""}</div>
    <div class="where">${escapeHtml(p.sport || "")}${p.game ? ` · ${escapeHtml(p.game)}` : ""}${p.when ? ` · ${escapeHtml(fmtWhen(p.when))}` : ""}</div>
    ${(() => {
      const dec = americanToDecimal(p.price);
      const prob = p.pct_to_hit != null ? Number(p.pct_to_hit) / 100 : null;
      if (!dec || !prob || prob <= 0 || prob >= 1) return "";
      const ks = kellyStakeFor({ p: prob, mult: dec });
      const evCls = ks.evDollar >= 0 ? "good" : "bad";
      return `<div class="bet-kelly"><span>Rec: <b>$${ks.stake.toFixed(2)}</b></span><span class="${evCls}">EV ${ks.evDollar >= 0 ? "+$" + ks.evDollar.toFixed(2) : "-$" + Math.abs(ks.evDollar).toFixed(2)}</span></div>`;
    })()}
    ${myBetMoveHtml(p)}<div class="bet-card-actions">${p.bookKey ? bookBetBtnHtml(p, p.bookKey, { line: p.line }) : ""}<button type="button" class="book-pick drop" data-bet-i="${i}">Remove</button></div>
  </article>`;
}

function dfsPostedLine(row, book) {
  if (book === "prizepicks" || book === "underdog" || book === "pick6") {
    return postedLineNumber(row?.dfs?.[book]?.line);
  }
  const src = bookOffer(row, book);
  return postedLineNumber(src?.line);
}

function middleLine(row, book) {
  const raw = dfsPostedLine(row, book);
  if (raw == null || !(raw > 0)) return null;
  const sport = String(row?.sport || "").toUpperCase();
  const footballFantasy = book === "underdog" && isFantasyStat(row?.stat) && (sport === "NFL" || sport === "CFB");
  if (!footballFantasy) return { line: raw, raw, converted: false, recs: null };
  const cmp = fantasyCmp(row);
  const adj = postedLineNumber(cmp?.ud_as_pp);
  if (adj != null) return { line: adj, raw, converted: adj !== raw, recs: cmp.recs ?? null };
  return { line: raw, raw, converted: false, recs: cmp?.recs ?? null, missing: true };
}

function middleFair(row, book) {
  if (book === "underdog") {
    const u = row?.dfs?.underdog || {};
    const m = Number(u.multiplier);
    if (Number.isFinite(m) && m > 0) return +(100 / (m >= 1 ? m : 1 + m)).toFixed(1);
    if (row?.pct_ud != null && Number(row.pct_ud) !== 50) return Number(row.pct_ud);
  }
  const nv = typeof bookNoVig === "function" ? bookNoVig(row) : null;
  if (nv != null) return nv;
  const p = Number(row?.pct_to_hit);
  if (Number.isFinite(p) && p > 5 && p < 95 && p !== 50) return p;
  return null;
}

function isStandardMiddleLine(row, book) {
  if (!row) return false;
  const fantasy = isFantasyStat(row.stat);
  if (fantasy) {
    // Underdog posts one fantasy line and it is the standard line.
    if (book === "underdog") return row.dfs?.underdog?.line != null;
    if (book === "prizepicks") {
      if (!row.dfs?.prizepicks || row.dfs.prizepicks.line == null) return false;
      return !row.pp_tier || row.pp_tier === "Standard";
    }
    if (book === "pick6") return !!row.dfs?.pick6 && (!row.pp_tier || row.pp_tier === "Standard");
    if (book === "dabble" || book === "betr") return !!bookOffer(row, book);
    return false;
  }
  if (row.is_alternate) return false;
  if ((book === "prizepicks" || book === "pick6") && row.pp_tier && row.pp_tier !== "Standard") return false;
  if (book === "prizepicks" && !row.dfs?.prizepicks) return false;
  if (book === "pick6" && !row.dfs?.pick6) return false;
  if (book === "underdog") {
    const u = row.dfs?.underdog;
    if (!u || u.line == null) return false;
    if (u.source && u.source !== "filter") return false;
    const m = Number(u.multiplier);
    if (Number.isFinite(m) && m > 0 && (m > 1.12 || m < 0.89)) return false;
  }
  if (book === "dabble" || book === "betr") {
    if (!bookOffer(row, book)) return false;
  }
  const fair = middleFair(row, book);
  if (fair != null && (fair < 48 || fair > 52)) return false;
  return true;
}

function bookBreakEven(book) {
  if (book === "underdog") return 52.5;
  if (book === "prizepicks" || book === "pick6") return PP_BE[pickSize()] || 54.93;
  return 50;
}

function legEdge(row, book) {
  if (!row) return null;
  const p = Number(row.pct_to_hit);
  if (!Number.isFinite(p) || p <= 5 || p >= 95) return null;
  return +(p - bookBreakEven(book)).toFixed(1);
}

function middleBoard(rows) {
  const game = $("game")?.value || "";
  const team = $("team")?.value || "";
  const stat = $("stat")?.value || "";
  const q = ($("q")?.value || "").trim().toLowerCase();
  const books = ["prizepicks", "underdog", "pick6", "dabble", "betr"];
  const groups = new Map();
  (rows || []).forEach((r) => {
    if (!r?.player || hasStarted(r.commence_time) || !matchesWhen(r.commence_time)) return;
    if (!isFantasyStat(r.stat)) {
      if (r.is_alternate) return;
      if (r.pp_tier && r.pp_tier !== "Standard") return;
    }
    if (team && !rowHasTeam(r, team)) return;
    if (game && gameKeyOf(r) !== game && r.game !== game) return;
    if (stat && r.stat !== stat) return;
    if (q && !`${r.player} ${r.stat} ${r.game}`.toLowerCase().includes(q)) return;
    const key = `${nameKey(r.player)}|${normName(r.stat)}|${teamPairKey(r)}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(r);
  });
  const out = [];
  groups.forEach((list) => {
    const offers = [];
    books.forEach((book) => {
      const counts = new Map();
      list.forEach((r) => {
        if (!isStandardMiddleLine(r, book)) return;
        const hit = middleLine(r, book);
        if (!hit || !(hit.line > 0) || !(hit.raw > 0)) return;
        const key = hit.line;
        if (!counts.has(key)) counts.set(key, { line: hit.line, raw: hit.raw, converted: hit.converted, recs: hit.recs, missing: hit.missing, rows: [] });
        const slot = counts.get(key);
        slot.rows.push(r);
        if (hit.converted) slot.converted = true;
        if (hit.raw != null) slot.raw = hit.raw;
        if (hit.recs != null) slot.recs = hit.recs;
      });
      if (!counts.size) return;
      let best = null;
      let n = -1;
      counts.forEach((slot) => {
        if (slot.rows.length > n) { n = slot.rows.length; best = slot; }
      });
      offers.push({ book, line: best.line, raw: best.raw, converted: best.converted, recs: best.recs, missing: best.missing, rows: best.rows });
    });
    if (offers.length < 2) return;
    // Both sides of a middle must be real posted lines (> 0).
    if (offers.some((o) => !(o.line > 0))) return;
    offers.sort((a, b) => a.line - b.line);
    const low = offers[0];
    const high = offers[offers.length - 1];
    const gap = +(high.line - low.line).toFixed(2);
    if (gap < 1) return;
    const overRow = low.rows.find((r) => r.side === "Over" || r.side === "Yes") || null;
    const underRow = high.rows.find((r) => r.side === "Under" || r.side === "No") || null;
    const overEdge = legEdge(overRow, low.book);
    const underEdge = legEdge(underRow, high.book);
    let better = null;
    if (overEdge != null || underEdge != null) {
      if (underEdge == null || (overEdge != null && overEdge > underEdge)) better = "over";
      else if (overEdge == null || underEdge > overEdge) better = "under";
      else better = "tie";
    }
    out.push({
      sample: list[0],
      low, high, gap, overRow, underRow, overEdge, underEdge, better,
    });
  });
  out.sort((a, b) => b.gap - a.gap || (b.overEdge ?? b.underEdge ?? -99) - (a.overEdge ?? a.underEdge ?? -99));
  return out;
}

function render(full) {
  if (!state.data && !state.intel) return;
  syncTabs();
  showSectionWraps();
  if (full || !state.uiReady) {
    const all = state.data?.props || [];
    fillWhen(all);
    if (state.data) {
      const sport = ($("sport")?.value || state.sport || "all").toLowerCase();
      const pool = sport === "all" ? all : all.filter((r) => String(r.sport || "").toLowerCase() === sport);
      fillGameAndTeam(pool);
      fillStats(pool);
    }
    renderBookPicks();
    renderHead();
    indexKalshi();
    renderTicker();
    state.uiReady = true;
  }
  if (state.data) {
    $("updated").textContent = isPricedView()
      ? `Updated ${fmtFreshness(state.data.updated)} · fair vs price`
      : `Updated ${fmtFreshness(state.data.updated)} · BE ${breakEven()}%`;
  }
  const sec = state.section;
  if (sec === "props") ensureBoardSignalData(null, true);
  syncSignalFilterUI();
  if (sec === "slip") { renderSlip(); return; }
  if (sec === "bets") { renderBets(); return; }
  if (sec === "preview") { renderPreview(); return; }
  if (sec === "gamecast") { if (typeof window.renderNbaGamecast === "function") window.renderNbaGamecast(); return; }
  if (sec === "games") { renderGames(); return; }
  if (sec === "volume") { renderVolume(); return; }
  if (sec === "movers") { renderMovers(); return; }
  if (sec === "news") { renderNews(); return; }
  if (sec === "injuries") { renderInjuries(); return; }
  if (sec === "logs") { renderLogs(); return; }
  if (sec === "stacks") { renderStacks(); return; }
  if (sec !== "props") return;
  renderPresetsBar();
  if (!state.data) return;
  const all = state.liveProps || state.data.props || [];

  const filterBasic = (list) => {
    const game = $("game")?.value || "";
    const team = $("team")?.value || "";
    const stat = $("stat")?.value || "";
    const side = $("side")?.value || "";
    const q = ($("q")?.value || "").trim().toLowerCase();
    return list.filter((r) => {
      if (!matchesWhen(r.commence_time)) return false;
      if (team && !rowHasTeam(r, team)) return false;
      if (game && gameKeyOf(r) !== game && r.game !== game) return false;
      if (stat && r.stat !== stat) return false;
      if (state.view === "books") {
        if (side === "ou" && r.side !== "Over" && r.side !== "Under") return false;
        if (side && side !== "ou" && side !== "all" && r.side !== side) return false;
      }
      if (q && !`${r.player} ${r.stat} ${r.game} ${r.side}`.toLowerCase().includes(q)) return false;
      return true;
    });
  };

  if (state.view === "books") {
    const hits = filterBasic(all).map((r) => ({ r, best: bestBookEdge(r) })).filter((x) => x.best && x.best.edge > 0.5 && boardSignalMatches(x.r));
    hits.sort((a, b) => b.best.edge - a.best.edge);
    $("count").textContent = `${hits.length} books edges`;
    $("empty").style.display = hits.length ? "none" : "block";
    const selectedBookSport = String($("sport")?.value || state.sport || "all").toUpperCase();
    const bookEmpty = (signalFilterValue() !== "all" && selectedBookSport !== "ALL" && signalSportAvailability(selectedBookSport)) || (signalFilterValue() !== "all" ? "No book rows match this signal filter." : "No book is beating the market right now.");
    $("empty").textContent = bookEmpty;
    $("headrow").innerHTML = `<th>Player</th><th>Stat</th><th>Line</th><th>Book</th><th>Price</th><th title="${escapeHtml(SHARP_FAIR_TOOLTIP)}">Fair</th><th title="${escapeHtml(SHARP_FAIR_TOOLTIP)}">Edge</th>`;
    $("tbody").innerHTML = hits.slice(0, 200).map(({ r, best }) => {
      const meta = extraBookMeta(best.book);
      return `<tr>
        <td><div class="player-row">${headshotTag(r.headshot)}<button type="button" class="player-btn" data-player="${escapeHtml(r.player)}" data-eid="${escapeHtml(r.event_id || "")}" data-market="${escapeHtml(r.market || "")}" data-side="${escapeHtml(r.side)}">${escapeHtml(r.player)}${posTag(r)}</button>${boardSignalBadge(r)}</div>
          <div class="game"><span class="sport-tag ${escapeHtml(String(r.sport || "").toLowerCase())}">${escapeHtml(r.sport || "")}</span> ${escapeHtml(matchup(r))}</div></td>
        <td>${escapeHtml(r.stat)}</td>
        <td class="line-cell"><div class="line-stack">${sideTag(r.side)}<div class="line-num">${r.line ?? ""}</div>${movePillHtml(r, best.price)}</div></td>
        <td>${meta ? bookMark(meta, "sm") + " " + escapeHtml(meta.name) : best.book}</td>
        <td><div>${american(best.price)}</div>${bookBetBtnHtml(r, best.book, { line: r.line })}</td>
        <td title="${escapeHtml(SHARP_FAIR_TOOLTIP)}">${best.fair}%<div class="line-note">Fair: sharp-weighted${r.avg_line != null ? ` · mkt ${r.avg_line}` : ""}</div></td>
        <td title="${escapeHtml(SHARP_FAIR_TOOLTIP)}"><span class="pct good">+${best.edge}</span><div class="line-note">${sportsbookCount(r)} books</div></td>
      </tr>`;
    }).join("");
    if (effectiveLayout() === "cards") {
      const grid = $("cardGrid");
      if (grid) {
        grid.innerHTML = hits.length
          ? hits.slice(0, 80).map(({ r, best }) => {
              const meta = extraBookMeta(best.book);
              const pick = pickFromRow(r, { bookKey: best.book, line: r.line, price: best.price });
              if (isMobilePicksList()) return mobilePickHtml(r, { offer: { bookKey: best.book, line: r.line, price: best.price }, edge: best.edge, fair: best.fair });
              return `<article class="pcard up">
                <div class="pcard-top">
                  ${headshotTag(r.headshot)}
                  <div class="pcard-id">
                    <div class="pcard-name"><button type="button" class="player-btn" data-player="${escapeHtml(r.player)}" data-eid="${escapeHtml(r.event_id || "")}" data-market="${escapeHtml(r.market || "")}" data-side="${escapeHtml(r.side)}" data-line="${escapeHtml(String(r.line ?? ""))}" data-book="${escapeHtml(best.book || "")}">${escapeHtml(r.player)}</button>${boardSignalBadge(r)}${posTag(r)}</div>
                    <div class="pcard-sub"><span class="sport-tag ${escapeHtml(String(r.sport || "").toLowerCase())}">${escapeHtml(r.sport || "")}</span>${escapeHtml(matchup(r))} · ${escapeHtml(fmtWhen(r.commence_time))}</div>
                  </div>
                </div>
                <button type="button" class="pcard-hero" data-player="${escapeHtml(r.player)}" data-eid="${escapeHtml(r.event_id || "")}" data-market="${escapeHtml(r.market || "")}" data-side="${escapeHtml(r.side)}" data-line="${escapeHtml(String(r.line ?? ""))}" data-book="${escapeHtml(best.book || "")}">
                  <div class="pcard-play">${sideTag(r.side)}<div><div class="pcard-num">${r.line ?? "—"}</div><div class="pcard-stat">${escapeHtml(r.stat || "")}</div></div></div>
                  <div class="pcard-score"><b class="pct good">+${best.edge}</b><span>Fair ${best.fair}% · ${sportsbookCount(r)} books</span></div>
                </button>
                <div class="pcard-meta-row">
                  <span class="pcard-book">${meta ? bookMark(meta, "sm") + " " + escapeHtml(meta.name) : escapeHtml(best.book)}</span>
                  <span class="price">${american(best.price)}</span>
                </div>
                <div class="pcard-actions">${bookBetBtnHtml(r, best.book, { line: r.line })}${likeButton(pick, "cell")}</div>
              </article>`;
            }).join("")
          : '<div class="empty">No book is beating the market right now.</div>';
        syncMobileCardDeck();
      }
    }
    return;
  }

  if (state.view === "arb") {
    const wrap = $("arbStakeWrap");
    if (wrap) wrap.hidden = false;
    const pairs = arbPairs(filterBasic(all));
    state._lastArbPairs = pairs;
    const stake = Number($("arbStake")?.value || 10);
    const desk = arbDesk();
    const deskName = { dfs: "DFS", exchange: "Exchange", cross: "DFS vs books", traditional: "Traditional" }[desk] || "Traditional";
    document.querySelectorAll("#arbDesk [data-arb]").forEach((b) => b.classList.toggle("on", b.dataset.arb === desk));

    const banner = $("arbBanner");
    if (banner) {
      banner.hidden = false;
      const ageMin = dataAgeMinutes();
      const ageCls = ageMin == null ? "warm" : ageMin <= 10 ? "fresh" : ageMin <= 20 ? "warm" : "stale";
      const ageLabel = ageMin == null ? "Snapshot age unknown" : ageMin < 1 ? "Snapshot: just now" : `Snapshot: ${ageMin}m ago`;
      const liveEligibleCount = pairs.filter((p) => p.over?.liveEligible || p.under?.liveEligible).length;
      const note = desk === "exchange"
        ? "Peer-to-peer exchange limit orders move in seconds. Exact lines only; Kalshi priced off executable asks."
        : "Exact-line arbitrage pairs from the latest odds snapshot. Verify prices on-site before placing.";
      const hiddenCnt = state._arbHiddenPhantom || 0;
      const unvToggle = (desk === "exchange" && (hiddenCnt > 0 || state.arbShowUnverified))
        ? `<label class="chk" style="font-size:11.5px"><input type="checkbox" id="arbShowUnverified" ${state.arbShowUnverified ? "checked" : ""} /> Show &gt;8% unverified${hiddenCnt ? ` (${hiddenCnt})` : ""}</label>`
        : "";
      const verifyBtn = desk === "exchange"
        ? `<button type="button" class="arb-verify-btn" id="arbVerifyAll" ${state.arbVerifying ? "disabled" : ""} title="Fetch live executable asks from Polymarket public API">${state.arbVerifying ? "Checking live…" : (liveEligibleCount ? `Verify live (${liveEligibleCount})` : "Verify live")}</button>`
        : "";
      banner.innerHTML = `<div class="arb-banner-left">
        <span class="arb-fresh-pill ${ageCls}">${escapeHtml(ageLabel)}</span>
        <span class="arb-banner-note">${escapeHtml(note)}</span>
      </div>
      <div class="arb-banner-right">${unvToggle}${verifyBtn}</div>`;
    }

    const ageMin = dataAgeMinutes();
    const resolvePair = (p) => {
      const live = state.arbLiveCache?.[p._arbKey];
      const overPrice = live && live.overPrice != null ? live.overPrice : p.over.price;
      const underPrice = live && live.underPrice != null ? live.underPrice : p.under.price;
      const overCents = live && live.overCents != null ? live.overCents : p.over.cents;
      const underCents = live && live.underCents != null ? live.underCents : p.under.cents;
      const arbVal = live && live.arb != null ? live.arb : p.arb;
      const overStake = live && live.overStake != null ? live.overStake : p.overStake;
      const underStake = live && live.underStake != null ? live.underStake : p.underStake;
      const hasLiveCheck = !!(p.over?.liveEligible || p.under?.liveEligible);
      const isGone = live?.status === "gone" || arbVal <= 0;
      let statusHtml = "";
      if (live?.status === "checking") statusHtml = `<span class="arb-status-pill snap">Checking…</span>`;
      else if (live?.status === "live") statusHtml = `<span class="arb-status-pill live">Live ✓${live.liveCents != null ? ` ${live.liveCents}¢` : ""}</span>`;
      else if (live?.status === "moved") statusHtml = `<span class="arb-status-pill moved" title="Snapshot ${live.snapCents ?? "?"}¢ → Live ${live.liveCents ?? "?"}¢">Moved → ${live.liveCents}¢</span>`;
      else if (live?.status === "gone") statusHtml = `<span class="arb-status-pill gone" title="Arb no longer available at live Polymarket ask">${live.liveCents != null ? `Moved → ${live.liveCents}¢ · Gone` : (live.reason ? `Gone · ${escapeHtml(live.reason)}` : "Arb gone")}</span>`;
      else if (live?.status === "error") statusHtml = `<span class="arb-status-pill warn">Check failed</span>`;
      else if (arbVal > 5 || (desk === "exchange" && ageMin != null && ageMin > 20)) statusHtml = `<span class="arb-status-pill warn">Stale / Verify</span>`;
      else if (desk === "exchange") statusHtml = `<span class="arb-status-pill snap">Snapshot</span>`;
      return { live, overPrice, underPrice, overCents, underCents, arbVal, overStake, underStake, hasLiveCheck, isGone, statusHtml };
    };
    if (desk === "exchange") scheduleAutoVerifyArbs();

    $("count").textContent = `${pairs.length} ${deskName} arbs`;
    $("empty").style.display = pairs.length ? "none" : "block";
    $("empty").textContent = desk === "cross"
      ? "No DFS vs sportsbook arb at the same number. One side has to be PrizePicks, Underdog, Pick6, Dabble, or Betr, and the other a traditional book."
      : `No ${deskName} arbitrage pairs right now. Over and under have to be different books at the exact same line.`;
    $("headrow").innerHTML = `<th>Player</th><th>Stat</th><th>Line</th><th>Over</th><th>Under</th><th>Arb</th><th>$ on Over</th><th>$ on Under</th><th>Profit</th>`;
    $("tbody").innerHTML = pairs.slice(0, 100).map((p) => {
      const om = extraBookMeta(p.over.book);
      const um = extraBookMeta(p.under.book);
      const rv = resolvePair(p);
      const overDol = +(stake * rv.overStake / 100).toFixed(2);
      const underDol = +(stake * rv.underStake / 100).toFixed(2);
      const profit = +(stake * rv.arbVal / 100).toFixed(2);
      const arbCls = rv.arbVal > 0 ? "pct good" : "pct bad";
      const overActs = exchangeLegActionsHtml(p, p.over.book, "Over", rv.overPrice, p.over);
      const underActs = exchangeLegActionsHtml(p, p.under.book, "Under", rv.underPrice, p.under);
      const chkBtn = rv.hasLiveCheck
        ? `<button type="button" class="ex-mini-btn live-chk" data-arb-verify="${escapeHtml(p._arbKey)}" title="Verify live Polymarket ask">Check live</button>`
        : "";
      return `<tr class="${rv.isGone ? "arb-gone" : ""}">
        <td><div class="player-row">${headshotTag(p.headshot)}<button type="button" class="player-btn" data-player="${escapeHtml(p.player)}" data-eid="${escapeHtml(p.event_id || "")}" data-market="${escapeHtml(p.market || "")}" data-side="Over">${escapeHtml(p.player)}${posTag(p)}</button></div>
          <div class="game"><span class="sport-tag ${escapeHtml(String(p.sport || "").toLowerCase())}">${escapeHtml(p.sport || "")}</span> ${escapeHtml(matchup(p))}</div></td>
        <td>${escapeHtml(p.stat)}</td>
        <td class="line-num">${p.line ?? ""}</td>
        <td><div class="arb-leg-cell"><div class="arb-leg-top">${om ? bookMark(om, "sm") : ""} <b>${american(rv.overPrice)}</b>${exchangeCentsHtml(p.over.book, rv.overPrice, rv.overCents)}</div>${overActs ? `<div class="arb-leg-actions">${overActs}</div>` : ""}</div></td>
        <td><div class="arb-leg-cell"><div class="arb-leg-top">${um ? bookMark(um, "sm") : ""} <b>${american(rv.underPrice)}</b>${exchangeCentsHtml(p.under.book, rv.underPrice, rv.underCents)}</div>${underActs ? `<div class="arb-leg-actions">${underActs}</div>` : ""}</div></td>
        <td><span class="${arbCls}">${rv.arbVal}%</span>${rv.statusHtml}${chkBtn ? `<div style="margin-top:3px">${chkBtn}</div>` : ""}</td>
        <td class="arb-stake-td">$${overDol.toFixed(2)}</td>
        <td class="arb-stake-td">$${underDol.toFixed(2)}</td>
        <td><span class="${arbCls}">${profit >= 0 ? "+$" + profit.toFixed(2) : "-$" + Math.abs(profit).toFixed(2)}</span></td>
      </tr>`;
    }).join("");
    if (effectiveLayout() === "cards") {
      const grid = $("cardGrid");
      if (grid) {
        grid.innerHTML = pairs.length
          ? pairs.slice(0, 80).map((p) => {
              const om = extraBookMeta(p.over.book);
              const um = extraBookMeta(p.under.book);
              const rv = resolvePair(p);
              const overDol = +(stake * rv.overStake / 100).toFixed(2);
              const underDol = +(stake * rv.underStake / 100).toFixed(2);
              const profit = +(stake * rv.arbVal / 100).toFixed(2);
              const arbCls = rv.arbVal > 0 ? "pct good" : "pct bad";
              const overActs = exchangeLegActionsHtml(p, p.over.book, "Over", rv.overPrice, p.over);
              const underActs = exchangeLegActionsHtml(p, p.under.book, "Under", rv.underPrice, p.under);
              const chkBtn = rv.hasLiveCheck
                ? `<button type="button" class="ex-mini-btn live-chk" data-arb-verify="${escapeHtml(p._arbKey)}">Check live</button>`
                : "";
              return `<article class="pcard ${rv.arbVal > 0 ? "up" : "down"}${rv.isGone ? " arb-gone" : ""}">
                <div class="pcard-top">
                  ${headshotTag(p.headshot)}
                  <div class="pcard-id">
                    <div class="pcard-name"><button type="button" class="player-btn" data-player="${escapeHtml(p.player)}" data-eid="${escapeHtml(p.event_id || "")}" data-market="${escapeHtml(p.market || "")}" data-side="Over" data-line="${escapeHtml(String(p.line ?? ""))}">${escapeHtml(p.player)}</button>${posTag(p)}</div>
                    <div class="pcard-sub"><span class="sport-tag ${escapeHtml(String(p.sport || "").toLowerCase())}">${escapeHtml(p.sport || "")}</span>${escapeHtml(matchup(p))}</div>
                  </div>
                </div>
                <button type="button" class="pcard-hero" data-player="${escapeHtml(p.player)}" data-eid="${escapeHtml(p.event_id || "")}" data-market="${escapeHtml(p.market || "")}" data-side="Over" data-line="${escapeHtml(String(p.line ?? ""))}">
                  <div class="pcard-play"><div><div class="pcard-num">${p.line ?? "—"}</div><div class="pcard-stat">${escapeHtml(p.stat || "")}</div></div></div>
                  <div class="pcard-score"><b class="${arbCls}">${rv.arbVal}%</b><span>${profit >= 0 ? "+$" + profit.toFixed(2) : "-$" + Math.abs(profit).toFixed(2)} on $${stake}</span></div>
                </button>
                ${(rv.statusHtml || chkBtn) ? `<div style="display:flex;align-items:center;gap:6px;margin:4px 0 6px;flex-wrap:wrap">${rv.statusHtml}${chkBtn}</div>` : ""}
                <div class="pcard-legs">
                  <div class="pcard-leg">
                    <span class="pcard-leg-l">${sideTag("Over")} ${om ? bookMark(om, "sm") + " " + escapeHtml(om.name) : escapeHtml(p.over.book)}</span>
                    <span class="pcard-leg-r"><b>${american(rv.overPrice)}</b>${exchangeCentsHtml(p.over.book, rv.overPrice, rv.overCents)}<span class="arb-leg-stake">Bet $${overDol.toFixed(2)}</span>${overActs}</span>
                  </div>
                  <div class="pcard-leg">
                    <span class="pcard-leg-l">${sideTag("Under")} ${um ? bookMark(um, "sm") + " " + escapeHtml(um.name) : escapeHtml(p.under.book)}</span>
                    <span class="pcard-leg-r"><b>${american(rv.underPrice)}</b>${exchangeCentsHtml(p.under.book, rv.underPrice, rv.underCents)}<span class="arb-leg-stake">Bet $${underDol.toFixed(2)}</span>${underActs}</span>
                  </div>
                </div>
              </article>`;
            }).join("")
          : `<div class="empty">${escapeHtml($("empty").textContent)}</div>`;
        syncMobileCardDeck();
      }
    }
    return;
  }

  if (state.view === "middles") {
    const hits = middleBoard(all);
    $("count").textContent = `${hits.length} middles · Standard lines only. Fantasy compares every UD line to the standard PrizePicks line. Green side is the bigger edge.`;
    $("empty").style.display = hits.length ? "none" : "block";
    $("empty").textContent = "No gaps of 1 or more. Non-fantasy needs near-even standard lines. Fantasy compares every Underdog line to the standard PrizePicks line.";
    $("headrow").innerHTML = `<th>Player</th><th>Stat</th><th>Gap</th><th>Over · lower line</th><th>Under · higher line</th><th>Better edge</th>`;
    const leg = (m, which) => {
      const offer = which === "over" ? m.low : m.high;
      const row = which === "over" ? (m.overRow || offer.rows[0]) : (m.underRow || offer.rows[0]);
      const side = which === "over" ? "Over" : "Under";
      const edge = which === "over" ? m.overEdge : m.underEdge;
      const meta = extraBookMeta(offer.book);
      const hot = m.better === which;
      const betLine = offer.converted ? offer.raw : offer.line;
      const pick = pickFromRow(
        { ...row, side, line: betLine, player: m.sample.player, stat: m.sample.stat, sport: m.sample.sport, game: m.sample.game, commence_time: m.sample.commence_time, headshot: m.sample.headshot },
        { bookKey: offer.book, line: betLine, price: offer.book === "prizepicks" ? -117 : (row?.dfs?.[offer.book]?.price ?? null) }
      );
      const note = offer.converted
        ? `<div class="line-note">raw ${offer.raw}${offer.recs != null ? ` · ${offer.recs} rec` : ""}</div>`
        : (offer.missing ? `<div class="line-note">no rec avg, raw UD</div>` : "");
      return `<td class="${hot ? "best-pay" : ""}">
        <div>${meta ? bookMark(meta, "sm") + " " : ""}<button type="button" class="player-btn line-link" data-player="${escapeHtml(m.sample.player)}" data-eid="${escapeHtml(row?.event_id || m.sample.event_id || "")}" data-market="${escapeHtml(m.sample.stat || row?.stat || row?.market || "")}" data-side="${escapeHtml(side)}" data-line="${offer.line ?? ""}" data-book="${escapeHtml(offer.book || "")}">${escapeHtml(meta?.name || offer.book)} <b>${offer.line}</b></button>${offer.converted ? ` <span class="line-note">PP</span>` : ""}</div>
        ${note}
        <div class="${edge == null ? "muted" : edge >= 0 ? "pct good" : "pct bad"}">${edge == null ? "No hit %" : (edge > 0 ? "+" : "") + edge.toFixed(1)}</div>
        ${likeButton(pick, "row")}
      </td>`;
    };
    $("tbody").innerHTML = hits.slice(0, 150).map((m) => {
      const edgeTxt = (n) => n == null ? "—" : (n > 0 ? "+" : "") + n.toFixed(1);
      const betterTxt = m.better === "over"
        ? `Over ${edgeTxt(m.overEdge)}`
        : m.better === "under"
          ? `Under ${edgeTxt(m.underEdge)}`
          : m.better === "tie" ? "Even" : "—";
      const openWhich = m.better === "under" ? "under" : "over";
      const openOffer = openWhich === "over" ? m.low : m.high;
      const openSide = openWhich === "over" ? "Over" : "Under";
      const openRows = (openOffer.rows || []).filter((r) => r.side === openSide || r.side === (openSide === "Over" ? "Yes" : "No"));
      const openRow = (openRows.length ? openRows : (openOffer.rows || []))[0] || m.sample;
      return `<tr>
        <td><div class="player-row">${headshotTag(m.sample.headshot)}<button type="button" class="player-btn" data-player="${escapeHtml(m.sample.player)}" data-eid="${escapeHtml(openRow.event_id || m.sample.event_id || "")}" data-market="${escapeHtml(m.sample.stat || openRow.stat || openRow.market || "")}" data-side="${escapeHtml(openSide)}" data-line="${openOffer.line ?? ""}" data-book="${escapeHtml(openOffer.book || "")}">${escapeHtml(m.sample.player)}${posTag(m.sample)}</button></div>
          <div class="game"><span class="sport-tag ${escapeHtml(String(m.sample.sport || "").toLowerCase())}">${escapeHtml(m.sample.sport || "")}</span> ${escapeHtml(matchup(m.sample))}</div></td>
        <td>${escapeHtml(m.sample.stat)}</td>
        <td><b>${m.gap}</b><div class="line-note">${m.low.line} to ${m.high.line}</div></td>
        ${leg(m, "over")}
        ${leg(m, "under")}
        <td><span class="${m.better && m.better !== "tie" ? "pct good" : "muted"}">${betterTxt}</span></td>
      </tr>`;
    }).join("");
    if (effectiveLayout() === "cards") {
      const grid = $("cardGrid");
      if (grid) {
        const edgeTxt = (n) => n == null ? "—" : (n > 0 ? "+" : "") + n.toFixed(1);
        grid.innerHTML = hits.length
          ? hits.slice(0, 80).map((m) => {
              const om = extraBookMeta(m.low.book);
              const um = extraBookMeta(m.high.book);
              const openWhich = m.better === "under" ? "under" : "over";
              const openOffer = openWhich === "over" ? m.low : m.high;
              const openSide = openWhich === "over" ? "Over" : "Under";
              const openRows = (openOffer.rows || []).filter((r) => r.side === openSide || r.side === (openSide === "Over" ? "Yes" : "No"));
              const openRow = (openRows.length ? openRows : (openOffer.rows || []))[0] || m.sample;
              const betterEdge = m.better === "over" ? m.overEdge : m.better === "under" ? m.underEdge : null;
              return `<article class="pcard ${betterEdge != null && betterEdge >= 0 ? "up" : ""}">
                <div class="pcard-top">
                  ${headshotTag(m.sample.headshot)}
                  <div class="pcard-id">
                    <div class="pcard-name"><button type="button" class="player-btn" data-player="${escapeHtml(m.sample.player)}" data-eid="${escapeHtml(openRow.event_id || m.sample.event_id || "")}" data-market="${escapeHtml(m.sample.stat || openRow.stat || openRow.market || "")}" data-side="${escapeHtml(openSide)}" data-line="${openOffer.line ?? ""}" data-book="${escapeHtml(openOffer.book || "")}">${escapeHtml(m.sample.player)}</button>${posTag(m.sample)}</div>
                    <div class="pcard-sub"><span class="sport-tag ${escapeHtml(String(m.sample.sport || "").toLowerCase())}">${escapeHtml(m.sample.sport || "")}</span>${escapeHtml(matchup(m.sample))}</div>
                  </div>
                </div>
                <button type="button" class="pcard-hero" data-player="${escapeHtml(m.sample.player)}" data-eid="${escapeHtml(openRow.event_id || m.sample.event_id || "")}" data-market="${escapeHtml(m.sample.stat || openRow.stat || openRow.market || "")}" data-side="${escapeHtml(openSide)}" data-line="${openOffer.line ?? ""}" data-book="${escapeHtml(openOffer.book || "")}">
                  <div class="pcard-play"><div><div class="pcard-num">${m.gap} gap</div><div class="pcard-stat">${escapeHtml(m.sample.stat || "")} · ${m.low.line} to ${m.high.line}</div></div></div>
                  <div class="pcard-score"><b class="${betterEdge != null && betterEdge >= 0 ? "pct good" : ""}">${edgeTxt(betterEdge)}</b><span>${m.better === "over" ? "Over edge" : m.better === "under" ? "Under edge" : "Middle"}</span></div>
                </button>
                <div class="pcard-legs">
                  <div class="pcard-leg">
                    <span class="pcard-leg-l">${sideTag("Over")} ${om ? bookMark(om, "sm") + " " + escapeHtml(om.name) : escapeHtml(m.low.book)}</span>
                    <span class="pcard-leg-r"><b>${m.low.line}</b><span>${edgeTxt(m.overEdge)}</span></span>
                  </div>
                  <div class="pcard-leg">
                    <span class="pcard-leg-l">${sideTag("Under")} ${um ? bookMark(um, "sm") + " " + escapeHtml(um.name) : escapeHtml(m.high.book)}</span>
                    <span class="pcard-leg-r"><b>${m.high.line}</b><span>${edgeTxt(m.underEdge)}</span></span>
                  </div>
                </div>
              </article>`;
            }).join("")
          : `<div class="empty">${escapeHtml($("empty").textContent)}</div>`;
        syncMobileCardDeck();
      }
    }
    return;
  }

  let filteredBoard = collapseOffers(applyFilters(all));
  if (signalFilterValue() !== "all") {
    const unique = new Map();
    filteredBoard.forEach((r) => {
      const found = boardSignal(r);
      if (!found) return;
      const key = sportOf(r) + "|" + gameKeyOf(r) + "|" + signalPlayKey(found.r, found.sig);
      if (!unique.has(key) || r === found.r) unique.set(key, r);
    });
    filteredBoard = [...unique.values()];
  }
  const rows = sortRows(filteredBoard);
  const cap = state.rowCap || 200;
  const view = rows.slice(0, cap);
  const soccerNote = state.sport === "all" && !state.boardCache?.soccer ? " · select Soccer for soccer slate" : "";
  $("count").textContent = (rows.length > cap ? `${cap} of ${rows.length.toLocaleString()} shown` : `${rows.length.toLocaleString()} shown`) + soccerNote;
  const moreBtn = $("showMore");
  if (moreBtn) {
    if (rows.length > cap && effectiveLayout() !== "cards") {
      moreBtn.style.display = "block";
      moreBtn.textContent = `Show more (${cap} of ${rows.length.toLocaleString()})`;
    } else {
      moreBtn.style.display = "none";
    }
  }

  if (!rows.length) {
    $("tbody").innerHTML = "";
    $("empty").style.display = "block";
    const emptyMsg = state.view === "pick6"
      ? "Pick6 has no lines on this slate yet."
      : state.view === "dabble"
        ? (all.some((r) => pickemQuote(r, "dabble"))
          ? "No Dabble line clears this min edge. Lower Min edge, or search a player."
          : "Dabble has no priced lines on this slate. Combo rows use dabble_au or dabble_us_dfs.")
        : state.view === "betr"
          ? (all.some((r) => pickemQuote(r, "betr"))
            ? "No Betr line clears this min edge. Lower Min edge, or search a player."
            : "Betr is not in this slate. The combo sheet needs bookmaker betr_au or betr_us_dfs. BetRight is a different book and is not used.")
          : state.view === "polymarket"
            ? "No Polymarket price that a traditional book also posts at that line."
            : state.view === "kalshi"
              ? "No Kalshi contract matched to a traditional book line."
              : "No rows match these filters.";
    const selectedSport = String($("sport")?.value || state.sport || "all").toUpperCase();
    const signalMessage = signalFilterValue() !== "all" && selectedSport !== "ALL" ? signalSportAvailability(selectedSport) : "";
    $("empty").textContent = signalMessage || emptyMsg;
    if (effectiveLayout() === "cards" && $("cardGrid")) {
      $("cardGrid").innerHTML = `<div class="empty">${escapeHtml(signalMessage || emptyMsg)}</div>`;
      syncMobileCardDeck();
    }
    return;
  }
  $("empty").style.display = "none";
  showSectionWraps();
  if (effectiveLayout() === "cards") {
    const grid = $("cardGrid");
    if (grid) {
      grid.innerHTML = playerCards(view);
      syncMobileCardDeck();
    }
    return;
  }
  syncSortIndicators();
  const cols = visibleBooks();
  $("tbody").innerHTML = view.map((r) => {
    const sideClass = r.side === "Over" || r.side === "Yes" ? "over" : (r.side === "Under" || r.side === "No" ? "under" : "");
    const lineTxt = displayLine(r);
    const edge = rowEdge(r);
    const boardSig = boardSignal(r);
    const sig = boardSig && boardSig.tier === "aligned" ? boardSig.sig : null;
    const kv = rowExchangeVol(r);
    const conf = confidenceCueHtml(r, { edge, sig, kv });
    return `
      <tr class="${sig ? "is-aligned" : ""}">
        <td>
          <div class="player-row">${headshotTag(r.headshot)}<button type="button" class="player-btn" data-player="${escapeHtml(r.player)}" data-eid="${escapeHtml(r.event_id || "")}" data-market="${escapeHtml(r.market || "")}" data-side="${escapeHtml(r.side)}" data-line="${escapeHtml(String(lineTxt ?? r.line ?? ""))}">${escapeHtml(r.player)}${posTag(r)}</button>${boardSignalBadge(r)}${venueIcon(r)}${weatherIcon(r)}${flagIcons(r)}</div>
          ${conf ? `<div class="aligned-row-meta">${conf}</div>` : ""}
          <div class="game"><span class="sport-tag ${escapeHtml(String(r.sport || "").toLowerCase())}">${escapeHtml(r.sport || "")}</span> ${escapeHtml(matchup(r))} · ${escapeHtml(fmtWhen(r.commence_time))}</div>
          <div class="script">${scriptLine(r)}${r.broadcasts ? ` · ${escapeHtml(r.broadcasts)}` : ""}</div>
        </td>
        <td>${escapeHtml(r.stat)}</td>
        <td class="line-cell"><div class="line-stack"><span class="tag ${sideClass}">${escapeHtml(r.side)}</span><div class="line-num">${lineTxt ?? "—"}</div>${movePillHtml(r)}${fantasyNote(r)}</div></td>
        <td>${tierBadge(r)}</td>
        <td><span class="${pctClass(hitPct(r))}">${hitPct(r) != null ? hitPct(r).toFixed(1) + "%" : "—"}</span></td>
        <td class="edge-cell ${edge >= 0 ? "" : "muted"}"><span class="${edgeClass(edge)}">${edge == null ? "—" : (edge > 0 ? "+" : "") + edge.toFixed(1)}</span>${edgeNote(r)}${r.dfs?.prizepicks ? `<button type="button" class="slip-add" data-eid="${escapeHtml(r.event_id || "")}" data-player="${escapeHtml(r.player)}" data-stat="${escapeHtml(r.stat)}" data-line="${r.line ?? ""}" data-side="${escapeHtml(r.side)}">+ slip</button>` : ""}${likeButton(pickFromRow(r, viewOffer(r)), "row")}</td>
        <td class="vol-cell">${kv ? volBadgeHtml(kv.dollar, { pct: kv.vol_pct, source: kv.source, kalshi: kv.kalshi, polymarket: kv.polymarket }) : `<span class="muted">—</span>`}</td>
        ${bestCell(r)}
        ${cols.map((b) => bookCell(r, b.key)).join("")}
      </tr>`;
  }).join("");
}

function readMobilePicksMode() {
  try { return localStorage.getItem("ev_mobile_picks_view") === "cards" ? "swipe" : "list"; }
  catch (_) { return "list"; }
}

function isMobilePicksList() {
  return isMobileViewport() && state.mobileCardMode === "list";
}

function isMobileViewport() {
  return window.innerWidth <= 800;
}

function effectiveLayout() {
  return isMobileViewport() ? "cards" : state.layout;
}

function setLayout(mode) {
  state.layout = mode === "cards" ? "cards" : "table";
  localStorage.setItem("ev_layout", state.layout);
  document.querySelectorAll(".layout-btn").forEach((b) => b.classList.toggle("on", b.dataset.layout === state.layout));
  showSectionWraps();
}

function currentBoardSignature() {
  return [
    state.view,
    state.sport,
    $("team")?.value || "",
    $("game")?.value || "",
    $("stat")?.value || "",
    $("side")?.value || "",
    $("tier")?.value || "",
    $("picks")?.value || "",
    $("when")?.value || "",
    $("minPct")?.value || "",
    ($("q")?.value || "").trim().toLowerCase(),
    state.arbDesk || "",
    signalFilterValue(),
  ].join("|");
}

function syncMobileCardDeck(animDir) {
  const grid = $("cardGrid");
  const bar = $("mobileCardBar");
  const nav = $("mobileCardNav");
  if (!grid) return;

  const mobile = isMobileViewport() && state.section === "props" && effectiveLayout() === "cards";
  if (mobile && state.mobileCardMode === "list") grid.classList.add("mpicks-list");
  else if (grid.classList.contains("mpicks-list")) grid.classList.remove("mpicks-list");
  const cards = [...grid.querySelectorAll(":scope > .pcard")];
  if (mobile && state.mobileCardMode === "list" && ["arb", "middles"].includes(state.view)) {
    cards.forEach((c) => c.classList.add("mpick-pair"));
  }
  const total = cards.length;

  const sig = currentBoardSignature();
  if (sig !== state.mobileBoardSig) {
    state.mobileBoardSig = sig;
    state.mobileCardIdx = 0;
  }
  if (state.mobileCardIdx >= total) state.mobileCardIdx = Math.max(0, total - 1);
  if (state.mobileCardIdx < 0) state.mobileCardIdx = 0;

  if (!mobile || total === 0) {
    grid.classList.remove("swipe-mode", "has-next");
    cards.forEach((c) => {
      c.classList.remove("swipe-hidden", "swipe-active", "swipe-in-next", "swipe-in-prev");
      c.style.transform = "";
      c.style.opacity = "";
      c.style.transition = "";
    });
    if (bar) bar.hidden = true;
    if (nav) nav.hidden = true;
    if (state.section === "props" && effectiveLayout() === "cards") grid.style.display = "grid";
    return;
  }

  const swipe = state.mobileCardMode === "swipe";
  if (bar) bar.hidden = false;
  document.querySelectorAll(".mcard-mode-btn").forEach((b) => {
    const on = b.dataset.mcardMode === state.mobileCardMode;
    b.classList.toggle("on", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
  });

  const pos = $("mobileCardPos");
  if (pos) {
    pos.innerHTML = swipe
      ? `<b>#${state.mobileCardIdx + 1}</b> of ${total}`
      : `<b>${total}</b> pick${total === 1 ? "" : "s"}`;
  }

  if (!swipe) {
    grid.classList.remove("swipe-mode", "has-next");
    grid.style.display = "grid";
    cards.forEach((c) => {
      c.classList.remove("swipe-hidden", "swipe-active", "swipe-in-next", "swipe-in-prev");
      c.style.transform = "";
      c.style.opacity = "";
      c.style.transition = "";
    });
    if (nav) nav.hidden = true;
    return;
  }

  grid.classList.add("swipe-mode");
  grid.classList.toggle("has-next", state.mobileCardIdx < total - 1);
  grid.style.display = "block";

  cards.forEach((c, i) => {
    const active = i === state.mobileCardIdx;
    c.classList.toggle("swipe-active", active);
    c.classList.toggle("swipe-hidden", !active);
    c.classList.remove("swipe-in-next", "swipe-in-prev");
    c.style.transform = "";
    c.style.opacity = "";
    c.style.transition = "";
    if (active && animDir) {
      void c.offsetWidth;
      c.classList.add(animDir > 0 ? "swipe-in-next" : "swipe-in-prev");
    }
  });

  if (nav) nav.hidden = false;
  const counter = $("mcardCounter");
  if (counter) counter.textContent = `${state.mobileCardIdx + 1} / ${total}`;
  const prevBtn = $("mcardPrev");
  const nextBtn = $("mcardNext");
  if (prevBtn) prevBtn.disabled = state.mobileCardIdx <= 0;
  if (nextBtn) nextBtn.disabled = state.mobileCardIdx >= total - 1;
}

function setMobileCardMode(mode) {
  state.mobileCardMode = mode === "list" ? "list" : "swipe";
  try { localStorage.setItem("ev_mobile_picks_view", state.mobileCardMode === "list" ? "list" : "cards"); } catch (_) {}
  if (isMobileViewport() && state.section === "props") render();
  else syncMobileCardDeck();
}

function mobilePickHtml(top, opts = {}) {
  const offer = opts.offer || viewOffer(top);
  let shown = offer;
  if (!opts.offer && offer.bookKey === "board") {
    const best = top.best;
    if (best && best.book) {
      shown = { bookKey: canonBook(best.book), line: best.line ?? top.line, price: best.price };
    } else {
      const bb = bestBookEdge(top);
      if (bb) shown = { bookKey: canonBook(bb.book), line: top.line, price: bb.price };
    }
  }
  const key = shown.bookKey && shown.bookKey !== "board" ? canonBook(shown.bookKey) : "";
  const meta = key ? (BOOK_BY_KEY[key] || extraBookMeta(key)) : null;
  const e = opts.edge !== undefined ? opts.edge : rowEdge(top);
  const line = opts.offer ? (top.line ?? "—") : (displayLine(top) ?? "—");
  const h = opts.fair !== undefined ? opts.fair : hitPct(top);
  const attrs = `data-player="${escapeHtml(top.player)}" data-eid="${escapeHtml(top.event_id || "")}" data-market="${escapeHtml(top.market || "")}" data-side="${escapeHtml(top.side)}" data-line="${escapeHtml(String(line === "—" ? (top.line ?? "") : line))}"` + (opts.offer ? ` data-book="${escapeHtml(offer.bookKey || "")}"` : "");
  let price = shown.price != null && shown.price !== "" ? american(shown.price) : "";
  if (key === "kalshi" && !opts.offer) {
    const k = kalshiOffer(top);
    if (k?.cents != null) price = k.cents + "¢";
  }
  const shownLine = shown.line;
  const differentLine = key && shown !== offer && shownLine != null && Number.isFinite(Number(shownLine)) && Number.isFinite(Number(line)) && Number(shownLine) !== Number(line);
  const book = key
    ? `<span class="mpick-book" title="${escapeHtml(meta?.name || key)}">${meta ? bookMark(meta, "sm") : "<span>" + escapeHtml(key) + "</span>"}<b>${escapeHtml(price || meta?.label || key)}</b>${differentLine ? "<small>@ " + escapeHtml(String(shownLine)) + "</small>" : ""}</span>`
    : '<span class="mpick-book muted">—</span>';
  let otherSignalHtml = "";
  if (opts.playerRows && !boardSignal(top)) {
    const others = [];
    const seen = new Set();
    for (const r of opts.playerRows.slice(1)) {
      const found = boardSignal(r);
      if (!found) continue;
      const k = sportOf(r) + "|" + gameKeyOf(r) + "|" + signalPlayKey(found.r, found.sig);
      if (seen.has(k)) continue;
      seen.add(k);
      others.push({ r, found });
    }
    others.sort((a, b) => (a.found.tier === "aligned" ? 0 : 1) - (b.found.tier === "aligned" ? 0 : 1));
    if (others.length) {
      const { r, found } = others[0];
      const otherLine = displayLine(r) ?? r.line ?? "";
      const otherAttrs = `data-player="${escapeHtml(r.player)}" data-eid="${escapeHtml(r.event_id || "")}" data-market="${escapeHtml(r.market || "")}" data-side="${escapeHtml(r.side)}" data-line="${escapeHtml(String(otherLine))}"`;
      otherSignalHtml = `<button type="button" class="player-btn mpick-other-signal" ${otherAttrs}>${boardSignalBadge(r)}<span>Also: ${escapeHtml(found.sig.side)} ${escapeHtml(String(found.sig.line))} ${escapeHtml(r.stat)}${others.length > 1 ? " (+" + (others.length - 1) + ")" : ""}</span></button>`;
    }
  }
  const slip = top.dfs?.prizepicks
    ? `<button type="button" class="slip-add" aria-label="Add ${escapeHtml(top.player)} to slip" title="Add to slip" data-eid="${escapeHtml(top.event_id || "")}" data-player="${escapeHtml(top.player)}" data-stat="${escapeHtml(top.stat)}" data-line="${top.line ?? ""}" data-side="${escapeHtml(top.side)}">+ slip</button>`
    : "";
  const tone = e == null ? "" : e >= 0 ? "up" : "down";
  return `<article class="pcard mpick ${tone}">
    <button type="button" class="mpick-head" ${attrs} aria-label="Open ${escapeHtml(top.player)}">${headshotTag(top.headshot)}</button>
    <div class="mpick-main">
      <div class="mpick-first"><button type="button" class="player-btn mpick-name" ${attrs} title="${escapeHtml(top.player)} · ${escapeHtml(matchup(top) || "")} · ${escapeHtml(fmtWhen(top.commence_time))}">${escapeHtml(top.player)}</button>${boardSignalBadge(top)}${book}</div>
      <button type="button" class="mpick-play" ${attrs}>${sideTag(top.side)}<b>${escapeHtml(String(line))}</b>${movePillHtml(top, shown.price, { compact: true })}<span class="mpick-stat">${escapeHtml(top.stat || "")}</span></button>
      ${otherSignalHtml}
    </div>
    <div class="mpick-score" title="${escapeHtml(SHARP_FAIR_TOOLTIP)}"><b class="${edgeClass(e)}">${e == null ? "—" : (e > 0 ? "+" : "") + Number(e).toFixed(1)}</b><small>${h != null ? Number(h).toFixed(1) + "% " + (opts.fair !== undefined ? "fair" : "hit") : "—"}</small></div>
    <div class="mpick-actions">${slip}<span title="Save to My Bets">${likeButton(pickFromRow(top, offer), "cell")}</span></div>
  </article>`;
}

function stepMobileCard(delta) {
  const grid = $("cardGrid");
  if (!grid) return;
  const total = grid.querySelectorAll(":scope > .pcard").length;
  if (!total) return;
  const next = Math.max(0, Math.min(total - 1, state.mobileCardIdx + delta));
  if (next === state.mobileCardIdx) return;
  state.mobileCardIdx = next;
  syncMobileCardDeck(delta > 0 ? 1 : -1);
}

function playerCards(rows) {
  const groups = new Map();
  rows.forEach((r) => {
    const key = nameKey(r.player);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(r);
  });
  const byVol = state.sortKey === "kalshi_vol";
  const cards = [...groups.values()].map((list) => {
    if (byVol) {
      list.sort((a, b) => (rowExchangeVol(b)?.dollar ?? -1) - (rowExchangeVol(a)?.dollar ?? -1) || (rowEdge(b) ?? -99) - (rowEdge(a) ?? -99));
    } else {
      list.sort((a, b) => (rowEdge(b) ?? -99) - (rowEdge(a) ?? -99));
    }
    return { best: rowEdge(list[0]), vol: rowExchangeVol(list[0])?.dollar ?? -1, list };
  }).sort((a, b) => byVol
    ? (b.vol - a.vol) || ((b.best ?? -99) - (a.best ?? -99))
    : (b.best ?? -99) - (a.best ?? -99));
  syncSortIndicators();
  if (isMobilePicksList() && signalFilterValue() !== "all") return rows.slice(0, Math.max(80, state.rowCap || 0)).map((r) => mobilePickHtml(r)).join("");
  if (isMobilePicksList()) return cards.slice(0, 80).map(({ list }) => mobilePickHtml(list[0], { playerRows: list })).join("");
  return cards.slice(0, 80).map(({ list }) => {
    const top = list[0];
    const topEdge = rowEdge(top);
    const topBoardSig = boardSignal(top);
    const topSig = topBoardSig && topBoardSig.tier === "aligned" ? topBoardSig.sig : null;
    const topKv = rowExchangeVol(top);
    const topConf = confidenceCueHtml(top, { edge: topEdge, sig: topSig, kv: topKv });
    const tone = topEdge == null ? "" : topEdge >= 0 ? "up" : "down";
    const hero = `<button type="button" class="pcard-hero" data-player="${escapeHtml(top.player)}" data-eid="${escapeHtml(top.event_id || "")}" data-market="${escapeHtml(top.market || "")}" data-side="${escapeHtml(top.side)}" data-line="${escapeHtml(String(displayLine(top) ?? top.line ?? ""))}">
        <div class="pcard-play">${sideTag(top.side)}<div><div class="pcard-num">${displayLine(top) ?? "—"}</div><div class="pcard-stat">${escapeHtml(top.stat || "")}</div></div></div>
        <div class="pcard-score">
          <b class="${edgeClass(topEdge)}">${topEdge == null ? "—" : (topEdge > 0 ? "+" : "") + topEdge.toFixed(1)}</b>
          <span>${hitPct(top) != null ? hitPct(top).toFixed(1) + "% to hit" : ""}</span>
        </div>
      </button>
      <div class="pcard-actions">
        ${top.dfs?.prizepicks ? `<button type="button" class="slip-add" data-eid="${escapeHtml(top.event_id || "")}" data-player="${escapeHtml(top.player)}" data-stat="${escapeHtml(top.stat)}" data-line="${top.line ?? ""}" data-side="${escapeHtml(top.side)}">+ slip</button>` : ""}
        ${likeButton(pickFromRow(top, viewOffer(top)), "cell")}
      </div>`;
    const lines = list.slice(1, 6).map((r) => {
      const edge = rowEdge(r);
      const rBoardSig = boardSignal(r);
      return `<div class="pline" data-player="${escapeHtml(r.player)}" data-eid="${escapeHtml(r.event_id || "")}" data-market="${escapeHtml(r.market || "")}" data-side="${escapeHtml(r.side)}" data-line="${escapeHtml(String(displayLine(r) ?? r.line ?? ""))}">
        <div class="pline-main">${sideTag(r.side)} <span class="pline-stat">${escapeHtml(r.stat || "")}</span> <span class="line-num">${displayLine(r) ?? "—"}</span>${rBoardSig ? boardSignalBadge(r) : ""}</div>
        <div class="pline-edge ${edgeClass(edge)}">${edge == null ? "—" : (edge > 0 ? "+" : "") + edge.toFixed(1)}<small>${hitPct(r) != null ? hitPct(r).toFixed(1) + "%" : ""}</small></div>
      </div>`;
    }).join("");
    const more = list.length > 6 ? `<div class="pcard-more">${list.length - 6} more line${list.length - 6 === 1 ? "" : "s"}</div>` : "";
    return `<article class="pcard ${tone}${topSig ? " is-aligned" : ""}">
      <div class="pcard-top">
        ${headshotTag(top.headshot)}
        <div class="pcard-id">
          <div class="pcard-name"><button type="button" class="player-btn" data-player="${escapeHtml(top.player)}" data-eid="${escapeHtml(top.event_id || "")}" data-market="${escapeHtml(top.market || "")}" data-side="${escapeHtml(top.side)}" data-line="${escapeHtml(String(displayLine(top) ?? top.line ?? ""))}">${escapeHtml(top.player)}</button>${posTag(top)}${boardSignalBadge(top)}${flagIcons(top)}</div>
          <div class="pcard-sub"><span class="sport-tag ${escapeHtml(String(top.sport || "").toLowerCase())}">${escapeHtml(top.sport || "")}</span>${escapeHtml(matchup(top))} · ${escapeHtml(fmtWhen(top.commence_time))}</div>
        </div>
      </div>
      ${(() => { const mv = movePillHtml(top); return (topSig || topKv || topConf || mv) ? `<div class="pcard-aligned">${topSig ? alignedBadgeHtml(topSig) : ""}${mv}${topKv ? volBadgeHtml(topKv.dollar, { pct: topKv.vol_pct, source: topKv.source, kalshi: topKv.kalshi, polymarket: topKv.polymarket }) : ""}${topConf}</div>` : ""; })()}
      ${hero}
      ${lines ? `<div class="pcard-lines">${lines}</div>` : ""}
      ${more}
    </article>`;
  }).join("");
}

document.querySelectorAll(".layout-btn").forEach((b) => b.classList.toggle("on", b.dataset.layout === effectiveLayout()));
document.querySelectorAll(".layout-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = btn.dataset.layout === "cards" ? "cards" : "table";
    paintThen(mode === "cards" ? "Building player cards…" : "Building the table…", () => {
      setLayout(mode);
      render();
    });
  });
});
function handleBoardActionClick(e) {
  const add = e.target.closest(".slip-add");
  if (add) {
    const all = state.data?.props || [];
    const player = add.dataset.player;
    const side = add.dataset.side;
    const stat = add.dataset.stat || "";
    const line = String(add.dataset.line ?? "");
    const eid = add.dataset.eid || "";
    const row = all.find((r) => r.player === player && r.side === side && String(r.stat) === stat && String(r.line ?? "") === line && (!eid || r.event_id === eid))
      || all.find((r) => r.player === player && r.side === side && String(r.stat) === stat && String(r.line ?? "") === line);
    if (row) addToSlip(row);
    else toast("Could not find that prop");
    return true;
  }
  const liked = e.target.closest("[data-pick]");
  if (liked) {
    try { togglePick(JSON.parse(decodeURIComponent(liked.getAttribute("data-pick")))); } catch (_) {}
    return true;
  }
  return false;
}
let mobileJustSwiped = false;
(function initMobileCardSwipe() {
  const grid = $("cardGrid");
  if (!grid) return;
  let startX = 0, startY = 0, startTime = 0, dx = 0, locked = null, activeCard = null;

  grid.addEventListener("touchstart", (e) => {
    if (!isMobileViewport() || state.mobileCardMode !== "swipe" || state.section !== "props") return;
    if (e.touches.length !== 1) return;
    activeCard = grid.querySelector(":scope > .pcard.swipe-active");
    if (!activeCard) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    startTime = Date.now();
    dx = 0;
    locked = null;
  }, { passive: true });

  grid.addEventListener("touchmove", (e) => {
    if (!activeCard || e.touches.length !== 1) return;
    const rawDx = e.touches[0].clientX - startX;
    const rawDy = e.touches[0].clientY - startY;
    if (!locked) {
      if (Math.abs(rawDx) > 10 && Math.abs(rawDx) > Math.abs(rawDy)) {
        locked = "x";
      } else if (Math.abs(rawDy) > 10 && Math.abs(rawDy) >= Math.abs(rawDx)) {
        locked = "y";
        activeCard = null;
        return;
      } else {
        return;
      }
    }
    if (locked === "x") {
      e.preventDefault();
      const total = grid.querySelectorAll(":scope > .pcard").length;
      const atStart = state.mobileCardIdx <= 0 && rawDx > 0;
      const atEnd = state.mobileCardIdx >= total - 1 && rawDx < 0;
      dx = (atStart || atEnd) ? rawDx * 0.28 : rawDx;
      activeCard.style.transition = "none";
      activeCard.style.transform = `translateX(${dx}px) rotate(${(dx / 380) * 2.2}deg)`;
      activeCard.style.opacity = String(Math.max(0.72, 1 - Math.abs(dx) / 550));
    }
  }, { passive: false });

  const finishSwipe = () => {
    if (!activeCard) return;
    const card = activeCard;
    activeCard = null;
    if (locked !== "x") {
      locked = null;
      return;
    }
    locked = null;
    mobileJustSwiped = true;
    setTimeout(() => { mobileJustSwiped = false; }, 260);

    const total = grid.querySelectorAll(":scope > .pcard").length;
    const dt = Date.now() - startTime;
    const threshold = dt < 220 ? 30 : 50;
    if (dx < -threshold && state.mobileCardIdx < total - 1) {
      stepMobileCard(1);
    } else if (dx > threshold && state.mobileCardIdx > 0) {
      stepMobileCard(-1);
    } else {
      card.style.transition = "transform 0.22s ease, opacity 0.22s ease";
      card.style.transform = "translateX(0)";
      card.style.opacity = "1";
      setTimeout(() => {
        card.style.transition = "";
        card.style.transform = "";
        card.style.opacity = "";
      }, 230);
    }
    dx = 0;
  };

  grid.addEventListener("touchend", finishSwipe, { passive: true });
  grid.addEventListener("touchcancel", finishSwipe, { passive: true });
})();

document.querySelectorAll(".mcard-mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => setMobileCardMode(btn.dataset.mcardMode));
});
$("mcardPrev")?.addEventListener("click", () => stepMobileCard(-1));
$("mcardNext")?.addEventListener("click", () => stepMobileCard(1));

$("cardGrid")?.addEventListener("click", (e) => {
  if (mobileJustSwiped) return;
  if (handleBoardActionClick(e)) return;
  const line = e.target.closest(".pline, .player-btn, .pcard-hero, .mpick-head, .mpick-play");
  if (!line?.dataset.player) return;
  capturePopupListFromEl(line);
  openPlayerPopup(line.dataset.player, line.dataset.eid || "", line.dataset.market || "", line.dataset.side || "", line.dataset.line || "", line.dataset.book || "");
});
$("booksToggle")?.addEventListener("click", () => {
  const bar = $("booksBar");
  if (!bar) return;
  const open = bar.classList.toggle("open");
  $("booksToggle").setAttribute("aria-expanded", open ? "true" : "false");
});
document.querySelectorAll(".tab[data-view]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.view = btn.dataset.view;
    if (btn.dataset.group) state.groupView[btn.dataset.group] = btn.dataset.view;
    if (state.section !== "props") {
      state.section = "props";
      if ($("section")) $("section").value = "props";
    }
    renderHead();
    render();
  });
});
document.querySelectorAll(".mgroup").forEach((btn) => {
  btn.addEventListener("click", () => {
    const group = btn.dataset.group;
    state.view = state.groupView[group] || MARKET_GROUPS[group][0];
    if (state.section !== "props") {
      state.section = "props";
      if ($("section")) $("section").value = "props";
    }
    renderHead();
    render();
  });
});
document.querySelectorAll(".tab[data-section]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.section = btn.dataset.section;
    if ($("section")) $("section").value = state.section;
    const panel = $("slipPanel");
    if (panel) panel.hidden = state.section !== "slip";
    render(true);
  });
});

document.addEventListener("click", (e) => {
  const vol = e.target.closest("#volPicks [data-vol]");
  if (!vol) return;
  state.volFilter = vol.dataset.vol;
  renderVolume();
});

document.addEventListener("click", (e) => {
  const vsrc = e.target.closest("#volSourcePicks [data-vsrc]");
  if (vsrc) {
    state.volSource = vsrc.dataset.vsrc || "all";
    renderVolume();
    return;
  }
  const cpBtn = e.target.closest(".copy-bet-btn");
  if (cpBtn) {
    e.preventDefault();
    e.stopPropagation();
    copyBetText(cpBtn.dataset.copy || "", cpBtn);
    return;
  }
  if (e.target.closest("#arbVerifyAll")) {
    e.preventDefault();
    verifyVisibleArbsLive();
    return;
  }
  const rowChk = e.target.closest("[data-arb-verify]");
  if (rowChk) {
    e.preventDefault();
    const key = rowChk.dataset.arbVerify;
    const pair = (state._lastArbPairs || []).find((p) => p._arbKey === key);
    if (pair) {
      verifyArbPairLive(pair).then(() => render());
      render();
    }
    return;
  }
});

document.addEventListener("change", (e) => {
  if (e.target && e.target.id === "arbShowUnverified") {
    state.arbShowUnverified = !!e.target.checked;
    render();
  }
});

$("bookPicks").addEventListener("click", (e) => {
  const btn = e.target.closest(".book-pick");
  if (!btn) return;
  const key = btn.dataset.book;
  if (state.booksOn.has(key)) {
    if (state.booksOn.size === 1) return;
    state.booksOn.delete(key);
  } else {
    state.booksOn.add(key);
  }
  renderBookPicks();
  renderHead();
  render();
});

$("booksReset").addEventListener("click", () => {
  state.booksOn = new Set(DEFAULT_ON);
  renderBookPicks();
  renderHead();
  render();
});

if ($("sport")) {
  $("sport").addEventListener("change", () => {
    state.sport = $("sport").value;
    loadData();
  });
}
if ($("section")) {
  $("section").addEventListener("change", () => {
    state.section = $("section").value;
    render();
  });
}
$("stackShape")?.addEventListener("change", render);
$("stacksBody")?.addEventListener("click", (e) => {
  const btn = e.target.closest(".player-btn");
  if (btn?.dataset.player) openPlayerPopup(btn.dataset.player, "", "", "");
});
let arbStakeTimer = null;
$("arbStake")?.addEventListener("input", () => {
  if (state.view !== "arb") return;
  clearTimeout(arbStakeTimer);
  arbStakeTimer = setTimeout(() => render(), 130);
});
$("sortSelect")?.addEventListener("change", () => {
  const key = $("sortSelect").value || "ev";
  state.sortKey = key;
  state.sortDir = (key === "player" || key === "stat") ? "asc" : "desc";
  render();
});
$("minBooks")?.addEventListener("change", () => {
  state.minBooks = !!$("minBooks").checked;
  render();
});
restoreSignalFilter();
$("signalFilter")?.addEventListener("change", () => {
  setSignalFilter($("signalFilter").value);
  state.rowCap = 200;
  render();
});
$("signalFilterInfo")?.addEventListener("click", () => {
  toast($("signalFilterInfo").title);
});
$("alignedOnly")?.addEventListener("change", () => {
  setSignalFilter($("alignedOnly").checked ? "aligned" : "all");
  state.rowCap = 200;
  render();
});
let qTimer = null;
["game", "stat", "side", "tier", "picks", "minPct", "when", "team"].forEach((id) => {
  $(id)?.addEventListener("change", () => {
    const run = () => {
      if (id === "when" || id === "team" || id === "game") {
        const all = state.data?.props || [];
        const sport = ($("sport")?.value || state.sport || "all").toLowerCase();
        const pool = sport === "all" ? all : all.filter((r) => String(r.sport || "").toLowerCase() === sport);
        fillGameAndTeam(pool);
        fillStats(pool);
      }
      render();
    };
    if (id === "when") {
      paintThen(`Loading ${whenLoadLabel()}…`, run);
      return;
    }
    run();
  });
});
let minPctTimer = null;
$("minPct")?.addEventListener("input", () => {
  clearTimeout(minPctTimer);
  minPctTimer = setTimeout(() => render(), 130);
});
$("q")?.addEventListener("input", () => {
  clearTimeout(qTimer);
  qTimer = setTimeout(() => render(), 130);
});
$("game")?.addEventListener("mousedown", (e) => {
  e.preventDefault();
  const drop = $("gameDrop");
  if (!drop) return;
  drop.hidden = !drop.hidden;
  if (!drop.hidden) {
    renderGameOpts();
    $("gameQ")?.focus();
  }
});
function renderGameOpts() {
  const sel = $("game");
  const box = $("gameOpts");
  if (!sel || !box) return;
  const q = ($("gameQ")?.value || "").trim().toLowerCase();
  const opts = [...sel.options].filter((o) => !q || o.textContent.toLowerCase().includes(q) || o.value.toLowerCase().includes(q));
  box.innerHTML = opts.map((o) => `<button type="button" class="game-opt${o.value === sel.value ? " on" : ""}" data-val="${escapeHtml(o.value)}">${escapeHtml(o.textContent)}</button>`).join("");
}
$("gameOpts")?.addEventListener("click", (e) => {
  const btn = e.target.closest(".game-opt");
  if (!btn) return;
  $("game").value = btn.dataset.val;
  $("gameDrop").hidden = true;
  $("gameQ").value = "";
  render();
});
$("gameQ")?.addEventListener("input", renderGameOpts);
document.addEventListener("click", (e) => {
  if (!e.target.closest("#gameCombo")) $("gameDrop").hidden = true;
});

function closePopup() {
  window.nbaPastBox?.reset();
  const el = $("popup");
  if (el) el.hidden = true;
}

function lastVsOppNote(games, focus) {
  const opp = upcomingOpp(focus);
  if (!opp || !games.length) return "";
  const hits = [...games].reverse().filter((g) => String(g.opp || "").toUpperCase() === String(opp).toUpperCase());
  if (!hits.length) return "";
  const g = hits[0];
  const v = logValue(g, focus.stat);
  if (v == null || focus.line == null) return `Last vs ${opp}: ${g.season} w${g.week}.`;
  const over = String(focus.side || "Over").toLowerCase() !== "under";
  const cash = over ? v > Number(focus.line) : v < Number(focus.line);
  const push = v === Number(focus.line);
  return `Last vs ${opp} (${g.season} w${g.week}): ${v} ${focus.stat}. That ${push ? "pushed" : cash ? "cashed" : "missed"} this ${focus.side} ${focus.line} number.`;
}

function bestPayoutKey(map, preferLine) {
  const entries = Object.entries(map || {}).filter(([, v]) => v && v.price != null);
  if (!entries.length) return "";
  const exact = preferLine != null && preferLine !== ""
    ? entries.filter(([, v]) => v.line != null && Number(v.line) === Number(preferLine))
    : [];
  const pool = exact.length ? exact : entries;
  pool.sort((a, b) => Number(b[1].price) - Number(a[1].price));
  return pool[0][0];
}

function bestOppositePrice(row) {
  if (!row) return null;
  let best = null;
  const scan = { ...(row.books || {}), ...(row.dfs || {}) };
  Object.entries(scan).forEach(([k, v]) => {
    if (v?.price == null) return;
    if (!best || Number(v.price) > Number(best.price)) best = { book: k, price: v.price, line: v.line };
  });
  return best;
}

function betSummary(focus, recs, oppRow) {
  const be = breakEven();
  const edge = rowEdge(focus);
  const lineShown = displayLine(focus) ?? focus.line;
  const lineN = Number(lineShown);
  const splits = splitStats(recs, focus.stat, Number.isFinite(lineN) ? lineN : focus.line, focus.side);
  const good = edge != null && edge >= 0;
  const thin = edge != null && edge >= 0 && edge < 1.5;
  const l5 = splits?.L5;
  const formHit = l5?.n >= 4 ? l5.hit : null;
  const recentCold = formHit != null && formHit < 50;
  const recentHot = formHit != null && formHit >= 50;
  const rawSide = String(focus.side || "Over").toLowerCase();
  const sideWord = rawSide === "under" || rawSide === "no" ? "under" : rawSide === "over" || rawSide === "yes" ? "over" : rawSide;
  const otherWord = sideWord === "under" ? "over" : "under";
  const fade = !good ? bestOppositePrice(oppRow) : null;
  const fadeMeta = fade ? BOOK_BY_KEY[fade.book] : null;
  const vs = lastVsOppNote(recs, focus);
  const shown = Number.isFinite(lineN) ? lineN : (lineShown ?? "");
  const avg = l5 ? Number(l5.avg) : NaN;
  const avgWord = Number.isFinite(avg) && Number.isFinite(lineN) ? (avg > lineN ? "above" : avg < lineN ? "below" : "right on") : "";
  const strongLean = !good && edge != null ? popupStrongLean(focus) : null;
  const kicker = strongLean ? "Lean" : edge == null ? "No sheet price" : !good ? "Weak" : recentCold ? "Mixed" : thin ? "Lean" : "Strong";
  const rows = [];
  rows.push(`<div class="sum-kicker${strongLean ? " strong-lean" : recentCold || !good ? " warn" : ""}">${kicker}</div>`);
  rows.push(`<p><b>The bet:</b> ${escapeHtml(focus.player)} ${escapeHtml(focus.side || "")} ${shown ?? ""} ${escapeHtml(focus.stat)} · ${escapeHtml(matchup(focus) || "this game")}.</p>`);
  const cash = hitPct(focus);
  if (cash != null) {
    const edgeTxt = edge == null ? "" : ` The edge is ${edge > 0 ? "+" : ""}${edge}.`;
    const screen = !good && recentHot && l5
      ? `The sheet has this at ${cash.toFixed(1)}%. He was still ${sideWord} ${shown} in ${l5.hits} of his last ${l5.n}.`
      : !good && recentCold && l5
        ? `The sheet has this at ${cash.toFixed(1)}%. Only ${l5.hits} of his last ${l5.n} were ${sideWord} ${shown}.`
        : thin
          ? `${cash.toFixed(1)}% to hit. That is only ${edge > 0 ? "+" : ""}${edge} from the ${be}% breakeven.`
          : `${cash.toFixed(1)}% to hit vs ${be}% needed on a ${pickSize()}-pick.${edgeTxt}`;
    rows.push(`<p><b>The number:</b> ${screen}</p>`);
  } else {
    rows.push(`<p><b>The number:</b> No hit rate on this line. The last 5 games are the read.</p>`);
  }
  if (l5?.n) {
    const place = avgWord ? `, which is ${avgWord} ${shown}` : "";
    rows.push(`<p><b>Last 5 games:</b> ${l5.hits} of ${l5.n} were ${escapeHtml(sideWord)} ${shown}. Average was ${l5.avg}${place}.</p>`);
  }
  if (splits?.L10?.n >= 8 && splits.L10.hit != null) {
    rows.push(`<p><b>Longer sample:</b> ${splits.L10.hit}% were ${escapeHtml(sideWord)} this line over his last ${splits.L10.n} games.</p>`);
  }
  if (vs) rows.push(`<p><b>Last meeting:</b> ${escapeHtml(vs)}</p>`);
  if (focus.injury?.status) {
    rows.push(`<p><b>Availability:</b> ${escapeHtml(focus.injury.status)}${focus.injury.injury ? ` (${escapeHtml(focus.injury.injury)})` : ""}.</p>`);
  }
  if (!good && fade && oppRow) {
    rows.push(`<p><b>If you fade it:</b> ${escapeHtml(oppRow.side)} ${fade.line ?? oppRow.line ?? ""} at ${escapeHtml(fadeMeta?.name || fade.book)} ${american(fade.price)}.</p>`);
  } else if (!good && oppRow) {
    rows.push(`<p><b>If you fade it:</b> ${escapeHtml(oppRow.side)} ${oppRow.line ?? ""}.</p>`);
  }
  const avgBit = avgWord && avgWord !== "right on" ? `, but the average (${l5?.avg}) is ${avgWord} ${shown}` : "";
  let whatMain = "";
  let whatSub = "";
  const l10Hit = splits?.L10?.hit;
  const formSupport = recentHot && (l10Hit == null || l10Hit >= 45);
  const formAgainst = recentCold || (l10Hit != null && l10Hit < 40);

  if (good && formSupport && !thin) {
    whatMain = `Strong ${sideWord}.`;
    whatSub = `Sheet edge is positive and recent games support the ${sideWord}.`;
  } else if (good && !formAgainst) {
    whatMain = `Lean ${sideWord}.`;
    whatSub = thin ? "Edge is thin but the recent form does not fight it." : "Price is fine. Recent games are mixed or light.";
  } else if (good && formAgainst) {
    whatMain = `Pass.`;
    whatSub = `Price is ok, but recent games lean the other way${l5 ? ` (${l5.n - l5.hits} of last ${l5.n} went ${otherWord})` : ""}.`;
  } else if (!good && formAgainst) {
    whatMain = `Avoid.`;
    whatSub = `Hit rate is low and recent games do not support the ${sideWord}.`;
  } else if (!good && formSupport) {
    whatMain = `Pass.`;
    whatSub = `Recent form looks ok, but the sheet price is not good enough${avgBit}.`;
  } else if (edge == null && l5?.n) {
    whatMain = "No sheet price.";
    whatSub = `${l5.hits} of his last ${l5.n} were ${sideWord} ${shown}${avgWord ? `. Average is ${avgWord} ${shown}` : ""}.`;
  } else {
    whatMain = "Pass.";
    whatSub = "Not enough of a signal either way.";
  }
  if (strongLean) {
    whatMain = `Lean ${focus.side}: books, form and projections agree; price is below break-even, so smaller stake or use as a filler leg.`;
    whatSub = `Last 5: ${strongLean.hits}/${strongLean.graded}. ${strongLean.projLabel} ${strongLean.proj.toFixed(1)} vs ${strongLean.line}.`;
    rows.push(`<div class="what-box strong-lean"><b>WHAT TO DO</b><div class="what-main">${escapeHtml(whatMain)}</div><div class="what-sub">${escapeHtml(whatSub)}</div></div>`);
  } else if (whatMain) {
    rows.push(`<div class="what-box"><b>WHAT TO DO</b><div class="what-main">${escapeHtml(whatMain)}</div><div class="what-sub">${escapeHtml(whatSub)}</div></div>`);
  }
  return rows.join("");
}

function nameKey(s) {
  return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function propTypeRank(stat) {
  const s = String(stat || "").toLowerCase().trim();
  const tests = [
    [/fantasy/, 40],
    [/pts\s*\+\s*rebs?\s*\+\s*asts?|points\s*\+\s*rebounds\s*\+\s*assists|\bpra\b/, 50],
    [/pts\s*\+\s*rebs?|points\s*\+\s*rebounds/, 60],
    [/pts\s*\+\s*asts?|points\s*\+\s*assists/, 70],
    [/rebs?\s*\+\s*asts?|rebounds\s*\+\s*assists/, 80],
    [/offensive rebound|\boreb\b|off\.?\s*reb/, 200],
    [/defensive rebound|\bdreb\b|def\.?\s*reb/, 210],
    [/^points$|^pts$|player points/, 0],
    [/^rebounds?$|^rebs?$|^reb$|total rebounds/, 10],
    [/^assists?$|^asts?$|^ast$/, 20],
    [/three|3[- ]?point|3pm|threes|made threes/, 45],
    [/steal/, 90],
    [/block/, 100],
    [/turnover/, 110],
    [/double[- ]?double/, 120],
    [/triple[- ]?double/, 130],
    [/pass(?:ing)? (?:yards|yds)|pass yds/, 0],
    [/rush(?:ing)? (?:yards|yds)|rush yds/, 10],
    [/receiv(?:ing)? (?:yards|yds)|rec yds/, 20],
    [/^receptions?$|^recs?$/, 25],
    [/anytime|any time/, 35],
    [/pass(?:ing)? td/, 45],
    [/rush(?:ing)? \+ rec|rush\s*\+\s*rec/, 55],
    [/completion/, 65],
    [/interception/, 75],
    [/pass att|pass attempt/, 85],
    [/rush att|carries|rush attempt/, 95],
    [/target/, 105],
    [/sack/, 115],
    [/tackle/, 125],
    [/goal|shot|sog|save/, 140],
  ];
  for (const [re, rank] of tests) {
    if (re.test(s)) return rank;
  }
  return 500;
}

function ordinal(n) {
  const v = n % 100;
  if (v >= 11 && v <= 13) return `${n}th`;
  return `${n}${["th", "st", "nd", "rd"][n % 10] || "th"}`;
}

function betContextFoot(focus) {
  const bits = [];
  if (focus.pp_tier && focus.pp_tier !== "Standard") bits.push(escapeHtml(focus.pp_tier));
  else if (!focus.pp_tier && focus.popupBook) bits.push(escapeHtml(BOOK_BY_KEY[focus.popupBook]?.name || focus.popupBook));
  const sport = sportOf(focus);
  if (sport === "NBA") {
    const roster = nbaRosterOf(focus.player);
    const mins = roster?.projMin || roster?.min;
    if (mins) bits.push(`${Math.round(mins)} min${roster?.projMin ? "" : " avg"}`);
    const dvp = nbaDvpFor(focus);
    if (dvp?.rank) {
      const n = Number(dvp.rank);
      const cls = n <= 10 ? "snap-up" : n >= 21 ? "snap-down" : "";
      const pos = dvp.pos || roster?.pos || "";
      bits.push(`<span class="${cls}">${escapeHtml(dvp.opp || "Opp")} allows the ${ordinal(n)} most fantasy points${pos ? ` to ${escapeHtml(pos)}` : ""}</span>`);
    } else if (dvp?.board?.pts?.rank) {
      const n = Number(dvp.board.pts.rank);
      const of = Number(dvp.board.pts.of) || 30;
      const cls = n <= Math.ceil(of / 3) ? "snap-up" : n > Math.ceil((of * 2) / 3) ? "snap-down" : "";
      bits.push(`<span class="${cls}">${escapeHtml(dvp.opp || "Opp")} allows the ${ordinal(n)} most fantasy points to ${escapeHtml(dvp.pos || "")}</span>`);
    }
  } else {
    const d = dvpFor(focus);
    if (d?.rank) {
      const n = Number(d.rank);
      const of = Number(d.of) || 32;
      const cls = n <= 10 ? "snap-up" : n >= Math.ceil(of * 0.7) ? "snap-down" : "";
      bits.push(`<span class="${cls}">${escapeHtml(d.opp)} allows the ${ordinal(n)} most to ${escapeHtml(d.pos)}</span>`);
    }
  }
  return bits.join(" · ");
}

// Popup "Also" chips / "Other standard-ish lines" (NFL + NBA): add markets that standardishLines drops
// or that have no prop row, using the verified standard line from the PP+CD sheet.
// NFL PrizePicks rows are often tagged pp_tier "Alternate" even when the sheet lists that line as standard.
// Never adds a demon / goblin / alternate line as the standard.
function popupSheetExactRows(sport, player, stat) {
  // Same lookup the Game Preview uses: exact player, then the unique last-name + first-initial
  // nickname match (Matthew Hibner -> Matt Hibner). undefined = sheet not loaded, null = not on sheet.
  const rows = ppStdSheetRows(sport, player, stat);
  return rows === undefined ? null : rows;
}

function popupAvgOf(list) {
  for (const r of list) {
    const raw = r.avg_line ?? r.book_line;
    const n = Number(raw);
    if (raw != null && raw !== "" && Number.isFinite(n)) return n;
  }
  return null;
}

function popupMissingStandardLines(mine, focus, shown) {
  const sport = sportOf(focus);
  if (sport !== "NFL" && sport !== "NBA") return [];
  const idx = state.ppStdLines?.[sport];
  const shownKeys = new Set(shown.map((r) => ppStdStatKey(r.stat)));
  const focusKey = ppStdStatKey(focus.stat);
  const groups = new Map();
  mine.forEach((r) => {
    if (!r?.stat) return;
    const k = ppStdStatKey(r.stat);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(r);
  });
  // Stat keys already represented (Stocks and Blks+Stls count as one stat via ppStdStatKey).
  shown.forEach((r) => shownKeys.add(popupLooseStatKey(r.stat)));
  const out = [];
  const make = (base, stat, line, note) => ({
    ...base,
    stat,
    market: base.market && ppStdStatKey(base.market) === ppStdStatKey(stat) ? base.market : stat,
    line,
    popupLine: line,
    pp_tier: "",
    is_alternate: false,
    pct_to_hit: null,
    popupStdNote: note,
  });
  groups.forEach((group, k) => {
    if (shownKeys.has(k) || k === focusKey || shownKeys.has(popupLooseStatKey(group[0].stat)) || popupLooseStatKey(group[0].stat) === popupLooseStatKey(focus.stat)) return;
    const stat = group[0].stat;
    const base = group.slice().sort((a, b) => Number(b.side === "Over") - Number(a.side === "Over"))[0];
    const sheet = popupSheetExactRows(sport, focus.player, stat);
    if (sheet && sheet.length) {
      const std = sheet.find((x) => x.tier === "standard");
      if (std) { out.push(make(base, stat, std.line, "std")); shownKeys.add(k); return; }
      // Sheet lists this player + stat with no standard line: show the market average instead.
      const avg = popupAvgOf(group.filter((r) => Object.keys(r.books || {}).length))
        ?? sheet.map((x) => x.avg).find((n) => n != null) ?? popupAvgOf(group);
      if (avg != null) { out.push(make(base, stat, avg, "avg")); shownKeys.add(k); }
      return;
    }
    if (!idx) return;
    // Not on the sheet: only if every row is a PrizePicks alternate/demon/goblin, fall back to the market average.
    const nonStd = (r) => ["Demon", "Goblin", "Alternate"].includes(r.pp_tier) || (r.is_alternate && !isFantasyStat(r.stat));
    if (!group.every(nonStd)) return;
    const avg = popupAvgOf(group.filter((r) => Object.keys(r.books || {}).length)) ?? popupAvgOf(group);
    if (avg != null) { out.push(make(base, stat, avg, "avg")); shownKeys.add(k); }
  });
  // Stats with no prop row at all: use the sheet's standard line for this exact player.
  if (idx && focus.player) {
    const pk = ppStdNameKey(focus.player);
    idx.byKey.forEach((list, key) => {
      if (!key.startsWith(pk + "|")) return;
      const k = key.slice(pk.length + 1);
      if (shownKeys.has(k) || k === focusKey) return;
      const std = list.find((x) => x.tier === "standard");
      if (!std) return;
      shownKeys.add(k);
      const sheetStat = std.stat || k;
      // Only add it if this player has a prop row for the stat (possibly under another spelling of the
      // name or stat); otherwise clicking the chip would open a different bet.
      const rowStat = popupSheetOnlyRowStat(mine, focus, sheetStat, k);
      if (!rowStat) return;
      out.push({
        ...focus,
        stat: rowStat,
        market: rowStat,
        side: "Over",
        line: std.line,
        popupLine: std.line,
        pp_tier: "standard",
        is_alternate: false,
        pct_to_hit: null,
        books: {},
        dfs: {},
        popupStdNote: "sheet",
        popupSheetOnly: true,
      });
    });
  }
  return out;
}

function popupLooseStatKey(stat) {
  return ppStdStatKey(stat).replace(/[^a-z0-9]/g, "");
}

// Returns the prop-row stat name for a sheet stat when the same player (suffix / punctuation variants
// included) has any prop row for it, else null.
function popupSheetOnlyRowStat(mine, focus, sheetStat, k) {
  const loose = popupLooseStatKey(sheetStat);
  const hit = (mine || []).find((r) => r?.stat && (ppStdStatKey(r.stat) === k || popupLooseStatKey(r.stat) === loose));
  return hit ? hit.stat : null;
}

function standardishLines(rows) {
  const best = new Map();
  (rows || []).forEach((r) => {
    if (!r?.stat) return;
    if (r.pp_tier && r.pp_tier !== "Standard") return;
    if (r.is_alternate && !isFantasyStat(r.stat)) return;
    const key = `${nameKey(r.player)}|${r.stat}|${gameKeyOf(r)}`;
    const ref = r.avg_line ?? r.book_line;
    const dist = (r.line != null && ref != null) ? Math.abs(Number(r.line) - Number(ref)) : 0;
    const score = (isFantasyStat(r.stat) ? 8 : 0)
      + (r.dfs?.prizepicks ? 4 : 0)
      + (r.pp_tier === "Standard" || !r.pp_tier ? 3 : 0)
      + (r.dfs?.underdog ? 1 : 0)
      - dist;
    const prev = best.get(key);
    if (!prev || score > prev.score) best.set(key, { r, score });
  });
  return [...best.values()].map((x) => x.r).sort((a, b) => String(a.stat).localeCompare(String(b.stat)));
}

function logFamily(stat) {
  const s = String(stat || "").toLowerCase();
  if (/pass\+rush|rush\+rec|fantasy|anytime td/.test(s)) return "mix";
  if (/(pass yd|pass td|pass att|completion|int\b|passing)/.test(s)) return "pass";
  if (/(rush yd|rush att|rush td|carries|rushing)/.test(s)) return "rush";
  if (/(rec|tgt|target|catch|receiving|longest rec)/.test(s)) return "rec";
  return "mix";
}

function contextLog(recs, focus) {
  recs = orderedLogs(recs);
  if (!recs.length) return `<div class="muted">No ${logSeason()} game log yet.</div>`;
  const hd = sportOf(focus) === "NFL" ? logHistData(focus) : null;
  const useHist = !!(hd && hd.games.length);
  if (useHist) {
    const keep = new Set(logHistRangeGames(hd).map((g) => g.raw));
    recs = recs.filter((g) => keep.has(g));
  }
  const hOf = (g) => (useHist ? hd.games.find((x) => x.raw === g) : null);
  const pos = String(focus?.position || focus?.nfl_pos || intelPlayer(focus?.player)?.pos || "").toUpperCase();
  const fam = logFamily(focus?.stat);
  const passOn = fam === "pass" || pos === "QB";
  const rushOn = true;
  const recOn = fam === "rec" || fam === "mix" || ["WR", "TE", "RB", "FB", "HB"].includes(pos);
  const catchPct = (g) => (g.tgt ? Math.round((Number(g.rec || 0) / g.tgt) * 100) : null);
  const search = `<input type="search" class="log-q" placeholder="Search opponent…" style="margin:0 0 8px;width:200px;padding:6px 10px;background:var(--panel);border:1px solid var(--line);border-radius:8px;color:var(--text);" />`;
  const groups = [`<th class="grp" colspan="4">Fantasy / game</th>`];
  const sub = [`<th data-sort="week">Week</th><th data-sort="prop">Prop</th><th data-sort="fpts">Fpts</th><th data-sort="opp">Matchup</th>`];
  if (passOn) { groups.push(`<th class="grp" colspan="5">Passing</th>`); sub.push("<th>Cmp</th><th>Att</th><th>Yds</th><th>TD</th><th>INT</th>"); }
  if (recOn) { groups.push(`<th class="grp" colspan="7">Receiving</th>`); sub.push("<th>Rec</th><th>Tar</th><th>Yds</th><th>TD</th><th>Tgt%</th><th>Catch%</th><th>Rte%</th>"); }
  if (rushOn) { groups.push(`<th class="grp" colspan="4">Rushing</th>`); sub.push("<th>Att</th><th>Yds</th><th>Avg</th><th>TD</th>"); }
  groups.push(`<th class="grp" colspan="2">Snaps</th>`);
  sub.push("<th>Snp</th><th>Snp%</th>");
  const row = (g) => {
    const hg = hOf(g);
    const match = `${g.home === false ? "@" : "vs"} ${g.opp || ""}`;
    const avg = g.car ? (Number(g.rush_yds || 0) / g.car).toFixed(1) : "—";
    const prop = logValue(g, focus?.stat);
    const bits = [
      `<td>${String(g.season || "").slice(2)} W${g.week}</td>`,
      `<td class="${propMark(prop, focus)}">${prop == null ? "—" : prop}</td>`,
      `<td>${g.ppr ?? g.fant ?? "—"}</td>`,
      `<td class="match">${escapeHtml(match)}${hg ? logHistTeamBadge(hd, hg) : ""}</td>`,
    ];
    if (passOn) bits.push(`<td>${g.cmp ?? 0}</td><td>${g.att ?? 0}</td><td>${g.pass_yds ?? 0}</td><td>${g.pass_td ?? 0}</td><td>${g.int ?? 0}</td>`);
    if (recOn) bits.push(`<td>${g.rec ?? 0}</td><td>${g.tgt ?? 0}</td><td>${g.rec_yds ?? 0}</td><td>${g.rec_td ?? 0}</td><td>${teamTargetShare(g) != null ? `${teamTargetShare(g)}%` : "—"}</td><td>${catchPct(g) != null ? `${catchPct(g)}%` : "—"}</td><td>${g.route_pct != null ? `${Math.round(g.route_pct)}%` : "—"}</td>`);
    if (rushOn) bits.push(`<td>${g.car ?? 0}</td><td>${g.rush_yds ?? 0}</td><td>${avg}</td><td>${g.rush_td ?? 0}</td>`);
    bits.push(`<td>${g.off_snaps ?? "—"}</td><td>${g.off_pct != null ? `${Math.round(g.off_pct)}%` : "—"}</td>`);
    return `<tr${hg ? logHistRowAttrs(hd, hg) : ""}>${bits.join("")}</tr>`;
  };
  return `<div class="dfs-wrap">
    ${useHist ? logHistTop(focus) : ""}
    <div class="popup-h">Recent games</div>
    ${search}
    <div class="log-scroll"><table class="popup-table popup-logs dfs-log">
      <thead><tr>${groups.join("")}</tr><tr>${sub.join("")}</tr></thead>
      <tbody>${[...recs].reverse().map(row).join("")}</tbody>
    </table></div>
  </div>`;
}

function usageDetail(recs, pos, focus) {
  if (!recs.length) return `<div class="muted">No ${logSeason()} usage yet.</div>`;
  const qb = /^QB$/i.test(pos || "");
  const u = usagePack(recs);
  const weekRows = [...recs].reverse().map((g) => `<tr>
    <td>${String(g.season || "").slice(2)} W${g.week}</td>
    <td>${g.home === false ? "@" : "vs"} ${escapeHtml(g.opp || "")}</td>
    <td>${g.off_snaps ?? "—"}</td>
    <td>${g.off_pct != null ? `${Math.round(g.off_pct)}%` : "—"}</td>
    <td>${qb ? "—" : (g.routes ?? "—")}</td>
    <td>${qb ? "—" : (g.route_pct != null ? `${Math.round(g.route_pct)}%` : "—")}</td>
    <td>${g.tgt ?? "—"}</td>
    <td>${g.rec ?? "—"}</td>
    <td>${g.car ?? "—"}</td>
  </tr>`).join("");
  const stats = [
    ["Targets", "tgt"],
    ["Receptions", "rec"],
    ["Rec Yds", "rec_yds"],
    ["Rush Att", "car"],
    ["Rush Yds", "rush_yds"],
    ["Pass Yds", "pass_yds"],
    ["Snaps", "off_snaps"],
    ["Snap %", "off_pct"],
  ];
  if (!qb) stats.splice(2, 0, ["Routes", "routes"]);
  const last = (n, key) => {
    const list = recs.slice(-n).map((g) => Number(g[key])).filter((v) => Number.isFinite(v));
    if (!list.length) return "—";
    return +(list.reduce((a, b) => a + b, 0) / list.length).toFixed(1);
  };
  const line = focus?.line;
  const statRows = stats.map(([lab, key]) => `<tr>
    <td>${lab}</td>
    <td>${recs.at(-1)?.[key] ?? "—"}</td>
    <td>${last(2, key)}</td>
    <td>${last(5, key)}</td>
    <td>${last(recs.length, key)}</td>
    <td>${key === LOG_STAT[focus?.stat] || lab === focus?.stat ? (line ?? "—") : "—"}</td>
  </tr>`).join("");
  return `${u ? usageStrip(recs, pos) : ""}
    <h4 class="popup-h">By week</h4>
    <div class="log-scroll"><table class="popup-table">
      <thead><tr><th>Week</th><th>Opp</th><th>Snaps</th><th>Snap%</th><th>Routes</th><th>Rte%</th><th>Tgt</th><th>Rec</th><th>Rush att</th></tr></thead>
      <tbody>${weekRows}</tbody>
    </table></div>
    <h4 class="popup-h">By stat</h4>
    <div class="log-scroll"><table class="popup-table">
      <thead><tr><th>Stat</th><th>Last</th><th>L2</th><th>L5</th><th>Season</th><th>This line</th></tr></thead>
      <tbody>${statRows}</tbody>
    </table></div>`;
}

function dvpFor(row) {
  if (sportOf(row) !== "NFL" || !state.intel?.logs || !state.intel?.players) return null;
  const meta = intelPlayer(row.player);
  const pos = String(row.position || meta?.pos || "").toUpperCase();
  if (!pos || !["QB", "RB", "WR", "TE"].includes(pos)) return null;
  const oppAb = upcomingOpp(row);
  if (!oppAb) return null;
  const stat = String(row.stat || "");
  const statKey = /pass td/i.test(stat) ? "pass_td"
    : /pass yds|passing/i.test(stat) ? "pass_yds"
    : /rush td/i.test(stat) ? "rush_td"
    : /rush yds|rushing/i.test(stat) ? "rush_yds"
    : /rush att|carries/i.test(stat) ? "car"
    : /rec td/i.test(stat) ? "rec_td"
    : /receptions|^rec$/i.test(stat) ? "rec"
    : /targets/i.test(stat) ? "tgt"
    : /rec yds|receiving/i.test(stat) ? "rec_yds"
    : /completions/i.test(stat) ? "cmp"
    : /pass att/i.test(stat) ? "att"
    : "ppr";
  const byOpp = {};
  Object.values(state.intel.players).forEach((p) => {
    if (String(p.pos || "").toUpperCase() !== pos) return;
    (state.intel.logs[p.gsis_id] || []).forEach((g) => {
      const o = abbr(g.opp, row);
      if (!o) return;
      const gameKey = `${g.season}|${g.week}|${o}`;
      if (!byOpp[o]) byOpp[o] = {};
      if (!byOpp[o][gameKey]) byOpp[o][gameKey] = 0;
      const v = Number(g[statKey]);
      if (Number.isFinite(v)) byOpp[o][gameKey] += v;
    });
  });
  const ranks = Object.entries(byOpp).map(([o, games]) => {
    const totals = Object.values(games);
    return { opp: o, avg: totals.reduce((a, b) => a + b, 0) / totals.length, n: totals.length };
  }).sort((a, b) => b.avg - a.avg);
  const hit = ranks.find((r) => r.opp === oppAb);
  if (!hit) return null;
  return { pos, opp: oppAb, avg: +hit.avg.toFixed(1), rank: ranks.indexOf(hit) + 1, of: ranks.length, stat: row.stat || statKey };
}

function bookLineBoard(rows) {
  const dfsKeys = new Set(["prizepicks", "underdog", "pick6", "betr", "dabble"]);
  const map = new Map();
  const put = (book, line, side, price, dfs, stat) => {
    const px = Number(price);
    const n = boardLine(stat, line, line);
    const cap = yesNoMarket(stat) ? 8000 : 2500;
    if (!book || n == null || !Number.isFinite(px) || Math.abs(px) < 100 || Math.abs(px) > cap) return;
    const key = `${book}|${n}`;
    if (!map.has(key)) map.set(key, { book, line: n, over: null, under: null, dfs: !!dfs });
    const slot = map.get(key);
    const overish = side === "over" || side === "yes";
    if (overish) {
      if (slot.over == null || px > slot.over) slot.over = px;
    } else if (slot.under == null || px > slot.under) slot.under = px;
  };
  (rows || []).forEach((r) => {
    const side = String(r.side || "").toLowerCase();
    if (!["over", "under", "yes", "no"].includes(side)) return;
    Object.entries(mergeBooks(siblingBooks(r)) || {}).forEach(([k, b]) => {
      if (!b || dfsKeys.has(k) || k === "kalshi") return;
      const line = b.line != null && b.line !== "" ? b.line : boardLine(r.stat, r.line, r.line);
      put(k, line, side, b.price, false, r.stat);
    });
    Object.entries(r.dfs || {}).forEach(([k, b]) => {
      if (!b) return;
      put(k, b.line != null && b.line !== "" ? b.line : r.line, side, k === "prizepicks" ? -117 : b.price, true, r.stat);
    });
  });
  return [...map.values()].sort((a, b) => a.line - b.line || String(a.book).localeCompare(String(a.book)));
}

function lineBoardHtml(rows, focus) {
  const board = bookLineBoard(rows);
  const yesNo = focus && (focus.side === "Yes" || focus.side === "No");
  const overLab = yesNo ? "Yes" : "Over";
  const underLab = yesNo ? "No" : "Under";
  const focusSide = String(focus?.side || "");
  const focusLine = Number(displayLine(focus) ?? focus?.line);
  if (!board.length) return `<div class="muted">No posted lines to compare.</div>`;

  const byLine = new Map();
  board.forEach((r) => {
    if (!byLine.has(r.line)) byLine.set(r.line, []);
    byLine.get(r.line).push(r);
  });
  const lines = [...byLine.keys()].sort((a, b) => {
    const af = Number.isFinite(focusLine) && a === focusLine ? -1 : 0;
    const bf = Number.isFinite(focusLine) && b === focusLine ? -1 : 0;
    return af - bf || a - b;
  });

  const bestAt = (list, side) => {
    const vals = list.map((r) => r[side]).filter((n) => n != null);
    return vals.length ? Math.max(...vals) : null;
  };
  const focusList = Number.isFinite(focusLine) ? byLine.get(focusLine) || [] : [];
  const bestOver = bestAt(focusList, "over");
  const bestUnder = bestAt(focusList, "under");
  const bestBook = (side, price) => focusList.find((r) => r[side] === price);
  const summary = Number.isFinite(focusLine) ? `<div class="line-summary">
    <div><span>This line</span><b>${focusLine}</b></div>
    <div><span>Best ${overLab}</span><b class="pct good">${bestOver == null ? "—" : american(bestOver)}</b>${bestBook("over", bestOver) ? `<small>${escapeHtml(BOOK_BY_KEY[bestBook("over", bestOver).book]?.name || "")}</small>` : ""}</div>
    <div><span>Best ${underLab}</span><b class="pct good">${bestUnder == null ? "—" : american(bestUnder)}</b>${bestBook("under", bestUnder) ? `<small>${escapeHtml(BOOK_BY_KEY[bestBook("under", bestUnder).book]?.name || "")}</small>` : ""}</div>
  </div>` : "";

  const groups = lines.map((line) => {
    const list = byLine.get(line);
    const onFocus = Number.isFinite(focusLine) && line === focusLine;
    const sideKey = focusSide === "Under" || focusSide === "No" ? "under" : "over";
    list.sort((a, b) => (b[sideKey] ?? -9999) - (a[sideKey] ?? -9999) || (a.dfs === b.dfs ? 0 : a.dfs ? 1 : -1));
    const overBest = bestAt(list, "over");
    const underBest = bestAt(list, "under");
    const body = list.map((r) => {
      const meta = extraBookMeta(r.book);
      const overBtn = r.over != null && focus ? likeButton(pickFromRow({ ...focus, side: overLab, line }, { bookKey: r.book, line, price: r.over }), "cell") : "";
      const underBtn = r.under != null && focus ? likeButton(pickFromRow({ ...focus, side: underLab, line }, { bookKey: r.book, line, price: r.under }), "cell") : "";
      return `<tr class="${r.dfs ? "dfs-row" : ""}">
        <td>${meta ? bookMark(meta, "sm") + " " + escapeHtml(meta.name) : escapeHtml(r.book)}${r.dfs ? ` <span class="line-note">DFS</span>` : ""}</td>
        <td class="${r.over != null && r.over === overBest ? "best-pay" : ""}">${r.over == null ? "—" : american(r.over)}${overBtn}</td>
        <td class="${r.under != null && r.under === underBest ? "best-pay" : ""}">${r.under == null ? "—" : american(r.under)}${underBtn}</td>
      </tr>`;
    }).join("");
    return `<div class="line-group${onFocus ? " on" : ""}">
      <div class="line-head"><b>${line}</b>${onFocus ? `<span>your line</span>` : `<span class="line-note">${line > focusLine ? "higher" : "lower"} number</span>`}</div>
      <table class="popup-table">
        <thead><tr><th>Book</th><th>${overLab}</th><th>${underLab}</th></tr></thead>
        <tbody>${body}</tbody>
      </table>
    </div>`;
  }).join("");

  return `${summary}<div class="line-groups">${groups}</div>
    <div class="corr-why">Grouped by number. Your line is first. Green is the best price at that number. + saves that book, side, and line to My Bets.</div>`;
}

function shortLogDate(s) {
  const t = String(s || "");
  if (t.includes("T")) return t.slice(5, 10);
  const parts = t.split("/");
  if (parts.length >= 2 && parts[0] && parts[1]) return `${parts[0]}/${parts[1]}`;
  return t.slice(0, 10);
}

function shotPair(made, att) {
  if (made == null && att == null) return "—";
  const m = made == null ? "—" : made;
  const a = att == null ? "—" : att;
  return `<span title="${m} made, ${a} attempted">${m}/${a}</span>`;
}

function propMark(v, focus) {
  const ln = Number(focus?.line);
  if (v == null || !Number.isFinite(ln)) return "";
  if (Number(v) === ln) return "pct";
  return Number(v) > ln ? "pct good" : "pct bad";
}

// ----- Game log history: vs-opponent section, range switch, matchup filters, team badges (NBA / NFL / CBB) -----
// NBA: the full nba_game_log.csv (last season + this one) is kept in state.nbaLogHistory for the popup only.
// state.nbaLogMap stays this season, capped at 20, so every other feature reads exactly what it did before.
function logHistCardLabel() {
  const r = state.logHist?.range || "l20";
  if (r === "l10") return "Last 10";
  if (r === "season") return "This season";
  if (r === "both") return "Both seasons";
  return String(currentSeason());
}

function logHistState() {
  if (!state.logHist) state.logHist = { range: "l20", vsOpp: false, venue: "", minMin: "" };
  return state.logHist;
}

function nbaSeasonStartYear(dateStr) {
  const [m, , y] = String(dateStr || "").split("/").map(Number);
  if (!y || !m) return 0;
  return m >= 10 ? y : y - 1;
}

function nbaCurrentSeasonStart() {
  return new Date(NBA_SEASON_START).getUTCFullYear();
}

function logHistDateLabel(s, withYear) {
  const short = shortLogDate(s);
  if (!withYear) return short;
  const y = String(s || "").split("/")[2];
  return y ? short + "/" + String(y).slice(2) : short;
}

function logHistLine(focus) {
  const shown = displayLine(focus);
  const n = shown != null && shown !== "" ? Number(shown) : Number(focus?.line);
  return Number.isFinite(n) ? n : null;
}

// games: normalized [{ date, opp, oppKey, home, min, team, teamKey, value }]
function logHistPack(games, focus) {
  const ln = logHistLine(focus);
  const under = String(focus?.side || "Over").toLowerCase() === "under";
  const vals = games.map((g) => g.value).filter((v) => v != null && Number.isFinite(Number(v))).map(Number);
  const avg = vals.length ? +(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1) : null;
  let hits = 0, pushes = 0;
  if (ln != null) {
    vals.forEach((v) => {
      if (v === ln) pushes += 1;
      else if (under ? v < ln : v > ln) hits += 1;
    });
  }
  const hit = ln != null && vals.length ? Math.round((hits / vals.length) * 100) : null;
  return { n: vals.length, avg, hits, pushes, hit, ln, under };
}

function logHistSport(focus) {
  const s = sportOf(focus);
  return s === "NBA" || s === "NFL" || s === "CBB" ? s : "";
}

function logHistData(focus) {
  const sport = logHistSport(focus);
  if (!sport) return null;
  const name = focus.player;
  const hasGame = !!(focus.home_team || focus.away_team || focus.game);
  if (sport === "NBA") {
    const hist = state.nbaLogHistory;
    const key = normName(name);
    let rows = hist ? (hist[key] || []) : null;
    if (!rows) rows = nbaLogs(name);
    const curStart = nbaCurrentSeasonStart();
    if (!rows.length) return { sport, loading: !!state.nbaLogLoading && !hist, games: [], opp: "", oppLabel: "", curTeam: "", multiSeason: false, curStart, hasGame };
    const rosterTeam = nbaRosterOf(name)?.team || "";
    const newestThis = rows.find((g) => nbaSeasonStartYear(g.date) === curStart) || rows[0];
    const curTeam = nbaStdTeamCode(rosterTeam || newestThis?.team || "");
    const games = rows.map((g) => ({
      raw: g,
      date: g.date,
      opp: nbaStdTeamCode(g.opp) || g.opp || "",
      oppKey: nbaStdTeamCode(g.opp),
      home: g.home !== false,
      min: g.min,
      team: nbaStdTeamCode(g.team) || g.team || "",
      teamKey: nbaStdTeamCode(g.team),
      seasonStart: nbaSeasonStartYear(g.date),
      value: focus.stat ? nbaStatValue(g, focus.stat) : null,
    }));
    const oppRaw = upcomingOpp(focus);
    const oppKey = oppRaw ? nbaStdTeamCode(oppRaw) : "";
    const seasons = new Set(games.map((g) => g.seasonStart));
    return { sport, loading: false, games, opp: oppKey, oppLabel: oppKey, curTeam, multiSeason: seasons.size > 1, curStart, hasGame };
  }
  if (sport === "NFL") {
    const meta = intelPlayer(name);
    const gsis = focus.gsis_id || meta?.gsis_id;
    const rows = orderedLogs(intelLogs(gsis)).reverse(); // newest first
    const curTeam = String(focus.nfl_team || meta?.team || rows[0]?.team || "").toUpperCase();
    const games = rows.map((g) => ({
      raw: g,
      date: "",
      opp: String(g.opp || "").toUpperCase(),
      oppKey: String(g.opp || "").toUpperCase(),
      home: g.home !== false,
      min: null,
      snaps: g.off_snaps,
      team: String(g.team || "").toUpperCase(),
      teamKey: String(g.team || "").toUpperCase(),
      seasonStart: Number(g.season) || 0,
      value: focus.stat ? logValue(g, focus.stat) : null,
    }));
    const opp = String(upcomingOpp(focus) || "").toUpperCase();
    const seasons = new Set(games.map((g) => g.seasonStart).filter(Boolean));
    return { sport, loading: false, games, opp, oppLabel: opp, curTeam, multiSeason: seasons.size > 1, hasGame };
  }
  // CBB
  if (!state.cbbGameLogs) return { sport, loading: !state.cbbGameLogsFailed, games: [], opp: "", oppLabel: "", curTeam: "", multiSeason: false, hasGame };
  const rows = cbbPlayerLogs(focus).slice().reverse(); // newest first; 0-minute games already dropped
  const curTeam = String(rows[0]?.TEAM || "").toUpperCase();
  const games = rows.map((g) => {
    const parts = String(g["MATCH UP"] || "").split(/\s+/).filter(Boolean);
    const opp = String(cbbOpponentOf(g) || "").toUpperCase();
    const key = cbbStatKey(focus.stat);
    return {
      raw: g,
      date: g["GAME DATE"] || "",
      opp,
      oppKey: opp,
      home: !(parts[1] === "@" && parts[0] === g.TEAM),
      min: projNum(g.MIN),
      team: String(g.TEAM || "").toUpperCase(),
      teamKey: String(g.TEAM || "").toUpperCase(),
      seasonStart: 0,
      value: key ? cbbStatValue(g, key) : null,
    };
  });
  const game = state.cbbOddsTeams ? cbbGameOf(focus) : null;
  let opp = "";
  if (game && curTeam) {
    if (game.homeAbbr === curTeam) opp = game.awayAbbr;
    else if (game.awayAbbr === curTeam) opp = game.homeAbbr;
  }
  return { sport, loading: false, games, opp, oppLabel: opp, curTeam, multiSeason: false, hasGame };
}

function logHistIsCurrentSeason(d, g) {
  if (d.sport !== "NBA") return true;
  return g.seasonStart === d.curStart;
}

// Range options the data supports. Default "l20" keeps the old view.
function logHistRanges(d) {
  const out = [["l10", "L10"], ["l20", "L20"], ["season", "This Season"]];
  if (d.multiSeason) out.push(["both", "Both Seasons"]);
  return out;
}

function logHistRange(d) {
  const r = logHistState().range || "l20";
  if (r === "both" && !d.multiSeason) return "season";
  return r;
}

// Games in the selected range, newest first.
function logHistRangeGames(d) {
  const r = logHistRange(d);
  const season = d.games.filter((g) => logHistIsCurrentSeason(d, g));
  if (r === "both") return d.games;
  if (r === "season") return season;
  if (r === "l10") return season.slice(0, 10);
  // L20: NBA keeps the old 20-game cap. NFL / CBB logs were never capped, so L20 shows the same list as before.
  return d.sport === "NBA" ? season.slice(0, 20) : season;
}

function logHistRangeName(d) {
  const r = logHistRange(d);
  return { l10: "Last 10", l20: "Last 20", season: "This season", both: "Both seasons" }[r] || "Last 20";
}

// Chart / hit-rate records for the popup, oldest first, in the shape each sport already uses.
function logHistChartRecs(focus, fallback) {
  const d = logHistData(focus);
  if (!d || !d.games.length) return fallback;
  if (d.sport === "CBB") return fallback; // CBB charts do not read the game log today; leave them as they are.
  const list = logHistRangeGames(d).slice().reverse();
  if (d.sport === "NBA") return list.map((g) => ({ ...g.raw, nba: true }));
  return list.map((g) => g.raw);
}

function logHistTeamBadge(d, g) {
  if (!g.teamKey || !d.curTeam || g.teamKey === d.curTeam) return "";
  return ' <span class="log-team-badge" title="Played for ' + escapeHtml(g.team) + ' in this game">' + escapeHtml(g.team) + "</span>";
}

function logHistSummaryCards(p, focus, gamesLabel) {
  const sideWord = p.under ? "under" : "over";
  const stat = escapeHtml(focus?.stat || "stat");
  const hitTxt = p.hit == null ? "—" : p.hit + "%";
  const hitSub = p.ln == null ? "No line" : p.hits + " of " + p.n + " " + sideWord + " " + p.ln + (p.pushes ? " · " + p.pushes + " push" : "");
  return '<div class="hit-grid log-hist-cards">'
    + '<div class="hit-card"><span>Games</span><b>' + gamesLabel + "</b><em></em></div>"
    + '<div class="hit-card"><span>Avg ' + stat + '</span><b>' + (p.avg == null ? "—" : p.avg) + "</b><em>" + (p.ln != null ? "line " + p.ln : "") + "</em></div>"
    + '<div class="hit-card"><span>Hit rate</span><b class="' + (p.hit == null ? "" : pctClass(p.hit)) + '">' + hitTxt + "</b><em>" + escapeHtml(hitSub) + "</em></div>"
    + "</div>";
}

// Button data for a completed NBA game; uses the team the player was on for that game.
function nbaPastBoxCell(g, player) {
  const data = {
    date: g.date || "",
    team: g.team || "",
    opp: g.opp || "",
    match: g.match || "",
    player: g.name || player || "",
  };
  const label = "Open box score for " + data.player + ", " + (data.match || data.opp) + ", " + data.date;
  return '<td class="pb-cell"><button type="button" class="pb-open" data-pb-game="' + escapeHtml(JSON.stringify(data)) + '" title="' + escapeHtml(label) + '" aria-label="' + escapeHtml(label) + '">Box</button></td>';
}

function logHistVsOppSection(d, focus) {
  if (!d.opp || !d.hasGame) return "";
  const games = d.games.filter((g) => g.oppKey && g.oppKey === d.opp);
  const p = logHistPack(games, focus);
  const stat = focus?.stat || "";
  const head = '<div class="popup-h log-vs-h">vs ' + escapeHtml(d.oppLabel) + " · tonight's opponent" + (d.multiSeason ? " · both seasons" : "") + "</div>";
  if (!games.length) return '<div class="log-vs">' + head + '<div class="muted">No games vs ' + escapeHtml(d.oppLabel) + " in " + (d.multiSeason ? "either season" : "these logs") + ".</div></div>";
  const rows = games.map((g) => {
    const when = d.sport === "NFL" ? String(g.raw.season || "").slice(2) + " W" + g.raw.week : escapeHtml(logHistDateLabel(g.date, d.multiSeason));
    const v = g.value;
    const extra = d.sport === "NFL" ? (g.snaps ?? "—") : (g.min ?? "—");
    return "<tr><td>" + when + '</td><td class="match">' + (g.home ? "vs" : "@") + " " + escapeHtml(g.opp) + logHistTeamBadge(d, g) + "</td><td>" + extra + '</td><td class="' + propMark(v, { line: p.ln }) + '">' + (v == null ? "—" : v) + "</td>" + (d.sport === "NBA" ? nbaPastBoxCell(g.raw, focus.player) : "") + "</tr>";
  }).join("");
  return '<div class="log-vs">' + head
    + logHistSummaryCards(p, focus, String(games.length))
    + '<div class="log-scroll"><table class="popup-table popup-logs log-vs-table">'
    + "<thead><tr><th>" + (d.sport === "NFL" ? "Week" : "Date") + "</th><th>Opp</th><th>" + (d.sport === "NFL" ? "Snaps" : "Min") + "</th><th>" + escapeHtml(stat || "Prop") + "</th>" + (d.sport === "NBA" ? "<th>Box</th>" : "") + "</tr></thead>"
    + "<tbody>" + rows + "</tbody></table></div></div>";
}

function logHistControls(d, focus) {
  const st = logHistState();
  const cur = logHistRange(d);
  const ranges = logHistRanges(d).map(([k, lab]) => '<button type="button" class="book-pick log-range-btn' + (k === cur ? " on" : "") + '" data-log-range="' + k + '">' + lab + "</button>").join("");
  const oppBtn = d.opp && d.hasGame ? '<button type="button" class="book-pick log-filter-btn' + (st.vsOpp ? " on" : "") + '" data-log-vsopp="1">vs ' + escapeHtml(d.oppLabel) + "</button>" : "";
  const venue = [["", "All"], ["home", "Home"], ["away", "Away"]].map(([k, lab]) => '<button type="button" class="book-pick log-filter-btn' + ((st.venue || "") === k ? " on" : "") + '" data-log-venue="' + k + '">' + lab + "</button>").join("");
  const mins = d.sport === "NFL" ? "" : '<label class="log-min-lab">Min ≥ <input type="number" class="log-min" min="0" max="60" step="1" inputmode="numeric" value="' + escapeHtml(st.minMin ?? "") + '" placeholder="0" /></label>';
  const ranged = logHistRangeGames(d);
  const p = logHistPack(ranged, focus);
  const sideWord = p.under ? "under" : "over";
  const sum = p.n ? '<span class="log-range-sum">' + escapeHtml(logHistRangeName(d)) + ": " + ranged.length + " game" + (ranged.length === 1 ? "" : "s")
    + (p.avg != null ? " · avg " + p.avg + " " + escapeHtml(focus?.stat || "") : "")
    + (p.hit != null ? " · " + p.hit + "% " + sideWord + " " + p.ln + " (" + p.hits + "/" + p.n + ")" : "") + "</span>" : "";
  return '<div class="log-tools">'
    + '<div class="log-tool-row"><span class="log-tool-lab">Range</span>' + ranges + "</div>"
    + '<div class="log-tool-row"><span class="log-tool-lab">Filter</span>' + oppBtn + venue + mins + "</div>"
    + (sum ? '<div class="log-tool-row">' + sum + "</div>" : "")
    + "</div>";
}

function logHistTop(focus) {
  const d = logHistData(focus);
  if (!d) return "";
  if (d.loading) return '<div class="muted">Loading game log history…</div>';
  if (!d.games.length) return "";
  return '<div class="log-hist">' + logHistVsOppSection(d, focus) + logHistControls(d, focus) + "</div>";
}

// Row attributes used by the matchup filters.
function logHistRowAttrs(d, g) {
  if (!d || !g) return "";
  return ' data-lh-opp="' + (g.oppKey && d.opp && g.oppKey === d.opp ? "1" : "0") + '" data-lh-home="' + (g.home ? "1" : "0") + '" data-lh-min="' + (g.min ?? "") + '"';
}

function applyLogHistFilters() {
  const card = $("popupCard");
  if (!card) return;
  const st = logHistState();
  const q = (card.querySelector(".log-q")?.value || "").trim().toLowerCase();
  const minCut = st.minMin === "" || st.minMin == null ? null : Number(st.minMin);
  card.querySelectorAll('.pop-pane[data-pop-pane="log"] .popup-logs tbody tr').forEach((tr) => {
    let show = !q || tr.textContent.toLowerCase().includes(q);
    if (tr.hasAttribute("data-lh-opp")) {
      if (st.vsOpp && tr.dataset.lhOpp !== "1") show = false;
      if (st.venue === "home" && tr.dataset.lhHome !== "1") show = false;
      if (st.venue === "away" && tr.dataset.lhHome !== "0") show = false;
      if (minCut != null && Number.isFinite(minCut)) {
        const m = Number(tr.dataset.lhMin);
        if (!tr.dataset.lhMin || !Number.isFinite(m) || m < minCut) show = false;
      }
    }
    tr.style.display = show ? "" : "none";
  });
}

function rerenderPopupKeepTab() {
  const parts = (state.popupKey || "").split("|");
  const tab = state.popupTab || "bet";
  const card = $("popupCard");
  const top = card ? card.scrollTop : 0;
  if (parts[0]) openPlayerPopup(parts[0], parts[1], parts[2], parts[3], parts[4], parts[5], { preserveTab: true });
  state.popupTab = tab;
  $("popupCard")?.querySelectorAll("[data-pop-tab]").forEach((b) => b.classList.toggle("on", b.dataset.popTab === tab));
  $("popupCard")?.querySelectorAll("[data-pop-pane]").forEach((p) => { p.hidden = p.dataset.popPane !== tab; });
  if ($("popupCard")) $("popupCard").scrollTop = top;
}

function logHistClick(e) {
  const rb = e.target.closest("[data-log-range]");
  if (rb) {
    logHistState().range = rb.dataset.logRange;
    rerenderPopupKeepTab();
    return true;
  }
  const ob = e.target.closest("[data-log-vsopp]");
  if (ob) {
    const st = logHistState();
    st.vsOpp = !st.vsOpp;
    ob.classList.toggle("on", st.vsOpp);
    applyLogHistFilters();
    return true;
  }
  const vb = e.target.closest("[data-log-venue]");
  if (vb) {
    logHistState().venue = vb.dataset.logVenue || "";
    $("popupCard")?.querySelectorAll("[data-log-venue]").forEach((b) => b.classList.toggle("on", (b.dataset.logVenue || "") === logHistState().venue));
    applyLogHistFilters();
    return true;
  }
  return false;
}

document.addEventListener("input", (e) => {
  if (!e.target?.classList?.contains("log-min")) return;
  logHistState().minMin = e.target.value;
  applyLogHistFilters();
});
// ----- end game log history -----

function nbaLogBlock(name, focus) {
  const hf = focus && focus.player ? focus : { ...(focus || {}), player: name, sport: "NBA" };
  const hd = logHistData(hf);
  const useHist = !!(hd && hd.games.length);
  const hGames = useHist ? logHistRangeGames(hd) : [];
  const recs = useHist ? hGames.map((g) => g.raw) : orderedLogs(nbaLogs(name)).reverse();
  if (!recs.length) {
    if (state.nbaLogLoading) return `<div class="muted">Loading the 2026-27 game log…</div>`;
    return `<div class="muted">No 2026-27 games in the log yet.</div>`;
  }
  const stat = focus?.stat || "";
  const showYear = useHist && logHistRange(hd) === "both";
  const row = (g, hg) => {
    const prop = stat ? nbaStatValue(g, stat) : null;
    return `<tr${hg ? logHistRowAttrs(hd, hg) : ""}>
    <td>${escapeHtml(logHistDateLabel(g.date, showYear))}</td>
    <td class="match">${g.home === false ? "@" : "vs"} ${escapeHtml(hg ? hg.opp : (g.opp || ""))}${hg ? logHistTeamBadge(hd, hg) : ""}</td>
    ${nbaPastBoxCell(g, name)}
    <td>${escapeHtml(g.minRaw || (g.min ?? "—"))}</td>
    <td class="${propMark(prop, focus)}">${prop == null ? "—" : prop}</td>
    <td>${g.pts ?? "—"}</td>
    <td>${g.oreb ?? "—"}</td>
    <td>${g.dreb ?? "—"}</td>
    <td>${g.reb ?? "—"}</td>
    <td>${g.ast ?? "—"}</td>
    <td>${g.pf ?? "—"}</td>
    <td>${g.fgm ?? "—"}</td>
    <td>${g.fga ?? "—"}</td>
    <td>${shotPair(g.fg2m, g.fg2a)}</td>
    <td>${g.fg3 ?? "—"}</td>
    <td>${g.fg3a ?? "—"}</td>
    <td>${g.ftm ?? "—"}</td>
    <td>${g.fta ?? "—"}</td>
    <td>${g.stl ?? "—"}</td>
    <td>${g.blk ?? "—"}</td>
    <td>${g.to ?? "—"}</td>
  </tr>`;
  };
  const search = `<input type="search" class="log-q" placeholder="Search opponent or date…" style="margin:0 0 8px;width:220px;max-width:100%;padding:6px 10px;background:var(--panel);border:1px solid var(--line);border-radius:8px;color:var(--text);" />`;
  const bothR = useHist && logHistRange(hd) === "both";
  return `<div class="dfs-wrap">
    ${useHist ? logHistTop(hf) : ""}
    <div class="popup-h">${bothR ? "Game log · both seasons" : "2026-27 game log"}</div>
    <div class="corr-why">${recs.length} game${recs.length === 1 ? "" : "s"} ${bothR ? "across both seasons" : "this season"}, newest on top. Click any column header to sort. Prop is ${escapeHtml(stat || "this bet")} and matches the chart.</div>
    ${search}
    <div class="log-scroll"><table class="popup-table popup-logs dfs-log">
      <thead><tr>
        <th data-sort="date">Date</th><th data-sort="opp">Opp</th><th>Box</th><th data-sort="min">Min</th><th data-sort="prop">Prop</th><th data-sort="pts">Pts</th><th data-sort="oreb">OREB</th><th data-sort="dreb">DREB</th><th data-sort="reb">Reb</th><th data-sort="ast">Ast</th><th data-sort="pf">PF</th><th data-sort="fgm">FGM</th><th data-sort="fga">FGA</th><th>2P</th><th data-sort="fg3">3PM</th><th data-sort="fg3a">3PA</th><th data-sort="ftm">FTM</th><th data-sort="fta">FTA</th><th data-sort="stl">Stl</th><th data-sort="blk">Blk</th><th data-sort="to">TO</th>
      </tr></thead>
      <tbody>${useHist ? hGames.map((hg) => row(hg.raw, hg)).join("") : recs.map((g) => row(g)).join("")}</tbody>
    </table></div>
  </div>`;
}

// CBB game log tab. Before this the CBB popup fell through to the NFL log and showed "No game log yet."
function cbbLogBlock(focus) {
  const d = logHistData(focus);
  if (!d || d.loading) return '<div class="muted">Loading the CBB game log…</div>';
  if (!d.games.length) return '<div class="muted">No CBB game log for this player yet.</div>';
  const games = logHistRangeGames(d);
  const stat = focus?.stat || "";
  const key = cbbStatKey(stat);
  const ln = logHistLine(focus);
  const rows = games.map((hg) => {
    const g = hg.raw;
    const v = hg.value;
    return '<tr' + logHistRowAttrs(d, hg) + ">"
      + "<td>" + escapeHtml(shortLogDate(hg.date)) + "</td>"
      + '<td class="match">' + (hg.home ? "vs" : "@") + " " + escapeHtml(hg.opp) + logHistTeamBadge(d, hg) + "</td>"
      + "<td>" + escapeHtml(String(g["W/L"] || "")) + "</td>"
      + "<td>" + (hg.min ?? "—") + "</td>"
      + '<td class="' + propMark(v, { line: ln }) + '">' + (key ? (v == null ? "—" : v) : "—") + "</td>"
      + "<td>" + (g.PTS ?? "—") + "</td>"
      + "<td>" + (g.REB ?? "—") + "</td>"
      + "<td>" + (g.AST ?? "—") + "</td>"
      + "<td>" + (g["3sPM"] ?? "—") + "</td>"
      + "<td>" + (g.STL ?? "—") + "</td>"
      + "<td>" + (g.BLK ?? "—") + "</td>"
      + "<td>" + (g.TOV ?? "—") + "</td>"
      + "<td>" + (g.PF ?? "—") + "</td>"
      + "<td>" + (g.FP ?? "—") + "</td>"
      + "</tr>";
  }).join("");
  const search = '<input type="search" class="log-q" placeholder="Search opponent or date…" style="margin:0 0 8px;width:220px;max-width:100%;padding:6px 10px;background:var(--panel);border:1px solid var(--line);border-radius:8px;color:var(--text);" />';
  return '<div class="dfs-wrap">'
    + logHistTop(focus)
    + '<div class="popup-h">CBB game log</div>'
    + '<div class="corr-why">' + games.length + " game" + (games.length === 1 ? "" : "s") + " this season, newest on top. Click any column header to sort. Prop is " + escapeHtml(stat || "this bet") + ".</div>"
    + search
    + '<div class="log-scroll"><table class="popup-table popup-logs dfs-log">'
    + '<thead><tr><th data-sort="date">Date</th><th data-sort="opp">Opp</th><th>W/L</th><th data-sort="min">Min</th><th data-sort="prop">Prop</th><th data-sort="pts">Pts</th><th data-sort="reb">Reb</th><th data-sort="ast">Ast</th><th>3PM</th><th>Stl</th><th>Blk</th><th>TO</th><th>PF</th><th>FP</th></tr></thead>'
    + "<tbody>" + rows + "</tbody></table></div></div>";
}

function nbaUsageBlock(name) {
  const recs = nbaLogs(name);
  if (!recs.length) return state.nbaLogLoading ? `<div class="muted">Loading the 2026-27 game log…</div>` : `<div class="muted">No 2026-27 games yet.</div>`;
  const avg = (list, key) => {
    const nums = list.map((g) => Number(g[key])).filter((n) => Number.isFinite(n));
    if (!nums.length) return "—";
    return (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(1);
  };
  const windows = [
    ["Last", recs.slice(0, 1)],
    ["L5", recs.slice(0, 5)],
    ["Season", recs],
  ];
  const keys = [["Min", "min"], ["Pts", "pts"], ["Reb", "reb"], ["Ast", "ast"], ["PF", "pf"], ["3PM", "fg3"], ["FTM", "ftm"]];
  const body = keys.map(([lab, key]) => `<tr><td>${lab}</td>${windows.map(([, list]) => `<td>${avg(list, key)}</td>`).join("")}</tr>`).join("");
  return `<div class="popup-h">2026-27 averages</div>
    <div class="log-scroll"><table class="popup-table">
      <thead><tr><th>Stat</th><th>Last</th><th>L5</th><th>Season (${recs.length})</th></tr></thead>
      <tbody>${body}</tbody>
    </table></div>`;
}

function nbaFormNote(focus) {
  if ((sportOf(focus) !== "NBA" && sportOf(focus) !== "CBB") || focus.line == null) return "";
  const hit = nbaRecentHit(focus, 5);
  if (!hit) return state.nbaLogLoading ? `<div class="bet-form">Checking the last 5 games…</div>` : "";
  const side = String(focus.side || "Over").toLowerCase() === "under" ? "under" : "over";
  const line = displayLine(focus) ?? focus.line;
  return `<div class="bet-form">Last 5: ${hit.hits} of ${hit.graded} were ${side} ${escapeHtml(String(line))}.</div>`;
}

function nbaDvpFor(focus) {
  if (sportOf(focus) !== "NBA") return null;
  const roster = nbaRosterOf(focus.player);
  const oppCode = upcomingOpp(focus);
  const rosterOpp = roster?.opp ? (nbaTeam(roster.opp)?.abbr || String(roster.opp).toUpperCase()) : "";
  const oppMatches = !oppCode || !rosterOpp || oppCode === rosterOpp;
  const rank = parseInt(String(roster?.dvpRank || "").replace(/[^\d]/g, ""), 10);
  if (roster && oppMatches && Number.isFinite(rank) && rank > 0) {
    return {
      from: "sheet",
      opp: oppCode || rosterOpp,
      pos: roster.pos || "",
      rank,
      proj: roster.dvpProj,
    };
  }
  if (!state.nbaIntel || !oppCode) return null;
  const logs = nbaLogs(focus.player);
  const family = { PG: "G", SG: "G", G: "G", SF: "F", PF: "F", F: "F", C: "C" };
  const intelLogs = (state.nbaIntel?.logs || {})[normName(focus.player)] || [];
  const intelPos = intelLogs.find((g) => g.pos)?.pos || nbaIntelInjuryOf(focus.player)?.pos || "";
  const pos = family[(logs[0]?.pos || roster?.pos || nbaLineup(focus.home_team).concat(nbaLineup(focus.away_team)).find((p) => normName(p.name) === normName(focus.player))?.pos || intelPos || "").toUpperCase()];
  if (!pos) return null;
  const dvpBoard = nbaIntelDvpBoard(oppCode);
  const board = dvpBoard?.pos?.[pos] || null;
  if (!board) return null;
  return { opp: oppCode, pos, games: dvpBoard.games, board };
}

function postedBookLine(row, book) {
  if (!row || !book) return null;
  const raw = row.dfs?.[book]?.line ?? row.books?.[book]?.line;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

function lockPopupLine(row, side, want, book) {
  const own = Number(row.line);
  const sameLine = Number.isFinite(own) && Math.abs(own - want) <= 0.26;
  const sameSide = !side || String(row.side || "") === String(side);
  if (sameLine && sameSide) {
    return book ? { ...row, popupBook: book, popupLine: want } : row;
  }
  const next = { ...row, side: side || row.side, line: want, popupLine: want, popupBook: book || "" };
  next.pp_tier = "";
  next.is_alternate = false;
  next.pct_to_hit = null;
  next.sheet_over = null;
  next.sheet_under = null;
  next.pp_sheet_edge = null;
  next.pct_raw = null;
  next.pct_ud = null;
  next.hit_model = "";
  return next;
}

function choosePopupFocus(mine, eventId, market, side, line, book) {
  const want = line === "" || line == null ? null : Number(line);
  const sideOk = (r) => !side || String(r.side || "") === String(side);
  const statOk = (r) => {
    if (!market) return true;
    return String(r.market || "") === String(market)
      || String(r.stat || "") === String(market)
      || samePropStat(r.stat, market)
      || samePropStat(r.market, market);
  };
  const demon = (r) => r.pp_tier === "Demon" || r.pp_tier === "Goblin" || r.pp_tier === "Alternate" || r.is_alternate;
  let pool = mine.filter((r) => sideOk(r) && statOk(r));
  if (!pool.length) pool = mine.filter(statOk);
  if (!pool.length) pool = mine.filter(sideOk);
  if (eventId) {
    const ev = pool.filter((r) => String(r.event_id || "") === String(eventId));
    if (ev.length) pool = ev;
  }
  if (book && Number.isFinite(want)) {
    const statPool = mine.filter(statOk);
    const near = (n) => Number.isFinite(Number(n)) && Math.abs(Number(n) - want) <= 0.26;
    const ownHits = statPool.filter((r) => near(r.line));
    const sideOwn = ownHits.filter(sideOk).sort((a, b) => Number(demon(a)) - Number(demon(b)));
    if (sideOwn.length) return lockPopupLine(sideOwn[0], side, want, book);
    const postedHits = statPool.filter((r) => near(postedBookLine(r, book)));
    const sidePosted = postedHits.filter(sideOk);
    const postedPick = (sidePosted[0] || postedHits[0]);
    if (postedPick) return lockPopupLine(postedPick, side, want, book);
    if (ownHits.length) return lockPopupLine(ownHits[0], side, want, book);
    const base = pool[0] || statPool[0] || mine[0];
    if (base) return lockPopupLine(base, side, want, book);
  }
  if (!pool.length) return mine[0];
  if (!Number.isFinite(want)) return pool[0];
  const ownDist = (r) => {
    const n = Number(r.line);
    return Number.isFinite(n) ? Math.abs(n - want) : 99;
  };
  const exact = pool.filter((r) => ownDist(r) <= 0.26).sort((a, b) => Number(demon(a)) - Number(demon(b)) || ownDist(a) - ownDist(b));
  if (exact.length) return exact[0];
  const closest = pool.slice().sort((a, b) => ownDist(a) - ownDist(b) || Number(demon(a)) - Number(demon(b)))[0];
  if (closest && ownDist(closest) > 0.51) return lockPopupLine(closest, side, want, "");
  return closest || pool[0];
}

function openStandardPoints(player) {
  const all = state.data?.props || [];
  const key = nameKey(player);
  const mine = all.filter((r) => nameKey(r.player) === key);
  const points = (r) => {
    const s = String(r.stat || "").toLowerCase().replace(/[^a-z]/g, "");
    return s === "points" || s === "pts" || s === "playerpoints";
  };
  const standard = (r) => (!r.pp_tier || r.pp_tier === "Standard") && !r.is_alternate;
  const fairDist = (r) => {
    const p = Number(r.pct_to_hit);
    return Number.isFinite(p) ? Math.abs(p - 50) : 40;
  };
  let pool = mine.filter((r) => points(r) && standard(r) && r.side === "Over" && r.dfs?.prizepicks);
  if (!pool.length) pool = mine.filter((r) => points(r) && standard(r) && r.side === "Over");
  if (!pool.length) pool = mine.filter((r) => points(r) && standard(r));
  if (!pool.length) pool = mine.filter((r) => points(r) && r.side === "Over");
  pool.sort((a, b) => fairDist(a) - fairDist(b));
  const pick = pool[0];
  if (!pick) {
    openPlayerPopup(player, "", "Points", "Over");
    return;
  }
  openPlayerPopup(
    pick.player,
    pick.event_id || "",
    pick.stat || "Points",
    pick.side || "Over",
    pick.line,
    pick.dfs?.prizepicks ? "prizepicks" : ""
  );
}

function openPlayerPopup(player, eventId, market, side, line, book, opts) {
  const navOpts = opts || {};
  if (!navOpts.preserveTab) state.popupTab = "bet";
  const popupKey = `${player}|${eventId || ""}|${market || ""}|${side || ""}|${line ?? ""}|${book || ""}`;
  if (state.popupKey !== popupKey) {
    state.popupChartAll = false;
    state.popupTab = state.popupTab && state.popupKey.startsWith(`${player}|`) ? state.popupTab : "bet";
  }
  window.nbaPastBox?.preparePopup(popupKey);
  state.popupKey = popupKey;
  const all = state.data?.props || [];
  const key = nameKey(player);
  const mine = all.filter((r) => r.player === player || nameKey(r.player) === key);
  let focus = choosePopupFocus(mine, eventId, market, side, line, book);
  if (!focus) {
    const meta = intelPlayer(player);
    const inj = (state.intel?.injuries || []).find((i) => i.name === player || i.gsis_id === meta?.gsis_id);
    const nba = nbaLogs(player);
    const rosterHit = nbaRosterOf(player);
    const nbaInj = rosterHit?.injury || rosterHit?.comment
      ? { name: player, status: rosterHit.injury || "Note", injury: rosterHit.comment || rosterHit.injury, headshot: rosterHit.headshot, team: rosterHit.team }
      : (state.nbaIntel?.injuries || []).find((i) => normName(i.name) === normName(player));
    if (!meta && !inj && !nba.length && !nbaInj && !rosterHit) return;
    focus = {
      player,
      sport: nba.length || nbaInj || rosterHit ? "NBA" : "",
      headshot: meta?.headshot || inj?.headshot || nbaInj?.headshot || rosterHit?.headshot,
      position: rosterHit?.pos || "",
      gsis_id: meta?.gsis_id || inj?.gsis_id,
      game: meta ? `${meta.team} ${meta.pos}` : (nbaInj?.team || rosterHit?.team || ""),
      injury: inj ? { status: inj.report_status, injury: inj.report_injury, week: inj.week, season: inj.season }
        : nbaInj ? { status: nbaInj.status, injury: nbaInj.injury } : null,
      books: {}, dfs: {},
    };
  }
  const edge = rowEdge(focus);
  const shownLine = displayLine(focus);
  const quoteRows = mine.filter((r) => {
    if (!samePropStat(r.stat, focus.stat)) return false;
    if (!focus.game && !focus.home_team && !focus.away_team) return true;
    if (!r.game && !r.home_team && !r.away_team) return true;
    if (r.game && focus.game && r.game === focus.game) return true;
    return sameGame(r, focus);
  });
  const bookLine = Number(focus.line);
  const wholePush = isWholeLine(shownLine) && Number.isFinite(bookLine) && Math.abs(bookLine - Number(shownLine)) > 0.2;
  const pushNote = wholePush
    ? `<div class="corr-why">PrizePicks ${escapeHtml(focus.side || "")} ${shownLine} pushes on exactly ${shownLine}. Cash needs ${String(focus.side || "").toLowerCase() === "under" ? `${Number(shownLine) - 1} or fewer` : `${Number(shownLine) + 1} or more`}. Books at ${bookLine} are a different bet.</div>`
    : "";
  const oppSide = focus.side === "Over" ? "Under" : focus.side === "Under" ? "Over" : focus.side === "Yes" ? "No" : focus.side === "No" ? "Yes" : "";
  // Opposite side must be the SAME line (and, when the popup is locked to a book, that
  // book's posted line) so "Add Over" / "Add Under" never jumps to another line or a
  // PrizePicks Demon / Goblin row. Otherwise fall back to the focused row itself.
  const oppFocusLine = Number(focus.popupLine ?? focus.line);
  const oppBook = focus.popupBook || "";
  const oppLineOf = (r) => {
    if (oppBook) {
      const posted = postedBookLine(r, oppBook);
      if (posted != null) return posted;
    }
    return Number(r.line);
  };
  const oppSameLine = (r) => r.stat === focus.stat && r.side === oppSide
    && Number.isFinite(oppFocusLine) && Math.abs(oppLineOf(r) - oppFocusLine) <= 0.01
    && (!oppBook || postedBookLine(r, oppBook) != null || Math.abs(Number(r.line) - oppFocusLine) <= 0.01);
  const oppScore = (r) => (r.game === focus.game ? 0 : 2) + (oppBook && postedBookLine(r, oppBook) == null ? 1 : 0)
    + ((r.pp_tier === "Demon" || r.pp_tier === "Goblin" || r.pp_tier === "Alternate") ? 0.5 : 0);
  let oppRow = oppSide ? (mine.filter(oppSameLine).sort((a, b) => oppScore(a) - oppScore(b))[0] || null) : null;
  if (oppRow && oppBook) oppRow = { ...oppRow, popupBook: oppBook, popupLine: oppFocusLine };
  focus = { ...focus, books: mergeBooks(focus.books) };
  if (oppRow) oppRow = { ...oppRow, books: mergeBooks(oppRow.books) };
  const bookKeys = unique([...Object.keys(focus.books || {}), ...Object.keys(oppRow?.books || {})]).sort();
  const dfs = Object.entries(focus.dfs || {});
  const oppDfs = Object.entries(oppRow?.dfs || {});
  const othersShown = standardishLines(mine.filter((r) => !(r.event_id === focus.event_id && r.stat === focus.stat && r.side === focus.side)));
  const othersAdded = popupMissingStandardLines(mine, focus, othersShown);
  // Existing lines keep their places; added standard lines go after them so the 18-chip / 20-row caps
  // never push out a line that was shown before.
  const byRank = (a, b) => propTypeRank(a.stat) - propTypeRank(b.stat) || String(a.stat).localeCompare(String(b.stat));
  const others = [...othersShown.slice().sort(byRank), ...othersAdded.slice().sort(byRank)];
  const chipCap = othersAdded.length ? Math.max(18, othersShown.length + othersAdded.length) : 18;
  const lineCap = othersAdded.length ? Math.max(20, othersShown.length + othersAdded.length) : 20;
  const meta = intelPlayer(player);
  const rosterNow = sportOf(focus) === "NBA" ? nbaRosterOf(player) : null;
  if (rosterNow) {
    if (!focus.headshot) focus.headshot = rosterNow.headshot;
    if (!focus.position) focus.position = rosterNow.pos;
  }
  const pos = focus.position || focus.nfl_pos || meta?.pos || rosterNow?.pos || "";
  const gsis = focus.gsis_id || meta?.gsis_id;
  const recs = intelLogs(gsis);
  if (state.logHistPlayer !== player) {
    state.logHistPlayer = player;
    if (state.logHist) { state.logHist.vsOpp = false; state.logHist.venue = ""; state.logHist.minMin = ""; }
  }
  const chartRecs = logHistChartRecs(focus, sportOf(focus) === "NBA" ? nbaChartRecs(player) : recs);
  const relatedNews = sportOf(focus) === "NBA"
    ? nbaNewsFor(focus)
    : (state.intel?.news || []).filter((n) => (n.players || []).includes(gsis) || (n.headline || "").toLowerCase().includes(String(player).toLowerCase()));
  const liveInj = focus.injury?.status ? focus.injury : (() => {
    if (sportOf(focus) === "NBA") {
      const hit = nbaRosterOf(player);
      if (hit?.injury || hit?.comment) return { status: hit.injury || "Note", injury: hit.comment || hit.injury };
      const intel = (state.nbaIntel?.injuries || []).find((i) => normName(i.name) === normName(player));
      return intel ? { status: intel.status, injury: intel.injury || intel.detail } : null;
    }
    const hit = (state.intel?.injuries || []).find((i) => i.gsis_id === gsis || nameKey(i.name) === nameKey(player));
    if (!hit || (hit.season && Number(hit.season) !== currentSeason())) return null;
    return { status: hit.report_status, injury: hit.report_injury, week: hit.week, season: hit.season };
  })();
  if (liveInj && !focus.injury) focus.injury = liveInj;
  const kProps = kalshiPropsForPlayer(player);
  const logBlock = sportOf(focus) === "NBA"
    ? nbaLogBlock(player, focus)
    : sportOf(focus) === "CBB"
      ? cbbLogBlock(focus)
      : (recs.length ? contextLog(recs, focus) : `<div class="muted">No game log yet.</div>`);
  const newsBlock = relatedNews.length ? `<h4 class="popup-h">News</h4>
    ${relatedNews.slice(0, 6).map((n) => `<div class="popup-stat" style="margin-bottom:8px"><b>${escapeHtml(n.source || "")} · ${escapeHtml(n.published || "")}</b>
      <a href="${escapeHtml(n.url || "#")}" target="_blank" rel="noopener">${escapeHtml(n.headline || "")}</a></div>`).join("")}` : "";
  const injBlock = liveInj ? `<div class="popup-stat" style="margin-bottom:12px"><b>Injury</b>${injPill(liveInj)} ${escapeHtml(liveInj.injury || "")}${liveInj.week ? ` · ${liveInj.season || ""}w${liveInj.week}` : ""}</div>` : "";
  const newsNote = relatedNews.length ? `<div class="popup-stat" style="margin-bottom:12px"><b>Injury / news</b>${relatedNews.slice(0, 3).map((n) => `<div><a href="${escapeHtml(n.url || "#")}" target="_blank" rel="noopener">${escapeHtml(n.headline || "")}</a><div class="corr-why">${escapeHtml(n.source || "")} · ${escapeHtml(n.published || "")}</div></div>`).join("")}</div>` : "";

  const propChips = others.slice(0, chipCap).map((r) => {
    const e = rowEdge(r);
    return `<button type="button" class="prop-chip" data-player="${escapeHtml(r.player)}" data-event="${escapeHtml(r.event_id || "")}" data-market="${escapeHtml(r.market || r.stat || "")}" data-side="${escapeHtml(r.side || "")}" data-line="${displayLine(r) ?? r.line ?? ""}">
      ${sideTag(r.side)}<b>${displayLine(r) ?? "—"}</b><span>${escapeHtml(r.stat || "")}</span><em class="${edgeClass(e)}">${e == null ? "—" : (e > 0 ? "+" : "") + e.toFixed(1)}</em>
    </button>`;
  }).join("");

  $("popupCard").innerHTML = `
    <div class="popup-top">
      <div class="popup-id">
        <div class="popup-name">${headshotTag(focus.headshot)} <span>${escapeHtml(focus.player)}</span>${posTag(focus)}${liveInj ? injPill(liveInj) : ""}</div>
        <div class="popup-sub"><span class="sport-tag ${escapeHtml(String(focus.sport || "").toLowerCase())}">${escapeHtml(focus.sport || "")}</span>${escapeHtml(matchup(focus))} · ${escapeHtml(sportOf(focus) === "CBB" ? cbbPopupWhen(focus) : fmtWhen(focus.commence_time))}${scriptLine(focus) ? ` · ${escapeHtml(scriptLine(focus))}` : ""}</div>
      </div>
      <div class="popup-top-actions">
        ${state.popupList && state.popupList.length > 1 && state.popupIdx >= 0 ? `<div class="popup-nav" aria-label="Navigate players"><button type="button" class="popup-nav-btn" id="popupPrev" ${state.popupIdx <= 0 ? "disabled" : ""} aria-label="Previous player" title="Previous player (←)">‹</button><span class="popup-nav-pos">${state.popupIdx + 1} / ${state.popupList.length}</span><button type="button" class="popup-nav-btn" id="popupNext" ${state.popupIdx >= state.popupList.length - 1 ? "disabled" : ""} aria-label="Next player" title="Next player (→)">›</button></div>` : ""}
        <button type="button" class="popup-x" id="popupClose" aria-label="Close">✕</button>
      </div>
    </div>
    ${state.popupList && state.popupList.length > 1 && state.popupIdx >= 0 ? `<div class="popup-swipe-hint">Swipe left/right for next player</div>` : ""}
    <div class="popup-bet ${focus.side === "Over" || focus.side === "Yes" ? "over" : focus.side === "Under" || focus.side === "No" ? "under" : ""}">
      <div class="bet-kicker">This bet${(() => { const o = viewOffer(focus); const meta = BOOK_BY_KEY[o.bookKey]; return meta ? ` · ${meta.name}` : ""; })()}</div>
      <div class="bet-hero">
        <div class="bet-main">
          ${sideTag(focus.side)}
          <div>
            <div class="bet-line">${shownLine ?? "—"}</div>
            <div class="bet-stat">${escapeHtml(focus.stat || "")}</div>
          </div>
        </div>
        <div class="bet-rail">
          <div><span>To hit</span><b class="${pctClass(hitPct(focus))}">${hitPct(focus) != null ? hitPct(focus).toFixed(1) + "%" : "—"}</b></div>
          <div><span>Edge</span><b class="${edgeClass(edge)}">${edge == null ? "—" : (edge > 0 ? "+" : "") + edge.toFixed(1)}</b></div>
          <div class="l5-tile"><span>Last 5</span><b>${(() => { const s = splitStats(chartRecs, focus.stat, focus.line, focus.side); return s?.L5?.n ? `${s.L5.hits} of ${s.L5.n}` : "—"; })()}</b><em>${(() => { const s = splitStats(chartRecs, focus.stat, focus.line, focus.side); return s?.L5?.avg != null ? `avg ${s.L5.avg}` : ""; })()}</em></div>
        </div>
        <div class="bet-actions">
          ${likeButton(pickFromRow(focus, viewOffer(focus)), "hero")}
          ${(() => {
            if (!oppSide) return "";
            const src = oppRow || focus;
            const offer = viewOffer(src);
            const line = boardLine(focus.stat, displayLine(src) ?? src.line, displayLine(focus) ?? focus.line);
            const pick = pickFromRow({ ...focus, side: oppSide, line }, { bookKey: offer.bookKey, line, price: offer.price });
            return likeButton(pick, "hero", oppSide);
          })()}
        </div>
      </div>
      ${nbaFormNote(focus)}
      ${(() => { const foot = betContextFoot(focus); return foot ? `<div class="bet-foot"><div class="bet-sub">${foot}</div></div>` : ""; })()}
    </div>
    ${propChips ? `<div class="prop-switch"><span>Also</span><div class="prop-track">${propChips}</div><button type="button" class="also-more" data-also-more aria-label="Show more bets">›</button></div>` : ""}
    <div class="pop-tabs">
      <button type="button" class="pop-tab on" data-pop-tab="bet">Bet</button>
      <button type="button" class="pop-tab" data-pop-tab="chart">Chart</button>
      <button type="button" class="pop-tab" data-pop-tab="log">Game log</button>
      <button type="button" class="pop-tab" data-pop-tab="usage">Usage</button>
      <button type="button" class="pop-tab" data-pop-tab="dvp">DVP</button>
      <button type="button" class="pop-tab" data-pop-tab="projections">Projections</button>
      <button type="button" class="pop-tab" data-pop-tab="lines">Lines</button>
    </div>
    <div class="pop-body">
    <div class="pop-pane" data-pop-pane="bet">
    ${pushNote}
    ${injBlock}
    <div class="bet-desk">
      <div class="popup-stat sum-card">${betSummary(focus, chartRecs, oppRow)}</div>
      <div class="bet-recent">
        ${renderSplitChart(focus, chartRecs, "recent") || `<div class="muted">${sportOf(focus) === "NBA" ? (state.nbaLogLoading ? "Loading the 2026-27 game log…" : "No 2026-27 games for this stat yet.") : "No recent games for this stat yet."}</div>`}
        ${renderSplitChart(focus, chartRecs, "splits") || ""}
      </div>
    </div>
    ${newsNote}
    </div>
    <div class="pop-pane" data-pop-pane="chart" hidden>
    ${renderSplitChart(focus, chartRecs, "full") || `<div class="muted">${sportOf(focus) === "NBA" ? (state.nbaLogLoading ? "Loading the 2026-27 game log…" : "No 2026-27 games for this stat yet.") : "No chart for this stat yet."}</div>`}
    </div>
    <div class="pop-pane" data-pop-pane="log" hidden>
    ${logBlock}
    </div>
    <div class="pop-pane" data-pop-pane="usage" hidden>
    ${sportOf(focus) === "NBA" ? nbaUsageBlock(player) : usageDetail(recs, pos || meta?.pos, focus)}
    </div>
    <div class="pop-pane" data-pop-pane="dvp" hidden>
    ${(() => {
      const nba = nbaDvpFor(focus);
      if (nba?.from === "sheet") {
        const soft = nba.rank <= 10;
        const tough = nba.rank >= 21;
        const proj = nba.proj != null ? ` About ${Number(nba.proj).toFixed(1)} fantasy points allowed to this spot.` : "";
        return `<div class="popup-stat"><b>${escapeHtml(nba.opp || "Opponent")} vs ${escapeHtml(nba.pos || "this spot")}</b>
          DVP rank ${dvpRankPill(nba.rank)} of 30.${proj}
          <div class="corr-why">${soft ? "Soft matchup. Rank 1–10 allows the most." : tough ? "Tough matchup. Rank 21–30 allows the least." : "Middle of the pack."} Rank 1 allows the most.</div>
        </div>`;
      }
      if (nba?.board) {
        const pts = nba.board.pts;
        const soft = pts && pts.rank <= Math.ceil(pts.of / 3);
        return `<div class="popup-stat"><b>${escapeHtml(nba.opp)} vs ${escapeHtml(nba.pos)}</b>
          Allows ${pts?.avg ?? "—"} pts · ${nba.board.reb?.avg ?? "—"} reb · ${nba.board.ast?.avg ?? "—"} ast per game to ${escapeHtml(nba.pos)}
          <div class="corr-why">Pts rank ${pts?.rank ?? "—"} of ${pts?.of ?? "—"}. ${soft ? "Soft matchup." : "Tougher matchup."} ${nba.games || 0} games in the sample.</div>
        </div>`;
      }
      const d = dvpFor(focus);
      if (!d) return `<div class="muted">DVP needs an opponent and a position. NFL uses QB/RB/WR/TE. NBA uses G/F/C from the recent logs.</div>`;
      const soft = d.rank <= 10;
      return `<div class="popup-stat"><b>${escapeHtml(d.opp)} vs ${escapeHtml(d.pos)}</b>
        Allows ${d.avg} ${escapeHtml(d.stat)} per game to ${escapeHtml(d.pos)} · rank ${d.rank} of ${d.of}
        <div class="corr-why">${soft ? "Soft matchup (top 10 allowed)." : "Tougher matchup."}</div>
      </div>`;
    })()}
    </div>
    <div class="pop-pane" data-pop-pane="projections" hidden>
    ${renderSportProjectionsPane(focus)}
    </div>
    <div class="pop-pane" data-pop-pane="lines" hidden>
    ${newsBlock}
    ${focus.fantasy_cmp ? `<div class="corr-why" style="margin-bottom:8px">
      Scoring convert: ${
        focus.fantasy_cmp.mode === "ppr_vs_half"
          ? `football PPR vs half-PPR using true rec avg ${focus.fantasy_cmp.recs}`
          : focus.fantasy_cmp.mode === "ppr_vs_half_no_recs"
            ? "football PPR vs half-PPR (no receptions true line yet)"
            : focus.fantasy_cmp.mode === "mlb_hitter"
              ? `MLB convert using true avgs BB ${focus.fantasy_cmp.walks ?? 0} / 2B ${focus.fantasy_cmp.doubles ?? 0} / SB ${focus.fantasy_cmp.steals ?? 0}`
              : focus.fantasy_cmp.mode === "mlb_hitter_no_avgs"
                ? "MLB scorer differs on BB / 2B / SB — no true lines yet"
                : "same scoring"
      }.
      PP ${focus.fantasy_cmp.pp ?? "—"} · UD ${focus.fantasy_cmp.ud ?? "—"}
      · UD as PP ${focus.fantasy_cmp.ud_as_pp ?? "—"}
      · PP as UD ${focus.fantasy_cmp.pp_as_ud ?? "—"}.
    </div>` : ""}
    ${lineBoardHtml(quoteRows, focus)}
    <div class="ex-popup-links" style="margin:12px 0 8px">
      <button type="button" class="tab on" id="popupSlip">Add to PP slip</button>
      <a class="tab" href="${ppSlipLink(focus)}" target="_blank" rel="noopener">Open this pick in PrizePicks</a>
      ${(() => {
        const out = [];
        const ko = kalshiOffer(focus);
        const kUrl = ko?.url || (kProps[0] ? kalshiMarketUrl(kProps[0]) : "");
        if (kUrl) out.push(`<a class="tab" href="${escapeHtml(kUrl)}" target="_blank" rel="noopener">Kalshi ↗</a>`);
        const pmHit = polymarketMatch(focus);
        if (pmHit?.market) {
          out.push(`<a class="tab" href="${escapeHtml(polymarketUrl(pmHit.market))}" target="_blank" rel="noopener">Polymarket ↗</a>`);
        } else if (focus.books?.polymarket) {
          out.push(`<a class="tab" href="${EXCHANGE_SITE_URLS.polymarket}" target="_blank" rel="noopener">Polymarket ↗</a>`);
        }
        if (focus.books?.novig?.price != null) {
          const cp = exchangeCopyText(focus, "novig", focus.side, focus.books.novig.price);
          out.push(`<button type="button" class="tab copy-bet-btn" data-copy="${escapeHtml(cp)}">Copy Novig</button><a class="tab" href="${EXCHANGE_SITE_URLS.novig}" target="_blank" rel="noopener">Novig ↗</a>`);
        }
        if (focus.books?.prophetx?.price != null) {
          const cp = exchangeCopyText(focus, "prophetx", focus.side, focus.books.prophetx.price);
          out.push(`<button type="button" class="tab copy-bet-btn" data-copy="${escapeHtml(cp)}">Copy ProphetX</button><a class="tab" href="${EXCHANGE_SITE_URLS.prophetx}" target="_blank" rel="noopener">ProphetX ↗</a>`);
        }
        const sbOrder = ["draftkings", "fanduel", "williamhill_us", "betmgm", "betrivers", "espnbet", "fanatics", "hardrockbet"];
        let sbShown = 0;
        for (const sbk of sbOrder) {
          if (sbShown >= 5) break;
          if (!focus.books?.[sbk]) continue;
          const bHtml = bookBetBtnHtml(focus, sbk, { line: focus.books[sbk]?.line ?? focus.line });
          if (bHtml) { out.push(bHtml); sbShown++; }
        }
        return out.join("");
      })()}
    </div>
    ${kProps.length ? `<h4 style="margin:16px 0 8px"><span class="vol-src-tag kal">KAL</span>Kalshi volume</h4>
      <table class="popup-table">
        <thead><tr><th>Market</th><th>Yes ¢</th><th>$ Vol</th><th>% game</th></tr></thead>
        <tbody>${kProps.slice(0, 8).map((m) => `<tr>
          <td><a class="mkt-link" href="${escapeHtml(kalshiMarketUrl(m))}" target="_blank" rel="noopener">${escapeHtml((m.title || "").slice(0, 64))}<span class="ext-arr">↗</span></a></td>
          <td>${m.implied != null ? m.implied + "¢" : "—"}</td>
          <td>${moneyShort(m.dollar) || "—"}</td>
          <td>${m.pct_event != null ? m.pct_event + "%" : "—"}</td>
        </tr>`).join("")}</tbody>
      </table>` : ""}
    ${(() => {
      const pKey = nameKey(focus.player);
      const pmList = (state.pmByFull?.get(pKey) || []).filter((m) => Number(m.dollar || 0) > 0 || Number(m.liquidity || 0) > 0)
        .slice().sort((a, b) => (Number(b.dollar) || 0) - (Number(a.dollar) || 0));
      if (!pmList.length) return "";
      return `<h4 style="margin:16px 0 8px"><span class="vol-src-tag pm">PM</span>Polymarket volume</h4>
      <table class="popup-table">
        <thead><tr><th>Market</th><th>Yes ¢</th><th>$ Vol</th><th>24h $</th></tr></thead>
        <tbody>${pmList.slice(0, 8).map((m) => `<tr>
          <td><a class="mkt-link" href="${escapeHtml(polymarketUrl(m))}" target="_blank" rel="noopener">${escapeHtml((m.title || "").slice(0, 64))}<span class="ext-arr">↗</span></a></td>
          <td>${m.implied != null ? m.implied + "¢" : "—"}</td>
          <td>${moneyShort(m.dollar) || "—"}</td>
          <td>${moneyShort(m.dollar_24h) || "—"}</td>
        </tr>`).join("")}</tbody>
      </table>`;
    })()}
    ${others.length ? `<h4 style="margin:16px 0 8px">Other standard-ish lines</h4>
    <div class="corr-why">Click a row to open that bet.</div>
    <table class="popup-table">
      <thead><tr><th>Stat</th><th>Side</th><th>Line</th><th>% to hit</th></tr></thead>
      <tbody>
        ${others.slice(0, lineCap).map((r) => `<tr class="popup-line" role="button" data-player="${escapeHtml(r.player)}" data-event="${escapeHtml(r.event_id || "")}" data-market="${escapeHtml(r.market || r.stat || "")}" data-side="${escapeHtml(r.side || "")}" data-line="${displayLine(r) ?? r.line ?? ""}">
          <td>${escapeHtml(r.stat)}</td><td>${escapeHtml(r.side)}</td>
          <td>${displayLine(r) ?? "—"}</td><td>${(() => { const p = hitPct(r); return p != null ? p.toFixed(1) + "%" : "—"; })()}</td>
        </tr>`).join("")}
      </tbody>
    </table>` : ""}
    </div>
    </div>
  `;
  $("popup").hidden = false;
  window.nbaPastBox?.restorePopup();
  ensureProjTabData(focus);
  $("popupClose").onclick = closePopup;
  const slipBtn = $("popupSlip");
  if (slipBtn) slipBtn.onclick = () => addToSlip(focus);
  if (state.popupTab && state.popupTab !== "bet") {
    $("popupCard")?.querySelectorAll("[data-pop-tab]").forEach((b) => b.classList.toggle("on", b.dataset.popTab === state.popupTab));
    $("popupCard")?.querySelectorAll("[data-pop-pane]").forEach((p) => { p.hidden = p.dataset.popPane !== state.popupTab; });
  }
  requestAnimationFrame(() => {
    fitAlsoRow();
    requestAnimationFrame(fitAlsoRow);
    const logQ = $("popupCard")?.querySelector(".log-q");
    if (logQ) {
      logQ.oninput = () => applyLogHistFilters();
    }
    applyLogHistFilters();
    $("popupCard")?.querySelectorAll("[data-sort]").forEach((th) => {
      th.style.cursor = "pointer";
      th.onclick = () => {
        const table = th.closest("table");
        const tbody = table?.querySelector("tbody");
        if (!tbody) return;
        const col = [...th.parentElement.children].indexOf(th);
        const asc = th.dataset.dir !== "asc";
        th.dataset.dir = asc ? "asc" : "desc";
        const rows = [...tbody.querySelectorAll("tr")];
        const isDateCol = th.dataset.sort === "date";
        rows.sort((a, b) => {
          const av = a.children[col]?.textContent.trim() || "";
          const bv = b.children[col]?.textContent.trim() || "";
          const aBlank = !av || av === "—";
          const bBlank = !bv || bv === "—";
          if (aBlank && bBlank) return 0;
          if (aBlank) return 1;
          if (bBlank) return -1;
          if (isDateCol) {
            const ad = nbaDateKey(av);
            const bd = nbaDateKey(bv);
            if (ad && bd) return asc ? ad - bd : bd - ad;
          }
          const an = parseFloat(av.replace(/[^0-9.-]/g, ""));
          const bn = parseFloat(bv.replace(/[^0-9.-]/g, ""));
          if (Number.isFinite(an) && Number.isFinite(bn)) return asc ? an - bn : bn - an;
          return asc ? av.localeCompare(bv) : bv.localeCompare(av);
        });
        rows.forEach((r) => tbody.appendChild(r));
      };
    });
  });
  setTimeout(fitAlsoRow, 60);
}

function fitAlsoRow() {
  const row = $("popupCard")?.querySelector(".prop-switch");
  const track = row?.querySelector(".prop-track");
  const more = row?.querySelector("[data-also-more]");
  if (!row || !track || !more) return;
  if (row.classList.contains("open")) {
    more.hidden = false;
    more.textContent = "‹";
    more.setAttribute("aria-label", "Show fewer bets");
    return;
  }
  more.textContent = "›";
  more.setAttribute("aria-label", "Show more bets");
  const overflow = track.scrollWidth > track.clientWidth + 4 || track.scrollHeight > track.clientHeight + 4;
  more.hidden = !overflow;
}
let lastMobileVp = isMobileViewport();
window.addEventListener("resize", () => {
  if (!$("popup")?.hidden) fitAlsoRow();
  const nowMobile = isMobileViewport();
  if (nowMobile !== lastMobileVp) {
    lastMobileVp = nowMobile;
    document.querySelectorAll(".layout-btn").forEach((b) => b.classList.toggle("on", b.dataset.layout === effectiveLayout()));
    showSectionWraps();
    if (state.section === "props") render();
  }
});

document.addEventListener("click", (e) => {
  const chip = e.target.closest(".prop-chip");
  if (chip) {
    openPlayerPopup(chip.dataset.player, chip.dataset.event, chip.dataset.market, chip.dataset.side, chip.dataset.line);
    return;
  }
  const line = e.target.closest("tr.popup-line");
  if (line) {
    openPlayerPopup(line.dataset.player, line.dataset.event, line.dataset.market, line.dataset.side, line.dataset.line);
    return;
  }
  const injHead = e.target.closest(".preview-inj-head");
  if (injHead) {
    const body = injHead.parentElement?.querySelector(".preview-inj-body");
    if (body) body.hidden = !body.hidden;
    injHead.classList.toggle("open", body && !body.hidden);
    return;
  }
  const hotBtn = e.target.closest("[data-hotn]");
  if (hotBtn) {
    state.hotN = Number(hotBtn.dataset.hotn) === 20 ? 20 : 5;
    renderPreview();
    return;
  }
  const pick = e.target.closest("#previewList .preview-game");
  if (pick?.dataset.game) {
    state.previewGame = pick.dataset.game;
    renderPreview();
    return;
  }
  const intelBtn = e.target.closest("#injBody .player-btn, #logsBody .player-btn, #previewMain .player-btn");
  if (intelBtn?.dataset.player) {
    const cardTitle = intelBtn.closest(".preview-card")?.querySelector("h3")?.textContent || "";
    const minutes = intelBtn.dataset.open === "points" || /projected/i.test(cardTitle);
    if (minutes) openStandardPoints(intelBtn.dataset.player);
    else { capturePopupListFromEl(intelBtn); openPlayerPopup(intelBtn.dataset.player, intelBtn.dataset.eid || "", intelBtn.dataset.market || "", intelBtn.dataset.side || "", intelBtn.dataset.line || ""); }
  }
});

$("tbody").addEventListener("click", (e) => {
  const add = e.target.closest(".slip-add");
  if (add) {
    const all = state.data?.props || [];
    const player = add.dataset.player;
    const side = add.dataset.side;
    const stat = add.dataset.stat || "";
    const line = String(add.dataset.line ?? "");
    const eid = add.dataset.eid || "";
    const row = all.find((r) => r.player === player && r.side === side && String(r.stat) === stat && String(r.line ?? "") === line && (!eid || r.event_id === eid))
      || all.find((r) => r.player === player && r.side === side && String(r.stat) === stat && String(r.line ?? "") === line);
    if (row) addToSlip(row);
    else toast("Could not find that prop");
    return;
  }
  const liked = e.target.closest("[data-pick]");
  if (liked) {
    try { togglePick(JSON.parse(decodeURIComponent(liked.getAttribute("data-pick")))); } catch (_) {}
    return;
  }
  const btn = e.target.closest(".player-btn");
  if (!btn) return;
  capturePopupListFromEl(btn);
  openPlayerPopup(btn.dataset.player, btn.dataset.eid, btn.dataset.market, btn.dataset.side, btn.dataset.line, btn.dataset.book);
});
$("slipList")?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-slip]");
  if (!btn) return;
  state.slip.splice(Number(btn.dataset.slip), 1);
  renderSlip();
});
document.addEventListener("click", (e) => {
  const size = e.target.closest("[data-slip-size]");
  if (size) {
    state.slipSize = Number(size.dataset.slipSize);
    renderSlip();
    return;
  }
  if (e.target.closest("#slipClear")) {
    state.slip = [];
    state.corrStacks = [];
    saveSlip();
    saveCorrStacks();
    renderSlip();
    renderBets();
    toast("Bet Slips cleared");
  }
});
$("popup")?.addEventListener("click", (e) => {
  const liked = e.target.closest("[data-pick]");
  if (liked) {
    try { togglePick(JSON.parse(decodeURIComponent(liked.getAttribute("data-pick")))); } catch (_) {}
    return;
  }
  if (e.target.id === "popup") closePopup();
  const also = e.target.closest("[data-also-more]");
  if (also) {
    also.closest(".prop-switch")?.classList.toggle("open");
    fitAlsoRow();
    return;
  }
  if (e.target.closest("[data-log-range], [data-log-vsopp], [data-log-venue]") && logHistClick(e)) return;
  const more = e.target.closest("[data-chart-more]");
  if (more) {
    state.popupChartAll = more.dataset.chartMore !== "less";
    state.popupTab = "chart";
    const parts = (state.popupKey || "").split("|");
    if (parts[0]) openPlayerPopup(parts[0], parts[1], parts[2], parts[3], parts[4], parts[5]);
    return;
  }
  const tab = e.target.closest("[data-pop-tab]");
  if (!tab) return;
  const name = tab.dataset.popTab;
  state.popupTab = name;
  $("popupCard")?.querySelectorAll("[data-pop-tab]").forEach((b) => b.classList.toggle("on", b === tab));
  $("popupCard")?.querySelectorAll("[data-pop-pane]").forEach((p) => { p.hidden = p.dataset.popPane !== name; });
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !slipZoomIsOpen()) closePopup(); });

// Mobile filter toggle
if (window.innerWidth <= 800) {
  const filters = document.querySelector(".filters");
  if (filters && !document.querySelector(".filter-toggle")) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-toggle";
    btn.textContent = "Filters";
    btn.onclick = () => filters.classList.toggle("open");
    filters.parentElement.insertBefore(btn, filters);
  }
}

// Mobile splits collapse + swipe on popup tabs
document.addEventListener("click", (e) => {
  const st = e.target.closest(".splits-toggle");
  if (st) {
    const grid = st.nextElementSibling;
    if (grid?.classList.contains("hit-grid")) grid.classList.toggle("open");
  }
});
let touchStartX = 0;
document.addEventListener("touchstart", (e) => {
  const tabs = e.target.closest(".pop-tabs");
  if (tabs) touchStartX = e.touches[0].clientX;
}, { passive: true });
document.addEventListener("touchend", (e) => {
  if (!touchStartX) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  touchStartX = 0;
  if (Math.abs(dx) < 40) return;
  const tabs = [...document.querySelectorAll(".pop-tab")];
  const on = tabs.findIndex((t) => t.classList.contains("on"));
  if (on < 0) return;
  const next = dx < 0 ? tabs[on + 1] : tabs[on - 1];
  if (next) next.click();
}, { passive: true });

function hideFlagTip() {
  const tip = $("flagTip");
  if (tip) tip.hidden = true;
}
document.addEventListener("mouseover", (e) => {
  const flag = e.target.closest?.(".flag");
  const tip = $("flagTip");
  if (!flag || !tip) return;
  const src = flag.querySelector(".tip-src");
  if (!src) return;
  tip.innerHTML = src.innerHTML;
  tip.hidden = false;
  const r = flag.getBoundingClientRect();
  const tw = tip.offsetWidth || 220;
  const left = Math.min(window.innerWidth - tw - 8, Math.max(8, r.left));
  const top = r.bottom + 8;
  tip.style.left = `${left}px`;
  tip.style.top = `${top}px`;
});
document.addEventListener("mouseout", (e) => {
  if (e.target.closest?.(".flag") && !e.relatedTarget?.closest?.(".flag") && !e.relatedTarget?.closest?.("#flagTip")) {
    hideFlagTip();
  }
});
document.addEventListener("scroll", hideFlagTip, true);

const LOAD_LINES = [
  "Warming up the slate…",
  "Checking the books…",
  "Hiking the props…",
  "Sharpening the edges…",
  "Two-minute drill…",
];

let loaderHold = false;
function setLoader(msg) {
  const el = $("loaderText");
  if (el && msg) el.textContent = msg;
}
function showLoader(msg) {
  const el = $("loader");
  if (!el) return;
  loaderHold = true;
  if (msg) setLoader(msg);
  el.classList.remove("out");
  el.hidden = false;
}
function hideLoader() {
  const el = $("loader");
  loaderHold = false;
  if (!el) return;
  el.classList.add("out");
}
function sportLoadLabel() {
  const sport = ($("sport")?.value || state.sport || "all").toLowerCase();
  if (sport === "all") return "every sport";
  return SPORT_LABEL[sport] || sport.toUpperCase();
}
function whenLoadLabel() {
  const sel = $("when");
  const v = sel?.value || "";
  if (!v) return "every date";
  if (v === "today") return "today";
  if (v === "tomorrow") return "tomorrow";
  return sel?.selectedOptions?.[0]?.textContent?.trim() || "that date";
}
function paintThen(msg, fn) {
  showLoader(msg);
  requestAnimationFrame(() => setTimeout(() => {
    try { fn(); } finally { hideLoader(); }
  }, 40));
}

let lineIdx = 0;
const lineTimer = setInterval(() => {
  if (loaderHold) return;
  lineIdx = (lineIdx + 1) % LOAD_LINES.length;
  setLoader(LOAD_LINES[lineIdx]);
}, 700);

function tagSport(data, sport) {
  const props = (data?.props || []).map((r) => ({ ...r, sport: r.sport || sport }));
  const games = (data?.games || []).map((g) => ({ ...g, sport: g.sport || sport }));
  return { ...data, props, games };
}

async function fetchBoard(url, version) {
  const full = version ? `${url}?v=${encodeURIComponent(version)}` : url;
  const res = await fetch(full, { cache: "no-cache" });
  if (!res.ok) throw new Error(`${url} ${res.status}`);
  return res.json();
}

let loadGen = 0;
function sheetNum(v) {
  const n = parseFloat(String(v ?? "").replace(/[%$,]/g, ""));
  return Number.isFinite(n) ? n : null;
}

function sheetPct(v) {
  const n = sheetNum(v);
  if (n == null) return null;
  const p = n <= 1 ? n * 100 : n;
  if (p < 1 || p > 99) return null;
  return +p.toFixed(1);
}

function ppTierFromOdds(odds) {
  const t = String(odds || "").toLowerCase();
  if (t.includes("demon")) return "Demon";
  if (t.includes("goblin")) return "Goblin";
  if (t.includes("alt") || t === "power" || t === "mm") return "Alternate";
  return "Standard";
}

function fantasyLineKey(player, stat, side, line) {
  const n = Number(line);
  return `${normName(player)}|${normName(stat)}|${String(side || "")}|${Number.isFinite(n) ? n.toFixed(2) : ""}`;
}

async function injectFantasyFromSheet(props) {
  const sports = [...new Set((props || []).map((r) => String(r.sport || "").toUpperCase()))].filter((s) => PP_SHEET_CSV[s]);
  if (!sports.length) return props;
  const byPlayer = new Map();
  (props || []).forEach((r) => {
    const k = `${String(r.sport || "").toUpperCase()}|${normName(r.player)}`;
    if (!normName(r.player)) return;
    const list = byPlayer.get(k) || [];
    list.push(r);
    byPlayer.set(k, list);
  });
  const have = new Set((props || []).filter((r) => isFantasyStat(r.stat) && r.dfs?.prizepicks?.line != null).map((r) =>
    fantasyLineKey(r.player, r.stat, r.side, r.dfs.prizepicks.line)
  ));
  const added = [];
  for (const sport of sports) {
    let parsed = [];
    try {
      const res = await fetch(PP_SHEET_CSV[sport], { cache: "no-cache" });
      if (!res.ok) continue;
      parsed = parseCsvRows(await res.text());
      if (sport === "NBA" && parsed.length) indexNbaSheetProj(parsed);
      if ((sport === "NBA" || sport === "NFL") && parsed.length) indexPpStandardLines(sport, parsed);
    } catch (_) {
      continue;
    }
    parsed.forEach((row) => {
      const stat = String(row["Stat Type"] || "").trim();
      if (!isFantasyStat(stat)) return;
      const player = String(row["Player Name"] || "").trim();
      if (!player) return;
      let side = String(row["Bet Tag"] || "").trim();
      if (/^(more|higher)$/i.test(side)) side = "Over";
      else if (/^(less|lower)$/i.test(side)) side = "Under";
      else if (!/^(over|under|yes|no)$/i.test(side)) {
        const over = sheetPct(row["Edge % Over"]);
        const under = sheetPct(row["Edge % Under"]);
        side = (under || 0) > (over || 0) ? "Under" : "Over";
      } else side = side.charAt(0).toUpperCase() + side.slice(1).toLowerCase();
      const line = sheetNum(row["Line Score"]);
      if (line == null) return;
      const key = fantasyLineKey(player, stat, side, line);
      if (have.has(key)) return;
      have.add(key);
      const sibs = byPlayer.get(`${sport}|${normName(player)}`) || [];
      const sib = sibs.find((r) => r.dfs?.prizepicks && r.home_team && r.away_team)
        || sibs.find((r) => r.home_team && r.away_team && !isFantasyStat(r.stat))
        || sibs.find((r) => r.commence_time && !isFantasyStat(r.stat))
        || {};
      const udRow = sibs.find((r) => isFantasyStat(r.stat) && r.dfs?.underdog?.line != null);
      const edge = side === "Under" ? sheetPct(row["Edge % Under"]) : sheetPct(row["Edge % Over"]);
      // The sheet stores "Underdog Line" as 0 when Underdog has no line for this player.
      const udLine = postedLineNumber(udRow?.dfs?.underdog?.line) ?? postedLineNumber(sheetNum(row["Underdog Line"]));
      const dfs = {
        prizepicks: { line, price: -117, multiplier: null, id: String(row["Data ID"] || "").trim() },
      };
      if (udLine != null) {
        dfs.underdog = udRow?.dfs?.underdog
          ? { ...udRow.dfs.underdog }
          : { line: udLine, price: -112, multiplier: null, source: "filter" };
      }
      const head = String(row["Headshot URL"] || "");
      added.push({
        player,
        stat,
        market: stat,
        side,
        line,
        sport: sib.sport || sport,
        game: sib.game || row["Game Short Title"] || "",
        home_team: sib.home_team || "",
        away_team: sib.away_team || "",
        commence_time: sib.commence_time || row["Game Start Time"] || row["Scheduled At"] || "",
        event_id: String(row["Data ID"] || `pp-${normName(player)}-${stat}-${line}-${side}`),
        pp_tier: ppTierFromOdds(row["Odds Type"]),
        pp_id: String(row["Data ID"] || ""),
        pct_to_hit: edge,
        pp_sheet_edge: edge,
        sheet_over: sheetPct(row["Edge % Over"]),
        sheet_under: sheetPct(row["Edge % Under"]),
        true_point: sheetNum(row["True Point Average Line"]) ?? sheetNum(row["Average Line"]),
        avg_line: sheetNum(row["Average Line"]),
        book_line: sheetNum(row["Average Line"]),
        projection: sheetNum(row["Total Projection"]),
        headshot: head.startsWith("http") ? head : (sib.headshot || ""),
        spread: sib.spread ?? sheetNum(row.Spread),
        total: sib.total ?? sheetNum(row["O/U"]),
        position: sib.position || row.Position || "",
        dfs,
        books: {},
        fantasy_cmp: udLine != null ? {
          pp: line,
          ud: Number(udLine),
          ud_as_pp: Number(udRow?.dfs?.underdog?.line_pp ?? udLine),
          pp_as_ud: line,
          mode: "same",
        } : null,
      });
      if (sib.game && udRow) {
        udRow.game = sib.game;
        udRow.home_team = sib.home_team || udRow.home_team;
        udRow.away_team = sib.away_team || udRow.away_team;
        udRow.commence_time = sib.commence_time || udRow.commence_time;
      }
    });
  }
  return added.length ? props.concat(added) : props;
}

async function loadData(opts = {}) {
  const gen = ++loadGen;
  const soft = !!opts.soft && !!state.data;
  const savedScrollY = soft ? window.scrollY : 0;
  const rBtn = $("refreshBtn");
  if (soft && rBtn) {
    rBtn.classList.add("refreshing");
    rBtn.disabled = true;
    rBtn.textContent = "Refreshing…";
  } else {
    showLoader(`Loading ${sportLoadLabel()}…`);
    await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 30)));
  }
  if (gen !== loadGen) return;
  try {
    if (!soft) setLoader("Checking the books…");
    let version = "";
    try {
      const meta = await fetch("./data/meta.json", { cache: "no-cache" }).then((r) => r.ok ? r.json() : null);
      version = meta?.updated || "";
    } catch (_) {}
    if (gen !== loadGen) return;
    if (soft && version && version === state.lastDataVersion && !opts.force) {
      toast("Already up to date");
      return;
    }
    if (soft) state.boardCache = {};
    setLoader("Hiking the props…");
    try {
      state.intel = await fetchBoard(INTEL_URL, version);
    } catch (_) {
      state.intel = null;
    }
    try {
      state.nbaIntel = await fetchBoard(NBA_INTEL_URL, version);
    } catch (_) {
      state.nbaIntel = null;
    }
    setLoader("Pulling NBA game logs…");
    const sportEarly = $("sport")?.value || state.sport || "all";
    if (sportEarly === "nba" || sportEarly === "all") {
      loadNbaLogs();
      loadNbaRoster();
      loadNbaOnOff();
      loadNbaWithWithout();
      loadNbaSheetProj();
      loadNbaStarters();
      loadNbaLinks(!!opts.force);
    }
    const sport = sportEarly;
    state.sport = sport;
    state.boardCache = state.boardCache || {};
    const HEAVY = new Set(["soccer"]);
    let keys = sport === "all"
      ? Object.keys(DATA_URLS).filter((k) => !HEAVY.has(k))
      : [sport];
    const pull = async (list) => {
      const missing = list.filter((k) => !state.boardCache[k]);
      if (!missing.length) return;
      const results = await Promise.allSettled(missing.map((k) => fetchBoard(DATA_URLS[k], version)));
      results.forEach((res, i) => {
        const key = missing[i];
        state.boardCache[key] = res.status === "fulfilled"
          ? tagSport(res.value, SPORT_LABEL[key] || key.toUpperCase())
          : { props: [], games: [], kalshi: {} };
      });
    };
    await pull(keys);
    if (gen !== loadGen) return;
    const liveCount = (list) => list.reduce((n, k) => {
      const props = state.boardCache[k]?.props || [];
      return n + props.filter((r) => !hasStarted(r.commence_time)).length;
    }, 0);
    if (sport === "all" && liveCount(keys) === 0) {
      const extra = [...HEAVY].filter((k) => DATA_URLS[k] && !keys.includes(k));
      if (extra.length) {
        setLoader("Loading the live slate…");
        await pull(extra);
        keys = keys.concat(extra);
      }
    }
    if (gen !== loadGen) return;
    const boards = keys.map((k) => state.boardCache[k] || { props: [], games: [], kalshi: {} });
    const newest = boards.map((b) => b.updated).filter(Boolean).sort().at(-1);
    state.data = {
      updated: newest,
      sport: sport === "all" ? "ALL" : (SPORT_LABEL[sport] || sport.toUpperCase()),
      props: boards.flatMap((b) => b.props || []),
      games: boards.flatMap((b) => b.games || []),
      kalshi: {
        ml: boards.flatMap((b) => b.kalshi?.ml || []),
        spread: boards.flatMap((b) => b.kalshi?.spread || []),
        total: boards.flatMap((b) => b.kalshi?.total || []),
        props: boards.flatMap((b) => b.kalshi?.props || []),
      },
      polymarket: {
        ml: boards.flatMap((b) => b.polymarket?.ml || []),
        spread: boards.flatMap((b) => b.polymarket?.spread || []),
        total: boards.flatMap((b) => b.polymarket?.total || []),
        props: boards.flatMap((b) => b.polymarket?.props || []),
      },
      movers: {
        updated: newest,
        prev_updated: boards.map((b) => b.movers?.prev_updated).filter(Boolean).sort().at(-1) || "",
        open_updated: boards.map((b) => b.movers?.open_updated).filter(Boolean).sort()[0] || "",
        snapshots: Math.max(0, ...boards.map((b) => Number(b.movers?.snapshots || 0))),
        line_moves: boards.flatMap((b) => b.movers?.line_moves || []).sort((a, b) => Math.abs(b.dl || 0) - Math.abs(a.dl || 0)).slice(0, 80),
        edge_moves: boards.flatMap((b) => b.movers?.edge_moves || []).sort((a, b) => (b.de || 0) - (a.de || 0)).slice(0, 80),
        vol_surges: boards.flatMap((b) => b.movers?.vol_surges || []).sort((a, b) => (b.dv || 0) - (a.dv || 0)).slice(0, 80),
      },
    };
    bootMark("slate");
    recordLineSnapshots(state.data);
    repairMismatchedPpRows(state.data.props || []);
    stripZeroLineOffers(state.data.props || []);
    updateMyBetMoves();
    state.liveProps = (state.data.props || []).filter((r) => !hasStarted(r.commence_time));
    restoreSlip();
    pruneExpiredBets({ useActiveGames: true });
    bootMark("edges");
    state.lastDataVersion = version || newest || "";
    state.uiReady = false;
    if (!soft) setLoader("Syncing game logs & projections…");
    render(true);
    if (soft) {
      requestAnimationFrame(() => window.scrollTo({ top: savedScrollY, behavior: "instant" }));
      toast("Slate updated");
    }
    bootMark("sync");
    // Enrich with Fantasy Score & PP standard line sheets asynchronously so initial boot never stalls
    injectFantasyFromSheet(state.data.props || []).then((enriched) => {
      if (gen !== loadGen || !Array.isArray(enriched)) return;
      state.data.props = enriched;
      repairMismatchedPpRows(state.data.props || []);
      stripZeroLineOffers(state.data.props || []);
      updateMyBetMoves();
      state.liveProps = (state.data.props || []).filter((r) => !hasStarted(r.commence_time));
      render(true);
    }).catch(() => {});
  } catch (err) {
    if (gen !== loadGen) return;
    $("updated").textContent = "Could not load props JSON";
    $("empty").style.display = "block";
    $("empty").textContent = "No data yet. Run the GitHub Action.";
    console.error(err);
  } finally {
    if (gen === loadGen) {
      clearInterval(lineTimer);
      if (rBtn) {
        rBtn.classList.remove("refreshing");
        rBtn.disabled = false;
        rBtn.textContent = "Refresh";
      }
      if (!soft) {
        if (!bootState.done) bootFinish();
        else hideLoader();
      }
    }
  }
}

document.addEventListener("click", (e) => {
  const arbBtn = e.target.closest("#arbDesk [data-arb]");
  if (arbBtn) {
    state.arbDesk = arbBtn.dataset.arb || "traditional";
    render();
    return;
  }
  const rm = e.target.closest("[data-bet-i]");
  if (rm && e.target.closest("#betsPanel")) {
    state.picks.splice(Number(rm.dataset.betI), 1);
    savePicks();
    updateBetsTab();
    renderBets();
    return;
  }
  const betCard = e.target.closest("#betsGrid .bet-card");
  if (betCard && !e.target.closest("[data-bet-i]")) {
    capturePopupListFromEl(betCard);
    openPlayerPopup(betCard.dataset.player, betCard.dataset.eid || "", betCard.dataset.market || "", betCard.dataset.side || "");
    return;
  }
  if (e.target.closest("#betsClear")) {
    state.picks = [];
    state.slip = [];
    state.corrStacks = [];
    savePicks();
    saveSlip();
    saveCorrStacks();
    updateBetsTab();
    updateSlipTab();
    renderBets();
    renderSlip();
    toast("My Bets & Bet Slips cleared");
  }
  const rmStack = e.target.closest("[data-rm-stack]");
  if (rmStack) {
    const sid = rmStack.dataset.rmStack;
    state.corrStacks = (state.corrStacks || []).filter((s) => s.id !== sid);
    saveCorrStacks();
    updateSlipTab();
    renderSlip();
    renderBets();
    toast("Correlated stack removed");
    return;
  }
  if (e.target.closest("[data-dismiss-pruned]")) {
    state.autoPrunedCount = 0;
    renderPrunedNotes();
    return;
  }
  const selBtn = e.target.closest("[data-gp-sel]");
  if (selBtn) {
    try {
      const leg = JSON.parse(decodeURIComponent(selBtn.getAttribute("data-gp-sel") || ""));
      if (leg && leg.selKey) {
        if (state.gpSelected.has(leg.selKey)) state.gpSelected.delete(leg.selKey);
        else state.gpSelected.set(leg.selKey, leg);
        const on = state.gpSelected.has(leg.selKey);
        selBtn.classList.toggle("on", on);
        selBtn.closest(".gp-market-row, .gp-aligned-row, .preview-prop")?.classList.toggle("is-selected", on);
        updateGpStackBar();
      }
    } catch (_) {}
    return;
  }
  const quickStack = e.target.closest("[data-gp-stack-group]");
  if (quickStack) {
    try {
      const payload = JSON.parse(decodeURIComponent(quickStack.getAttribute("data-gp-stack-group") || ""));
      if (payload?.legs?.length) {
        createCorrelatedStackFromLegs(payload.legs, { platform: payload.platform });
      }
    } catch (_) {}
    return;
  }
  if (e.target.closest("#gpStackAddBtn")) {
    const legs = [...state.gpSelected.values()];
    if (legs.length) {
      createCorrelatedStackFromLegs(legs);
      state.gpSelected.clear();
      renderPreview();
    }
    return;
  }
  if (e.target.closest("#gpStackClearBtn")) {
    state.gpSelected.clear();
    renderPreview();
    return;
  }
});

$("betsBook")?.addEventListener("change", () => {
  state.betsBook = $("betsBook").value || "all";
  renderBets();
});
$("betsSport")?.addEventListener("change", () => {
  state.betsSport = $("betsSport").value || "all";
  renderBets();
});
$("betsDate")?.addEventListener("change", () => {
  state.betsDate = $("betsDate").value || "all";
  renderBets();
});
$("betsType")?.addEventListener("change", () => {
  state.betsType = $("betsType").value || "all";
  renderBets();
});
$("betsGroupGame")?.addEventListener("change", () => {
  state.betsGroupGame = $("betsGroupGame").checked;
  renderBets();
});

$("showMore")?.addEventListener("click", () => {
  state.rowCap = (state.rowCap || 200) + 200;
  render();
});
$("refreshBtn")?.addEventListener("click", () => {
  state.rowCap = 200;
  loadData({ soft: true });
});
$("volumeWrap")?.querySelectorAll("th[data-vsort]").forEach((th) => {
  th.style.cursor = "pointer";
  th.addEventListener("click", () => {
    const k = th.dataset.vsort;
    if (state.volSortKey === k) state.volSortDir = state.volSortDir === "desc" ? "asc" : "desc";
    else { state.volSortKey = k; state.volSortDir = "desc"; }
    renderVolume();
  });
});
$("logsWrap")?.querySelectorAll("th[data-lsort]").forEach((th) => {
  th.style.cursor = "pointer";
  th.addEventListener("click", () => {
    const k = th.dataset.lsort;
    if (state.logsSortKey === k) state.logsSortDir = state.logsSortDir === "desc" ? "asc" : "desc";
    else { state.logsSortKey = k; state.logsSortDir = (k === "name" || k === "pos" || k === "team") ? "asc" : "desc"; }
    renderLogs();
  });
});

document.addEventListener("toggle", (e) => {
  const det = e.target;
  if (!det || det.tagName !== "DETAILS" || !det.dataset?.gpSec) return;
  if (det.open) state.gpCollapsed.delete(det.dataset.gpSec);
  else state.gpCollapsed.add(det.dataset.gpSec);
}, true);

// ---- Launch loading screen + 2-step setup prompt (Market -> Book) ----
const bootState = {
  started: Date.now(),
  done: false,
  pct: 8,
  promptShown: false,
  step: 1,
  market: "",
};
const BOOT_MAX_MS = 10500;
const BOOT_MIN_MS = 700;

const SETUP_MARKETS = [
  { key: "dfs", title: "DFS", badge: "Pick'em", desc: "PrizePicks, Underdog, Pick6, Dabble, Betr & +EV", cls: "dfs" },
  { key: "exchanges", title: "Exchanges", badge: "Peer-to-Peer", desc: "ProphetX, Novig, Kalshi & Polymarket edges", cls: "ex" },
  { key: "books", title: "Traditional", badge: "Sportsbooks", desc: "Best Price across sportsbooks & Arbitrage", cls: "trad" },
];

const SETUP_BOOKS = {
  dfs: [
    { view: "pp", name: "PrizePicks", desc: "Standard, Demon, Goblin & Alternate lines" },
    { view: "ud", name: "Underdog", desc: "Underdog Pick'em lines & break-evens" },
    { view: "pick6", name: "Pick6", desc: "DraftKings Pick6 lines & edges" },
    { view: "dabble", name: "Dabble", desc: "Priced lines vs. traditional book fair" },
    { view: "betr", name: "Betr", desc: "Priced lines vs. traditional book fair" },
    { view: "ev", name: "+EV Board", desc: "Top +EV props ranked across all DFS apps" },
    { view: "all", name: "All Props", desc: "Complete prop board across every book" },
    { view: "middles", name: "Middles", desc: "Over/Under line gaps across books" },
  ],
  exchanges: [
    { view: "prophetx", name: "ProphetX", desc: "Fair-value edge net of 2% win fee" },
    { view: "novig", name: "Novig", desc: "Fair-value edge net of 1% win fee" },
    { view: "kalshi", name: "Kalshi", desc: "Prediction market edges & volume" },
    { view: "polymarket", name: "Polymarket", desc: "Polymarket prop prices vs. fair odds" },
  ],
  books: [
    { view: "books", name: "Best Price", desc: "Best sportsbook line & +EV edge" },
    { view: "arb", name: "Arbitrage", desc: "Guaranteed profit arbs across books & DFS" },
  ],
};

function bootPct(n) {
  bootState.pct = Math.max(bootState.pct, Math.min(100, n));
  const fill = $("bootFill");
  const pct = $("bootPct");
  if (fill) fill.style.width = bootState.pct + "%";
  if (pct) pct.textContent = Math.round(bootState.pct) + "%";
}

function bootStep(key, st) {
  const li = document.querySelector('#bootSteps li[data-step="' + key + '"]');
  if (!li) return;
  li.classList.remove("active", "done");
  if (st) li.classList.add(st);
}

function bootMark(stage) {
  if (bootState.done) return;
  if (stage === "slate") {
    bootStep("slate", "done");
    bootStep("edges", "active");
    setLoader("Calculating +EV edges & fair odds…");
    bootPct(42);
  } else if (stage === "edges") {
    bootStep("slate", "done");
    bootStep("edges", "done");
    bootStep("sync", "active");
    setLoader("Syncing game logs & projections…");
    bootPct(76);
  } else if (stage === "sync") {
    bootStep("slate", "done");
    bootStep("edges", "done");
    bootStep("sync", "done");
    bootStep("ready", "active");
    setLoader("Preparing dashboard…");
    bootPct(94);
  }
}

function bootFinish() {
  if (bootState.done) return;
  bootState.done = true;
  const wait = Math.max(0, BOOT_MIN_MS - (Date.now() - bootState.started));
  setTimeout(() => {
    ["slate", "edges", "sync", "ready"].forEach((k) => bootStep(k, "done"));
    setLoader("Ready");
    bootPct(100);
    setTimeout(() => {
      hideLoader();
      document.body.classList.remove("boot-active");
      setupOpen();
    }, 220);
  }, wait);
}

function setupRender() {
  const body = $("setupBody");
  const title = $("setupTitle");
  const lead = $("setupLead");
  const back = $("setupBack");
  if (!body) return;
  const s1 = document.querySelector('#setupSteps .setup-step[data-setup-step="1"]');
  const s2 = document.querySelector('#setupSteps .setup-step[data-setup-step="2"]');
  if (bootState.step === 1) {
    if (s1) { s1.classList.add("on"); s1.classList.remove("done"); s1.disabled = false; }
    if (s2) { s2.classList.remove("on", "done"); s2.disabled = true; }
    if (back) back.hidden = true;
    if (title) title.textContent = "Choose your market";
    if (lead) lead.textContent = "Pick where you want to shop for +EV edges today, then choose your book.";
    body.innerHTML = `<div class="setup-grid-3">${SETUP_MARKETS.map((m) => `<button type="button" class="setup-choice ${m.cls}" data-setup-market="${m.key}">
      <span class="setup-badge">${escapeHtml(m.badge)}</span>
      <b>${escapeHtml(m.title)}</b>
      <small>${escapeHtml(m.desc)}</small>
    </button>`).join("")}</div>`;
  } else {
    const mInfo = SETUP_MARKETS.find((m) => m.key === bootState.market) || SETUP_MARKETS[0];
    const books = SETUP_BOOKS[mInfo.key] || SETUP_BOOKS.dfs;
    if (s1) { s1.classList.remove("on"); s1.classList.add("done"); s1.disabled = false; }
    if (s2) { s2.classList.add("on"); s2.classList.remove("done"); s2.disabled = false; }
    if (back) back.hidden = false;
    if (title) title.textContent = `Choose your ${mInfo.title} book`;
    if (lead) lead.textContent = `Select a ${mInfo.title} view to jump straight into live +EV plays.`;
    body.innerHTML = `<div class="setup-books">${books.map((b) => `<button type="button" class="setup-book" data-setup-view="${b.view}" data-setup-group="${mInfo.key}">
      <div class="setup-book-main">
        <b>${escapeHtml(b.name)}</b>
        <small>${escapeHtml(b.desc)}</small>
      </div>
      <span class="setup-book-arrow" aria-hidden="true">→</span>
    </button>`).join("")}</div>`;
  }
}

function setupOpen() {
  if (bootState.promptShown) return;
  bootState.promptShown = true;
  const ov = $("setupPrompt");
  if (!ov) return;
  bootState.step = 1;
  bootState.market = "";
  setupRender();
  ov.hidden = false;
  requestAnimationFrame(() => ov.classList.add("setup-in"));
}

function setupClose() {
  const ov = $("setupPrompt");
  if (!ov || ov.hidden) return;
  ov.classList.remove("setup-in");
  setTimeout(() => { ov.hidden = true; }, 260);
}

function setupSelectBook(group, view) {
  state.section = "props";
  if ($("section")) $("section").value = "props";
  state.groupView[group] = view;
  state.view = view;
  setupClose();
  renderHead();
  render();
}

(function bindSetupPrompt() {
  const ov = $("setupPrompt");
  if (!ov) return;
  $("setupClose")?.addEventListener("click", setupClose);
  $("setupSkip")?.addEventListener("click", setupClose);
  $("setupBack")?.addEventListener("click", () => { bootState.step = 1; setupRender(); });
  document.querySelectorAll("#setupSteps .setup-step").forEach((b) => {
    b.addEventListener("click", () => {
      if (b.disabled) return;
      const step = Number(b.dataset.setupStep);
      if (step === 1 || (step === 2 && bootState.market)) {
        bootState.step = step;
        setupRender();
      }
    });
  });
  ov.addEventListener("click", (e) => {
    if (e.target === ov) { setupClose(); return; }
    const mBtn = e.target.closest("[data-setup-market]");
    if (mBtn) {
      bootState.market = mBtn.dataset.setupMarket || "dfs";
      bootState.step = 2;
      setupRender();
      return;
    }
    const bBtn = e.target.closest("[data-setup-view]");
    if (bBtn) {
      setupSelectBook(bBtn.dataset.setupGroup || bootState.market || "dfs", bBtn.dataset.setupView || "pp");
    }
  });
  document.addEventListener("keydown", (e) => {
    if (ov.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); setupClose(); }
  }, true);
  document.addEventListener("click", (e) => {
    if (!ov.hidden && e.target.closest && e.target.closest("[data-tour-start]")) setupClose();
  }, true);
})();

document.body.classList.add("boot-active");
setTimeout(() => {
  const el = $("loader");
  if (el && !bootState.done) el.classList.add("is-slow");
}, 5500);
setTimeout(() => {
  if (!bootState.done) bootFinish();
}, BOOT_MAX_MS);

restorePicks();
restoreCorrStacks();
pruneExpiredBets({ useActiveGames: false });
updateBetsTab();
updateSlipTab();
loadData();

// ---- PWA Service Worker Registration ----
if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
  const isSecure = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
  if (isSecure) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {});
    });
  }
}


/* ================= V3 UPGRADES: MOVERS, FILTER PRESETS, KELLY SIZING, POPUP SWIPE ================= */

function americanToDecimal(price) {
  const n = Number(price);
  if (!Number.isFinite(n) || n === 0) return null;
  if (n > 0) return 1 + n / 100;
  return 1 + 100 / Math.abs(n);
}

function kellyStakeFor({ p, mult, bankroll, mode } = {}) {
  const br = Math.max(10, Number(bankroll ?? state.bankroll) || 1000);
  const m = mode || state.kellyMode || "quarter";
  const prob = Number(p);
  const payout = Number(mult);
  const modeLabel = m === "half" ? "½ Kelly" : m === "unit" ? "1u Flat" : "¼ Kelly";
  if (!Number.isFinite(prob) || !Number.isFinite(payout) || payout <= 1 || prob <= 0 || prob >= 1) {
    return { stake: 0, evDollar: 0, estPayout: 0, fPct: 0, modeLabel };
  }
  const b = payout - 1;
  const fStar = (b * prob - (1 - prob)) / b;
  let frac = 0;
  if (m === "unit") {
    frac = 0.01;
  } else if (m === "half") {
    frac = Math.min(0.05, Math.max(0, fStar * 0.5));
  } else {
    frac = Math.min(0.05, Math.max(0, fStar * 0.25));
  }
  const stake = Math.round(br * frac * 100) / 100;
  const evRate = prob * payout - 1;
  const evDollar = Math.round(stake * evRate * 100) / 100;
  const estPayout = Math.round(stake * payout * 100) / 100;
  return { stake, evDollar, estPayout, fPct: +(frac * 100).toFixed(2), modeLabel };
}

function renderSizingBar(elId) {
  const el = $(elId);
  if (!el) return;
  const br = Math.max(10, Number(state.bankroll) || 1000);
  const mode = state.kellyMode || "quarter";
  el.innerHTML = `
    <div class="sizing-left">
      <span class="sizing-label">Sizing</span>
      <label class="sizing-br">Bankroll $<input type="number" class="sizing-br-input" data-bankroll-input value="${br}" min="10" step="50" aria-label="Bankroll in dollars" /></label>
    </div>
    <div class="sizing-modes" role="group" aria-label="Sizing mode">
      <button type="button" class="sizing-btn ${mode === "quarter" ? "on" : ""}" data-kelly-mode="quarter">¼ Kelly</button>
      <button type="button" class="sizing-btn ${mode === "half" ? "on" : ""}" data-kelly-mode="half">½ Kelly</button>
      <button type="button" class="sizing-btn ${mode === "unit" ? "on" : ""}" data-kelly-mode="unit">1u Flat (1%)</button>
    </div>
    <div class="sizing-note">Kelly capped at 5% bankroll per play · 1u = $${(br * 0.01).toFixed(0)}</div>
  `;
}

document.addEventListener("click", (e) => {
  const km = e.target.closest("[data-kelly-mode]");
  if (km) {
    const mode = km.dataset.kellyMode;
    if (["quarter", "half", "unit"].includes(mode)) {
      state.kellyMode = mode;
      try { localStorage.setItem("ev_kelly_mode", mode); } catch (_) {}
      if (state.section === "slip") renderSlip();
      if (state.section === "bets") renderBets();
    }
    return;
  }
  const arbSt = e.target.closest("[data-arb-stake]");
  if (arbSt) {
    const inp = $("arbStake");
    if (inp) {
      inp.value = String(Number(arbSt.dataset.arbStake) || 100);
      render();
    }
    return;
  }
  const arbBr = e.target.closest("[data-arb-br]");
  if (arbBr) {
    const inp = $("arbStake");
    const pct = Number(arbBr.dataset.arbBr) || 0.02;
    const br = Math.max(10, Number(state.bankroll) || 1000);
    if (inp) {
      inp.value = String(Math.max(10, Math.round(br * pct)));
      render();
    }
    return;
  }
});

let bankrollTimer = null;
document.addEventListener("input", (e) => {
  const inp = e.target.closest("[data-bankroll-input]");
  if (!inp) return;
  const val = Math.max(10, Number(inp.value) || 1000);
  state.bankroll = val;
  try { localStorage.setItem("ev_bankroll", String(val)); } catch (_) {}
  clearTimeout(bankrollTimer);
  bankrollTimer = setTimeout(() => {
    if (state.section === "slip") renderSlip();
    if (state.section === "bets") renderBets();
  }, 150);
});

/* -------- INLINE MOVEMENT PILLS & MOVERS TAB -------- */

// Rolling 2-hour localStorage line/price snapshot history for ~1h movement arrows
const LINE_HIST_KEY = "ev_line_hist_v1";
const LINE_HIST_TTL_MS = 2 * 60 * 60 * 1000;
const LINE_HIST_MIN_GAP_MS = 5 * 60 * 1000;
const LINE_HIST_MAX_SNAPS = 8;
let _lineHistCache = null;

function readLineHist() {
  if (_lineHistCache) return _lineHistCache;
  try {
    const raw = localStorage.getItem(LINE_HIST_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    _lineHistCache = parsed && typeof parsed === "object" ? parsed : {};
  } catch (_) {
    _lineHistCache = {};
  }
  return _lineHistCache;
}

function saveLineHist(store) {
  _lineHistCache = store;
  try { localStorage.setItem(LINE_HIST_KEY, JSON.stringify(store)); } catch (_) {}
}

function lineHistKey(r) {
  return `${nameKey(r.player)}|${r.stat || ""}|${r.side || ""}`;
}

function rowBestPriceForHist(r) {
  const b = r?.best;
  if (b && b.price != null && Number.isFinite(Number(b.price))) return Math.round(Number(b.price));
  const books = r?.books || {};
  for (const k of ["pinnacle", "novig", "prophetx", "draftkings", "fanduel", "betmgm", "williamhill_us"]) {
    const px = Number(books[k]?.price);
    if (Number.isFinite(px) && Math.abs(px) >= 100) return Math.round(px);
  }
  for (const v of Object.values(books)) {
    const px = Number(v?.price);
    if (Number.isFinite(px) && Math.abs(px) >= 100) return Math.round(px);
  }
  return null;
}

function recordLineSnapshots(data) {
  const props = data?.props;
  if (!Array.isArray(props) || !props.length) return;
  const now = Date.now();
  const store = readLineHist();
  const bySport = new Map();
  for (let i = 0; i < props.length; i++) {
    const r = props[i];
    if (!r || !r.player || r.line == null) continue;
    const sp = String(r.sport || data.sport || "ALL").toUpperCase();
    let arr = bySport.get(sp);
    if (!arr) { arr = []; bySport.set(sp, arr); }
    if (arr.length < 1200) arr.push(r);
  }
  let changed = false;
  bySport.forEach((rows, sp) => {
    const prev = Array.isArray(store[sp]) ? store[sp].filter((s) => s && now - s.t <= LINE_HIST_TTL_MS) : [];
    const last = prev[prev.length - 1];
    if (last && now - last.t < LINE_HIST_MIN_GAP_MS) {
      if (prev.length !== (store[sp]?.length || 0)) { store[sp] = prev; changed = true; }
      return;
    }
    const m = {};
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      const ln = Number(r.line);
      if (!Number.isFinite(ln)) continue;
      const px = rowBestPriceForHist(r);
      m[lineHistKey(r)] = px != null ? [ln, px] : [ln];
    }
    prev.push({ t: now, m });
    store[sp] = prev.slice(-LINE_HIST_MAX_SNAPS);
    changed = true;
  });
  if (changed) saveLineHist(store);
}

function rowLineMove(r, offerPrice) {
  if (!r) return null;
  const side = String(r.side || "").toLowerCase();
  const isUnder = side === "under" || side === "no";
  const curLine = Number(displayLine(r) ?? r.line);
  const curPx = offerPrice != null && Number.isFinite(Number(offerPrice)) ? Math.round(Number(offerPrice)) : rowBestPriceForHist(r);

  // 1. Check local rolling 2-hour snapshots (targeting ~60m ago)
  const sp = String(r.sport || state.data?.sport || "ALL").toUpperCase();
  const snaps = readLineHist()[sp];
  if (Array.isArray(snaps) && snaps.length >= 1 && Number.isFinite(curLine)) {
    const now = Date.now();
    const key = lineHistKey(r);
    let bestSnap = null;
    let bestScore = Infinity;
    for (let i = 0; i < snaps.length; i++) {
      const s = snaps[i];
      const ageMin = (now - s.t) / 60000;
      if (ageMin < 2 || ageMin > 125) continue;
      if (!s.m || !s.m[key]) continue;
      const score = Math.abs(ageMin - 60);
      if (score < bestScore) { bestScore = score; bestSnap = { s, ageMin, val: s.m[key] }; }
    }
    if (bestSnap) {
      const [oldLine, oldPx] = bestSnap.val;
      const dl = +(curLine - Number(oldLine)).toFixed(1);
      const hasLineMove = Number.isFinite(dl) && Math.abs(dl) >= 0.25;
      let hasPriceMove = false;
      let pxShortened = false;
      if (oldPx != null && curPx != null && oldPx !== curPx) {
        const oip = bookImplied(oldPx);
        const cip = bookImplied(curPx);
        if (oip != null && cip != null && (Math.abs(cip - oip) >= 1.5 || Math.abs(curPx - oldPx) >= 10)) {
          hasPriceMove = true;
          pxShortened = cip > oip;
        }
      }
      if (hasLineMove || hasPriceMove) {
        const mins = Math.max(1, Math.round(bestSnap.ageMin));
        const ageTxt = mins >= 60 ? `~${(mins / 60).toFixed(1).replace(/\.0$/, "")}h ago` : `~${mins}m ago`;
        const favorable = hasLineMove ? (isUnder ? dl < 0 : dl > 0) : pxShortened;
        const dirTxt = favorable ? `steam with ${r.side || "pick"}` : `moved against ${r.side || "pick"}`;
        if (hasLineMove) {
          const arrow = dl > 0 ? "▲" : "▼";
          const label = `${arrow} ${Math.abs(dl)}`;
          const tip = `Line ${oldLine} → ${curLine} (${ageTxt}) · ${dirTxt}${hasPriceMove ? ` · Price ${american(oldPx)} → ${american(curPx)}` : ""}`;
          return { label, cls: favorable ? "mv-for" : "mv-against", tip };
        }
        const label = `${american(oldPx)} → ${american(curPx)}`;
        const tip = `Price ${american(oldPx)} → ${american(curPx)} (${ageTxt}) · ${dirTxt}`;
        return { label, cls: favorable ? "mv-for" : "mv-against", tip };
      }
    }
  }

  // 2. Fallback: server-side open-to-now line delta (r.dl / r.ol)
  const dl = Number(r.dl);
  if (Number.isFinite(dl) && Math.abs(dl) >= 0.25) {
    const favorable = isUnder ? dl < 0 : dl > 0;
    const arrow = dl > 0 ? "▲" : "▼";
    const dirTxt = favorable ? `steam with ${r.side || "pick"}` : `moved against ${r.side || "pick"}`;
    const tip = r.ol != null ? `Line ${r.ol} → ${curLine} (since open) · ${dirTxt}` : `Line moved ${dl > 0 ? "+" : ""}${dl} since open · ${dirTxt}`;
    return { label: `${arrow} ${Math.abs(dl)}`, cls: favorable ? "mv-for" : "mv-against", tip };
  }
  return null;
}

function movePillHtml(r, offerPrice, opts = {}) {
  if (!r) return "";
  const mv = rowLineMove(r, offerPrice);
  if (mv) {
    return `<span class="move-pill ${mv.cls}${opts.compact ? " compact" : ""}" title="${escapeHtml(mv.tip)}">${escapeHtml(mv.label)}</span>`;
  }
  if (!opts.compact) {
    const de = Number(r.de);
    if (Number.isFinite(de) && de >= 1.0) {
      const tip = r.oe != null ? `Edge opened at ${r.oe >= 0 ? "+" : ""}${r.oe}` : "Edge rising";
      return `<span class="move-pill mv-ev" title="${escapeHtml(tip)}">⚡ +${de.toFixed(1)} EV</span>`;
    }
  }
  return "";
}

function renderMovers() {
  const wrap = $("moversWrap");
  if (!wrap) return;
  wrap.style.display = state.section === "movers" ? "block" : "none";
  if (state.section !== "movers") return;

  const mv = state.data?.movers || {};
  const lineMoves = mv.line_moves || [];
  const edgeMoves = mv.edge_moves || [];
  const volSurges = mv.vol_surges || [];
  const snaps = Number(mv.snapshots || 0);
  const hasRealDiff = lineMoves.length > 0 || edgeMoves.length > 0 || volSurges.length > 0;

  const kAll = typeof allKalshiMarkets === "function" ? allKalshiMarkets() : [];
  const pmAll = typeof allPolymarketMarkets === "function" ? allPolymarketMarkets() : [];
  const vol24h = [...kAll, ...pmAll]
    .filter((m) => Number(m.dollar_24h || m.dollar || 0) > 0)
    .sort((a, b) => Number(b.dollar_24h || b.dollar || 0) - Number(a.dollar_24h || a.dollar || 0))
    .slice(0, 30);

  const banner = $("moversBanner");
  if (banner) {
    if (snaps >= 2 || hasRealDiff) {
      const since = mv.open_updated ? fmtFreshness(mv.open_updated) : "earlier";
      banner.innerHTML = `<span class="mv-status-dot live"></span> Tracking live since ${escapeHtml(since)} · <b>${lineMoves.length}</b> line moves · <b>${edgeMoves.length}</b> edge risers · <b>${volSurges.length}</b> volume surges`;
    } else {
      banner.innerHTML = `<span class="mv-status-dot"></span> Tracking started — line moves and 15-min volume surges will appear automatically after the next 15-minute refresh. Showing active 24h exchange volume leaders below.`;
    }
  }

  const filt = state.moversFilter || "all";
  const picks = $("moversFilterPicks");
  if (picks) {
    const opts = [
      ["all", "All Movers"],
      ["lines", `Line Moves (${lineMoves.length})`],
      ["edges", `Edge Risers (${edgeMoves.length})`],
      ["vol", `Volume Surges (${volSurges.length || vol24h.length})`],
    ];
    picks.innerHTML = opts.map(([k, lab]) =>
      `<button type="button" class="book-pick ${filt === k ? "on" : ""}" data-mv-filt="${k}">${lab}</button>`
    ).join("");
  }

  const q = ($("q")?.value || "").trim().toLowerCase();
  const matchQ = (txt) => !q || String(txt || "").toLowerCase().includes(q);
  const lm = lineMoves.filter((x) => matchQ(`${x.player} ${x.stat} ${x.game} ${x.sport}`));
  const em = edgeMoves.filter((x) => matchQ(`${x.player} ${x.stat} ${x.game} ${x.sport}`));
  const vs = volSurges.filter((x) => matchQ(`${x.title} ${x.subtitle} ${x.source} ${x.sport}`));
  const v24 = vol24h.filter((x) => matchQ(`${x.title} ${x.subtitle} ${x.source}`));

  const sections = [];

  if (filt === "all" || filt === "lines") {
    const rowsHtml = lm.length ? lm.slice(0, 40).map((m) => {
      const up = (m.dl || 0) > 0;
      const cls = up ? "mv-up" : "mv-dn";
      const sign = up ? "+" : "";
      return `<tr>
        <td><div class="player-row">${headshotTag(m.headshot)}<button type="button" class="player-btn" data-player="${escapeHtml(m.player)}" data-eid="${escapeHtml(m.eid || "")}" data-market="${escapeHtml(m.market || m.stat || "")}" data-side="${escapeHtml(m.side || "")}" data-line="${escapeHtml(String(m.line ?? ""))}">${escapeHtml(m.player)}</button></div>
          <div class="game"><span class="sport-tag ${escapeHtml(String(m.sport || "").toLowerCase())}">${escapeHtml(m.sport || "")}</span> ${escapeHtml(m.game || "")}</div></td>
        <td>${sideTag(m.side)} ${escapeHtml(m.stat || "")}</td>
        <td class="mv-delta-cell"><span class="muted">${m.ol}</span> → <b>${m.line}</b> <span class="move-pill ${cls}">${up ? "↗" : "↘"} ${sign}${m.dl}</span></td>
        <td><span class="${edgeClass(m.edge)}">${m.edge == null ? "—" : (m.edge > 0 ? "+" : "") + Number(m.edge).toFixed(1)}</span></td>
      </tr>`;
    }).join("") : `<tr><td colspan="4" class="muted" style="padding:14px">No line moves recorded yet — they populate automatically after the next 15-minute snapshot.</td></tr>`;
    sections.push(`<section class="mv-sec"><h3>Line Moves <small>Open → Current</small></h3><div class="mv-table-wrap"><table><thead><tr><th>Player</th><th>Prop</th><th>Movement</th><th>Edge</th></tr></thead><tbody class="mv-tbody">${rowsHtml}</tbody></table></div></section>`);
  }

  if (filt === "all" || filt === "edges") {
    const rowsHtml = em.length ? em.slice(0, 40).map((m) => `<tr>
      <td><div class="player-row">${headshotTag(m.headshot)}<button type="button" class="player-btn" data-player="${escapeHtml(m.player)}" data-eid="${escapeHtml(m.eid || "")}" data-market="${escapeHtml(m.market || m.stat || "")}" data-side="${escapeHtml(m.side || "")}" data-line="${escapeHtml(String(m.line ?? ""))}">${escapeHtml(m.player)}</button></div>
        <div class="game"><span class="sport-tag ${escapeHtml(String(m.sport || "").toLowerCase())}">${escapeHtml(m.sport || "")}</span> ${escapeHtml(m.game || "")}</div></td>
      <td>${sideTag(m.side)} <span class="line-num">${m.line ?? ""}</span> ${escapeHtml(m.stat || "")}</td>
      <td class="mv-delta-cell"><span class="muted">${m.oe >= 0 ? "+" : ""}${Number(m.oe).toFixed(1)}</span> → <b class="${edgeClass(m.edge)}">${m.edge >= 0 ? "+" : ""}${Number(m.edge).toFixed(1)}</b> <span class="move-pill mv-ev">⚡ +${Number(m.de).toFixed(1)}</span></td>
      <td>${m.pct != null ? Number(m.pct).toFixed(1) + "%" : "—"}</td>
    </tr>`).join("") : `<tr><td colspan="4" class="muted" style="padding:14px">No edge jumps recorded yet — they populate automatically after the next 15-minute snapshot.</td></tr>`;
    sections.push(`<section class="mv-sec"><h3>Edge Risers <small>Biggest +EV jumps</small></h3><div class="mv-table-wrap"><table><thead><tr><th>Player</th><th>Prop</th><th>Edge Jump</th><th>Hit %</th></tr></thead><tbody class="mv-tbody">${rowsHtml}</tbody></table></div></section>`);
  }

  if (filt === "all" || filt === "vol") {
    const using24h = vs.length === 0 && v24.length > 0;
    const list = using24h ? v24 : vs;
    const rowsHtml = list.length ? list.slice(0, 40).map((m) => {
      const srcCls = m.source === "polymarket" ? "pm" : "kal";
      const srcLbl = m.source === "polymarket" ? "PM" : "KAL";
      const link = m.url || (m.source === "polymarket" ? polymarketUrl(m) : kalshiUrl(m));
      const surgeAmt = using24h ? Number(m.dollar_24h || m.dollar || 0) : Number(m.dv || 0);
      return `<tr>
        <td><div class="player"><span class="vol-src-tag ${srcCls}">${srcLbl}</span><a class="mkt-link" href="${escapeHtml(link)}" target="_blank" rel="noopener">${escapeHtml(m.title || "")}<span class="ext-arr">↗</span></a></div>
          <div class="game">${escapeHtml((m.kind || "").toUpperCase())}${m.subtitle ? ` · ${escapeHtml(String(m.subtitle).slice(0, 48))}` : ""}</div></td>
        <td class="price">${centsWithAmerican(m.implied)}</td>
        <td><span class="move-pill mv-vol">+${moneyShort(surgeAmt) || "$" + Math.round(surgeAmt)}</span></td>
        <td>${volBadgeHtml(m.dollar, { bucket: m.bucket || "game", showTier: false })}</td>
      </tr>`;
    }).join("") : `<tr><td colspan="4" class="muted" style="padding:14px">No exchange volume surges yet.</td></tr>`;
    sections.push(`<section class="mv-sec"><h3>${using24h ? "Active 24h Volume Movers" : "Volume Surges"} <small>${using24h ? "Kalshi & Polymarket 24h flow" : "Biggest $ traded jumps"}</small></h3><div class="mv-table-wrap"><table><thead><tr><th>Market</th><th>Price</th><th>${using24h ? "24h Flow" : "Surge"}</th><th>Total Vol</th></tr></thead><tbody>${rowsHtml}</tbody></table></div></section>`);
  }

  const content = $("moversContent");
  if (content) content.innerHTML = sections.join("");
  const totalCount = lm.length + em.length + (vs.length || v24.length);
  $("count").textContent = `${totalCount} mover${totalCount === 1 ? "" : "s"}`;
}

document.addEventListener("click", (e) => {
  const mf = e.target.closest("#moversFilterPicks [data-mv-filt]");
  if (mf) {
    state.moversFilter = mf.dataset.mvFilt || "all";
    renderMovers();
    return;
  }
  const mBtn = e.target.closest("#moversWrap .player-btn");
  if (mBtn) {
    capturePopupListFromEl(mBtn);
    openPlayerPopup(mBtn.dataset.player, mBtn.dataset.eid || "", mBtn.dataset.market || "", mBtn.dataset.side || "", mBtn.dataset.line || "");
    return;
  }
});

/* -------- ONE-TAP FILTER PRESETS -------- */

const BUILTIN_PRESETS = [
  { id: "pp_core", name: "PP Core +EV", market: "dfs", view: "pp", tier: "standard", minPct: "55", alignedOnly: false, minBooks: true, sortKey: "ev", sortDir: "desc" },
  { id: "sig_vol", name: "All Signals + High Vol", alignedOnly: true, sortKey: "kalshi_vol", sortDir: "desc" },
  { id: "ud_std", name: "UD Standard", market: "dfs", view: "ud", tier: "standard", minPct: "55", alignedOnly: false, minBooks: true, sortKey: "ev", sortDir: "desc" },
  { id: "ex_val", name: "Exchange Value", market: "exchanges", view: "prophetx", minPct: "0", alignedOnly: false, minBooks: true, sortKey: "ev", sortDir: "desc" },
];

function loadCustomPresets() {
  try {
    const arr = JSON.parse(localStorage.getItem("ev_presets_v1") || "[]");
    return Array.isArray(arr) ? arr.filter((p) => p && p.id && p.name) : [];
  } catch (_) { return []; }
}

function saveCustomPresets(list) {
  try { localStorage.setItem("ev_presets_v1", JSON.stringify(list.slice(0, 12))); } catch (_) {}
}

function renderPresetsBar() {
  const bar = $("presetsBar");
  if (!bar) return;
  if (state.section !== "props") { bar.style.display = "none"; return; }
  bar.style.display = "flex";
  const custom = loadCustomPresets();
  const chips = [
    ...BUILTIN_PRESETS.map((p) => `<button type="button" class="preset-chip ${state.activePreset === p.id ? "on" : ""}" data-preset-id="${escapeHtml(p.id)}">${escapeHtml(p.name)}</button>`),
    ...custom.map((p) => `<span class="preset-chip custom ${state.activePreset === p.id ? "on" : ""}" data-preset-id="${escapeHtml(p.id)}"><button type="button" class="preset-chip-btn" data-preset-id="${escapeHtml(p.id)}">${escapeHtml(p.name)}</button><button type="button" class="preset-del" data-preset-del="${escapeHtml(p.id)}" aria-label="Delete preset ${escapeHtml(p.name)}" title="Delete preset">×</button></span>`),
  ].join("");
  const pop = state.presetPopoverOpen
    ? `<form class="preset-pop" id="presetSaveForm"><input type="text" id="presetNameInput" maxlength="24" placeholder="Preset name…" autocomplete="off" /><button type="submit" class="preset-save-ok">Save</button><button type="button" class="preset-save-cancel" id="presetCancelBtn">Cancel</button></form>`
    : `<button type="button" class="preset-add-btn" id="presetAddBtn">+ Save</button>`;
  bar.innerHTML = `<span class="presets-label">Presets</span><div class="presets-track">${chips}${pop}</div>`;
  if (state.presetPopoverOpen) {
    setTimeout(() => $("presetNameInput")?.focus(), 0);
  }
}

function resetPresetDefaults() {
  state.activePreset = "";
  setSignalFilter("all");
  state.minBooks = true;
  if ($("minBooks")) $("minBooks").checked = true;
  if ($("tier")) $("tier").value = "standard";
  if ($("side")) $("side").value = "ou";
  if ($("stat")) $("stat").value = "";
  if ($("when")) $("when").value = "";
  if ($("minPct")) $("minPct").value = state.market === "dfs" ? "50" : "0";
  state.sortKey = "ev";
  state.sortDir = "desc";
  if ($("sortSelect")) $("sortSelect").value = "ev";
  renderHead();
  render();
}

function applyPreset(preset) {
  if (!preset) return;
  if (state.activePreset === preset.id) {
    resetPresetDefaults();
    toast("Preset cleared");
    return;
  }
  state.activePreset = preset.id;
  if (preset.market && preset.market !== state.market) {
    const mBtn = document.querySelector(`.mgroup[data-group="${preset.market}"]`);
    if (mBtn) mBtn.click();
  }
  if (preset.view) {
    let targetView = preset.view;
    if (preset.id === "ex_val" && state.data?.props) {
      const counts = ["prophetx", "novig", "polymarket", "kalshi"].map((v) => ({
        v,
        n: (state.liveProps || state.data.props || []).filter((r) => r.books?.[v]).length,
      }));
      const best = counts.sort((a, b) => b.n - a.n)[0];
      if (best && best.n > 0) targetView = best.v;
    }
    const vBtn = document.querySelector(`#viewTabs .tab[data-view="${targetView}"]`);
    if (vBtn) vBtn.click();
  }
  if (preset.tier !== undefined && $("tier")) $("tier").value = preset.tier;
  if (preset.side !== undefined && $("side")) $("side").value = preset.side;
  if (preset.stat !== undefined && $("stat")) $("stat").value = preset.stat;
  if (preset.when !== undefined && $("when")) $("when").value = preset.when;
  if (preset.minPct !== undefined && $("minPct")) $("minPct").value = String(preset.minPct);
  if (preset.signalFilter !== undefined) {
    setSignalFilter(preset.signalFilter);
  } else if (preset.alignedOnly !== undefined) {
    setSignalFilter(preset.alignedOnly ? "aligned" : "all");
  }
  if (preset.minBooks !== undefined) {
    state.minBooks = !!preset.minBooks;
    if ($("minBooks")) $("minBooks").checked = state.minBooks;
  }
  if (preset.sortKey) {
    state.sortKey = preset.sortKey;
    state.sortDir = preset.sortDir || "desc";
    if ($("sortSelect")) $("sortSelect").value = preset.sortKey;
  }
  state.activePreset = preset.id;
  renderHead();
  render();
  toast(`Preset: ${preset.name}`);
}

document.addEventListener("click", (e) => {
  const del = e.target.closest("[data-preset-del]");
  if (del) {
    e.stopPropagation();
    const id = del.dataset.presetDel;
    const next = loadCustomPresets().filter((p) => p.id !== id);
    saveCustomPresets(next);
    if (state.activePreset === id) state.activePreset = "";
    renderPresetsBar();
    toast("Preset deleted");
    return;
  }
  if (e.target.closest("#presetAddBtn")) {
    state.presetPopoverOpen = true;
    renderPresetsBar();
    return;
  }
  if (e.target.closest("#presetCancelBtn")) {
    state.presetPopoverOpen = false;
    renderPresetsBar();
    return;
  }
  const chip = e.target.closest("[data-preset-id]");
  if (chip && e.target.closest("#presetsBar") && !e.target.closest("[data-preset-del]")) {
    const id = chip.dataset.presetId;
    const all = [...BUILTIN_PRESETS, ...loadCustomPresets()];
    const found = all.find((p) => p.id === id);
    if (found) applyPreset(found);
    return;
  }
});

document.addEventListener("submit", (e) => {
  if (e.target?.id !== "presetSaveForm") return;
  e.preventDefault();
  const name = ($("presetNameInput")?.value || "").trim().slice(0, 24);
  if (!name) { toast("Enter a preset name"); return; }
  const custom = loadCustomPresets();
  const item = {
    id: "custom_" + Date.now().toString(36),
    name,
    market: state.market,
    view: state.view,
    tier: $("tier")?.value || "",
    side: $("side")?.value || "",
    stat: $("stat")?.value || "",
    when: $("when")?.value || "",
    minPct: $("minPct")?.value || "",
    alignedOnly: !!state.alignedOnly,
    signalFilter: signalFilterValue(),
    minBooks: !!state.minBooks,
    sortKey: state.sortKey || "ev",
    sortDir: state.sortDir || "desc",
  };
  custom.push(item);
  saveCustomPresets(custom);
  state.presetPopoverOpen = false;
  state.activePreset = item.id;
  renderPresetsBar();
  toast(`Saved preset "${name}"`);
});

/* -------- MOBILE PLAYER POPUP SWIPE & PREV/NEXT NAVIGATION -------- */

function extractPopupItem(el) {
  if (!el || !el.dataset?.player) return null;
  return {
    player: el.dataset.player,
    eid: el.dataset.eid || el.dataset.event || "",
    market: el.dataset.market || "",
    side: el.dataset.side || "",
    line: el.dataset.line || "",
    book: el.dataset.book || "",
  };
}

function capturePopupListFromEl(triggerEl) {
  if (!triggerEl) { state.popupList = []; state.popupIdx = -1; return; }
  const clicked = extractPopupItem(triggerEl);
  if (!clicked) return;

  let nodes = [];
  const cardGrid = triggerEl.closest("#cardGrid");
  const tbody = triggerEl.closest("#tbody");
  const movers = triggerEl.closest("#moversWrap");
  const bets = triggerEl.closest("#betsGrid");
  const preview = triggerEl.closest("#previewMain");

  if (cardGrid) {
    nodes = [...cardGrid.querySelectorAll(".pcard .pcard-hero[data-player], .pcard .player-btn[data-player]")];
  } else if (tbody) {
    nodes = [...tbody.querySelectorAll("tr .player-btn[data-player]")];
  } else if (movers) {
    nodes = [...movers.querySelectorAll(".mv-tbody .player-btn[data-player]")];
  } else if (bets) {
    nodes = [...bets.querySelectorAll(".bet-card[data-player]")];
  } else if (preview) {
    nodes = [...preview.querySelectorAll("[data-player]")];
  }

  const seen = new Set();
  const list = [];
  const keyOf = (it) => `${it.player}|${it.eid}|${it.market}|${it.side}|${it.line}`;

  for (const n of nodes) {
    const it = extractPopupItem(n);
    if (!it) continue;
    const k = keyOf(it);
    if (seen.has(k)) continue;
    seen.add(k);
    list.push(it);
    if (list.length >= 150) break;
  }

  const ck = keyOf(clicked);
  let idx = list.findIndex((it) => keyOf(it) === ck);
  if (idx === -1) {
    idx = list.findIndex((it) => it.player === clicked.player && (!clicked.side || it.side === clicked.side));
  }
  if (idx === -1) {
    list.unshift(clicked);
    idx = 0;
  }
  state.popupList = list;
  state.popupIdx = idx;
}

function stepPopup(delta) {
  const list = state.popupList || [];
  if (list.length < 2 || state.popupIdx < 0) return;
  const nextIdx = state.popupIdx + delta;
  if (nextIdx < 0 || nextIdx >= list.length) return;
  state.popupIdx = nextIdx;
  const it = list[nextIdx];
  const prevTab = state.popupTab || "bet";
  openPlayerPopup(it.player, it.eid, it.market, it.side, it.line, it.book, { preserveList: true, preserveTab: true });
  if (prevTab && prevTab !== "bet") {
    const tabBtn = $("popupCard")?.querySelector(`[data-pop-tab="${prevTab}"]`);
    if (tabBtn) {
      $("popupCard")?.querySelectorAll("[data-pop-tab]").forEach((b) => b.classList.toggle("on", b === tabBtn));
      $("popupCard")?.querySelectorAll("[data-pop-pane]").forEach((p) => { p.hidden = p.dataset.popPane !== prevTab; });
    }
  }
  const card = $("popupCard");
  if (card) {
    card.classList.remove("pop-slide-next", "pop-slide-prev");
    void card.offsetWidth;
    card.classList.add(delta > 0 ? "pop-slide-next" : "pop-slide-prev");
    card.scrollTop = 0;
  }
}

document.addEventListener("click", (e) => {
  if (e.target.closest("#popupPrev")) { e.stopPropagation(); stepPopup(-1); return; }
  if (e.target.closest("#popupNext")) { e.stopPropagation(); stepPopup(1); return; }
});

document.addEventListener("keydown", (e) => {
  const pop = $("popup");
  if (!pop || pop.hidden || slipZoomIsOpen()) return;
  if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;
  if (e.key === "ArrowRight") { e.preventDefault(); stepPopup(1); }
  else if (e.key === "ArrowLeft") { e.preventDefault(); stepPopup(-1); }
});

(function initPopupSwipe() {
  const card = $("popupCard");
  if (!card) return;
  let sx = 0, sy = 0, dx = 0, dy = 0, tracking = false;

  const isHorizontalScroller = (target) => {
    if (!target) return false;
    if (target.closest(".prop-switch, .pop-tabs, .log-scroll, table, canvas, input, select, textarea")) return true;
    let el = target;
    while (el && el !== card) {
      if (el.scrollWidth > el.clientWidth + 2) {
        const ox = window.getComputedStyle(el).overflowX;
        if (ox === "auto" || ox === "scroll") return true;
      }
      el = el.parentElement;
    }
    return false;
  };

  card.addEventListener("touchstart", (e) => {
    const pop = $("popup");
    if (!pop || pop.hidden) return;
    if (e.touches.length !== 1) { tracking = false; return; }
    if (!state.popupList || state.popupList.length < 2) { tracking = false; return; }
    if (isHorizontalScroller(e.target)) { tracking = false; return; }
    sx = e.touches[0].clientX;
    sy = e.touches[0].clientY;
    dx = 0;
    dy = 0;
    tracking = true;
  }, { passive: true });

  card.addEventListener("touchmove", (e) => {
    if (!tracking || e.touches.length !== 1) return;
    dx = e.touches[0].clientX - sx;
    dy = e.touches[0].clientY - sy;
  }, { passive: true });

  card.addEventListener("touchend", () => {
    if (!tracking) return;
    tracking = false;
    if (Math.abs(dx) >= 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      stepPopup(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  card.addEventListener("touchcancel", () => { tracking = false; }, { passive: true });
})();

/* ================= CREATOR / VIDEO MODE (broadcast layouts + webcam safe zone) ================= */
(function initVideoMode() {
  const VM_KEY = "ev_video_mode_v1";
  const CAM_KEY = "ev_video_cam_v1";
  const GUIDE_KEY = "ev_video_guide_v1";
  const CAMS = ["br", "bl", "off"];
  const CAM_LABEL = { br: "Cam: Bottom-Right", bl: "Cam: Bottom-Left", off: "Cam: Off" };
  const ls = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (_) { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (_) {} },
  };
  const vm = {
    on: ls.get(VM_KEY, "0") === "1",
    cam: CAMS.includes(ls.get(CAM_KEY, "br")) ? ls.get(CAM_KEY, "br") : "br",
    guide: ls.get(GUIDE_KEY, "0") === "1",
    gpView: "overview",
    bbSite: "all",
  };
  window.__videoMode = vm;
  const isOn = () => document.body.classList.contains("video-mode");
  const typing = () => {
    const a = document.activeElement;
    return !!a && (a.isContentEditable || ["INPUT", "SELECT", "TEXTAREA"].includes(a.tagName));
  };
  const popupOpen = () => { const p = $("popup"); return !!(p && !p.hidden); };

  // ---------- Broadcast top bar + guide ----------
  function ensureChrome() {
    if (!$("vmBar")) {
      const bar = document.createElement("div");
      bar.id = "vmBar";
      bar.className = "vm-bar";
      bar.innerHTML = `
        <div class="vm-brand">
          <img src="./icon-192.png" alt="NineToFiveSports" class="vm-logo" width="40" height="40" />
          <div><div class="vm-brand-title">+EV Optimizer</div><div class="vm-brand-sub">NineToFiveSports</div></div>
        </div>
        <nav class="vm-tabs" aria-label="Video Mode sections">
          <button type="button" class="vm-tab" data-vm-sec="props">Board</button>
          <button type="button" class="vm-tab" data-vm-sec="preview">Game Preview</button>
          <button type="button" class="vm-tab" data-vm-sec="slip">Bet Slips</button>
          <button type="button" class="vm-tab" data-vm-sec="movers">Movers</button>
        </nav>
        <div class="vm-controls">
          <span class="vm-on-pill"><i></i>Video Mode: ON</span>
          <button type="button" class="vm-ctl vm-cam" id="vmCamBtn" title="Cycle webcam corner"></button>
          <button type="button" class="vm-ctl vm-guide-btn" id="vmGuideBtn" title="Show / hide OBS alignment guide"></button>
          <button type="button" class="vm-ctl vm-exit" id="vmExitBtn" title="Exit Video Mode (V)">Exit Video Mode</button>
        </div>`;
      document.body.insertBefore(bar, document.body.firstChild);
    }
    if (!$("vmGuide")) {
      const g = document.createElement("div");
      g.id = "vmGuide";
      g.className = "vm-guide";
      g.setAttribute("aria-hidden", "true");
      g.innerHTML = `<div class="vm-guide-ico">&#127909;</div><div class="vm-guide-title">TALKING-HEAD WEBCAM SAFE ZONE</div><div class="vm-guide-sub">16:9 OBS overlay &middot; guide hides while recording</div>`;
      document.body.appendChild(g);
    }
    if (!$("vmPreview") && $("previewWrap")) {
      const vp = document.createElement("div");
      vp.id = "vmPreview";
      vp.className = "vm-preview";
      $("previewWrap").appendChild(vp);
    }
    if (!$("vmSlip") && $("slipPanel")) {
      const vs = document.createElement("div");
      vs.id = "vmSlip";
      vs.className = "vm-slip";
      $("slipPanel").appendChild(vs);
    }
  }

  function syncChrome() {
    ensureChrome();
    document.body.classList.toggle("video-mode", vm.on);
    document.body.dataset.camCorner = vm.cam;
    document.body.classList.toggle("vm-guide-on", vm.on && vm.guide && vm.cam !== "off");
    const camBtn = $("vmCamBtn");
    if (camBtn) camBtn.innerHTML = `<i></i>${CAM_LABEL[vm.cam]}`;
    const gBtn = $("vmGuideBtn");
    if (gBtn) { gBtn.textContent = `Guide: ${vm.guide ? "On" : "Off"}`; gBtn.disabled = vm.cam === "off"; }
    const t = $("videoModeBtn");
    if (t) t.setAttribute("aria-pressed", vm.on ? "true" : "false");
    syncTabs();
  }
  function syncTabs() {
    const sec = state.section === "props" ? "props" : state.section;
    document.querySelectorAll(".vm-tab").forEach((b) => b.classList.toggle("on", b.dataset.vmSec === sec));
  }

  function goSection(sec) {
    if (sec === "preview" && state.section !== "preview") vm.gpView = "overview";
    state.section = sec;
    if ($("section")) $("section").value = sec;
    const panel = $("slipPanel");
    if (panel) panel.hidden = sec !== "slip";
    render(true);
    window.scrollTo({ top: 0 });
  }

  function setVideoMode(on) {
    vm.on = !!on;
    ls.set(VM_KEY, vm.on ? "1" : "0");
    if (vm.on) vm.gpView = "overview";
    syncChrome();
    if (state.data || state.intel) render(true);
    window.scrollTo({ top: 0 });
    requestAnimationFrame(vmLayoutSafeZone);
  }

  // Board: force the enlarged card grid on desktop while Video Mode is on.
  const _effectiveLayout = effectiveLayout;
  effectiveLayout = function () {
    if (isOn() && !isMobileViewport()) return "cards";
    return _effectiveLayout();
  };

  // ---------- Game Preview data helpers ----------
  function vmGames() {
    const games = upcomingGames();
    const q = ($("q")?.value || "").trim().toLowerCase();
    return games.filter((g) => !q || `${g.game} ${g.away_team} ${g.home_team} ${g.sport}`.toLowerCase().includes(q));
  }
  function vmAbbr(team, row) {
    if (sportOf(row) === "NBA") {
      const t = nbaTeam(team);
      if (t?.abbr) return t.abbr;
    }
    const a = abbr(team, row) || String(team || "");
    if (a.length <= 5) return a;
    const parts = a.split(" ").filter(Boolean);
    return parts.length > 1 ? parts[parts.length - 1] : a;
  }
  function vmTipShort(iso) {
    const d = typeof parseWhen === "function" ? parseWhen(iso) : new Date(iso);
    if (!d || Number.isNaN(d.getTime())) return "";
    return d.toLocaleTimeString("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" });
  }
  function vmShortMatchup(g) {
    const a = vmAbbr(g.away_team, g);
    const h = vmAbbr(g.home_team, g);
    return `${a} @ ${h}`;
  }
  function vmLines(sample) {
    const listed = (state.data?.games || []).find((g) => sameGame(g, sample)) || sample;
    const espn = typeof espnGame === "function" ? espnGame(sample) : null;
    const pick = (...vals) => vals.find((v) => v != null && v !== "" && Number.isFinite(Number(v)));
    const spread = pick(listed.spread, sample.spread, espn?.spread);
    const total = pick(listed.total, sample.total, espn?.total);
    const mlA = pick(listed.ml_away, sample.ml_away, espn?.ml_away);
    const mlH = pick(listed.ml_home, sample.ml_home, espn?.ml_home);
    const A = vmAbbr(sample.away_team, sample) || "AWAY";
    const H = vmAbbr(sample.home_team, sample) || "HOME";
    const n = spread != null ? Number(spread) : null;
    const t = total != null ? Number(total) : null;
    const fmtSp = (x) => (x > 0 ? `+${x}` : `${x}`);
    let awayTT = null, homeTT = null;
    if (n != null && t != null) {
      homeTT = (t - n) / 2;
      awayTT = (t + n) / 2;
    }
    return {
      A, H,
      spread: n == null ? "—" : (n > 0 ? `${A} ${fmtSp(-n)}` : n < 0 ? `${H} ${fmtSp(n)}` : "PK"),
      total: t == null ? "—" : `O/U ${t}`,
      ml: mlA == null && mlH == null ? "—" : `${A} ${mlA == null ? "—" : american(mlA)} · ${H} ${mlH == null ? "—" : american(mlH)}`,
      tt: awayTT == null ? "—" : `${A} ${awayTT.toFixed(1)} · ${H} ${homeTT.toFixed(1)}`,
      raw: { n, t },
    };
  }

  function vmInjuries(sample) {
    const isNba = sportOf(sample) === "NBA";
    let list = isNba ? nbaInjuriesFor(sample).map((r) => ({
      name: r.name, team: r.team, pos: r.pos, headshot: r.headshot,
      status: r.status, detail: r.injury && r.injury !== r.status ? r.injury : (r.detail || ""),
    })) : previewInjuries(sample).map((r) => ({
      name: r.name, team: r.team, pos: r.pos, headshot: r.headshot,
      status: r.report_status, detail: r.report_injury || r.practice_injury || "",
    }));
    const seen = new Set();
    list = list.filter((r) => {
      const k = injuryNameKey(r.name);
      if (!k || seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    const rank = (s) => {
      const t = String(s || "").toLowerCase();
      if (/\bout\b|^o$|injured reserve|\bir\b/.test(t)) return 0;
      if (t.includes("doubt")) return 1;
      if (t.includes("question") || t.includes("game time") || t.includes("gtd")) return 2;
      if (t.includes("probable")) return 3;
      return 4;
    };
    const sideOf = (r) => {
      if (isNba) {
        if (nbaSameTeam(r.team, sample.away_team)) return "away";
        if (nbaSameTeam(r.team, sample.home_team)) return "home";
        return "";
      }
      const t = abbr(r.team);
      if (t && t === abbr(sample.away_team, sample)) return "away";
      if (t && t === abbr(sample.home_team, sample)) return "home";
      const row = rowsForGame(gameKeyOf(sample)).find((x) => injuryNameKey(x.player) === injuryNameKey(r.name));
      const rt = row ? abbr(row.nfl_team || rowTeam(row) || "") : "";
      if (rt && rt === abbr(sample.away_team, sample)) return "away";
      if (rt && rt === abbr(sample.home_team, sample)) return "home";
      return "";
    };
    list.forEach((r) => { r.sideOf = sideOf(r); r.rank = rank(r.status); });
    list.sort((a, b) => a.rank - b.rank || String(a.name).localeCompare(String(b.name)));
    return {
      away: list.filter((r) => r.sideOf === "away"),
      home: list.filter((r) => r.sideOf === "home"),
      other: list.filter((r) => !r.sideOf),
      all: list,
    };
  }
  function vmStatusLabel(s) {
    const t = String(s || "").toLowerCase();
    if (/\bout\b|injured reserve|\bir\b/.test(t)) return "OUT";
    if (t.includes("doubt")) return "DOUBTFUL";
    if (t.includes("question")) return "QUESTIONABLE";
    if (t.includes("probable")) return "PROBABLE";
    if (t.includes("day")) return "DAY-TO-DAY";
    return String(s || "NOTE").toUpperCase();
  }
  function vmStatusCls(s) {
    const l = vmStatusLabel(s);
    return l === "OUT" ? "out" : l === "DOUBTFUL" ? "doubt" : l === "QUESTIONABLE" || l === "DAY-TO-DAY" ? "ques" : "note";
  }

  function vmKalshiCodes(team, sample) {
    const out = new Set();
    const a = abbr(team, sample);
    if (a) out.add(String(a).toUpperCase());
    const nt = sportOf(sample) === "NBA" ? nbaTeam(team) : null;
    if (nt?.abbr) out.add(String(nt.abbr).toUpperCase());
    return [...out].filter(Boolean);
  }
  function vmVolume(sample) {
    const A = vmKalshiCodes(sample.away_team, sample);
    const H = vmKalshiCodes(sample.home_team, sample);
    const d = typeof parseWhen === "function" ? parseWhen(sample.commence_time) : null;
    const dates = new Set();
    if (d && !Number.isNaN(d.getTime())) {
      [0, -1, 1].forEach((off) => {
        const x = new Date(d.getTime() + off * 86400000);
        const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", day: "2-digit", month: "short", year: "2-digit" }).formatToParts(x).map((p) => [p.type, p.value]));
        if (parts.year && parts.month && parts.day) dates.add(`${parts.year}${parts.month.toUpperCase()}${parts.day}`);
      });
    }
    const kal = allKalshiMarkets();
    const matchEv = (ev) => {
      const parts = String(ev || "").toUpperCase().split("-");
      const seg = parts[1] || "";
      const dm = seg.match(/^(\d{2}[A-Z]{3}\d{2})/);
      if (!dm) return false;
      if (dates.size && !dates.has(dm[1])) return false;
      const teams = seg.slice(dm[1].length);
      return A.some((a) => H.some((h) => teams === a + h || teams === h + a));
    };
    const rows = [];
    const seen = new Set();
    kal.forEach((m) => {
      if (!matchEv(m.event)) return;
      const k = m.ticker || `${m.event}|${m.title}`;
      if (seen.has(k)) return;
      seen.add(k);
      rows.push({ src: "kalshi", title: m.title || m.subtitle || "", dollar: Number(m.dollar || 0), implied: m.implied, url: m.url, bucket: m.bucket, kind: m.kind });
    });
    // Polymarket (when present): match by team names in title / event text.
    const names = [sample.away_team, sample.home_team].map((x) => String(x || "").toLowerCase()).filter(Boolean);
    const nicks = [sample.away_team, sample.home_team].map((x) => String(x || "").split(" ").pop().toLowerCase());
    allPolymarketMarkets().forEach((m) => {
      const blob = `${m.title || ""} ${m.question || ""} ${m.event_title || ""} ${m.slug || ""} ${m.event_slug || ""}`.toLowerCase();
      const hitNames = names.filter((n) => blob.includes(n)).length + nicks.filter((n) => n.length > 3 && blob.includes(n)).length;
      if (hitNames < 2) return;
      rows.push({ src: "polymarket", title: m.title || m.question || "", dollar: Number(m.dollar || m.volume || 0), implied: m.implied, url: m.url, bucket: m.bucket });
    });
    return rows.filter((r) => r.dollar > 0).sort((a, b) => b.dollar - a.dollar);
  }

  function vmAligned(rows) {
    const sport = sportOf((rows || []).find((r) => sportOf(r)) || {});
    if (sport !== "NBA") return { hits: [], na: true };
    const byKey = new Map();
    const consider = (r, line, edge, src, srcKey) => {
      if (edge == null || edge <= 0 || !Number.isFinite(Number(line)) || Number(line) <= 0) return;
      if (/courtside/i.test(String(src || ""))) return;
      const sig = alignedSignal(r, { line, edge, src: srcKey });
      if (!sig) return;
      const key = `${normName(r.player)}|${normName(r.stat)}|${sig.side}|${sig.line.toFixed(2)}`;
      const prev = byKey.get(key);
      if (!prev || sig.edge > prev.sig.edge) byKey.set(key, { r, sig, src });
    };
    withView("pp", () => {
      (rows || []).forEach((r) => {
        const stdLine = ppStandardLineFor(r);
        if (stdLine == null || ppLineMismatch(r)) return;
        const rl = Number(r.line);
        if (!Number.isFinite(rl) || Math.abs(stdLine - rl) > 0.01) return;
        if (!isFantasyStat(r.stat) && sportsbookCount(r) < 2) return;
        consider(r, stdLine, rowEdge(r), "PP Std", "pp");
      });
    });
    withView("ud", () => {
      (rows || []).forEach((r) => {
        if (!isStandardUd(r)) return;
        if (!isFantasyStat(r.stat) && sportsbookCount(r) < 2) return;
        consider(r, displayLine(r), rowEdge(r), "UD Std", "ud");
      });
    });
    withView("pp", () => {
      (rows || []).forEach((r) => {
        if (r.pp_tier !== "Demon" || r.side !== "Over" || !r.dfs?.prizepicks) return;
        if (!isFantasyStat(r.stat) && sportsbookCount(r) < 2) return;
        consider(r, Number(r.dfs.prizepicks.line ?? r.line), rowEdge(r), "PP Demon", "pp-demon");
      });
    });
    (rows || []).forEach((r) => {
      if (r.is_alternate) return;
      const best = bestBookEdge(r);
      if (!best || alignedBookExcluded(best.book)) return;
      const bm = BOOK_BY_KEY[best.book];
      const bLabel = bm ? (bm.short || bm.name) : String(best.book || "").replace(/_/g, " ");
      consider(r, r.line, best.edge, bLabel, "books");
    });
    const hits = [...byKey.values()].sort((a, b) => (b.sig.perfect ? 1 : 0) - (a.sig.perfect ? 1 : 0) || b.sig.hits - a.sig.hits || b.sig.edge - a.sig.edge);
    return { hits, na: false };
  }

  function vmBestBets(rows) {
    const list = rows || [];
    const bookLabel = (k) => { const bm = BOOK_BY_KEY[k]; return bm ? bm.name : String(k || "").replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()); };
    const ppud = [];
    const ppSeen = new Map();
    withView("pp", () => {
      list.forEach((r) => {
        const stdLine = ppStandardLineFor(r);
        if (stdLine == null || ppLineMismatch(r)) return;
        const rl = Number(r.line);
        if (!Number.isFinite(rl) || Math.abs(stdLine - rl) > 0.01) return;
        if (!isFantasyStat(r.stat) && sportsbookCount(r) < 2) return;
        const edge = rowEdge(r);
        if (edge == null) return;
        const key = `${normName(r.player)}|${normName(r.stat)}|${String(r.side || "").toLowerCase()}`;
        const prev = ppSeen.get(key);
        if (!prev || edge > prev.edge) ppSeen.set(key, { r, book: "prizepicks", line: stdLine, edge, priceTxt: "", hp: hitPct(r) });
      });
    });
    ppud.push(...ppSeen.values());
    const udSeen = new Map();
    withView("ud", () => {
      list.forEach((r) => {
        if (!isStandardUd(r)) return;
        if (!isFantasyStat(r.stat) && sportsbookCount(r) < 2) return;
        const edge = rowEdge(r);
        if (edge == null) return;
        const line = displayLine(r) ?? r.line;
        const key = `${normName(r.player)}|${normName(r.stat)}|${String(r.side || "").toLowerCase()}`;
        const prev = udSeen.get(key);
        if (!prev || edge > prev.edge) udSeen.set(key, { r, book: "underdog", line, edge, priceTxt: "", hp: hitPct(r) });
      });
    });
    ppud.push(...udSeen.values());
    ppud.sort((a, b) => b.edge - a.edge);

    const dfsByPlay = new Map();
    [
      { view: "pick6", book: "pick6", ok: (r) => Boolean(r.dfs?.pick6) && !r.is_alternate && sportsbookCount(r) >= 2 },
      { view: "dabble", book: "dabble", ok: (r) => Boolean(pickemQuote(r, "dabble")) },
      { view: "betr", book: "betr", ok: (r) => Boolean(pickemQuote(r, "betr")) },
    ].forEach(({ view, book, ok }) => {
      withView(view, () => {
        list.forEach((r) => {
          if (!ok(r)) return;
          const edge = rowEdge(r);
          if (edge == null || edge <= 0) return;
          const line = displayLine(r) ?? r.line;
          const key = `${normName(r.player)}|${normName(r.stat)}|${String(r.side || "").toLowerCase()}|${line}`;
          const prev = dfsByPlay.get(key);
          if (!prev || edge > prev.edge) dfsByPlay.set(key, { r, book, line, edge, priceTxt: bookLabel(book), hp: hitPct(r) });
        });
      });
    });
    // Include the best PP/UD positive edges in Best DFS as well.
    ppud.filter((x) => x.edge > 0).forEach((x) => {
      const key = `${normName(x.r.player)}|${normName(x.r.stat)}|${String(x.r.side || "").toLowerCase()}|${x.line}`;
      if (!dfsByPlay.has(key)) dfsByPlay.set(key, { ...x, priceTxt: bookLabel(x.book) });
    });
    const dfs = [...dfsByPlay.values()].sort((a, b) => b.edge - a.edge);

    const exByPlay = new Map();
    ["novig", "prophetx", "kalshi", "polymarket"].forEach((exKey) => {
      withView(exKey, () => {
        list.forEach((r) => {
          if (exKey === "kalshi" ? !kalshiOffer(r) : !isStandardExchange(r, exKey)) return;
          const edge = rowEdge(r);
          if (edge == null || edge <= 0) return;
          let priceTxt = "";
          if (exKey === "kalshi") { const k = kalshiOffer(r); priceTxt = k?.cents != null ? `${k.cents}¢` : ""; }
          else { const b = bookOffer(r, exKey); priceTxt = b?.price != null ? american(b.price) : ""; }
          const key = `${normName(r.player)}|${normName(r.stat)}|${String(r.side || "").toLowerCase()}|${r.line}`;
          const prev = exByPlay.get(key);
          if (!prev || edge > prev.edge) exByPlay.set(key, { r, book: exKey, line: r.line, priceTxt, edge, hp: hitPct(r) });
        });
      });
    });
    const ex = [...exByPlay.values()].sort((a, b) => b.edge - a.edge);

    const tradByPlay = new Map();
    list.forEach((r) => {
      const best = bestBookEdge(r);
      if (!best || best.edge <= 0) return;
      const key = `${normName(r.player)}|${normName(r.stat)}|${String(r.side || "").toLowerCase()}|${r.line}`;
      const prev = tradByPlay.get(key);
      if (!prev || best.edge > prev.edge) tradByPlay.set(key, { r, book: best.book, line: r.line, priceTxt: american(best.price), edge: best.edge, hp: hitPct(r) });
    });
    const trad = [...tradByPlay.values()].sort((a, b) => b.edge - a.edge);
    return { ppud, dfs, ex, trad };
  }

  // ---------- Game Preview rendering ----------
  const pBtn = (r, line, side, cls = "") => `<button type="button" class="player-btn ${cls}" data-player="${escapeHtml(r.player)}" data-eid="${escapeHtml(r.event_id || "")}" data-market="${escapeHtml(r.market || r.stat || "")}" data-side="${escapeHtml(side || r.side || "")}" data-line="${escapeHtml(String(line ?? ""))}">${escapeHtml(r.player)}</button>`;
  const edgePill = (e, big) => `<span class="vm-edge ${big ? "big" : ""} ${e != null && e < 0 ? "neg" : ""}">${e == null ? "—" : `${e > 0 ? "+" : ""}${e.toFixed(1)}%`}${big ? "" : " EDGE"}</span>`;
  const bBadge = (k) => { const bm = extraBookMeta(k); return bm ? bookMark(bm, "sm") : `<span class="gp-pill src">${escapeHtml(k)}</span>`; };
  const slipBtn = (x) => (x.r.dfs?.prizepicks && (x.book === "prizepicks" || x.book === "underdog" || true))
    ? `<button type="button" class="slip-add vm-slip-add" data-eid="${escapeHtml(x.r.event_id || "")}" data-player="${escapeHtml(x.r.player)}" data-stat="${escapeHtml(x.r.stat)}" data-line="${x.r.line ?? ""}" data-side="${escapeHtml(x.r.side)}">+ Slip</button>`
    : "";
  const teamOf = (r, sample) => {
    const t = rowTeam(r);
    const ab = t ? (abbr(t, r) || t) : "";
    return ab;
  };
  function rowTeamSafe(r) { try { return typeof rowTeam === "function" ? rowTeam(r) : (r.team || r.nfl_team || ""); } catch (_) { return ""; } }

  function vmBetRow(x, opts = {}) {
    const r = x.r;
    const tm = rowTeamSafe(r);
    const sub = [tm ? (abbr(tm, r) || tm) : "", r.position || r.pos || ""].filter(Boolean).join(" · ");
    return `<div class="vm-bet-row ${opts.aligned ? "aligned" : ""}">
      ${headshotTag(r.headshot)}
      <div class="vm-bet-id">
        <div class="vm-bet-name">${pBtn(r, x.line, r.side)}</div>
        <div class="vm-bet-sub">${escapeHtml(opts.sub || sub || matchup(r) || "")}</div>
      </div>
      <div class="vm-bet-book">${bBadge(x.book)}</div>
      <div class="vm-bet-play">${sideTag(r.side)} <b class="vm-bet-line">${x.line ?? ""}</b> <span class="vm-bet-stat">${escapeHtml(r.stat || "")}</span></div>
      <div class="vm-bet-price">${x.priceTxt && x.priceTxt !== BOOK_BY_KEY[x.book]?.name ? `<span class="gp-price-pill">${escapeHtml(x.priceTxt)}</span>` : ""}</div>
      ${edgePill(x.edge, true)}
      ${opts.slip === false ? "" : slipBtn(x)}
    </div>`;
  }
  function vmMiniRow(x) {
    const r = x.r;
    return `<div class="vm-mini-row">
      ${bBadge(x.book)}
      <span class="vm-mini-name">${pBtn(r, x.line, r.side)}</span>
      <span class="vm-mini-play">${sideTag(r.side)} <b>${x.line ?? ""}</b> ${escapeHtml(r.stat || "")}</span>
      ${x.priceTxt && x.priceTxt !== BOOK_BY_KEY[x.book]?.name && !/^[A-Z]/.test(x.priceTxt) ? `<span class="gp-price-pill">${escapeHtml(x.priceTxt)}</span>` : ""}
      <span class="vm-mini-edge ${x.edge < 0 ? "neg" : ""}">${x.edge > 0 ? "+" : ""}${x.edge.toFixed(1)}%</span>
    </div>`;
  }

  function vmSwitcherHtml(shown, sample) {
    return `<div class="vm-switcher">${shown.map((g) => {
      const key = gameKeyOf(g);
      return `<button type="button" class="vm-game ${key === state.previewGame ? "on" : ""}" data-vm-game="${escapeHtml(key)}"><b>${escapeHtml(vmShortMatchup(g))}</b> <span>${escapeHtml(vmTipShort(g.commence_time))}</span></button>`;
    }).join("")}</div>`;
  }
  function vmLinesStripHtml(sample, L) {
    return `<div class="vm-lines-strip">
      <div class="vm-match">
        <div class="vm-match-title">${escapeHtml(sample.away_team || L.A)} <span>@</span> ${escapeHtml(sample.home_team || L.H)}</div>
        <div class="vm-match-sub">${escapeHtml(fmtWhen(sample.commence_time))}${sample.broadcasts ? ` · ${escapeHtml(sample.broadcasts)}` : ""}</div>
      </div>
      <div class="vm-line-cell"><span>Spread</span><b>${escapeHtml(L.spread)}</b></div>
      <div class="vm-line-cell"><span>Total</span><b>${escapeHtml(L.total)}</b></div>
      <div class="vm-line-cell"><span>Moneyline</span><b>${escapeHtml(L.ml)}</b></div>
      <div class="vm-line-cell"><span>Implied Team Totals</span><b>${escapeHtml(L.tt)}</b></div>
    </div>`;
  }
  const GP_VIEWS = [["overview", "1 Overview"], ["best", "2 Best Bets"], ["injuries", "3 Injuries"], ["volume", "4 Volume"]];
  function vmPillsHtml() {
    return `<div class="vm-gp-pills" role="tablist">${GP_VIEWS.map(([k, l]) => `<button type="button" class="vm-gp-pill ${vm.gpView === k ? "on" : ""}" data-vm-gpview="${k}">${l}</button>`).join("")}</div>`;
  }

  function vmInjCompactHtml(inj, L, drill) {
    const item = (r) => `<div class="vm-inj-item"><span class="vm-inj-name">${escapeHtml(r.name)}</span><span class="vm-st ${vmStatusCls(r.status)}">${escapeHtml(vmStatusLabel(r.status))}</span></div>`;
    const outs = inj.all.filter((r) => r.rank === 0).length;
    return `<section class="vm-panel vm-inj">
      <header class="vm-panel-head ${drill ? "clickable" : ""}" ${drill ? 'data-vm-gpview="injuries" role="button" tabindex="0" title="Open full Injury Report"' : ""}>
        <h3>Injury Report</h3><span class="vm-count">${outs} out</span>${drill ? `<span class="vm-drill-hint">Open ›</span>` : ""}
      </header>
      <div class="vm-inj-cols">
        <div><div class="vm-inj-team">${escapeHtml(L.A)} · Away</div>${inj.away.length ? inj.away.slice(0, 6).map(item).join("") : `<div class="vm-muted">No injuries listed</div>`}</div>
        <div><div class="vm-inj-team home">${escapeHtml(L.H)} · Home</div>${inj.home.length ? inj.home.slice(0, 6).map(item).join("") : `<div class="vm-muted">No injuries listed</div>`}</div>
      </div>
      ${inj.other.length ? `<div class="vm-muted">${inj.other.length} other listed</div>` : ""}
    </section>`;
  }
  function vmVolRowHtml(m) {
    const px = m.implied != null && Number.isFinite(Number(m.implied)) ? centsWithAmerican(m.implied, 1) : "";
    const tag = m.src === "polymarket" ? `<span class="vol-src-tag pm">PM</span>` : `<span class="vol-src-tag kal">KAL</span>`;
    const title = m.url ? `<a class="vm-vol-title mkt-link" href="${escapeHtml(m.url)}" target="_blank" rel="noopener">${escapeHtml(m.title)}</a>` : `<span class="vm-vol-title">${escapeHtml(m.title)}</span>`;
    return `<div class="vm-vol-row">${tag}${title}<span class="vm-vol-px">${px}</span><b class="vm-vol-d">${escapeHtml(moneyShort(m.dollar) || "$" + Math.round(m.dollar))}</b>${m.url ? `<a class="vm-vol-open" href="${escapeHtml(m.url)}" target="_blank" rel="noopener" title="Open market">↗</a>` : ""}</div>`;
  }
  function vmVolCompactHtml(vol) {
    return `<section class="vm-panel vm-vol">
      <header class="vm-panel-head clickable" data-vm-gpview="volume" role="button" tabindex="0" title="Open full Exchange Volume">
        <h3>Exchange Volume</h3><span class="vm-count">Kalshi $ traded</span><span class="vm-drill-hint">Open ›</span>
      </header>
      <div class="vm-vol-list">${vol.length ? vol.slice(0, 5).map(vmVolRowHtml).join("") : `<div class="vm-muted">No exchange volume for this game yet.</div>`}</div>
    </section>`;
  }

  function renderVmPreview() {
    const host = $("vmPreview");
    if (!host) return;
    const shown = vmGames();
    if (!state.previewGame || !shown.some((g) => gameKeyOf(g) === state.previewGame)) state.previewGame = shown[0] ? gameKeyOf(shown[0]) : "";
    const sample = shown.find((g) => gameKeyOf(g) === state.previewGame);
    if (!sample) { host.innerHTML = `${vmSwitcherHtml(shown)}<div class="empty">No upcoming games.</div>`; return; }
    ensureRecords(sample.sport);
    const rows = rowsForGame(state.previewGame);
    const L = vmLines(sample);
    const inj = vmInjuries(sample);
    const vol = vmVolume(sample);

    if (vm.gpView === "overview") {
      const al = vmAligned(rows);
      const bb = vmBestBets(rows);
      const alCards = al.hits.slice(0, 2).map(({ r, sig, src }) => `<div class="vm-al-card ${sig.perfect ? "perfect" : ""}">
        <div class="vm-al-top">
          ${headshotTag(r.headshot)}
          <div class="vm-al-id">
            <div class="vm-al-name">${pBtn(r, sig.line, sig.side)}</div>
            <div class="vm-bet-sub">${escapeHtml([rowTeamSafe(r) ? abbr(rowTeamSafe(r), r) : "", r.position || ""].filter(Boolean).join(" · "))}${src ? ` · ${escapeHtml(src)}` : ""}</div>
          </div>
          <div class="vm-al-play">${sideTag(sig.side)} <b class="vm-bet-line">${sig.line}</b> <span class="vm-bet-stat">${escapeHtml(r.stat || "")}</span></div>
          ${edgePill(sig.edge)}
        </div>
        <div class="vm-al-sigs">
          <span class="vm-sig">✓ Edge <b>+${sig.edge.toFixed(1)}%</b></span>
          <span class="vm-sig">✓ Last ${sig.graded} <b>${sig.hits}/${sig.graded}</b></span>
          <span class="vm-sig">✓ Proj <b>${Number(sig.proj).toFixed(1)}</b> vs ${sig.line}</span>
          <span class="vm-sig book">Book <b>${escapeHtml(src || "")}</b></span>
        </div>
      </div>`).join("");
      const cell = (title, note, items, empty) => `<div class="vm-bb-cell">
        <div class="vm-bb-head"><span>${title}</span><small>${note}</small></div>
        ${items.length ? items.slice(0, 3).map(vmMiniRow).join("") : `<div class="vm-muted">${empty}</div>`}
      </div>`;
      const ppItems = bb.ppud.filter((x) => x.edge > 0);
      const totalPlays = bb.dfs.length + bb.ex.length + bb.trad.length + ppItems.length;
      host.innerHTML = `
        ${vmSwitcherHtml(shown, sample)}
        ${vmLinesStripHtml(sample, L)}
        <div class="vm-gp-toolbar">${vmPillsHtml()}<span class="vm-gp-hint">Keys 1–4 switch views · click a section header to drill down · click a player for the profile</span></div>
        <div class="vm-gp-grid">
          <div class="vm-gp-left">
            <section class="vm-panel vm-aligned">
              <header class="vm-panel-head"><h3>★ All Signals Agree</h3><span class="vm-count soft">Edge + Last 5 + Projections · standard lines only</span><span class="vm-count gold">${al.hits.length} aligned</span></header>
              ${al.na ? `<div class="vm-muted">All Signals Agree is available for NBA games.</div>` : al.hits.length ? `<div class="vm-al-list">${alCards}</div>` : `<div class="vm-muted">No plays in this game have +EV Edge, Last 5 (4/5+), and Projections all agreeing right now.</div>`}
              ${al.hits.length ? `<div class="vm-al-foot">${al.hits.length} play${al.hits.length === 1 ? "" : "s"} in this game where edge, Last 5, and projections all agree.</div>` : ""}
            </section>
            <section class="vm-panel vm-bb">
              <header class="vm-panel-head clickable" data-vm-gpview="best" role="button" tabindex="0" title="Open Best Bets by Site">
                <h3>Best Bets by Site</h3><span class="vm-count soft">Top +EV edges · standard lines</span><span class="vm-count">${totalPlays} plays</span><span class="vm-drill-hint">Open ›</span>
              </header>
              <div class="vm-bb-grid">
                ${cell("PrizePicks · Underdog", "Standard lines", ppItems, "No +EV standard PP / UD plays right now.")}
                ${cell("Best DFS", "Dabble · Pick6 · Betr", bb.dfs, "No +EV DFS plays right now.")}
                ${cell("Sportsbooks", "Best traditional · no Courtside", bb.trad, "No +EV sportsbook plays right now.")}
                ${cell("Exchanges", "Best exchange", bb.ex, "No +EV exchange plays right now.")}
              </div>
            </section>
          </div>
          <div class="vm-gp-right">
            ${vmInjCompactHtml(inj, L, true)}
            ${vmVolCompactHtml(vol)}
            <div class="vm-safe-slot" aria-hidden="true"></div>
          </div>
        </div>`;
      return;
    }

    // Drill-down focus views
    let focus = "";
    if (vm.gpView === "best") {
      const bb = vmBestBets(rows);
      const al = vmAligned(rows);
      const alKeys = new Set(al.hits.map(({ r, sig }) => `${normName(r.player)}|${normName(r.stat)}|${String(sig.side).toLowerCase()}`));
      const groups = {
        all: [...bb.ppud.filter((x) => x.edge > 0).map((x) => ({ ...x, grp: "ppud" })), ...bb.dfs.filter((x) => !["prizepicks", "underdog"].includes(x.book)).map((x) => ({ ...x, grp: "dfs" })), ...bb.trad.map((x) => ({ ...x, grp: "trad" })), ...bb.ex.map((x) => ({ ...x, grp: "ex" }))],
        dfs: bb.dfs,
        books: bb.trad,
        ex: bb.ex,
        ppud: bb.ppud,
      };
      const seen = new Set();
      let items = (groups[vm.bbSite] || groups.all).filter((x) => {
        const k = `${normName(x.r.player)}|${normName(x.r.stat)}|${String(x.r.side).toLowerCase()}|${x.line}|${x.book}`;
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      }).sort((a, b) => b.edge - a.edge);
      const chips = [["all", "All Sites"], ["dfs", "Best DFS"], ["books", "Sportsbooks"], ["ex", "Exchanges"], ["ppud", "PrizePicks / UD"]];
      focus = `<section class="vm-panel vm-focus">
        <header class="vm-focus-head">
          <div><h2>Best Bets by Site</h2><div class="vm-focus-sub">${escapeHtml(sample.away_team)} @ ${escapeHtml(sample.home_team)} · standard lines · sorted by edge</div></div>
          <span class="vm-count">${items.length} play${items.length === 1 ? "" : "s"} shown</span>
        </header>
        <div class="vm-chips">${chips.map(([k, l]) => `<button type="button" class="vm-chip ${vm.bbSite === k ? "on" : ""}" data-vm-bbsite="${k}">${l}</button>`).join("")}</div>
        <div class="vm-focus-list">${items.length ? items.map((x) => {
          const k = `${normName(x.r.player)}|${normName(x.r.stat)}|${String(x.r.side).toLowerCase()}`;
          const aligned = alKeys.has(k);
          return vmBetRow(x, { aligned, sub: aligned ? `${matchup(x.r)} · ★ All Signals Agree` : "" });
        }).join("") : `<div class="vm-muted">No plays for this site filter right now.</div>`}</div>
      </section>`;
    } else if (vm.gpView === "injuries") {
      const card = (r) => `<div class="vm-inj-card">
        ${headshotTag(r.headshot)}
        <div class="vm-inj-card-id">
          <div class="vm-inj-card-name"><button type="button" class="player-btn" data-player="${escapeHtml(r.name)}">${escapeHtml(r.name)}</button>${r.pos ? `<span class="tag">${escapeHtml(r.pos)}</span>` : ""}</div>
          ${r.detail ? `<div class="vm-inj-note">${escapeHtml(r.detail)}</div>` : ""}
        </div>
        <span class="vm-st big ${vmStatusCls(r.status)}">${escapeHtml(vmStatusLabel(r.status))}</span>
      </div>`;
      const col = (label, team, list) => `<div class="vm-inj-col"><div class="vm-inj-col-head"><span>${escapeHtml(team)}</span><small>${label}</small><span class="vm-count">${list.length}</span></div>${list.length ? list.map(card).join("") : `<div class="vm-muted">No injuries listed.</div>`}</div>`;
      focus = `<section class="vm-panel vm-focus">
        <header class="vm-focus-head"><div><h2>Injury Report</h2><div class="vm-focus-sub">${escapeHtml(sample.away_team)} @ ${escapeHtml(sample.home_team)} · ${inj.all.length} listed</div></div></header>
        <div class="vm-inj-full">
          ${col("Away", `${L.A} · ${sample.away_team || ""}`, inj.away)}
          ${col("Home", `${L.H} · ${sample.home_team || ""}`, inj.home)}
        </div>
        ${inj.other.length ? `<div class="vm-inj-col">${inj.other.map(card).join("")}</div>` : ""}
      </section>`;
    } else if (vm.gpView === "volume") {
      const totalD = vol.reduce((s, m) => s + m.dollar, 0);
      focus = `<section class="vm-panel vm-focus">
        <header class="vm-focus-head"><div><h2>Exchange Volume</h2><div class="vm-focus-sub">${escapeHtml(sample.away_team)} @ ${escapeHtml(sample.home_team)} · Kalshi / Polymarket · sorted by $ traded</div></div><span class="vm-count">${vol.length} markets · ${escapeHtml(moneyShort(totalD) || "$0")}</span></header>
        <div class="vm-focus-list vm-vol-full">${vol.length ? vol.map(vmVolRowHtml).join("") : `<div class="vm-muted">No exchange volume for this game yet.</div>`}</div>
      </section>`;
    }

    const keyInj = inj.all.filter((r) => r.rank <= 1);
    const topVol = vol[0];
    const summary = `<section class="vm-panel vm-summary">
      <header class="vm-panel-head"><h3>Quick Game Summary</h3></header>
      <div class="vm-sum-grid">
        <div><span>Spread</span><b>${escapeHtml(L.spread)}</b></div>
        <div><span>Total</span><b>${escapeHtml(L.total)}</b></div>
        <div><span>Moneyline</span><b>${escapeHtml(L.ml)}</b></div>
        <div><span>Team Totals</span><b>${escapeHtml(L.tt)}</b></div>
      </div>
      <div class="vm-sum-label">Key Injuries <small>${keyInj.length} out / doubtful</small></div>
      <div class="vm-sum-inj">${keyInj.length ? keyInj.slice(0, 6).map((r) => `<span class="vm-sum-inj-item">${escapeHtml(String(r.name).split(" ").slice(-1)[0] === "III" || String(r.name).split(" ").slice(-1)[0] === "Jr." ? String(r.name).split(" ").slice(-2).join(" ") : String(r.name).split(" ").slice(-1)[0])} <i class="vm-st ${vmStatusCls(r.status)}">${escapeHtml(vmStatusLabel(r.status))}</i></span>`).join("") : `<span class="vm-muted">None listed</span>`}</div>
      <div class="vm-sum-label">Top Exchange Volume</div>
      ${topVol ? `<div class="vm-vol-list">${vmVolRowHtml(topVol)}</div>` : `<div class="vm-muted">No exchange volume yet.</div>`}
    </section>`;
    host.innerHTML = `
      <div class="vm-drill-bar">
        <button type="button" class="vm-back" data-vm-gpview="overview">← Back to Overview</button>
        <div class="vm-drill-match"><b>${escapeHtml(L.A)} @ ${escapeHtml(L.H)}</b> <span>${escapeHtml(fmtWhen(sample.commence_time))}</span> <span>·</span> <span>${escapeHtml(L.spread)}</span> <span>·</span> <span>${escapeHtml(L.total)}</span></div>
        ${vmPillsHtml()}
      </div>
      <div class="vm-gp-grid drill">
        <div class="vm-gp-left">${focus}</div>
        <div class="vm-gp-right">${summary}<div class="vm-safe-slot" aria-hidden="true"></div></div>
      </div>`;
  }

  // ---------- Bet Slips featured view ----------
  function renderVmSlip() {
    const host = $("vmSlip");
    if (!host) return;
    let size = state.slipSize || 3;
    let combos = slipCombos(size);
    if (!combos.length) {
      for (const n of [3, 2, 4, 5, 6]) { const c = slipCombos(n); if (c.length) { size = n; combos = c; break; } }
    }
    const c = combos[0];
    const br = Math.max(10, Number(state.bankroll) || 1000);
    const mode = state.kellyMode || "quarter";
    const controls = `<section class="vm-panel vm-slip-controls">
      <header class="vm-panel-head"><h3>Slip Builder Controls</h3></header>
      <div class="vm-ctl-label">Bankroll</div>
      <label class="vm-br">$<input type="number" data-bankroll-input value="${br}" min="10" step="50" aria-label="Bankroll in dollars" /></label>
      <div class="vm-ctl-label">Sizing Mode</div>
      <div class="vm-kelly">
        <button type="button" class="sizing-btn ${mode === "quarter" ? "on" : ""}" data-kelly-mode="quarter">¼ Kelly</button>
        <button type="button" class="sizing-btn ${mode === "half" ? "on" : ""}" data-kelly-mode="half">½ Kelly</button>
        <button type="button" class="sizing-btn ${mode === "unit" ? "on" : ""}" data-kelly-mode="unit">1u</button>
      </div>
      <div class="vm-muted">Kelly capped at 5% of bankroll · 1u = $${(br * 0.01).toFixed(0)}</div>
      ${c ? `<div role="button" tabindex="0" class="vm-spotlight slip-zoomable" data-slip-zoom="combo" data-slip-idx="0">⛶ Slip Spotlight</div><div class="vm-muted center">Click to enlarge the slip full-screen</div>` : ""}
    </section><div class="vm-safe-slot" aria-hidden="true"></div>`;
    let main;
    if (!c) {
      const legs = state.slip || [];
      main = `<section class="vm-panel vm-featured">
        <header class="vm-featured-head"><h2>★ Featured +EV Slip</h2><span class="vm-count">${legs.length} leg${legs.length === 1 ? "" : "s"}</span></header>
        ${legs.length ? `<div class="vm-feat-legs">${legs.slice(0, 5).map((r) => `<div class="vm-feat-leg">${headshotTag(r.headshot)}<div class="vm-bet-id"><div class="vm-bet-name">${escapeHtml(r.player)}</div><div class="vm-bet-sub">${escapeHtml(r.game || matchup(r) || "")}</div></div><div class="vm-bet-play">${sideTag(r.side)} <b class="vm-bet-line">${slipLine(r) ?? ""}</b> <span class="vm-bet-stat">${escapeHtml(r.stat)}</span></div></div>`).join("")}</div>` : ""}
        <div class="vm-muted big">${legs.length < 2 ? "Add at least 2 PrizePicks props with + slip to feature a ranked +EV slip here." : "No ranked combo yet for these legs."}</div>
      </section>`;
    } else {
      const gameKeys = c.combo.map((x) => gameKeyOf(x.r)).filter(Boolean);
      const ks = kellyStakeFor({ p: c.cash / 100, mult: c.pay.mult || (1 / c.pay.be) });
      const legsHtml = c.combo.map((x) => {
        const r = x.r;
        const edge = legEdge(r, "prizepicks");
        return `<div class="vm-feat-leg">
          ${headshotTag(r.headshot)}
          <div class="vm-bet-id">
            <div class="vm-bet-name">${pBtn(r, slipLine(r), r.side)}</div>
            <div class="vm-bet-sub">${escapeHtml([rowTeamSafe(r) ? abbr(rowTeamSafe(r), r) : "", r.position || ""].filter(Boolean).join(" · "))} · ${escapeHtml(r.game || matchup(r) || "")}</div>
          </div>
          <div class="vm-bet-play">${sideTag(r.side)} <b class="vm-bet-line">${slipLine(r) ?? ""}</b> <span class="vm-bet-stat">${escapeHtml(r.stat)}</span></div>
          <div class="vm-feat-hit"><span>To Hit</span><b>${(x.p * 100).toFixed(1)}%</b></div>
          <div class="vm-feat-edge"><span>Edge</span>${edgePill(edge, true)}</div>
        </div>`;
      }).join("");
      const href = typeof ppShareLink === "function" ? ppShareLink(c.combo.map((x) => x.r)) : "";
      main = `<section class="vm-panel vm-featured">
        <header class="vm-featured-head">
          <h2>★ Featured +EV Slip</h2>
          <span class="vm-count">${size}-Pick ${escapeHtml(c.pay.label)}</span>
          <span class="vm-count purple">PrizePicks Standard</span>
          <span class="vm-count right">${size} legs · ${new Set(gameKeys).size} game${new Set(gameKeys).size === 1 ? "" : "s"}</span>
        </header>
        <div class="vm-feat-legs">${legsHtml}</div>
        <div class="vm-feat-metrics">
          <div><span>All ${size} Hit</span><b>${c.cash.toFixed(1)}%</b></div>
          <div><span>Combined Edge</span><b class="${c.edge >= 0 ? "good" : "bad"}">${c.edge >= 0 ? "+" : ""}${c.edge.toFixed(1)}%</b></div>
          <div><span>Payout</span><b>${escapeHtml(c.pay.label)}</b></div>
          <div><span>Break-Even</span><b>${(c.pay.be * 100).toFixed(1)}%</b></div>
          ${href ? `<a class="vm-feat-cta" href="${escapeHtml(href)}" target="_blank" rel="noopener">Open Slip / Copy Picks</a>` : `<button type="button" class="vm-feat-cta slip-zoomable" data-slip-zoom="combo" data-slip-idx="0">Open Slip</button>`}
        </div>
        <div class="vm-feat-kelly">
          <span>Bankroll <b>$${br.toLocaleString()}</b></span>
          <span>· ${escapeHtml(ks.modeLabel)} Rec: <b>$${ks.stake.toFixed(2)}</b></span>
          <span class="good">Est. +EV: <b>${ks.evDollar >= 0 ? "+" : "-"}$${Math.abs(ks.evDollar).toFixed(2)}</b></span>
          <span>Est. Payout <b>$${ks.estPayout.toFixed(2)}</b></span>
        </div>
      </section>`;
    }
    host.innerHTML = `<div class="vm-slip-grid"><div class="vm-slip-left">${main}</div><div class="vm-slip-right">${controls}</div></div>`;
  }

  // ---------- Safe-zone reservation for scrolling views (Board, Movers, others) ----------
  function vmSafeRect() {
    if (!isOn() || vm.cam === "off" || window.innerWidth < 1024) return null;
    const W = 384, H = 244;
    const vw = window.innerWidth, vh = window.innerHeight;
    return vm.cam === "br"
      ? { left: vw - W, right: vw, top: vh - H, bottom: vh, side: "right" }
      : { left: 0, right: W, top: vh - H, bottom: vh, side: "left" };
  }
  const hits = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  function vmLayoutSafeZone() {
    document.querySelectorAll(".vm-sz-spacer").forEach((e) => e.remove());
    document.querySelectorAll(".vm-sz-shift").forEach((e) => { e.classList.remove("vm-sz-shift"); e.style.removeProperty("--vm-shift"); });
    const rect = vmSafeRect();
    if (isOn()) {
      const vis = [...document.querySelectorAll(".vm-gp-right, .vm-slip-right")].find((el) => el.offsetParent !== null && el.getBoundingClientRect().height > 0);
      if (vis) document.body.style.setProperty("--vm-right-top", `${Math.max(0, Math.round(vis.getBoundingClientRect().top))}px`);
    }
    if (!rect || window.scrollY > 4) return;
    const sec = state.section;
    if (sec === "preview" || sec === "slip") return; // these views reserve the corner in their own layout
    if (popupOpen()) return;
    if (sec === "props") {
      const grid = $("cardGrid");
      if (!grid || grid.hidden) return;
      const cards = [...grid.querySelectorAll(":scope > .pcard")];
      cards.forEach((c) => { c.style.removeProperty("grid-column"); c.style.removeProperty("grid-row"); });
      if (!cards.length) return;
      const cols = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
      if (cols < 2) return;
      // Walk visual cells in order; any cell that would sit under the fixed webcam corner is skipped.
      let row = 1, col = 1, guard = 0;
      for (const c of cards) {
        c.style.gridColumn = String(col);
        c.style.gridRow = String(row);
        let tries = 0;
        while (hits(c.getBoundingClientRect(), rect) && tries < cols + 1) {
          if (col >= cols) { row += 1; col = 1; } else col += 1;
          c.style.gridColumn = String(col);
          c.style.gridRow = String(row);
          tries += 1;
        }
        if (col >= cols) { row += 1; col = 1; } else col += 1;
        if (++guard > 400) break;
      }
      return;
    }
    // Row-based views: shift any row that would sit under the camera toward the safe side.
    const wrap = [...document.querySelectorAll(".wrap > *")].find((el) => el.offsetParent !== null && !el.hidden && !el.classList.contains("filters"));
    if (!wrap) return;
    const rows = [...wrap.querySelectorAll("tbody tr, .mv-sec, .bet-card")].filter((r) => r.offsetParent !== null);
    rows.forEach((r) => {
      const rr = r.getBoundingClientRect();
      if (!hits(rr, rect)) return;
      const shift = rect.side === "right" ? rr.right - rect.left + 12 : rect.right - rr.left + 12;
      if (shift <= 0) return;
      r.classList.add("vm-sz-shift");
      r.style.setProperty("--vm-shift", `${Math.ceil(shift)}px`);
    });
  }
  window.__vmLayoutSafeZone = vmLayoutSafeZone;

  // ---------- Hook into renders ----------
  const _render = render;
  render = function (full) {
    const out = _render(full);
    try { afterRender(); } catch (e) { console.error("video mode", e); }
    return out;
  };
  const _renderPreview = renderPreview;
  renderPreview = function () {
    const out = _renderPreview();
    try { if (isOn() && state.section === "preview") renderVmPreview(); } catch (e) { console.error("video mode preview", e); }
    return out;
  };
  function afterRender() {
    ensureChrome();
    syncTabs();
    if (isOn() && state.section === "slip") renderVmSlip();
    if (isOn() && state.section === "preview" && $("vmPreview") && !$("vmPreview").innerHTML) renderVmPreview();
    requestAnimationFrame(vmLayoutSafeZone);
  }

  // ---------- Events ----------
  document.addEventListener("click", (e) => {
    if (e.target.closest("#videoModeBtn")) { setVideoMode(!vm.on); return; }
    if (e.target.closest("#vmExitBtn")) { setVideoMode(false); return; }
    if (e.target.closest("#vmCamBtn")) {
      vm.cam = CAMS[(CAMS.indexOf(vm.cam) + 1) % CAMS.length];
      ls.set(CAM_KEY, vm.cam);
      syncChrome();
      requestAnimationFrame(vmLayoutSafeZone);
      return;
    }
    if (e.target.closest("#vmGuideBtn")) {
      vm.guide = !vm.guide;
      ls.set(GUIDE_KEY, vm.guide ? "1" : "0");
      syncChrome();
      return;
    }
    const tab = e.target.closest(".vm-tab");
    if (tab) { goSection(tab.dataset.vmSec); return; }
    if (!isOn()) return;
    const g = e.target.closest("[data-vm-game]");
    if (g) { state.previewGame = g.dataset.vmGame; vm.gpView = vm.gpView || "overview"; renderVmPreview(); return; }
    const chip = e.target.closest("[data-vm-bbsite]");
    if (chip) { vm.bbSite = chip.dataset.vmBbsite; renderVmPreview(); return; }
    const view = e.target.closest("[data-vm-gpview]");
    if (view && !e.target.closest("a")) { vm.gpView = view.dataset.vmGpview; renderVmPreview(); window.scrollTo({ top: 0 }); return; }
    // Clicking a Video Mode board card body opens the profile (same as its hero).
    const card = e.target.closest("#cardGrid .pcard");
    if (card && !e.target.closest("button, a, input, .pline")) {
      const hero = card.querySelector(".pcard-hero[data-player], .player-btn[data-player]");
      if (hero) { capturePopupListFromEl(hero); openPlayerPopup(hero.dataset.player, hero.dataset.eid || "", hero.dataset.market || "", hero.dataset.side || "", hero.dataset.line || "", hero.dataset.book || ""); }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (typing() || e.metaKey || e.ctrlKey || e.altKey) return;
    if ((e.key === "v" || e.key === "V") && !slipZoomIsOpen()) {
      const setup = $("setupPrompt");
      if (setup && !setup.hidden) return;
      e.preventDefault();
      setVideoMode(!vm.on);
      return;
    }
    if (!isOn()) return;
    if (e.key === "Escape") {
      if (slipZoomIsOpen()) return;
      if (popupOpen()) return; // existing handler closes the popup first
      if (state.section === "preview" && vm.gpView !== "overview") { vm.gpView = "overview"; renderVmPreview(); }
      return;
    }
    if (state.section === "preview" && !popupOpen() && !slipZoomIsOpen() && ["1", "2", "3", "4"].includes(e.key)) {
      vm.gpView = { 1: "overview", 2: "best", 3: "injuries", 4: "volume" }[e.key];
      renderVmPreview();
    }
  });

  let rT = null;
  window.addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(vmLayoutSafeZone, 120); });

  // Restore persisted state
  syncChrome();
})();
