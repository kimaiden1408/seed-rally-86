# Lugger 18 · Round 411

[Compare 31 pairs](study.html) · [Play offline](Seed-Rally-86-411-Fleet-Solo.html) · [Earlier body study](../round319) · [Previous round](../round410)

The front wings now wrap two inclined headlamp guards. The fluted main reflectors are close to upright behind them. Each small inboard high beam has its own dished glass and rolled seat. Three narrow louvres end beside a wraparound amber indicator on each side. The split bumpers have tapered returns, mounting stays and a turned lower lip.

New sections carry the arch curvature across the flared shoulders. The bonnet catches, round door mirrors, rear brake scoops, engine inlets, plate fasteners, silencer seams and recessed exhaust tip follow the rally layout. The rear lamp bases sit 38 mm further into the body. Amber, stop and tail, and reflector sections have their own lens crowns. The smaller reversing and fog lights sit in separate stepped rings.

![Lugger 18 exterior and lamp details](details.jpg)

## Shape and references

The reference is the 1973 Alpine A110 1800 Group 4. The [competition dimensions](https://www.ultimatecarpage.com/spec/6743/Alpine-A110-1800-Group-4.html), [rally side and plan drawing](https://i.pinimg.com/originals/8a/91/1f/8a911fb9eb68bd3e3b2497d3290515d9.jpg), [museum profile](https://images.squarespace-cdn.com/content/v1/6598c8e83ff0af0197ff19f9/1725476099371-SYTD3DIBDGQ6EY0KGFHD/1972-Alpine-A110-1800-18.jpg) and [road-car elevations](https://getoutlines.com/blueprints/1970/1973-renault-alpine-a110-1600-sc-coupe-blueprints) guide the established roof, windscreen and wheelbase. The wide competition wings take priority over the road-car plan.

- [Alpenfahrt in 1973](https://www.alpinelab.de/en/post/a110-1800-gr-iv-alpenfahrt-1973-2), [a 1973 competition car](https://www.sportscarmarket.com/profile/1973-alpine-a110), the [second front view](https://www.artcurial.com/item-images/FR/854/10714854_Vue%2009.jpg?force_webp=true&w=700) and [period footage still](https://petrolicious.com/blogs/articles/renault-alpine-a110-footage-from-1973-world-rally-championship) show several equipment combinations.
- The [inclined cover](https://www.simon-auto-shop.de/161522/en), [individual headlights](https://www.classic-parts-finder.com/en/car-parts/alpine/a110/engine/pair-of-complete-headlights_9644), [indicator lens](https://www.mecatechnic.com/fr-FR/p/cabochon-de-clignotant-avant-gauche-pour-alpine-a110-berlinette-01-1970-07-1977-seima_AL31003) and [rear spare lens](https://www.classic-parts-finder.com/en/car-parts/alpine/a110/bodywork/taillight-for-r8-or-a110_6050) guide the rims, screw positions and cell order.
- A [rear detail of a Group 4 car](https://petrolicious.com/blogs/articles/are-you-and-your-garage-ready-for-this-alpine-a110-group-4-champion) and [another works Berlinette](https://www.octane-magazine.com/articles/features/works-alpine-a110-1600s-recce-car-driven-portugal/) show the inlet fairings, bumper returns, seating of the lamps and silencer. The latter is a related 1600S.

The [front spacing table](spacing.csv) compares each lamp pair with the distance between the outer headlamp centres. At 768 px image width, the inner pair measures 61.2% and 62.1% in two photos, compared with 60.8% in the model. The amber pairs measure 120.2% and 119.7% against 114.0% in the model. The auxiliary pairs measure 82.0% and 82.7% against 78.9%. The measurements use approximate pixel centres. The indicators and driving lamps stand forward of the recessed headlights, so photographic perspective affects these ratios. There is no known camera calibration for these shots.

The [upper silhouette](profile.csv) was checked at 40 stations. The mean absolute difference from the calibrated image trace is 1.88 mm in model scale and the largest difference is 8 mm. The [calibration](profile.json) records how the photograph or drawing was scaled. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 304 | 0 |
| Largest sampled rim distance | 3.316 mm | 0.180 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 452,000 interior rays and the tested vertices. The [rim survey](edges.csv) checked 5,776 points across 44 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.180 mm. Proximity is checked separately from panel ownership.

The [clear guard checks](guards.csv) cover both sides of the day and night car at high and very low detail. Each cover has 192 triangles, no open edges and no intersections in the check. The minimum sampled separation from the upright lens is 32.34 mm. The furthest tested edge point is within 0.25 mm of the bead. A cover shares the glass rendering pass and breaks with its own lamp. It stays outside the cabin pane list. The clear guard participates in intersection testing and transmits light in the aperture check.

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 78 source observations. The largest distance to a light's own cover triangle was 0.0035 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 66 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 3 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 5,094 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game. The [two cover tests](../../tests/fairings411.test.cjs) check watertight geometry, shader integration, ownership and repeat impacts. The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 62 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 798 tests.
