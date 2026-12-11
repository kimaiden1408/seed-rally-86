# Round 89 — the Earth: free roam over the whole Earth at 1:1

Request (11 Dec 13:29 KST): "Analyze how Beamng Earth generates the whole earth 1:1 with detailed models and road
networks accurately which makes player drive everywhere without dozens of loading. Implement Beamng Earth level of
entire Earth driving with 1:1 accuracy." The player's choices: a new Earth free-roam mode (courses stay as they are);
the picture from space Sentinel-2 cloudless 2016 (CC BY 4.0).

## How BeamNG.Earth does it (read from its repository, v1.11.3-beta)

- The game's Lua cannot reach the internet, so a companion server (Python with Rust kernels) fetches, builds, caches (up
  to 20 GB) and streams tiles to the game over localhost.
- An anchor frame (ENU) with a floating-origin rebase every 8-10 km.
- Data in Web Mercator zoom-14 cells: roads, connectors, buildings, places from Overture's PMTiles (one HTTP range per
  cell); heights from Mapterhorn (lidar where a country has it), AWS Terrain Tiles, Copernicus at the poles; imagery
  from national orthophotos, NAIP or Sentinel-2.
- One physics terrain block (1 km at 1 m) round the car, visible quadtree tiles to the horizon by screen-space error, a
  parent kept until its children are in.
- Roads as ribbons on 256 m road tiles within 640 m; the centreline smoothed (σ 12 m), a flat core, the land blended at
  1 in 2; bridges from Overture's level ranges, decks interpolated between abutments, 6.5 m clearance; a carriageway and
  junction solver (QP); buildings predicted from class and footprint; trees from canopy-height peaks.
- Everything time-sliced at 2-4 ms a frame and prefetched along the heading.

## What Seed Rally 86 does (round 89)

The same plan in the browser, with no server of our own: the page fetches straight from the open data's own hosts.

