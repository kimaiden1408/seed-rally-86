# Tasman 6R · Round 431

[Compare 33 pairs](study.html) · [Play offline](Seed-Rally-86-431-Fleet-Solo.html) · [Earlier body study](../round340) · [Previous round](../round430)

The front wings now curve up behind slanted headlamps. The upper edge of the bumper turns back into the wings and frames two recessed indicators. New glass, a slimmer roof edge, a single flag mirror and lower arches change the side view. The rear lamps follow a curved tray beneath the new spoiler. The lower apron clears both tailpipes. The car keeps its original paint, badges and name.

![Tasman 6R exterior and lamp details](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


[FIA B-207, p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601080201/homologation_form_number_207_group_b.pdf#page=2) gives a 932 mm nose, 2,272 mm wheelbase and 1,087 mm tail for a total of 4,291 mm. [Extension 06/02 ET](https://historicdb.fia.com/sites/default/files/car_attachment/1601080201/homologation_form_number_207_group_b.pdf#page=32) sets the body widths at the front and rear axles to 1,706 and 1,750 mm. The game uses these five dimensions. The [profile drawing](https://getoutlines.com/blueprints/28368/1981-porsche-911-sc-tag-blueprints) and [four elevations](https://www.vector-templates.com/templates/show/porsche_911_sc_rs_rally_car_930/22255/) show related body versions. I used the competition photographs for the flares, spoiler and glass. The 1,309 mm roof crown is 11 mm lower than the nominal height estimate. Tracks, shut lines, bumper depths and tyre clearances depend on setup.

I used this [related four-view drawing](<https://www.the-blueprints.com/vectordrawings/show/22255/porsche_911_sc_rs_rally_car_930/>) for the shared cabin shape. The competition wings and tail differ. For those I used the FIA dimensions above, the aligned competition photographs below, a [front view with the lid raised](<https://www.twinsparkracing.com/shop/porsche-911-sc-rs-front-bumper/>), the [front quarter in motion](<https://www.elferspot.com/en/car/porsche-911-sc-rs-1984-3691755/>) and a [rear view](<https://www.motorious.com/articles/handpicked/1984-porsche-911-sc-rs-gruppe-b/>). The nose turns back from the centre. I measured the 406 mm half-width at the leading edge and the 730 mm cross-section half-width 107 mm farther back. The roof rail moved 8 mm inboard, changing the estimated half-width from 573 mm to 565 mm. The [two-section test](../../tests/bodywork.test.cjs) checks the actual vertices and interpolated width. The 2% tolerance and the published wheelbase, overhangs and axle widths are unchanged. The white competition car has a single mirror, an extended rubber spoiler lip and a small towing eye below the rear reflector.

[Right profile](https://www.stuttcars.com/wp-content/uploads/2024/09/1984-porsche-911-sc-rs-gruppe-b-evolutionsserie-10.jpg) · [Front](https://www.stuttcars.com/wp-content/uploads/2024/05/1984-Porsche-911-SC-RS-10.jpg) · [Rear](https://www.stuttcars.com/wp-content/uploads/2024/05/1984-Porsche-911-SC-RS-8.jpg) · [Right with pod](https://www.stuttcars.com/wp-content/uploads/2024/05/1984-Porsche-911-SC-RS-11.jpg) · [Left with pod](https://www.stuttcars.com/wp-content/uploads/2024/05/1984-Porsche-911-SC-RS-6.jpg) · [Low front right](https://www.stuttcars.com/wp-content/uploads/2024/05/1984-Porsche-911-SC-RS-7.jpg) · [High front right](https://www.stuttcars.com/wp-content/uploads/2024/05/1984-Porsche-911-SC-RS-9.jpg) · [Rear left](https://www.stuttcars.com/wp-content/uploads/2024/09/1984-porsche-911-sc-rs-gruppe-b-evolutionsserie-1.jpg) · [Rear right](https://www.stuttcars.com/wp-content/uploads/2024/09/Porsche-Broad-Arrow-954-01.jpg) · [Low front left](https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/dd36d839-d8fa-4607-8455-36cb327884cd/art-mg-porsche911scrs02.jpg)

The mean image distance across 289 landmarks changed from 6.45 to 6.12 source pixels. It fell in 10 of 10 views.  The largest remaining offset is 32.89 pixels at the wing front mark in view 3. These image measurements are sensitive to the camera fit, curved outlines and the choice of anchor. The spoiler's leading edge is particularly sensitive to height. The marked upper face and the lower edge are separated by the thickness of the blade. That difference remains in the comparison.

The [opening check](openings.csv) moved 4 panels one at a time through 1,028 nonzero positions. There were no intersections with the fixed structure, mechanical assembly or tyres at the four tested suspension heights in those poses. The closed stop can include contact along mating edges and trim. The sweep does not cover simultaneous openings or a deformed chassis. The single mirror moves with the door. The side sills stay attached to the body. The rear grille and spoiler move with the engine lid. The [boundary survey](boundaries.csv) found no open edges in the combined shell and glazing at a 0.1 mm vertex tolerance.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts. I also tested the [exhaust outlets](outlets.csv) against the body. The rear apron now rises over each tip. A rear-facing check casts 240 parallel rays around each outer rim at a radius of 34.5 mm. The apron previously hid 194 of 480 rim samples and caused 132 tip–shell triangle crossings. Both counts fell to zero.

The [projected area comparison](projection.csv) samples 256 orthographic views across 32 headings, two elevations and 4 mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 2.740% of filled pixels. The largest loss was 6.389% overall and 0.838% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [extended tyre sweep](fulltravel.csv) checked 1,904 static poses at 10 mm height intervals. It includes every degree from −27° to 27° at the front. No tyre triangles intersected the body shell at these positions.

The [camera comparisons](cameras.jpg) use the same picks and transforms as round 340. The study covers 289 marks in 10 views. The six shown include view 3, which has the largest average offset (12.72 source pixels). Image resolutions differ. The full table lists each observation. Each [projected point](profile.csv) comes from the nearest triangle to an earlier 3D landmark. The [coordinates and cameras](profile.json) exclude wheel centres. Reused landmarks give a local check of the fitted model, including hidden points. They do not measure the accuracy of every contour. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 0 | 0 |
| Largest sampled rim distance | 0.373 mm | 0.220 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 566,400 interior rays and the tested vertices. The [rim survey](edges.csv) checked 6,592 points across 32 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.176 mm. Proximity is checked separately from panel ownership.

The [headlamp assembly](<https://www.ebay.com/itm/153928368139>) shows the inclined glass and steel ring. I used that tilt in the wings, domed the glass, formed the inner seats and changed the retaining screws. The bumper lamps have fluted lenses in angled trays. This car has brake cooling ducts below the lamps. There is no separate daytime fog unit in those ducts. The night setup follows the four-lamp pods in [snow](<https://thememorabiliaexperience.com/collections/race-car-parts/products/1980s-porsche-911-rally-original-light-ramp>) and [on stage](<https://supercarnostalgia.com/blog/porsche-911-sc-rs-954>). The controls in the gallery describe the inputs.

I compared the [rear assembly drawing](<https://www.aasesales.com/products/e5i-ss158-b52-95i-108190>), [bare tray](<https://www.pelicanparts.com/More_Info/91163194000.htm?pn=911-631-940-00-OEM>) and [loose lens](<https://www.pelicanparts.com/More_Info/91163194900.htm?pn=911-631-949-00-M253&SVSVSI=4258&KeepHeader=N>). The inner red sections, the narrow clear reversing section and the amber outer section follow the shape of the rear wings. The three fastening positions and the outside return follow the lens surface. Internal reflector shape, lens curvature and tint are estimates.

I also matched the [centres of the light units](lamp-centres.csv) directly to the photographs. This tracks the same component through each revision. The projected point is the lamp anchor, so the result includes camera error and the uncertainty of picking a centre in a photograph.

| Aperture | Picks | Previous mean (px) | Current mean (px) |
|---|---:|---:|---:|
| Headlamp | 11 | 17.34 | 9.07 |
| Indicator | 11 | 6.83 | 3.40 |
| Tail light | 8 | 25.79 | 24.08 |
| Combined | 30 | 15.74 | 10.99 |

I projected every lens vertex through the same cameras and measured the distance from the centre of the [projected bounds](apertures.csv) to the same mark. This accounts for the change in apparent centre as a wraparound lamp turns away from the camera. The calculation uses the complete lens before occlusion by trim.

| Projected lens | Picks | Previous mean (px) | Current mean (px) |
|---|---:|---:|---:|
| Headlamp | 11 | 17.29 | 9.02 |
| Indicator | 11 | 6.53 | 2.95 |
| Tail light | 8 | 10.30 | 8.70 |
| Combined | 30 | 11.48 | 6.71 |

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 84 source observations. The largest distance to a light's own cover triangle was 0.0002 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 48 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 9 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 5,094 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 66 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 803 tests.
