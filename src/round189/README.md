# Felucca 14T · Build 189

[Download the 32-view comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/felucca-189/src/round189/Seed-Rally-86-189-Felucca-Views.html) · [Download Solo 189](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/felucca-189/src/round189/Seed-Rally-86-189-Felucca-Solo.html) · [All builds](../../README.md)

Open the downloaded HTML in a browser. Select an angle, then press **B** to switch between Builds 188 and 189. Drag to orbit and scroll to zoom. The two models share the same camera and lighting. The viewer hides the crew.

[![Felucca comparison viewer](viewer.png)](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/felucca-189/src/round189/Seed-Rally-86-189-Felucca-Views.html)

## Renault 5 Turbo · Group 4

The reference is the early mid-engined Renault 5 Turbo campaigned by Jean Ragnotti and Jean-Marc Andrié at the 1981 Monte Carlo Rally. The yellow, black and white paint follows their works car. Felucca retains the game's number **45** and omits sponsor artwork. Photographs show several wheel and auxiliary lamp combinations. This build uses the dark-centred, polished wheel style from the rear three-quarter reference, with a deeper dish at the rear, and a removable four-lamp carrier for night stages.

| View | Build 188 | Build 189 |
|---|---|---|
| Front quarter | ![Original](front188.png) | ![Revised](front.png) |
| Side | ![Original](side188.png) | ![Revised](side.png) |
| Nose | ![Original](nose188.png) | ![Revised](nose.png) |
| Tail | ![Original](tail188.png) | ![Revised](tail.png) |
| Rear quarter | ![Original](rear188.png) | ![Revised](rear.png) |
| Plan | ![Original](plan188.png) | ![Revised](plan.png) |

## Scale and interpretation

| Measurement | Build 189 | Evidence |
|---|---:|---|
| Day length with bumpers | 3,664 mm | FIA 669, item 6 and Renault manual |
| Wheelbase | 2,430 mm | FIA 669, item 3 and Renault manual |
| Body width at front / rear axle | 1,576 / 1,746 mm | FIA 669, items 4 and 5 |
| Maximum body width | 1,752 mm | Renault manual, page 28, PDF page 30 |
| Height to roof | 1,323 mm | Renault manual |
| Front / rear track | 1,346 / 1,474 mm | Renault manual |
| Front / rear overhang | 584 / 650 mm | Later FIA 205, item 209, used as a proxy |

The manual drawing sets the overall envelope. FIA 669 supplies the axle-plane widths, which differ from the maximum width across the shoulders. The later 205 form provides a split for the same 3,664 mm total length. The early form gives no independent overhang split. The night carrier projects forward of the day bumper. Roof height excludes the aerial and width excludes mirrors.

The pillar profiles, windscreen bow, arch lips, duct depth, lamp recesses and trim are original geometry estimated from the drawings and photographs. The 1982 outline and Cévennes photos serve as secondary references for shared bodywork. This round changes the exterior and its mounts. It retains the existing cockpit, powertrain and driving setup.

## Exterior details

| Front | Rear |
|---|---|
| [![Fluted headlamp and indicator](headlamp.png)](headlamp.png) | [![Upright rear cluster and slots](lamp.png)](lamp.png) |
| [![Bonnet outlet and pins](bonnet.png)](bonnet.png) | [![Intakes ahead of the rear wheel](intakes.png)](intakes.png) |
| [![Front glass and pillar](pillar.png)](pillar.png) | [![Quarter window and extractor](quarter.png)](quarter.png) |
| [![Auxiliary light carrier](carrier.png)](carrier.png) | [![Dish and rear arch](rim.png)](rim.png) |
| [![Bonnet up](openfront.png)](openfront.png) | [![Hatch up](openrear.png)](openrear.png) |

The grille and headlamps remain on the body as the bonnet rises. The rear lamp housings stay on the quarters as the spoiler, rear glass, wiper and plate rise with the hatch. Each door carries its own window, mirror and number panel. The bumpers and night carrier have separate damage attachments.

[Open door](door.png) · [Night lamps](night.png) · [Solo stage](stage.png)

## Verification

- All 30 [landmarks](landmarks189.csv) passed. [Mesh measurements](vertices189.csv) use the actual day bumper, tyre and body vertices. The [glass checks](glass189.csv) cover four front and five rear sections at both atlas resolutions.
- The 4,568-triangle closed shell has zero boundary edges, non-manifold edges, winding conflicts or detected self-intersections.
- All 40 [rendering configurations](audit189.csv) passed across four quality levels, five tyre configurations and both lighting kits. Across 32 road headings per configuration the car used 3,783–5,098 triangles and four draw calls. The game budget is 2,400–5,100 triangles. Close inspection uses the full model. Distant views omit the small rim fasteners and cull hidden surfaces.
- [864 wheel sweeps](clearance189.csv) and [168 bonnet and hatch poses](lids189.csv) returned zero crossings against the tested geometry. All [22 damage scenarios](impact189.csv) passed.
- Verified [64 gallery renders](views189.csv) and the desktop and mobile viewer layouts. The [before model](baseline189.csv) and [Corbeau Maxi](maxi189.csv) both matched their Build 188 mesh positions and indices in 20 comparisons each.
- The web garage loaded Build 189, Solo entered a stage and drove, and all 67 repository tests passed. Both compressed copies decoded byte-for-byte to the web build.

[Model source](felucca189.js) · [Render checks](audit189.js) · [Damage checks](impact189.js) · [Glass and lighting checks](optics189.js) · [Visibility input](visibilityInput189.py) · [Visibility bake](visibility189.cpp)

## Drawings and photographs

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
