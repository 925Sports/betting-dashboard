#!/usr/bin/env python3
"""Build NFL + CFB dashboard JSON from sheets + Kalshi."""

from __future__ import annotations

import json
import math
import os
import sys
import time
import urllib.request
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import fetch_nfl_props as base

NFL_PP_CSV = os.environ.get(
    "NFL_PP_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vR5CGYxMTghCulNtsHaMDKjkkbbYKaEWt0tJ2ie7iu-Mx2YpBClXzIZaZeYRdkg7LJlt8r_6nrxdqYa/pub?gid=2102978132&single=true&output=csv",
)
NFL_UD_CSV = os.environ.get(
    "NFL_UD_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vR5CGYxMTghCulNtsHaMDKjkkbbYKaEWt0tJ2ie7iu-Mx2YpBClXzIZaZeYRdkg7LJlt8r_6nrxdqYa/pub?gid=1254100508&single=true&output=csv",
)
CFB_SHEET_CSV = os.environ.get(
    "CFB_SHEET_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ6uGq2C3QDX0V5QXJqdOwwPZB22sEAiJ_B2tciWZjqRrsaJO3kFu4X4jwcJQcbZKsHvchNmDLMH0_m/pub?gid=0&single=true&output=csv",
)
CFB_PP_CSV = os.environ.get(
    "CFB_PP_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV0x8a_qRCwt9t2MRmRph7MwHioKNrZTN00niOF2spzpMzxrlaz3cKr5oE_soDhjkeH8NbU4UxsIqe/pub?gid=2102978132&single=true&output=csv",
)
CFB_UD_CSV = os.environ.get(
    "CFB_UD_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSV0x8a_qRCwt9t2MRmRph7MwHioKNrZTN00niOF2spzpMzxrlaz3cKr5oE_soDhjkeH8NbU4UxsIqe/pub?gid=1254100508&single=true&output=csv",
)
CFB_GAME_CSV = os.environ.get(
    "CFB_GAME_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vS8KYFAnWpyXL6XY9_fYAhF1C0YRTewdTvj9Wy0s5vxhTSkFOPCf16BMbJYdyRW9mHTCoEX6RUF60zg/pub?gid=0&single=true&output=csv",
)
MLB_SHEET_CSV = os.environ.get(
    "MLB_SHEET_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vRUJK8Rk88pZm27OK_t8gyU4oQ846-Kp_mXsk0_iNI74lZTObf8JT9avnTA0LtFGA3Vx3xw_JpE5qV7/pub?gid=0&single=true&output=csv",
)
MLB_PP_CSV = os.environ.get(
    "MLB_PP_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSLw3UZqoWqheDXCENlKhAGk8adRqvYH8LFik2LFAhKV4785KLw3a4e6jACDYPoKzqfquYDn5Tg1pB0/pub?gid=0&single=true&output=csv",
)
MLB_UD_CSV = os.environ.get(
    "MLB_UD_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSLw3UZqoWqheDXCENlKhAGk8adRqvYH8LFik2LFAhKV4785KLw3a4e6jACDYPoKzqfquYDn5Tg1pB0/pub?gid=1678510326&single=true&output=csv",
)
MLB_GAME_CSV = os.environ.get(
    "MLB_GAME_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSpPDV6j2efSRShoyK64USbXA6s9eVrOMfWRyZ8G5-acETUwCG50BLegb9DNAj8MGFGlgjYRc9KhvEH/pub?gid=0&single=true&output=csv",
)
SOCCER_SHEET_CSV = os.environ.get(
    "SOCCER_SHEET_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSv3EqqbXNcpHISbfURZau89PstCP4UqnIly3mx73jjkqE_Y3-qrlBVCdS0j38bTOLG26THZgquT3sc/pub?gid=983904871&single=true&output=csv",
)
SOCCER_PROPS_CSV = os.environ.get(
    "SOCCER_PROPS_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSv3EqqbXNcpHISbfURZau89PstCP4UqnIly3mx73jjkqE_Y3-qrlBVCdS0j38bTOLG26THZgquT3sc/pub?gid=0&single=true&output=csv",
)
SOCCER_GAME_CSV = os.environ.get(
    "SOCCER_GAME_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSv3EqqbXNcpHISbfURZau89PstCP4UqnIly3mx73jjkqE_Y3-qrlBVCdS0j38bTOLG26THZgquT3sc/pub?gid=1659498004&single=true&output=csv",
)
SOCCER_PP_CSV = os.environ.get(
    "SOCCER_PP_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vR9cof5aKuKsPbVlQ8rvoVrF2-ROXq096CrSIxIOO9swtl3smSUJ2JOtNcbdpX46RVx1HuqdIGeY57S/pub?gid=0&single=true&output=csv",
)
SOCCER_UD_CSV = os.environ.get(
    "SOCCER_UD_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSv3EqqbXNcpHISbfURZau89PstCP4UqnIly3mx73jjkqE_Y3-qrlBVCdS0j38bTOLG26THZgquT3sc/pub?gid=585437603&single=true&output=csv",
)
WNBA_SHEET_CSV = os.environ.get(
    "WNBA_SHEET_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSIrOa85v_E5zrjF-QB898lgw3TR8jE7tLON-aqiWkb1uZMQ1o1XwkBDwGoX01OUV2QIGU5oDl-QmyE/pub?gid=0&single=true&output=csv",
)
WNBA_UD_CSV = os.environ.get(
    "WNBA_UD_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSIrOa85v_E5zrjF-QB898lgw3TR8jE7tLON-aqiWkb1uZMQ1o1XwkBDwGoX01OUV2QIGU5oDl-QmyE/pub?gid=1524552267&single=true&output=csv",
)
WNBA_GAME_CSV = os.environ.get(
    "WNBA_GAME_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSIrOa85v_E5zrjF-QB898lgw3TR8jE7tLON-aqiWkb1uZMQ1o1XwkBDwGoX01OUV2QIGU5oDl-QmyE/pub?gid=2048707200&single=true&output=csv",
)
WNBA_PP_CSV = os.environ.get(
    "WNBA_PP_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vRsopuNNvgPQEQBFP3JGqYf9LXHTO1sGdip73gkFTEjFw_RVVie4_ycGHC7g6RuunLvCk7yJdFp4ZxQ/pub?gid=0&single=true&output=csv",
)
CBB_SHEET_CSV = os.environ.get(
    "CBB_SHEET_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSlih5zVh4Cc8lD9adZlavkQ3cGIRubL0likj4LYyhuTtdpnnZ-BodsJVBCiQa2HC8kkSNYfGaywd6P/pub?gid=1009829399&single=true&output=csv",
)
CBB_PP_CSV = os.environ.get(
    "CBB_PP_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vQx_BIRvb4w8yfASiJAmasowTnHHrHZQbKyQ6G-Nc7t1Igzx1IH-SLiOizclSV8zgThZ9qMbu7fKclo/pub?gid=0&single=true&output=csv",
)
CBB_UD_CSV = os.environ.get(
    "CBB_UD_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSlih5zVh4Cc8lD9adZlavkQ3cGIRubL0likj4LYyhuTtdpnnZ-BodsJVBCiQa2HC8kkSNYfGaywd6P/pub?gid=1254100508&single=true&output=csv",
)
NBA_SHEET_CSV = os.environ.get(
    "NBA_SHEET_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vRYY3lCP1jiJ3x4cHr87LhcNraa7KGZRKFo1jOa9EoS5VuUEehS2faNZTTM0mhKutJ-t1CDeZF0leXh/pub?gid=1009829399&single=true&output=csv",
)
NBA_UD_CSV = os.environ.get(
    "NBA_UD_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vRYY3lCP1jiJ3x4cHr87LhcNraa7KGZRKFo1jOa9EoS5VuUEehS2faNZTTM0mhKutJ-t1CDeZF0leXh/pub?gid=1254100508&single=true&output=csv",
)
NBA_PP_CSV = os.environ.get(
    "NBA_PP_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSptSZasyTv6ao6maRZ2lUPu3My2_T1gi5gm--1nQ2aGWHO2sVKjxHUPDe461SRXtVCt4iWJ3sl6lqX/pub?gid=0&single=true&output=csv",
)
NBA_GAME_CSV = os.environ.get(
    "NBA_GAME_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vT4xBjgmY-B5sFIFEp8LeNGl2NthvW_WHa-Dbx5CBN0WJI8xv2Cor54mERu_HujGRitJkYAT0BCmNlk/pub?gid=0&single=true&output=csv",
)
NHL_SHEET_CSV = os.environ.get(
    "NHL_SHEET_CSV",
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vR0SqKfzPgLvDstNV43cP4g6uTjSmNnc7kf9yMW0mgXTYEeNYJXBdZS0eiDqAuXQi5E9TpeV0RqJ-NK/pub?gid=0&single=true&output=csv",
)
KALSHI_BASE = "https://external-api.kalshi.com/trade-api/v2"
POLYMARKET_BASE = "https://gamma-api.polymarket.com"

STAT_ALIASES = {
    "pass yards": "Pass Yds", "passing yards": "Pass Yds", "pass yds": "Pass Yds",
    "rush yards": "Rush Yds", "rushing yards": "Rush Yds", "rush yds": "Rush Yds",
    "receiving yards": "Rec Yds", "rec yards": "Rec Yds", "rec yds": "Rec Yds",
    "receptions": "Receptions",
    "rush+rec yds": "Rush+Rec Yds", "rush + rec yards": "Rush+Rec Yds", "rush + rec yds": "Rush+Rec Yds",
    "pass+rush yds": "Pass+Rush Yds", "pass + rush yards": "Pass+Rush Yds", "pass + rush yds": "Pass+Rush Yds",
    "pass tds": "Pass TDs", "passing tds": "Pass TDs",
    "anytime td": "Anytime TD", "anytime tds": "Anytime TD", "anytime touchdown": "Anytime TD",
    "anytime touchdowns": "Anytime TD",
    "fantasy score": "Fantasy Score", "fantasy pts": "Fantasy Score",
    "fantasy points": "Fantasy Score", "fantasy points scored": "Fantasy Score",
    "ud fantasy points": "Fantasy Score", "fantasy pt": "Fantasy Score",
    "fantasy": "Fantasy Score", "dfs fantasy points": "Fantasy Score",
    "hitter fantasy score": "Hitter Fantasy Score", "hitter fantasy points": "Hitter Fantasy Score",
    "batter fantasy score": "Hitter Fantasy Score", "batter fantasy points": "Hitter Fantasy Score",
    "pitcher fantasy score": "Pitcher Fantasy Score", "pitcher fantasy points": "Pitcher Fantasy Score",
    "hits + runs + rbis": "Hits+Runs+RBIs", "hits+runs+rbis": "Hits+Runs+RBIs",
    "hits runs rbis": "Hits+Runs+RBIs", "hrr": "Hits+Runs+RBIs",
    "hitter strikeouts": "Hitter Ks", "batter strikeouts": "Hitter Ks", "hitter ks": "Hitter Ks",
    "pitcher strikeouts": "Pitcher Ks", "pitcher ks": "Pitcher Ks", "strikeouts": "Pitcher Ks",
    "pitches seen": "Pitches Seen",
    "total bases": "Total Bases", "stolen bases": "Stolen Bases", "sb": "Stolen Bases", "stolen base": "Stolen Bases",
    "home runs": "Home Runs", "hr": "Home Runs", "hits": "Hits", "runs": "Runs",
    "rbis": "RBIs", "runs batted in": "RBIs", "rbi": "RBIs",
    "singles": "Singles", "doubles": "Doubles", "triples": "Triples",
    "walks": "Walks", "batter walks": "Walks", "bb": "Walks", "bases on balls": "Walks",
    "walks + hbp": "Walks", "hbp": "HBP", "hit by pitch": "HBP",
    "pitcher outs": "Outs", "outs": "Outs", "earned runs": "ER", "earned runs allowed": "ER",
    "hits allowed": "Hits Allowed", "walks allowed": "Walks Allowed",
    "ints thrown": "INTs", "int": "INTs", "interceptions": "INTs",
    "pass attempts": "Pass Att", "passing attempts": "Pass Att",
    "completions": "Completions", "pass completions": "Completions",
    "pass completion": "Completions", "passing completions": "Completions",
    "rush attempts": "Rush Att", "rushing attempts": "Rush Att",
    "longest reception": "Longest Rec", "longest completion": "Longest Pass",
    "1q rec yards": "1Q Rec Yds", "1h rec yards": "1H Rec Yds",
    "1q pass yards": "1Q Pass Yds", "1h pass yards": "1H Pass Yds",
    "1q rush yards": "1Q Rush Yds", "1h rush yards": "1H Rush Yds",
    "rec targets": "Targets", "sacks": "Sacks",
    "kicking points": "Kicking Pts", "fg made": "Field Goals", "field goals made": "Field Goals",
    "tackles + assists": "Tackles+Ast", "tackles assists": "Tackles+Ast",
    "shots": "Shots", "sot": "Shots On Target", "shots on target": "Shots On Target",
    "goals": "Goals", "assists": "Assists", "g+a": "Goal + Assist",
    "g + a": "Goal + Assist", "goals + assists": "Goal + Assist",
    "goal + assist": "Goal + Assist", "anytime goal": "Anytime Goal",
    "first goal": "First Goal", "goalie saves": "Goalie Saves", "saves": "Goalie Saves",
    "tackles": "Tackles", "fouls drawn": "Fouls Drawn", "fouls committed": "Fouls",
    "1h goals": "1H Goals", "points": "Points", "rebounds": "Rebounds",
    "pts+rebs+asts": "Pts+Rebs+Asts", "pts + rebs + asts": "Pts+Rebs+Asts",
    "points + rebounds + assists": "Pts+Rebs+Asts", "pra": "Pts+Rebs+Asts",
    "pts+rebs": "Pts+Rebs", "pts + rebs": "Pts+Rebs",
    "pts+asts": "Pts+Asts", "pts + asts": "Pts+Asts",
    "rebs+asts": "Rebs+Asts", "rebs + asts": "Rebs+Asts",
    "3-pt made": "3-PT Made", "3pm": "3-PT Made", "threes": "3-PT Made",
    "3-pt attempted": "3-PT Attempted",
    "blocked shots": "Blocks", "blocks": "Blocks", "steals": "Steals",
    "turnovers": "Turnovers", "double-double": "Double-Double",
    "points (combo)": "Points (Combo)",
}


