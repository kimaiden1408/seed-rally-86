# Round 86 analysis (the whole Shuto network)

Request (2026-12-10): every Japanese expressway route connected, drivable wherever the player goes, while the courses
keep their timed runs. Scope agreed: the whole Shuto Expressway (Tokyo and Yokohama), every junction and ramp open,
loaded in squares round the car; course runs timed as before, voided when the car leaves the course, a rolling start when
it crosses the start line again going the course's way. Races with friends, rallies and rallycross keep round 85's closed
slip roads. Not on the website yet: test copy only (artifact 9d26e3e1…, version 1796881409-e569).

## Build

- Network: `tools/ovp86.py` (Overpass via the maps.mail.ru mirror) → `tools/shuto86_net.py` (2426 ways, 446 ends) →
  `tools/dem86_fetch.py` + `tools/dem86.js` (GSI dem5a/dem/dem z12) → `tools/plateau86_decks.py` (134,649 deck points) →
  `node tools/solve86.js` (the game's rw84Solve over the network, 3 s) → `node tools/world86.js` (junction planning,
  widening, holds, node agreement, crossing lifts, a final drivable-grade pass, parapets, closures, tolls, names;
  3.75 MB raw → `work/r86/world/shuto_net.json`).
- Land: `tools/gsivt86_fetch.py` (1790 GSI vector tiles) → `tools/scene86.py` (1029 squares, 858k buildings) →
  `tools/ground86.py` (51×51 ground heights per square) → 172 bundles of 3×3 squares in `work/r86/world/w86/`.
- Page: `patches/r86.py` (52 replacements; `w86world.js` inserted before round 84's highway block). Test page:
  `./t86.sh` → `work/art86t/index.html`. Artifact folder: `./build86.sh` → `work/art86/` (index.html, round 85's packs,
  real/shuto_net.json and real/w86/*.json, all gzipped as the page reads them).

## How it works at run time (W86)

- `W86.prep(K)` in rwStageOf marks the pack's net roads that the network draws (`_w86`), so the course's scenery leaves
  them out. `W86.build(T)` now runs in rwUseStage before the stage is drawn (and again, a no-op, at startRun):
  network into the course frame; slip roads the course's junctions hold (clip85/hold85) start at the course's nose at
  the course's level, and the network eases on from their far ends into the roads they meet (seeds); the network's copy
  of the course left out (SUP); held stretches next to the course with no deck over them opened; grids for surfaces and
  parapets; cushions at their own junction's level; closures, tolls, gores.
- `W86.clear(T)` (before and after the stage is drawn): the course's own solids standing in a network road or in a
  junction lane (x85) - house walls, piers of bridges over the course and of its own viaducts, tunnel portal faces, the
  map's walls, posts, crowd barriers, hedges - left out at the road's level (and not drawn: houses, map walls, piers),
  cut down under a road over them, lifted over a road in a tunnel under them. A junction's own nose cushion stays.
- Physics hooks: surfaceY (network surface by height; a car set down with no height lands on the course, not a deck
  over it), barrierAt (+ network parapets), edgeAt (no stage edge out on the network), course barrier opened at each
  junction nose.
- Run: void after 0.35 s off the course; HUD "untimed" (both the full and the per-frame time), the network road's name
  under the clock, local network map with an arrow to the start; rolling start on crossing the start line going the
  course's way, kept under runKey + '~roll'; reset puts the car on the nearest network road.

## Fixes found while testing (each worth keeping)

- Round 85 bug, both modes: a real course's rails (rl/rr) are laid after rw85Widths ran, so a rail or a kerb's stone
  parapet stood across each junction lane; now moved out to the lane's outer edge (b85), as round 85 meant.
- Round 85 bug, both modes: piers of bridges over the course were placed from the course's width without its junction
  lanes - one stood in a deceleration lane (Bay course); rwOver now records the width with the lanes (rw86X).
- solve86: a deck held at one end and measured at a few points was extrapolated by the smoother to its free end -
  Route 3 by Takagicho climbed to 172 m. Every free point is now drawn lightly (0.02) to its bound. Highest deck over
  ground is now 52 m (Wangan bridges, measured).
- world86: after holds, node agreement and crossing lifts, 1034 stretches were steeper than 12 %; a last grade pass
  (10 %, pins at ends, shared nodes and held stretches) leaves 401, 111 of them with a step over 1 m (junctions whose map
  topology contradicts itself: a slip road meeting roads at two levels 3 m apart).
- Held slip road ends: a slip road held to the course's level ended 10 m below the road it joins (Route 4 at the C1
  tunnel mouth); the hold's change is now eased on into the next roads.
- Crash cushions were placed on the highest deck at their point; now at their own junction's level.

## Tests (harness/w86probe.js; probes in work/r86/probe)

- cj.js (course → slip road → network, then a rolling start): C1 outer 7 of 7 junctions drive through and void
  correctly; rolling start works in all. C1 inner, Bay, Wangan: the true diverges tested drive through; failures left
  are the probe picking a road that only runs beside the course.
- drives.js (18 drives over the network): 13 finish; stops at K1/K2 tunnel portal (rim strike), C2 (-2715, -5087),
  Route 1 beside the C1 at Edobashi (held stretch 0.45 m under the deck it joins), K5, K7, Route 11 - local geometry.
- Other courses (akagi, monza) and the Shuto course with the network option off load as before (closures present).

## Known limits

- Streets were not fetched (the mirror gave none), so decks clear the ground by 6.7 m wherever no deck was measured.
- Land building heights are estimated from GSI building kinds; some water polygons show as pale patches by the roads.
- Network/course height differences of several metres exist in places (the network solved alone, the packs earlier);
  eased at the joins.
- Past a point-to-point course's end the network's continuation is not checked.
