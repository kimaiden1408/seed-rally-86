# The Earth everywhere, as it is (round 91, December 2026)

**Status: live since 15 Dec 2026**, published with rounds 92 to 104: artifact `9f7422b5…` version `1797321276-99a3`
(build D104); website build 9FA2 (commit 36cfa5d), its page and compressed copies fetched back identical from GitHub
Pages and the race server. Round 91 was first on the test copy (artifact `9d26e3e1…` version `1797018656-a58c`, build
D91A).

Requests (12 December, KST):
- 01:54: "Current Earth mode can't generate some countries like Korea, Russia, etc.. Generated worlds are usually
  undrivable and Qualities are bad. … Every places on Earth should be implemented accurately and precisely, replicating
  the actual locations on entire Earth exactly."
- 02:00: "Use every methods to generate entire things exactly real life 1:1."
- 02:07: "Forget about Beamng Earth. Let's make the most real Earth mode which makes everything exactly like real ones."

## What was wrong

- **Korea, Russia and most places beyond the lidar countries never finished loading.** The land's height lookup asked for
  finer elevation tiles that don't exist there. Its fallback then searched four ways at every zoom level (4^z lookups)
  and the worker hung.
- **Roads followed the elevation model.** Outside the lidar countries that model is Copernicus's surface model, with the
  buildings and trees in it, so a road climbed over every house and dropped into cliffs at tunnel mouths.
- **Junctions were discs** laid over the roads, with steps where they met. Building walls and props stood in the roads.
- **A three.js r128 quirk.** It sends the camera's position only to Phong, Standard and shader materials. Every Lambert
  and Basic material (land, buildings, trees) read it as the world's origin. So the land near the car blended into its
  coarse parent's heights: at Gletsch, 1,760 m up, every fine land piece was drawn with its parent's heights. The haze's
  colour and the trees' fade were measured from the origin too.
- **The land was a 10 m-a-pixel picture from space; buildings were near-white boxes; draw calls were high.**

## What changed

**Heights everywhere.** Where finer tiles are missing, the land's height comes from the nearest coarser tile in one
step. Seoul and Moscow squares now build in about half a second.

**The roads as one network.**
- Roads are cut at their connectors into edges between junctions. Nearby junctions are merged.
- Each junction gets an outline traced from its arms, with corners where the kerb lines meet and curb arcs by class.
- Each junction is a plane (at most 12 % slope). The roads ease into it over up to 22 m.
- Each road's height comes from the land under it, with spikes taken out, then held to its class's steepest grade
  across the whole network: motorway 5 %, trunk 6, primary 8, secondary 10, tertiary 12, others 16. So roads agree
  where they meet.
- Short tunnels with less than 4 m over them are treated as roads at grade.
- The land is graded to the roads: just under the surface, flat to its edge, then at most 1 in 2.
- Building walls and props are cut back off the road surface.
- Sidewalks follow the road edges and the junction outlines.

