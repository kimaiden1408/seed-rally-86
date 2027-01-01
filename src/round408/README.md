# Round 408 · Wraparound lamps and round reflectors

[Compare 45 views](study.html) · [Drive Solo](Seed-Rally-86-408-Fleet-Solo.html) · [Fleet edge survey](fleet-edges.csv) · [Fleet sight lines](fleet-lamps.csv)

![Matched lighting views of Galliot, Yawl and Polacca](details.jpg)

## Three different rear corners

**Galliot V8** uses a clear reversing strip inboard, two red chambers and an amber return around the wing. Five ridges run through the moulded surface. Previously separate strips crossed the working glass. The front unit has two curved reflectors with separate beam sources, an amber corner tray and a wire stone screen. The protective rail stays outside the indicator. The [front view](https://auta5p.eu/muzea/mercedes_2016/mercedes_092c.jpg), [rear corner](https://carakoom.com/data/wall/787/6a515d55.jpg) and [body study](../round327/README.md) informed the model.

**Yawl 20T** carries one tapered rear lamp per wing. The upper amber lens continues around the bend above a shorter clear reversing window. The red chambers follow the sloped panel below. At the front the clear position light and amber turn signal now have separate bulbs behind the same removable cover. The upper driving lamps sit closer to the grille. Compare the [museum material](https://supportsaabcarmuseum.com/aktuellt/), [illuminated replica](https://www.saabplanet.com/saab-99-ems-turbo-clarion-blomqvist-rally-car-replica/), [loose rear unit](https://www.ebay.com/itm/365750209782) and [body study](../round328/README.md). The replica illustrates the lighting layout. Its equipment differs from some period photographs.

**Polacca V4** has a raised circular stop and tail lens in a stepped metal ring. Both adjacent bars follow its outline, with a narrow chrome separator. The inboard headlamp projects farther than the smaller outboard unit. On the night kit the inboard pair sits high, with two larger lights below and farther out. See the [rear lamp close-up](https://www.theautopian.com/todays-taillight-lancia-fulvia/), [large front optic](https://shop.historicracing.de/en/p/headlamp-fanalone-large-carello-h4-fulvia-1-6-hf), [internal reflector](https://www.pieces-fulvia.com/internal-headlight-optic-7-lancia-fulvia-coupe-1-6hf-fanalone.htm), [rally installation](https://cars.bonhams.com/auction/26926/lot/170/1972-lancia-fulvia-1600-hf-coupe-chassis-no-818-740-003052/) and [body study](../round329/README.md).

The glass profiles, bracket positions and material response are estimates from these views. Cars ran different fittings by event. Beam intensity uses the game’s lighting model. The body studies and source links are for comparison. The in-game names and graphics remain original.

## Fit in the exported game meshes

Each row below combines high-detail day and night equipment. The intersections are pairs of triangles from the optical surface and nearby geometry. The edge column measures the largest distance to the nearest opaque exterior surface, including the retaining ring.

| Vehicle | Intersections before | After | Revised edge peak | Largest projected obstruction |
|---|---:|---:|---:|---:|
| Galliot V8 | 328 | 0 | 0.45 mm | 14.07% from the protective rail |
| Yawl 20T | 44 | 0 | 0.50 mm | 0% |
| Polacca V4 | 564 | 0 | 1.01 mm | 0% |

The [perimeter test](edges.csv) measured 26,656 points in 132 lamp observations across high and very low detail. Both use day and night equipment. Each perimeter includes its corners and sample intervals up to 4 mm. All measured points were within 1.015 mm of solid geometry. The [sight-line test](coverage.csv) sampled 100 points per triangle and weighted the result by projected area. It also checked the vertices for backing. No points lacked backing. The comparison uses unchanged Round 406 geometry for the Round 407 baseline of these three cars.

## Operation and performance

- [306 light sources](sources.csv) landed within 0.241 mm of their [own covers](faces.csv). The [switch tests](switches.csv) cover 234 combinations across 18 builds. The front white position lights stay steady through either turn and hazards.
- [198 individual break tests](damage.csv), [2,376 panel positions](travel.csv), [15 fitting releases](release.csv), [792 replicated weather and switch cases](weather.csv) and [1,440 flasher ticks](playback.csv) passed. The [runtime probe](probe.js), [circuit tests](bench.js) and [mesh export](inspect.js) exercise the game code.
- The [three shells](surfaces.csv) remained closed. All [576 road headings](budgets.csv) ran within 4,678 to 5,094 vehicle triangles and four draw calls. These are measured rendering budgets. Actual frame rates depend on hardware, browser and scene.

## What remains across the fleet

The [perimeter survey](fleet-edges.csv) includes 1,080 high-detail lamp observations on 54 vehicles with both equipment sets. It counts 212,092 samples, including all-direction roof lights. The maximum exceeds 4 mm on 22 vehicles and 8 mm on six. The [axial survey](fleet-lamps.csv) excludes the eight all-direction roof observations. It finds some physical overlap on 19 vehicles and incomplete backing on three. The two surveys overlap and record the capture round per row. A deep bezel can increase the first distance, and a small fastener or a grille can cover part of a lamp. Those results guide close-up inspection.

The 90-image comparison passed at 320, 360, 770 and 1,160 pixels.

The full project suite passed all 791 tests. The Solo driving, inspection, lamp switch and instrument replay checks finished without script errors.
