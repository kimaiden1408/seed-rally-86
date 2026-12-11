# The Earth's road parts, made and placed as BeamNG.Earth does (round 90, December 2026)

**Status: live since 11 December 2026**, with rounds 86 to 89: the artifact as version `1796998917-50f5` (build D90A)
and the website (build DEDF, commit `5deee1f`, on GitHub Pages and the race server on Render). Checks after publishing:
- **Artifact:** all 417 of the build's files match by hash.
- **Website:** the page and its files fetched back match the repository's (`src/round90/results/fetchback90.txt`).
- The test copy (`1796997848-6e03`) has the same files.

Request (11 Dec 19:14 KST): "Analyze BeamNG Earth github source which is opened, how the terrain, building, road and
every road components, props and other things are modeled, generated, placed and connected correctly. Then, implement
them accurately. Race Friends host should be possible to select a starting point on Earth map and race or cruise with
friends." Race Friends on the Earth: see `claude/earth-friends-2026-12.md`. The study of BeamNG.Earth's source (v1.11.3,
MIT licence, read only): `notes/r90-bne-study.md`.

## What is on the Earth's roads now

**Lines, by the country's own rules.** These are the rules the real-roads courses already use (`RW_RG`: France, Germany
and its neighbours, Italy, Britain, Ireland, the Nordics, the Americas, Korea, Japan, China, Taiwan, Australia, New
Zealand, southern Africa, Thailand, and left-hand traffic elsewhere).
- Each square's country comes from Overture's division areas (zoom 7). A packed place uses its own country (the Alps
  CH, Turini FR), with rough boxes as the last resort.
- Colours: yellow centre lines in the Americas, Korea, China and the Nordics; Japan's white centre line, yellow where
  passing is not allowed; New Zealand's yellow no-passing line beside the white.
