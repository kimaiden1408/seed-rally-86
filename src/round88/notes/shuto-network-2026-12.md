# The whole Shuto network (rounds 86–88, December 2026)

**Status: live since 11 December 2026**, with rounds 89 and 90: the artifact as version `1796998917-50f5` (build
D90A) and the website (build DEDF, commit `5deee1f`, on GitHub Pages and the race server on Render).
- **Artifact:** all 417 of the build's files match by hash. Its photographs are 1280 px (the website's are 1536 px), so
  the artifact stays within its 256 MiB (236 MiB, 479 files).
- **Website:** fetched back and compared with the repository by hash (`src/round90/results/fetchback90.txt`):
  - from GitHub Pages: the page, `real/shuto_net.json`, the land's 173 files and all 172 photographs;
  - from Render: the page, its compressed copies and a sample of the land and photographs.
- **The race server** now sends `real/w86/` and `real/w88/` too, so the page it serves has the land and photographs.
  Tested before the push: every file sent identical, and a Shuto course driven in a browser from it with its squares
  photographed.

Requests:
- 10 Dec 08:05 KST: "Implement full Japan highway routes connected and implement accurately which allow players to drive
  wherever they want to go while maintaining the normal paths to record times."
- 10 Dec 15:04 KST (round 87): "Roads are blocking each other and Japan highway stages and roads are undrivable. Inspect
  whole real Japan Shuto highway and implement it 1:1 accurately. Use all affordable data to create complete Shuto
  Expressway."
- 10 Dec 21:47 KST (round 88a): "Roads, junctions and other models which aren't the main path are simplified and low
  quality even if player leaves the main course path."
- 10 Dec 23:18 KST (round 88b): "Fix and Improve overall Shuto expressway to match real life counterpart using
  photogrammetry, LIDAR or other many every data possible. Next, implement night city with lights. Finally optimization
  that makes whole Shuto expressway to drive like other stages with high performance."

Scope agreed: the whole Shuto Expressway round Tokyo and Yokohama, every junction and ramp open, loaded in squares as the
car drives. Times still count on the existing courses.

## What the player gets

- **Where:** the four Shuto courses (C1 outer, C1 inner, the bay loop, the Wangan), driven alone.
- **The network:** 2,426 roads, every carriageway, slip road, junction connector and toll barrier. Each is drawn and
  driven.
- **The land along it:** GSI buildings, streets, railways, water and ground, with the real aerial photograph on the
  ground and real roof colours (round 88b).
- **Timing:** the course is still the timed road.
  - Leaving it by a slip road voids the run after 0.35 s. The clock then shows "untimed" and the network road's name
    shows under it (for example "4 · 首都高速4号新宿線"). The map shows the network round the car, with an arrow to the
    course's start.
  - Crossing the course's start line again, going its way, starts a new timed run at speed (a rolling start). Its times
    are kept on a board of their own, apart from standing starts.
- **Resets:** a reset off the course puts the car in the middle of the nearest network road.
- **Menu option:** Real roads → Network → "The whole Shuto open" (on by default). Turn it off to drive the course
  alone, with its slip roads closed at their noses as in round 85.
- **Other modes:** races with friends, rallies and rallycross keep round 85's closed slip roads.

## Round 88b: real data, the city at night, performance

**Real-world data**
- **Aerial photographs on the ground:** GSI seamless orthophotos (シームレス空中写真, aerial photogrammetry), about
  1.6 m a pixel in the game. 11,681 GSI tiles were cut to the land's 1,029 squares of 800 m. They ship as 172 bundle
  pictures (three by three squares each, 76 MB), because an artifact holds at most 512 files. Each bundle is one texture.
- **Roof colours:** each of the 858,422 buildings takes the median colour of the photograph inside its outline, with
  the haze taken off. Tall buildings keep part of their own colour, since they lean in the photographs.
- **Heights mended:** round 87's data still had 70 roads with a drivable stretch steeper than 12 % (31 carriageways,
  worst 115 %), from decks pulled to the wrong surveyed deck. Spikes are set back on the line and steep stretches eased.
  Points where another road's deck meets at the same height are held, and roads near each other must move alike, so no
  step opens at a junction. 117 roads changed. Steep roads 70 → 31 (carriageways 31 → 8); worst drivable grade 115 % → 24 %.
- **PLATEAU** bridge models were checked for piers and barriers; too few matched to use.
- **Credits:** GSI and PLATEAU are now in the game's credits list.

