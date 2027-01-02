# Mamba TC · Round 430

[Compare 33 pairs](study.html) · [Play offline](Seed-Rally-86-430-Fleet-Solo.html) · [Earlier body study](../round339) · [Previous round](../round429)

The paired headlamps sit inside folded white surrounds. The new nose has a shorter top, a rounded lip and four recessed brake ducts. The doors carry separate sliding panes with guides and catches above fixed sills. A rolled roof inlet, deeper side intakes and flared wing supports follow the taper of the rear windows. Each rear light has two working bulbs and a passive central reflector. The game keeps its original name, emblems and paint.

![Mamba TC exterior and lamp details](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


The [FIA competition extension 02/01 ES](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_276_group_b.pdf#page=38) gives 4,092 mm overall, with 852 mm ahead of the front axle, 2,440 mm between axles and 800 mm behind the rear axle. The widths at the front and rear axles are 1,810 and 1,860 mm respectively. [Pages 43–46](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_276_group_b.pdf#page=43) show the adjustable upper intake, window materials, body and mechanical assemblies. The [base form](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_276_group_b.pdf#page=2) specifies a longitudinal mid-mounted four inclined 20 degrees to the left.

I used the [four-view drawing](<https://getoutlines.com/vector-drawings/32317/1986-1986-lancia-delta-drawings>) to check the profile, roof and plan, then compared the [cutaway](<https://supercarnostalgia.com/blog/lancia-delta-s4-corsa>) with the [competition nose](<https://retrorides.com.au/news/cars-that-changed-world-rallying-part-6-lancia-delta-s4/>), [low rear view](<https://radical-mag.com/2022/10/02/lancia-delta-s4/>) and [rear three-quarter view](<https://supercarnostalgia.com/blog/lancia-delta-s4-corsa>). Rally cars used several front covers and auxiliary lamp layouts. This version uses the open twin headlamps and a detachable rack.

[Left side](https://autogen.pl/cars/LancDelS4R/12.jpg) · [Front in flight](https://autogen.pl/cars/LancDelS4R/8.jpg) · [Rear](https://silodrome.com/lancia-delta-s4-group-b/) · [Right side](https://rmsothebys.com/auctions/lf19/lots/r0037-1985-lancia-delta-s4-rally/) · [Plan](https://autogen.pl/cars/LancDelS4R/14.jpg) · [Front left](https://supercarnostalgia.com/blog/lancia-delta-s4-corsa) · [Rear left](https://cdn.shopify.com/s/files/1/0905/5702/2506/files/1985-Lancia-Delta-S4-Rally-_7.jpg?v=1739228733) · [Rear right](https://www.mad4wheels.com/img/free-car-images/desktop/104/lancia-delta-s4-rally-1985-515362.jpg) · [Front detail](https://cdn.shopify.com/s/files/1/0905/5702/2506/files/1985-Lancia-Delta-S4-Rally-_11.jpg?v=1739228736)

The mean image distance across 247 landmarks changed from 8.07 to 7.89 source pixels. It fell in 5 of 9 views.  The largest remaining offset is 40.92 pixels at the scoop corner mark in view 5. These image measurements are sensitive to the camera fit, curved outlines and the choice of anchor. In particular, the apparent position of the quarter intake in the overhead photograph differs from the marks in the side views. I retained the side opening and checked its lower edge against the rear wheel opening.

The [opening check](openings.csv) moved 4 panels one at a time through 1,028 nonzero positions. There were no intersections with the fixed structure, mechanical assembly or tyres at the four tested suspension heights in those poses. The closed stop can include contact along mating edges and trim. The sweep does not cover simultaneous openings or a deformed chassis. The sliding panes and mirrors follow the front doors, the sills stay fixed and the wing follows the rear cover. The inner arch returns now clear the cage and suspension when the front and rear covers lift. The [shell and glass boundary check](boundaries.csv) found a rear loop with 108 vertices and a front loop with 126. These edges follow the underside and the wheel openings.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts. The envelopes include the outer apron, wheel arch, side intake, sill and inner returns.

The [projected area comparison](projection.csv) samples 256 orthographic views across 32 headings, two elevations and 4 mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 2.442% of filled pixels. The largest loss was 5.511% overall and 1.614% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [extended tyre sweep](fulltravel.csv) checked 1,904 static poses at 10 mm height intervals. It includes every degree from −27° to 27° at the front. No tyre triangles intersected the body shell at these positions.

The [camera comparisons](cameras.jpg) use the same picks and transforms as round 339. The study covers 247 marks in 9 views. The six shown include view 5, which has the largest average offset (10.93 source pixels). Image resolutions differ. The full table lists each observation. Each [projected point](profile.csv) comes from the nearest triangle to an earlier 3D landmark. The [coordinates and cameras](profile.json) exclude wheel centres. Reused landmarks give a local check of the fitted model, including hidden points. They do not measure the accuracy of every contour. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 0 | 0 |
| Largest sampled rim distance | 2.001 mm | 0.170 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 533,600 interior rays and the tested vertices. The [rim survey](edges.csv) checked 5,648 points across 40 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.170 mm. Proximity is checked separately from panel ownership.

The inner and outer pairs of round lights have different depths and angles. The fluted side lenses have their own seals. I compared the [Monte Carlo lights](<https://src.es/en/blogs/blog/round-1-of-the-fia-world-rally-championship-1986>), [San Remo setup](<https://www.motorsportmagazine.com/articles/rally/1986-monte-carlo-rally-how-henri-toivonen-won-with-a-lancia-shaped-like-a-banana/>) and [bracket positions](<https://silodrome.com/lancia-delta-s4-group-b/>). The game uses four supplementary lamps on two brackets. Each unit has a stepped bowl, collar and curved front.

The [rear light with the lens removed](<https://www.ebay.com/itm/402271159613>) shows two sockets. The [loose lens](<https://www.ebay.com/itm/402271159613>) shows the raised reflector between them. The upper amber section flashes. The lower red section changes intensity for tail and stop. The centre reflects light and has no bulb. The painted return now follows the edge of the complete lens. It previously obscured 25.74% of the rear lamp samples in the high-detail aperture check. No sampled points were hidden in this build. The [lamp tests](../../tests/signals380.test.cjs) check the coloured fields and side fluting. Depth, tint and beam brightness are estimates.

I also matched the [centres of the light units](lamp-centres.csv) directly to the photographs. This tracks the same component through each revision. The projected point is the lamp anchor, so the result includes camera error and the uncertainty of picking a centre in a photograph.

| Aperture | Picks | Previous mean (px) | Current mean (px) |
|---|---:|---:|---:|
| Headlamp | 4 | 11.45 | 6.11 |
| Outer lamp | 8 | 11.70 | 6.56 |
| Tail light | 9 | 9.00 | 5.13 |
| Combined | 21 | 10.49 | 5.86 |

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 72 source observations. The largest distance to a light's own cover triangle was 0.0000 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 60 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 3 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 4,594 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 66 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 803 tests.
