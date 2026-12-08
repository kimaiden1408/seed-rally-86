# Round 79: Monza's old oval kept off the current road, and every raced layout of the game's circuits

## What was wrong

- **Monza**: the old oval's two ends, where its curves run into the start straight, were drawn as flat concrete lying
  over the Grand Prix road: at 520 to 640 m (the north curve's end, crossing the road diagonally toward the first
  chicane) and 5,440 to 5,630 m (the south curve's end, over the straight's left side, with its parapet standing up to
  1.1 m on the road). The map's other raceways (the Junior link, the old Pirelli circuit, the motorcycle chicane) were
  drawn over the road where they meet it.
- **The same fault on every real course**: a road of the map's network is drawn as a ribbon on the land, a little over
  it; where it met the course's road and the land stood higher than the road, the ribbon (and the lines painted on it)
  showed over the course's asphalt. A check that looks straight down at seven places across the road every 2 m (see
  Tests) found, on round 78: Monza 495 places, Spielberg 90, Lohéac 85, Imola 68, Nordschleife 64, GP-Strecke 58,
  Spa 44, Inje 22, Silverstone 19, Zandvoort 16, Monaco 9, Lydden 5, Bathurst 1, 24 Hours 111.
- **Imola**: a 266 m long, 2 m deep building on the map between the track and the pit lane (the pit wall's stands) was
  taken for the pit garages, on both its faces. A garage's open inside is 7 m deep, so the insides of those on its track
  side - their floor, walls and back - stood out over the track's edge by up to 4 m.
- **Bathurst**: a map wall at a closed side road's mouth stood 0.7 m into the road at 1.70 km. Its clearance was
  measured from the nearest road point, which there was the side road's.
- **The Nürburgring's start straight threw cars into the air**: 220 to 260 m past the line it dipped 2.5 m over the
  paddock tunnel and then rose over a crest from +6.9% to -3.9% in 8 m, sharp enough (about 66 m across) that the
  steady test driver left the ground at 120 km/h on every lap (0.4 s in the air a lap; the GP-Strecke, the 24 Hours
  course, and the new Sprint and Oldtimer layouts that start there). The land's lidar model reads the tunnel's cut and
  cover as the ground; round 72 had already taken heights near crossings out at Monza, where the model is coarse.
- **Monza's lap cut the first chicane**: it ran straight on along the escape road (way 179968267) instead of through the
  Variante del Rettifilo (way 179968242). The lap was 5.76 km; the real one is 5.793 km.

## What changed

- **Other roads where they meet a course at grade** (the map's network and its painted lines, Monza's old oval, and a
  course's closed side roads past their mouths): on the course's road they are kept 30 cm under its surface (deep enough
  that what is drawn between their points stays under a road that falls across or along between them); for 1.5 m past
  its edge no higher than 3 cm under the edge; from there eased back to their own height by 5 m. Away from the road, or
  well over or under it (a deck, a bridge), they are as they were.
- **Monza's old oval**: its parapet, outer wall, pilasters, apron and the apron's face are not drawn, nor solid, where
  its outer edge or its foot comes within 1.5 m of the course's road (its two ends), each such stretch widened by 4 m
  either way; never within 90 m of a deck over the course, where the banking stands over the road. Its solids are made
  point by point (they were every other point), so they match what is drawn.
- **A closed side road's strip** (drawn straight out along its first heading): no piece of it is drawn that reaches
  0.3 m or more onto the course's road past its mouth. A layout that leaves its circuit at a fork had the circuit's
  continuing road drawn straight across its own bend (Spielberg South at the hill up to Turn 3, Brands Hatch Indy at the
  Grand Prix loop).
- **Pit garages**: a face of a pit building faces a pit lane only where the lane, not the course, lies before it; an
  unflagged building is a pit lane's garages only if at least 4 m deep; a garage's open inside is no deeper than the
  building. Imola's pit wall stands are now a plain building of the map's.
- **The map's free walls, fences and rails** are drawn clear of the course's own road by its own points too.
- **Heights over a way under the course**: where the map lays the course's own way above another (the course on layer 1
  or more; the other a tunnel or on a lower layer), the land model's heights within 40 m of the crossing count for
  nothing on any model (on a coarse model every crossing's, as before). This changes the Nürburgring's start straight
  (up to 2.35 m, over 150 m; its sharpest crest now about 670 m across) and Hakone (up to 0.17 m, over 66 m); every
  other course's road is unchanged.
- **Real roads menu**: each circuit's other layouts are listed under it (indented), by their own names.
- **Race Friends version 25**: Monza's lap and the new courses differ from round 78's; a page on round 78 must reload.

## The layouts

Each is the game's own builder's pack along the layout's ways on the map (found by `tools/lay79.py`: from its line,
through the ways that make it, each leg the shortest path; one-way ways kept to their direction), then given what the
circuit's own pack gained since it was built (`tools/final79.py`): its widths (round 70), Monza's oval (round 72), the
buildings' survey outlines, roof colours and kinds (round 59 on). Every route was checked way by way against the
intended lap (`tools/route79.py`).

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

Lengths are measured along the map's ways as the builder rounds them; the game's own Grand Prix laps read the same way
(the GP-Strecke 5.12 against 5.148 km, Spielberg 4.30 against 4.318, Brands Hatch 3.90 against 3.916). The Oldtimer circuit uses the link the 24 Hours
course uses (Variante 24h-Rennen), which lays the 24 Hours lap within 0.15% of its published length. Inje's two short
laps use the map's own links, named "A 코스" and "B 코스" on it; the North lap reads 2.3% over its published length and
the South 1.7% under, but the two together less the full lap come to 38 m on the map against 44 m published, so the
split is where the circuit makes it and the difference is in how the halves were measured.

### Not made, and why

- **Monza's high-speed oval (4.25 km) and the 10 km road-and-oval circuit**: the curves' surface is a dish, 13.8 m
  across, steepening from 12% at the inner lane to 80% at the outer. The game's road leans across by one slope; laid that
  way the curves would not be the real ones. The 10 km circuit also passes under itself at the Serraglio. Both need a
  road cross-section the game does not have yet.
- **Silverstone's Bridge Grand Prix circuit (1997 to 2010)**: its Bridge section is no longer one road on the map.
- **The NLS layout (24.358 km)**: the map does not mark the motorcycle chicane it uses.
- **Layouts whose roads are gone or rebuilt** (the Südschleife, Spa's 14 km road circuit, Zandvoort before 2020,
  Imola's and Interlagos's old layouts): not on the map as they were.
- Spa, Imola, Bathurst, Interlagos, Monaco, Zandvoort, Lydden and Lohéac have one raced layout each, already in the game;
  the Nordschleife and the 24 Hours course were there too.

## Tests

- **What lies over the road** (`harness/ovl79.js`): the stage's triangles near the road put in a 2 m grid, then looked
  up straight down at seven places across the road every 2 m of a lap; anything 5 cm to 2.5 m over the surface counts.
  Round 79: none on any course (the 16 circuits and the 14 layouts).
- **Every course as before** (`harness/rwhash79.js`): each of the game's courses laid out, its points, pit lanes' points
  and solids hashed on round 78's and round 79's builds. The same, but Monza (its new lap) and Imola's solids (the pit
  wall stands' garages gone).
- **Seeded stages**: 890ffbd78ac8 (air on) and fa8afef7b331 (off), as round 78. Cars and builds: 7ea1625c493d.
