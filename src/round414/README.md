# Shallop 22 · Round 414

[Compare 31 pairs](study.html) · [Play offline](Seed-Rally-86-414-Fleet-Solo.html) · [Earlier body study](../round322) · [Previous round](../round413)

The folded wheel lips track the front and rear openings. The painted stripes and retaining strips follow the new curves. Each rear pillar carries three sloping extractors with black recesses and folded edges. The side panes bow gently between the sill and roof. Wire clips wrap around the bonnet catches.

![Shallop 22 exterior and lamp details](details.jpg)

## Shape and references

The competition reference is the 1980 Talbot Sunbeam Lotus Group 4. [FIA form 662](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036101/homologation_form_number_662_group_4.pdf#page=1>) gives a 2,413 mm wheelbase, a 3,829 mm overall length and [689 and 727 mm overhangs](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036101/homologation_form_number_662_group_4.pdf#page=7>). The specification now uses the same length as the model. The form lists 1,628 mm across the base body at each axle. The project retains the 1,709 mm estimate over the rally extensions and the 1,405 mm roof height. [Glazing and panel specifications](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036101/homologation_form_number_662_group_4.pdf#page=2>) describe an aluminium bonnet, two steel doors, acrylic rear window and quarterlights.

I checked the [multi-view drawing](<https://www.vector-templates.com/templates/show/talbot_sunbeam_lotus/16124/>) against the [1980 competition side view](<https://bgmsport.com/galleries/1980-talbot-sunbeam-lotus.html>) and the [front quarter of KKV 444V](<https://www.theclassicvaluer.com/vehicle-details/iconic-auctioneers-2025-02-22-sunbeam-talbot-lotus-80aedd>). The [four-lamp front](<https://silodrome.com/talbot-sunbeam-lotus/>) informs the night option. The [rear quarter](<https://silodrome.com/talbot-sunbeam-lotus/>), [detail of the fitted lamp](<https://cars.bonhams.com/auction/20928/lot/124/1981-talbot-sunbeam-lotus-rally-car-chassis-no-t4dcyal322865-engine-no-t4dcyal322865/>) and [loose rear lens](<https://classic-parts-finder.com/en/car-parts/chrysler-talbot/sunbeam/bodywork/right-rear-light_2372>) show the sequence of colours, corner radius, ribs and screw positions. The [loose front flasher](<https://classic-parts-finder.com/en/car-parts/chrysler-talbot/sunbeam/bodywork/right-front-turn-signal_4660>) shows the tall return. These photographs span several cars. The model follows the early grille with the smaller rectangular headlamps.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts.

The [projected area comparison](projection.csv) samples 256 orthographic views across 32 headings, two elevations and four mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 0.366% of filled pixels. The largest loss was 1.149% overall and 0.100% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [upper silhouette](profile.csv) was checked at 39 stations. The mean absolute difference from the calibrated image trace is 1.18 mm in model scale and the largest difference is 7 mm. The [calibration](profile.json) records how the photograph or drawing was scaled. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 300 | 0 |
| Largest sampled rim distance | 3.430 mm | 0.180 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 566,400 interior rays and the tested vertices. The [rim survey](edges.csv) checked 6,704 points across 32 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.171 mm. Proximity is checked separately from panel ownership.

A sloping 184 × 132 mm headlight cover now has a compound crown. Each amber corner has one continuous curved optic, two fixings and separate bright end caps. The grooved rear lens runs around the corner above the bumper. A short white reversing lamp sits below the passive red centre section, between the independent stop and running lamps. Twin crossbars hold four driving lights with two sizes of stepped rim.

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 84 source observations. The largest distance to a light's own cover triangle was 0.0001 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 48 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 3 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 5,094 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 62 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 800 tests.
