# Round 88b (10–11 Dec 2026): the Shuto network from real data, the city at night, performance

Request (10 Dec 23:18 KST): "Fix and Improve overall Shuto expressway to match real life counterpart using
photogrammetry, LIDAR or other many every data possible. Next, implement night city with lights. Finally optimization
that makes whole Shuto expressway to drive like other stages with high performance."

Published to the private test copy only (artifact 9d26e3e1…, version 1796962930-6c06, build D88A). Live artifact and
website wait for "publish".

## 1. Real-world data

- **Aerial photographs on the ground.** GSI seamless orthophotos (シームレス空中写真, made by aerial photogrammetry), z17,
  about 1 m a pixel: 11,681 tiles (198 MB, cached in work/r88/photo/tiles) cut to the land's 1,029 squares of 800 m at
  512 px (tools/photo88.py), then put together three by three as the land is bundled: 172 pictures of 1536 px, 76 MB
  (tools/pack88.py, real/w88/b_A_B.jpg). An artifact holds at most 512 files, so single photos per square could not be
  published. One texture and one material per bundle, kept while any of its squares is loaded. The ground's colour is
  darkened (0xa4a29c) to sit with the lit colours. Checked from 330 m up: the photo's Route 3 lies under the modelled
  viaduct.
- **Roof colours from the photographs.** Each of the 858,422 land buildings takes the median colour of the photo pixels
  inside its outline, eroded one pixel (tools/roof88.py → bundle field `q.rc`). At runtime the haze is taken off: light
  and dark are spread 1.4 times about the land's own roof brightness (houses: photo mean 0.585 → 0.38; blocks: 0.63 →
  0.50), colour ×1.4, at most 0.85. Tall buildings lean in the photographs, so their own colour is kept in part (65 %
  photo for 15–40 m, 35 % over 40 m).
- **Heights mended** (tools/grade88.py → work/r88/world/shuto_net.json). Round 87's network still had 70 roads with a
  drivable stretch steeper than 12 % (31 of them carriageways, worst 115 %): decks pulled to the wrong surveyed deck. Each
  road: points more than 0.5 m off the median of its points within 15 m set on the line between good points; stretches
  over 10 % (carriageway) or 15 % (slip road) eased over the shortest stretch that brings them under 80 % of the limit.
  Held as they were: road ends, stretches left out, and points where another road's deck is at the same height (0.4 m).
  Then, where two nearby roads (deck within reach, within 1.5 m) would move more than 0.3 m apart, both are held and the
  whole mend is done again (3 rounds). Without that last step the mend put a step between a main line and its slip road
  in two drives (K1, S1) — caught by the drive tests.
  - Result: 117 roads changed. Drivable stretches over 12 %: 70 → 31 roads (carriageways 31 → 8). Worst drivable grade
    at runtime 115 % → 24 %. No two roads at a junction moved apart.
- **PLATEAU** bridge models were checked for piers and barriers (tools/plateau88_parts.py, _match.py: 4,673 piers,
  37,119 walls): only 133 piers matched the network, and the "walls" are mostly deck sides. Not used.
- **Credits** added to the game's credits list: GSI (aerial photographs processed, vector map, heights) and PLATEAU
  (MLIT, CC BY 4.0).

## 2. The city at night

- **Windows:** lit by a share per building style (offices cool white, homes warm), shop fronts on ground floors; dimmed
  after the first tuning (pure white before).
- **Streets:** lamps every 30 m along the land's streets (both sides where 12 m wide or more), glowing 7 m up; their
  light lies along the street in pieces cut halfway between lamps, on the street's own rise and fall (before: oval
  blobs 20 m long, floating or sunk on slopes).
- **Tall buildings:** red aviation lights, blinking (60 m and up; two corners too from 120 m).
- **Expressway:** a pool of light under every lamp (16 m either way, the road's width), tunnels lit all along (walls
  glow), toll canopies, gantry boards lit; the courses' own highway lamps have pools too.
- **Sky:** over the network's Tokyo, a warm glow at the horizon, a greyed zenith and few stars; the far city fades into
  the warm haze.

## 3. Performance

- Detail drawn near only (draw range switched, nothing rebuilt): delineators, girders, lamp details, tunnel fittings,
  cushions, closures; the land's small houses.
- One structure material (concrete, steel, tunnel) instead of three; one board atlas per tile instead of a texture per
  gantry board.
- Shadows cast only by structures within 300 m (+ half a tile).
- Squares built in smaller pieces: after each run, feature and mesh of a tile; each row of a land square's heights and
  ground, every 20 buildings, each street, railway and water; the land builds pieces until the frame's 5 ms are spent.
- Every material's program made when the network comes on (incl. night lights, photographs, boards): no shader
  compiles while driving (checked over a C1 drive).
- Numbers (SwiftShader in this workspace — no GPU; relative only):
  - Route 3 view, four headings: 270k → 213k triangles, 65 → 54 draw calls. Other stages at a point: Aqualine 466k/68,
    Akagi 501k/99, Bathurst 246k/113.
  - 12 s drive on C1 outer at 144 km/h: worst frame's network work 45.8 → 15.5 ms; frames over 16 ms 2 → 0; render p95
    13.2 → 10.8 ms; triangles at the end 787k → 730k, calls 178 → 162.

## Checks

- Full laps (C1 outer, Wangan; both lanes; network on and off): 8 of 8, no strikes.
- 26 network drives: 19 run through (round 88a: 17). The same 7 stop as before the mend.
- Junction drives from the course: C1 outer 4 of 10, C1 inner 2 of 6 (unchanged).
- Bay loop, C1 inner and Akagi build and draw with no script errors; low setting drawn.
- Pictures: work/r88/round88b_sheet.jpg (day high, photo alone, night high, night car, night tunnel, night gantry).

## Limits

- Photographs are about 1.6 m a pixel: the ground is soft close up. Tall buildings' roofs are partly their own colour.
- 31 roads still have a stretch over 12 %, where all the roads of a junction share the wrong height (mending one would
  step it off the others). The Sangenjaya exit drive (Route 3) still stops at its start for this reason.
- Lit windows are a pattern, not real occupancy. No traffic.
- Frame rates on a real GPU were not measured here.

## Files

- Runtime: patches/w86world.js (W88P/w88Photo/w88Drop, W88RC, w88Warm, w86Lamps pools, land street light, aviation
  lights, finer yields), patches/r86.py (night88, sky88, credits88).
- Tools: tools/photo88.py, tools/pack88.py, tools/roof88.py, tools/grade88.py.
- Probes: work/r88/perf.js, drive.js, split.js, photocount.js, shot_ground.js, grades.js, wallsat.js, prof.js,
  landprof.js; work/r87/probe/shot.js now waits for the land.
- Builds: ./t87.sh (test page), ./build88.sh → work/art88 (index.html, real/shuto_net.json, real/w86/*.json with roof
  colours, real/w88/*.jpg).
