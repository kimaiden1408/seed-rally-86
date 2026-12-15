# Round 96 status (13 Dec 2026, KST)

Request (13 Dec 13:17 KST): "Fix remaining flaws one by one perfectly." - the faults round 95's report left.

State: on the TEST COPY only - artifact 9d26e3e1-d801-4445-9fb2-b5e06018aebb version 1797161521-5be1 (D96A,
index.html sha256 391113ffeeab708f...; the other 429 files as before). Website page built (work/site96, stamp B958 on
432C) but NOT pushed. Live is still round 90 (artifact 9f7422b5 1796998917-50f5 / website DEDF).
Publish only when the user says so: index.html to the live artifact (patch mode), work/site96/index.html (+ .br/.gz)
to the website repo.

Builds: ./build96.sh [site] (art96 = art95 + patches/r96.py, stamp D95A -> D96A; site96.sh = site95 + r96.py,
stamped, notes/stamps96.txt). r96.py inserts patches/e96net.js (worker). Parts: code, hooks, tunnels, lanes,
covered, cuts, under, ground, ysplit, popguard. env R96SKIP=part,part leaves parts out (tests only).

What changed, fault by fault:
- Cape Town station's parking deck (51 holes -> 0): a junction's outline had each arm's cut laid in by the order of the
  outline's own points along it; where only one point lay along the cut (or two cuts nearly met) the order could not
  be read and the cut went in backwards - the outline crossed itself and its triangles left a wedge of the arm bare
  (the aisles' junctions, 8 m apart, all cut). The outline is traced one way round (junction on its left), so every
  cut now runs p1 -> p0 (reversed only if an outline were ever traced the other way). Arms also take their edge's final
  trim before the curbs' arcs are drawn. (Tried first and dropped: laying decks within 1 m of the land at grade.)
- Rio's 4 holes -> 0 and its walls in lanes 110 -> 2 (hooks, tunnels): a road's first or last leg under 14 units
  turning back by more than 100 degrees (a hook), or any point turning back by more than 150 degrees on a leg that
  short (a spike), is dropped unless a connector stands on it (tunnel r666's 3 m hook at its portal). A tunnel's walls
  and roof are kept 0.3 m under the land or a road over them (2.4 m clear at least): a shallow service tunnel's walls
  had stood 3 m out of Avenida Presidente Vargas. Tunnel ramps fall by their road's class: 6 % (motorway, trunk),
  8 % (to tertiary), 10 % (to residential), 14 % (service, garages).
- Buenos Aires' 6.5 m step (from the faster ramps) (covered): a covered run is laid at grade only by a square that
  sees it whole (its ends portals or connectors) and holds it in one piece.
- London's 0.8 m service-lane kink (lanes): round 95's second plane fit drops a lane's pull only 3 classes or more
  below the junction's biggest arm (was 2).
- Low decks (under): Mumbai 8 bridge triangles 0.35-1.5 m over the road under them -> 0; Los Angeles 28 (1.4-2.9 m)
  -> 0. LA: Figueroa Street under Temple Street's bridge (dug 5 m down for it in 1939) was not let down, because the
  bridge's own way at grade, 8 m off, counted as a road beside Figueroa - a junction for the dip. The bridge's own road
  is no longer that; the bridges' ends are raised before any road is let down, and the dips go round twice (each one's
  junctions as the others left them); a road may dip 4.5 m (was 3). Mumbai: A H Wadia Marg's bridge came down to its
  junction 16 m past the Santa Cruz-Chembur Link Road's westbound way - no deck could clear it there; a crossing that,
  at 6 % from a held end and with the road under it let down as far as its junctions allow, could not stand 2.6 m over
  it is laid at grade (the bridge's run from it to that end), and its far end is no longer raised 3 m to clear it.
- Shanghai's Yan'an Elevated Road 10.3 m drop -> 1.1 m max (ysplit): the map draws both branches of a split from the
  one point on the middle of the road they leave, so they left the 8.6 m deck over its middle only (two ways 3.8 m
  wide, 6 degrees apart): its outer lanes ended at the split. Where three arms meet, two within 25 degrees of each
  other and the third within 25 degrees of straight on from them and wider than either, each branch's line is moved
  across at the split so its outer edge lies on the third's (or they meet in its middle if together narrower), back to
  its own line over 8-60 m (no more than 45 % of the way to its next junction). Not where the branch is the same road
  as the one it leaves.
- Hong Kong's land under its towers (ground): the 60 m opening of the surface model left Wan Chai's and Causeway Bay's
  "ground" at the towers' lower floors (Hennessy Road 33 m over the sea, real 4-6). A 500 m opening is now taken in,
  smoothed over 80 m, where towers stand (buildings with 30 m or more in their own data, bulk within 150 m over 2 m),
  the 60 m opening stands 10 m or more over the 500 m one, and the land is low (under 30 m): Hennessy Road 33 -> 17,
  Lockhart 34 -> 15, Electric Road 38 -> 15, Percival Street 28 -> 7, Gloucester Road 15 -> 7. Hills (the Peak,
  Mid-Levels), towns on hills (Sao Paulo's old centre) and Dubai (its towers came after the model was flown) keep their
  land. Central's core keeps 10-25 m of its towers (one rise with the hill behind them in a 30 m model).
  Tried and dropped: the 500 m opening by the towers' bulk alone (Hong Kong best, but it cut Sao Paulo's old centre -
  68 holes - and Dubai's interchanges); the same with the conditions unsmoothed (steps where they changed).
- Nairobi's 5.2 m step -> 0.9 m max (gone with the cuts and dips).

- Col de Turini, the car thrown 115-350 m (popguard): until the land round the start was built, the physics had a zoom
  9 node 115 m under the road; the test's autopilot ran off the road, the car fell towards it, and when the fine land
  came in 10 m over the falling car it was thrown out at 214 km/h and flew 600 m. As a land node comes in, where the land
  under the car is finer and has moved 0.3 m or more, and the car is on the land and was on the old land (body within
  1.2 m) or is in the new (under 0.6 m over it), it is set down on the new land (settleCar), its speed over the ground and
  its wheels' spin kept. Turini now: car over the surface 0.43-0.92 m all drive (was up to 354 m), top speed 27 km/h.

Results (50 places, 743.5 km walked in both; round 95's page against round 96's, both under work/r96/audit.js:
work/r96/b95 and work/r96/f96):
holes 55 -> 0, steps over 0.2 m 2946 -> 2582, walls in lanes 329 -> 145, surface off the road's height 1046 -> 927,
land over the road 6 -> 6, junction walks with a fault 986 -> 808. Biggest step 11 m (Shanghai) -> 2.0 m (Hong Kong).
By place: Cape Town holes 51 -> 0 (steps 66 -> 54); Rio holes 4 -> 0, walls 110 -> 2, steps 168 -> 108, junction
faults 70 -> 35; Shanghai's biggest step 11 -> 1.1 m (junction faults 18 -> 8); Nairobi 5.2 -> 0.9 m (faults 30 -> 4);
Mumbai steps 89 -> 22, off its height 87 -> 0; Los Angeles 2.0 -> 0.6 m, off 6 -> 0; Hong Kong steps 436 -> 385, walls
44 -> 9, faults 205 -> 171; Tokyo steps 45 -> 24; Moscow 10 -> 0; Buenos Aires 166 -> 131 (biggest 1.7 -> 1.0 m);
Hakone's biggest step 2.4 -> 1.6 m; Dubai walls 17 -> 1; Paris walls 10 -> 1. Low decks (work/r93/lowdecks.js): Mumbai
8 -> 0, Los Angeles 28 -> 0.
Slightly worse: Munich steps 16 -> 24 (Marienplatz's underground passage, its ramps now 14 % as a pedestrian way's -
kinks of 0.2-0.35 m); Cape Town's small kinks (0.2-0.6 m, Bureau and Adderley Streets) with the lowered land under the
CBD's towers; Sydney's junction faults 11 -> 14, Buenos Aires' 34 -> 37, London's 42 -> 44, Dubai's 34 -> 36; Bogota's
biggest step 1.6 -> 1.9 m.
Offline packed places alps/turini/tokyo in art96: no errors, no refused requests (the autopilot still leaves the road
at Turini; Tokyo drove 60 s). Gletsch race: 6.21 km to the finish, no cuts, no off-road frames. Picture:
work/r96/round96_before_after.jpg (Yan'an Elevated Road's split from above, round 95 and round 96).

Known faults left: Hong Kong Central's core keeps 10-25 m of its towers in its land (Des Voeux Road 24 m, Queen's Road
Central 46 m; real 4-15) - in a 30 m model its towers are one rise with the hill behind them; Yan'an's split now opens
its gore between the two ways from the split (a wheel's width at first, a parapet once it is 1.2 m) - a car straddling
the lanes there could drop a wheel; Buenos Aires' underground garage ramps still kink where they overlap.
