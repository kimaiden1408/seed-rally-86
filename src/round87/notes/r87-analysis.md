# Round 87: the Shuto network made drivable (10 Dec 2026)

Request (15:04 KST): "Roads are blocking each other and Japan highway stages and roads are undrivable. Inspect whole real
Japan Shuto highway and implement it 1:1 accurately. Use all affordable data to create complete Shuto Expressway."

Status: on the private test copy only (artifact `9d26e3e1…`, version `1796903892-08c8`, build D87A). Not live.

## What was wrong (round 86, as tested)

Round 86's tests drove the courses' centre lines, so they missed walls standing in the lanes. Checked lane by lane
(every 2 m along, every 0.5 m across), the network's parapets stood inside the courses' lanes on 20 m stretches: C1
outer 210 of 690, C1 inner 195, bay loop 129, Wangan 18. Over the whole network (873 km of carriageway), 4,522
stretches had another road's parapet in a lane, 735 had a deck too low over the lane and 551 had a kerb-high step.

Causes:
- the map draws opposite carriageways closer than they are wide;
- roads joining the same way kept their parapets between them at junctions;
- stacked ramps were solved at the wrong heights;
- the network's copy of a course sometimes sat metres off the course's own height, so it was not recognised as the copy;
- held stretches (a slip road under its main road's widened deck) were left as holes where the deck had been trimmed.

## What changed

Network (`tools/resolve87.js`, run on round 86's network; about 60 s):
1. Side by side: roads running together and only overlapping at their edges are cut back to their share, keeping 0.8 m
   for both parapets; the cut side's width is carried out on the other side. Run again after the heights for roads left
   at different levels.
2. Held stretches that no deck covers are opened and driven as their own road (before the heights, so they join their
   neighbours' surfaces).
3. Heights: one weighted least-squares solve (conjugate gradients). Nodes meet; roads that meet are one surface where they
   meet (any angle within 30 m of the meeting point, running together within 150 m and 4.5 m); crossings are stacked
   5.6 m apart; grades within 8 % (main) and 9 % (links); the courses' own road heights held hardest.
4. Parapets: split every metre where the decision changes; then every parapet piece, as the game strikes it (including
   its 0.4 m carry-over into the next piece), is opened wherever another road's lane comes within a tyre's reach of it.

Runtime (`patches/w86world.js`, in `W86.build`, run twice):
- the course's copy is left out even when the solution put it off the course's height;
- a road joining the course level (a slip road at its nose; any held slip road within 40 m of its nose) keeps its road,
  loses its parapets on the course's road and lanes, and is set to the course's height and crossfall there (held there,
  eased back over 30 m);
- other roads along the course at a clashing height are cut back past the course's road and lanes (negative edges are
  allowed; the other way keeps a lane's width by carrying its far edge out up to 4 m);
- roads passing under or over the course along it are kept clear in height instead (tunnels 6.5 m under, decks 5 m over);
- closures that would stand in another road's lane move along their road (up to 40 m) or are left out; network crash
  cushions by the course's lanes are left out (the course has its own).
- Wheel surface: on the course's road or its junction lanes, a network road no more than 0.35 m over the course's surface
  counts as the course's (no kerb where they meet).

Page (`patches/r86.py`, now 54 replacements): `closes87` fixes a round 85 bug that also affects the live game: a slip
road's closure (used with friends, in rallies, and with the network off) stood across C1 outer's own left lane by
Shiodome, where the map's line of the slip road still lay on the course. Closures now move along the slip road until
every barrier is clear of the course's road and lanes, or are left out.

## Results

| check | round 86 | round 87 |
|---|---|---|
| network parapet in a course lane (20 m stretches) | 210 / 195 / 129 / 18 | 0 / 0 / 0 / 0 |
| deck too low over a course lane | – | 0 / 0 / 0 / 0 |
| step on a course lane (all ≤ 0.12 m) | – | 3 / 4 / 0 / 0 |
| full laps, both lanes, network on and off (game physics, 90 km/h) | – | 16 of 16, no strikes |
| network: parapet in a lane | 4,522 | 15 |
| network: holes (held stretch with nothing over it) | 285 | 0 |
| network: deck too low over a lane | 735 | 128 |
| network: step 0.08–0.7 m (most about 0.1 m) | 551 | 484 |
| network: stretch steeper than 15 % | 91 | 86 |

Courses listed as C1 outer / C1 inner / bay loop / Wangan.

Network drives (game physics, 26 routes, 3–11 km at 80–90 km/h): 14 run through. The rest stop in dense junctions, where
heights or tight geometry still clash. The network audit's remaining problems cluster at Bijogi (Route 5 and the Saitama
Ōmiya line), Hakozaki, Ohashi, Daikoku, Kawasaki-Ukishima, Hamazakibashi and Takebashi, and on Route 6 (Misato line).

Junction drives from a course onto its slip roads (true diverges only): C1 outer 4 of 10 and C1 inner 2 of 6 run through
clean. Most of the others end at the closure where the slip road leaves the expressway for the street (by design) or
are the test car cutting across the gore's cushion; a few strike walls further along the slip road.

## Known limits

- The dense junctions above still have conflicting heights (stacked ramps the map draws on top of each other).
- Network roads cut back beside a course are narrower there (one lane at worst) and their lane lines follow the map's line.
- Exits to the street end at a closure.

## Tools and probes

- `tools/resolve87.js` (env `SJ`, `MDY`), `tools/audit87.js` (network audit; reads the plain export too; `DBGSPOT=id,x,z`),
  `tools/holes87.js`, `tools/plot87.py` (env `COURSE=` overlays a course), `tools/gsimw87.py`.
- `work/r87/probe/`: `courseaudit3.js` (lanes of a course: walls, steps, lows), `spotinfo.js`, `roadvs.js`, `oncourse.js`,
  `exportnet.js` (the stage's network for audit87), `lapdrive.js` (full laps; `window._lats`), `drives.js` (network
  drives), `cjall.js` (every true diverge), `whathit.js`.
- Builds: `./t87.sh` → `work/art87t` (test page), `./build87.sh` → `work/art87` (index.html and real/shuto_net.json are
  the files changed since round 86).
