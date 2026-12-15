# Round 102 status (15 Dec 2026, KST)

State: TEST COPY only - artifact 9d26e3e1-d801-4445-9fb2-b5e06018aebb (version: see the end). Website page work/site102
NOT pushed. Live is still round 90.

Builds: ./build102.sh [site] (art102 = art101 + patches/r102.py, D101 -> D102). r102.py inserts patches/e102net.js
(worker) and patches/e102page.js (page, before roadTex). Parts: code, anchors, walks, orient, lots, page, bus, walkoff.

What changed:
- anchors: a connector is tied to a road's piece only where the piece passes within 1.5 of it (n102Far). Round 92's
  n92Ends gives a piece the segment's connectors beyond the square's margin, to place its bridges and levels; they were
  also tied to the piece's ends. At the Col de Turini the pass's junction was tied to the start of a piece of road
  1 km off and 150 m lower (road 17 k 0 at model (1788, 263), 1456 m) with no distance between them in n91Profile's
  network, and the climb allowed from it held roads 11, 13 and 16 at 1531 m under land at 1606 m: a pit 45 m across at
  the square's edge (tile 8528,5959, x 100, z 90-135), the packed drive fell into it. Land there now 1606-1612 m.
- walks: n91Walks took a row's third column as its middle; round 98 gave streets under 9 m three columns (N91COL3), so
  the right-hand sidewalk's way out was its own edge: zero - the walk collapsed into a vertical fin drawn black (zero
  normals), no kerb ramp in the physics. Now the middle is row.length >> 1. Every narrow street's right-hand walk is
  back (drawn and driven).
- orient: the two-sided street meshes (walk, props, st, tun - MeshLambert DoubleSide) had 15 % of their triangles wound
  against their normals, lit from behind where seen (box tops, sign plates, hedges, kerb ends): n102Orient winds each
  as its normals face (29,000 -> 44 in a Cotswolds view; zero normals 0).
- lots: Overture base infrastructure class parking areas (OSM amenity=parking; not multi-storey, underground, rooftop,
  garages, buildings, levels below ground) - n102LotsOf. Paved by source_tags surface (asphalt: page texture
  n102LotTex('asp'), even, with stains; concrete and setts the roads' own; gravel/earth n102LotTex('grv')); world
  mapped 8 m; a slight tint per car park. Height n102LotY: level with the roads round it (flush with a meeting road's
  edge, at most 6 % from the nearest, never over a road near by more than that), 5 cm under any road surface; cut to
  10 m cells, finer (2.5 m) where a road crosses a triangle and it would lie over it (n102Over). The land under car
  parks graded to 8 cm below them (n91Grade, 4 m mask). Driven on: physics kind 0, its surface (tarmac, gravel, dirt,
  stone), road index 4095. Bays (n102Bays): along each parking aisle in a paved car park, a line every 2.5 m (2.7 in
  us/ca/au/nz), 5.0 m (5.5) long, square to the aisle, on each side where the bay lies wholly in one car park (exact,
  even-odd), clear of other surfaces and of buildings (r90Ray).
- shoulders (in lots' part): paved roads out of town (not R.p90.urb, not the map's town land, no sidewalk on that side,
  not bridges or tunnels, nor where another surface or a car park lies) get a gravel and earth strip at the asphalt's
  edge: motorway/trunk 1.0 m, primary/secondary 0.8, tertiary and links 0.6, unclassified/residential 0.45, service
  0.35; 1 cm under the edge, then on the land as graded (n102Gr); gravel grip; drawn with the lotG material, tint
  [122, 124, 136]; the lowest setting drives on it but doesn't draw it.
- bus: a bus stop's shelter as the map says - none where shelter=no, one where shelter=yes on a walk from 1.8 m (else
  from 2.2 m as before).
- walkoff: a sidewalk stops (its curb let down) where another road's surface lies within its width and 0.45 m beyond,
  at its rows and at quarter points between them (n102WalkW, n102WalkGap) - walks used to lie over lanes meeting the
  street without a junction (Seoul r635, Tokyo Chazawa-dori: steps of 0.15-0.4 m in those lanes).

Tests: see the end.
Tests (final build: art102 index.html sha256 d1612752a9d59a51..., 7924585 bytes; website 5855 on 7728, sha256
24a9a109..., 9751472 bytes):
- Audit, 12 places at 'high' (work/r102/g102 vs round 101's g101 + g101c): holes 0, walls, land-over, off-height and
  junction faults equal or fewer everywhere; steps over 0.2 m equal or fewer (caracoles 166 -> 164, paris 62 -> 60,
  shimla 352 -> 350, stelvio 40 -> 38, istanbul 8 -> 7 and its largest 0.5 -> 0.3 m); Seoul's junction faults 4 -> 0.
  (A first car-park try put car parks over the road at Stelvio's top - 26 off-height faults - and the restored right
  walks lay over lanes in Seoul and Tokyo; both fixed before this audit.)
- Turini: land at the col 1606-1612 m (work /tmp/gline.js; was 1531-1536); the packed drive stays at 1601-1610 m, no
  hits (the test driver still circles at the col's five-way junction: its own limit, not the road's).
- Alps packed drive 1.12 km, no hits, never off; Gletsch race (website page) 6.21 km, 278.4 s, 0 cuts - as round 101.
- Paris, same tiles loaded: lowest setting 480.9k -> 484.2k triangles, 192 -> 196 draws (the car parks); high
  2.334M -> 2.331M triangles, 534 -> 542 draws.
- Pictures: Cotswolds right-hand walks (work/r102 shots in /tmp), Houston car parks, Route 66 and Korean shoulders.

Published: test copy version 1797312362-2e4e (15 Dec 14:26 KST), index.html only.

Tests (all at the high setting unless said):
- Audit at 12 places (work/r102/g102 vs round 101's work/r101/g101 + g101c): no holes; walls, land-over and off-height
  equal; steps over 0.2 m equal or fewer (Caracoles 166 -> 164, Istanbul 8 -> 7 (max 0.5 -> 0.3), Paris 62 -> 60,
  Shimla 352 -> 350, Stelvio 40 -> 38); junction faults equal or fewer (Seoul Jongno 4 -> 0). On the way: car parks
  first laid at the raw land's height bridged over Stelvio's pass roads (26 off-height faults, 0.36-0.62 m) - hence
  n102LotY's levelling and n102Over; the restored right-hand walks lay over lanes in Seoul and Tokyo - hence walkoff.
- Turini: land along x 100 in tile 8528,5959 at 1606-1612 m (was 1531-1536 from z 90 to 135); the packed drive no longer
  falls (heights 1601.7-1610 m); the autopilot (drive2, drive3) still circles at the pass's junction - its own limit.
- Alps packed drive 1.12 km, no hits, never off. Gletsch race 6.21 km, 278.4 s, 0 cuts (website build 5855).
- Draw cost: Paris at eye level, lowest setting 480.9k -> 484.2k triangles, 192 -> 196 draws (car parks); high setting
  with the same squares built 2,334k -> 2,331k triangles, 534 -> 542 draws.
- Houston (29.736, -95.550): car parks paved with bays; the car on them gets tarmac (sk 1), 0-12 cm over the land.
- Cotswolds: right-hand walks back; two-sided meshes: 29,000 badly wound triangles -> 44; no zero normals.

Published: test copy version 1797312362-2e4e (15 Dec 14:26 KST), index.html only (art102 sha256 d1612752a9d59a51...).
Website page work/site102 (stamp 5855 on 7728) built, not pushed.