def norm_name(s: str) -> str:
    return " ".join("".join(ch for ch in (s or "").lower() if ch.isalnum() or ch.isspace()).split())


def norm_stat(s: str) -> str:
    raw = " ".join((s or "").replace("_", " ").replace("+", " + ").strip().lower().split())
    if raw.startswith("player "):
        raw = raw[7:]
    if raw.startswith("batter "):
        raw = raw[7:]
    if raw.startswith("pitcher ") and raw not in {"pitcher strikeouts", "pitcher outs", "pitcher ks", "pitcher fantasy score", "pitcher fantasy points"}:
        raw = raw[8:]
    return STAT_ALIASES.get(raw, (s or "").strip())


def same_stat(a, b) -> bool:
    a, b = norm_stat(a), norm_stat(b)
    if a == b:
        return True
    al, bl = a.lower(), b.lower()
    if "fantasy" in al and "fantasy" in bl:
        if ("pitcher" in al) != ("pitcher" in bl):
            return False
        if ("hitter" in al or "batter" in al) != ("hitter" in bl or "batter" in bl):
            return False
        return True
    return False


def safe_download(url: str, label: str) -> str:
    print(f"Downloading {label}…")
    try:
        return base.download_csv(url)
    except Exception as e:
        print(f"{label} failed: {e}")
        return ""


def pct_num(v):
    n = base.to_float(v)
    if n is None:
        return None
    if n <= 1:
        n *= 100
    return round(n, 1)


def parse_pp_fields(r):
    """Handle both the official column layout and the shifted export."""
    odds = (r.get("Odds Type") or "").strip()
    shot = (r.get("Headshot URL") or "").strip()
    data = (r.get("Data ID") or "").strip()
    leagues = {"nfl", "cfb", "ncaaf", "ncaa", "college football", "mlb", "soccer", "epl", "fifa", "wnba", "nba", "nhl", "cbb", "ncaab"}
    tiers = {"standard", "demon", "goblin", "power", "mm", "alternate", "alt"}
    if odds.lower() in leagues or shot.lower() in tiers:
        league, tier = odds, shot
        headshot = data if data.startswith("http") else ""
        pp_id = data if data and not data.startswith("http") else ""
    else:
        league, tier = "", odds
        headshot = shot if shot.startswith("http") else (data if data.startswith("http") else "")
        pp_id = data if data and not data.startswith("http") else ""
    tier_l = (tier or "standard").lower()
    if "demon" in tier_l:
        tier = "Demon"
    elif "goblin" in tier_l:
        tier = "Goblin"
    elif "alt" in tier_l or tier_l in {"power", "mm", "promo"}:
        tier = "Alternate"
    else:
        tier = "Standard"
    return league, tier, headshot, pp_id


def load_pp(url: str):
    text = safe_download(url, "PrizePicks optimizer")
    if not text:
        return []
    rows = (
        base.parse_csv_text(text, "Source,Sport,Player ID")
        or base.parse_csv_text(text, "Player + Prop,Player + Prop + Line")
        or base.parse_csv_text(text, "Date,Start Time,Player Name")
        or base.parse_csv_text(text, "Sport,Player ID,Player Name")
        or base.parse_csv_text(text)
    )
    out = []
    for r in rows:
        player = r.get("Player Name") or ""
        if not player:
            continue
        league, tier, headshot, pp_id = parse_pp_fields(r)
        side = (r.get("Bet Tag") or "Over").strip().title()
        if side.lower() in {"more", "higher"}:
            side = "Over"
        if side.lower() in {"less", "lower"}:
            side = "Under"
        if side.lower() not in {"over", "under", "yes", "no"}:
            eo = pct_num(r.get("Edge % Over"))
            eu = pct_num(r.get("Edge % Under"))
            side = "Under" if (eu or 0) > (eo or 0) else "Over"
        stat = norm_stat(r.get("Stat Type") or "")
        is_fantasy = "fantasy" in stat.lower()
        edge = pct_num(r.get("% Edge") or r.get("Edge %"))
        if edge is None:
            edge = pct_num(r.get("Edge % Over") if side == "Over" else r.get("Edge % Under"))
        nv = None
        if not is_fantasy:
            nv = pct_num(r.get("Average No-Vig Over %") if side == "Over" else r.get("Average No-Vig Under %"))
            if nv is None or nv > 99 or nv < 1:
                nv = pct_num(r.get("No-Vig Over %") if side == "Over" else r.get("No-Vig Under %"))
            if nv is not None and (nv > 99 or nv < 1):
                nv = None
        out.append({
            "player": player,
            "player_key": norm_name(player),
            "stat": stat,
            "line": base.to_float(r.get("Line Score")),
            "side": side,
            "pp_tier": tier,
            "league": league,
            "headshot": headshot,
            "pp_id": pp_id,
            "projection": base.to_float(r.get("Projection")),
            "pp_edge": edge,
            "edge_over": pct_num(r.get("Edge % Over")),
            "edge_under": pct_num(r.get("Edge % Under")),
            "true_point": base.to_float(r.get("True Point")),
            "avg_line": base.to_float(r.get("Average Line")),
            "nv_pct": nv,
            "proj_vs_line": base.to_float(r.get("Projection vs Line")),
            "correlates": r.get("Correlates") or "",
            "game": r.get("Game Short Title") or r.get("Match Title") or "",
            "commence_time": r.get("Game Start Time") or r.get("Scheduled At") or r.get("Start Time") or "",
            "spread": base.to_float(r.get("Spread")),
            "total": base.to_float(r.get("O/U")),
            "player_id": (r.get("Player ID") or "").strip(),
            "broadcasts": (r.get("Broadcasts") or "").strip(),
        })
    print(f"PP rows={len(out)}")
    return out


def load_ud(url: str):
    text = safe_download(url, "Underdog filter")
    if not text:
        return []
    rows = (
        base.parse_csv_text(text, "Source,Sport,Player ID")
        or base.parse_csv_text(text, "ID,Player Name")
        or base.parse_csv_text(text)
    )
    out = []
    for r in rows:
        player = r.get("Player Name") or ""
        if not player:
            continue
        stat = norm_stat(r.get("Stat Type") or r.get("Stat Description") or "")
        out.append({
            "player": player,
            "player_key": norm_name(player),
            "stat": stat,
            "line": base.to_float(r.get("Line Score") or r.get("Stat Value")),
            "over_price": base.to_float(r.get("Higher Price")),
            "under_price": base.to_float(r.get("Lower Price")),
            "headshot": r.get("Headshot URL") or r.get("Player Image URL") or "",
            "game": r.get("Game Short Title") or r.get("Match Title") or "",
            "commence_time": r.get("Game Start Time") or r.get("Scheduled At") or "",
            "spread": base.to_float(r.get("Spread")),
            "total": base.to_float(r.get("O/U")),
            "pp_edge": pct_num(r.get("Edge %") or r.get("% Edge")),
            "broadcasts": (r.get("Broadcasts") or "").strip(),
            "venue_type": (r.get("Venue Type") or "").strip(),
            "venue_name": (r.get("Venue Name") or "").strip(),
            "weather": (r.get("Weather Condition") or "").strip(),
            "temp": (r.get("Weather Temperature") or "").strip(),
            "position": (r.get("Player Position Name") or "").strip(),
            "nv_over": pct_num(r.get("Average No-Vig Over %") or r.get("True Over Odds (No Vig)") or r.get("No-Vig Over %") or r.get("NV Over")),
            "nv_under": pct_num(r.get("Average No-Vig Under %") or r.get("True Under Odds (No Vig)") or r.get("No-Vig Under %") or r.get("NV Under")),
        })
    print(f"UD rows={len(out)}")
    return out


def sane_pct(v):
    """Hit rates only. Drop sheet formula blowups like 254%."""
    n = base.to_float(v)
    if n is None:
        return None
    if n <= 1:
        n *= 100
    if n < 1 or n > 99:
        return None
    return round(n, 1)


NAME_SKIP = {"jr", "sr", "ii", "iii", "iv", "v"}


def name_tokens(s: str):
    return [t for t in norm_name(s).split() if t and t not in NAME_SKIP]


def last_first_key(s: str) -> str:
    toks = name_tokens(s)
    if not toks:
        return ""
    first = toks[0][0] if toks[0] else ""
    return f"{toks[-1]}|{first}"


def is_whole_line(n) -> bool:
    n = base.to_float(n)
    if n is None:
        return False
    return abs(n - round(n)) < 1e-9


def poisson_pmf(k: int, lam: float) -> float:
    if k < 0 or lam <= 0:
        return 0.0
    return math.exp(-lam) * (lam ** k) / math.factorial(k)


def poisson_cdf(k: int, lam: float) -> float:
    return sum(poisson_pmf(i, lam) for i in range(max(0, int(k) + 1)))


def lambda_from_cdf(k: int, p: float) -> float:
    """Find λ such that P(X <= k) ≈ p. Higher λ lowers the CDF."""
    p = min(0.97, max(0.03, float(p)))
    lo, hi = 0.01, 80.0
    for _ in range(50):
        mid = (lo + hi) / 2.0
        if poisson_cdf(k, mid) > p:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2.0


