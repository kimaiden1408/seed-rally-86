# Monza's old oval kept off the road, and every raced layout of the game's circuits (round 79, December 2026)

**Status: live since 8 December** (22:26-22:33 Korea time), published together with rounds 78-82: artifact version `1796736469-5bb6` of "Seed Rally 86" (build EEA5) and website commit `b5aa3c8` on `main` (build 373E), with the race server fix `ec47092`. The page and all 42 course files were read back by hash from the artifact, GitHub Pages and the race server on Render (see round 82's write-up). Race Friends is at version 25: a page still on round 77 must reload to race. This round's own builds (C527, E320) are superseded by round 82's.

Request (8 Dec 2026, with three pictures of Monza's start straight): fix Monza's old layout clipping through the current
layout's roads; make every real-life layout of the Real roads circuits drivable, each accurate 1:1, without bugs or
glitches.

## What was wrong

- **Monza: the old oval over the start straight.** The oval's two banked curves end where they run into the straight. Both
  ends were drawn as flat concrete over the Grand Prix road:
  - 520-640 m after the line, the north curve's end crossed the road diagonally toward the first chicane;
  - 5,440-5,630 m, the south curve's end lay over the straight's left side, its parapet standing up to 1.1 m on the road.
- **The map's other roads over every circuit's road.** A road of the map's network is drawn as a ribbon a little over
  the land. Where one met a course and the land stood higher than the road, the ribbon and its painted lines showed over
  the course's asphalt. Looking straight down at seven places across the road every 2 m, round 78 had:

  | Course | Places covered |
  |---|---|
  | Monza | 495 |
  | 24 Hours | 111 |
  | Spielberg | 90 |
  | Lohéac | 85 |
  | Imola | 68 |
  | Nordschleife | 64 |
  | GP-Strecke | 58 |
  | Spa | 44 |
  | Inje | 22 |
  | Silverstone | 19 |
  | Zandvoort | 16 |
  | Monaco | 9 |
  | Lydden | 5 |
  | Bathurst | 1 |

- **Imola: garages on the track.** The pit wall's stands are on the map as one building, 266 m long and 2 m deep. The game
  took it for the pit garages, with doors on both faces. A garage's open inside is 7 m deep, so on the track side the
  floors, walls and backs stood out over the track's edge by up to 4 m.
- **Bathurst: a wall in the road.** A map wall at a closed side road's mouth stood 0.7 m into the road at 1.70 km. Its
  clearance had been measured from the nearest road point, which there was the side road's.
- **The Nürburgring: a jump on the start straight.** 220-260 m past the line the road dipped 2.5 m over the paddock
  tunnel, then rose over a crest from +6.9% to -3.9% in 8 m (about 66 m across). The steady test driver left the ground at
  120 km/h on every lap (0.4 s in the air a lap). This hit the GP-Strecke and the 24 Hours course, and the new layouts
  that start there. The cause: the lidar land model reads the tunnel's cut and cover as the ground. Round 72 had already
  taken heights near crossings out at Monza, but only on a coarse model.
- **Monza: the lap cut the first chicane.** It went straight on along the escape road (way 179968267) instead of through
  the Variante del Rettifilo (way 179968242). The lap was 5.76 km; the real one is 5.793 km.

## What changed

- **Other roads where they meet a course at grade.** This covers the map's network and its painted lines, Monza's old
  oval, and a course's closed side roads past their mouths.
  - On the course's road they are kept 30 cm under its surface. That is deep enough for what is drawn between their
    points to stay under a road that falls across or along between them.
  - For 1.5 m past the road's edge they stay at least 3 cm under the edge; from there they ease back to their own height
    by 5 m.
  - Away from the road, or well over or under it (a deck, a bridge), they are as they were.
- **Monza's old oval.** Its parapet, outer wall, pilasters, apron and the apron's face are not drawn, and not solid, where
  its outer edge or its foot comes within 1.5 m of the course's road (its two ends). Each such stretch is widened by 4 m
  either way, and never applies within 90 m of a deck over the course, where the banking stands over the road. Its solids
  are now made point by point (they were every other point), so they match what is drawn.
- **A closed side road's strip.** It is drawn straight out along its first heading. Past its mouth, no piece of it that
  reaches 0.3 m or more onto the course's road is drawn. This mattered where a layout leaves its circuit at a fork:
  Spielberg South at the hill up to Turn 3, and Brands Hatch Indy at the Grand Prix loop, had the circuit's continuing
  road drawn straight across their own bend.
- **Pit garages.**
  - A face of a pit building faces a pit lane only where the lane, not the course, lies before it.
  - An unflagged building is a pit lane's garages only if it is at least 4 m deep.
  - A garage's open inside is no deeper than the building.

  Imola's pit wall stands are now a plain building of the map's.
- **The map's free walls, fences and rails** are drawn clear of the course's own road, measured from its own points too.
- **Heights over a way under the course.** Where the map lays the course's own way above another (the course on layer 1
  or more, the other a tunnel or on a lower layer), the land model's heights within 40 m of the crossing count for
  nothing, on any model. On a coarse model every crossing's are left out, as before. This moves only two roads:
  - the Nürburgring's start straight: up to 2.35 m, over 150 m; its sharpest crest is now about 670 m across;
  - Hakone: up to 0.17 m, over 66 m.
- **Real roads menu.** Each circuit's other layouts are listed under it, indented, by their own names, in each language.
- **Race Friends version 25.** Monza's lap and the new courses differ from round 78's, so a page still on round 78 must
  reload to race.

## The layouts

Each layout is the game's own builder's pack, built along the layout's ways on the map (`tools/lay79.py`). The builder
starts from the line, runs through the ways that make the layout, takes the shortest path for each leg, and keeps
one-way ways to their direction. Each pack then gets what the circuit's own pack has gained since it was built
(`tools/final79.py`):
- its widths (round 70);
- Monza's oval (round 72);
- the buildings' survey outlines, roof colours and kinds (round 59 on).

Every route was checked way by way against the intended lap (`tools/route79.py`).

| Course | Lap in the game | Published | Start |
|---|---|---|---|
| Monza circuit (now through the first chicane) | 5.801 km | 5.793 km | the circuit's line |
| Monza Junior circuit | 2.415 km | 2.405 km | the circuit's line |
| Monza motorcycle circuit (the bikes' chicane) | 5.778 km | 5.777 km | the circuit's line |
| Silverstone International circuit | 2.979 km | 2.979 km | the Grand Prix line |
| Silverstone National circuit | 2.638 km | 2.638 km | the painted line on the National pit straight (Bing's aerial picture) |
| Silverstone Stowe circuit | 1.280 km | 1.281 km | where its lap was traced from: no line on the map, none readable from the air |
| Brands Hatch Indy circuit | 1.929 km | 1.944 km | the circuit's line |
| Nürburgring Sprint circuit | 3.604 km | 3.629 km | the circuit's line |
| Nürburgring Oldtimer circuit (GP without the Arena: the 24 Hours' link) | 4.605 km | 4.569 km | the circuit's line |
| Nürburgring Müllenbach loop | 1.490 km | 1.5 km | by its control building: no line on the map or in the aerial pictures |
| Spielberg South circuit | 2.333 km | 2.336 km | the circuit's line |
| Spielberg motorcycle circuit (the Turn 2 chicane) | 4.322 km | 4.348 km | the circuit's line |
| Inje Speedium North circuit | 2.637 km | 2.577 km | the circuit's line |
| Inje Speedium South circuit | 1.351 km | 1.375 km | Turn 13, where the South track starts |

How the lengths compare:
- Lengths are measured along the map's ways as the builder rounds them. The game's own Grand Prix laps read the same way:
  the GP-Strecke 5.12 against 5.148 km, Spielberg 4.30 against 4.318, Brands Hatch 3.90 against 3.916.
- The Oldtimer circuit uses the link the 24 Hours course uses (Variante 24h-Rennen). That lays the 24 Hours lap within
  0.15% of its published length.
- Inje's two short laps use the map's own links, named "A 코스" and "B 코스". The North lap reads 2.3% over its published
  length and the South 1.7% under. But the two together, less the full lap, come to 38 m on the map against 44 m
  published. So the split is where the circuit makes it, and the difference is in how the halves were measured.

Previous Monza lap records do not carry over to the new lap, which is a different course (through the chicane).

### Not made, and why

- **Monza's high-speed oval (4.25 km) and the 10 km road-and-oval circuit.** The curves' surface is a dish 13.8 m across,
  steepening from 12% at the inner lane to 80% at the outer. The game's road leans across by a single slope, so laid that
  way the curves would not be the real ones. The 10 km circuit also passes under itself at the Serraglio. Both need a road
  cross-section the game does not have yet.
- **Silverstone's Bridge Grand Prix circuit (1997-2010).** Its Bridge section is no longer one road on the map.
- **The NLS layout (24.358 km).** The map does not mark the motorcycle chicane it uses.
- **Layouts whose roads are gone or rebuilt:** the Südschleife, Spa's 14 km road circuit, Zandvoort before 2020, and
  Imola's and Interlagos's old layouts. They are not on the map as they were.
- **Circuits with one raced layout, already in the game:** Spa, Imola, Bathurst, Interlagos, Monaco, Zandvoort, Lydden
  and Lohéac. The Nordschleife and the 24 Hours course were there too.

## Tests

- **What lies over the road** (`harness/ovl79.js`). The stage's triangles near the road are put in a 2 m grid, then
  looked up straight down at seven places across the road every 2 m of a lap. Anything 5 cm to 2.5 m over the surface
  counts. Result: none on any of the 29 circuits and layouts tested.
- **Every other course as before** (`harness/rwhash79.js`). Each of the game's courses was laid out on round 78's and
  round 79's builds, and its points, pit lanes' points and solids hashed. They are the same except:
  - Monza, which has its new lap;
  - Imola's solids, without the pit wall stands' garages;
  - the GP-Strecke, the 24 Hours course and Hakone, whose roads moved as described above.
- **All 42 courses open from the menu** (`harness/preset79.js`). Each new layout's start is within 1 m of its line.
- **The steady driver** (`harness/ride67.js`). It drove three laps of every new layout and of Monza at up to 120 km/h.
  Every run finished, with nothing struck and no damage. Before the Nürburgring fix, the Sprint and Oldtimer runs spent
  1.3 s in the air (the crest, once a lap); after it, none. The suspension's fastest stroke there fell from 3.4 to
  0.4-0.6 m/s. (The Oldtimer's re-run was stopped by its time limit at 13.3 of 13.8 km; the GP-Strecke's own re-run,
  7.6 km, also had no time in the air.)
- **Monza's straight**, pictured from the same places before and after (`results/r79/pics2/monza_before_after.jpg`), and
  each new layout once (`layouts_sheet.jpg`).
- **Seeded stages unchanged on both builds:** 890ffbd78ac8, damage off fa8afef7b331. Cars and builds: 7ea1625c493d.
- **Live in the page, both builds** (`harness/live78.js`): no error, the replay plays. **The artifact's page test**
  (Monaco at night in the rain, then the replay): no errors, no requests off the page. **The menu** in English and in
  Korean, on the website build.

## Builds and files

- **Artifact C527** (on B40D): index.html b66dcde2609a8c3bf0b78e6d3ec2c4c53fc91baa2ca2d45f3d6cae5c61636dfd, 6,913,268
  bytes. Published to the private test copy 9d26e3e1-d801-4445-9fb2-b5e06018aebb (version 1796707415-84e6) with
  real/monza.json and the 13 new packs; every file checked by hash.
- **Website E320** (on 5FE1): index.html 5600f30895449d5e1d925a850ad62d7783da41ca52b839357507601ae760818c, 8,740,155
  bytes, and the same 14 packs unzipped, as its others are. Not pushed.
- **Patches and build:** `patches/r79.py` (other roads at grade, pits, walls, side roads, heights over crossings),
  `patches/r79_lay.py` (the presets, the menu, the names in six languages, Race Friends 25), `build79.sh`.
- **Tools:** `tools/rw79_ways.py`, `rw79_sf.py`, `lay79.py`, `route79.py`, `final79.py`, `aerial79.py`, `px2ll79.py`.
- **Harness:** `harness/pack79.js`, `ovl79.js`, `look79.js`, `rwhash79.js`, `prof79.js`, `preset79.js`, `menu79.js`.
- **Notes:** `notes/r79/layouts.md`. **Results:** `results/r79/`.
- Map data © OpenStreetMap contributors (ODbL); heights from Mapterhorn and AWS Terrain Tiles. The aerial pictures (Esri
  World Imagery, Bing) were only looked at, to read lines; none of them is kept.

## Sources

- Monza: Grand Prix 5.793 km, motorcycle 5.777 km, Junior 2.405 km, oval 4.250 km: https://en.wikipedia.org/wiki/Monza_Circuit
- Monza's motorcycle chicane, 16 m shorter than the cars' lap:
  https://ultimatemotorcycling.com/2010/05/04/2010monza-superbikes-see-faster-chicane/
- Silverstone: International 2.979 km, National 2.638 km, Stowe 1.281 km: https://en.wikipedia.org/wiki/Silverstone_Circuit
- Brands Hatch: Grand Prix 3.916 km, Indy 1.944 km: https://www.brandshatch.co.uk/about/circuit-map
- Nürburgring: GP-Strecke 5.148 km, Sprint 3.629 km, Oldtimer 4.569 km, 24 Hours 25.378 km:
  https://en.wikipedia.org/wiki/N%C3%BCrburgring
- The Müllenbach loop, 1.5 km: https://oversteer48.com/nurburgring-mullenbachschleife/
- Spielberg: South 2.336 km, motorcycle 4.348 km: https://en.wikipedia.org/wiki/Red_Bull_Ring
- Inje Speedium: 3.908, 2.577 and 1.375 km: https://en.wikipedia.org/wiki/Inje_Speedium; the South track starts at Turn
  13: https://lapmeta.com/en/track/variation/373
