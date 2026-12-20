# Build 171 · Lugger 18

[Compare 18 views of Builds 170 and 171](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/lugger-171/src/round171/Seed-Rally-86-171-Lugger-Views.html) · [Download Solo 171](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/lugger-171/src/round171/Seed-Rally-86-171-Lugger-Solo.html) · [Build 170](../round170/README.md)

Open the downloaded comparison in a browser. Press **B** to switch builds at the same camera position. Use the arrow keys to move through the views.

![Front glass, upper corners and near A-pillar](visor.jpg)

## Alpine A110 1800 Group 4

The front windscreen bows forward at the centre and turns back into swept A-pillars. The upper corners follow the roof. A narrow B-pillar divides each moving door window from the fixed quarter light. Behind it, the C-pillar widens around the lower corner of the rear glass.

![Curved side glass surround and fixed quarter light](glass.jpg)

![Rear glass wrap and C-pillar](post.jpg)

The side and plan drawing provided the outline. I used road-car elevations as a cross-check, the rally car side profile to place the pillars relative to the wheel centres, and overhead and three-quarter views to judge the depth of the glass. The radii are estimates from those views. Wheelbase, roof height, door hinges and handling retain the Build 170 settings.

![Plan view of both screens](plan.jpg)

## Glass and damage

Both screens share their edges with the body. The rubber surrounds and bright inserts follow those edges. Each glass triangle keeps its pane identity during damage processing, including the shallow returns at the edges of the rear window. The door frames move with the doors. Both quarter lights stay with the body.

![Both doors opened using the damage hinges](open.jpg)

| Check | Result |
|---|---|
| [Body and rendering](audit171.csv) | 40 configurations × 32 road views. No boundary edges, non-manifold edges or winding conflicts. 4,344–5,091 road triangles and four draw calls. |
| [Glazing](panes171.csv) | All 498 source glass triangles accounted for. Each side has 27 door triangles and 22 fixed quarter-light triangles. Rear and side break tests left the windscreen intact. |
| [Wiper sweep](glazing171.csv) | Both blades stayed on the glass through 129 poses with 49 points per blade. High and very low detail, day and night. |
| [Impact scenarios](impact171.csv) | 22 passed, covering panel movement, lamps, mirrors, bumpers and exhaust. |
| [Tyre clearance](clearance171.csv) | 648 sampled positions without intersections with the shell or tested bay and exterior parts. |
| [Hinge clearance](travel171.csv) | 168 positions across both lids and lighting kits without intersections with the tested lights, bumpers, bay, exhaust or tyres. |
| [Fleet comparison](regression171.csv) | All 53 other cars returned identical audit rows to Build 170. Fourteen retain earlier warnings. |

The checks exercise the game geometry and damage logic. They do not establish real-world crash loads. See the [model code](lugger171.js), [glass and wiper checks](glazing171.js) and [impact checks](impact171.js). The Solo and web builds also include the pane mapping for damage and the updated visibility data.

## Drawings and reference photographs

- [A110 competition side and plan drawing](https://i.pinimg.com/originals/8a/91/1f/8a911fb9eb68bd3e3b2497d3290515d9.jpg)
- [1973 A110 1600 SC road-car elevations](https://getoutlines.com/blueprints/1970/1973-renault-alpine-a110-1600-sc-coupe-blueprints)
- [Artcurial · 1973 A110 1800 Group 4](https://www.artcurial.com/en/sales/3888/lots/75-a)
- [Artcurial · 1973 A110 development car](https://www.artcurial.com/en/sales/4164/lots/37-a)
- [Rally car side profile](https://media.classicandsportscar.com/sites/default/files/styles/slideshow_slide/public/2022-01/13-alpine-a110-rally.jpg?itok=bK5kRu00)
- [Front corner and screen](https://images.caradisiac.com/logos/6/4/5/4/186454/S0-Photos-du-jour-Alpine-A110-Gr-4-Classic-Days-102791.jpg)
- [Rear three-quarter and roof](https://www.artcurial.com/item-images/FR/854/10714854_Vue%2011.jpg)
- [Rear glass from above · 1600 VD](https://cdn.rmsothebys.com/6/9/b/a/d/3/69bad370d609e16ea53741130f3c6997fbf03ac8.webp)
- [Backlight and rear seal](https://collectingcars.imgix.net/017153/DSC-7068-kopie-ren.jpg?auto=format%2Ccompress&cs=srgb&fit=clip&q=85&w=2000)
- [C-pillar and quarter light](https://collectingcars.imgix.net/017153/DSC-7254-kopie-ren.jpg?auto=format%2Ccompress&cs=srgb&fit=clip&q=85&w=2000)