**The ground under towns beyond the lidar.** Copernicus's surface model is "opened" over 60 m (each point the lowest
within 60 m, then the highest of those), which takes the buildings down to the streets and yards between them while
keeping every slope. This is applied only where buildings stand thick (Overture's footprints cover 6–22 % or more of the
land within 80 m, counting the neighbouring squares'), so fields, forests and mountain ridges keep the model as it is.
Roads, buildings and the land all stand on this ground.

**The land's pictures: each country's own open aerial photographs where they are served openly.** Around the car, up to
zoom 17 (about a metre a pixel):

| Country | Source | Licence |
|---|---|---|
| Switzerland | swisstopo SWISSIMAGE | © swisstopo |
| Netherlands | Beeldmateriaal.nl / PDOK | CC BY 4.0 |
| Austria | basemap.at | CC BY 4.0 |
| Bavaria | Bayerische Vermessungsverwaltung | CC BY 4.0 |
| Japan | 国土地理院 seamless photo | 出典 required |
| Spain | PNOA, © IGN | CC BY 4.0 |
| France | IGN BD ORTHO | Licence Ouverte |
| United States | USGS The National Map (zoom 16) | public domain |

- Elsewhere the Sentinel-2 mosaic from space (EOX, CC BY 4.0).
- Each service's coverage is learnt as the car goes. A blank tile past a border is dropped for the next source.
- Each country's pictures are darkened to the same mean brightness as the rest of the world.
- Close to the car, a fine grain (three octaves of noise, grassy where the picture is green) is laid over the picture.
- The credits list every source.

**The buildings' colours.**
- **Roofs:** from the aerial photograph of each roof, where a country serves one (the middle value of up to 49 points
  over its inner part, not a tree's green or a shadow). Else Overture's `roof_color` or `roof_material`.
- **Walls:** from Overture's `facade_color` or `facade_material`.
- **No data:** the colours walls in that part of the world are mostly finished in (Japan, Korea, Europe, Russia, China,
  South Asia, the Middle East, North and Latin America, Oceania).
- **Light:** colours are now stored as the share of light a surface reflects (linear), as the land's are. Before, every
  wall reflected 60–90 % and drew near white.

**Drawing cost.**
- Roads, junctions and paint are merged into 2×2 chunks per square, the paint into one mesh by vertex colour.
- Trees and lamps are chunked and thinned with distance.
- Instanced trees fade out between 200 and 650 m, poles between 110 and 380 m.

## Checks (12 December)

Drivability audit: the car's surface walked along every loaded road and through every junction, at 14 places. "Before"
is round 90 with only its heights fixed, because round 90 as published didn't load Seoul or Moscow at all.
- **Hole:** no road where one should be, or land more than 0.6 m from the road.
- **Step:** a second difference over 0.2 m between 1 m samples.
- **Wall:** a building or prop wall in the road.

| Place | km | Holes | Steps over 0.2 m | Walls in the road | Faulty junction pairs | Triangles | Draw calls |
|---|---|---|---|---|---|---|---|
| Seoul, Jongno | 18.3 | 581 → 378 | 330 → 11 | 1,634 → 76 | 75 → 52 | 3.19M → 2.88M | 828 → 495 |
| Seoul, Gangnam | 19.7 | 12 → 0 | 50 → 116 | 91 → 1 | 44 → 64 | 2.65M → 2.22M | 597 → 392 |
| Busan | 9.0 | 27 → 0 | 41 → 15 | 3 → 0 | 13 → 14 | 1.17M → 0.93M | 372 → 269 |
| Korea, Gangwon hills | 2.9 | 51 → 19 | 9 → 19 | 0 → 0 | 0 → 0 | 1.92M → 2.78M | 427 → 330 |
| Moscow | 18.4 | 466 → 106 | 454 → 74 | 168 → 6 | 55 → 7 | 2.20M → 1.52M | 1,212 → 603 |
| Russia, Tver villages | 13.7 | 12 → 0 | 94 → 40 | 307 → 0 | 17 → 21 | 1.36M → 1.34M | 557 → 497 |
| Munich | 17.9 | 803 → 3 | 26 → 20 | 674 → 67 | 82 → 37 | 1.46M → 1.31M | 515 → 355 |
| Tokyo, Sangenjaya | 23.0 | 74 → 150 | 76 → 94 | 452 → 58 | 17 → 32 | 3.16M → 1.58M | 660 → 322 |
| New York, Midtown | 11.8 | 26 → 0 | 5 → 0 | 6 → 2 | 0 → 0 | 1.83M → 1.56M | 653 → 463 |
| Los Angeles, 4-level | 22.3 | 59 → 16 | 423 → 141 | 34 → 12 | 70 → 25 | 2.00M → 1.71M | 724 → 457 |
| Gletsch | 9.9 | 13 → 4 | 197 → 44 | 9 → 0 | 0 → 4 | 1.51M → 1.80M | 339 → 298 |
| Paris | 18.2 | 215 → 241 | 108 → 163 | 287 → 19 | 69 → 16 | 2.97M → 2.05M | 795 → 528 |
| São Paulo, Sé | 16.1 | 136 → 239 | 338 → 1,049 | 162 → 9 | 50 → 85 | 2.85M → 2.14M | 544 → 391 |
| Mumbai | 19.3 | 35 → 12 | 119 → 130 | 1,357 → 110 | 44 → 46 | 1.85M → 1.45M | 395 → 304 |

**Totals.**
- **Holes:** 2,510 → 1,168.
- **Steps:** 1,932 → 867 without São Paulo; 2,270 → 1,916 with it.
- **Walls in the road:** 5,184 → 360.
- **Draw calls:** 8,618 → 5,704.
- **Triangles:** 30.1M → 25.3M.

**Other checks.**
- All 14 places start. The three packed places open offline in the artifact with no errors and no refused requests.
- The Earth race at Gletsch (6.21 km) ran to the finish with no cuts.
- Pictures before and after (Munich, Gletsch, Seoul, Moscow): `work/r91/round91_before_after.jpg`.

## Limits

- **No open aerial photographs** for Korea, Russia, Brazil, India and most of the world (Korea's VWorld needs a key;
  Esri, Google, Bing and Mapbox need accounts). There the land is Sentinel-2's 10 m picture, and roofs come from their
  data or palettes.
- **Walls:** most colours still come from regional palettes; Overture names a wall colour for 0–34 % of buildings.
  Buildings are their footprints raised to their heights, with no real facades.
- **Aerial photographs are not true orthophotos:** tall buildings lean, so the ground beside one can show its roof.
- **São Paulo's centre is worse than before:** roads in trenches under plazas, and viaducts the data doesn't flag as
  bridges, leave land over the road edges and steps. Also left:
  - Tokyo's Shuto Route 3 deck edges (there before this round);
  - the ends of Paris's Pont d'Arcole;
  - short tunnels under buildings in Seoul;
  - curbs counted as steps in Gangnam's wide junctions.
- **Slower starts:** big cities beyond the lidar take a few seconds longer to start (São Paulo 25 → 31 s here).
- **Not measured:** frame rates on a real GPU (the workspace has none).
- **No lane counts:** they would need OpenStreetMap through Overpass, which the workspace couldn't reach. Lanes still
  come from width and class.
- **Artifact:** it can't reach the photo services, so its packed places keep Sentinel-2 and palette colours.

## Files

- `patches/e91src.js`: the photo sources, shared by the page and the worker.
- `patches/e91net.js`: the network, profiles, grading, walls and the town ground.
- `patches/e91roof.js`: the buildings' colours.
- `patches/e91page.js`: the land's pictures, grain and fades.
- `patches/r91.py`: the hooks. Build with `./build91.sh [site]` (`site91.sh` for the website).
- Tests in `work/r91/`:
  - `audit.js`, `runaudit.sh`, `sum.py`, `places.txt`: the audit;
  - `look.js`: picture sheets;
  - `what.js`: what is drawn under a point;
  - `calls.js`, `cost.js`: drawing cost.
- `harness/e91model.js`: a square's road model.
- `tools/net91bench.js`, `tools/net91plot.py`: the network offline.
- Notes: `notes/r91-status.md`.
