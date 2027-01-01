# Carrack 24 · Round 415

[Compare 31 pairs](study.html) · [Play offline](Seed-Rally-86-415-Fleet-Solo.html) · [Earlier body study](../round323) · [Previous round](../round414)

The front arches fall away from the crown sooner than the squarer rear pair. New intermediate sections carry the rolled returns and stripe edges. The side glass has a slight transverse bow, with extra sections at the rear corner where the quarter window meets the pillar. The front spoiler ducts are wider with recessed grids. Folded clips hold the bonnet pins.

![Carrack 24 exterior and lamp details](details.jpg)

## Shape and references

The target is the 1982 Opel Ascona 400 Group 4. [FIA form 666](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036101/homologation_form_number_666_group_4.pdf#page=1>) lists a 2,518 mm wheelbase and 4,320 mm overall length. [Page 7](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036101/homologation_form_number_666_group_4.pdf#page=7>) lists 720 and 1,077 mm overhangs. Their sum with the wheelbase comes to 4,315 mm. The model keeps 5 mm in the rear bumper for the published overall length. The bare body widths of 1,658 and 1,664 mm exclude the flares. The competition model retains the project dimensions of 1,760 mm across the extensions and a 1,360 mm roof height.

The [drawing](<https://www.the-blueprints.com/vectordrawings/show/28175/opel_ascona_400/>), [side elevation](<https://gpcars4sale.com/car/wrc-opel-ascona-400r-wide-body-rally-recreation/>) and [workshop front quarter](<https://gpcars4sale.com/car/wrc-opel-ascona-400r-wide-body-rally-recreation/>) helped compare arch height, spoiler openings and the relationship between the grille and the headlamps. The [fitted unit](<https://racecarsdirect.com/Advert/Details/162153/wrc-opel-ascona-400r-wide-body-rally-recreati>) and the [front](<https://www.ebay.com/itm/136622271196>) and [oblique](<https://www.ebay.com/itm/136622271196>) views of a separate headlight show an almost straight outer edge on the headlight and a curved reflector behind it. The [rear view](<https://www.classicandsportscar.com/en-US/gallery/25-classic-cars-memorable-graphics>) shows how far the amber lens wraps around the wing. The [loose assembly](<https://www.ebay.de/itm/135433201970>), [rear pair](<https://www.ebay.com/b/Rear-Lighting-Lamps-for-Opel-Manta/33707/bn_34867722>) and [amber detail](<https://www.ebay.de/itm/173887922795>) show the four compartments and radius of the end cap. The supplementary lamps varied by event. This build keeps a removable four-lamp night kit.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts.

The [projected area comparison](projection.csv) samples 256 orthographic views across 32 headings, two elevations and four mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 0.408% of filled pixels. The largest loss was 2.678% overall and 0.375% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [upper silhouette](profile.csv) was checked at 40 stations. The mean absolute difference from the calibrated image trace is 1.02 mm in model scale and the largest difference is 5 mm. The [calibration](profile.json) records how the photograph or drawing was scaled. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 356 | 0 |
| Largest sampled rim distance | 7.571 mm | 0.180 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 492,800 interior rays and the tested vertices. The [rim survey](edges.csv) checked 7,232 points across 32 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.178 mm. Proximity is checked separately from panel ownership.

The amber face now begins beyond the main reflector and has its own bent mounting tray. The smaller upper driving lights sit closer to the centre, leaving the headlight lenses clear. The rear flasher is one wraparound chamber. The inner textured red section is modelled as a passive reflector. The larger outer red compartment serves as both running and brake light. This is an interpretation of the photographed reflectors and lens patterns. No claim is made about the specific event car's bulb holder or wiring harness.

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 72 source observations. The largest distance to a light's own cover triangle was 0.0123 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 48 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 3 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 5,094 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 62 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 800 tests.
