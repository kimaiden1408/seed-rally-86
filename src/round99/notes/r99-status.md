# Round 99 status (15 Dec 2026, KST)

State: TEST COPY only - artifact 9d26e3e1-d801-4445-9fb2-b5e06018aebb version 1797289917-9eea (D99A, index.html sha256
335aabe22e0a6393...), published 15 Dec 08:11 KST. Website page work/site99 (stamp E7BC on CB66) NOT pushed. Live is
still round 90.

Builds: ./build99.sh [site] (art99 = art98 + patches/r99.py, D98A -> D99A). r99.py inserts patches/e99net.js (worker).
Parts: code, bank, decals, paths, noise, ground.

What changed (all in the worker's road model; physics the same on every setting):
- Banked bends (superelevation), in the surface the car drives: e = 0.6 v^2 / 127 r, at most 7 % (6 % motorway/trunk),
  v the class's design speed (motorway 110, trunk 90, primary 80, secondary 70, tertiary 60, unclassified 50; links 60);
  the bend's curvature from its heading over 16 m (heading itself over 4 m), the capped bank weighted 1 2 3 4 3 2 1 over
  24 m - eased in and out over ~30 m about the bend's ends (a first try capped after averaging: 0 -> 7 % in 4 m, which
  threw the Alps autopilot off a hairpin). Crown and tilt blended as the bank passes 2 %. None: unpaved, residential and
  smaller classes, bridges and tunnels (eased out 18 m before them), a road's real ends (20 m + 12 m ramp; a chain end
  the square's margin cut is not a real end - n99Clip), the map's town land (Overture base land_use residential,
  developed, education, medical, religious, pedestrian, entertainment, construction - rasterized per model in 8 m cells,
  n99Urban). Every input lies within 0.9 of the squares' shared margin (BUFU = 64 tile units, 18 m at 62 deg N, 38 m at
  the equator), so two squares meeting on a bend bank it alike. (A first try used round 90's per-road "built up" flag,
  which two squares decide differently: steps at Geiranger's seam.) Measured at Gletsch: bends under 100 m radius banked
  6.8 % (median), 100-300 m 6.4 %, 300-1000 m 3.7 %, straights 0; inside lower on 98-99 % of samples.
- The ground beside a road (r90Ground: props, rails, delineators) from the surface's own height at its edge (banked,
  crowned) - was its middle's; the rule-based guard rails' height likewise.
- Station keeping on bankable roads checks the edges' heights too (4 cm), not only the middle's.
- Gutters (0.3 m; 0.4 m in Europe) along every sidewalk's kerb, drain grates every ~35 m, manhole covers every 60-85 m
  near a lane's middle on town roads, tactile paving 0.6 m strips at zebra crossings (yellow in East Asia, the Americas,
  Australia; buff in Britain and Ireland; pale elsewhere) - paint-thin, drawn only (n99Decals).
- The map's footpaths, cycle tracks, bridleways, paths and steps away from roads laid on the land at their widths and
  surface colours (cycle tracks red in NL/BE/DK/KR) - drawn only (n99Paths).
- Walls the map tags wall=noise_barrier: 4 m grey-green panels (or the tagged height).

Tests: 12-place audit at 'high' (work/r99/g99 vs work/r97/g97): no holes, walls equal, land-over equal or fewer,
off-height equal or fewer except Hakone +8 (beside old ones); steps over 0.2 m +2..+8 at mountain places - the audit's
lines 1 m inside a hairpin's inner edge (checked smooth on a 0.25 m grid: work/r99/grid.js). Alps drive with a fixed
autopilot (work/r99/drive2.js: drops points it has passed) 1.12 km, no hits, never off (round 98: 1.11). Gletsch race
identical (6.21 km, 278.4 s, 0 cuts). Bank stats: work/r99/bank.js.
Known, not from round 99: seam steps where two squares' road heights differ (n92Envelope reaches 60 m, beyond the
margin) - e.g. Geiranger (64, 278) 0.16 m in round 98 already.