**Night city**
- Windows lit by a share per building style (offices cool white, homes warm, shop fronts).
- Street lamps every 30 m along the land's streets, their light lying along the street.
- Red aviation lights on buildings of 60 m and more, blinking.
- Expressway: light pools under every lamp, tunnels lit all along, toll canopies and gantry boards lit. The courses' own
  highway lamps light their road too.
- Sky: a warm city glow at the horizon over Tokyo, few stars.

**Performance**
- Small detail (delineators, girders, lamp details, tunnel fittings, cushions, closures, small houses) drawn near the
  car only.
- One structure material instead of three; one board atlas per tile instead of a texture per board.
- Shadows only from structures within about 500 m.
- Squares built in small pieces within 5 ms a frame; shaders prepared when the network loads, so none compile while
  driving.
- Measured in the workspace (software rendering, relative only):
  - Route 3 view: 270k → 213k triangles, 65 → 54 draw calls (other stages: 246k–501k, 68–113).
  - C1 drive at 144 km/h: worst frame's network work 45.8 → 15.5 ms; frames over 16 ms 2 → 0.

**Checks**
- Full laps on C1 outer and the Wangan, both lanes, network on and off: 8 of 8, no strikes.
- 26 network drives: 19 run through (17 in round 88a); the 7 stops are the same as before the mend.
- Junction drives from the course: unchanged. Bay loop, C1 inner and Akagi load with no errors.
- As published (round 90): C1 inner from the artifact's files offline, the network built and its photographs loaded
  at 1280 px; from the race server's files, its squares built with their 1536 px photographs; no errors either way.

## Round 88a: drawn as the course is

Before this round the network was drawn as placeholders: flat grey roads, flat-coloured parapets and decks, no lamps or
signs, plain tunnels, and buildings as untextured prisms. Now:

**Roads**
- The course's own asphalt: its texture, its relief on high, and the day's layers (wet, dirt) as the course's side
  roads carry them.
- The course's paint: edge lines, broken lane lines (solid yellow in tunnels), and thick lines beside added lanes.

**Viaducts**
- A concrete parapet in a safety shape, weathered and streaked, with delineators every 20 m.
- The deck's fascia and underside, and girders: steel plate girders with cross frames on most routes, a concrete box
  on others.
- Piers every 32 m: T-headed columns, or portal frames where the deck is wide or a road runs under it.
- Lamps every 40 m, glowing after dark.

**Tunnels**
- Walkways, wall panels, the roof, and unbroken lamp lines.
- Hydrants every 50 m and exit signs every 200 m.
- Portal head walls. Where a tube rises out of the land, its outside is a concrete box.

**Junctions**
- 302 gantries before the diverges. Each carries Japanese green boards for every way on: the route straight on, the
  route a junction leads to, or the exit's name with 出口.
- Gores are hatched; crash cushions are yellow drums.

**Toll plazas**
- A canopy with ETC boards over each lane, booths, and islands.
- The islands are solid. There is one between each two of the road's lanes; on a single-lane ramp the booth stands in
  the shoulder.

**Land**
- Buildings have the course's window styles, Tokyo colours, pitched roofs on small houses and plant rooms on blocks.
- The ground has the land's grain. Streets use the course's asphalt and have lines; railways have ballast and rails.
- The land and streets no longer stand over network roads at grade.

**Also changed**
- **Course side streets:** the map's other roads beside every real-road course now have an asphalt grain.
- **Chase camera:** it stays in a network tunnel or cutting instead of being lifted out by the land above.
- **Lower settings:** lighter detail.

## Round 87: made drivable

Round 86's tests drove the courses' centre lines and missed walls in the lanes. Checked lane by lane, the network's
parapets stood inside the courses' lanes (C1 outer: 210 of 690 stretches of 20 m), and across the network 4,522 stretches
had another road's parapet in a lane.

Causes:
- opposite carriageways drawn too close;
- parapets kept between roads joining the same way;
- stacked ramps at wrong heights;
- the network's copy of a course off the course's height;
- holes where a held slip road's covering deck had been trimmed.

Fixes:
- **Network (`tools/resolve87.js`):**
  - side-by-side cuts before and after the heights;
  - uncovered held stretches opened;
  - crossings stacked 5.6 m apart;
  - roads that meet made one surface only where they meet;
  - every parapet piece opened wherever another road's lane comes within a tyre's reach of it.
- **Where the network meets a course** (runtime, `W86.build`, run twice):
  - the copy is left out whatever its height;
  - slip roads joining level (or within 40 m of their nose) are set to the course's height, with no parapets on its road;
  - other roads are cut back past the course's road and lanes, or kept clear in height where they pass under or over
    it;
  - closures and cushions are kept out of lanes;
  - on the course's road, a network road within 0.35 m of it counts as the course's.
