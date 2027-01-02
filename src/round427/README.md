# Vespera SC · Round 427

[Compare 33 pairs](study.html) · [Play offline](Seed-Rally-86-427-Fleet-Solo.html) · [Earlier body study](../round336) · [Previous round](../round426)

This study follows the 1984 Evolution 2 with the quick-release four-lamp pod. The new bonnet ends farther back at its corners. A rounded splitter projects beyond the radiator opening. The slimmer windscreen posts, revised double roof pressing and engine-cover seal carry the outline down to a curved rear wing. The door mirrors, window slider, fuel cap, folded arch lips and flexible rear flaps also changed.

![Vespera SC exterior and lamp details](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


The FIA [B-210 base form](https://historicdb.fia.com/sites/default/files/car_attachment/1662976801/homologation_form_number_210_group_b.pdf#page=2) gives the axle spacing of 2,440 mm and front overhang of 895 mm. The [21/02 ET dimensions](https://historicdb.fia.com/sites/default/files/car_attachment/1662976801/homologation_form_number_210_group_b.pdf#page=100) put the rear overhang at 642 mm. The shell, splitter and wing therefore span 3,977 mm, excluding the detachable lamp pod. The measured flare widths are 1,740 mm over the front axle, 1,810 mm over the rear and 1,820 mm just ahead of it. The roof datum remains 1,240 mm.

I checked the [four-view rally drawing](<https://www.the-blueprints.com/vectordrawings/show/29360/lancia_rally_037_group_b/>), the [twin front lamps and pod](<https://www.spotmodel.com/newsbanner.php?id=399>), the [detached carrier](<http://www.thefitgarage.com/fit-garage-sale/lancia-delta-integrale-lamp-pod>) and the rear of the [open competition body](<https://www.reddit.com/r/carporn/comments/g4q8rg/1984_lancia_037_rally_evo_2_group_b/>). The earlier drawing and alternate pod help identify body lines and component design. The extension form and the eight photos below take priority for the later shell, flap shape and lamp layout.

[Left side](https://images.girardo.com/girardo/image/upload/2021/09/lancia037final-full97-copy.jpg) · [Front](https://images.girardo.com/girardo/image/upload/2021/09/lancia037final-full128-copy.jpg) · [Rear](https://images.girardo.com/girardo/image/upload/2021/09/lancia037final-full141-copy.jpg) · [Front right](https://images.girardo.com/girardo/image/upload/2021/09/lancia037final-full129-copy.jpg) · [Front left, high](https://images.girardo.com/girardo/image/upload/2021/09/lancia037final-full121-copy.jpg) · [Rear left](https://images.girardo.com/girardo/image/upload/2020/08/1280-137.jpg) · [Right side](https://images.girardo.com/girardo/image/upload/2021/09/lancia037final-full136-copy.jpg) · [Front, high](https://images.girardo.com/girardo/image/upload/2021/09/lancia037final-full139-copy.jpg)

The mean image distance across 253 landmarks changed from 7.80 to 6.10 source pixels. It fell in 7 of 8 views. View 3 changed from 2.62 to 2.74. The largest remaining offset is 22.39 pixels at the screen foot mark in view 6. These image measurements are sensitive to the camera fit, curved outlines and the choice of anchor. The duplicated exhaust point in the right profile uses both outlet centres on the actual exhaust side. The earlier coordinate table put both on the opposite side. Wheel marks use rim triangles. The comparison uses the same rules on both builds.

The [opening check](openings.csv) moved 4 panels, including both clamshells, one at a time through 612 nonzero positions. There were no intersections with the fixed structure, mechanical assembly or tyres at the four tested suspension heights in those poses. The closed stop can include contact along mating edges and trim. The sweep does not cover simultaneous openings or a deformed chassis. The mesh retains two deliberate openings under the space frames. The 180 free edges follow the [underside layout](../round336/boundaries.csv). The front opening ends at the revised nose.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts. That check covers the arch returns, lower valance, clamshell rebate and rear flaps.

The [projected area comparison](projection.csv) samples 128 orthographic views across 32 headings, two elevations and 2 mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 1.904% of filled pixels. The largest loss was 5.176% overall and 1.694% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [extended tyre sweep](fulltravel.csv) checked 1,904 static poses at 10 mm height intervals. It includes every degree from −27° to 27° at the front. No tyre triangles intersected the body shell at these positions.

The [camera comparisons](cameras.jpg) use the same picks and transforms as round 336. The study covers 253 marks in 8 views. The six shown include view 4, which has the largest average offset (8.07 source pixels). Image resolutions differ. The full table lists each observation. Each [projected point](profile.csv) comes from the nearest triangle to an earlier 3D landmark. The [coordinates and cameras](profile.json) exclude wheel centres. Reused landmarks give a local check of the fitted model, including hidden points. They do not measure the accuracy of every contour. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 0 | 0 |
| Largest sampled rim distance | 3.150 mm | 0.170 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 644,800 interior rays and the tested vertices. The [rim survey](edges.csv) checked 7,128 points across 64 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.169 mm. Proximity is checked separately from panel ownership.

The separate inner and outer wells now have different depths. A stepped black collar and a metal lip follow the crowned glass, including its sideways rake. The removable bank has four individual bowls, an arched upper shroud and retaining clips. I preserved the front lighting circuits including the clear bumper window. Its use as a fog lamp is a game assumption. The [isolated round lens](<https://pitlanemotorsport.com/en/prodotto/lancia-037-rear-lights-pair/>) and the rear photograph show the amber and red areas divided by a raised reflector. Their shared split follows the actual polygon at each resolution. No strip lies over the illuminated area. The two screws engage the outside of the bezel.

The [signal test](../../tests/signals380.test.cjs) checks the continuous emitter course, end transitions and winding of the flutes. It also checks that the formed amber lenses remain visible while the flasher is off, including Ardent's bumper lenses. Optical depths, the housing details and the front wing transition are estimates from the images.

I also matched the [centres of the light units](lamp-centres.csv) directly to the photographs. This tracks the same component through each revision. The projected point is the lamp anchor, so the result includes camera error and the uncertainty of picking a centre in a photograph.

| Aperture | Picks | Previous mean (px) | Current mean (px) |
|---|---:|---:|---:|
| Outer beam | 10 | 10.29 | 4.09 |
| Inner beam | 8 | 5.00 | 2.54 |
| Pod outer | 10 | 3.48 | 2.46 |
| Pod inner | 8 | 2.25 | 1.85 |
| Indicator | 10 | 13.46 | 3.82 |
| Side repeater | 8 | 10.09 | 3.11 |
| Tail lamp | 6 | 4.42 | 3.87 |
| Combined | 60 | 7.29 | 3.12 |

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 108 source observations. The largest distance to a light's own cover triangle was 0.0001 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 96 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 12 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 4,594 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 66 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 803 tests.
