# Felucca 14T · Round 416

[Compare 35 pairs](study.html) · [Play offline](Seed-Rally-86-416-Fleet-Solo.html) · [Earlier body study](../round324) · [Previous round](../round415)

The two wheel openings have separate rolled returns below the wheel wells. An outward curve carries through the side glass to the rear quarter. The stacked intakes behind the doors have deeper edges around their grilles. Each rib on the rear pillars folds back to its base. Spring clips sit above the bonnet pins.

![Felucca 14T exterior and lamp details](details.jpg)

## Shape and references

The target is the 1981 Monte Carlo Renault 5 Turbo Group 4. [FIA form 669](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036101/homologation_form_number_669_group_4.pdf#page=1>) gives a length of 3,664 mm, wheelbase of 2,430 mm and axle-plane widths of 1,576 and 1,746 mm. [Page 7](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036101/homologation_form_number_669_group_4.pdf#page=7>) lists front and rear overhangs of 584 and 650 mm. The [owner's manual, printed page 28](https://www.renault5turbo.de/site/documents/BA1.pdf#page=30) gives a maximum width of 1,752 mm, height of 1,323 mm and tracks of 1,346 and 1,474 mm.

I compared the [competition elevations](<https://www.the-blueprints.com/vectordrawings/show/23320/renault_5_turbo_rallye/>) and [body plan](<https://getoutlines.com/blueprints/1981/1986-renault-5-gt-turbo-hatchback-blueprints>) with the [side view](<https://rmsothebys.com/auctions/mc22/lots/r0056-1980-renault-5-turbo-group-4/>) and [rear view](<https://supercarnostalgia.com/blog/one-to-buy-ex-works-jean-ragnotti-1982-renault-5-turbo-gr4>). The [view from above](<https://www.avants.com/magazine/rad-rides-1981-renault-r5-turbo>) and [rear corner close-up](<https://www.euroclassixcars.com/products/1981-renault-5-turbo-1-ecc-251>) show the extraction slots and the black insert between the lamp and the wing. The [1981 crew photograph](<https://www.artcurial.com/ventes/2400/lots/424-a>), [front corner](<https://www.artcurial.com/ventes/2400/lots/424-a>) and [stage photo](<https://www.artcurial.com/en/sales/2400/lots/424-a>) guided the height difference and spacing of the upper and lower lamps. Auxiliary lamp colour and covers varied by event. The game keeps yellow upper and clear lower lenses.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts.

The [projected area comparison](projection.csv) samples 256 orthographic views across 32 headings, two elevations and four mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 0.099% of filled pixels. The largest loss was 0.540% overall and 0.004% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [upper silhouette](profile.csv) was checked at 35 stations. The mean absolute difference from the calibrated image trace is 1.66 mm in model scale and the largest difference is 9 mm. The [calibration](profile.json) records how the photograph or drawing was scaled. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 0 | 0 |
| Largest sampled rim distance | 0.234 mm | 0.180 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 381,600 interior rays and the tested vertices. The [rim survey](edges.csv) checked 8,376 points across 52 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.177 mm. Proximity is checked separately from panel ownership.

The [previous test](../round409/channels.csv) found a parking bulb hidden behind each outboard driving lamp. The upper bowls now sit closer together and the inner ones sit lower. Revised stepped cases and diagonal stays connect them to the detachable rail. The [individual circuit survey](channels.csv) measures the night kit with each clear bumper light split into two compartments. Peak parking lens coverage by other geometry fell from 95.95% to 1.01%. The amber signal measured 0.47%. The remaining obstructions are the lens screws. The [earlier lanterns](../round409) stay with the moving hatch. The single red fog lamp remains with the rear bumper.

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 126 source observations. The largest distance to a light's own cover triangle was 0.0002 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 78 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 15 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 5,023–5,094 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 70 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 800 tests.
