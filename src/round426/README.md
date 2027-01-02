# Ardent 5T · Round 426

[Compare 32 pairs](study.html) · [Play offline](Seed-Rally-86-426-Fleet-Solo.html) · [Earlier body study](../round335) · [Previous round](../round425)

The wide body, raised rear cooling deck and upper wing follow the late 1985 competition car. The revised bonnet crown blends into the scuttle. The pillar curves, rear quarter window, intake louvres, shaped mirrors, wing edges, flared wings and apron corners were reworked around that profile.

![Ardent 5T exterior and lamp details](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


The [base form](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_264_group_b.pdf#page=56) records the earlier configuration. The [later extension on page 73](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_264_group_b.pdf#page=73) sets the competition body at 4,240 × 1,860 mm with 1,111 and 905 mm overhangs on the 2,224 mm wheelbase. The scale drawing uses an estimated 1,344 mm roof. I compared the [drawing](<https://www.the-blueprints.com/vectordrawings/show/24091/audi_quattro_s1_e2/>), [side and upper body](<https://cars.bonhams.com/auction/30559/lot/164/1985-audi-sport-quattro-s1-e2-vin-wauzzz85zga905010-audi-sport-internal-no-re10/>), [rear three-quarter view](<https://supercarnostalgia.com/blog/one-to-buy-epic-1985-audi-quattro-sport-s1-e2>) and six RE10 photographs.

[Right side](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1665505400405-G223WNJZYXH8HKNVSEUY/1985-Audi-Quattro-S1-E2-Group-B-Works1303769_.jpg) · [Front](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1665505401507-YLLCA1WIQGK9TW8S5R6H/1985-Audi-Quattro-S1-E2-Group-B-Works1303771_.jpg) · [Rear](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1665505402515-L8WS278OLJ3JI03RA7HV/1985-Audi-Quattro-S1-E2-Group-B-Works1303772_.jpg) · [Front left](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1665505414786-OZM3VJFPVNSEG51XURGD/1985-Audi-Quattro-S1-E2-Group-B-Works1303806_.jpg) · [Front right](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1665505391312-92XZBNJSA3W4BIZERQ9D/1985-Audi-Quattro-S1-E2-Group-B-Works1303765_.jpg) · [Rear left](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1665505395534-SC9HSVJ1VYUZ3HJN4S9A/1985-Audi-Quattro-S1-E2-Group-B-Works1303766_.jpg)

The [camera check](cameras.jpg) carries [192 picks](landmarks.csv) through the earlier [calibrations](landmarks.json). Mean image offsets in source pixels by view follow. 1 (6.52 → 6.55) · 2 (7.23 → 7.19) · 3 (6.14 → 6.15) · 4 (8.67 → 8.66) · 5 (7.22 → 7.25) · 6 (7.90 → 7.89). The silhouette comparison samples the upper outline separately. Some landmark offsets grew slightly. Projecting the closest mesh point to each original pick estimates the fit and can miss small details.

In the [opening sweep](openings.csv) the bonnet, boot and both doors cleared the body, mechanical assembly and tyres at four suspension heights across 612 nonzero positions. The closed stop includes contacts along seams and trim. The bonnet uses a revised virtual pivot and the moving boot edge clears the fixed rear light. The 92 open edges around the underside follow the [documented opening](../round335/boundaries.csv).

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts. The front and rear flares, lower returns and duct surrounds are included.

The [projected area comparison](projection.csv) samples 128 orthographic views across 32 headings, two elevations and 2 mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 0.938% of filled pixels. The largest loss was 3.436% overall and 0.435% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [extended tyre sweep](fulltravel.csv) checked 1,904 static poses at 10 mm height intervals. It includes every degree from −27° to 27° at the front. No tyre triangles intersected the body shell at these positions.

The [upper silhouette](profile.csv) was checked at 41 stations. The mean absolute difference from the calibrated image trace is 4.85 mm in model scale and the largest difference is 20 mm. The [calibration](profile.json) records how the photograph or drawing was scaled. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 0 | 0 |
| Largest sampled rim distance | 4.630 mm | 0.170 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 452,800 interior rays and the tested vertices. The [rim survey](edges.csv) checked 7,968 points across 48 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.167 mm. Proximity is checked separately from panel ownership.

The [six-lamp carrier](<https://cars.bonhams.com/auction/30559/lot/164/1985-audi-sport-quattro-s1-e2-vin-wauzzz85zga905010-audi-sport-internal-no-re10/>) retains paired driving and fog circuits. Curved covers sit in stepped collars with independent retention clips. The outboard pair clears the primary headlight openings. The rectangular lamps have a compound slope, a slightly crowned face and four fasteners. Amber flutes trace the corner of the bumper. At the rear the smoked lens narrows towards the top. A formed rib divides the chambers and screws sit in the dark surround. Reflector depths, glass relief, hinge paths and fastener sizes are visual estimates. The [indicator test](../../tests/signals380.test.cjs) checks these fluted apertures as well as the light states.

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 84 source observations. The largest distance to a light's own cover triangle was 0.0001 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 72 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 12 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 4,594 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 64 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 802 tests.