EXACT_LINE_TOL = 0.01


def exact_line_match(a, b) -> bool:
    """True when two lines are the same number (within 0.01) or either is missing."""
    x = base.to_float(a)
    y = base.to_float(b)
    if x is None or y is None:
        return True
    return abs(float(x) - float(y)) <= EXACT_LINE_TOL


def _zero_line(v) -> bool:
    """True when a line value is present but not a real posted line (<= 0 or blank/non-numeric).

    None means "no line field" (price-only offers such as moneylines / Anytime TD) and is left alone.
    Real small lines such as 0.25 / 0.5 are valid.
    """
    if v is None:
        return False
    if isinstance(v, str) and not v.strip():
        return True
    n = base.to_float(v)
    return n is None or n <= 0


def drop_zero_line_offers(rows):
    """A site with no line is sometimes written as 0. Drop those DFS/book offers so a
    missing line never shows up as a 0 line (Middles, Underdog, Game Preview, slips)."""
    dropped = 0
    for r in rows:
        for grp in ("dfs", "books"):
            offers = r.get(grp)
            if not isinstance(offers, dict):
                continue
            for key in list(offers.keys()):
                o = offers[key]
                if isinstance(o, dict) and "line" in o and _zero_line(o.get("line")):
                    del offers[key]
                    dropped += 1
        cmp = r.get("fantasy_cmp")
        if isinstance(cmp, dict):
            if any(cmp.get(k) is not None and _zero_line(cmp.get(k)) for k in ("ud", "ud_as_pp")):
                for k in ("ud", "ud_as_pp", "diff_pp", "diff_ud"):
                    cmp.pop(k, None)
    if dropped:
        print(f"Dropped {dropped} offers with line <= 0")
    return rows


def drop_mismatched_pp(rows):
    """A PrizePicks offer copied onto a sportsbook alternate-line row (same PP id / line,
    different row line) makes that alt row look like the PP bet and carries the alt
    line's hit %. Drop the copied offer when the real PP-line row already carries it."""
    carriers = defaultdict(list)
    for r in rows:
        pp = (r.get("dfs") or {}).get("prizepicks")
        if not pp:
            continue
        pp_line = pp.get("line") if pp.get("line") is not None else r.get("line")
        if exact_line_match(pp_line, r.get("line")):
            carriers[(norm_name(r.get("player") or ""), norm_stat(r.get("stat") or ""), r.get("side"), line_key(pp_line))].append(r)
    dropped = 0
    demoted_ids = set()
    for r in rows:
        dfs = r.get("dfs") or {}
        pp = dfs.get("prizepicks")
        if not pp:
            continue
        pp_line = pp.get("line") if pp.get("line") is not None else r.get("line")
        row_line = base.to_float(r.get("line"))
        if row_line is not None and row_line <= 0 and "fantasy" not in str(r.get("stat") or "").lower():
            # Bogus / zero line rows never grade a DFS offer.
            if base.to_float(pp_line) is not None and base.to_float(pp_line) > 0:
                del dfs["prizepicks"]
                dropped += 1
            continue
        if exact_line_match(pp_line, r.get("line")):
            continue
        key = (norm_name(r.get("player") or ""), norm_stat(r.get("stat") or ""), r.get("side"), line_key(pp_line))
        if not carriers.get(key):
            continue
        pid = str(pp.get("id") or r.get("pp_id") or "")
        if pid.isdigit():
            demoted_ids.add((pid, norm_name(r.get("player") or ""), norm_stat(r.get("stat") or "")))
        del dfs["prizepicks"]
        dropped += 1
        if (r.get("pp_tier") or "Standard") == "Standard":
            # This row's number is a sportsbook alternate, not the PrizePicks line.
            r["pp_tier"] = "Alternate"
            r["is_alternate"] = True
    # The real PP-line row may have been demoted to Alternate because the copied
    # alt-line row won the "Standard" slot. Give Standard back to the PP-line row.
    restored = 0
    for r in rows:
        pp = (r.get("dfs") or {}).get("prizepicks")
        if not pp or r.get("pp_tier") != "Alternate":
            continue
        pp_line = pp.get("line") if pp.get("line") is not None else r.get("line")
        if not exact_line_match(pp_line, r.get("line")):
            continue
        pid = str(pp.get("id") or r.get("pp_id") or "")
        if (pid, norm_name(r.get("player") or ""), norm_stat(r.get("stat") or "")) in demoted_ids:
            r["pp_tier"] = "Standard"
            r["is_alternate"] = False
            restored += 1
    print(f"Dropped {dropped} PrizePicks offers copied onto mismatched alt-line rows; restored {restored} Standard PP-line rows")
    return rows


def consensus_half_line(row) -> float | None:
    """Prefer a .5 sportsbook line next to the PrizePicks number."""
    pp = base.to_float(row.get("line"))
    book_nums = []
    for b in (row.get("books") or {}).values():
        n = base.to_float(b.get("line"))
        if n is not None:
            book_nums.append(n)
    halves = [n for n in book_nums if abs((n * 2) % 2 - 1) < 0.05]
    if pp is not None:
        near = [n for n in halves if abs(n - pp) <= 0.6]
        if near:
            return Counter(near).most_common(1)[0][0]
    if halves:
        return Counter(halves).most_common(1)[0][0]
    extra = []
    if row.get("book_line") is not None:
        extra.append(row["book_line"])
    if row.get("avg_line") is not None:
        extra.append(row["avg_line"])
    nums = [base.to_float(x) for x in book_nums + extra]
    nums = [n for n in nums if n is not None]
    if not nums:
        return None
    return Counter(nums).most_common(1)[0][0]


