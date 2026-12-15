# Round 98 status (15 Dec 2026, KST)

Request (14 Dec 23:39 KST, during round 97): 1. every road component 1:1 (types, shapes, bank/camber, surface details,
pavement layers, connections, lanes, highways); 2. the roadside (shoulder, kerb, verge, sidewalk, tactile paving, bike
lanes, bus stops/bays, parking, guardrails, streetlights, fencing/noise barriers, gutters/drains/ditches, manholes);
3. every building detailed 1:1; 4. max performance for low-end devices (software renderer, old PCs, old phones).
Worked in rounds: 98 performance and road surfaces; 99 the roads' sides and banking; 100 buildings; then more.

State: TEST COPY only - artifact 9d26e3e1-d801-4445-9fb2-b5e06018aebb version 1797265593-8bd5 (D98A, index.html sha256
28e13007da5a8e23...), published 15 Dec 01:26 KST. Website page work/site98 (stamp CB66 on 2F38) NOT pushed. Live is
still round 90.

Builds: ./build98.sh [site] (art98 = art97 + patches/r98.py, D97A -> D98A). r98.py inserts patches/e98net.js (worker).
Parts: code, lo, lo2, surfaces, wadis.

Measured first (harness/e89probe.js runs Chrome drawing in software: llvmpipe on two cores - a low-end machine itself):
the game's frame on the Earth, lowest setting, Paris: ~150-260 ms; its own JS 20 ms; with nothing drawn 23 ms. The
software renderer's cost is mostly triangles (0.2-0.25 ms per thousand) and draws (0.16 ms each); pixels matter
little (drawing at 0.35 of the window instead of 0.7 saved 15 %). Tools: work/r98/fps*.js, work/r98/prof.js,
work/r97/perf.js (triangles and draws by kind).

What changed:
- Lowest setting (vlow, chosen on auto for software renderers and the oldest phone chips) made lighter, the physics
  the same as on every other setting (a race between settings meets the same surfaces and walls): every road's
  surface three points across (the same crowned surface); a sidewalk's curb and walk one face each; buildings as their
  whole outlines (not parts), the smallest (under 30 m2 and 8 m) not drawn (walls kept), all within 350 m (was 500),
  walls and roofs one mesh and one material; junction outlines simplified within 0.3 m; the land beyond the car's own
  nodes 16 cells (was 32), the nodes a step coarser (split 1.15 -> 0.9), to 6 km (was 9), squares within 600 m (700);
  lane paint only near (also on 'low'). Paris, eye view: 743k triangles / 232 draws -> 477k / 182 (land 316k -> 161k,
  struct 94k -> 39k, junctions 51k -> 27k, paint 34k -> 11k). A first try drew the car's own land nodes at 32 cells
  and simplified building outlines: holes in LA and Hong Kong at vlow, walls into Munich's lanes - undone.
  Audit at vlow (6 places, work/r98/v97 vs v98b): no holes, steps 2.5-18 % fewer, junction faults the same or fewer.
- Road surfaces as the map gives them (Overture road_surface): every road and junction was drawn as asphalt; now
  setts/cobbles/paving stones (Paris 564 roads, Moscow 418, Munich 700 - its pedestrian centre), gravel, earth and
  concrete each in their own texture; a junction whose arms share a surface takes it (and its grip).
- Rivers that run only after rain (Overture is_intermittent: wadis, dry creeks) are no longer drawn as water - a lake
  stood beside Tamanrasset in the Sahara.

Audit at 'high' (16 of 50 places, then stopped to go on: work/r98/g98 vs work/r97/g97): identical in every measure.
Pictures: work/r98/v_mun_cmp.jpg (Munich round 97 | 98: the pedestrian centre's paving), work/r98/v_paris_vlow_cmp.jpg.
