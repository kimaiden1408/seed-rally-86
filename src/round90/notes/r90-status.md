# Round 90 status (working notes, kept for after a context compaction)

Request 11 Dec 19:14 KST: study BeamNG.Earth's source (terrain, buildings, roads, road parts, props: how made, placed,
joined), implement them accurately; Race Friends host picks an Earth start, race or cruise. User's choice (asked): a
race = start + finish, the game plans the road route (checkpoints, route line), first across the finish wins.

Done so far:
- notes/r90-bne-study.md: the study (rules and numbers).
- Race Friends on the Earth: patches/e90course.js (EARTH.setCourse/routeInfo/cruiseRoad/gates/ribbon/routeMap,
  e90Route via OSRM routing.openstreetmap.de, E89UI.pickFor MP picker), patches/e90mp.js (EarthMP; MPRW wrappers:
  check/kindOf/stage/ready/fetch/done for rw.e; RaceEvents off on the Earth), patches/r90.py (inserts; locate hook;
  room markup #mp_co3/#mpEaRow; renderRoom; facts; endRace cruise; results line; narrow-road single-file grid;
  credits), small hooks in patches/e89earth.js (start opt.mp -> noRebase; atStart MP-aware; tick courseTick; drop
  courseDrop; drawMap routeMap; zoneHud km to the finish). RaceLine/Moves off on the Earth.
- build90.sh [site]: art90 (artifact) and site90 (website copy: site85 + r86 + r89 + r90). tools/inline_comment_check.py
  (a // comment after code swallowing the rest of the line) runs in build90.sh.
- Tests: work/r90/course.js (route laid out, carried 6.2 km, finish, gates, line: OK, picture /tmp/r90_start.png);
  harness/mp90.js (race server + 2 browsers: race laid out on both (same hash), grid, driving, both see each other,
  finish + results, cruise, cruise end: all OK, no errors; pictures /tmp/mp90/). lib89 HOSTS + routing.openstreetmap.de.

Next: the road parts in the worker (country markings from the game's RW_RG rules, junction corners (arcs, fills),
sidewalks + curbs + crosswalks + stop lines, props: signals/stop signs (mapped Overture infrastructure + BNE rules),
lamps (BNE spacing), utility poles + wires, delineators, mapped guard rails / fences / walls / hedges, power lines, bus
stops), buildings' pitched roofs; then tests, packs (artifact 256 MiB cap: 252 MiB used), publish to the test copy,
docs (claude/earth-friends-2026-12.md + update claude/earth-2026-12.md), report.

## Later (road parts done)
- patches/e90w.js (worker; inserted by r90.py before "// ---- a square's meshes and the physics' data for it ----"):
  r90Prep in buildRoadModel (country: Overture divisions z7 / pack hint cch / boxes; rules from the page's RW_RG sent in
  init cfg; buildings' walls grid + rays: urban test + sidewalk widths (+ parallel roads); lanes/lines plan; passing
  sight analysis (MUTCD 3B-1); junction arms, corners (BNE radii, fit 1/0.5/0.25, acute), controls (mapped signals /
  rule; stop (us/latam/jp/kr/tw/cn/th) or give-way; mapped stop/give_way), crossings (mapped mode if >= 10 mapped,
  else rule), stop lines), r90Paint (replaces old paint), r90Junctions (corner asphalt keyed, edge-line arcs, curb
  returns, zebras, stop lines), r90Walks (sidewalks: curb 0.15 + 0.3 m physics ramp (wheel path; tested at 240 Hz),
  slab 1.5 %, back; ramps at crossings; JP/KR/TW lanes < 6.5 m: flush paving + white edge lines), r90Props (signals
  with phase-shader lamps, signs, lamps BNE spacing / mapped, poles + wires mapped / rule, pylons, delineators, guard
  rails mapped + drop rule, walls/fences (atlas panels)/hedges, bus stops, hydrants/benches/bins/bollards), r90GradeJ +
  r90SwSide (terrain), r90RoofPlan/Mesh (pitched roofs), r90StreetTrees, r90Stats (t.r90 in the page), r90Err/r90Try.
- patches/e90parts.js (page): r90Cfg, atlas (cells 0-7, 9-11), materials (props, paintY, wire fade 150-450 m, sig
  shader, jun texture laid by its widest road with folded edges - r90JUV), wires90, sig90.
- Page hooks in r90.py: worker init cfg, tile meshes (mky, walk (p90 2), props + sigl (p90 1), wires), chunk
  visibility pR90 (walk x1.8), opt.props (off at vlow), sig90 in tick, junction disc UVs.
- Tests passed: Munich/Tokyo/Palo Alto/Gletsch pictures (work/r90/parts.js, close.js, road.js), curb drive (240 Hz),
  packed alps + turini offline (cc CH/FR), course test, mp90 race + cruise. Pictures in /tmp/r90_*.jpg.