def half_line_nv(row, half):
    """This side's no-vig % at the .5 sportsbook line (already one-sided on the row)."""
    vals = []
    for rec in (row.get("books") or {}).values():
        n = base.to_float((rec or {}).get("line"))
        if n is None or abs(n - half) > 0.2:
            continue
        nv = sane_pct(rec.get("no_vig"))
        if nv is not None:
            vals.append(nv)
    if vals:
        vals.sort()
        return vals[len(vals) // 2]
    return None


def cash_from_half(side, L, half, p_over_half):
    """Turn P(X > half) into PrizePicks cash P(X > L) / P(X < L). Push at L is void."""
    p = min(0.97, max(0.03, float(p_over_half) / 100.0))
    side = (side or "").title()
    if abs(half - (L - 0.5)) <= 0.2:
        # half is L-0.5 so Over-half = P(X >= L)
        p_lt_L = max(0.03, min(0.97, 1.0 - p))
        lam = lambda_from_cdf(L - 1, p_lt_L)
        push = poisson_pmf(L, lam) * 100
        over_cash = (1.0 - poisson_cdf(L, lam)) * 100
        under_cash = poisson_cdf(L - 1, lam) * 100
    elif abs(half - (L + 0.5)) <= 0.2:
        # half is L+0.5 so Over-half = P(X >= L+1) = over cash already
        p_le_L = max(0.03, min(0.97, 1.0 - p))
        lam = lambda_from_cdf(L, p_le_L)
        push = poisson_pmf(L, lam) * 100
        over_cash = (1.0 - poisson_cdf(L, lam)) * 100
        under_cash = poisson_cdf(L - 1, lam) * 100
    else:
        return None
    cash = over_cash if side == "Over" else under_cash
    return sane_pct(cash), sane_pct(push), round(lam, 3)


def over_half_pct(row, half, raw):
    """P(stat > half) as a 0–100. Book no-vig on this row is THIS side, not always Over."""
    side = str(row.get("side") or "").title()
    nv = half_line_nv(row, half) if half is not None else None
    src = nv if nv is not None else raw
    if src is None:
        return None
    if side == "Under":
        return 100.0 - float(src)
    return float(src)


def apply_strict_hit(row):
    if "fantasy" in str(row.get("stat") or "").lower():
        return
    if not is_whole_line(row.get("line")):
        return
    L = int(round(float(row["line"])))
    half = consensus_half_line(row)
    raw = row.get("pct_to_hit")
    src = over_half_pct(row, half, raw)
    if half is None or src is None:
        return
    out = cash_from_half(row.get("side"), L, half, src)
    if not out:
        return
    cash, push, lam = out
    if cash is None:
        return
    row["pct_raw"] = raw
    row["pct_to_hit"] = cash
    row["pct_push"] = push
    row["hit_lambda"] = lam
    row["hit_model"] = "cash_no_push"
    row["book_line"] = half


def apply_sibling_cash(rows):
    """Whole-number PrizePicks cash from a sibling .5 line that actually has book prices."""
    buckets = defaultdict(list)
    for r in rows:
        if "fantasy" in str(r.get("stat") or "").lower():
            continue
        buckets[(norm_name(r.get("player") or ""), str(r.get("stat") or "").lower())].append(r)
    fixed = 0
    for group in buckets.values():
        halves = []
        for r in group:
            line = base.to_float(r.get("line"))
            if line is None or is_whole_line(line):
                continue
            nv = half_line_nv(r, line)
            if nv is None:
                continue
            side = str(r.get("side") or "").title()
            p_over = (100.0 - float(nv)) if side == "Under" else float(nv)
            halves.append((line, p_over))
        if not halves:
            continue
        for r in group:
            if str(r.get("sport") or "").upper() in ("NBA", "CBB"):
                continue
            if not is_whole_line(r.get("line")):
                continue
            L = int(round(float(r["line"])))
            near = [(h, p) for h, p in halves if abs(h - L) <= 0.6]
            if not near:
                continue
            near.sort(key=lambda x: abs(x[0] - L))
            half, p_over = near[0]
            out = cash_from_half(r.get("side"), L, half, p_over)
            if not out or out[0] is None:
                continue
            cash, push, lam = out
            r["pct_raw"] = r.get("pct_to_hit")
            r["pct_to_hit"] = cash
            r["pct_push"] = push
            r["hit_lambda"] = lam
            r["hit_model"] = "cash_no_push"
            r["book_line"] = half
            fixed += 1
    print(f"Whole-line cash from sibling .5 = {fixed}")


def fill_headshots(rows, *sources):
    shots = {}

    def add(name, url):
        url = (url or "").strip()
        if not name or not url or not url.startswith("http"):
            return
        shots[norm_name(name)] = url
        key = last_first_key(name)
        if key:
            shots.setdefault(key, url)

    for group in sources:
        for r in group or []:
            add(r.get("player"), r.get("headshot"))
    for r in rows:
        add(r.get("player"), r.get("headshot"))
    filled = 0
    for r in rows:
        if r.get("headshot"):
            continue
        hit = shots.get(norm_name(r.get("player") or "")) or shots.get(last_first_key(r.get("player") or ""))
        if hit:
            r["headshot"] = hit
            filled += 1
    print(f"Loose headshot fills={filled}")


def side_sheet_hit(p, side):
    """PP sheet Edge % Over / Under is the model's hit rate for that line."""
    over = sane_pct(p.get("edge_over"))
    under = sane_pct(p.get("edge_under"))
    side = str(side or "").title()
    if side == "Under":
        return under if under is not None else sane_pct(p.get("pp_edge"))
    return over if over is not None else sane_pct(p.get("pp_edge"))


def attach_pp(row, p, take_hit=True):
    row["headshot"] = p.get("headshot") or row.get("headshot")
    row["projection"] = p.get("projection")
    row["pp_sheet_edge"] = p.get("pp_edge")
    row["true_point"] = p.get("true_point")
    row["proj_vs_line"] = p.get("proj_vs_line")
    row["correlates"] = p.get("correlates")
    row["pp_id"] = p.get("pp_id") or row.get("pp_id")
    if p.get("broadcasts") and not row.get("broadcasts"):
        row["broadcasts"] = p["broadcasts"]
    if p.get("pp_tier"):
        row["pp_tier"] = p["pp_tier"]
    row.setdefault("dfs", {})["prizepicks"] = {
        "line": p.get("line") if p.get("line") is not None else row.get("line"),
        "price": -117,
        "multiplier": None,
        "id": p.get("pp_id") or "",
    }
    stat = str(p.get("stat") or row.get("stat") or "")
    is_fantasy = "fantasy" in stat.lower()
    nba = str(row.get("sport") or "").upper() in ("NBA", "CBB")
    if nba and not is_fantasy:
        pp_line = base.to_float(p.get("line"))
        row_line = base.to_float(row.get("line"))
        same = pp_line is None or row_line is None or abs(pp_line - row_line) <= 0.26
        if take_hit and same:
            hit = side_sheet_hit(p, row.get("side"))
            if hit is not None:
                row["pct_to_hit"] = hit
                row["pp_sheet_edge"] = hit
            row["sheet_over"] = sane_pct(p.get("edge_over"))
            row["sheet_under"] = sane_pct(p.get("edge_under"))
        else:
            row["pp_sheet_edge"] = None
        if row.get("book_line") is None:
            row["book_line"] = p.get("avg_line")
        # Whole-number PP lines push. Replace the sheet under with cash from the book .5.
        if is_whole_line(row.get("line")):
            apply_strict_hit(row)
        return
    edge = sane_pct(p.get("pp_edge"))
    nv = sane_pct(p.get("nv_pct"))
    line = p.get("line") if p.get("line") is not None else row.get("line")
    avg = p.get("avg_line")
    diff = None
    if line is not None and avg is not None:
        try:
            diff = abs(float(line) - float(avg))
        except (TypeError, ValueError):
            diff = None

    pp_line = base.to_float(p.get("line"))
    row_line = base.to_float(row.get("line"))
    same_line = pp_line is None or row_line is None or abs(pp_line - row_line) <= 0.26
    if is_fantasy:
        row["pct_to_hit"] = edge
    elif same_line and nv is not None:
        row["pct_to_hit"] = nv
    elif same_line and edge is not None:
        row["pct_to_hit"] = edge
    cur = row.get("pct_to_hit")
    if cur is not None and (cur > 99 or cur < 1):
        row["pct_to_hit"] = edge if is_fantasy else None
    if not is_fantasy:
        if row.get("book_line") is None:
            row["book_line"] = avg if avg is not None else p.get("avg_line")
        apply_strict_hit(row)


PROFILE_KEYS = ("position", "venue_type", "venue_name", "weather", "temp", "broadcasts", "headshot")


def apply_ud_profile(row, ud_list):
    if not ud_list:
        return
    u = next((x for x in ud_list if x.get("position") or x.get("weather") or x.get("venue_type")), ud_list[0])
    for k in PROFILE_KEYS:
        if u.get(k) and not row.get(k):
            row[k] = u[k]


def apply_ud(row, ud_list):
    apply_ud_profile(row, ud_list)
    for u in ud_list or []:
        if not same_stat(u.get("stat"), row.get("stat")):
            continue
        if u.get("line") is None or _zero_line(u.get("line")):
            continue
        row["headshot"] = row.get("headshot") or u.get("headshot")
        price = u.get("over_price") if row.get("side") == "Over" else u.get("under_price")
        row.setdefault("dfs", {})["underdog"] = {
            "line": u.get("line"),
            "price": price if price is not None else -112,
            "multiplier": None,
            "source": "filter",
        }
        nv = u.get("nv_over") if row.get("side") == "Over" else u.get("nv_under")
        if nv is not None:
            row["pct_ud"] = sane_pct(nv)
        elif "fantasy" in str(u.get("stat") or "").lower():
            row["pct_ud"] = estimate_fantasy_ud(row, u.get("line"))
        elif row.get("pct_to_hit") is not None and exact_line_match(u.get("line"), row.get("line")):
            # Only borrow this row's hit % when the Underdog line is the same number.
            row["pct_ud"] = sane_pct(row.get("pct_to_hit"))
        return True
    return False


def line_key(v):
    n = base.to_float(v)
    if n is None:
        return None
    return round(float(n), 2)


def link_combo_books(rows):
    """Copy combo-sheet book prices onto tool rows that came in without them."""
    by = defaultdict(list)
    for r in rows:
        if r.get("books"):
            by[(norm_name(r.get("player")), norm_stat(r.get("stat")), r.get("side"))].append(r)
    copied = 0
    for r in rows:
        if r.get("books"):
            continue
        if not (r.get("dfs") or {}):
            continue
        key = (norm_name(r.get("player")), norm_stat(r.get("stat")), r.get("side"))
        line = base.to_float(r.get("line"))
        best, best_diff = None, 1e9
        for src in by.get(key, []):
            diff = abs((base.to_float(src.get("line")) or 0) - (line or 0))
            if diff < best_diff:
                best_diff, best = diff, src
        if not best or best_diff > 0.51:
            continue
        r["books"] = {k: dict(v) for k, v in (best.get("books") or {}).items()}
        if r.get("avg_line") is None:
            r["avg_line"] = best.get("avg_line")
        if r.get("book_line") is None:
            r["book_line"] = best.get("book_line") or best.get("avg_line")
        copied += 1
    print(f"Linked combo books onto {copied} tool rows")
    return rows


def stamp_pp_id(row, pp_id):
    if not str(pp_id or "").isdigit():
        return
    row["pp_id"] = str(pp_id)
    pp = (row.get("dfs") or {}).get("prizepicks")
    if pp is not None:
        pp["id"] = str(pp_id)


def enrich_props(rows, pp_rows, ud_rows, sport=""):
    if str(sport).upper() in ("NBA", "CBB"):
        for row in rows:
            row["sport"] = sport.upper()
    pp_by = defaultdict(list)
    ud_by = defaultdict(list)
    for r in pp_rows:
        pp_by[r["player_key"]].append(r)
    for r in ud_rows:
        ud_by[r["player_key"]].append(r)

    have_stat = set()
    for row in rows:
        key = norm_name(row["player"])
        have_stat.add((key, norm_stat(row["stat"]), row.get("side"), line_key(row.get("line"))))
        same_near = []
        other_id = None
        far, far_diff = None, 1e9
        for p in pp_by.get(key, []):
            if not same_stat(p["stat"], row["stat"]):
                continue
            diff = abs((p["line"] or 0) - (row.get("line") or 0))
            same_side = not (p.get("side") and row.get("side") and p["side"] != row["side"])
            has_id = str(p.get("pp_id") or "").isdigit()
            if same_side and diff < far_diff:
                far_diff, far = diff, p
            if diff <= 0.26:
                if same_side:
                    same_near.append((0 if has_id else 1, diff, p))
                elif has_id and other_id is None:
                    other_id = p.get("pp_id")
        if same_near:
            same_near.sort(key=lambda x: (x[0], x[1]))
            attach_pp(row, same_near[0][2])
        elif far is not None and not (row.get("dfs") or {}).get("prizepicks"):
            same_line = abs((far.get("line") or 0) - (row.get("line") or 0)) <= 0.26
            attach_pp(row, far, take_hit=same_line)
        if not str(row.get("pp_id") or "").isdigit() and other_id:
            stamp_pp_id(row, other_id)
        apply_ud(row, ud_by.get(key, []))

    extra = 0
    for p in pp_rows:
        sig = (p["player_key"], norm_stat(p["stat"]), p.get("side"), line_key(p.get("line")))
        if sig in have_stat:
            continue
        have_stat.add(sig)
        extra += 1
        game_title = p.get("game") or ""
        away, home = "", ""
        if " @ " in game_title:
            away, home = [x.strip() for x in game_title.split(" @ ", 1)]
        rows.append({
            "player": p["player"], "stat": p["stat"], "market": p["stat"],
            "side": p.get("side") or "Over", "line": p.get("line"),
            "game": game_title, "home_team": home, "away_team": away,
            "commence_time": p.get("commence_time") or "",
            "event_id": p.get("pp_id") or f"pp-{p['player_key']}-{p['stat']}-{p.get('line')}-{p.get('side')}",
            "pct_to_hit": (
                sane_pct(p.get("pp_edge"))
                if "fantasy" in str(p.get("stat") or "").lower()
                else (
                    side_sheet_hit(p, p.get("side") or "Over")
                    if str(sport).upper() in ("NBA", "CBB")
                    else (sane_pct(p.get("nv_pct")) or sane_pct(p.get("pp_edge")))
                )
            ),
            "ev": None, "pp_tier": p.get("pp_tier"),
            "book_line": p.get("avg_line"), "best": None,
            "spread": p.get("spread"), "total": p.get("total"),
            "dfs": {"prizepicks": {"line": p.get("line"), "price": -117, "multiplier": None, "id": p.get("pp_id") or ""}},
            "books": {}, "headshot": p.get("headshot"), "projection": p.get("projection"),
            "pp_sheet_edge": side_sheet_hit(p, p.get("side") or "Over") if str(sport).upper() in ("NBA", "CBB") else p.get("pp_edge"),
            "sheet_over": sane_pct(p.get("edge_over")) if str(sport).upper() in ("NBA", "CBB") else None,
            "sheet_under": sane_pct(p.get("edge_under")) if str(sport).upper() in ("NBA", "CBB") else None,
            "true_point": p.get("true_point"),
            "proj_vs_line": p.get("proj_vs_line"),
            "correlates": p.get("correlates"), "pp_id": p.get("pp_id"),
            "sheet_only": True,
            "sport": sport or "",
            "broadcasts": p.get("broadcasts") or "",
        })
        apply_ud(rows[-1], ud_by.get(p["player_key"], []))
    print(f"Added {extra} extra PP stat rows (combo/fantasy/etc)")
    id_by_leg = {}
    for row in rows:
        pid = str(row.get("pp_id") or "")
        if not pid.isdigit():
            continue
        pp_line = ((row.get("dfs") or {}).get("prizepicks") or {}).get("line")
        id_by_leg[(norm_name(row.get("player") or ""), norm_stat(row.get("stat") or ""), line_key(pp_line if pp_line is not None else row.get("line")))] = pid
    copied = 0
    for row in rows:
        if str(row.get("pp_id") or "").isdigit():
            continue
        pp = (row.get("dfs") or {}).get("prizepicks") or {}
        if not pp:
            continue
        line = pp.get("line") if pp.get("line") is not None else row.get("line")
        hit = id_by_leg.get((norm_name(row.get("player") or ""), norm_stat(row.get("stat") or ""), line_key(line)))
        if hit:
            stamp_pp_id(row, hit)
            copied += 1
    if copied:
        print(f"Copied projection ids onto {copied} opposite-side rows")
    for row in rows:
        apply_ud(row, ud_by.get(norm_name(row.get("player") or ""), []))
    extra_ud = 0
    have_ud = {(norm_name(r.get("player") or ""), r.get("stat")) for r in rows if (r.get("dfs") or {}).get("underdog", {}).get("source") == "filter"}
    for u in ud_rows:
        key = (u.get("player_key"), u.get("stat"))
        if not u.get("player") or not u.get("stat") or key in have_ud:
            continue
        if u.get("line") is None or _zero_line(u.get("line")):
            continue
        have_ud.add(key)
        extra_ud += 1
        game_title = u.get("game") or ""
        away, home = "", ""
        if " @ " in game_title:
            away, home = [x.strip() for x in game_title.split(" @ ", 1)]
        is_fan = "fantasy" in str(u.get("stat") or "").lower()
        for side in ("Over", "Under"):
            nv = u.get("nv_over") if side == "Over" else u.get("nv_under")
            price = u.get("over_price") if side == "Over" else u.get("under_price")
            rows.append({
                "player": u["player"], "stat": u["stat"], "market": u["stat"],
                "side": side, "line": u.get("line"),
                "game": game_title, "home_team": home, "away_team": away,
                "commence_time": u.get("commence_time") or "",
                "event_id": f"ud-{u['player_key']}-{u['stat']}-{u.get('line')}-{side}",
                "pct_to_hit": sane_pct(nv) or (estimate_fantasy_ud({"side": side, "true_point": u.get("true_point"), "avg_line": u.get("line")}, u.get("line")) if is_fan else None),
                "pct_ud": sane_pct(nv) or (estimate_fantasy_ud({"side": side, "true_point": u.get("true_point"), "avg_line": u.get("line")}, u.get("line")) if is_fan else None),
                "ev": None, "pp_tier": "Standard",
                "book_line": u.get("line"), "best": None,
                "spread": u.get("spread"), "total": u.get("total"),
                "dfs": {"underdog": {
                    "line": u.get("line"), "price": price if price is not None else -112,
                    "multiplier": None, "source": "filter",
                }},
                "books": {}, "headshot": u.get("headshot"),
                "position": u.get("position"), "venue_type": u.get("venue_type"),
                "venue_name": u.get("venue_name"), "weather": u.get("weather"),
                "temp": u.get("temp"), "broadcasts": u.get("broadcasts") or "",
                "sheet_only": True,
            })
    print(f"Added {extra_ud} extra UD standard stat rows")
    for row in rows:
        ud = (row.get("dfs") or {}).get("underdog")
        if ud and ud.get("source") != "filter":
            del row["dfs"]["underdog"]
    mark_alternate_lines(rows)
    fill_player_context(rows)
    fill_headshots(rows, pp_rows, ud_rows)
    for row in rows:
        stat = str(row.get("stat") or "")
        if "fantasy" in stat.lower():
            edge = sane_pct(row.get("pp_sheet_edge"))
            if edge is not None:
                row["pct_to_hit"] = edge
        hit = row.get("pct_to_hit")
        if hit is not None and (hit > 99 or hit < 1):
            row["pct_to_hit"] = sane_pct(row.get("pp_sheet_edge"))
        if str(row.get("sport") or "").upper() not in ("NBA", "CBB"):
            apply_strict_hit(row)
    if str(sport).upper() in ("NBA", "CBB"):
        stamped = {}
        for row in rows:
            if row.get("sheet_over") is None and row.get("sheet_under") is None:
                continue
            key = (norm_name(row.get("player") or ""), norm_stat(row.get("stat") or ""), line_key(row.get("line")))
            stamped[key] = row
        for row in rows:
            key = (norm_name(row.get("player") or ""), norm_stat(row.get("stat") or ""), line_key(row.get("line")))
            src = stamped.get(key)
            if not src:
                continue
            if row.get("sheet_over") is None:
                row["sheet_over"] = src.get("sheet_over")
            if row.get("sheet_under") is None:
                row["sheet_under"] = src.get("sheet_under")
            side = str(row.get("side") or "")
            hit = row.get("sheet_under") if side == "Under" else row.get("sheet_over")
            if hit is not None and row.get("pp_sheet_edge") is None and row.get("hit_model") != "cash_no_push":
                row["pp_sheet_edge"] = hit
                row["pct_to_hit"] = hit
    apply_sibling_cash(rows)
    attach_fantasy_compare(rows)
    return rows


def _is_fantasy_stat(stat: str) -> bool:
    return "fantasy" in str(stat or "").lower()


def _looks_like_qb(group) -> bool:
    return any(str(r.get("stat") or "") in {"Pass Yds", "Pass TDs", "Pass Att", "Completions", "INTs"} for r in group)


def book_line_avg(row):
    """Mean of sportsbook lines, drop high/low when 4+ books so one outlier cannot pull it."""
    nums = []
    for rec in (row.get("books") or {}).values():
        n = base.to_float((rec or {}).get("line"))
        if n is not None:
            nums.append(n)
    if not nums:
        return None
    nums.sort()
    if len(nums) >= 4:
        nums = nums[1:-1]
    return sum(nums) / len(nums)


def true_avg(row):
    """Consensus average only. Do not use a single True Point."""
    v = base.to_float(row.get("avg_line"))
    if v is not None:
        return v
    trimmed = book_line_avg(row)
    if trimmed is not None:
        return trimmed
    v = base.to_float(row.get("book_line"))
    if v is not None:
        return v
    return base.to_float(row.get("line"))


def stat_true(group, names):
    names = {n.lower() for n in names}
    picked = None
    for r in group:
        if str(r.get("stat") or "").lower() not in names:
            continue
        if r.get("avg_line") is not None:
            return round(float(r["avg_line"]), 2)
        v = true_avg(r)
        if v is not None and picked is None:
            picked = v
    return None if picked is None else round(float(picked), 2)


def attach_fantasy_compare(rows):
    """
    Compare PP vs UD Fantasy Score on the same scoring system.
    Inputs use True Point / Average Line when present.
    Football pass-catchers: PP full PPR, UD half-PPR.
      PP_equiv = UD_line + 0.5 * rec_true
      UD_equiv = PP_line - 0.5 * rec_true
    MLB hitters (UD vs PP): +1 walk, +1 double, -1 stolen base.
      PP_equiv = UD_line - BB - 2B + SB
      UD_equiv = PP_line + BB + 2B - SB
    QBs and basketball: 1-for-1.
    """
    groups = defaultdict(list)
    for r in rows:
        gkey = base.game_key(r.get("away_team"), r.get("home_team")) or (r.get("game") or "")
        groups[(norm_name(r.get("player")), gkey)].append(r)
    n = 0
    for group in groups.values():
        recs = stat_true(group, ["Receptions", "Rec", "REC", "Reception", "Catches"])
        walks = stat_true(group, ["Walks", "Batter Walks", "BB", "HBP", "Walks + HBP"])
        doubles = stat_true(group, ["Doubles"])
        steals = stat_true(group, ["Stolen Bases", "SB"])
        qb = _looks_like_qb(group)
        sport = str((group[0].get("sport") if group else "") or "").upper()
        shared_ud = None
        shared_pp = None
        for r in group:
            if not _is_fantasy_stat(r.get("stat")):
                continue
            if (r.get("dfs") or {}).get("underdog", {}).get("line") is not None:
                shared_ud = r["dfs"]["underdog"]
            if (r.get("dfs") or {}).get("prizepicks", {}).get("line") is not None:
                shared_pp = r["dfs"]["prizepicks"]
        for r in group:
            if not _is_fantasy_stat(r.get("stat")):
                continue
            r.setdefault("dfs", {})
            if shared_ud and "underdog" not in r["dfs"]:
                r["dfs"]["underdog"] = dict(shared_ud)
            if shared_pp and "prizepicks" not in r["dfs"]:
                r["dfs"]["prizepicks"] = dict(shared_pp)
            pp_line = (r.get("dfs") or {}).get("prizepicks", {}).get("line")
            if pp_line is None and "prizepicks" in str(r.get("stat") or "").lower():
                pp_line = r.get("line")
            if pp_line is None and r.get("dfs", {}).get("prizepicks"):
                pp_line = r.get("line")
            ud = (r.get("dfs") or {}).get("underdog") or {}
            ud_line = ud.get("line")
            if pp_line is None:
                pp_line = r.get("line") if (r.get("dfs") or {}).get("prizepicks") else None
            mode = "same"
            recs_used = None
            ud_as_pp = ud_line
            pp_as_ud = pp_line
            if sport in {"NFL", "CFB"} and not qb:
                mode = "ppr_vs_half"
                recs_used = recs
                if recs is not None:
                    if ud_line is not None:
                        ud_as_pp = round(float(ud_line) + 0.5 * recs, 2)
                    if pp_line is not None:
                        pp_as_ud = round(float(pp_line) - 0.5 * recs, 2)
                else:
                    mode = "ppr_vs_half_no_recs"
                    ud_as_pp = ud_line
                    pp_as_ud = pp_line
            elif sport == "MLB" and "pitcher" not in str(r.get("stat") or "").lower():
                mode = "mlb_hitter"
                bb, two_b, sb = walks or 0.0, doubles or 0.0, steals or 0.0
                if walks is None and doubles is None and steals is None:
                    mode = "mlb_hitter_no_avgs"
                else:
                    if ud_line is not None:
                        ud_as_pp = round(float(ud_line) - bb - two_b + sb, 2)
                    if pp_line is not None:
                        pp_as_ud = round(float(pp_line) + bb + two_b - sb, 2)
            if ud_line is not None or pp_line is not None:
                r["fantasy_cmp"] = {
                    "pp": pp_line,
                    "ud": ud_line,
                    "ud_as_pp": ud_as_pp,
                    "pp_as_ud": pp_as_ud,
                    "recs": recs_used,
                    "walks": walks,
                    "doubles": doubles,
                    "steals": steals,
                    "mode": mode,
                    "diff_pp": None if pp_line is None or ud_as_pp is None else round(float(ud_as_pp) - float(pp_line), 2),
                    "diff_ud": None if ud_line is None or pp_as_ud is None else round(float(pp_as_ud) - float(ud_line), 2),
                }
                if ud and ud_as_pp is not None:
                    ud["line_raw"] = ud_line
                    ud["line_pp"] = ud_as_pp
                n += 1
    print(f"fantasy compares={n}")


def estimate_fantasy_ud(row, ud_line):
    """Rough Underdog Fantasy Score hit rate when the sheet has no no-vig.

    Uses the true point / average line (PP scoring) and the converted UD line.
    A higher UD line raises the Under probability and lowers the Over.
    """
    if ud_line is None:
        return None
    true = true_avg(row)
    if true is None:
        true = base.to_float(row.get("true_point"))
    if true is None:
        true = base.to_float(row.get("projection"))
    if true is None:
        return None
    try:
        diff = float(ud_line) - float(true)
    except (TypeError, ValueError):
        return None
    # ~1.6% per point of line distance from the true average, capped.
    shift = max(-35.0, min(35.0, diff * 1.6))
    side = str(row.get("side") or "").title()
    base_pct = 50.0 + (shift if side == "Under" else -shift)
    return sane_pct(base_pct)


def mark_alternate_lines(rows):
    """Keep one Standard line per player/stat/game; extra numbers are Alternate."""
    groups = defaultdict(list)
    marked = 0
    for row in rows:
        market = str(row.get("market") or "") + " " + str(row.get("stat") or "")
        if "alternate" in market.lower() or " alt" in f" {market.lower()}":
            if (row.get("pp_tier") or "Standard") == "Standard":
                row["pp_tier"] = "Alternate"
                marked += 1
            row["is_alternate"] = True
        if not (row.get("dfs") or {}).get("prizepicks"):
            continue
        if "fantasy" in str(row.get("stat") or "").lower():
            continue
        if (row.get("pp_tier") or "Standard") != "Standard":
            continue
        key = (norm_name(row.get("player") or ""), row.get("stat"), row.get("game") or row.get("event_id"))
        groups[key].append(row)
    for recs in groups.values():
        # Never demote the only PrizePicks line for this player/stat.
        pp_lines = [r for r in recs if (r.get("dfs") or {}).get("prizepicks", {}).get("line") is not None]
        if len(pp_lines) <= 1:
            continue
        if len(recs) < 2:
            continue
        def dist(r):
            line = None
            try:
                line = (r.get("dfs") or {}).get("prizepicks", {}).get("line")
            except Exception:
                line = None
            if line is None:
                line = r.get("line")
            ref = r.get("avg_line") if r.get("avg_line") is not None else r.get("book_line")
            try:
                return abs(float(line) - float(ref)) if line is not None and ref is not None else 0.0
            except (TypeError, ValueError):
                return 0.0
        recs.sort(key=lambda r: (
            0 if (r.get("dfs") or {}).get("prizepicks", {}).get("line") is not None else 1,
            dist(r),
        ))
        for r in recs[1:]:
            r["pp_tier"] = "Alternate"
            r["is_alternate"] = True
            marked += 1
    print(f"Marked {marked} Alternate lines")


def fill_player_context(rows):
    """Copy game / venue / weather / position onto every line for the same player."""
    by_player = defaultdict(list)
    for row in rows:
        by_player[norm_name(row.get("player") or "")].append(row)
    share = (
        "home_team", "away_team", "game", "commence_time", "spread", "total",
        "spread_proj", "total_proj", "headshot", "broadcasts",
        "venue_type", "venue_name", "weather", "temp", "position",
    )
    for recs in by_player.values():
        bag = {}
        for r in recs:
            for k in share:
                if bag.get(k) in (None, "") and r.get(k) not in (None, ""):
                    bag[k] = r.get(k)
        donor_eid = next((r.get("event_id") for r in recs if r.get("event_id") and not str(r.get("event_id")).startswith("pp-")), None)
        for r in recs:
            for k, v in bag.items():
                if r.get(k) in (None, ""):
                    r[k] = v
            if donor_eid and (not r.get("event_id") or str(r.get("event_id")).startswith("pp-")):
                r["event_id"] = donor_eid


def fetch_kalshi_series(series_ticker: str, pages: int = 6):
    markets, cursor = [], None
    for _ in range(pages):
        url = f"{KALSHI_BASE}/markets?series_ticker={series_ticker}&status=open&limit=200"
        if cursor:
            url += f"&cursor={cursor}"
        req = urllib.request.Request(url, headers={"User-Agent": "betting-dashboard/kalshi"})
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                data = json.loads(resp.read().decode())
        except Exception as e:
            print(f"Kalshi {series_ticker}: {e}")
            break
        batch = data.get("markets") or []
        markets.extend(batch)
        cursor = data.get("cursor")
        if not cursor or not batch:
            break
        time.sleep(0.3)
    print(f"Kalshi {series_ticker}={len(markets)}")
    return markets


def kalshi_price(m):
    last = base.to_float(m.get("last_price_dollars"))
    bid = base.to_float(m.get("yes_bid_dollars"))
    ask = base.to_float(m.get("yes_ask_dollars"))
    mid = round((bid + ask) / 2, 4) if bid is not None and ask is not None else last
    contracts = base.to_float(m.get("volume_fp")) or base.to_float(m.get("volume")) or 0.0
    vol24 = base.to_float(m.get("volume_24h_fp")) or base.to_float(m.get("volume_24h")) or 0.0
    oi = base.to_float(m.get("open_interest_fp")) or base.to_float(m.get("open_interest")) or 0.0
    liq = base.to_float(m.get("liquidity_dollars"))
    px = last if last is not None else mid
    dollar = contracts * (px if px is not None else 1.0)
    dollar24 = vol24 * (px if px is not None else 1.0)
    return {
        "ticker": m.get("ticker"),
        "title": m.get("title") or "",
        "subtitle": m.get("yes_sub_title") or m.get("subtitle") or "",
        "event": m.get("event_ticker"),
        "yes_bid": bid, "yes_ask": ask, "last": last, "mid": mid,
        "volume": contracts,
        "volume_24h": vol24,
        "oi": oi,
        "liquidity": liq,
        "dollar": round(dollar, 2),
        "dollar_24h": round(dollar24, 2),
        "implied": None if mid is None else round(mid * 100, 1),
        "expires": m.get("expiration_time") or m.get("close_time"),
    }


def attach_kalshi_share(bundle):
    """% of event and % of sport slate by dollar volume."""
    all_rows = []
    for kind, rows in (bundle or {}).items():
        if kind == "props":
            continue
        for r in rows or []:
            r["kind"] = kind
            all_rows.append(r)
    slate = sum(r.get("dollar") or 0 for r in all_rows) or 0.0
    by_event = defaultdict(float)
    for r in all_rows:
        by_event[r.get("event") or ""] += r.get("dollar") or 0
    for r in all_rows:
        ev = by_event.get(r.get("event") or "") or 0
        r["pct_event"] = round(100.0 * (r.get("dollar") or 0) / ev, 1) if ev else None
        r["pct_slate"] = round(100.0 * (r.get("dollar") or 0) / slate, 1) if slate else None
        r["event_dollar"] = round(ev, 2)
        r["slate_dollar"] = round(slate, 2)
    return bundle


def load_kalshi(sport: str):
    series = {
        "CFB": {"ml": "KXNCAAFGAME", "spread": "KXNCAAFSPREAD", "total": "KXNCAAFTOTAL"},
        "MLB": {"ml": "KXMLBGAME", "spread": "KXMLBSPREAD", "total": "KXMLBTOTAL"},
        "NFL": {
            "ml": "KXNFLGAME", "spread": "KXNFLSPREAD", "total": "KXNFLTOTAL",
            "pass_yds": "KXNFLPASSYDS", "pass_td": "KXNFLPASSTDS",
            "pass_att": "KXNFLPASSATT", "pass_comp": "KXNFLPASSCOMP",
            "rush_yds": "KXNFLRSHYDS", "rush_att": "KXNFLRSHATT",
            "rec": "KXNFLREC", "rec_yds": "KXNFLRECYDS", "rush_rec_yds": "KXNFLRRYDS",
            "td": "KXNFLTD", "any_td": "KXNFLANYTD",
            "sacks": "KXNFLSACK", "tackles": "KXNFLTKL",
        },
        "NBA": {
            "ml": "KXNBAGAME", "spread": "KXNBASPREAD", "total": "KXNBATOTAL",
            "pts": "KXNBAPTS", "reb": "KXNBAREB", "ast": "KXNBAAST",
            "threes": "KXNBA3PT", "pra": "KXNBAPRA", "stl": "KXNBASTL", "blk": "KXNBABLK",
        },
        "WNBA": {"ml": "KXWNBAGAME", "spread": "KXWNBASPREAD", "total": "KXWNBATOTAL"},
        "NHL": {"ml": "KXNHLGAME", "spread": "KXNHLSPREAD", "total": "KXNHLTOTAL"},
    }.get(sport)
    if not series:
        return {"ml": [], "spread": [], "total": []}
    out = {}
    pages = 2 if sport in {"NBA", "WNBA", "NHL"} else 6
    for kind, ticker in series.items():
        if kind in {"ml", "spread", "total"}:
            kind_pages = pages
        elif sport == "NBA":
            kind_pages = 3
        else:
            kind_pages = 2
        out[kind] = [kalshi_price(m) for m in fetch_kalshi_series(ticker, pages=kind_pages)]
    # Flatten player-prop series into one list for the UI.
    props = []
    for kind, rows in list(out.items()):
        if kind in {"ml", "spread", "total"}:
            continue
        for r in rows:
            r["kind"] = kind
            props.append(r)
    out["props"] = props
    return attach_kalshi_share(out)


POLYMARKET_SERIES = {
    "NBA": ["10345"],
    "NFL": ["12185"],
    "NHL": ["10346"],
    "MLB": ["3"],
    "CFB": ["12756"],
    "CBB": ["39", "10470"],
    "WNBA": ["10105"],
    "SOCCER": ["10188", "10189", "10204"],
}

PM_TYPE_TO_KIND = {
    "moneyline": "ml",
    "spreads": "spread",
    "totals": "total",
    "points": "pts",
    "rebounds": "reb",
    "assists": "ast",
    "threes": "threes",
    "steals": "stl",
    "blocks": "blk",
    "pra": "pra",
    "points_rebounds_assists": "pra",
    "passing_yards": "pass_yds",
    "passing_touchdowns": "pass_td",
    "passing_attempts": "pass_att",
    "passing_completions": "pass_comp",
    "rushing_yards": "rush_yds",
    "rushing_attempts": "rush_att",
    "receiving_yards": "rec_yds",
    "receptions": "rec",
    "rush_rec_yards": "rush_rec_yds",
    "touchdowns": "td",
    "anytime_touchdown": "td",
    "anytime_td": "td",
    "sacks": "sacks",
    "tackles": "tackles",
}


def _pm_json_list(val):
    if isinstance(val, list):
        return val
    if isinstance(val, str) and val.strip().startswith("["):
        try:
            parsed = json.loads(val)
            return parsed if isinstance(parsed, list) else []
        except Exception:
            return []
    return []


def _pm_market_kind(m):
    t = str(m.get("sportsMarketType") or "").strip().lower()
    if t in PM_TYPE_TO_KIND:
        return PM_TYPE_TO_KIND[t]
    q = str(m.get("question") or "").lower()
    if ": points o/u" in q or "points o/u" in q:
        return "pts"
    if ": rebounds o/u" in q or "rebounds o/u" in q:
        return "reb"
    if ": assists o/u" in q or "assists o/u" in q:
        return "ast"
    if "3-pointers" in q or "threes o/u" in q:
        return "threes"
    if "passing yards" in q:
        return "pass_yds"
    if "rushing yards" in q:
        return "rush_yds"
    if "receiving yards" in q:
        return "rec_yds"
    if "receptions o/u" in q:
        return "rec"
    return None


def polymarket_price(m, ev_slug, ev_title, ev_end, kind):
    bid = base.to_float(m.get("bestBid"))
    ask = base.to_float(m.get("bestAsk"))
    prices = [base.to_float(p) for p in _pm_json_list(m.get("outcomePrices"))]
    yes_px = prices[0] if prices and prices[0] is not None else None
    if bid is not None and ask is not None:
        mid = round((bid + ask) / 2.0, 4)
    elif yes_px is not None:
        mid = round(yes_px, 4)
    else:
        mid = ask if ask is not None else bid
    vol = base.to_float(m.get("volumeNum")) or base.to_float(m.get("volume")) or 0.0
    vol24 = base.to_float(m.get("volume24hr")) or 0.0
    liq = base.to_float(m.get("liquidityNum")) or base.to_float(m.get("liquidity")) or 0.0
    line_val = base.to_float(m.get("line"))
    slug = str(m.get("slug") or "")
    url = f"https://polymarket.com/event/{ev_slug}" if ev_slug else "https://polymarket.com/sports"
    return {
        "id": str(m.get("id") or ""),
        "slug": slug,
        "event": ev_slug,
        "event_slug": ev_slug,
        "event_title": ev_title,
        "title": str(m.get("question") or ev_title or ""),
        "subtitle": str(m.get("groupItemTitle") or ev_title or ""),
        "kind": kind,
        "line": line_val,
        "yes_bid": bid,
        "yes_ask": ask,
        "mid": mid,
        "implied": None if mid is None else round(mid * 100.0, 1),
        "dollar": round(vol, 2),
        "dollar_24h": round(vol24, 2),
        "liquidity": round(liq, 2),
        "outcomes": [str(x) for x in _pm_json_list(m.get("outcomes"))[:4]],
        "outcome_prices": [p for p in prices[:4] if p is not None],
        "expires": m.get("endDate") or ev_end,
        "url": url,
        "source": "polymarket",
    }


def attach_polymarket_share(bundle):
    all_rows = []
    for kind, rows in (bundle or {}).items():
        if kind == "props":
            continue
        for r in rows or []:
            all_rows.append(r)
    for r in (bundle or {}).get("props") or []:
        all_rows.append(r)
    slate = sum(r.get("dollar") or 0.0 for r in all_rows) or 0.0
    by_event = defaultdict(float)
    for r in all_rows:
        by_event[r.get("event_slug") or ""] += r.get("dollar") or 0.0
    for r in all_rows:
        ev = by_event.get(r.get("event_slug") or "") or 0.0
        r["pct_event"] = round(100.0 * (r.get("dollar") or 0.0) / ev, 1) if ev else None
        r["pct_slate"] = round(100.0 * (r.get("dollar") or 0.0) / slate, 1) if slate else None
        r["event_dollar"] = round(ev, 2)
        r["slate_dollar"] = round(slate, 2)
    return bundle


def load_polymarket(sport: str):
    series_ids = POLYMARKET_SERIES.get(sport) or []
    out = {"ml": [], "spread": [], "total": [], "props": []}
    if not series_ids:
        return out
    seen_slugs = set()
    for sid in series_ids:
        url = (
            f"{POLYMARKET_BASE}/events?series_id={sid}"
            "&active=true&closed=false&limit=25&order=volume&ascending=false"
        )
        req = urllib.request.Request(url, headers={"User-Agent": "betting-dashboard/polymarket"})
        try:
            with urllib.request.urlopen(req, timeout=8) as resp:
                events = json.loads(resp.read().decode())
        except Exception as e:
            print(f"Polymarket {sport} series={sid}: {e}")
            continue
        if not isinstance(events, list):
            continue
        for ev in events:
            if not isinstance(ev, dict) or ev.get("closed"):
                continue
            ev_slug = str(ev.get("slug") or "")
            ev_title = str(ev.get("title") or "")
            ev_end = ev.get("endDate")
            for m in ev.get("markets") or []:
                if not isinstance(m, dict) or m.get("closed") or m.get("active") is False:
                    continue
                mslug = str(m.get("slug") or m.get("id") or "")
                if mslug and mslug in seen_slugs:
                    continue
                kind = _pm_market_kind(m)
                if not kind:
                    continue
                row = polymarket_price(m, ev_slug, ev_title, ev_end, kind)
                # Skip already-resolved 0c/100c markets
                if row["yes_bid"] is not None and row["yes_bid"] >= 0.995:
                    continue
                if row["yes_ask"] is not None and row["yes_ask"] <= 0.005:
                    continue
                if mslug:
                    seen_slugs.add(mslug)
                if kind in ("ml", "spread", "total"):
                    if (row["dollar"] or 0) > 0 or (row["liquidity"] or 0) > 0:
                        out[kind].append(row)
                else:
                    # Keep active props (even with $0 volume if bid/ask is live so we can link/verify)
                    has_live_px = row["yes_ask"] is not None and 0.02 <= row["yes_ask"] <= 0.98
                    if (row["dollar"] or 0) > 0 or (row["liquidity"] or 0) > 0 or has_live_px:
                        out["props"].append(row)
    # Sort and cap to keep JSON compact
    for k in ("ml", "spread", "total"):
        out[k].sort(key=lambda r: (r.get("dollar") or 0.0, r.get("liquidity") or 0.0), reverse=True)
        out[k] = out[k][:150]
    out["props"].sort(key=lambda r: (r.get("dollar") or 0.0, r.get("liquidity") or 0.0), reverse=True)
    out["props"] = out["props"][:600]
    print(f"Polymarket {sport}: ml={len(out['ml'])} spread={len(out['spread'])} total={len(out['total'])} props={len(out['props'])}")
    return attach_polymarket_share(out)


def load_game_map(url: str):
    if not url:
        return {}
    try:
        text = base.download_csv(url)
    except Exception as e:
        print(f"game sheet failed: {e}")
        return {}
    rows = base.parse_csv_text(text, "commence_time,bookmaker|sport_key,id,commence_time|id,commence_time,bookmaker")
    by_game = {}
    for r in rows:
        home, away = r.get("home_team") or "", r.get("away_team") or ""
        if not home or not away:
            continue
        rec = by_game.setdefault(base.game_key(away, home), {
            "home_team": home, "away_team": away, "commence_time": r.get("commence_time"),
            "spread": None, "total": None, "spread_proj": None, "total_proj": None,
            "ml_home": None, "ml_away": None, "books": {},
            "_spread_votes": [], "_total_votes": [],
        })
        if r.get("commence_time") and (not rec.get("commence_time") or rec["commence_time"] < r.get("commence_time")):
            rec["commence_time"] = r.get("commence_time")
        market = (r.get("market") or "").lower()
        avg = base.to_float(r.get("Average Line"))
        proj = base.to_float(r.get("Projection"))
        point = base.to_float(r.get("point"))
        price = base.to_float(r.get("price"))
        over_p = base.to_float(r.get("Over Price"))
        under_p = base.to_float(r.get("Under Price"))
        label = (r.get("label") or "")
        book = base.canon_book(r.get("bookmaker") or "")
        line = point if point is not None else avg
        home_pt = None
        if market == "spreads" and point is not None:
            if label and home and home.lower() == label.lower():
                home_pt = point
            elif label and away and away.lower() == label.lower():
                home_pt = -point
            elif avg is not None:
                home_pt = avg
            if home_pt is not None:
                rec["_spread_votes"].append(home_pt)
                if rec["spread_proj"] is None:
                    rec["spread_proj"] = proj
        if market == "totals" and (avg is not None or point is not None):
            rec["_total_votes"].append(avg if avg is not None else point)
            if rec["total_proj"] is None:
                rec["total_proj"] = proj
        # h2h point is 0.5 (to win). Over Price = away ML, Under Price = home ML.
        is_ml = market in {"h2h", "moneyline", "ml"}
        if market == "h2h_lay":
            continue
        home_ml = under_p if is_ml else None
        away_ml = over_p if is_ml else None
        if is_ml:
            if price is not None and home.lower() in (label or "").lower():
                home_ml = home_ml if home_ml is not None else price
            elif price is not None and away.lower() in (label or "").lower():
                away_ml = away_ml if away_ml is not None else price
            if home_ml is not None:
                rec["ml_home"] = rec["ml_home"] or home_ml
            if away_ml is not None:
                rec["ml_away"] = rec["ml_away"] or away_ml
        if book:
            slot = rec["books"].setdefault(book, {})
            if market == "spreads" and line is not None:
                sp = slot.setdefault("spread", {"line": None, "home": None, "away": None})
                if label and home and home.lower() == label.lower():
                    sp["home"] = price if price is not None else over_p
                    sp["line"] = point
                elif label and away and away.lower() == label.lower():
                    sp["away"] = price if price is not None else under_p
                    if sp["line"] is None and point is not None:
                        sp["line"] = -point
                else:
                    if over_p is not None:
                        sp["home"] = over_p
                    if under_p is not None:
                        sp["away"] = under_p
                    if sp["line"] is None:
                        sp["line"] = line
            elif market == "totals" and line is not None:
                tot = slot.setdefault("total", {"line": line, "over": None, "under": None})
                lab = (label or "").lower()
                if lab == "over" and price is not None:
                    tot["over"] = price
                elif lab == "under" and price is not None:
                    tot["under"] = price
                else:
                    if over_p is not None:
                        tot["over"] = over_p
                    if under_p is not None:
                        tot["under"] = under_p
                if tot.get("line") is None:
                    tot["line"] = line
            elif is_ml:
                ml = slot.setdefault("ml", {})
                if home_ml is not None:
                    ml["home"] = home_ml
                if away_ml is not None:
                    ml["away"] = away_ml
    for rec in by_game.values():
        votes = rec.pop("_spread_votes", [])
        if votes:
            rec["spread"] = Counter(round(v * 2) / 2 for v in votes).most_common(1)[0][0]
        totals = rec.pop("_total_votes", [])
        if totals:
            rec["total"] = Counter(round(v * 2) / 2 for v in totals).most_common(1)[0][0]
    print(f"game matchups={len(by_game)}")
    return by_game


def slim_books(books, keep_all=True):
    out = {}
    for k, rec in (books or {}).items():
        if not rec:
            continue
        cut = {kk: vv for kk, vv in rec.items() if vv is not None and kk not in {"implied", "same_line"}}
        if not cut:
            continue
        out[k] = cut
        if not keep_all and len(out) >= 12:
            break
    return out


def slim_prop(row, sport):
    keep_all_books = sport not in {"SOCCER"}
    out = {}
    skip = {"game_books", "sheet_only"}
    for k, v in row.items():
        if k in skip or v in (None, "", [], {}):
            continue
        if k == "books":
            out[k] = slim_books(v, keep_all_books)
        else:
            out[k] = v
    return out


def slim_game(g):
    return {
        "away_team": g.get("away_team"),
        "home_team": g.get("home_team"),
        "game": f"{g.get('away_team')} @ {g.get('home_team')}",
        "commence_time": g.get("commence_time"),
        "spread": g.get("spread"),
        "total": g.get("total"),
        "spread_proj": g.get("spread_proj"),
        "total_proj": g.get("total_proj"),
        "ml_home": g.get("ml_home"),
        "ml_away": g.get("ml_away"),
        "books": slim_books(g.get("books") or {}, True),
    }



def _mover_prop_key(r):
    player = str(r.get("player") or "").strip().lower()
    stat = str(r.get("stat") or "").strip().lower()
    side = str(r.get("side") or "").strip().lower()
    game = str(r.get("game") or "").strip().lower()
    if not (player and stat and side):
        return ""
    return f"{player}|{stat}|{side}|{game}"


def _is_standard_prop(r):
    if r.get("is_alternate"):
        return False
    tier = str(r.get("pp_tier") or "")
    if tier in ("Demon", "Goblin", "Alternate"):
        return False
    line = r.get("line")
    try:
        if line is None or float(line) <= 0:
            return False
    except (TypeError, ValueError):
        return False
    return True


def _canonical_prop_map(props):
    """Pick one canonical standard row per (player, stat, side, game) so alternate lines never create false moves."""
    best = {}
    for r in props or []:
        if not _is_standard_prop(r):
            continue
        k = _mover_prop_key(r)
        if not k:
            continue
        books_n = len(r.get("books") or {})
        has_pp = 1 if (r.get("dfs") or {}).get("prizepicks") else 0
        pct = r.get("pct_to_hit")
        try:
            closeness = -abs(float(pct) - 50.0) if pct is not None else -50.0
        except (TypeError, ValueError):
            closeness = -50.0
        score = (books_n, has_pp, closeness)
        prev = best.get(k)
        if prev is None or score > prev[0]:
            best[k] = (score, r)
    return {k: v[1] for k, v in best.items()}


def _iter_exchange_markets(payload, sport_label):
    for src_key in ("kalshi", "polymarket"):
        block = payload.get(src_key)
        if not isinstance(block, dict):
            continue
        for bucket_key, items in block.items():
            if not isinstance(items, list):
                continue
            bucket = "props" if bucket_key == "props" else "game"
            for m in items:
                if not isinstance(m, dict):
                    continue
                mkey = str(m.get("ticker") or m.get("slug") or m.get("event_slug") or m.get("title") or "").strip()
                if not mkey:
                    continue
                try:
                    dollar = float(m.get("dollar") or 0)
                except (TypeError, ValueError):
                    dollar = 0.0
                try:
                    dollar_24h = float(m.get("dollar_24h") or 0)
                except (TypeError, ValueError):
                    dollar_24h = 0.0
                yield {
                    "key": f"{src_key}:{mkey}",
                    "source": src_key,
                    "title": m.get("title") or mkey,
                    "subtitle": m.get("subtitle") or "",
                    "kind": m.get("kind") or bucket_key,
                    "bucket": bucket,
                    "dollar": round(dollar, 2),
                    "dollar_24h": round(dollar_24h, 2),
                    "implied": m.get("implied"),
                    "url": m.get("url") or "",
                    "ticker": m.get("ticker") or "",
                    "event": m.get("event") or m.get("event_slug") or "",
                    "sport": sport_label,
                }


def attach_movers(payload, prev_path, sport_label):
    """Compare current snapshot against prior JSON on disk and attach compact movers + snap_open.

    - Uses one canonical standard row per (player, stat, side, game) so alternate lines never create false moves.
    - Unchanged props add 0 bytes.
    - Expired games/markets are pruned automatically because snap_open only keeps active keys.
    - Safe against missing or corrupt previous files.
    """
    prev = None
    try:
        if prev_path.exists():
            prev = json.loads(prev_path.read_text())
    except Exception as exc:
        print(f"movers: skipped reading prior {prev_path.name}: {exc}")
        prev = None

    now_ts = payload.get("updated") or ""
    prev_updated = (prev or {}).get("updated") or ""
    prev_snap = (prev or {}).get("snap_open") if isinstance((prev or {}).get("snap_open"), dict) else None
    prev_movers = (prev or {}).get("movers") if isinstance((prev or {}).get("movers"), dict) else {}

    open_props = {}
    if prev_snap and isinstance(prev_snap.get("props"), dict):
        open_props = dict(prev_snap["props"])
    elif isinstance((prev or {}).get("props"), list):
        for k, r in _canonical_prop_map(prev["props"]).items():
            try:
                ol = float(r.get("line"))
            except (TypeError, ValueError):
                continue
            oe = r.get("ev")
            try:
                oe = round(float(oe), 1) if oe is not None else None
            except (TypeError, ValueError):
                oe = None
            open_props[k] = [ol, oe]

    prev_vol = {}
    has_prev_vol = False
    if prev_snap and isinstance(prev_snap.get("vol"), dict):
        prev_vol = dict(prev_snap["vol"])
        has_prev_vol = True
    elif isinstance(prev, dict):
        has_prev_vol = True
        for m in _iter_exchange_markets(prev, sport_label):
            if m["dollar"] > 0:
                prev_vol[m["key"]] = m["dollar"]

    open_updated = (prev_snap or {}).get("updated") or prev_updated or now_ts
    prev_snaps = int(prev_movers.get("snapshots") or (1 if prev else 0))
    snapshots = prev_snaps + 1 if (prev and prev_updated != now_ts) else max(1, prev_snaps)

    canon_cur = _canonical_prop_map(payload.get("props") or [])
    next_open_props = {}
    line_moves = []
    edge_moves = []

    for k, r in canon_cur.items():
        try:
            cur_line = float(r.get("line"))
        except (TypeError, ValueError):
            continue
        cur_ev = r.get("ev")
        try:
            cur_ev = round(float(cur_ev), 1) if cur_ev is not None else None
        except (TypeError, ValueError):
            cur_ev = None

        base_rec = open_props.get(k)
        if base_rec and isinstance(base_rec, list) and len(base_rec) >= 1:
            ol = base_rec[0]
            oe = base_rec[1] if len(base_rec) > 1 else None
            next_open_props[k] = [ol, oe if oe is not None else cur_ev]
            dl = round(cur_line - float(ol), 2)
            if abs(dl) >= 0.25:
                r["ol"] = ol
                r["dl"] = dl
                line_moves.append({
                    "player": r.get("player"),
                    "sport": sport_label,
                    "game": r.get("game") or "",
                    "stat": r.get("stat") or "",
                    "side": r.get("side") or "",
                    "ol": ol,
                    "line": cur_line,
                    "dl": dl,
                    "edge": cur_ev,
                    "pct": r.get("pct_to_hit"),
                    "eid": r.get("event_id") or "",
                    "market": r.get("market") or "",
                    "headshot": r.get("headshot") or "",
                    "commence_time": r.get("commence_time") or "",
                })
            if cur_ev is not None and oe is not None:
                de = round(cur_ev - float(oe), 1)
                if abs(de) >= 0.8:
                    r["oe"] = oe
                    r["de"] = de
                    if de >= 0.8 and cur_ev > 0:
                        edge_moves.append({
                            "player": r.get("player"),
                            "sport": sport_label,
                            "game": r.get("game") or "",
                            "stat": r.get("stat") or "",
                            "side": r.get("side") or "",
                            "line": cur_line,
                            "oe": oe,
                            "edge": cur_ev,
                            "de": de,
                            "pct": r.get("pct_to_hit"),
                            "eid": r.get("event_id") or "",
                            "market": r.get("market") or "",
                            "headshot": r.get("headshot") or "",
                            "commence_time": r.get("commence_time") or "",
                        })
        else:
            next_open_props[k] = [cur_line, cur_ev]

    vol_surges = []
    cur_vol_pairs = []
    for m in _iter_exchange_markets(payload, sport_label):
        if m["dollar"] > 0:
            cur_vol_pairs.append((m["key"], m["dollar"]))
        if has_prev_vol and m["dollar"] > 0:
            prev_d = float(prev_vol.get(m["key"], 0.0))
            dv = round(m["dollar"] - prev_d, 2)
            if dv >= 250:
                vol_surges.append({
                    "source": m["source"],
                    "title": m["title"],
                    "subtitle": m["subtitle"],
                    "kind": m["kind"],
                    "bucket": m["bucket"],
                    "dollar": m["dollar"],
                    "prev_dollar": round(prev_d, 2),
                    "dv": dv,
                    "dollar_24h": m["dollar_24h"],
                    "implied": m["implied"],
                    "url": m["url"],
                    "ticker": m["ticker"],
                    "event": m["event"],
                    "sport": sport_label,
                })

    cur_vol_pairs.sort(key=lambda x: x[1], reverse=True)
    next_vol = {k: v for k, v in cur_vol_pairs[:1500]}

    line_moves.sort(key=lambda x: (abs(x.get("dl") or 0), x.get("edge") or -99), reverse=True)
    edge_moves.sort(key=lambda x: (x.get("de") or 0, x.get("edge") or -99), reverse=True)
    vol_surges.sort(key=lambda x: x.get("dv") or 0, reverse=True)

    payload["movers"] = {
        "updated": now_ts,
        "prev_updated": prev_updated,
        "open_updated": open_updated,
        "snapshots": snapshots,
        "line_moves": line_moves[:60],
        "edge_moves": edge_moves[:60],
        "vol_surges": vol_surges[:60],
    }
    payload["snap_open"] = {
        "updated": open_updated,
        "props": next_open_props,
        "vol": next_vol,
    }


def build_sport(label, sheet_url, game_url, pp_url, ud_url, out_name):
    print(f"\n===== {label} =====")
    text = safe_download(sheet_url, f"{label} props")
    sheet_rows = []
    if text:
        sheet_rows = (
            base.parse_csv_text(text, "id,commence_time,bookmaker")
            or base.parse_csv_text(text, "commence_time,bookmaker,last_update")
            or base.parse_csv_text(text, "sport_key,id,commence_time")
            or base.parse_csv_text(text)
        )
    games = load_game_map(game_url) if game_url else {}
    raw = base.collect_raw(sheet_rows, base.HOURS_AHEAD) if sheet_rows else []
    if not raw and sheet_url:
        print(f"{label} combo sheet empty, retrying download")
        text = safe_download(sheet_url, f"{label} props retry")
        if text:
            sheet_rows = (
                base.parse_csv_text(text, "id,commence_time,bookmaker")
                or base.parse_csv_text(text, "commence_time,bookmaker,last_update")
                or base.parse_csv_text(text, "sport_key,id,commence_time")
                or base.parse_csv_text(text)
            )
            raw = base.collect_raw(sheet_rows, base.HOURS_AHEAD) if sheet_rows else []
    if not raw and label == "SOCCER":
        text2 = safe_download(SOCCER_PROPS_CSV, "SOCCER player props fallback")
        extra = base.parse_csv_text(text2, "id,commence_time,bookmaker") if text2 else []
        raw = base.collect_raw(extra, base.HOURS_AHEAD) if extra else []
        sheet_rows = extra or sheet_rows
    base.attach_no_vig(raw)
    rows = base.build_dashboard_rows(raw, games) if raw else []
    rows = enrich_props(rows, load_pp(pp_url), load_ud(ud_url), label)
    rows = link_combo_books(rows)
    rows = drop_mismatched_pp(rows)
    rows = drop_zero_line_offers(rows)
    for row in rows:
        row["sport"] = label
        g = games.get(base.game_key(row.get("away_team"), row.get("home_team")))
        if not g and row.get("game"):
            g = games.get(row["game"])
        if g:
            if g.get("spread") is not None:
                row["spread"] = g["spread"]
            if g.get("total") is not None:
                row["total"] = g["total"]
            if g.get("spread_proj") is not None:
                row["spread_proj"] = g["spread_proj"]
            if g.get("total_proj") is not None:
                row["total_proj"] = g["total_proj"]
            if g.get("ml_home") is not None:
                row["ml_home"] = g["ml_home"]
            if g.get("ml_away") is not None:
                row["ml_away"] = g["ml_away"]
            if g.get("commence_time"):
                row["commence_time"] = g["commence_time"]
            # Do not copy per-game book boards onto every prop row (soccer blew past 100MB).
    kalshi = load_kalshi(label)
    polymarket = load_polymarket(label)
    payload = {
        "updated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "source": "google_sheet_csv+kalshi",
        "sport": label,
        "hours_ahead": base.HOURS_AHEAD,
        "row_count": len(rows),
        "game_count": len(games),
        "props": [slim_prop(r, label) for r in rows],
        "games": [slim_game(g) for g in games.values()],
        "kalshi": kalshi,
        "polymarket": polymarket,
    }
    base.DATA_DIR.mkdir(parents=True, exist_ok=True)
    path = base.DATA_DIR / out_name
    attach_movers(payload, path, label)
    text = json.dumps(payload, separators=(",", ":"), ensure_ascii=False)
    path.write_text(text)
    mb = path.stat().st_size / 1_000_000
    print(f"Wrote {out_name} props={len(rows)} games={len(payload['games'])} {mb:.1f}MB")
    if mb >= 95:
        print(f"WARNING {out_name} still near GitHub 100MB limit")
    return payload


def main():
    nfl = build_sport("NFL", base.SHEET_CSV, base.GAME_CSV, NFL_PP_CSV, NFL_UD_CSV, "nfl-props.json")
    cfb = build_sport("CFB", CFB_SHEET_CSV, CFB_GAME_CSV, CFB_PP_CSV, CFB_UD_CSV, "cfb-props.json")
    mlb = build_sport("MLB", MLB_SHEET_CSV, MLB_GAME_CSV, MLB_PP_CSV, MLB_UD_CSV, "mlb-props.json")
    soccer = build_sport("SOCCER", SOCCER_SHEET_CSV or SOCCER_PROPS_CSV, SOCCER_GAME_CSV, SOCCER_PP_CSV, SOCCER_UD_CSV, "soccer-props.json")
    wnba = build_sport("WNBA", WNBA_SHEET_CSV, WNBA_GAME_CSV, WNBA_PP_CSV, WNBA_UD_CSV, "wnba-props.json")
    cbb = build_sport("CBB", CBB_SHEET_CSV, "", CBB_PP_CSV, CBB_UD_CSV, "cbb-props.json")
    nba = build_sport("NBA", NBA_SHEET_CSV, NBA_GAME_CSV, NBA_PP_CSV, NBA_UD_CSV, "nba-props.json")
    nhl = build_sport("NHL", NHL_SHEET_CSV, "", "", "", "nhl-props.json")
    (base.DATA_DIR / "meta.json").write_text(json.dumps({
        "updated": nfl["updated"],
        "source": "google_sheet_csv+kalshi",
        "row_count": nfl["row_count"],
        "cfb_rows": cfb["row_count"],
        "mlb_rows": mlb["row_count"],
        "soccer_rows": soccer["row_count"],
        "wnba_rows": wnba["row_count"],
        "cbb_rows": cbb["row_count"],
        "nba_rows": nba["row_count"],
        "nhl_rows": nhl["row_count"],
        "game_count": nfl["game_count"],
    }, indent=2))
    print("Done.")


if __name__ == "__main__":
    main()