- Patterns: dash and gap by country, in and out of towns; France's broken edge lines.
- Edge lines on main roads; lane lines on multi-lane roads; double lines where the country doubles them.
- Passing zones: on a two-way main road out of town, passing is allowed only where the road ahead can be seen far enough
  (MUTCD table 3B-1, at the class's usual speed). Sight is checked across bends and over crests. Where it is not allowed
  the line is solid, double or one-sided, with the warning line before it where the country has one.

**Junctions.**
- Arms are sorted by angle. Between neighbouring arms 15–150° apart there is a corner:
  - **in a town with sidewalks:** a curb return, its radius by the larger road (residential 5.5 m to trunk 8 m);
  - **in the country:** the asphalt rounded at 6 m, or 12 m where a main road meets, with the edge line along the arc;
  - **either way:** tried at full, half and quarter radius until it fits; tight angles kept within 9 m.
- The junction's asphalt is the main road's own texture running on through it. Before, each junction was a disc with a
  smeared look.
- **Control:**
  - **Signals** where the map has one near the junction. Where the map has none in the square, signals at town junctions
    where three or more arms are main roads.
  - **Signs elsewhere:** a lesser road's arm gets a stop sign (America, Japan, Korea, Taiwan, China, Thailand) or a
    give-way sign (elsewhere), with its stop or give-way line.
  - **Minor junctions in stop countries:** the stem of a T gets a stop sign; in America, half the minor crossroads are
    all-way stops.
  - **The map's own:** its stop and give-way signs go on the arm they stand on.
- **Crossings:** zebras where the map has them. Where it has few, one on each town junction arm with curb returns on
  both sides, 0.5 m beyond them and 3 m wide. The stop line goes a metre before the crossing.

**Sidewalks and curbs.**
- **Where:** on streets where buildings stand within 35 m along at least half the street.
- **Width:** each side by its class (1.8–3.5 m), narrower where the houses come closer. Where another carriageway runs
  beside it, the room between them is shared.
- **Shape:**
  - a 0.15 m curb with a 2 cm batter and a 0.15 m top;
  - the slab rising 1.5 % away from the road, its back falling to the land 1 in 2;
  - let down to the road at every crossing, with 0.6 m flares.
- **Cut** at each corner's tangent, on bridges and in tunnels; a corner piece goes round each curb return.
- **In the physics:** the curb is a 0.3 m ramp, the path a wheel's middle takes over it. Driven square at the curb at
  5 m/s with the game's 240 Hz physics, the car pitched 6.5° and rose 0.11 m.
- **Japan, Korea and Taiwan:** a narrow lane of houses (under 6.5 m) has no curb. It is paved flush to the houses, with
  a white line inside each edge, as Tokyo's lanes are.
- **The land** under sidewalks and corners is laid flat to them.

**The roadside.**
- **Signals:**
  - a pole at the incoming kerb, with a mast arm over the lanes on main roads;
  - vertical heads, horizontal in Japan and Korea (red on the driver's right);
  - the lamps cycle: 60 s, each axis green 26 s, amber 3 s, red and amber together where the country shows that.
- **Signs:** stop (an octagon; Japan's red triangle 止まれ), give way, bus stops.
- **Street lamps:**
  - the map's, where it has them;
  - else BeamNG.Earth's spacing: trunk and primary 60 m each side staggered, secondary and tertiary 30 m,
    residential 28 m, unclassified 32 m, living streets 25 m; about 2.6 times sparser in North America;
  - on the sidewalk 0.5 m from the curb, the arm over the road.
- **Utility poles and wires:**
  - the map's poles, strung along their road;
  - else every 45 m, 2.4 m off a country road, and every 35 m on town streets where the country has them;
  - three wires sagging 1.2 %;
  - in Japan, Korea and Taiwan: concrete poles, a cable below, a transformer on every fourth, a lamp on every other;
  - the map's power lines with pylons.
- **Delineators:** on country roads, 50 m apart, 25 m on bends under 300 m radius, 10 m under 100 m.
- **Guard rails:** the map's, and where the land falls more than 2.5 m within 6 m of a country road's edge for 16 m or
  more.
- **The map's walls, fences, hedges and retaining walls.** The map's hydrants, benches, bins and bollards; in a town
  where the map has few, BeamNG.Earth's (a hydrant every 120 m, a bench every 140 m, a bin every 90 m).
- **Street trees** every 11 m on half the town's streets with room for them.
- **Collisions:** poles, posts, rails, walls and shelters are solid; delineators are not.

**Buildings.** Pitched roofs on small houses and sheds:
- Overture's roof shape where mapped (gabled, hipped, pyramidal, skillion);
- else gabled at 32° or hipped at 26° where the footprint fills its oriented box to 80 % or more;
- eaves 0.35 m out; walls by storeys of 3 m where no height is mapped.

## Checks (December 11)

| Square | Country | Junctions | Corners | Signal arms | Stop / give-way arms | Crossings | Worker build |
|---|---|---|---|---|---|---|---|
| Munich, Marienplatz | DE | 690 | 897 (346 curb returns) | 285 | 0 / 49 | 189 | 1.0 s |
| Tokyo, Sangenjaya | JP | 1,798 | 4,119 | 301 | 1,064 / 0 | 264 | 1.4–1.6 s |
| Palo Alto | US | 483 | 1,015 | 62 | 341 / 19 | 104 | 0.9 s |
| Gletsch | CH | 10 | 9 | 0 | 0 / 3 | 0 | 0.3 s |

- Pictures checked at each of the four, at Turini, and in both packed places offline. Seen: French broken edge lines,
  Swiss solid lines on blind bends, delineators and rails on the Furka road, Tokyo's lanes with 止まれ and wires,
  American yellow lines and stop signs.
- The Earth race (Gletsch, 6.2 km) and the two-browser Race Friends race and cruise ran end to end with no errors.
- As published, the three packed places load offline from the artifact's gzipped packs with no errors.
- **Drawing cost:** central Munich, 6 squares loaded: 1.47M triangles against 1.0M before, 514 draw calls against 451.
  To keep that down:
  - props hide beyond 520 m (high setting) to 260 m (low), sidewalks at 1.8 times that;
  - at the lowest setting no props are built.

## Limits

- Overture has no lane counts: lanes come from width and class.
- Sight for passing ignores what is beside the road (trees, walls). Passing is checked only within one road piece
  between junctions.
- Signals' phases are a fixed cycle, not the real timings. There are no turn arrows or pedestrian signals.
- Roundabouts and slip lanes are not solved as such: their corners are rounded like any other junction.
- A bend between two road pieces gets an inner corner, but its sidewalks leave a small wedge on the outside.
- Frame rates on a real GPU were not measured (the workspace has none).

## Files

- `patches/e90w.js`: the worker's parts, inserted into the Earth's worker.
- `patches/e90parts.js`: the page's atlas, materials, wires and signal clock.
- `patches/r90.py`: the hooks into the worker and the page. Build with `./build90.sh`; the website's page with
  `./build90.sh site` (`site90.sh`).
- Probes in `work/r90/`:
  - `parts.js`, `close.js`, `road.js`: picture sheets;
  - `hit.js`: what is drawn on top;
  - `course.js`: the Earth race course.
- `harness/e90wtest.js`: one square in the worker alone.
- Notes: `notes/r90-bne-study.md`, `notes/r90-status.md`.
- All of it is also in the website's repository under `src/round90/`.
