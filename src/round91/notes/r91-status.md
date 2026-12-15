# Round 91 status (12 Dec 2026, KST)

Requests (12 Dec KST): 01:54 make every country generate, drivable, correct and fast (as BeamNG.Earth); 02:00 "use every
method to generate entire things exactly real life 1:1"; 02:07 "Forget about Beamng Earth. Let's make the most real Earth
mode which makes everything exactly like real ones."

State: on the TEST COPY only - artifact 9d26e3e1 version 1797018656-a58c (D91A, index.html sha256 863f9246..., the
other 417 files as round 90's, checked by hash). Website page built (work/site91, build 3295) but NOT pushed. Live is
still round 90 (artifact 1796998917-50f5 / website DEDF). Publish only when the user says so: then index.html to the
live artifact (patch mode), and work/site91/index.html (+ .br/.gz) to the website repo with src/round91.

Builds: ./build91.sh [site] (art91 from art90 + patches/r91.py; site91.sh: site90 + r91.py, stamped). r91.py inserts
patches/e91src.js (both), e91net.js + e91roof.js (worker), e91page.js (page). Hooks: heights, network, calls, thin,
fade, imagery, campos, ground, colours, page, debug (worker messages model, bprops, roofs, gradeAt, rough for tests).

What changed (see claude/earth-everywhere-2026-12.md):
- DEM: demCoarse/demNear linear fallback (the 4^z recursion hung Korea/Russia/everywhere beyond the lidar).
- Network (e91net.js): roads cut at connectors into edges, junction clusters, kerb-line corners with curb arcs, traced
  junction outlines (raster union), plane per junction, edges eased to it, ribbons 3/5 columns with adaptive stations,
  shared keys, surface index n91Y, grade-edge index n91Edge; profiles grade-limited over the network (n91Profile);
  short shallow tunnels to grade (n91Covered); land graded to the network (n91Grade); building/prop walls clipped off
  the roads (n91WallF); sidewalks along ribbons and outlines (n91Walks).
- Town ground beyond the lidar (n91Dtm, in smoothLand when dsm): Copernicus surface opened over 60 m (van Herk
  min/max on 2 px cells), applied by building coverage within 80 m (this square's and its 8 neighbours' footprints;
  none <= 6 %, all >= 22 %); M.Raw and the graded land use it.
- Shader camera: ShaderChunk.common gets e91CamPos() from viewMatrix and #define cameraPosition (three r128 sends
  cameraPosition only to Phong/Standard/shader/envMap materials: land morph, haze direction, fades were from the origin).
- Land pictures: E91SRC national orthophotos (ch, nl, at, by, jp, es, fr, us) by box, learnt per z14 area, blank
  check, z17 (us 16) for z17 nodes, k darkening (linear); EOX elsewhere. Land grain (e91Detail) by distance.
- Buildings: roofs from z16 photo tiles of the square (median of up to 49 inner points; not green/shadow), else
  roof_color/roof_material, else palette; walls from facade_color/facade_material, else regional palette (E91REG,
  greyed 30 %), else kind palette; all colours stored linear (e91Lin).
- Draw calls: 2x2 chunks for road/junction/paint, paint merged by vertex colour, trees/lamps chunked with count thinning,
  instanced fade (leaves 200-650 m, poles 110-380 m).

Tests: work/r91/runaudit.sh (14 places, places.txt; summaries base.sum (round 90 + DEM fix), b7.sum, b9.sum (DSM
places), final/ = b9 DSM + b7 others); pictures work/r91/look_*_final.jpg, round91_before_after.jpg; packed places
alps/turini/tokyo offline in art91 (no errors, no refused requests); Earth race at Gletsch (work/r90/course.js) 6.21 km to
the finish, no cuts.

Known faults left: Sao Paulo centre (trench roads under plazas, viaducts without bridge flags: land over road, steps -
worse than before); Tokyo Shuto Route 3 deck edges (pre-existing); Paris Pont d'Arcole ends; short tunnels under
buildings in Seoul (vary by load); Gangnam junction steps (curbs counted). Start in big surface-model cities a few s
longer (Sao Paulo 25 -> 31 s).
