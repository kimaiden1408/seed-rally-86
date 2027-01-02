# Limber 4x4 · Round 423

[Compare 32 pairs](study.html) · [Play offline](Seed-Rally-86-423-Fleet-Solo.html) · [Earlier body study](../round333) · [Previous round](../round422)

This is the two-door, high-roof version in the three supplied photos. A thinner, lower return shapes the front wings. The rear arches follow a longer radius with a flatter top, downturned edges and backed flaps. A folded strip runs from the sill to the front of the rear surround. The narrow mirror on the long arm has a rounded rear cover, recessed glass and a pivot. The slotted roof shields have lower, rounded tops and individual bolt heads.

![Limber 4x4 exterior and lamp details](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


The [parade view](<https://maily.so/sheldon/posts/w6ov21w9rk5>), [low front quarter](<https://www.newsdaily.kr/news/articleView.html?idxno=264123>) and [front details](<https://org-military.kia.com/en/kltv>) show the door, wiper arms, half-round lamp shields and layered front wings. The [base front elevation](<https://3dmodels.org/blueprints/kia-kltv-k151-bulletproof-command-center-2016-vector/>) is useful for the shared bonnet and wheels. It shows another roof. The [original comparison](../round333) identifies the exact high body, for which I found no full dimensional drawing.

- [Opposite side](https://samyangchem.com/product_01/) · [Rear, underbody and exhibition model](https://m.blog.naver.com/kevin1406/222411579305). The roof and rear access use the exhibition model as secondary evidence. The rear seat and storage layout, concealed hardware and roof details remain estimates.

The nearest point to the original roof mark falls on the cooler. It misses the photo by 48 pixels. I measured the top of the adjacent slotted housing separately and used that station for both versions in the comparison. The [two results](housing.csv) retain the original pick. Using the upper plate, the gap falls from 7.83 to 3.07 pixels. The long mirror agrees more closely in frames one and two. The third puts it farther left, increasing that offset from 16.44 to 17.69 pixels. I retained the arm length and joint position common to the other two photographs.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts. The check includes the removable arch lip, the flaps and the folded sill.

The [projected area comparison](projection.csv) samples 128 orthographic views across 32 headings, two elevations and 2 mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 0.052% of filled pixels. The largest loss was 0.508% overall and 0.010% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [extended tyre sweep](fulltravel.csv) checked 1,904 static poses at 10 mm height intervals. It includes every degree from −27° to 27° at the front. No tyre triangles intersected the body shell at these positions.

The [camera comparisons](cameras.jpg) use the same picks and transforms as round 333. View 1 has 46 marks with a mean offset of 3.85 pixels. View 2 has 31 marks with a mean offset of 6.93 pixels. View 3 has 45 marks with a mean offset of 4.43 pixels. Each [projected point](profile.csv) comes from the nearest triangle to an earlier 3D landmark. The [coordinates and cameras](profile.json) exclude wheel centres. Reused landmarks give a local check of the fitted model, including hidden points. They do not measure the accuracy of every contour. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 0 | 0 |
| Largest sampled rim distance | 1.732 mm | 0.180 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 368,000 interior rays and the tested vertices. The [rim survey](edges.csv) checked 6,336 points across 72 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.180 mm. Proximity is checked separately from panel ownership.

The front trays have a pressed shoulder below the bonnet, an inset bed, separate turned retaining rings and three screw heads around each headlamp. A finer convex amber lens follows the straight cut across its three-fastener shield. The side and rear lamp inserts have independent bezels, cups or pressed backing plates. Their passive reflectors remain unpowered. Internal reflector depth and the precise placement of the three rear chambers are estimates. The rear views show the location of the fittings more clearly than their internal structure.

The [component tests](../../tests/limber402.test.cjs) run the game lamp builder at both levels of detail. They check the lens curvature, shield height, rim count and edge pairing on the grille, lamp hardware, mirror, rubber curtains, slotted plates and surrounds. The [rear test](../../tests/service406.test.cjs) checks lateral and vertical clearance below the ladder. The upper wiper blades have 0.3 mm joint clearance to keep their end caps separate.

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 72 source observations. The largest distance to a light's own cover triangle was 0.0000 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 108 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 90 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 6,408–9,031 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 64 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 800 tests.
