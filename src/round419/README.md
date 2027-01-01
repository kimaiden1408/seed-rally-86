# Galliot V8 · Round 419

[Compare 31 pairs](study.html) · [Play offline](Seed-Rally-86-419-Fleet-Solo.html) · [Earlier body study](../round327) · [Previous round](../round418)

The 1980 rally hardtop has black wheel arch extensions with a narrower return at each end. The relined extensions drop 31 mm in front and 32 mm behind at the crown. Their trim strips share the same 32 segments. The shallow bow of the frameless windows reaches 6 mm across the door and diminishes towards the ends. The side flutes and narrow closing strip follow the new glass. Each rubber mud flap has closed sides. The clamps, lower strip and stay now follow the angle of that flap.

![Galliot V8 exterior and lamp details](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


- [FIA form 1706](<https://historicdb.fia.com/sites/default/files/car_attachment/1601081101/homologation_form_number_1706_group_2.pdf>) documents the 4,973 cc C107 under Group 2. Page 5 lists the four-speed automatic and optional three-speed unit. Pages 8–9 show suspension, gearing and brake variants. Galliot keeps its in-game Group 4 category and original competition graphics.

I used the page 7 side elevation alongside the [SLC drawing](<https://www.etsy.com/listing/1293186946/mercedes-w107c107-coupe-19732-slc>), the [works car from the front quarter](<https://www.gtplanet.net/forum/threads/mercedes-benz-500-slc-rally-car-1980.316245/>), the [rally side view](<https://www.classicmotoraction.com/en/Cars_for_sale/Car/?cid=684>) and the [rear three-quarter view](<https://bhauction.com/en/result/tokyo-06-21-at-city-circuit-tokyo-bay/lots/1989-benz-500slc>). The [restored front view](<https://www.caranddriver.com/features/a44693430/mercedes-benz-sl-rally-car-tribute/>) also shows a different auxiliary arrangement. The black bonnet, four lights in a row and front protection follow the works installation.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts.

The [projected area comparison](projection.csv) samples 128 orthographic views across 32 headings, two elevations and 2 mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 0.556% of filled pixels. The largest loss was 1.912% overall and 0.201% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [extended tyre sweep](fulltravel.csv) checked 1,904 static poses at 10 mm height intervals. It includes every degree from −27° to 27° at the front. No tyre triangles intersected the body shell at these positions.

The [upper silhouette](profile.csv) was checked at 46 stations. The mean absolute difference from the calibrated image trace is 1.11 mm in model scale and the largest difference is 6 mm. The [calibration](profile.json) records how the photograph or drawing was scaled. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 0 | 0 |
| Largest sampled rim distance | 0.451 mm | 0.180 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 569,600 interior rays and the tested vertices. The [rim survey](edges.csv) checked 10,256 points across 40 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.146 mm. Proximity is checked separately from panel ownership.

The [bare lamp](<https://www.ebay.com/itm/323051532073>), [amber return](<https://www.ebay.com/itm/323051532073>) and [lamp fitted in the wing](<https://www.ebay.com/itm/127914853531>) show the two bowls behind a common screen. Separate reflectors use the same depth samples as the retaining rings. The six moulded ribs taper into the gasket. The [detached rear lens](<https://parts.theslshop.com/mercedes-benz-sl-107-rear-right-taillight-lens-1078202666/>) and [back of the housing](<https://parts.theslshop.com/mercedes-benz-sl-107-rear-right-taillight-lens-1078202666/>) show how the five ridges wrap around the body and how the chambers share one carrier. The four long-range lights have dark rolled rims, pale backs and individual forks. They operate with main beam.

The [separate screen survey](screens.csv) uses 576 samples per triangle. The guard tube previously covered 14.06% of the projected corner indicator. The last survey measured no obstruction there. The wire screen remains in front of both headlight pairs and covers at most 8.57% of their head-on area. This describes projected area, not a photometric transmission test. The [indicator tests](../../tests/signals380.test.cjs) check every rib, continuous edges, centre line, winding and texture orientation.

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 108 source observations. The largest distance to a light's own cover triangle was 0.0743 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 60 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 6 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 5,094 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 62 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 800 tests.
