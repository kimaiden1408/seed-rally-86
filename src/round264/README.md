# Acrobat 2T · 1995 Subaru Impreza 555 Group A · Build 264

[Compare 30 views](Acrobat-2T-264.html) · [Play Acrobat 2T offline](Seed-Rally-86-264-Acrobat-Solo.html) · [Body comparison](comparison.jpg) · [Detail comparison](details.jpg)

Download either HTML file and open it in a browser. In the comparison, **Slider** puts both builds behind a movable divider. **1994 outline** compares the published GC8 side elevation with the model. **Dimensions** shows the wheelbase, overhangs and roof height in millimetres.

This revision continues [Build 260](../round260/README.md), the last Acrobat 2T model. It keeps the four-door shell, number 11 paint scheme, six-spoke wheels, crew and driving setup. Builds 261–263 changed Sentai GT4 and remain in this build.

![Acrobat 2T before and after the exterior revisions](comparison.jpg)

## Body and glass

The bonnet now rises gently between the wings. The shoulders narrow at the lamp corners and the doors turn under into a deeper sill. The front and rear openings have a finer arc. The mirrors have rounded backs and a shorter rim.

The windscreen, roof and rear glass share a series of transverse sections. The crown stays nearly level above the rear doors. The two side panes share a thin rearward-leaning divider. The lower seal rises towards the rounded rear corner and meets the rear door seam above the wheel arch.

## Lamps and cooling

The clear position lights have their own seals and follow the front wings. On the higher graphics settings, the main lamps have a dark reflector centre, fluted glass and a prismatic lower band. The red rear cover wraps around the outer tip of the amber lens. The reversing window sits inside the amber section. Lower graphics settings keep the smaller shared lens atlas.

The upper grille has two slots and a raised divider that widens around the badge. The lower radiator opening rolls back into the bumper skin, with the slats behind the lip. The amber indicators sit above two unequal ducts. The fog lamp covers have three fixings. The bonnet carries the shallow central scoop and flush side covers seen on the 1995 car.

The boot has a swept bridge spoiler, an inset centre stop strip and two quick-release catches. The rear plate recess narrows at the bottom and the exhaust heat shield folds under the lower return.

![Lights, bonnet, glass, spoiler and bumper details](details.jpg)

## Measurements and fit

[FIA homologation A-5480, pages 1–2](https://historicdb.fia.com/sites/default/files/car_attachment/1601049001/homologation_form_number_5480_group_a.pdf#page=2) identifies the GC8 and gives the principal dimensions. The model uses the midpoint between axles as its longitudinal datum.

| Dimension | Model in mm | Reference |
|---|---:|---|
| Overall length | 4,340 | FIA §202 |
| Width at both axles | 1,690 | FIA §§203–204 |
| Wheelbase | 2,520 | FIA §206 |
| Front overhang | 875 | FIA §209 |
| Rear overhang | 945 | FIA §209 |
| Roof height | 1,405 | Existing GC8 model specification, excluding vents and antenna |

The gold outline and mint window line are sampled from the [1994 four-view drawing](https://carblueprints.info/eng/view/subaru/subaru-impreza-wrx-1994). Both axes use the same scale, fixed by the wheel centres. The drawing sits higher along parts of the roof and boot than the 1995 car appears in profile. The fit follows the photographed car in those areas. Camera perspective, suspension setup, tyres and event equipment affect the comparison. The surface curves and fine fittings are visual estimates.

## Photographs and drawings

- [DH ROFGO · Prodrive 94022, L 555 BAT](https://www.dhrofgo.com/product-page/1995-subaru-impreza-555-ex-colin-mcrae) supplies the main [profile](https://static.wixstatic.com/media/04330f_cb2d925ec7bc47d5ae2d9caf97a95702~mv2.jpg), [front](https://static.wixstatic.com/media/04330f_76376f5ae0a74627ac75f8bbfd206ec3~mv2.jpg), [rear](https://static.wixstatic.com/media/04330f_4aa3c6d5980249aeacf039843cf6bf62~mv2.jpg), [front quarter](https://static.wixstatic.com/media/04330f_ea9bd34a2a644916baad52805daa8b92~mv2.jpg), [low rear](https://static.wixstatic.com/media/04330f_96460833b424450eb794961e4b298035~mv2.jpg) and [front wing](https://static.wixstatic.com/media/04330f_0e95fc0dae78480398ee07f037344b5f~mv2.jpg).
- [Invelt Collection](https://www.inveltcollection.com/subaru-impreza-555-gr-a/p-82/) supplies both sides and opposite three-quarter views of another Group A car. The [1995 McRae archive](https://commons.wikimedia.org/wiki/Category:Subaru_Impreza_555_of_Colin_McRae_in_1995) provides additional angles.
- [Rally Plus](https://www.rallyplus.net/22028) shows the bonnet and overhead shape. [Motorsport Auctions](https://www.motorsportauctions.com/category/68/historic-rally-cars/listings/88194/prodrive-subaru-impreza-gc8.html) shows an auxiliary lamp installation.
- The Blueprints has [1993](https://www.the-blueprints.com/blueprints/cars/subaru/1011/view/subaru_impreza_wrx_1993/) and [1994](https://www.the-blueprints.com/blueprints/cars/subaru/1012/view/subaru_impreza_wrx_1994/) elevations and additional [1993](https://www.the-blueprints.com/blueprints/cars/subaru/48174/view/subaru_impreza_1993/) and [1994](https://www.the-blueprints.com/blueprints/cars/subaru/56921/view/subaru_impreza_wrx_1994/) side views. [Get Outlines](https://getoutlines.com/blueprints/2791/1994-subaru-impreza-wrx-sedan-blueprints) reproduces the same four-view sheet as Car Blueprints.
- [1995 Catalunya](https://www.sennake.be/moca_champ_ra/1995_subaru_impreza_555_wk.htm) and [1996 GC8](https://findblueprints.com/catalog/cars/subaru/subaru-impreza-wrx-4-door-sedan-1996) images provide secondary checks on the side profile. Year-specific fittings vary.

## Checks

- All 353 tests passed with `npm run verify`. The new tests check bumper recess depth and symmetry, the side glass, the rear window corner and the roof crown.
- The high and very low detail shells are closed and outward-facing, with zero boundary edges, non-manifold edges or winding conflicts. The measured length, width and roof height match the targets above.
- Both detail levels at day and night use 5,290 road triangles and four draw calls at each of 32 headings. The full inspection meshes retain the finer surfaces.
- The standalone game reached a stage countdown with Acrobat 2T selected and external requests blocked. The comparison passed checks for 30 pairs of renders, keyboard navigation, mobile width and the slider.
