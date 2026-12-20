# Felucca 14T · Build 190

[Download the 36-view comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/felucca-190/src/round190/Seed-Rally-86-190-Felucca-Views.html) · [Download Solo 190](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/felucca-190/src/round190/Seed-Rally-86-190-Felucca-Solo.html) · [All builds](../../README.md)

Open the downloaded HTML and press **B** to swap between Builds 189 and 190. Choose a camera with the arrow keys. Drag to orbit and scroll to zoom. The last four cameras approximate photographs of the real car. Each has a direct link to the corresponding image below the controls.

[![Felucca comparison viewer](viewer.png)](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/felucca-190/src/round190/Seed-Rally-86-190-Felucca-Views.html)

## Renault 5 Turbo · Group 4

The design follows the early Renault 5 Turbo driven by Jean Ragnotti and Jean-Marc Andrié on the 1981 Monte Carlo Rally. Felucca keeps number **45**, its sponsor-free paint and the existing driving setup. The external details draw on the Renault collection car, exhibition examples, period photographs and the original homologation sheet. The 1982 front view is a secondary reference for the bumper and lamp carrier. The gallery shows the auxiliary lamps uncovered.

### Four photographic angles

| Angle | Build 189 | Build 190 |
|---|---|---|
| [Rear quarter](<https://wallup.net/wp-content/uploads/2019/09/881108-1980-82-renault-r5-turbo-group-4-wrc-rally-race-racing-1.jpg>) | ![Original](pov-tail189.png) | ![Revised](pov-tail.png) |
| [Exhibition side](<https://cdn-image.as-web.jp/2024/11/22181107/asimg_YGT02916_f867404aab3834a.jpg>) | ![Original](pov-side189.png) | ![Revised](pov-side.png) |
| [Right side](<https://cdn.shopify.com/s/files/1/0905/5702/2506/files/what-makes-renault-racing-colors-so-striking-1476934529344.jpg?v=1739184953>) | ![Original](pov-quarter189.png) | ![Revised](pov-quarter.png) |
| [Front and lamp carrier](<https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/1779726218303-9FEIN3TGMNLTXGQTYLVZ/01.jpg>) | ![Original](pov-front189.png) | ![Revised](pov-front.png) |

The four camera estimates use 52 manually selected features, including wheel centres, glazing corners, lamp locations and bumper ends. A perspective fit estimates viewing direction, target and distance. The viewer adds 11% framing room for inspection. Hand-picked points, unknown lens distortion and differences between photographed cars limit precision. The [point pairs](photo-anchors190.csv) and [camera fit](fit190.py) document how the views were derived. They do not establish an exact surface match.

### Body and lights

- The revised A-pillars meet a curved windscreen and a more crowned roof. The quarter glass has rounded corners and ends farther forward. A separate glazed partition opens the sightline through the rear screen.
- Tapered side ducts turn around the wing shoulders, with individual crossbars and rolled edges. The wheel arches have a pressed lip and the doors have a lower crease.
- Recessed, fluted headlamps sit beside the horizontal grille. The auxiliary carrier uses staggered lamps, and the indicators and fog lights sit in the front bumper.
- The rear clusters have amber indicators above a continuous red lens. Separate tail and brake circuits share that lens. Rounded extraction openings follow the outer edges. The left rear fog lamp and the underside of the bumper follow the collection reference.
- The black hatch panel, yellow lock panel, number plate, glass and roof lip lift together. The wings, pillar vents and rear lamps stay fixed. Mirrors and number panels travel with the doors.
- The 15-inch wheels have a machined outer lip, eight ventilation windows, a four-stud centre and a deeper rear dish. The game retains its original tyre sizes and suspension travel.

| Detail | Build 189 | Build 190 |
|---|---|---|
| Side profile | ![Original](side189.png) | ![Revised](side.png) |
| Front | ![Original](nose189.png) | ![Revised](nose.png) |
| Rear | ![Original](tail189.png) | ![Revised](tail.png) |
| Plan | ![Original](plan189.png) | ![Revised](plan.png) |
| Main light | ![Original](headlamp189.png) | ![Revised](headlamp.png) |
| Rear lamp | ![Original](lamp189.png) | ![Revised](lamp.png) |
| Side duct | ![Original](intakes189.png) | ![Revised](intakes.png) |

## Scale and interpretation

| Measurement | Build 190 | Evidence |
|---|---:|---|
| Day length with bumpers | 3,664 mm | FIA 669, item 6 and Renault manual |
| Wheelbase | 2,430 mm | FIA 669, item 3 and Renault manual |
| Body width at front / rear axle | 1,576 / 1,746 mm | FIA 669, items 4 and 5 |
| Maximum body width | 1,752 mm | Renault manual, page 28, PDF page 30 |
| Height to roof | 1,323 mm | Renault manual |
| Front / rear track | 1,346 / 1,474 mm | Renault manual |
| Front / rear overhang | 584 / 650 mm | Later FIA 205, item 209, used as a proxy |

The manual drawing sets the overall envelope. FIA 669 supplies the axle-plane widths, which differ from the maximum width across the shoulders. The later 205 form provides a split for the same 3,664 mm total length. The early form gives no independent overhang split. The night carrier projects forward of the day bumper. Roof height excludes the aerial and width excludes mirrors.

The pillar profiles, window bow, arch lips, ducts and lamp depths are reconstructed from multiple views. Wheel clearance allows the game's widest tyre at full travel, so arch gaps can differ from a stationary display car. The 1982 outline and Cévennes images provide additional context for shared bodywork.

[Front quarter](front.png) · [Rear quarter](rear.png) · [Quarter glass](quarter.png) · [Wheel detail](rim.png) · [Night](night.png) · [Braking](brake.png) · [Open bonnet](openfront.png) · [Open hatch](openrear.png) · [Door](door.png) · [Solo stage](stage.png)

## Verification

- All 30 [landmarks](landmarks190.csv) passed. [Mesh measurements](vertices190.csv) use the actual day bumper, tyre and body vertices. The [glass checks](glass190.csv) cover four front and five rear sections at both atlas resolutions.
- The 4,568-triangle closed shell has zero boundary edges, non-manifold edges, winding conflicts or detected self-intersections.
- All 40 [rendering configurations](audit190.csv) passed across four quality levels, five tyre configurations and both lighting kits. Across 32 road headings per configuration the car used 3,773–5,002 triangles and four draw calls. The game budget is 2,400–5,100 triangles. Close inspection uses the full model. The road mesh keeps the tyre, flange and dish while the detailed hub and fasteners appear at close range.
- [864 wheel sweeps](clearance190.csv) and [248 bonnet and hatch poses](lids190.csv) returned zero crossings against the tested geometry. All [22 damage scenarios](impact190.csv) passed.
- Verified [72 gallery renders](views190.csv) and the desktop and mobile viewer layouts. The [before model](baseline190.csv) and [Corbeau Maxi](maxi190.csv) both matched their Build 189 mesh positions and indices in 20 comparisons each.
- The web garage loaded Build 190, Solo entered a stage and drove, and all 67 repository tests passed. Both compressed copies decoded byte-for-byte to the web build.

[Model source](felucca190.js) · [Render checks](audit190.js) · [Damage checks](impact190.js) · [Glass and lighting checks](optics190.js) · [Visibility input](visibilityInput190.py) · [Visibility bake](visibility190.cpp)

## Drawings and photographs

- [Right rear · sloping lamp cluster, extractor and fog lamp](<https://wallup.net/wp-content/uploads/2019/09/881108-1980-82-renault-r5-turbo-group-4-wrc-rally-race-racing-1.jpg>)
- [Exhibition profile · Toyota Stadium](<https://cdn-image.as-web.jp/2024/11/22181107/asimg_YGT02916_f867404aab3834a.jpg>)
- [Renault collection · side and rear wheel close-up](<https://cdn.shopify.com/s/files/1/0905/5702/2506/files/what-makes-renault-racing-colors-so-striking-1476934529344.jpg?v=1739184953>)
- [Rear housing · amber and red lenses, fasteners and vents](<https://www.planetcarsz.com/img/carros/galeria/2023/02/renault-5-turbo-1-1982-64-20230213122155-1600x1068.jpg>)
- [Open hatch · fixed quarter apertures and lower sill](<https://www.planetcarsz.com/img/carros/galeria/2022/05/renault-5-turbo-1-1981-13-20220507165211-1600x1065.jpg>)
- [Front elevation · alternative Group 4 lighting](<https://www.planetcarsz.com/img/carros/galeria/2022/05/renault-5-turbo-grupo-4-1980-006-20220502123138-1600x1200.jpg>)
- [Renault 5 Turbo owner’s manual · dimension drawing on page 30](<https://www.renault5turbo.de/site/documents/BA1.pdf#page=30>)
- [FIA 669 · Group 4 front and rear photographs, axle-plane widths and wheelbase](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036101/homologation_form_number_669_group_4.pdf>)
- [FIA · 1980 Group 4 homologation record and extensions](<https://historicdb.fia.com/car/renault-5-turbo-1397-0>)
- [FIA 205 · later 3,664 mm body, item 209 for the overhang split](<https://historicdb.fia.com/sites/default/files/car_attachment/1589594401/homologation_form_number_205_group_b.pdf>)
- [Renault Classic · competition history and 1981 Monte Carlo photographs](<https://cdn.group.renault.com/ren/master/renault-classic/tools-and-services/Renault5TURBO.pdf.asset.pdf/d687c20fd2.pdf>)
- [GetOutlines · Renault 5 Turbo rally elevations](<https://getoutlines.com/blueprints/car/renault/renault-5-turbo-1982.png>)
- [GetOutlines · Renault 5 Turbo orthographic drawing](<https://getoutlines.com/blueprints/car/renault/renault-5-turbo.gif>)
- [Works car · right rear, roof, shoulders and wheel centres](<https://2.bp.blogspot.com/-NRQtjFBK0Ro/VqCjBp4kl1I/AAAAAAAAAwI/Wer1gY2DqtQ/s1600/RenaultGroup_74920_global_en.jpg>)
- [Front view · lamp carrier and bumper openings](<https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/1779726218303-9FEIN3TGMNLTXGQTYLVZ/01.jpg>)
- [Turin exhibition · front quarter and alternative wheel fitment](<https://hagerty-media-prod.imgix.net/2023/03/Turin-Rally-exhibit-rg-1981-renault-5-turbo-3.jpg?auto=format%2Ccompress&ixlib=php-3.3.0>)
- [1981 Monte Carlo · period competition photograph](<https://4.bp.blogspot.com/_Ft7TgGoxwak/TRDPHO7IOKI/AAAAAAAAMLQ/VS2E6DcN20A/s1600/1981%2B9%2Bragnotti.jpg>)
- [Red Bull · rally lighting and front elevation](<https://img.redbull.com/images/c_crop%2Cw_4928%2Ch_2464%2Cx_0%2Cy_816/c_auto%2Cw_1200%2Ch_630/f_auto%2Cq_auto/redbullcom/2020/1/19/glg9vr7vsxxgbyjymoeb/rally-mejores-grupo-4-renault-5-turbo-ragnotti>)
- [Cévennes · alternate Group 4 body and trim details](<https://www.speedholics.com/offerings/1981-renault-5-turbo-%22c%C3%A9vennes%22>)
