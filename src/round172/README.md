# Build 172 · Lugger 18

[Compare 24 views of Builds 171 and 172](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/lugger-172/src/round172/Seed-Rally-86-172-Lugger-Views.html) · [Download Solo 172](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/lugger-172/src/round172/Seed-Rally-86-172-Lugger-Solo.html) · [Build 171](../round171/README.md)

Open the downloaded comparison in a browser. Press **B** to switch builds at the same camera position. Use the arrow keys to move through the views.

![Lugger 18 from the front](three.jpg)

## Alpine A110 1800 Group 4

The target is the wide-wing 1973 Berlinette. The front wings rise over the arches and wrap around two recessed headlamps. Smaller driving lamps sit closer to the grille. Each bumper blade follows the sweep of the nose, with a rubber overrider at its inner end.

![Front wing, headlamp wells and driving lights](lamps.jpg)

The outer lips turn back into deeper wheel wells. The sills narrow below the doors. The rear quarters curve around the wheels and taper into the tail. The game keeps the number 40 livery, the glass and pillars from Build 171, the 2,100 mm wheelbase and the existing handling setup.

![Side view](flank.jpg)

A solid engine lid sits between the raised cooling ducts. The rear light housings taper around the corners. The split bumpers leave the transverse exhaust exposed.

![Rear wings and tail panel](aft.jpg)

![Engine lid and louvres](deck.jpg)

![Rear lamps, catches and bumpers](lights.jpg)

## Reference fit

The competition side and plan drawing guided the proportions. The road-car elevations and four-view livery layout were secondary checks. The photographs show several cars with different lights, wheels and rally equipment. The body radii and recess depths are estimated from those views. The game model measures 3,845 mm long, 1,650 mm wide and 1,130 mm high.

## Moving parts and checks

The bonnet carries its straps and vents. The outer headlamps and driving lamps stay fixed to the nose. The engine lid carries its catches while the louvres stay on the wings. The bumper blades move with the matching bumper damage group.

![Bonnet lifted on the damage hinges](open.jpg)

| Check | Result |
|---|---|
| [Body and rendering](audit172.csv) | 40 configurations × 32 road views. No boundary edges, non-manifold edges or winding conflicts. 4,140–5,057 road triangles and four draw calls. |
| [Glazing](panes172.csv) | All 498 source glass triangles accounted for. Each side has 27 door triangles and 22 fixed quarter-light triangles. Rear and side break tests left the windscreen intact. |
| [Wiper sweep](glazing172.csv) | Both blades stayed on the glass through 129 poses with 49 points per blade. High and very low detail, day and night. |
| [Impact scenarios](impact172.csv) | 22 passed, covering panel movement, lamps, mirrors, bumpers and exhaust. |
| [Tyre clearance](clearance172.csv) | 648 sampled positions without intersections with the shell or tested bay and exterior parts. |
| [Hinge clearance](travel172.csv) | 168 positions across both lids and lighting kits without intersections with the tested lights, bumpers, bay, exhaust or tyres. |
| [Fleet comparison](regression172.csv) | All 53 other cars returned identical audit rows to Build 171. Fourteen retain earlier warnings. |

The checks exercise the game geometry and damage logic. They do not establish real-world crash loads. See the [model code](lugger172.js), [glass and wiper checks](glazing172.js) and [impact checks](impact172.js). Both builds include new road visibility data for the Lugger.

## Drawings and reference photographs

- [Competition side and plan drawing](https://i.pinimg.com/originals/8a/91/1f/8a911fb9eb68bd3e3b2497d3290515d9.jpg)
- [Four-view livery layout](https://www.imgmsplus.com/item/62000/62556_1.jpg)
- [A110 1600 SC road-car elevations](https://getoutlines.com/blueprints/1970/1973-renault-alpine-a110-1600-sc-coupe-blueprints)
- [Artcurial · 1973 Alpine A110 1800 Group 4](https://www.artcurial.com/en/sales/3888/lots/75-a)
- [Works car profile · 1974 A110 1800 Group 4](https://sportscardigest.com/alpine-renault-a110-1800-group-4-works-car-profile/)
- [Side profile · competition car](https://media.classicandsportscar.com/sites/default/files/styles/slideshow_slide/public/2022-01/13-alpine-a110-rally.jpg?itok=bK5kRu00)
- [Headlights and grille](https://www.artcurial.com/item-images/FR/854/10714854_Vue%2009.jpg?force_webp=true&w=700)
- [Bonnet from above](https://www.artcurial.com/item-images/FR/854/10714854_Vue%2035.jpg?force_webp=true&w=700)
- [Front three-quarter](https://www.artcurial.com/item-images/FR/873/10646873_Vue.jpg?blur=3&force_webp=true&height=10&quality=50&w=700&width=10)
- [Low front view](https://storagegohistorics.blob.core.windows.net/stock/16795-32.jpg?v=63859134940460)
- [Rear three-quarter](https://www.artcurial.com/item-images/FR/854/10714854_Vue%2011.jpg)
- [Rear lights and silencer](https://storagegohistorics.blob.core.windows.net/stock/16795-34.jpg?v=63859134944300)
