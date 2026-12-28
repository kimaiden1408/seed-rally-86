# Esker KR · Seven-speed cockpit · Round 292

[Compare 16 matched views](cockpit.html) · [Play offline](Seed-Rally-86-292-Fleet-Solo.html) · [Fleet audit](render-audit.csv) · [Previous exterior study](../round288/README.md)

Open the comparison file locally. Press **C** and drag across either model to inspect changes in the same camera. Left and right change views. The solo edition selects Esker on a fresh browser profile and respects an existing car selection.

![Esker KR dashboard, selector, controls and cage](details.jpg)

## Model and evidence

The existing F2 No. 17 retains its Round 288 body, fictional badges, livery, steering pivot and handling. The cabin follows a seven-speed Peugeot 306 Maxi Evo 2. Surviving cars differ in their dash equipment, switches, seats and cage fit.

- The [seven-speed ex-works car](https://www.mikadoracing.com/Annonce-2065415-PEUGEOT-306-MAXI-7-VITESSE-EX-USINE.html) shows the pierced wheel, single gear window, flag-shaped switch panel, vertical fuse bank, navigator instruments, exposed selector, shaped foot trays and red webbing. The display graphics and service labels are original. No sponsor or supplier artwork was imported.
- [Racemarket's V2 gallery](https://racemarket.net/rally/rally-cars-for-sale/group-a/peugeot-306-maxi-v2-kit-car-i6079) and [POA's driver-side view](https://poa.tv/peugeot/2023/peugeot-306-maxi-le-summum-de-la-306) show other equipment options. They provide context for seat, floor and steering clearances.
- [FIA A-5510, 29/22 VO, pages 157–159](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=157) documents a welded cage from October 1998. The model follows its 50 mm main hoop, 40 mm stays, 32 mm front tube, rising door bars, crossed roof and rear bracing. The bends and attachment points follow the game's shell and helmet positions. The drawing does not establish that this exact cage ran in every event that year.

The face proportions and location of the small fittings are photo estimates. The spare mounting, cable runs and switch legends are interpretations. The instruments respond to live readings. Small toggles are visual details. The comparison captures use repeatable readings and hide the body or crew in the inspection views.

## Geometry and checks

The wheel, selector, handbrake and three pedals retain independent control bones. The steering spokes and pedal surfaces have cut-through openings. The selector link and brake piston follow their moving ends. Both door liners and pulls belong to their hinges. Floor, column and instrument supports remain on the shell, and the tubes retain the cage damage tag.

- All 449 automated tests passed. New tests cover the label atlas, signed attribute packing, bore returns, triangle areas and control assignments at two mesh levels.
- The 216 stock configurations passed the browser inspector, including both ends of the detail range and both lighting setups. The cabin has 8,698 triangles at high detail and 4,167 at very low detail. The camera-dependent road pass peaks at 5,594 triangles and four calls. Close-ups, garage and damaged cars keep the full mesh.
- Impact, glass, panel, replay and repair checks ran at high detail by day and very low detail with night equipment. The offline game reached the cockpit countdown in Chromium at very low detail. These software-renderer checks do not establish frame rates on physical phones.
