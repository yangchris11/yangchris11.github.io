#!/usr/bin/env python3
"""Write baseball/data.js and baseball/logos/ from the games logged in the bleachers repo.

Usage: python3 bin/export_baseball.py ~/github/bleachers

Line scores, local dates and pitching decisions come from MLB's public stats API.
Games from other leagues are in bin/baseball_other_games.json, written by hand.
Only what the page shows is copied, so seats, notes and photos never end up on the site.
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path

if len(sys.argv) != 2:
    sys.exit(__doc__)
app = Path(sys.argv[1]).expanduser() / "Bleachers/Bleachers"
seed = app / "seed_games.json"
page = Path(__file__).resolve().parent.parent / "baseball"
games = sorted(json.loads(seed.read_text())["games"], key=lambda g: g["date"])

LEVELS = {1: "MLB", 11: "Triple-A", 12: "Double-A", 13: "High-A", 14: "Single-A", 16: "Rookie"}
url = (
    "https://statsapi.mlb.com/api/v1/schedule?sportId=" + ",".join(map(str, LEVELS))
    + "&gamePks=" + ",".join(str(g["gamePk"]) for g in games)
    + "&hydrate=linescore,decisions,team,venue(location)"
)
# curl rather than urllib: the Python that ships with macOS often has no certificates.
reply = json.loads(subprocess.run(["curl", "-sSfg", "--max-time", "60", url], check=True, capture_output=True).stdout)
# A postponed game is listed under both dates, so keep the one that was played.
official = {g["gamePk"]: g for d in reply["dates"] for g in d["games"] if g["status"]["abstractGameState"] == "Final" and "linescore" in g}

parks, out = {}, []
for g in games:
    o = official.get(g["gamePk"])
    if not o:
        sys.exit(f"MLB has no final line score for game {g['gamePk']} on {g['date']}")
    line = o["linescore"]

    def side(which):
        team, total = o["teams"][which]["team"], line["teams"][which]
        name, score = g[f"{which}TeamName"], g[f"final{which.title()}Score"]
        if total["runs"] != score:
            sys.exit(f"Game {g['gamePk']}: the log says {name} scored {score}, MLB says {total['runs']}")
        return {
            "logo": f"{g[f'{which}TeamId']}.png",
            "name": name,
            "abbr": team["abbreviation"],
            # null is a half inning that wasn't played
            "innings": [i.get(which, {}).get("runs") for i in line["innings"]],
            "rhe": [total["runs"], total["hits"], total["errors"]],
        }

    place = o["venue"].get("location", {})
    # Games are oldest first, so a renamed park ends up with its newest name.
    parks[g["venueId"]] = {
        "name": g["venueName"],
        "city": ", ".join(filter(None, [place.get("city"), place.get("stateAbbrev")])),
        "at": [round(g["venueLongitude"], 3), round(g["venueLatitude"], 3)],
    }
    count = lambda key: [[p["playerName"], p[key]] for p in g["players"] if p[key]]
    out.append({
        "date": o["officialDate"],
        "park": g["venueId"],
        "parkName": g["venueName"],
        "level": LEVELS[g["sportId"]],
        "series": g.get("seriesDescription") if g.get("gameType") != "R" else None,
        "night": o.get("dayNight") == "night",
        "crowd": g.get("attendance"),
        "away": side("away"),
        "home": side("home"),
        "win": o.get("decisions", {}).get("winner", {}).get("fullName"),
        "loss": o.get("decisions", {}).get("loser", {}).get("fullName"),
        "save": o.get("decisions", {}).get("save", {}).get("fullName"),
        "homers": count("homeRuns"),
        "strikeouts": count("strikeoutsAsPitcher"),
    })

other = json.loads((Path(__file__).resolve().parent / "baseball_other_games.json").read_text())
played = {str(g["park"]) for g in other["games"]}
parks.update({k: v for k, v in other["parks"].items() if k in played})
out = sorted(out + [{k: v for k, v in g.items() if k != "source"} for g in other["games"]], key=lambda g: g["date"])

dump = lambda v: json.dumps(v, ensure_ascii=False, separators=(",", ":"))
target = page / "data.js"
target.write_text(
    "// Made by bin/export_baseball.py from the bleachers repo and bin/baseball_other_games.json. Run it again to add games; don't edit by hand.\n"
    "// Park coordinates are [longitude, latitude].\n"
    "const PARKS = {\n" + "".join(f"  {k}: {dump(v)},\n" for k, v in parks.items()) + "};\n"
    "const GAMES = [\n" + "".join(f"  {dump(g)},\n" for g in out) + "];\n"
)
logos = page / "logos"
logos.mkdir(exist_ok=True)
for team in {g[f"{side}TeamId"] for g in games for side in ("away", "home")}:
    shutil.copyfile(app / f"Assets.xcassets/TeamLogos/team_{team}.imageset/team_{team}_3x.png", logos / f"{team}.png")
print(f"{len(out)} games at {len(parks)} parks written to {target}")
