# Yawl 20T · Round 420

[Compare 32 pairs](study.html) · [Play offline](Seed-Rally-86-420-Fleet-Solo.html) · [Earlier body study](../round328) · [Previous round](../round419)

The new outer arch edges sit 16 mm lower at both crowns. The inner returns rise behind each rolled lip to clear the tyre at full steering lock. The coachline now runs across the actual pillar faces, including the turn behind the quarterlight. Eleven slanted extraction slots cross the band on each side. The mud flaps have chamfered lower corners, a small return around each edge and angled clamps. The four reflectors retain the offset between the inboard and outboard pair.

![Yawl 20T exterior and lamp details](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


- [FIA form 652](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036402/homologation_form_number_652_group_4.pdf>) · pages 1, 2, 5, 6, 8, 13, 15, 20 and 21. Wheelbase 2,473 mm, overall length 4,530 mm, tracks 1,410 and 1,430 mm, front and rear widths 1,650 and 1,690 mm. Page 5 supplies the four ratios and final drive.

- [Turbo side drawing](<https://getoutlines.com/blueprints/car/saab/saab-99-turbo.gif>) · [Other elevations](<https://www.the-blueprints.com/modules/vectordrawings/preview-wm/1978_saab_99_turbo.jpg>) · [Rally front](<https://i.pinimg.com/originals/d8/fd/3a/d8fd3ad37220db8a21cb0ccd5d0b0349.jpg>) · [Rear quarter](<https://i.pinimg.com/originals/b4/ac/df/b4acdf735c11dd9830afba0db749fe77.jpg>) · [Competition body](<https://www.kolesa.ru/uploads/bnnews/2014/12/18/61017bfbed8d4bb6cce0253d8a00ddb0.jpg>) · [Open bonnet](<https://upload.wikimedia.org/wikipedia/commons/e/ea/Saab_99_Turbo_Rally.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original>).

The [side elevation and end views](<https://www.ebay.com/itm/205398297965>) set the overall shape. The [competition side photograph](<https://www.flickr.com/photos/93207294@N04/50583071516>) shows the vent direction and wheel openings. The [period front three-quarter photograph](<https://retrorides.com.au/news/rear-view-saab-99-turbo/>) and [action view](<https://supportsaabcarmuseum.com/aktuellt/>) show the two lower lamps. I used the [three-quarter rear view](<https://totallythatstupid.com/2012/10/02/1978-saab-99-turbo-old-school-rally-rat/>) and [low rear view](<https://steamcommunity.com/sharedfiles/filedetails/?id=1977431044>) for the hatch, rear lip and wraparound clusters. The game uses its own markings.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts.

The [projected area comparison](projection.csv) samples 256 orthographic views across 32 headings, two elevations and 4 mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 0.200% of filled pixels. The largest loss was 0.817% overall and 0.046% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [extended tyre sweep](fulltravel.csv) checked 1,904 static poses at 10 mm height intervals. It includes every degree from −27° to 27° at the front. No tyre triangles intersected the body shell at these positions.

The [upper silhouette](profile.csv) was checked at 53 stations. The mean absolute difference from the calibrated image trace is 1.38 mm in model scale and the largest difference is 5 mm. The [calibration](profile.json) records how the photograph or drawing was scaled. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 0 | 0 |
| Largest sampled rim distance | 0.504 mm | 0.180 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 492,800 interior rays and the tested vertices. The [rim survey](edges.csv) checked 10,264 points across 44 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.986 mm. Proximity is checked separately from panel ownership.

The [headlight assembly](<https://stevemckelvie.wordpress.com/2014/12/04/progress-on-my-1979-saab-99/>), [reflector parts](<https://www.ebay.com/itm/166739938279>) and [mounted lights](<https://www.saabplanet.com/saab-99-ems-turbo-clarion-blomqvist-rally-car-replica/>) show separate pairs of reflectors. The seats turn with the nose. Their 36-sided rings match the edges of the new domes. The two driving lights sit on the bumper, with two additional stays for the night pair. The [rear housing](<https://www.ebay.com/b/Saab-Red-Rear-Car-Truck-Tail-Light-Assemblies/33716/bn_116908743>) and [other end view](<https://www.ebay.com/itm/365750209782>) show a narrow clear band above the red section, an amber side return and four small exposed screws. The screws cover a small fraction of the face in projection.

The [arch test](../../tests/classic318.test.cjs) checks all 33 stations on each opening, including the nearly vertical ends next to the sill. It checks the heights at the axle planes, inner returns and unchanged overall widths. The hatch keeps its heated glass and the side seals stay with their assigned panels.

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 114 source observations. The largest distance to a light's own cover triangle was 0.0221 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 66 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 6 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 5,094 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 64 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 800 tests.
