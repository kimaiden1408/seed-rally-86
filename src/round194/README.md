# Barque 21T · Build 194

[Download the 34-view comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/barque-194/src/round194/Seed-Rally-86-194-Barque-Views.html) · [Download Solo 194](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/barque-194/src/round194/Seed-Rally-86-194-Barque-Solo.html) · [All builds](../../README.md)

Open the downloaded comparison in a browser. Press **B** to switch between builds without moving the camera. Use the arrow keys to change views, drag to orbit, scroll to zoom and press **0** to reset. Cameras 30–34 include a link to the corresponding photograph.

[![Interactive comparison](viewer.png)](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/barque-194/src/round194/Seed-Rally-86-194-Barque-Views.html)

## What changed

The door now ends 95 mm farther forward. The inclined B-pillar, longer rear quarter window and rounded corner at the C-pillar follow the early long-wheelbase coupé. The shallower waist crease continues across the door and turns into the boxed rear wing. A lower arch lip follows each tyre shoulder. The front opening retains room for steering at full compression.

The nose has a slatted grille with four interlocking rings, recessed rectangular headlamps, inset indicators and a revised lower apron. At the rear, the amber lenses wrap around the reversing lights. The running lights and brake lights share the lower red lens with separate circuits. The rear wing and cooler sit above a ribbed panel and red reflector strip.

## Reference car

