# Felucca 14T · Build 192

[Download the 24-view comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/felucca-192/src/round192/Seed-Rally-86-192-Felucca-Views.html) · [Download Solo 192](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/felucca-192/src/round192/Seed-Rally-86-192-Felucca-Solo.html) · [Build 191 cockpit](../round191/README.md) · [Build index](../../README.md)

Open the downloaded HTML in a browser. Press **B** to compare the same angle in both builds. Use the arrow keys to change cameras, drag to look around and scroll to zoom. Press **0** to reset the camera.

[![Felucca 14T service viewer](viewer.png)](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/felucca-192/src/round192/Seed-Rally-86-192-Felucca-Views.html)

## Renault 5 Turbo Group 4

The main reference is the 1980 Calberson works car, chassis B0000036, registered 126 TZ 91. The model follows the early suspension shown in FIA form 669 and the compartment layout visible in the sale photographs. Service equipment differed across events. The model keeps Felucca’s number 45, exterior, cockpit and driving setup.

- **Under the bonnet** the canted eight-spoke spare rests behind a twin-fan radiator with a folded air deflector. Two reservoirs, a fuse block, wiring, coolant plumbing and raised black intake mouths sit on the painted inner wings.
- **Under the hatch** the longitudinal four sits ahead of the ribbed gearbox. A cross brace spans the rear towers. The alternator, pulleys, ignition leads, intake, metering assembly, air cleaner, heat shield, turbo, wastegate and exhaust run to either side. The floor follows the lower casing and silencer.
- **Spare shelf** is available in the wide rear views. Toggle **Show spare shelf** in camera 01 or select camera 02 to inspect the centre strap, buckle and anchors. In the workshop the rear view shows the loaded shelf and the engine view removes it. The spare follows the shelf, independently of the tailgate.
- **Suspension** uses upper and lower wishbones on all four corners, longitudinal torsion bars in front and coil springs at the rear. Cameras 18–23 have steering and travel sliders. The controls demonstrate the mesh through its range of motion. Spring rates, dampers and handling physics are unchanged.
- **Model limits** include estimated concealed mounting points, hose routes, fasteners and casting dimensions. Later cars and parts photographs provide secondary detail. This is a photo-based reconstruction. No measured 3D scan was available.

[Bonnet and hatch raised](open.png) · [Rear hatch frame](hatch.png) · [Underbody](underbody.png) · [Closed car](closed.png) · [Mobile viewer](mobile.png) · [Stage check](stage.png)

## Side-by-side comparison

| View | Build 191 | Build 192 |
|---|---|---|
| Open engine bay | ![Build 191](engine191.png) | ![Build 192](engine.png) |
| Rear load shelf | ![Build 191](shelf191.png) | ![Build 192](shelf.png) |
| Exhaust side | ![Build 191](right191.png) | ![Build 192](right.png) |
| Alternator and pulleys | ![Build 191](belt191.png) | ![Build 192](belt.png) |
| Turbocharger | ![Build 191](turbo191.png) | ![Build 192](turbo.png) |
| Transaxle | ![Build 191](transaxle191.png) | ![Build 192](transaxle.png) |
| Front compartment | ![Build 191](front191.png) | ![Build 192](front.png) |
| Radiator duct | ![Build 191](radiator191.png) | ![Build 192](radiator.png) |
| Reservoirs | ![Build 191](hydraulics191.png) | ![Build 192](hydraulics.png) |
| Bonnet reinforcement | ![Build 191](bonnet191.png) | ![Build 192](bonnet.png) |
| Front suspension | ![Build 191](frontarms191.png) | ![Build 192](frontarms.png) |
| Torsion bars | ![Build 191](bars191.png) | ![Build 192](bars.png) |
| Rear wishbones | ![Build 191](reararms191.png) | ![Build 192](reararms.png) |
| Rear spring seat | ![Build 191](coil191.png) | ![Build 192](coil.png) |
| Engine and gearbox | ![Build 191](driveline191.png) | ![Build 192](driveline.png) |

## Verification

