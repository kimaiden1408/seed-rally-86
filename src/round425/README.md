# Ballista V10 · Round 425

[Compare 35 pairs](study.html) · [Play offline](Seed-Rally-86-425-Fleet-Solo.html) · [Earlier body study](../round334) · [Previous round](../round424)

The raised nose has a fuller tip, an inset joint at the tub and two shaped pylon brackets. The front plane reaches both end fences and the curved red flaps carry thin folded trailing edges. The side vanes sweep forward over the two cooling inlets. A rolled airbox mouth, raised deflector, rounded mirror shells, wheel lips and valves, cutaway wing endplates and tapered diffuser fences revise the profile from above and behind.

![Ballista V10 exterior and lamp details](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


The intended car is the **1996 Jordan 196** driven by Colin McRae at Silverstone. This corrects entry 54 in the historical [Round 106 list](../round106/reference.json). [The on-track photograph](https://www.gettyimages.com/detail/news-photo/formula-1-testing-silverstone-great-britain-colin-mcrae-the-news-photo/2229334189) and [the test with Martin Brundle](https://www.motorsportretro.com/2012/04/video-colin-mcrae-tests-jordan-formula-1-car/) establish the occasion. The game keeps the name Ballista V10, number 54, its own driver, lettering, symbols and tyre marks.
The [side drawing](https://getoutlines.com/blueprints/12385/1996-jordan-196-f1-formula-blueprints) informed the profile check. The six cameras use the [restored rolling chassis](https://gpcars4sale.com/car/f1-jordan-196-original-rolling-chassis-1996-rubens-barrichello-2/). Both game builds use the same camera at each position. The photo links below lead to the publisher. The rolling chassis, race car and test car can differ in wing setting, rubber, controls and trim.

I compared the [plan and elevation](<https://kr.pinterest.com/pin/1074390054878700020/>), [front and top](<https://gpcars4sale.com/car/f1-jordan-196-original-rolling-chassis-1996-rubens-barrichello-2/>), [flap and pylon close-up](<https://gpcars4sale.com/car/f1-jordan-196-original-rolling-chassis-1996-rubens-barrichello-2/>), [airbox](<https://rmsothebys.com/auctions/pa19/lots/r0072-1996-jordan-196-formula-1/>), [side in motion](<https://www.flickr.com/photos/antsphoto/5016895163>) and [low rear](<https://rmsothebys.com/auctions/pa19/lots/r0072-1996-jordan-196-formula-1/>). The largest remaining offsets include the kick-up ahead of the rear wheel. Camera calibration, tyre deflection and setup vary. The six photo fits carry the same marks as the earlier survey, including the rear-light centre.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts. The fixed geometry includes the two wings, vanes, floor, mirrors and impact box. The separate [moving assembly check](axles.csv) uses [pose sampling](axles.js) from the game. It exercises 130 configurations to ±0.30 radians on stage and ±28 degrees on the stand. The [wheel and suspension test](wheeltravel.csv) covered 2,080 poses with four spin angles each. It detected no cuts outside the chassis pickup and wheel-centre connections.

The [projected area comparison](projection.csv) samples 128 orthographic views across 32 headings, two elevations and 2 mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 0.395% of filled pixels. The largest loss was 2.714% overall and 0.007% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [extended tyre sweep](fulltravel.csv) checked 1,904 static poses at 10 mm height intervals. It includes every degree from −27° to 27° at the front. No tyre triangles intersected the body shell at these positions.

The [camera comparisons](cameras.jpg) use the same picks and transforms as round 334. View 1 has 35 marks with a mean offset of 4.40 pixels. View 2 has 38 marks with a mean offset of 3.56 pixels. View 3 has 12 marks with a mean offset of 3.84 pixels. View 4 has 52 marks with a mean offset of 3.30 pixels. View 5 has 39 marks with a mean offset of 5.11 pixels. View 6 has 36 marks with a mean offset of 5.02 pixels. Each [projected point](profile.csv) comes from the nearest triangle to an earlier 3D landmark. The [coordinates and cameras](profile.json) exclude wheel centres. Reused landmarks give a local check of the fitted model, including hidden points. They do not measure the accuracy of every contour. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 0 | 0 |
| Largest sampled rim distance | 1.225 mm | 0.130 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 56,000 interior rays and the tested vertices. The [rim survey](edges.csv) checked 448 points across 4 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.130 mm. Proximity is checked separately from panel ownership.

There is one rear rain light and no road lighting or indicators. A tapered casing sits in the lower wing notch on a saddle that reaches the central crash structure. Clipped corners, a dark shoulder and a curved ribbed red lens replace the flat cover. Flute spacing, housing depth and small fasteners are inferred. The circuit remains on the wet-weather switch and shared replay state. The [component tests](../../tests/special334.test.cjs) check face relief and reach into the casing. The [release test](release.csv) detaches this fitting independently of the wing. The car has no hinged lamp panels.

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 6 source observations. The largest distance to a light's own cover triangle was 0.0000 mm.
- The [switch tests](switches.csv) exercised 84 states across six builds. The [damage tests](damage.csv) include 6 individual lamp failures. The [release tests](release.csv) cover 6 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 time steps with indicators suppressed.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 9,741–12,951 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 70 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 802 tests.
