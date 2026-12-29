# Xebec 24V · Round 318

[Compare 30 views](study.html) · [Play offline](Seed-Rally-86-318-Fleet-Solo.html) · [Upper profile](profile.json) · [Previous round](../round317)

The raised bonnet runs into a deeply bowed screen. The window tapers behind the sill crease, the arch lips clear the dished wheels and the roof falls into the slatted engine cover. The front lamps retract independently of the auxiliary lamp fairing. A continuous intake runs between the narrow position lamps. The new rear panel has round two-colour lamps, two recessed reverse lights, a shallow spoiler and the original Xebec lettering.

![Body, cabin and service views](details.jpg)

## Mechanical layout and damage

Both clamshells carry their own lamp backs, wiring, louvres and trim. The lower crosspiece joins the bumper ends under the race number. The front tub retains the wheelhouse walls and the fixed inner part of each return when the nose lifts away. The upper wings rise with the front panel. The door handles, mirrors and inside cards follow the doors. Wheels, brake equipment, suspension and chassis stay with the car.

![Raised body panels and exposed suspension](open.jpg)

The front spare sits ahead of the narrow footwell. Two heel trays, supported kick plates and the suspended pedal box align with the crew's new ankle positions. The switch panel retains separate fuses, a reading lamp, the mechanical trip counter and seven instrument faces. The shift rod passes through a folded gaiter.

The mid-mounted 65° V6 has two separate banks of bent exhaust primaries joining two collectors. Their shared rings follow each bend. The shift mechanism, casing ribs, drain cover, clutch and final drive are separate geometry ranges. Both drive outputs align with the animated shafts. These ranges support inspection and deformation. Individual fasteners do not each have a rigid body.

## Reference basis

- The [competition technical sheet and cutaway](https://automotivemasterpieces.com/file/5q61QY4r80) on the printed page 53 distinguishes the 24-valve engine from the older version in parentheses. The [technical supplement](technical.json) records 11.5 to one compression and 1,140 mm height. The 2,180 mm wheelbase, 3,710 mm length, 1,810 mm width and 1,490 / 1,570 mm tracks already agreed. The original [Group 4 specification](../round214) retains its historical snapshot.
- The [works collection photograph](https://www.media.stellantis.com/cache/f/e/2/3/0/fe2309f8d81e3b973c642370db5ef7c15cc371e7.png), [rally elevations](https://getoutlines.com/blueprints/2353/1976-lancia-stratos-rally-coupe-blueprints), [1977 markings diagram, p. 6](https://media.spotmodel.com/docs/Italeri/3654.pdf), [assembly drawings](https://www.italeri.com/uploads/news/TERRG69M8qJDR8jitcQm3bCMZtJimu5XH0zhK5GI.pdf) and [additional views](https://www.engineroute.com/2020/07/13/lancia-stratos-rally/) inform the round-arch body. The lower nose and the portion under the roof fin need estimation where parts obscure the outline. The in-game livery, badges and race number are original.
- [Instruments](https://cdn.shopify.com/s/files/1/0905/5702/2506/files/Cristopher-Ghioldi-Marco-Magnani-Jolly-Club-Stratos-12.jpg?v=1739339611), [seat and tunnel](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1676567299925-Z0I0D0UJU45G6SDTWPKF/Lancia_Sitze.jpg) and [driver's side](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1676567293059-NUCKRIA2JRV7Q1W94GMV/Lancia_Dashboard_FS.jpg?format=1000w) show more than one prepared car. Switch positions, seat upholstery and the trip installation vary.
- [Carburettors](https://images.squarespace-cdn.com/content/v1/5c0ceb8d25bf0270ab977fae/1775936424975-3LRJVENHVS6N7EDG45IG/image-12.jpeg), [radiator and front carrier](https://www.dkeng.co.uk/sales_images/1767225600/large_1768842807_stratos_jan26_pf_25.jpg), [open rear compartment](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1757967959681-PT27I67RAAIEUIXHT88X/1976-lancia-stratos-hf-group-4-specification%2B%2873%29.jpg?format=1000w) and [rear exhaust and suspension](https://autohs.ru/wp-content/uploads/2020/01/lancia-stratos-engine.jpg) guide the packaging. The exposed intake bells suit the service view. Some cars have a large filter housing. The collectors and case details are visual reconstructions.
- The sheet lists 920 kg empty. The game keeps the [heritage collection](https://www.heritagehubitaly.com/en-uk/heritage/stories/lancia-stratos) 980 kg specification, its existing surface-specific tyre sets and estimated 300 Nm curve. The sheet's 26 kg·m would fall below the torque implied by its stated peak power. Neither the loaded tyre deflection nor the engine output was measured from a surviving chassis.

## Checks

- The mean absolute difference from the side trace fell from 22.9 to 2.225 model mm over 40 stations. The maximum fell from 73 to 10 mm. These are fit errors against a calibrated photograph. They depend on perspective, ride height and the assumed 310 mm wheel-centre datum.
- The combined body and glazing surface has 4,344 triangles with no open, non-manifold, inconsistently wound or crossing faces detected. All four distance variants draw 3,833–4,890 triangles in four base calls. Detail, workshop and damaged views have higher costs.
- The [wheelhouse comparison](wells.csv) uses a sampled tyre envelope at the left front and rear with both steering directions at the front. Two surface packages and five heights through 100 mm bump give 240 readings. The smallest new sampled clearance was 2.9 mm. The test uses neutral camber, the visual width clamp and a piecewise approximation to the shoulder. The visual bump limit is 100 mm. The test does not cover every workshop setup or deformation.
- [168 clamshell poses](travel.csv) cleared the bay, exhaust and straight wheels at four heights. [192 motion checks](motion.csv) exercised spring travel, both light kits and four tyre selections. [100 cockpit checks](cockpit.csv) covered instrumentation, controls and door ownership. [22 impact and articulation checks](impact.csv) covered lamps, lids, doors, mirrors and bumpers. The latter three reuse the [Round 168 browser tests](../round168).
- The offline car reached the start countdown without a script error. The comparison ran through all 30 pairs at 360 and 1,120 CSS pixels. The project verification passed 505 tests.
