# Bantam 6X · Round 432

[Compare 39 pairs](study.html) · [Play offline](Seed-Rally-86-432-Fleet-Solo.html) · [Earlier body study](../round341) · [Previous round](../round431)

The Bantam has narrower roof rails, a curved screen and a revised side-window outline. Folded guards follow each wheel, a ledge supports the front lamps and the rear fender closes against the lifting tail. The six night lamps move as one detachable assembly. The car keeps the Bantam name, original graphics and racing number.

![Bantam 6X exterior and lamp details](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


[FIA B-277, p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_277_group_b.pdf#page=2) gives 755 mm ahead of the front axle, 2,412 mm between the axles and 490 mm behind the rear axle. The 3,657 mm body spans 1,810 mm across the front wheels, 1,860 mm at its widest point and 1,846 mm across the rear wheels under the [05/01 ER correction](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_277_group_b.pdf#page=67). The car keeps a 1,350 mm roof below a 1,500 mm wing. The [period outline](https://getoutlines.com/blueprints/11130/1984-mg-metro-6r4-group-b-hatchback-blueprints) and [alternate elevations](https://getoutlines.com/blueprints/11131/1984-mg-metro-6r4-group-b-hatchback-blueprints) cover earlier bodywork. The competition photographs guided the box sections, intake lips, glazing, fences and blade.

I checked the [four-view drawing](<https://www.the-blueprints.com/vectordrawings/show/11740/mg_metro_6r4/>), [cutaway](<https://www.reddit.com/r/ThingsCutInHalfPorn/comments/kn6ui2/mg_metro_6r4_was_a_beast_in_group_b_rally_because/>) and [rear wing](<https://racecarsdirect.com/Advert/Details/100648/mg-metro-6r4>) against the side, rear and overhead photographs. The wing moved aft on tapered endplates. The front arch has a higher shoulder than the rear to clear the steered wheel. I adjusted the sliding window, release catches, fuel filler and intake lips, then rounded the leading edge of the front blade and turned its lower skirt around the corners.

[Left profile](https://www.ultimatecarpage.com/images/gallery/fos24/MG-Metro-6R4-179996.jpg) · [Front](https://images.collectingcars.com/069884/DSC06186.jpg) · [Rear](https://images.collectingcars.com/069884/DSC06266.jpg) · [Left on gravel](https://www.ultimatecarpage.com/images/gallery/goodwood2012/MG-Metro-6R4-95829.jpg) · [Right profile](https://racecarsdirect.com/Advert/Details/100648/mg-metro-6r4) · [High front right](https://www.ultimatecarpage.com/images/gallery/technoclassica2011/MG-Metro-6R4-99583.jpg) · [Low front right](https://www.ultimatecarpage.com/images/gallery/fos2011/MG-Metro-6R4-98225.jpg) · [Rear left](https://images.collectingcars.com/069884/DSC06292.jpg) · [Rear right](https://www.classicandsportscar.com/en-US/gallery/mg-metro-6r4-could-be-yours) · [Front left](https://images.collectingcars.com/069884/DSC06191.jpg) · [Right nose](https://images.collectingcars.com/069884/DSC06188.jpg)

The mean image distance across 426 landmarks changed from 7.72 to 7.61 source pixels. It fell in 8 of 11 views. View 1 changed from 5.04 to 5.13. View 4 changed from 5.51 to 5.53. View 5 changed from 5.94 to 5.98. The largest remaining offset is 28.68 pixels at the box corner mark in view 11. These image measurements are sensitive to the camera fit, curved outlines and the choice of anchor. For this comparison, tyre crown and rim observations use the corresponding wheel surfaces. The two lamp surveys below identify specific fixtures and visible edges separately.

The [opening check](openings.csv) moved 4 panels one at a time through 1,112 nonzero positions. There were no intersections with the fixed structure, mechanical assembly or tyres at the four tested suspension heights in those poses. The closed stop can include contact along mating edges and trim. The sweep does not cover simultaneous openings or a deformed chassis. The [start of each movement](first-motion.csv) adds 104 positions from 0.0004 to 0.071 radians. The [night sweep](night-opening.csv) covers another 700 open positions. Neither check found moving contacts. The bonnet clears the stationary rack. The lid carries the tail lamps and bumper centre while the outer guards stay with the shell.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts. The [inner shields](shields.csv) also cleared the 23,044 triangles in the mechanical reference pose. The [boundary loops](boundaries.csv) show the underside openings at the wheels.

The [projected area comparison](projection.csv) samples 256 orthographic views across 32 headings, two elevations and 4 mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 2.401% of filled pixels. The largest loss was 6.348% overall and 2.772% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [extended tyre sweep](fulltravel.csv) checked 1,904 static poses at 10 mm height intervals. It includes every degree from −27° to 27° at the front. No tyre triangles intersected the body shell at these positions.

The [camera comparisons](cameras.jpg) use the same picks and transforms as round 341. The study covers 426 marks in 11 views. The six shown include view 11, which has the largest average offset (10.54 source pixels). Image resolutions differ. The full table lists each observation. Each [projected point](profile.csv) comes from the nearest triangle to an earlier 3D landmark. The [coordinates and cameras](profile.json) exclude wheel centres. Reused landmarks give a local check of the fitted model, including hidden points. They do not measure the accuracy of every contour. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 24 | 0 |
| Largest sampled rim distance | 3.276 mm | 0.170 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 840,800 interior rays and the tested vertices. The [rim survey](edges.csv) checked 7,696 points across 52 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.163 mm. Proximity is checked separately from panel ownership.

The [front lamp](<https://i.ebayimg.com/images/g/NtUAAeSwaStqbzXK/s-l1200.webp>) and the uncovered lights in view 6 show the backward rake of the glass. Each has a bent reflector cover, a metal rim and a rubber seat. The separate amber section turns back onto the wing. A lower front spoiler and two cradles sit beneath the grille. The [stage setup](<https://www.classicandsportscar.com/en-US/gallery/mg-metro-6r4-could-be-yours>), [competition photo](<https://www.alamy.com/1986-mg-metro-6r4-group-b-rally-car-on-the-forest-stage-with-driver-image159327744.html>) and [loose reproduction rack](<https://rallyreplica.co.uk/wp-content/uploads/2019/03/6r4-lamp-pod-1.png>) guided the six-lamp layout. Four driving lights sit above two lower ones. The low pair use the game's fog circuit.

I checked the [loose rear unit](<https://i.ebayimg.com/images/g/2JoAAeSw1wtq051a/s-l1200.webp>), [rear pair](<https://assets.bigcartel.com/product_images/285464916/IMG_20201119_164525__01.jpg?auto=format&fit=max&w=2000>), [other side](<https://assets.bigcartel.com/product_images/285464928/IMG_20201119_164533.jpg?auto=format&fit=max&w=2000>) and [corner profile](<https://assets.bigcartel.com/product_images/285464922/IMG_20201119_164655__01.jpg?auto=format&fit=max&w=2000>). The amber lens wraps under the clear reversing window and the inner corner of the red cover is a passive reflector. The rear fog lenses have separate screw heads and bright rims. The relay grouping, exact reflector curvature, tint, bulb positions and construction behind the glass remain estimates. I could verify the outer sections more reliably than the internal bulb carriers.

I also matched the [centres of the light units](lamp-centres.csv) directly to the photographs. This tracks the same component through each revision. The projected point is the lamp anchor, so the result includes camera error and the uncertainty of picking a centre in a photograph.

| Aperture | Picks | Previous mean (px) | Current mean (px) |
|---|---:|---:|---:|
| Fog | 6 | 5.01 | 4.52 |
| Front marker | 8 | 11.96 | 10.87 |
| Combined | 14 | 8.98 | 8.15 |

[Aperture edges](optical-edges.csv) use the same marks on the photos. The two inner front corners belong to the main lens and the two outer corners to its adjacent amber window. I used the extreme vertex along each corner diagonal, the lower inboard corner of the tail lamp and the outside end closest to its mid-height. A change in corner radius can move these picks.

| Mark | Views | Earlier mean (px) | Current mean (px) |
|---|---:|---:|---:|
| lamp outer | 12 | 11.02 | 10.24 |
| lamp bottom | 12 | 7.92 | 6.51 |
| rear lamp | 9 | 15.26 | 3.28 |
| lamp inner | 10 | 4.44 | 2.97 |
| lamp high | 10 | 7.19 | 6.30 |
| rear inner | 6 | 3.13 | 2.34 |
| Combined | 59 | 8.47 | 5.72 |

## Operation and cost

[Instrument panel](instruments.jpg) · [Cockpit during the stage launch](cockpit.jpg)

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 114 source observations. The largest distance to a light's own cover triangle was 0.0001 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 78 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 9 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 4,594 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 78 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 803 tests.
