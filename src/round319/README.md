# Lugger 18 · Round 319

[Compare 30 views](study.html) · [Play offline](Seed-Rally-86-319-Fleet-Solo.html) · [Upper body measurements](profile.json) · [Previous round](../round318)

The Berlinette now has a higher windscreen brow, a swept quarter divider and rounded shoulders that turn into a longer, higher tail. The forward-facing intake behind the door has a narrow dark throat and a painted fairing. The lamps, screw rings, grille, split bumpers, oval rear auxiliaries, lid hinges and fluted wheels have separate geometry. The car carries the game's Lugger name and the number 40.

![Exterior, instrument panel and mechanical views](details.jpg)

## Moving parts

A suspension data change had left the swing-axle model without its rear spring assemblies. The rear wheels now carry their own axle tubes, flanges, perches, twin shock absorbers, coil springs and radius rods. Each tube meets the final drive at its inboard pivot. A shaped casting replaces the generic cylinders while retaining their impact volumes. The front wishbones and rear axle tubes pass through shaped openings in the inner wings.

The nose lid lifts clear of the spare, fuse blocks and battery. The rear cover lifts over a longitudinal four-cylinder engine. The two carburettors have separate fuel unions and float covers. The breather runs to a bracketed tank. The selector, finned casing and clutch housing extend forward from the engine. The switch panel, heel plates, pedal pivots, lever gate and extinguisher fittings remain inside the cabin. Both door plaques follow their doors.

![Raised covers and exposed running gear](open.jpg)

## Reference basis

- The 1973 Alpine A110 1800 Group 4 [dimensions](https://www.ultimatecarpage.com/spec/6743/Alpine-A110-1800-Group-4.html), [rally side and plan](<https://i.pinimg.com/originals/8a/91/1f/8a911fb9eb68bd3e3b2497d3290515d9.jpg>), [museum side photograph](<https://images.squarespace-cdn.com/content/v1/6598c8e83ff0af0197ff19f9/1725476099371-SYTD3DIBDGQ6EY0KGFHD/1972-Alpine-A110-1800-18.jpg>) and [road-car elevations](https://getoutlines.com/blueprints/1970/1973-renault-alpine-a110-1600-sc-coupe-blueprints) guide the shell. The 2,100 mm wheelbase and 1,130 mm roof height establish scale. The visual track now follows the game specification of 1,335 mm front and 1,396 mm rear.
- The [1973 Alpenfahrt](https://www.alpinelab.de/en/post/a110-1800-gr-iv-alpenfahrt-1973-2) shows the headlamp screws, cooling slots, grille and bumper stops. [Rear quarter views](https://www.octane-magazine.com/news/alpine-a110-works-rally-car-with-an-amazing-story-heads-to-auction/) show the deck edge, latches, bumper blades and three-cell lamps. The number, paint, badges and markings remain original to the game.
- [Controls](<https://www.planetcarsz.com/img/carros/galeria/2021/10/alpine-a110-mulet-usine-1973-18-20211019090149-1600x1067.jpg>), [pedals](<https://www.artcurial.com/item-images/FR/873/10646873_Vue%2020.jpg?force_webp=true&w=700>), [seat shells](<https://www.artcurial.com/item-images/FR/854/10714854_Vue%2016.jpg?force_webp=true&w=700>), [rear shelf](<https://www.artcurial.com/item-images/FR/873/10646873_Vue%2019.jpg?force_webp=true&w=700>) and [instruments](<https://www.artcurial.com/item-images/FR/873/10646873_Vue%2014.jpg?force_webp=true&w=700>) show several preparations. The game keeps the analogue clocks and trip rollers.
- [Rocker cover](<https://silodrome.com/wp-content/uploads/2020/09/Alpine-A110-Rally-AlpineLAB-Engine.jpg>), [fuel fittings](<https://www.artcurial.com/item-images/FR/873/10646873_Vue%2023.jpg?force_webp=true&w=700>), [rear bay](<https://www.ultimatecarpage.com/images/gallery/quail2016/Alpine-A110-1800-Group-4-71223.jpg>), [spare wheel](<https://www.artcurial.com/item-images/FR/854/10714854_Vue%2031.jpg?force_webp=true&w=700>), [fuse panel](<https://www.artcurial.com/item-images/FR/873/10646873_Vue%2025.jpg?force_webp=true&w=700>), [axle trumpets](<https://cdn.lesanciennes.com/5/4/54b91f25d46b0476988fa1c5c08b37f9.jpg>) and [frame](<https://www.alpine-a110.com/images/alpine/04/amx0016.jpg>) guide the two compartments. Hidden bracket dimensions, the gearcase webbing and hose routes are estimates. Event-specific items such as wheel finish and secondary rear lamps vary across these cars.

## Verification

- The mean absolute difference in the upper outline fell from 18.5 to 1.875 model mm over 40 stations. The maximum fell from 139 to 8 mm. These numbers measure the fit to the calibrated drawing. They do not establish physical build tolerances.
- The 4,616 triangles of the body and glass close with no open edges, winding conflicts or self-crossings detected. The four distant variants use 4,427–5,094 triangles. The cabin, cutaway and near camera retain extra geometry.
- [240 wheelhouse samples](wells.csv) include two tyre profiles, steering in both directions and five heights. The smallest sampled gap improved from −4.0 to +3.1 mm. [17 moving axle positions](axles.csv) have zero detected crossings with the inner wing panels, from 60 mm droop to 100 mm bump.
- [168 lid poses](travel.csv) cleared both service bays, exterior fittings and the straight wheels at four heights. [Glass ownership](panes.csv) and [wiper sweep](glazing.csv) cover day and night at two quality levels. The [glazing test](glazing.js) counts the intact pane triangles before fracture.
- The [Round 174 browser tests](../round174) passed [132 mechanical checks](service.csv), [124 cockpit checks](cockpit.csv) and [22 impact cases](impact.csv). Offline play reached the start countdown without script errors. The gallery ran all 30 pairs at 360 and 1,120 CSS pixels. Project verification passed 507 tests.
