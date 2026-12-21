# Barque 21T · Build 193

[Download the 29-view comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/barque-193/src/round193/Seed-Rally-86-193-Barque-Views.html) · [Download Solo 193](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/barque-193/src/round193/Seed-Rally-86-193-Barque-Solo.html) · [All builds](../../README.md)

Open either downloaded HTML file in a browser. In the comparison, press **B** to switch builds at the same angle, drag to orbit and scroll to zoom. Use the arrows to change cameras and **0** to reset. Cameras 19–22 show the wheels and lighting. Cameras 23–26 show the bonnet, boot and doors open.

[![Interactive comparison](viewer.png)](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/barque-193/src/round193/Seed-Rally-86-193-Barque-Views.html)

## Reference car

Barque 21T is modelled on the long-wheelbase Audi quattro that competed in Group 4 in 1981. FIA form 671 identifies the homologation. The 1981 Monte Carlo specification in Classic & Sports Car sets the dimensions and tracks. The Typ 85 drawing helps locate the pillars, roof and side glass. The rally drawing and period photographs show how the extended wings and spoiler sit on the coupe body.

The white, red and grey car photographed by PlanetCarsZ guides the lamps, bodywork, raised wing and optional six-lamp rack. Period cars varied in trim and equipment. This version combines those visual references with Barque’s number 46 and fictional markings. The photographs support the shapes and relative positions of the details. No scan or measured tooling data was available for the individual surfaces. The game’s engine, gearing, tyres, suspension settings and driving physics remain unchanged.

| Dimension | Mesh in mm | Basis |
| --- | ---: | --- |
| Daytime bumper length | 4,404 | 1981 competition specification |
| Width across both axle flares | 1,733 | 1981 competition specification |
| Height to roof crown | 1,344 | 1981 competition specification |
| Wheelbase | 2,524 | 1981 competition specification |
| Front and rear tracks | 1,465 / 1,502 | 1981 competition specification |
| Front and rear overhangs | 908 / 972 | FIA B-242, item 209, later car with matching length and wheelbase |

The overhang split is an estimate for the Group 4 car. Width excludes the mirrors. Height excludes the aerial. Night lights extend ahead of the bumper. [Measured vertices](vertices193.csv) · [All 30 landmarks](landmarks193.csv)

## Exterior comparison

| Camera | Build 192 | Build 193 |
| --- | --- | --- |
| Front quarter | [![Front quarter in Build 192](front192.png)](front192.png) | [![Front quarter in Build 193](front.png)](front.png) |
| Profile | [![Profile in Build 192](side192.png)](side192.png) | [![Profile in Build 193](side.png)](side.png) |
| Rear quarter | [![Rear quarter in Build 192](rear192.png)](rear192.png) | [![Rear quarter in Build 193](rear.png)](rear.png) |
| Nose | [![Nose in Build 192](nose192.png)](nose192.png) | [![Nose in Build 193](nose.png)](nose.png) |
| Tail | [![Tail in Build 192](tail192.png)](tail192.png) | [![Tail in Build 193](tail.png)](tail.png) |
| Plan | [![Plan in Build 192](plan192.png)](plan192.png) | [![Plan in Build 193](plan.png)](plan.png) |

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

[Stage lights](night.png) · [Solo driving check](stage.png) · [Phone layout](mobile.png)

## Verification

- The generated shell has 5,384 triangles, positive volume and zero boundary, non-manifold or conflicting edges. The shell and glass check found no self-intersections. [Glass sections](glass193.csv) record bow at 84% of each half-span to distinguish the pane from the rounded corners.
- All [40 configurations](audit193.csv) passed at 32 road headings each. The road renderer used 4,116–5,063 triangles and four calls. The 5,100-triangle ceiling applies to the road renderer. The garage uses the complete model.
- The [864 tyre poses](clearance193.csv) cover four tyre envelopes, both sides, front steering through ±40° and wheel travel from −60 to +100 mm. No shell or tested equipment crossings were found. The widest envelope combines maximum width and radius as a stress case.
- The [168 lid poses](lids193.csv) include rest, support and full-open positions with and without the rally rack. The [22 damage scenarios](impact193.csv) check panel movement, independent lamp breakage and detachable fittings. No main lamps followed an opening panel. A night impact near the rack can detach all six auxiliary lamps together.
- The [before model](baseline193.csv) matched Build 192 vertex and index checksums for body, glass, trim, interior and crew across both lighting kits and the highest and lowest graphics levels. The [viewer](views193.csv) completed 58 renders with zero WebGL errors. The web garage loaded 193, Solo entered a live stage, and [67 repository tests](regression193.txt) passed. Both compressed website copies decoded byte-for-byte to the verified page.

[Model](barque193.js) · [Cameras](cameras193.json) · [Render checks](audit193.js) · [Damage checks](impact193.js) · [Lighting checks](optics193.js) · [Visibility input](visibilityInput193.py) · [Visibility tool](visibility193.cpp) · [Intersection tool](crossings193.cpp)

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
