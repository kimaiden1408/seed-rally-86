# Round 90 — BeamNG.Earth read closely: how each part is made, placed and joined

Request (11 Dec 19:14 KST): "Analyze BeamNG Earth github source which is opened, how the terrain, building, road and
every road components, props and other things are modeled, generated, placed and connected correctly. Then, implement
them accurately. Race Friends host should be possible to select a starting point on Earth map and race or cruise with
friends." The player's choice: a race is start + finish, the game plans the route along real roads, checkpoints and a
route line, first across the finish wins.

Source: github.com/tecnagamer/beamng.earth v1.11.3-beta (clone in /home/claude/ext/bng/repo, read only): docs/
ARCHITECTURE.md, server/*.py (396 modules), native/earthfast (Rust kernels).

## Roads
- Widths by class (roads.STYLE, carriageway m): motorway 11, trunk 9, primary 8, secondary 7.5, tertiary 6.5,
  residential 6, living_street 5, unclassified 5.5, service 4, track 3.5. One-way: primary/secondary 6.5, tertiary 4,
  minor 3.5. Ramps one lane + shoulders (8.3 m, 13.1 for two lanes). Lanes by class when counted: motorway 4.0, trunk
  3.8, primary/secondary 3.3, tertiary 3.1, else 3.0. Town streets carry parking 2.3 m a side; rural minor roads a paved
  edge strip 1 m. Width from building faces where a street is walled (rays every 6 m, right-of-way split 20 % sidewalks).
- Centreline: DEM every 2 m, Gaussian σ 12 m (5 m on dirt); flat across the carriageway + 1 m shoulder (sidewalk + 0.5 m
  on sidewalk classes), then 1:2 back to the land within 2-12 m; close roads blend 1/(1+(d/4)^2). Road surface 4 cm over
  the drawn land (ROAD_LIFT), lines 1 cm over it.
- Bridges: Overture level ranges split segments; decks between abutments (1/distance weights), ≥ 6.5 m over a road
  under them (requirement falling at 5 %), crossing decks 6.5 m apart by level; a deck is a 1.2 m concrete slab.
- Edges: a ragged dirt/gravel/grass edge decal 1.6-2 m wide where no curb (gravel beside rural highways).

## Markings (markings.py: national manuals; the game already has the same in RW_RG / rwCountryOf)
- Country styles: centre colour (yellow in the Americas, Norway, Finland, Korea, China, Taiwan, Thailand), widths
  (0.10-0.15, motorway 0.15-0.30), centre patterns rural/urban (US 3.05/9.14, GB 3/6 & 2/4, DE 6/12 & 3/6, FR 3/10 &
  1.5/5, JP 5/5, AU 3/9, fallback 6/12 & 3/6), lane patterns, double centre in US towns (gap 0.12), min carriageway for a
  centre line 4.9-5.8 m. Edge lines on arterials (US: motorway..secondary; elsewhere + tertiary). Centre lines on
  primary/secondary/tertiary/trunk; lanes where 2+ lanes a way. Dashes cut as real pieces, phased along the source line.
- Stop line 0.45 m, 1 m before a crosswalk on the approach half; crosswalk (zebra) 3 m, 0.5 m beyond the corners.

## Junctions (junctions.py, roadcorners.py)
- A junction is a node shared by road ends (Overture splits at connectors); branches sorted by angle (10 m of each).
- Curb return between neighbouring branches with sidewalks meeting at 15-150°: an arc tangent to both curb lines,
  radius by the larger class (v2: residential 5.5, living 5, unclassified 6, service 3, tertiary 6.5, secondary 7,
  primary 7.5, trunk 8; tried at 1, 0.5, 0.25 of it until it fits; acute < 50°: shrunk to start within 9 m, ≥ 0.8 m);
  sidewalks cut at the tangent points, a corner piece (curb along the arc, slab to the outer corner), the asphalt
  between the arc and the old square corner filled.
- Without sidewalks (rural): the asphalt rounded at 6 m (12 m where a major road meets), the edge line curved along the
  arc, the straight lines cut at the tangent points; graded at the roads' heights; trees kept off.
- Crosswalk on a branch with corners both sides, 0.5 m out from the corners; curb ramps (curb to 1 cm, flares 0.6 m,
  slab back up over 1.8 m, tactile pad 0.6 m).

## Sidewalks (sidewalks.py)
- On sidewalk classes (residential, tertiary, secondary, primary, unclassified, living_street) where urban (built-up
  land along ≥ 50 % of the road and beside it); width 2.5 m (or measured). Profile: curb 0.15 m high with a 2 cm batter,
  a bevelled nose, a 0.15 m curb top band, then the slab rising 1.5 % away from the road, a back face falling to the land
  at 1:2. Cut at crossings (0.5 m outside the other carriageway), pieces < 3 m dropped, stopped where the land is > 1 m
  off the road's level. Storm drains every 60-90 m.

## Roadside (furniture.py, citylamps.py, delineators, guardrails, medians)
- Street lamps on the sidewalk 0.5 m from the curb, arm over the road; spacing (Europe): trunk/primary 60 both sides
  staggered, secondary/tertiary 30, residential 28, unclassified 32, living 25 one side; North America 70-90, sparser.
  Highway lamps 45 m (70 NA), 11 m tall (13.5 NA). Country posts: galvanised steel or concrete (share by country).
- Utility poles every 45 m, 2.4 m off the edge on secondary..unclassified without sidewalks, three wires sagging 1.2 %
  at 7.9 m; in towns wooden poles every 40 m with a lamp on every other.
- Junction controls: signals where a mapped signal is within (widest half width + 25 m) of the junction, else where two
  or more major roads (primary/secondary/tertiary/trunk) meet; a head on every incoming arm (none on one-ways leaving,
  none on links < 30 m between signalled junctions); stop signs on minor arms meeting a major road, the stem of a minor
  T, half the minor four-ways (hashed); give-way instead in the Nordic countries; each on the approach's kerb side at
  the junction's edge facing incoming drivers, 0.6 m clear of carriageways.
- Delineators: rural regional roads, 50 m apart, 25 m on curves under 300 m radius, 10 m under 100 m (per country).
- Guard rails: the map's (Overture infrastructure barrier guard_rail / jersey_barrier / cable_barrier lines), modules
  3 m (2.8 m step), 0.9 m high; bridge edges their own; median barriers by rule on divided motorways (type by median
  width and country, openings 4 m round other roads).
- Hydrants every 120 m, benches 140, bins 90 on town streets; street trees every 11 m, 0.9 m from the curb on half the
  town streets.
- Mapped (Overture base infrastructure, z13): traffic_signals, crossing, stop, give_way, street_lamp, bus_stop,
  bollard, guard_rail, fence, wall, retaining_wall, hedge, power_line/minor_line, power_tower/power_pole,
  fire_hydrant, bench... (Tokyo's four tiles: 1,153 signals, 5,761 crossings, 3,778 stops).

## Buildings (buildings.py)
- Storeys from class and footprint when no height: sheds 1, row houses 2-4, houses 1-2, apartments 3-5, others 2-4;
  floor 3.0 m, a shop's ground floor 4.2 m; walls 0.6 m below the lowest ground of the footprint.
- Roofs: gabled 32° / hipped 26° on detached houses and small sheds whose oriented box the footprint fills ≥ 80 %;
  flat otherwise and always when attached; eaves 0.35 m; mapped roof shapes (gabled, hipped, half-hipped, pyramidal,
  skillion 12°, mansard, gambrel, round) and roof/facade colours where Overture has them; cornices on flat roofs up to
  6 storeys, boxes on flat roofs over 250 m²; big boxes (≥ 1200 m²) blank with one storefront; barns gabled, metal roof.

## Trees (vegetation.py)
- Tops of Meta/WRI's canopy height model (1.2 m, z17); none on buildings, road corridors (half width + 1.5 m) or water;
  species by region; shown by rank with distance (all within 300 m, half to 550, a quarter to 900, an eighth beyond).

## Terrain
- A physics block of 512² around the car at about 1 m, graded under the roads; visible quadtree tiles to the horizon by
  distance and screen-space error, at most one level coarser than the distance rule; parent kept until children are in.

## Routes (routing.py)
- Whole routes from OSRM on OpenStreetMap (FOSSGIS's routing.openstreetmap.de, fair use: ~1 request/s), simplified 4 m,
  drawn on the map; the local road graph steers along it. (The server answers browsers: access-control-allow-origin *.)

## Multiplayer (beammp/, mpshare.py)
- Each player's world is built on their own machine around them; the server shares every player's anchor (lat/lon) and
  place, so clients convert the others' positions from the owner's anchor to their own; a joining player is sent to
  where the others are. Expensive plans (road levelling) shared through the server.
