# Real pits and pit roads (round 57)

**Status: live** (30 November 2026, about 21:42 KST), with rounds 57 to 60 together, as the user asked ("give pictures
and publish", 21:40).
- **Website**: commit `32b982e` on `main`: the round 57 to 60 sources fast-forwarded onto it, then the page (round 60's
  build 31FD), its compressed copies and `real/` (round 59's courses; round 60 changed none).
  - Fetched back from GitHub Pages and from the race server on Render, both by hash (`index.html` `a39d7a31...`, and
    the Nordschleife's, Spa's and the Turini's course files; the GP-Strecke's from GitHub Pages too).
  - Render's brotli copy of the page unpacks to the same file.
  - `server.js` unchanged.
- **Game artifact**: version `1796042520-afed`, checked by hash (`index.html` build E9FE `43b56588...` and the eight
  courses; its other scripts and voices unchanged). The private test copy has the same build (version
  `1796041132-ba5d`).
- **Source and tests** are on `main` now too.
- **Race Friends is at version 14** (round 57 raised it from 13): a page still open on round 56 can't join these races
  until it is reloaded.
- This round's own builds, never live by themselves: website AE1E (on 77C4), artifact 5F17 (on 7CBC); stamps in
  `notes/stamps57.txt`.

**Request (30 November, 00:09):** at the Nürburgring Nordschleife, meshes around the pits block the road. The GP-Strecke's
pit roads float like an overpass. Implement every real pit and pit road accurately, exactly like the real ones.

## In short

- **Both Nürburgring faults had one cause.** The map puts the GP-Strecke's start straight, its pit lane and the pit lane's
  link from the Nordschleife one level up (`layer=1`, because they pass over the paddock's tunnels), without calling
  them bridges. The game drew every such road as a bridge deck from one end's ground height to the other's.
  - At the GP-Strecke that deck floated over the pits, with parapets, piers and abutments.
  - At the Nordschleife's T13 the same decks crossed the track. So did the T13 pit lane bridge's abutments (boxes about
    15 m long) and its 14 m wide net, standing over the course.
- **Now a road raised by its layer alone stands on the ground.** It is raised only where it really crosses over the
  course, clear of where it joins it. A side road's bridge keeps its abutments off the course.
- **The pit lanes are laid whole, as roads of their own, on all six circuits that have them:** 16 lanes in all.
  - Before, a pit lane was a side road: a short stub closed with straw bales, or a flat surface you could not drive.
  - Now each is a lane in the track's own tarmac, from where it leaves the track to where it joins it again.
  - Each side ends where the real thing stands: the pit wall, the garages' doors, the track's edge where it merges.
  - Each is drivable. A car driven through every one at 60 km/h got through all 16 without a blow.
- **The pit buildings are built as pit buildings.**
  - Garages with doors (some open, with their insides). The floors above, glazed, overhanging the lane where the map says
    so. The Nürburgring's TÜV tower and Inje's control tower as towers.
  - Monaco's temporary garages are laid by rule, as the map has none.
  - The pit wall has its debris fence.
  - The FIA's 12 m between the pit wall and the garages is kept.
- **What stood in the way is gone.** Barriers the lanes run through are opened. The game's own guard rails are left out
  beside the lanes. At T13, the bridge's parapet on the lane's side is left out.

## What was wrong

- **The GP-Strecke's pit lane floated.** Four ways are `layer=1` on the map without `bridge=yes`:
  - the start straight (1149161210);
  - the chicane's bypass (1149161211);
  - the pit lane (30815119);
  - the pit lane's link from the Nordschleife (769107218).

  The game read the layer as a bridge and drew each as a deck between its two ends' ground heights: a floating road with
  parapets, piers and abutments.
- **At the Nordschleife's T13 the track was blocked.** The same decks crossed it, and with them:
  - the T13 pit lane bridge's (32894824) abutments: boxes as wide as the road plus a margin, never checked against the
    course;
  - its net, 14.4 m wide, over the track.
- **The pits were not there.**
  - The pit lanes were side roads: stubs of up to 44 m closed with bales, the rest a flat surface that cars ran through.
  - The pit buildings were the map's plain boxes.
- **Found on the way, by driving every lane** (each fixed before the round was done):
  - **The GP-Strecke's pit entry was closed** by one of the game's own guard rails. The game puts them where the road runs
    along a drop, at the run-off's far edge: right across the pit lane.
  - **The 24 Hours' link crosses the GP-Strecke's last corner.** It hit the course's wall where it does.
  - **Monaco's car fell through at the pit exit.** Its pit lane runs between the start straight and the harbour front, and
    the car was placed by the harbour front's part of the lap. Out on the track again it was still placed there: it
    dropped 25 cm, bounced up 45 cm and struck with its floor (16 times its weight on one wheel).
  - **T13's exit was too narrow.** The game's course is wider there than the map's line allows, and the lane was squeezed
    to 3.5 m between the course bridge's parapet and a wall's end.
  - **Lane surfaces had steps:**
    - Lanes took the track's height from a point that was not square beside them: up to 29 cm high at Monaco's pit
      entry, where the track climbs 5.5 %.
    - A lane's middle jumped where a side stepped in, which made a 9 G jolt at Inje.
    - Where two lanes met, their levels differed.
    - In the 24 Hours' layout, the wheels found grass for 44 % of the way down the GP pit lane, and the car struck its
      floor (92 times a wheel's weight).

## What changed

**1. Roads raised by their layer alone** (`rwOver`, `rwBridges`)
- A map road with `layer` 1 or more but no `bridge` tag stands on the ground.
- It is raised only where it crosses over the course, clear of 15 m either end where it joins it.
- The pit lanes laid as lanes (below) are never drawn as raised roads.
- A side road's bridge keeps its abutments off the course.

**2. The pit lanes** (`rwPits`, from the layout)
- **Which ways.** `raceway=pitlane`, `service=pit_lane`, or a raceway named for its pits ("Boxengasse", "pit", "피트"…).
  The map's lines are joined end to end into lanes. A lane counts only if it touches the course or a lane that does: Spa's
  karting track's pit lane is left out.
- **Where.**
  - The lane follows the map's line, its corners rounded.
  - Each side ends at what the map has there:
    - the course's barrier or wall between it and the track (the pit wall);
    - the map's own walls;
    - the track's edge where the lane merges;
    - the garages' doors, or another lane.
  - Its middle eases across (no more than 0.25 m in 2 m), and it is never nearer a solid side than 1.6 m.
  - Each side is its own half, so a lane reaches both its pit wall and its garages.
  - It is never narrower than 4 m. Where nothing bounds a side, the lane is 8 m wide.
  - Where the map draws the line just over the pit wall, the lane is moved off it.
  - A merging lane lies between the track and any wall beyond it.
- **Height.**
  - Level with the track beside it, taken square to the course's own stretch.
  - Eased into the land 12–45 m off the track.
  - Smoothed, no steeper than 20 %, and no sharper over a crest or through a dip than about a 115 m radius.
  - Level with a lane it meets, and no crown, so two lanes and the track meet without a step.
- **The 12 m between the pit wall and the garages** (FIA Appendix O). Where the map's outline of the building is nearer,
  the garages stand back under the floor above. This is the case at the Nürburgring, where the boxes' upper floors are
  directly over the pit lane. The building sets back the middle of what its points need, at most 8 m and a third of its
  depth.

  | Circuit | Pit lanes (map way: length) | Garages set back |
  |---|---|---|
  | GP-Strecke | pit lane 952 m; link from the Nordschleife 144 m; second lane by the chicane 94 m | 4.3 m |
  | Nordschleife | T13 pit lane 380 m (50 m on its bridge); its inner lane 152 m; link to the GP pits 144 m | (no garages) |
  | 24 Hours | the five above | 4.3 m |
  | Spa | F1 pit lane 1,204 m; support paddock's lane 722 m | F1 building 1.3 m, endurance building 1.1 m |
  | Monaco | pit lane 358 m; a second lane after Sainte-Dévote, 82 m | (temporary garages by rule) |
  | Inje | pit lane 1,128 m | 0 |

**3. Drivable** (the physics)
- The lanes are found as the rallycross lanes are. Inside one, its surface counts before a side road's.
- Where two overlap, their heights blend.
- A car in a pit lane is placed by the course's point the lane was laid beside, not by another part of the lap nearby.
  This is Monaco's fix.

**4. Out of the way**
- **The course's barriers** open where a lane's middle crosses their line: the 24 Hours' link across the GP-Strecke's
  last corner (5 points); Spa's support lane where it merges at the start, and its F1 lane by La Source (12 points). The
  map's own walls are cut there too, and where one reaches half a metre into a lane.
- **The game's own guard rails** (on a drop) are left out where they would stand in or at a pit lane: 63 to 603
  point-sides per circuit.
- **At T13**, the course bridge's parapet on the lane's side is left out for 38 m (46 m in the 24 Hours' layout). The two
  bridges are one deck there.
- **Columns** under a pit building's upper floor are left out where they would stand in the lane: that floor is carried
  out over it.

**5. Drawn**
- The lanes are in the track's own material.
- Their lines:
  - white along an open edge;
  - the line between the fast lane and the working area, 4.5 m out from the garage doors;
  - a white line across where the speed limit starts (25 m before the first garage) and a yellow one where it ends.
- The pit wall's debris fence: posts every 3 m, 3.3 m over the track, wires and mesh.
- The pit buildings:
  - garages 7 m wide, two in three closed, one open with its inside;
  - the floors above with glazing;
  - a roof terrace where the circuit has one (Spa's F1 building);
  - towers by their levels;
  - Monaco's garages two storeys high and half as wide.

## Tests

**Driving every pit lane** (`pitdrive57.js`). The game's car and physics, damage on, at 60 km/h. Each run starts 40 m
before the lane leaves the track or another lane, and ends 60 m after it joins.

| Circuit | Lanes | Through | Blows | Hardest wheel load (× its weight at rest) | Same stretches on the track |
|---|---|---|---|---|---|
| GP-Strecke | 3 | 3 | 0 | 2.2–2.6 | 1.6–2.0 |
| Nordschleife | 3 | 3 | 0 | 1.8–2.6 | 2.0–2.1 |
| 24 Hours | 5 | 5 | 0 | 2.4–3.0 | — |
| Spa | 2 | 2 | 0 | 2.4–4.4 | 2.1 |
| Monaco | 2 | 2 | 0 | 2.7–3.0 | 2.4–3.3 |
| Inje | 1 | 1 | 0 | 3.5 | 2.1 |

- The surface under each lane's wheel tracks, read the physics' way every 0.25 m: no kink sharper than 2.7 cm.
- Across each lane at five places: up to 14 cm, at the lanes' edges where another surface meets them.
- Before this round's fixes, the first drives met a blow or could not get through on 10 of the 16 lanes (above).

**Unchanged:**
- **The game's own seeded stages**: the same hash as round 56 (`fa8afef7b331`).
- **The seeded crew's run:**
  - The same times on the Nordschleife (571.8 s) and the GP-Strecke (472.5 s).
  - Inje: 385.3 s against 384.7 s.
  - Spa: 621.8 s against 626.4 s, with the same two incidents (at 2.9 km and at the end).
  - Monaco: out at 2,540 m, as before.
- **Race Friends** (round 46's test, both pages on version 14):
  - Inje over 5 laps, a course of the host's own sent over, Monaco over 3 laps, the course again, the host leaving and
    a third page joining, then a seeded stage.
  - The same course hashes as before. No page errors.
  - One run timed out opening the third page while the test machine was busy; it was run again and went through.
- **The artifact offline** (round 52's test): Monaco over 2 laps, opened again from its address, driven at night in
  the rain, its replay. No errors, no requests.

## Limits, plainly

- **The heights of the pit lanes are not in the map.** They are levelled from the track beside them and the land.
- **The pit buildings are built by rule from the map's outlines:** garages 7 m wide, a 5 m garage storey, 3.8 m floors
  above.
  - Their number of floors comes from the map or from the circuit's description: Spa's F1 building has two floors and a
    terrace, the Nürburgring's one floor over the boxes.
  - The grandstands are still the map's plain boxes.
- **At T13 the two bridges are one deck, without a parapet between them, for 38 m.** That is because the game's course is
  wider there than the map's lines leave room for. I could not check what the real bridges look like.
- **The GP-Strecke's own layout has the link from the Nordschleife too.** It crosses the last corner through a gap in its
  barriers and ends in the field 89 m away, as the Nordschleife is not part of that layout. On the map it is a road that is
  really there.
- **In the 24 Hours' layout, the GP-Strecke's last corner is a side road.** At the pit lane's outer edge beside it, that
  road lies up to 0.5 m higher: a step at the lane's edge, not where you drive. Inside the lane, the lane's surface counts.
- **The hardest jolts:**
  - Spa's F1 pit lane where it climbs beside Raidillon: 4.4 times a wheel's weight at 13 m/s.
  - The test car brushed the course's wall where that lane leaves the support lane at the start, without damage.
  - The test car is a plain steering loop, not a driver.
- **Barriers the map draws across a lane are opened.** A gate the real track keeps there is open in the game.
- **Seen while testing, not from this round:** driving the 24 Hours' layout on past its run's last point (a test path,
  not a race) meets the ground at the start straight in round 56 too.

## Files

- `src/round57/` on the `round57` branch: `README.md`, `build57.sh`, `patches/r57.py`, `patches/r57_pit.js`, the tests in
  `harness/`, the stamps in `notes/`, the results and pictures in `results/` (`results/pics/nring_before56_after57.jpg`:
  the GP pit lane and T13 before and after).
- Project doc: `claude/real-pits-2026-11.md` (this write-up).
