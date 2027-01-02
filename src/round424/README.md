# Palanquin 25D · Round 424

[Compare 35 pairs](study.html) · [Play offline](Seed-Rally-86-424-Fleet-Solo.html) · [Earlier body study](../round332) · [Previous round](../round423)

The early standard-roof ambulance has a new bonnet transition, curved upper windscreen trim and a rounder front door corner. The mirrors have tapered outer corners, a distinct lower pivot and a shaped rim. The two pulls have separate recessed mounts. The front wheel surround now divides at the exact door cut with a return into the wheel well on both panels. The formed lower intake has rolled edges, recessed vanes, vertical braces and tapered fog lamp sockets.

![Palanquin 25D exterior and lamp details](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


- [2007–15 body drawing](https://getoutlines.com/vector-drawings/607/2007-2015-hyundai-grand-starex-drawings) · [Registered elevations](https://drawingdatabase.com/tag/hyundai-grand-starex/) · [Conversion family](https://www.hyundai.com/kr/ko/vehicles/grand-starex-special/20my/ambulance.html)
- [Early front and side](https://www.beforward.jp/hyundai/grand-starex/bk213323/id/2709759) · [Opposite quarter](https://m.salecars.co.kr/search/detail/FB35E7D1D9F1FD482F344A60ACB32678) · [Liftgate and lamps](https://m.seobuk.org/search/detail/AAE9D353B3203C97EE05313FC29DDABF)

I checked the [early standard roof](<https://www.beforward.jp/hyundai/grand-starex/bg082481/id/1135350>), the [rear quarter and tailgate](<https://m.bongcar.com/search/detail/72E289B63CAB750233E47A4C6BBED45E>), [passenger version](<https://www.beforward.jp/hyundai/grand-starex/is02738/id/245921>) and [three-view drawing](<https://www.vector-templates.com/templates/show/hyundai_starex_imax/28165/>). High-roof conversions have different rear doors and roof fittings. They were excluded from the roof measurements.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts. The test includes the separate folded wheel openings, shoulder creases and both bumpers.

The [projected area comparison](projection.csv) samples 128 orthographic views across 32 headings, two elevations and 2 mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 0.034% of filled pixels. The largest loss was 0.371% overall and 0.000% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [extended tyre sweep](fulltravel.csv) checked 1,904 static poses at 10 mm height intervals. It includes every degree from −27° to 27° at the front. No tyre triangles intersected the body shell at these positions.

The [drawing comparison](profile.csv) follows the 68 points and sections in [round 332](../round332/stations.csv). In the side view the mean offset went from 3.81 to 2.71 pixels (38 observations). In the front view the mean offset went from 4.21 to 3.38 pixels (17 observations). In the rear view the mean offset went from 5.01 to 4.34 pixels (13 observations). The profile uses a scale of 218.6 pixels per metre. Both end views use 221.6. Sections intersect the matching shell, door edge, glass, trim or lighting triangles. Corners use support points, handles and mirrors use projected bounds, and the lamps use the optical centres. The side window outlines include the black borders from the rounded design curves. The windscreen and rear window use the glazing mesh. The header trim sets the top of the visible windscreen in the revised body. The outer headlamp crown is measured on the forward part of the cluster, before its return into the wing. These methods differ from the original hand picks, particularly at the windscreen, rounding and painted borders. The fixed scales measure two projections against the same drawing. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 0 | 0 |
| Largest sampled rim distance | 3.000 mm | 0.180 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 1,047,200 interior rays and the tested vertices. The [rim survey](edges.csv) checked 15,256 points across 116 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.180 mm. Proximity is checked separately from panel ownership.

The [front assembly](<https://www.ebay.com/itm/296124608383>) has a domed main lens over a turned bowl. Four separate inset chambers sweep up the front wing. The lower indicator has six moulded flutes. The [fog unit](<https://www.ebay.com/itm/147581166538>) sits in a shaped socket with a stepped edge. The [rear close-up](<https://www.ebay.com/itm/282117415944>) and [removed lamp](<https://www.ebay.com/itm/386843194918>) show an upper red area, a small clear opening, a broader clear band and the lower red reflector. Four working chambers now wrap through the corner at different lengths. I interpreted the broader band as the turn signal and the smaller aperture above it as the reversing light. The three-dimensional relief of the pressed lenses and the depth of the internal bowls are visual estimates.

The [component tests](../../tests/service406.test.cjs) check both hands, the order of the lights, the shaped returns, main lens curvature and all five brake chambers on the liftgate. The leading edge of their surround turns into the hatch. The two bar ends and two rear beacons cover multiple directions. I checked their [84 emitter positions](beacons.csv), [phase, clock, playback and damage](../../tests/beacons385.test.cjs) separately from the fixed-direction aperture test. Each stays in its own damage group.

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 126 source observations. The largest distance to a light's own cover triangle was 0.0001 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 174 individual lamp failures. The [panel tests](travel.csv) cover 1,188 poses and [release tests](release.csv) cover 30 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 8,616–9,941 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 70 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 801 tests.
