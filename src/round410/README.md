# Xebec 24V · Round 410

[Compare 35 pairs](study.html) · [Play offline](Seed-Rally-86-410-Fleet-Solo.html) · [Earlier body study](../round318) · [Previous round](../round409)

Both clamshells now meet the tub at paired straps and catches. The front wings run into a rolled chin, a contoured radiator screen and recessed headlight openings. Curved arch lips blend into the rear apron. The roof intake, mirrors, filler surround, flaps, five backlight vanes and folded spoiler tip follow the round-arch car.

Each pop-up assembly has a bucket, a 13.3 mm lens crown, a ring and fixings. The upper front lid carries the bearings and the edge of each well. The circular rear lights have amber and red sections on the same curved surface, a passive reflector and separate screws. Each reversing light has its own fluted clear face. The night package adds two yellow fog lights below the four long-range lamps. Existing damage slots keep their order.

![Xebec 24V exterior and lamp details](details.jpg)

## Shape and references

The reference is the round-arch Lancia Stratos HF Group 4 with the 24-valve engine. The [technical sheet, page 53](https://automotivemasterpieces.com/file/5q61QY4r80), [rally elevations](https://getoutlines.com/blueprints/2353/1976-lancia-stratos-rally-coupe-blueprints) and [works collection side view](https://www.media.stellantis.com/cache/f/e/2/3/0/fe2309f8d81e3b973c642370db5ef7c15cc371e7.png) establish the short 2,180 mm wheelbase, wedge profile and overhangs.

- The [rear and three-quarter photographs](https://collectorscarworld.com/fifty-years-of-lancia-stratos-hf/) and [restoration panels](https://www.rallybodykits.com/lancia-stratos-group-4-body-kits.html) show the buttresses, roof duct, vane spacing, wheel openings and apron. The restoration photos help interpret seams and returns.
- [Night-stage equipment](https://www.classicandsportscar.com/gallery/50-years-lancia-stratos-0) and [rally views](https://tech-racingcars.wikidot.com/lancia-stratos-hf) show the lamp arrangement. The [rear bezel close-up](https://www.alamy.com/close-up-detail-of-the-rear-light-cluster-on-a-blue-lancia-stratos-hf-stradale-classic-italian-sports-rally-car-image450536879.html) shows a road car. The [replacement lenses](https://www.ebay.com/itm/323361702279) help locate the screws and reflector. These details vary between installations.

The [upper silhouette](profile.csv) was checked at 40 stations. The mean absolute difference from the calibrated image trace is 2.25 mm in model scale and the largest difference is 10 mm. The [calibration](profile.json) records how the photograph or drawing was scaled. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 60 | 0 |
| Largest sampled rim distance | 8.325 mm | 0.175 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 592,000 interior rays and the tested vertices. The [rim survey](edges.csv) checked 7,000 points across 60 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.265 mm. Proximity is checked separately from panel ownership.

The [retractor sweep](sweep.csv) sampled 129 positions on each of four builds. No tested moving face cut the static panels or glass at these positions. The optional lower fog lamps mask up to 36.73% of the white marker when viewed straight along its axis. Both outboard amber indicators remain visible.

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 102 source observations. The largest distance to a light's own cover triangle was 0.0041 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 90 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 9 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 5,094 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game. The [two regression tests](../../tests/retractors410.test.cjs) cover the clamshells, retractors, auxiliary lights, rear colours and reflector. The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 70 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 796 tests.