FIA form 671 identifies the Group 4 Audi quattro. The [first-generation rally specification](https://www.juwra.com/audi_quattro.html) supplies the six published dimensions. The Typ 85 and rally drawings guide the roof, glazing and body sections. Photographs of the white, red and grey rally reconstruction show the lamp housings, spoiler and six-lamp night kit. Other period and restored cars provide cross-checks for the side profile and trim.

Markings and number 46 belong to Barque. The car combines details from several reference views. The panels and small fittings are estimates from drawings and photos. The engine, gearbox, suspension, tyre physics and handling settings are unchanged.

| Dimension | Mesh in mm | Basis |
| --- | ---: | --- |
| Daytime bumper length | 4,404 | 1981 competition specification |
| Width across both axle flares | 1,733 | 1981 competition specification |
| Height to roof crown | 1,344 | 1981 competition specification |
| Wheelbase | 2,524 | 1981 competition specification |
| Front and rear tracks | 1,465 / 1,502 | 1981 competition specification |
| Front and rear overhangs | 908 / 972 | FIA B-242, item 209, later car with matching length and wheelbase |

The overhang split is an estimate for the Group 4 car. Width excludes the mirrors. Height excludes the aerial. Night lights extend ahead of the bumper. [Measured vertices](vertices194.csv) · [All 30 landmarks](landmarks194.csv)

## Exterior comparison

| Camera | Build 193 | Build 194 |
| --- | --- | --- |
| Front quarter | [![Front quarter in Build 193](front193.png)](front193.png) | [![Front quarter in Build 194](front.png)](front.png) |
| Profile | [![Profile in Build 193](side193.png)](side193.png) | [![Profile in Build 194](side.png)](side.png) |
| Rear quarter | [![Rear quarter in Build 193](rear193.png)](rear193.png) | [![Rear quarter in Build 194](rear.png)](rear.png) |
| Nose | [![Nose in Build 193](nose193.png)](nose193.png) | [![Nose in Build 194](nose.png)](nose.png) |
| Tail | [![Tail in Build 193](tail193.png)](tail193.png) | [![Tail in Build 194](tail.png)](tail.png) |
| Plan | [![Plan in Build 193](plan193.png)](plan193.png) | [![Plan in Build 194](plan.png)](plan.png) |

## Photo comparison

[![Side profile with a link to its reference photograph](reference.png)](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/barque-194/src/round194/Seed-Rally-86-194-Barque-Views.html)

The five extra camera positions use a perspective fit to 79 hand-picked photo landmarks. The fit estimates the viewing direction and distance. The viewer recentres the car and leaves space around it. A tighter camera depth range keeps the door markings legible in the long-lens profile. The residuals measure the camera fit in pixels on the reference frames. They cannot establish construction tolerances on the original car.

| Preset | Source photograph | Build 194 | Mean reprojection error |
| --- | --- | --- | ---: |
| 30 | [Profile](https://cdn.planetcarsz.com/carros/2023/01/53257/audi-quattro-group-4-1981-galeria-0001354400.jpg) | [Side glass and door](profile-fit.png) | 7.69 px at 900 × 675 |
| 31 | [Front](https://cdn.planetcarsz.com/carros/2023/01/53257/audi-quattro-group-4-1981-galeria-0001354402.jpg) | [Grille and valance](nose-fit.png) | 6.97 px at 900 × 675 |
| 32 | [Rear](https://cdn.planetcarsz.com/carros/2023/01/53257/audi-quattro-group-4-1981-galeria-0001354403.jpg) | [Light clusters and wing](tail-fit.png) | 6.98 px at 900 × 675 |
| 33 | [Approach](https://cdn.planetcarsz.com/carros/2023/01/53257/audi-quattro-group-4-1981-galeria-0001354396.jpg) | [Front quarter](approach.png) | 6.22 px at 536 × 402 |
| 34 | [Departure](https://cdn.planetcarsz.com/carros/2023/01/53257/audi-quattro-group-4-1981-galeria-0001354397.jpg) | [Rear quarter](departure.png) | 7.45 px at 536 × 402 |

[Photo landmarks](photo-anchors194.csv) · [Fitted cameras](calibration194.json) · [Perspective fit](photo-fit194.py)

## Details

A continuous shell links the rolled arch lips, stepped shoulders and narrow waist to the windscreen, the inclined B posts and the tapering quarter windows. The fixed rear glass ends ahead of the boot. The bonnet carries the quick releases and vent banks. Each door carries its glazing, number, handle and mirror. The wing moves with the boot.

| Front | Rear |
| --- | --- |
| [![Lens and grille](headlamp.png)](headlamp.png) | [![Tail, reverse and indicator lenses](lamp.png)](lamp.png) |
| [![Intakes and turn indicators](intakes.png)](intakes.png) | [![Wing and ribbed cooler](wing.png)](wing.png) |
| [![Windscreen](glass.png)](glass.png) | [![Quarterlight and extractor](quarter.png)](quarter.png) |
| [![Bonnet](bonnet.png)](bonnet.png) | [![Radial vents and five studs](rim.png)](rim.png) |
| [![Raised bonnet](openfront.png)](openfront.png) | [![Open boot](openrear.png)](openrear.png) |
| [![Sliding window and handle](door.png)](door.png) | [![Open door](opendoor.png)](opendoor.png) |
| [![Night equipment](carrier.png)](carrier.png) | [![Braking](stop.png)](stop.png) |

[Stage lights](night.png) · [Solo stage](stage.png) · [Phone layout](mobile.png)

## Verification

- The generated shell has 5,756 triangles, positive volume and zero boundary, non-manifold or conflicting edges. The shell and glass check found no self-intersections. [Glass sections](glass194.csv) record bow at 84% of each half-span to distinguish the pane from the rounded corners.
- All [40 configurations](audit194.csv) passed at 32 road headings each. The road renderer used 4,197–5,030 triangles and four calls. The 5,100-triangle ceiling applies to the road renderer. The garage uses the complete model.
- The [864 tyre poses](clearance194.csv) cover four tyre envelopes, both sides, front steering through ±40° and wheel travel from −60 to +100 mm. No shell or tested equipment crossings were found. The widest envelope combines maximum width and radius as a stress case.
- The [168 lid poses](lids194.csv) include rest, support and full-open positions with and without the rally rack. The [22 damage scenarios](impact194.csv) check panel movement, independent lamp breakage and detachable fittings. No main lamps followed an opening panel. A night impact near the rack can detach all six auxiliary lamps together.
- The [before model](baseline194.csv) matched Build 193 vertex and index checksums for body, glass, trim, interior and crew across both lighting kits and the highest and lowest graphics levels. The [viewer](views194.csv) completed 68 renders with zero WebGL errors. The web garage loaded 194, [Solo entered a live stage](smoke194.txt), and [67 repository tests](regression194.txt) passed. Both compressed website copies decoded byte-for-byte to the verified page.

[Model](barque194.js) · [Cameras](cameras194.json) · [Render checks](audit194.js) · [Damage checks](impact194.js) · [Lighting checks](optics194.js) · [Visibility input](visibilityInput194.py) · [Visibility tool](visibility194.cpp) · [Intersection tool](crossings194.cpp)

## Drawings and photographs

- [FIA Historic Database · Audi Quattro, Group 4, form 671](<https://historicdb.fia.com/node/94059>)
- [FIA 671 · Group 4 homologation file](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036101/homologation_form_number_671_group_4.pdf>)
- [Classic & Sports Car · 1981 Monte Carlo car, dimensions and tracks](<https://www.classicandsportscar.com/news/csc-features/all-hail-the-mighty-quattro-%E2%80%93-star-of-stage-and-screen>)
- [JUWRA · first generation rally specifications](<https://www.juwra.com/audi_quattro.html>)
- [FIA B-242 · later long-wheelbase car, overhangs in item 209 only](<https://historicdb.fia.com/sites/default/files/car_attachment/1601078401/homologation_form_number_242_group_b.pdf#page=2>)
- [Drawing Database · quattro rally elevations and plan](<https://drawingdatabase.com/audi-quattro-1980/>)
- [Silodrome · history of the reconstructed rally car](<https://silodrome.com/audi-quattro-group-4/>)
- [PlanetCarsZ · 1981 Group 4 gallery](<https://www.planetcarsz.com/carros/audi-quattro-group-4-1981>)
- [Typ 85 line drawing · early body geometry](<https://i.pinimg.com/originals/99/e8/b5/99e8b51f7b4848be6a02a9132fb468b7.jpg>)
- [Rally drawing · side, front, rear and roof](<https://drawingdatabase.com/wp-content/uploads/2014/03/audi-quattro-4.gif>)
- [Technical drawing · coupe profile](<https://i.pinimg.com/originals/44/eb/f4/44ebf4b79a4f6bcc4243ecfc70eff09d.jpg>)
- [Cutaway · body package](<https://drawingdatabase.com/wp-content/uploads/2014/03/audi-quattro-3.jpg>)
- [Red Bull · Blomqvist in Sweden, front three-quarter](<https://img.redbull.com/images/c_limit%2Cw_1500%2Ch_1000/f_auto%2Cq_auto/redbullcom/2018/02/15/4de06f9b-5943-4d55-b926-903be39b5284/wrc-audi-blomqvist-video>)
- [Snow rally · aft three-quarter](<https://auto.vercity.ru/gallery/img/automobiles/Audi/1981%20Audi%20Quattro%20Group%204%20Rally%20Car/900x/1981%20Audi%20Quattro%20Group%204%20Rally%20Car%20014.jpg>)
- [Snow rally · competition lighting](<https://4.bp.blogspot.com/-xqY3fYiQQn8/WH6-Wvl5-iI/AAAAAAAAKdY/VD5F08XwAWgL7lHHJbNtLy6B_VyFM7erQCLcB/s1600/2%2Bv68bv9.jpg>)
- [Alternate car · side and wheel fitment](<https://www.planetcarsz.com/img/carros/galeria/2022/02/audi-quattro-22-rally-car-1981-090-20220220205518-1600x1068.jpg>)
- [Rear quarter · rim, waist and C pillar](<https://www.planetcarsz.com/img/carros/galeria/2023/01/audi-quattro-group-4-1981-26-20230109073449-1600x1200.jpg>)
- [Front three-quarter and mirrors](<https://cdn.planetcarsz.com/carros/2023/01/53257/audi-quattro-group-4-1981-galeria-0001354396.jpg>)
- [Rear three-quarter and valance](<https://cdn.planetcarsz.com/carros/2023/01/53257/audi-quattro-group-4-1981-galeria-0001354397.jpg>)
- [Driver side and door glazing](<https://cdn.planetcarsz.com/carros/2023/01/53257/audi-quattro-group-4-1981-galeria-0001354400.jpg>)
- [Lamp rack and grille](<https://cdn.planetcarsz.com/carros/2023/01/53257/audi-quattro-group-4-1981-galeria-0001354401.jpg>)
- [Front elevation and brake ducts](<https://cdn.planetcarsz.com/carros/2023/01/53257/audi-quattro-group-4-1981-galeria-0001354402.jpg>)
- [Rear elevation and heat exchanger](<https://cdn.planetcarsz.com/carros/2023/01/53257/audi-quattro-group-4-1981-galeria-0001354403.jpg>)
- [Collecting Cars · 1981 rally car, left profile](<https://collectingcars.imgix.net/012256/Quattro-107.jpg?auto=format%2Ccompress&cs=srgb&fit=clip&q=85&w=2000>)
- [Collecting Cars · opposite profile](<https://collectingcars.imgix.net/012256/Quattro-108.jpg?auto=format%2Ccompress&cs=srgb&fit=clip&q=85&w=2000>)
- [Fahrzeugbilder · lamp positions, grille and front mask](<https://www.fahrzeugbilder.de/1024/audi-rallyequattro-das-originalwagen-mit-42216.jpg>)
- [RM Sotheby’s · London 2020, 1981 Audi quattro Group 4](<https://rmsothebys.com/auctions/lf20/lots/r0068-1981-audi-quattro-group-4/>)