- All [40 rendering configurations](audit192.csv) passed across four quality levels, five tyre setups and two lighting states. The 32 road angles per configuration used 3,801–5,004 triangles and four draw calls. The game retains extra geometry for close inspection.
- No open shell edges, non-manifold edges or winding conflicts were reported. The [landmark checks](landmarks192.csv) and [body measurements](vertices192.csv) passed.
- [248 panel poses](lids192.csv) and [864 tyre sweeps](clearance192.csv) cleared the tested fixed parts. The new service fittings cleared the shell, glazing, interior and resting tyres in the high-detail night model. The [94 cabin and door checks](fit192.csv) passed.
- [60 suspension poses](mechanisms192.csv) verified the 16 moving arm segments, body pivots, spring gaps, both lid stops and the load shelf. [22 damage cases](impact192.csv) covered the doors, bonnet, hatch, lights, mirrors, bumpers and rear impact.
- [48 comparison frames](views192.csv) rendered in WebGL. The [previous Felucca](baseline192.csv) and [Corbeau Maxi](maxi192.csv) matched the corresponding Build 191 vertex and index checks. The [instrument](instruments192.csv) and [door trim](door192.csv) checks passed.
- The web garage and standalone stage ran in Chromium. The 67 repository tests passed. Both compressed copies expanded to the exact root page. Superseded visibility data for earlier model rounds was removed from this build. The comparison retains the Build 191 data.

[Model source](felucca192.js) · [Motion checks](mechanisms192.js) · [Render checks](audit192.js) · [Damage checks](impact192.js) · [Glass](glass192.csv) · [Cameras](cameras192.json) · [Reference list](references192.json)

## References

- [FIA · Renault 5 Turbo, Group 4 form 669, suspension and transmission, page 6](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036101/homologation_form_number_669_group_4.pdf#page=6>)
- [RM Sotheby’s · history and works specification of 126 TZ 91](<https://rmsothebys.com/auctions/mc22/lots/r0056-1980-renault-5-turbo-group-4/>)
- [Ecurie · early Calberson car](<https://www.ecurie.co.uk/blog/2022/4/25/1980-renault-5-turbo-group-4>)
- [PlanetCarsZ · front spare, fan shroud, ducts and reservoirs](<https://www.planetcarsz.com/img/carros/galeria/2022/05/renault-5-turbo-grupo-4-1980-056-20220502123146-1600x1200.jpg>)
- [RM Sotheby’s · engine seen from the rear](<https://cdn.rmsothebys.com/1/2/4/5/e/3/1245e31199043b2b1f25927fb16e9fd58d87679a.webp>)
- [Ecurie · open engine bay from the side](<https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1650922495576-T9KAE2O7KTJI7MQK6H3L/1980-Renault-5-Turbo-Group-41241387_.jpg>)
- [Ecurie · spare and shelf installed](<https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1650922490844-PAO3GLG44MPU9CPZ4OA6/1980-Renault-5-Turbo-Group-41241396_.jpg>)
- [PlanetCarsZ · hatch and retaining strap](<https://www.planetcarsz.com/img/carros/galeria/2022/05/renault-5-turbo-grupo-4-1980-053-20220502123145-1600x1200.jpg>)
- [Artcurial · period service photograph](<https://www.artcurial.com/item-images/FR/576/10468576_Vue%2024.jpg?force_webp=true&w=700>)
- [Classic Driver · supplementary drive belt and turbo detail](<https://images.classicdriver.com/sites/default/files/article_images/14_86.jpg?width=821>)
- [AX Auto Parts · rear arm shapes](<https://www.axauto-parts.com/photos_produits/2551_Kit-2-triangles-arriere-R5-Turbo-1-2-silentblocs.jpg>)
- [Auxal · rear suspension exploded view](<https://static.wixstatic.com/media/3b00d2_14d06ec183f94841a97633dfc34db827~mv2.png/v1/fill/w_980%2Ch_645%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/3b00d2_14d06ec183f94841a97633dfc34db827~mv2.png>)
- [Front suspension · torsion bars, comparative detail](<https://i.servimg.com/u/f50/19/57/12/29/tx10.jpg>)
- [Technical Racing Cars · Cévennes suspension, comparison](<https://tech-racingcars.wikidot.com/renault-5-turbo-cevennes>)
