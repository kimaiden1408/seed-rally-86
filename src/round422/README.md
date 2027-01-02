# Caisson 6x6 · Round 422

[Compare 31 pairs](study.html) · [Play offline](Seed-Rally-86-422-Fleet-Solo.html) · [Earlier body study](../round330) · [Previous round](../round421)

The pressed front wings roll over the lamp trays and turn down at the steps. The radiator guard has formed edges around nine openings and inset slanted mesh behind the central rows. The cab has a revised radius on both side windows, articulated mirror brackets and stitched edges over the canvas. The rear bed sits on separate sills, with drop plates for the lamp carrier and paired, angled mud flaps. The outer wheels have staggered tread and turned steel rims. The ten tyres retain the original axle spacing and loaded radius.

![Caisson 6x6 exterior and lamp details](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


- [K10 vehicle and elevated view](https://baarticleaf.tistory.com/entry/K10-%EC%A0%9C%EB%8F%85%EC%B0%A8-Decontamination-truck-Vehicle) · [2008 photographs](https://m.blog.naver.com/wkfyd0188/220163555309) · [Front, left and right views](https://m.blog.naver.com/wkfyd0188/150047653946) · [Equipment and rear](https://m.blog.naver.com/wkfyd0188/220162538427).

The [right side](<https://baarticleaf.tistory.com/entry/K10-%EC%A0%9C%EB%8F%85%EC%B0%A8-Decontamination-truck-Vehicle>), [low front corner](<https://m.blog.naver.com/wkfyd0188/220162538427>), [opposite side](<https://blog.naver.com/dapapr/110106891839>) and [stationary side view](<https://m.blog.naver.com/wkfyd0188/220163555309>) show the cab overhang, fender returns, side of the deck, tank supports and storage boxes. The [elevated reference and measurements](../round330) set the major stations. The [family views](<https://www.the-blueprints.com/blueprints/trucks/trucks-cars/77543/view/kia_k511a1_25ton_6x6/>) show a different body on a related platform. I used them only to check general cab proportions. I could not verify a dimensioned production drawing for this particular body.

The first study uses positive lateral coordinates on the truck's right. The game uses the opposite sign. The projection now applies that conversion before locating the external air cleaner. The photo and elevated illustration disagree at the roof. Their fitted image distances give different constraints on cab height. I retained the established height and tank volume. The smaller changes to the fenders and cab fittings leave the overall projection nearly unchanged.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 110 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. Caisson has separate inner and outer rear tyres on each side of both tandem axles. The test checks their tread against the bed, steps and stamped wings as well as the cab shell. It does not simulate suspension linkages or impacts.

The [projected area comparison](projection.csv) samples 128 orthographic views across 32 headings, two elevations and 2 mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 0.057% of filled pixels. The largest loss was 0.874% overall and 0.009% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [extended tyre sweep](fulltravel.csv) checked 2,006 static poses at 10 mm height intervals. It includes every degree from −27° to 27° at the front. No tyre triangles intersected the body shell at these positions.

The [camera comparisons](cameras.jpg) use the same picks and transforms as round 330. View 1 has 21 marks with a mean offset of 6.91 pixels. View 2 has 9 marks with a mean offset of 9.72 pixels. Each [projected point](profile.csv) comes from the nearest triangle to an earlier 3D landmark. The [coordinates and cameras](profile.json) exclude wheel centres. Reused landmarks give a local check of the fitted model, including hidden points. They do not measure the accuracy of every contour. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 0 | 0 |
| Largest sampled rim distance | 1.000 mm | 0.180 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 328,000 interior rays and the tested vertices. The [rim survey](edges.csv) checked 5,296 points across 48 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.180 mm. Proximity is checked separately from panel ownership.

The [service lights and indicators](<https://m.blog.naver.com/wkfyd0188/220162538427>) sit on separate wing panels. Each 32-sided main lens has a narrow rolled band, three screws and a stepped socket. The indicator has a chord above a metal half shield with two fixings. The [rear view](<https://www.dvidshub.net/image/9892071/champion-brigade-decon-training-busan-port>) is too distant to resolve the exact internal optics. I retained the established red, amber and clear order and used 24-sided domes with raised retaining lips. The smaller high discs remain passive. Their cups now meet a plate spanning the end of the deck. New sill mounts close a 73 mm gap in the surface path between the cab and the rear body.

The [wheel test](../../tests/special330.test.cjs) checks smooth and treaded tyres on both sides and all three lateral positions. Every mesh edge has two oppositely directed uses. The [lamp test](../../tests/service406.test.cjs) checks the clipped amber face against the pressed shield. The overhead wipers now leave 0.3 mm between separate moving blade sections.

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 60 source observations. The largest distance to a light's own cover triangle was 0.0001 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 72 individual lamp failures. The [panel tests](travel.csv) cover 594 poses and [release tests](release.csv) cover 66 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 4,900–7,766 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 62 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 800 tests.
