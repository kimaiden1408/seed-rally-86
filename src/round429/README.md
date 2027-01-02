# Halberd X4 · Round 429

[Compare 33 pairs](study.html) · [Play offline](Seed-Rally-86-429-Fleet-Solo.html) · [Earlier body study](../round338) · [Previous round](../round428)

The Halberd now has a rounder front clamshell, a narrower roof and a deeper curve across the windscreen. The bonnet vents sit farther forward. The lenses sit inside formed wells on the wings. At the back, the bumper projects 124 mm past the revised tail panel, and the quarters rise into the wing. Each mirror has a folded edge and a convex glass insert. The door pulls, locks, sill edges, lifting points and wheel openings also changed. The original number, arrow emblem and colours stay on the car.

![Halberd X4 exterior and lamp details](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


The [B-280 homologation papers](https://historicdb.fia.com/sites/default/files/car_attachment/1601077501/ford_rs_200_homologation_280_group_b_-_full_copy.pdf#page=2) give 778 mm for the front overhang, a 2,530 mm wheelbase and a 692 mm rear overhang. Total length is 4,000 mm. Width at the axles is 1,772 and 1,785 mm front and rear. The four-cylinder engine is behind the crew and leans 23 degrees. The [competition car photographed by Peter Singhof for Artcurial](https://www.artcurial.com/ventes/4058/lots/6-a) is chassis 015, registration B200 YOO. I used this left-hand-drive car for the details and stance.

I compared the [four-view drawing](<https://www.the-blueprints.com/vectordrawings/show/1478/ford_rs200/>) with the [rally body](<https://petrolicious.com/blogs/articles/the-engineer-behind-fords-rs200-rally-car-gave-it-the-future-the-factory-never-could>), the [upper rear screens](<https://www.squadralupo.com/inventories/1986-ford-rs200/>) and the nine photographs of chassis 015 below. The [first page of the homologation form](https://historicdb.fia.com/sites/default/files/car_attachment/1601077501/ford_rs_200_homologation_280_group_b_-_full_copy.pdf#page=1) shows the two opposing corners. The competition photographs determine the trim, stance and fit of the separate panels.

[Left side](https://www.artcurial.com/item-images/FR/479/10690479_Vue%2005.jpg) · [Front](https://www.artcurial.com/item-images/FR/479/10690479_Vue%2006.jpg) · [Rear](https://www.artcurial.com/item-images/FR/479/10690479_Vue%2007.jpg) · [Right side](https://www.artcurial.com/item-images/FR/479/10690479_Vue%2003.jpg) · [Front left](https://www.artcurial.com/item-images/FR/479/10690479_Vue%2004.jpg) · [Rear right](https://www.artcurial.com/item-images/FR/479/10690479_Vue%2002.jpg) · [Front right](https://www.artcurial.com/item-images/FR/479/10690479_Vue.jpg) · [Rear right high](https://www.artcurial.com/item-images/FR/479/10690479_Vue%2011.jpg) · [Front right high](https://www.artcurial.com/item-images/FR/479/10690479_Vue%2008.jpg)

The mean image distance across 313 landmarks changed from 6.56 to 6.19 source pixels. It fell in 8 of 9 views. View 2 changed from 4.34 to 4.59. The largest remaining offset is 22.46 pixels at the tail end mark in view 8. These image measurements are sensitive to the camera fit, curved outlines and the choice of anchor. The points at the ends of the front and rear aprons are particularly sensitive to which point on the rounded edge is picked.

The [opening check](openings.csv) moved 4 panels one at a time through 1,028 nonzero positions. There were no intersections with the fixed structure, mechanical assembly or tyres at the four tested suspension heights in those poses. The closed stop can include contact along mating edges and trim. The sweep does not cover simultaneous openings or a deformed chassis. The rear end of each bonnet seam clears the wiper. The front apron turns into the arch, and the outer shell stays painted behind the rear tyre. A [side-on check](corners.csv) sampled 2,888 rays near these two junctions, across both sides. Each one reached the shell, apron or arch before any internal component. The bare shell and glass have [two boundary loops](boundaries.csv) around the wheel openings and floor returns, with 132 and 134 vertices.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts. This check includes the separate arch returns and bumper corners.

The [projected area comparison](projection.csv) samples 256 orthographic views across 32 headings, two elevations and 4 mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 2.178% of filled pixels. The largest loss was 6.886% overall and 0.980% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [extended tyre sweep](fulltravel.csv) checked 1,904 static poses at 10 mm height intervals. It includes every degree from −27° to 27° at the front. No tyre triangles intersected the body shell at these positions.

The [camera comparisons](cameras.jpg) use the same picks and transforms as round 338. The study covers 313 marks in 9 views. The six shown include view 8, which has the largest average offset (9.70 source pixels). Image resolutions differ. The full table lists each observation. Each [projected point](profile.csv) comes from the nearest triangle to an earlier 3D landmark. The [coordinates and cameras](profile.json) exclude wheel centres. Reused landmarks give a local check of the fitted model, including hidden points. They do not measure the accuracy of every contour. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 108 | 0 |
| Largest sampled rim distance | 3.244 mm | 0.170 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 524,000 interior rays and the tested vertices. The [rim survey](edges.csv) checked 7,680 points across 40 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.170 mm. Proximity is checked separately from panel ownership.

The slanted front openings wrap around upright round beams. Their folded returns meet the glass, reflector and metal lip on the same axis. The low grilles follow the contour of the bumper and the amber covers have six ribs. I used the [four-spot installation](<https://www.iconicauctioneers.com/1986-ford-rs200-s-rec12002-1-stoneleigh-0223>) and [night equipment](<https://carbuzz.com/mid-engined-ford-rs200-history/>) for the spacing of the lamps, reflectors and collars. The inner pair sit slightly higher. The game shows clip-on covers for the lower pair in daylight, then simulates their removal when those lamps switch on.

The [loose rear lens](<https://newpartsonline.co.uk/new-genuine-left-hand-rear-lamp-mk1-sierra-cosworthrs500-5647-p.asp>) shows the four fields, fine ribbing and outer curve. A single lens now carries the two red sections, clear window and amber return. The rear grilles use the same folds as the bumper so the backing stays behind the mesh. The illumination and shell depths are estimates. The [signal test](../../tests/signals380.test.cjs) checks fluting and the continuity of the amber lens when the lamp is off.

I also matched the [centres of the light units](lamp-centres.csv) directly to the photographs. This tracks the same component through each revision. The projected point is the lamp anchor, so the result includes camera error and the uncertainty of picking a centre in a photograph.

| Aperture | Picks | Previous mean (px) | Current mean (px) |
|---|---:|---:|---:|
| Headlamp | 10 | 3.80 | 3.40 |
| Indicator | 10 | 11.77 | 7.17 |
| Cover | 10 | 6.75 | 5.97 |
| Tail light | 6 | 8.19 | 4.78 |
| Combined | 36 | 7.56 | 5.39 |

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 96 source observations. The largest distance to a light's own cover triangle was 0.0163 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 60 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 9 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 4,594 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 66 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 803 tests.
