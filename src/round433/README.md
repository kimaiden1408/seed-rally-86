# Corbeau Maxi · Round 433

[Compare 37 pairs](study.html) · [Play offline](Seed-Rally-86-433-Fleet-Solo.html) · [Earlier body study](../round342) · [Previous round](../round432)

The Corbeau now has a lower lip around each wheel, a revised screen and side glass, a deeper side inlet and a lower roof spoiler. The front lighting comprises two fixed rectangular headlamps, two bonnet-mounted driving lights and four bumper lights in paired pressed panels. The external markings remain fictional.

![Corbeau Maxi exterior and lamp details](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


The [March 1985 evolution of FIA B-267](https://historicdb.fia.com/sites/default/files/car_attachment/1589846401/homologation_form_number_267_group_b.pdf#page=21) places the front axle 602 mm behind the nose and the rear axle 668 mm ahead of the tail. The wheelbase is 2,430 mm, for a length of 3,700 mm. The wings span 1,599 mm over the front wheels and 1,769 mm over the rear wheels. The [photographs filed with the evolution](https://historicdb.fia.com/sites/default/files/car_attachment/1589846401/homologation_form_number_267_group_b.pdf#page=30) show the body and mechanical layout.

The [1985 rally drawing](<https://www.the-blueprints.com/vectordrawings/show/23320/renault_5_turbo_rallye/>) and [second four-view sheet](<https://getoutlines.com/blueprints/1986/1966-renault-5-turbo-rally-hatchback-blueprints>) differ in paint, wheel design and competition trim. The white, black and yellow car in views 1–11 supplies the main body details. The studio car in views 12–13 helps with the two return lips under the lights and the shelf below the door. I compared the window runners with the [blue car](<https://www.artcurial.com/item-images/fa2c0101-b418-11f0-b237-c3fd1f3678bc/PICTURE_CATALOG/080%20-%201985%20Renault%20Maxi%205%20turbo%20-%20Inv%205379%20-%20%20(33).jpg?w=700&force_webp=true>) and checked the rear pillar against the [open hatch](<https://tech-racingcars.wikidot.com/renault-5-maxi-turbo>). The body dimensions come from the homologation form.

[Left profile](https://www.artcurial.com/item-images/FR/480/10690480_Vue%2006.jpg?w=700&width=10&height=10&quality=50&blur=3&force_webp=true) · [Right profile](https://www.artcurial.com/item-images/FR/480/10690480_Vue%2005.jpg?w=700&width=10&height=10&quality=50&blur=3&force_webp=true) · [Front](https://www.artcurial.com/item-images/FR/480/10690480_Vue%2008.jpg?w=700&width=10&height=10&quality=50&blur=3&force_webp=true) · [Rear](https://www.artcurial.com/item-images/FR/480/10690480_Vue%2009.jpg?w=700&width=10&height=10&quality=50&blur=3&force_webp=true) · [High rear right](https://www.artcurial.com/item-images/FR/480/10690480_Vue%2002.jpg?w=700&width=10&height=10&quality=50&blur=3&force_webp=true) · [Low front left](https://www.artcurial.com/item-images/FR/480/10690480_Vue%2004.jpg?w=700&width=10&height=10&quality=50&blur=3&force_webp=true) · [Low front right](https://www.artcurial.com/item-images/FR/480/10690480_Vue%2007.jpg?w=700&width=10&height=10&quality=50&blur=3&force_webp=true) · [Low rear right](https://www.artcurial.com/item-images/FR/480/10690480_Vue%2010.jpg?w=700&width=10&height=10&quality=50&blur=3&force_webp=true) · [High front](https://www.artcurial.com/item-images/FR/480/10690480_Vue%2003.jpg?w=700&width=10&height=10&quality=50&blur=3&force_webp=true) · [Front left](https://www.artcurial.com/item-images/FR/480/10690480_Vue%2043.jpg?w=700&width=10&height=10&quality=50&blur=3&force_webp=true) · [High rear](https://www.artcurial.com/item-images/FR/480/10690480_Vue%2049.jpg?w=700&width=10&height=10&quality=50&blur=3&force_webp=true) · [Studio right](https://a.storyblok.com/f/118112/4100x2100/c9a7396dad/twinner_maxi5turbo_005.jpg) · [Studio front left](https://a.storyblok.com/f/118112/4100x2100/4aa3dddf35/twinner_maxi5turbo_004.jpg) · [Blue car, front](https://media.1815.io/topgear/i/full/2023/04/renault-5-maxi-turbo-statisch-voorkant.jpg) · [Rally rear left](https://a.storyblok.com/f/118112/3000x1988/fe064ac574/style_maxi5turbo_002.jpg)

The mean image distance across 592 landmarks changed from 6.30 to 6.12 source pixels. It fell in 15 of 15 views.  The largest remaining offset is 31.12 pixels at the low lip mark in view 13. These image measurements are sensitive to the camera fit, curved outlines and the choice of anchor. Tyre crown observations use the tyre surfaces for both versions. The competition pictures show the arch much closer to the tyre than the game can accommodate at full bump. The outside lip is now 16 mm lower at the front axle and 14 mm lower at the rear. The front wheel on the game car remains visibly farther from the lip at rest.

The [opening check](openings.csv) moved 4 panels one at a time through 540 nonzero positions. There were no intersections with the fixed structure, mechanical assembly or tyres at the four tested suspension heights in those poses. The closed stop can include contact along mating edges and trim. The sweep does not cover simultaneous openings or a deformed chassis. Another [104 positions](first-motion.csv) cover the first 0.071 radians of opening. The stationary socket clears the panel between the bonnet lights and the bottom door seam clears the fixed sill.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts. The [front and rear wheel guards](shields.csv) also clear 31,838 mechanical triangles in the reference pose.

The [projected area comparison](projection.csv) samples 128 orthographic views across 32 headings, two elevations and 2 mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 2.650% of filled pixels. The largest loss was 5.609% overall and 1.022% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [extended tyre sweep](fulltravel.csv) checked 1,904 static poses at 10 mm height intervals. It includes every degree from −27° to 27° at the front. No tyre triangles intersected the body shell at these positions.

The [camera comparisons](cameras.jpg) use the same picks and transforms as round 342. The study covers 592 marks in 15 views. The six shown include view 12, which has the largest average offset (8.74 source pixels). Image resolutions differ. The full table lists each observation. Each [projected point](profile.csv) comes from the nearest triangle to an earlier 3D landmark. The [coordinates and cameras](profile.json) exclude wheel centres. Reused landmarks give a local check of the fitted model, including hidden points. They do not measure the accuracy of every contour. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 0 | 0 |
| Largest sampled rim distance | 4.520 mm | 0.170 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 668,000 interior rays and the tested vertices. The [rim survey](edges.csv) checked 8,344 points across 56 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.162 mm. Proximity is checked separately from panel ownership.

I used the [separate glass](<https://i.ebayimg.com/images/g/Zm8AAeSwmrdprsQC/s-l1200.webp>), [complete unit](<https://classic-parts-finder.com/en/car-parts/renault/5-7-r5-siete-906/bodywork/pair-of-headlights_5775>) and [front close-up](<https://www.artcurial.com/item-images/fa54e5cc-b418-11f0-b237-c3fd1f3678bc/PICTURE_CATALOG/080%20-%201985%20Renault%20Maxi%205%20turbo%20-%20Inv%205379%20-%20%20(31).jpg?w=700&force_webp=true>) to separate the prism banks from the centre of the rectangular beam. The six round lamps have curved covers and metal retaining rings. The outboard units use a wider spreading pattern. I kept the lighter glass of the white car. The blue car has a more pronounced yellow tint. The top pair move with the bonnet, independently of the two bumper pairs.

The [rear quarter](<https://www.artcurial.com/item-images/FR/480/10690480_Vue%2010.jpg?w=700&force_webp=true>) shows the narrow red and amber cover beside the curved bank of outlet blades. [Opposite sides](<https://i.ebayimg.com/images/g/grQAAOSwJbJoXTwi/s-l1200.jpg>) and an [individual lens](<https://i.ebayimg.com/images/g/0H4AAeSwxLNqVe5u/s-l1200.webp>) show the angled colour boundary and through fasteners. The red areas share a single texture. The bumper retains its separate red fog lamps. Selecting reverse leaves the covers dark because this configuration has no clear reversing chamber. The switches, release tests and contact checks model this game's lighting circuits. The available sources do not establish original photometry or exact reflector dimensions.

I also matched the [centres of the light units](lamp-centres.csv) directly to the photographs. This tracks the same component through each revision. The projected point is the lamp anchor, so the result includes camera error and the uncertainty of picking a centre in a photograph.

| Aperture | Picks | Previous mean (px) | Current mean (px) |
|---|---:|---:|---:|
| Head | 14 | 3.23 | 1.44 |
| Drive | 14 | 4.51 | 3.71 |
| Pod | 14 | 6.95 | 5.12 |
| Fog | 14 | 3.49 | 3.36 |
| Blinker | 17 | 4.20 | 3.53 |
| Reflector | 10 | 4.86 | 4.15 |
| Combined | 83 | 4.51 | 3.52 |

[Aperture edge measurements](optical-edges.csv) project the upper inboard and lower outboard corners of the dip lenses. The rear measurements use the top, the outside end of the amber seam and the foot of each lens. The lens curvature affects where the projected extreme falls.

| Mark | Views | Earlier mean (px) | Current mean (px) |
|---|---:|---:|---:|
| head outside | 16 | 2.33 | 2.24 |
| lens top | 13 | 14.36 | 14.26 |
| tail join | 13 | 12.31 | 10.73 |
| lens toe | 13 | 12.02 | 9.42 |
| head inside | 10 | 5.88 | 3.72 |
| Combined | 65 | 9.22 | 8.01 |

## Operation and cost

[Instrument panel](instruments.jpg) · [Cockpit during the stage launch](cockpit.jpg)

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 108 source observations. The largest distance to a light's own cover triangle was 0.0148 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 84 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 18 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 4,594 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 74 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 803 tests.