- **Worker** (`patches/e89w.js`, in the page as `<script type="text/plain" id="sr86earthw">`):
  - PMTiles v3 read by ranges (header, leaf directories cached), MVT decoded; Overture release 2026-11-18.0
    (transportation, buildings at z14; base at z13).
  - Terrarium heights from Mapterhorn (512 px WebP), AWS Terrain Tiles (four 256 px PNGs) if Mapterhorn fails; a tile
    beyond a country's lidar made once from its parent.
  - Roads: drivable classes with widths by class (Japan's narrower), `width_rules` where given; surface from
    `road_surface`; one-way from `access_restrictions`; bridges and tunnels from `road_flags` ranges mapped along the
    whole segment by its connectors' fractions (a least-squares fit of length and start).
  - Heights: at grade, the land smoothed over ~10 m (a blurred raster per square); at a junction, the smoothed land
    itself (the same for every road meeting there), eased back to each road's flat cross-section over 12 m.
  - Structures: a bridge or tunnel run joined with the runs it meets at its connectors is one structure; its abutments
    and portals hold the road's height there; between them it runs straight from the nearest end to the next (two
    nearest ends by graph distance); a bridge keeps 5.8 m over a road at grade under it (1.6 m elsewhere, 6.3 m more a
    level), sagging no more than 1.5 %; a tunnel lies 7.5 m under the land where it can; neither climbs or falls from an
    end faster than 6 % (shortest paths from every end at once).
  - Meshes: road ribbons (edges and crown, mitred), clipped to the square, corners shared; junction discs; paint (a
    broken centre line, edge lines, lane lines on wide one-way roads); bridges (fascia, parapets that open where another
    road runs on, underside, piers every 32 m clear of the roads under them); tunnels (walls, a gabled roof, lamps,
    portal faces); buildings (Overture's parts where they have them, walls with the game's window styles lit after dark,
    flat roofs, heights from `height`, `num_floors` or the class); water (the sea at nought, a lake flat over its shore's
    low, a river on the land's model); trees (OSM's single trees and rows, woods and forests, ESA WorldCover's forest);
    street lamps in towns. Each square's meshes in 4 × 4 chunks.
  - Land: a quadtree node of 64 cells at zoom 17 (about 3-4 m, the physics' land), 32 cells coarser; graded to the roads
    near the car (flat to a road's height a little past its edge, then never further from it than 1 in 2 - each road by
    its nearest stretch, the nearest road last); a lake's or the sea's bed lowered; holes over a tunnel's mouth; skirts.
  - The land's morph (as CDLOD): every vertex also carries its parent node's surface there (the parent's heights, graded
    as the parent would be, kept a while for its four children) and D, the camera's distance at which the parent takes
    the node's place; the land's shader eases the vertex onto the parent's surface over the last fifth of D. Where a node
    meets a coarser one the two are one surface, not a step for the skirts to show (before: pale cliff faces across
    mountainsides, tens of metres high).
  - Physics' data: each square's road triangles and walls in 8 m cells (compressed rows), its water triangles.
- **Page** (`patches/e89earth.js`: `EARTH`, `E89UI`):
  - The anchor frame set again under the car every 2.5 km (the car where it is, the rest scaled about it by the new
    cosine - a part in a few thousand), so the frame is 1:1 wherever the car goes.
  - The quadtree from zoom-8 roots to the horizon (32 km on high), split by distance, a node shown only when all four
    children are in. Each zoom's split K(z): the level's (a fifth less below zoom 14) but at least half K(z + 1) + 0.72, so
    no node is ever shown beside one two zooms coarser (the morph meets only the next zoom's). Builds in the order of
    distance over size (as near as each looks): the coarse land round the camera whole before the finer. The finest
    nodes round the car and where it will be in 3 s asked for first; squares of roads and buildings within 1.5 km of the
    car and of where it will be; results made into meshes a few milliseconds a frame.
  - Physics: the highest road triangle no more than 0.7 m over a wheel, else the land (the land wins over a road only
    where it is the finest, graded land and stands 15 cm over it); walls of buildings, parapets, tunnels and piers, trees'
    trunks; the water's face for wading and drowning.
  - Hooks (`patches/r89.py`): surfaceY, groundY, groundAt, locate (always far off a course), stripAt, barrierAt,
    edgeAt (none), the car's surface and water, the wheels' surface, the chase camera's ground (not lifted in a tunnel),
    updateRun's tick, startRun (on the road found, untimed, no countdown), buildStage (the Earth's stage built its own
    way), the HUD's map (the roads round the car), a reset (the nearest road), the fog and the far plane out to the
    horizon, the sky's dome beyond it, no painted far country.
  - The place picker: the world's map (OpenStreetMap tiles), a search by name (Nominatim), six places to start from.

## The artifact

An artifact's page cannot fetch from other hosts (its content security policy blocks fetch and remote images). So in
the Claude artifact the Earth is three places packed with the game (`real/e89/<id>.json`, every answer the map's
servers gave while the harness took the Earth over each place: tools/e89pack.py), each some kilometres round; the
whole Earth streams on the game's website.

- An artifact version holds at most 256 MiB in all (found by a refused publish: HTTP 422). The test copy holds 252 MiB
  with the packs: Tokyo 35.7 MB (two parts, recorded over a 3.6 km grid), the Alps 14.6 MB and the Col de Turini
  13.6 MB (each recorded from its start only, the land left to finish building). Heights at zoom 13 and coarser are
  packed at half size (256 px, each pixel the mean of four; the worker doubles them back) - the land they draw is a few
  hundred metres off and further, on grids no finer than their pixels: a third off each pack.
- Past a pack's edge: a square of roads the pack lacks fails (nothing there), and the edge is a wall along its side, a
  pale blue curtain drawn on the land there, a word as the car nears it (the whole Earth is on the website); a car put
  past it is put back on the nearest road. The land past it keeps the heights of the finest packed tile over it, and
  its picture the finest packed picture over it, stretched (not the flat land at nought before).
- What the worker asks that a pack lacks comes back as "not packed" (an error, as a network failure would), told apart
  from a tile packed as not there (404).

## Tests (harness/lib89.js: ranges answered from a cache; harness/e89probe.js)

- Gletsch (Swiss Alps), the Grimsel road: the car carried 2.5 km up the hairpins at 25 m/s - on the road every frame,
  no step in height over 0.35 m; driven 120 s by its own physics with an autopilot: 1.9 km, average 53 km/h, never off
  the road, no blows.
- Tokyo, Sangenjaya: started on the nearest road; the streets, buildings and the Shuto's Route 3 drawn.
- San Francisco, the Bay Bridge: carried 1.4 km along the deck.
- Ticks: p95 0.5-0.6 ms, the worst under 16 ms while squares come in.
- Rebase: carried with the frame set again every 350 m - on the road every frame, no step over 0.35 m. (The Grimsel's
  hairpins keep a 4 km drive within 2.5 km of its start.)
- The land's seams (the step between two shown nodes along their side, measured from the meshes as the shader morphs
  them, the Alps once every piece is built): median 0, 90 % under 5 m (before the morph: median 5 m, 90 % 69 m); near
  the camera, 90 % under 0.3 m. While the land was still coming in, the old order showed a zoom-8 root beside zoom-12
  nodes for over a minute (steps of 650 m); now every neighbour is one zoom apart.
- The packed places in the artifact (network off, no request refused): the Alps ready in 8-10 s, Turini 9-11 s, Tokyo
  15 s; after the land is all built, nothing asked that the Turini pack lacks, eight pictures and the edge's squares at
  the Alps. Driven at the Alps' edge at 72 km/h: stopped 1.9 m short of it; put 50 m past it: back on a road.
- A course (the Shuto's C1 outer): ran as before with the hooks in (checked before the morph and the packs' edges, which
  change only the Earth's own code).

## Limits

- Road segments whose bridge or tunnel ranges cannot be placed along them (fewer than two of their connectors in the
  square) are taken at grade.
- Bridge decks over wide water follow the rules above, not their true heights (the data have only levels).
- No traffic, signs, or rail drawn yet; the junctions are discs, not solved carriageways.
- Where the land's model includes buildings (outside lidar countries), the roads' smoothing evens it out only partly.
- Seams the morph leaves: near roads where a node's grading and its coarser neighbour's differ - across a square's edge
  (a road within the grading's reach of the edge but outside the other square's 26 m tile buffer), or at the 1.5 km
  reach, where one is graded and the other not - steps of up to some 20 m, 0.6 km off and further.
- The coarse land's grading is wide (flat to 0.85 of a cell past the road's edge, so 11-22 m at 0.4-3 km): a mountain
  road shows from afar as a shelf cut in the slope, wider than the real one.
