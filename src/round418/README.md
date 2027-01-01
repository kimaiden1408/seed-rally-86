# Ketch 30 · Round 418

[Compare 31 pairs](study.html) · [Play offline](Seed-Rally-86-418-Fleet-Solo.html) · [Earlier body study](../round326) · [Previous round](../round417)

The lower shoulders of the rear extensions now follow the smaller radius visible in the stage photographs. The front and rear lips have 28 segments each. Their rolled edges and rivets follow the same sections. A shallow bow runs from the window sills to the roof, with different curvature at the front vent and rear corner. The short rear edge of the fixed quarterlight has a simpler seal. The revised sun strip avoids two slivers at the windscreen corners. Inside the front arches the exposed tower bases and compartment returns have a darker finish. The pressed ribs follow the upward slope below the seats and end at the floor seam.

![Ketch 30 exterior and lamp details](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


- The [SC elevation](<https://getoutlines.com/blueprints/car/porsche/porsche-911sc-1979.gif>) and [second orthographic set](<https://getoutlines.com/download/blueprint/28368>) show the underlying body. The [40-point fit](profile.json) uses the 2,272 mm wheelbase, 963 and 1,056 mm overhangs, 310 mm hub height and 1,320 mm roof height. The mean absolute difference from the fitted upper profile fell from 14.55 to 1.175 mm. The peak fell from 42 to 6 mm. Scaling, line thickness and the change to rally trim limit real-world accuracy.

I compared the [side, plan and end views](<https://www.vector-templates.com/templates/show/porsche_911_sc_rs_rally_car_930/22255/>) and [section drawing](<https://www.pinterest.com/pin/blueprints--294071050675220191/>) with the [1981 Sanremo approach](<http://forums.pelicanparts.com/porsche-911-technical-forum/762722-911-sc-period-racing-rallying-2.html>), [front quarter](<https://www.elferspot.com/en/magazine/elferspot-raffle-san-remo-weekender-walter-rohrl/>), [museum car](<https://www.alamy.de/fotos-bilder/gruppe-4-sportwagen.html>) and [rear quarter on stage](<http://forums.pelicanparts.com/porsche-911-technical-forum/762722-911-sc-period-racing-rallying-2.html>). The raised rear spoiler and wider wings are competition details. The [view with the engine flap open](<https://ferdinandmagazine.com/walter-rohrl-rally-porsche-on-targa-tasmania>) helps distinguish the fixed red centre strip and outer lamps from the moving lid. The racing number and graphics remain original.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts.

The [projected area comparison](projection.csv) samples 256 orthographic views across 32 headings, two elevations and four mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 0.369% of filled pixels. The largest loss was 2.350% overall and 0.021% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [extended tyre sweep](fulltravel.csv) checked 1,904 static poses at 10 mm height intervals. It includes every degree from −27° to 27° at the front. No tyre triangles intersected the body shell at these positions.

The [upper silhouette](profile.csv) was checked at 40 stations. The mean absolute difference from the calibrated image trace is 1.15 mm in model scale and the largest difference is 6 mm. The [calibration](profile.json) records how the photograph or drawing was scaled. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 0 | 0 |
| Largest sampled rim distance | 0.373 mm | 0.176 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 292,800 interior rays and the tested vertices. The [rim survey](edges.csv) checked 6,968 points across 36 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 1.983 mm. Proximity is checked separately from panel ownership.

The [headlight pair](<https://www.ebay.com/itm/166739938279>), [sloping lens and surround](<https://www.ebay.com/itm/153928368139>) and [reflector back](<https://www.ebay.com/itm/166739938279>) informed the raked retaining ring, inset screws and outer bucket. Across the rear I compared the [complete corner unit](<https://www.ebay.com/itm/333684578882>) and [lens detail](<https://www.pelicanparts.com/More_Info/SIC63194900.htm?pn=SIC-631-949-00>). The four rear chambers now share a crowned cover with a return following the inner edge and the corner. The [other period rally installation](<https://www.elferspot.com/fr/voiture/porsche-911-sc-group-4-1979-1974335/>) illustrates how the four forward lights mount ahead of the bonnet. The night kit retains separate lower fog lights as a game option. Their supports sit inboard of the cooling ducts. The references do not confirm a six-lamp arrangement on every Sanremo stage.

The shared coupe builder keeps the other car's geometry separate. The [regression test](../../tests/classic318.test.cjs) checks the new pane count, the bow at nine cross sections, the shared pane edges and the unchanged front and rear glass count.

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 90 source observations. The largest distance to a light's own cover triangle was 0.0001 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 54 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 9 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 5,094 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 62 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 800 tests.
