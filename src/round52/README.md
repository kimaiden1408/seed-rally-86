# Round 52: the Real roads menu (time, weather, laps) and Race friends (laps from 1, the replay)

Applied to the round 51 builds (website E757, artifact 83DD) by `build52.sh` from `/home/claude/sr86`:

- `patches/r52.py`: the patch (exact-count replacements). `patch` for each page's core; `--hl SRC DST` for the
  highlights' module (the website carries it in its core; the artifact's `hl52.js` is made from its `hl24.js`).
- `notes/stamps52.txt`: the builds' stamps and hashes.

Tests (`harness/`, run from `/home/claude/sr86`; what they printed is in `results/`):

- `ui52probe2.js`: the Real roads and Rallycross tabs reached from Race friends, and whether the stage setup (facts,
  map, time of day, weather) is there. Run on round 51: `results/tabs_round51.txt`.
- `ui52.js`: the menu as a player uses it: every tab to Real roads and Rallycross; a circuit's laps picked on the menu,
  kept for the next circuit and after the page is opened again; the boards each run goes on; a time of day and weather
  picked there and the stage started in them; the map with no laps of its own; Korean; a phone-sized screen.
- `mp52.js`: Race friends on Inje, two pages: the lap buttons each course shows, a race of one lap, the whole replay
  watched while the race is held, the host gathering everyone while the other still watches, the host racing on its own
  meanwhile, the replay closed, the host itself watching as the race ends. `OLD=1` on round 51: `results/mp52_old.json`.
- `art52t.js`: the artifact's page with no network: its modules, laps, a course opened again by its name, a drive in
  the night's rain, its replay.
- `rwhash52.js`: the game's real courses laid out by both builds, hashed.

The round 46 tests used here as they were: `stagehash46.js`, `mp46.js` (in their round's folder).
