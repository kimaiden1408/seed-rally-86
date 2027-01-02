# Polacca V4 · Round 421

[Compare 31 pairs](study.html) · [Play offline](Seed-Rally-86-421-Fleet-Solo.html) · [Earlier body study](../round329) · [Previous round](../round420)

The wider competition wings retain their 1,685 and 1,670 mm widths. The front and rear arch lips now sit 34 and 42 mm lower at the crowns. The inner sheet metal rises behind those lips for clearance. The door pulls follow a shallow bow between the mounting feet. Narrow folded rain channels sit over the side panes. The rear mud flaps have inclined clamps and closed edge returns.

![Polacca V4 exterior and lamp details](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


- [FIA form 3006](<https://historicdb.fia.com/sites/default/files/car_attachment/1649336401/homologation_form_number_3006_group_3.pdf>) · pages 1, 2, 6, 11, 12 and 29. The base form gives a 2,330 mm wheelbase, 3,935 mm length, 1,300 mm height and 1,390 / 1,350 mm tracks. The competition extension gives body widths of 1,685 mm and 1,670 mm. The [track correction](technical.json) applies to both rear wheels and to the physics model.

- [Dimensioned elevations](<https://3dcar.ru/media/blueprints/full/lancia/lancia_fulvia_coupe_hf_1967.jpg>) · [Works car gallery](https://supercarnostalgia.com/blog/one-to-buy-ex-works-1971-lancia-fulvia-hf) · [Side](<https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/1673764712686-8041VZ4A0BLBNVSH08VE/003.jpg>) · [Front](<https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/1673764733411-7N3H8F6S6FKN3BA2BHZ3/002.jpg>) · [Rear](<https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/1673764712965-IRRFD9DMQ7BPRBDKFCD5/004.jpg>) · [Rear quarter](<https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/1673764721762-GXT7ZI9GYUP2YY3P8NQG/019.jpg>) · [Wheels](<https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/1673764723195-ZMLKG16IQ5P34TBR6NSJ/022.jpg>) · [Boot](<https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/1673764714262-ZK2HZ5LJ3CWD3DE9Q8IC/006.jpg>).

The [dimensioned drawing](<https://drawingdatabase.com/lancia-fulvia/>) gives the wheelbase and overhangs. I checked the [competition car](<https://cars.bonhams.com/auction/18297/lot/128/the-1972-san-remo-rally-winning1971-lancia-fulvia-hf1600-group-4-works-rally-car-chassis-no-2268/>) and [side view](<https://www.broadarrowauctions.com/vehicles/ch24_r049/1970-lancia-fulvia-rallye-1600-hf-fanalone>) for the extensions, waist crease, side glass, lamp projection and bumper removal. The [straight side photograph](<https://www.classicargarage.com/archives/lancia-fulvia-coupe-1600-hf-fanalone-1971>) shows the chrome rails, grip and rear quarter window. The game keeps its original names, badges and race graphics.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts.

The [projected area comparison](projection.csv) samples 256 orthographic views across 32 headings, two elevations and 4 mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 0.078% of filled pixels. The largest loss was 0.428% overall and 0.010% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [extended tyre sweep](fulltravel.csv) checked 1,904 static poses at 10 mm height intervals. It includes every degree from −27° to 27° at the front. No tyre triangles intersected the body shell at these positions.

The [upper silhouette](profile.csv) was checked at 52 stations. The mean absolute difference from the calibrated image trace is 1.17 mm in model scale and the largest difference is 6 mm. The [calibration](profile.json) records how the photograph or drawing was scaled. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 0 | 0 |
| Largest sampled rim distance | 1.015 mm | 0.180 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 411,200 interior rays and the tested vertices. The [rim survey](edges.csv) checked 7,080 points across 48 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 1.500 mm. Proximity is checked separately from panel ownership.

The [front view](<https://www.classicargarage.com/archives/lancia-fulvia-coupe-1600-hf-fanalone-1971>) and [bare housing](<https://www.ebay.com/b/Lighting-Lamps-for-Lancia-Fulvia/33707/bn_7066004910>) show unequal lamps and a narrow turned retaining band. The inner bucket moved 16 mm aft. The outer bucket moved 11 mm aft and turns farther back at its outside edge. The 40-sided domes share their contours with the new rolled seats. The corner indicator curves around twelve stations. The [rally installation](<https://ricambilanciafulvia.it/en/product/headlights-brackets-for-fulvia/>) guides the metal brackets on the night rack. The number and placement of auxiliaries vary by event.

The [loose rear cluster](<https://www.ebay.com/b/Car-Truck-Tail-Light-Assemblies-for-Lancia/33716/bn_51209809>) and [mounted view](<https://www.aguttes.com/en/lot/autoworld-2026-auction-motion-9e101f07-fb8f-455c-8e0d-1473283f402c/1971-lancia-fulvia-1600-hf-f5addd1d-a170-4a7a-89f6-f175f162fde7>) show a raised red dome at the inner end of a divided amber and clear bar. Both bar lenses have curved faces, a cutout around the stop lens, and small retaining screws. The screws account for the remaining fraction of the obscured area.

The [body test](../../tests/classic318.test.cjs) verifies 29 front and 33 rear arch stations, the lip heights, section order and window ownership.

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 84 source observations. The largest distance to a light's own cover triangle was 0.0001 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 72 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 3 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 4,709–5,094 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 62 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 800 tests.