- **Round 85 bug (fixed now in the live game too):** a slip road's closure stood across C1 outer's own left lane by
  Shiodome (with friends, in rallies, network off). Closures now stand clear of the course or are left out.

Results (C1 outer / C1 inner / bay loop / Wangan):
- Network parapets in a course lane: 210 / 195 / 129 / 18 → 0 / 0 / 0 / 0.
- Low decks over a lane: 0. Steps left: 3 / 4 / 0 / 0, all 0.12 m or less.
- Full laps with the game's physics at 90 km/h, both lanes, network on and off: 16 of 16 complete, no strikes.
- Whole network:

  | check | before | after |
  |---|---|---|
  | parapets in a lane | 4,522 | 15 |
  | holes | 285 | 0 |
  | low decks | 735 | 128 |
  | steps (most about 0.1 m) | 551 | 484 |
  | stretches over 15 % | 91 | 86 |

## How it was built (round 86)

- **Network from the map** (`tools/shuto86_net.py`). One height solution covers all of it, using:
  - the game's own solver;
  - GSI ground heights;
  - 134,649 PLATEAU deck points;
  - the four Shuto packs' decks.
- **Junctions** (`tools/world86.js`):
  - built as round 85 does (main road widened to the nose, slip road held level to it);
  - heights agreed at nodes;
  - the network's ends closed to the street;
  - toll barriers and names added.
- **Course solids in the way:** houses, piers, tunnel portal faces, map walls, posts and crowd barriers standing in a
  network road or junction lane are removed. They are cut down under a road over them, or lifted over a tunnel under
  them.

## Limits

- **Dense junctions:** some still have conflicting heights where the map stacks ramps on top of each other; 31 roads
  keep a stretch over 12 % where all of a junction's roads share a wrong height (the Sangenjaya exit on Route 3 is one).
  Problems cluster at:
  - Bijogi (Route 5 and the Saitama Ōmiya line)
  - Hakozaki
  - Ohashi
  - Daikoku
  - Kawasaki-Ukishima
  - Hamazakibashi
  - Takebashi
  - Route 6 (Misato)
- **Beside a course:** network roads cut back there are narrower, and their lane lines follow the map's line.
- **Exits** to the street end at a closure.
- **Missing data:** no sound barriers (the data has none). Unmeasured decks clear the ground by a fixed 6.7 m.
  Building heights are estimated.
- **Photographs:** about 1.6 m a pixel, soft close up (in the artifact, 1280 px to a bundle, about 1.9 m a pixel);
  tall buildings' roofs partly their own colour.
- **Night:** lit windows are a pattern, not real occupancy; no traffic.
- **Street bridges:** the course's own street bridges are still plain.
- **Frame rates** on a real GPU were not measured (the workspace has none).

## Builds and files

- Test page: `./t87.sh` → `work/art87t/index.html`.
- Artifact folder: `./build88.sh` → `work/art88/`:
  - `index.html` 7,370,673 bytes;
  - `real/shuto_net.json` 880 KB gzipped (heights mended, `tools/grade88.py`);
  - 173 land files with roof colours (`tools/roof88.py`), 25 MB;
  - `real/w88/`: 172 bundle photographs (`tools/photo88.py`, `tools/pack88.py`), 76 MB.
- As published (round 90):
  - **artifact:** `./build90.sh` → `work/art90/`, the same network and land files; the photographs made 1280 px
    (`tools/w88small90.py`, 57 MB); 479 files in all;
  - **website:** `real/shuto_net.json` and `real/w86/` as the artifact's (gzipped; the page reads either), `real/w88/`
    as round 88 made them (1536 px); `server.js` sends `real/w86/` and `real/w88/`, tested with `harness/srv90.js`.
- Patch: `patches/r86.py` (64 replacements) and `patches/w86world.js`.
- Network: `tools/resolve87.js` run on round 86's network (`tools/world86.js` output), then `tools/grade88.py`.
- Checks: `tools/audit87.js`, `tools/holes87.js`, `tools/plot87.py`.
- Probes (`harness/w86probe.js`):
  - `work/r87/probe/`: `shot.js` (pictures), `courseaudit3.js`, `lapdrive.js`, `drives.js`, `cjall.js`,
    `exportnet.js`, `whathit.js`;
  - `work/r88/`: `perf.js`, `drive.js` (frame timing), `grades.js`, `photocount.js`, `tiletime.js`, `ray.js`.
- Notes: `notes/r86-analysis.md`, `notes/r87-analysis.md`, `notes/r88-analysis.md`, `notes/r88b-analysis.md`.
- In the website's repository: `src/round86/` to `src/round88/`.
