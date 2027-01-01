# Barque 21T · Round 417

[Compare 32 pairs](study.html) · [Play offline](Seed-Rally-86-417-Fleet-Solo.html) · [Earlier body study](../round325) · [Previous round](../round416)

The box wings now roll down to lower lips. The front crown sits 33 mm below the previous one and the rear drops by 20 mm. Both have a folded edge with rivets. A shallow bow continues through the door window and rear quarterlight. The slim, dark centre post has two edge mouldings. Spring clips hold the bonnet pins.

![Barque 21T exterior and lamp details](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


- The [1981 Group 4 form, FIA 671](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036101/homologation_form_number_671_group_4.pdf>) fixes the 2,524 mm wheelbase, 4,404 mm overall length and 1,733 mm axle widths on page 1. Page 2 describes the turbo five. Page 6 shows suspension, brakes and mechanical assemblies. The 908 and 972 mm overhangs on page 7 reconcile the total length.

I compared the [factory dimension drawing](<https://tech-racingcars.wikidot.com/audi-quattro>) and [road car elevations](<https://getoutlines.com/blueprints/264/1981-audi-quattro-coupe-blueprints>) with two side views of the rally car, [at rest](<https://www.rallybodykits.com/audi-quattro-group-4-body-kits.html>) and [on location](<https://copleymotorcars.com/showroom/1981-audi-quattro-rallye/>). The arch heights are estimates from the competition photographs. Tyre radius, suspension setting and camera angle affect the apparent clearance.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts. The first lower lip contacted the tyres in four poses at maximum compression and steering. An 8 mm adjustment near the front crown cleared those cases. An [extended sweep](fulltravel.csv) tested each degree from −27° through 27° on the front wheels and straight ahead on the rear wheels, at 17 vertical offsets from −60 to 100 mm. No intersections were found in those 1,904 tests.

The [projected area comparison](projection.csv) samples 256 orthographic views across 32 headings, two elevations and four mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 0.196% of filled pixels. The largest loss was 1.039% overall and 0.047% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [upper silhouette](profile.csv) was checked at 38 stations. The mean absolute difference from the calibrated image trace is 1.05 mm in model scale and the largest difference is 4 mm. The [calibration](profile.json) records how the photograph or drawing was scaled. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 0 | 0 |
| Largest sampled rim distance | 0.229 mm | 0.180 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 473,600 interior rays and the tested vertices. The [rim survey](edges.csv) checked 7,192 points across 44 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.176 mm. Proximity is checked separately from panel ownership.

The [front view](<https://copleymotorcars.com/showroom/1981-audi-quattro-rallye/>) and [mount detail](<https://silodrome.com/audi-quattro-group-4/>) show a pair of raised spotlights over four lower lamps. The game uses the [single rectangular lens per side](<https://www.rallybodykits.com/audi-quattro-group-4-body-kits.html>) fitted to this configuration. Other front masks appear on cars of the period. The frame returns to the nose above and below the lenses. Separate lipped shelves, feet, pivots, stabilisers and stepped reflectors belong to the detachable driving lights. Their covers are clear in the game so the individual lighting circuits remain visible. The [rear corner](<https://silodrome.com/audi-quattro-group-4/>) and [rear elevation](<https://silodrome.com/audi-quattro-group-4/>) guided the brow over the wraparound amber and red chambers. The full-width red reflector stays passive. The white reversing lens is inside the amber area. The reference photos show installed equipment and do not establish exact mounting dimensions.

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 102 source observations. The largest distance to a light's own cover triangle was 0.0492 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 66 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 9 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 5,094 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 64 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 800 tests.
