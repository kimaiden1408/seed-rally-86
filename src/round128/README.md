# Build 128 · Competition cars

[Group B](#group-b) · [Group A](#group-a) · [Gearboxes and brakes](#gearboxes-and-brakes) · [Evidence by car](#evidence-by-car) · [Browser measurements](#browser-measurements) · [WRC queue](#wrc-queue)

Pick a car in the garage and open **Inspect** for displacement, peak kW, peak Nm and the speed of each peak. The competition tables below retain each source unit. Engine maps, gearboxes and tyre choices run directly from [the browser and simulation source](../../index.html). [specs.json](specs.json) is the regression reference. The game needs no additional downloads.

## How to read these figures

Each row represents one selected competition setup. Manufacturers homologated alternative engines, brakes and ratios. A period photograph can establish the bodywork without identifying the gearset, boost or ballast inside. The notes identify mixed sources and selected limits.

- Power uses mechanical bhp, metric PS or kW as indicated. One PS equals 735.49875 W. One bhp equals approximately 745.699872 W. One kgf·m equals 9.80665 Nm.
- Power and torque belong to the crankshaft at full load after boost settles. The tests sweep every whole rpm and check both peaks again through the live turbo model from zero boost. Between measured points the curve is interpolated with modeled support points.
- The kg column is the car alone. Gameplay adds 160 kg of crew. A dry mass or regulatory floor does not establish a particular car’s event weight. Track is front / rear at the wheel centres.
- Tyre dimensions, front weight share, redline, braking hardware and gearing in the reference file are the **selected game settings**. Some are period options or estimates. Unsourced geometry, damping, alignment, aero, inertia, turbo dynamics, control maps, brake thickness, piston area, tyre response and shift times remain simulation parameters. The intake diameter is used in the Workshop. For stock cars its effect is included in the selected torque map.

## Group B

| No. | Car | Reference | cc | Power @ rpm | Nm @ rpm | kg | Track mm |
|---:|---|---|---:|---:|---:|---:|---:|
| 01 | [Ardent 5T](../round110/ardent_5t.jpg) | Audi Sport quattro S1 E2 · 1985 | 2110 | 350 kW @ 7500 | 480 @ 5500 | 1,090 | 1465 / 1502 |
| 02 | [Vespera SC](../round110/vespera_sc.jpg) | Lancia Rally 037 Evo 2 · 1984 | 2111 | 325 PS @ 8000 | 333.4 @ 5500 | 960 | 1508 / 1498 |
| 03 | [Petrel M4](../round110/petrel_m4.jpg) | Peugeot 205 Turbo 16 E2 · 1985–86 | 1775 | 460 bhp @ 7600 | 490 @ 5500 | 910 | 1400 / 1400 |
| 04 | [Halberd X4](../round110/halberd_x4.jpg) | Ford RS200 · 1986 | 1803.5 | 450 bhp @ 8000 | 489 @ 5500 | 1,050 | 1502 / 1497 |
| 05 | [Mamba TC](../round110/mamba_tc.jpg) | Lancia Delta S4 Corsa · 1986 | 1759.3 | 480 bhp @ 8400 | 490 @ 5000 | 966 | 1510 / 1535 |
| 06 | [Tasman 6R](../round110/tasman_6r.jpg) | Porsche 911 SC/RS 954 · 1984 | 2994 | 270 bhp @ 7000 | 277 @ 6200 | 960 | 1430 / 1470 |
| 07 | [Bantam 6X](../round110/bantam_6x.jpg) | MG Metro 6R4 International · 1986 | 2991.4 | 410 bhp @ 9000 | 366 @ 6500 | 1,040 | 1510 / 1515 |
| 08 | [Corbeau Maxi](../round110/corbeau_maxi.jpg) | Renault 5 Maxi Turbo · 1985 | 1527.4 | 350 PS @ 6500 | 421 @ 3750 | 905 | 1390 / 1490 |

## Group A

| No. | Car | Reference | cc | Power @ rpm | Nm @ rpm | kg | Track mm |
|---:|---|---|---:|---:|---:|---:|---:|
| 09 | [Veloce HR](../round120/README.md) | Lancia Delta HF Integrale Evoluzione · 1992 | 1995 | 295 PS @ 7000 | 421.7 @ 4500 | 1,200 | 1566 / 1526 |
| 10 | [Sentai GT4](../round118/README.md) | Toyota Celica GT-Four ST185 · 1992–93 | 1998 | 295 bhp @ 5700 | 459 @ 4000 | 1,200 | 1510 / 1510 |
| 11 | [Acrobat 2T](../round119/README.md) | Subaru Impreza 555 GC8 · 1995 | 1994.3 | 320 bhp @ 5500 | 440 @ 4000 | 1,230 | 1465 / 1455 |
| 12 | [Katana Evo](../round121/README.md) | Mitsubishi Lancer Evolution V · 1998 | 1997 | 290 PS @ 6000 | 509.9 @ 3500 | 1,230 | 1520 / 1507 |
| 13 | [Bastion RS](../round124/README.md) | Ford Escort RS Cosworth · 1993 | 1994.4 | 310 bhp @ 6250 | 450 @ 4500 | 1,220 | 1490 / 1505 |
| 14 | [Kaiser 3R](../round125/README.md) | BMW M3 E30 · 1987 | 2302 | 295 bhp @ 8400 | 285 @ 6500 | 1,025 | 1412 / 1424 |
| 15 | [Ronin TX](../round126/README.md) | Nissan Pulsar / Sunny GTI-R · 1992 RAC | 2026 | 220 kW @ 6400 | 374 @ 4800 | 1,110 | 1445 / 1435 |
| 16 | [Hiryu 18T](../round127/README.md) | Mazda 323 / Familia GT-R BG8Z · 1993 | 1839.6 | 300 bhp @ 7000 | 400 @ 4500 | 1,200 | 1445 / 1435 |

## Gearboxes and brakes

Each stage starts with the selected factory final drive. The setup screen still permits deliberate changes. Tyre radius changes road speed without changing the tooth ratios. The Peugeot uses the 35/9 and 26/23 pairs together. The Delta uses 55/12 and the Pulsar 54/12. Differential order is front / centre / rear. The brake columns list disc diameters in mm, front / rear.

| Car | Gate | Final | Front torque | Differentials | Gravel | Tarmac |
|---|---|---:|---:|---|---:|---:|
| Ardent 5T | 6 · H | 4.6250 | 50% | plate / locked / plate | 295 / 295 | 330 / 280 |
| Vespera SC | 5 · dogleg | 5.6250 | 0% | — / — / plate | 300 / 300 | 300 / 300 |
| Petrel M4 | 5 · H | 4.3961 | 33% | plate / viscous / plate | 300 / 300 | 300 / 300 |
| Halberd X4 | 5 · H | 5.0658 | 37% | viscous / viscous / viscous | 304 / 304 | 304 / 304 |
| Mamba TC | 5 · H | 5.6821 | 40% | plate / viscous / plate | 300 / 300 | 300 / 300 |
| Tasman 6R | 5 · H | 4.1900 | 0% | — / — / plate | 304 / 309 | 304 / 309 |
| Bantam 6X | 5 · H | 5.5219 | 35% | plate / viscous / plate | 304 / 304 | 316 / 316 |
| Corbeau Maxi | 5 · H | 3.8889 | 0% | — / — / plate | 277 / 277 | 300 / 300 |
| Veloce HR | 6 · H | 4.5833 | 47% | plate / viscous / torque sensing | 282 / 282 | 332 / 282 |
| Sentai GT4 | 6 · H | 4.2857 | 50% | torque sensing / viscous / torque sensing | 295 / 295 | 343 / 295 |
| Acrobat 2T | 6 · H | 4.8750 | 50% | active / active / plate | 300 / 280 | 355 / 300 |
| Katana Evo | 6 · sequential | 4.8750 | 50% | plate / plate / plate | 300 / 300 | 355 / 300 |
| Bastion RS | 7 · H | 7.8047 | 34% | plate / viscous / plate | 300 / 280 | 355 / 300 |
| Kaiser 3R | 5 · dogleg | 5.0000 | 0% | — / — / plate | 300 / 280 | 332 / 280 |
| Ronin TX | 6 · H | 4.5000 | 50% | open / active / viscous | 295 / 280 | 315 / 280 |
| Hiryu 18T | 6 · H | 4.2143 | 43% | plate / viscous / viscous | 295 / 295 | 330 / 295 |

[Full ratios, reverse, tyre sizes, dimensions, compression, restrictors and source URLs](specs.json). Arrays for dimensions use length, width and wheelbase in mm. Each brake and tyre pair runs front to rear. The selected caliper bores change piston area and wheel torque. Unknown bores retain class assumptions. Gravel hardware applies to snow and winter tyres. The driver can change tyres and setups independently.

## Evidence by car

Follow the linked sources to check individual choices. The Article 255 tables for [1992](https://historicdb.fia.com/sites/default/files/regulations/1440578063/appendix_j_1992.pdf#page=27) and [1993](https://historicdb.fia.com/sites/default/files/regulations/1440578161/appendix_j_1993_low.pdf#page=29) allow a 38 mm compressor inlet. The later [1995](https://historicdb.fia.com/sites/default/files/regulations/1440582215/appendix_j_1995_low.pdf#page=18) and [1998](https://historicdb.fia.com/sites/default/files/regulations/1440582787/appendix_j_1998_low.pdf#page=19) cars here use 34 mm.

### 01 · Ardent 5T

Audi gives 350 kW and 480 Nm. Peak speeds are estimated. The manual six-speed and locked centre represent one configuration.

[ausmotive.com](https://www.ausmotive.com/2010/03/03/geneva-audi-quattro-celebrates-30th-birthday.html) · [Technical sheet](https://tech-racingcars.wikidot.com/audi-sport-quattro-s1) · [FIA 264 p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_264_group_b.pdf#page=2) · [a1.myautoworld.com](https://a1.myautoworld.com/9431)

### 02 · Vespera SC

Upper 325 CV setting, 34 kgf·m and the 960 kg light configuration. Four front and two rear pistons. The pad areas are estimates.

[lanciarally037.com](https://www.lanciarally037.com/corsadati.htm) · [kitsdefibra.com p. 37](https://www.kitsdefibra.com/pdf/ficha-homologacion-fia-lancia-037-rally-grupo-b-numero-210.pdf#page=37) · [ixocollections.com](https://www.ixocollections.com/en/magazine/lancia-037-rally-course) · [lanciarally037.com](https://www.lanciarally037.com/e-corsadati.htm) · [lanciarally037.com](https://www.lanciarally037.com/e-corsaprova.htm) · [Technical sheet](https://tech-racingcars.wikidot.com/lancia-rally-037)

### 03 · Petrel M4

460 bhp engine option. The 910 kg and track figures come from a separate E2 specification. B-262 pages 6–7 supply the five-speed option and transfer pair.

[Ultimatecarpage](https://www.ultimatecarpage.com/spec/410/Peugeot-205-T16-Group-B.html) · [juwra.com](https://juwra.com/peugeot_205t16e2.html) · [FIA 262 p. 6](https://historicdb.fia.com/sites/default/files/car_attachment/1611151201/homologation_form_number_262_group_b.pdf#page=6) · [FIA 262 p. 7](https://historicdb.fia.com/sites/default/files/car_attachment/1611151201/homologation_form_number_262_group_b.pdf#page=7) · [rallybodykits.com p. 102](https://rallybodykits.com/pdf/fia-homologation-papers-peugeot-205-turbo-16-group-b-number-262.pdf#page=102) · [roadandtrack.com](https://www.roadandtrack.com/car-culture/a43326218/ford-rs200-peugeot-205-t16-driving-group-b-rally-legends/) · [motorsportmagazine.com](https://www.motorsportmagazine.com/archive/article/november-2004/61/peugeot-205-t16/)

### 04 · Halberd X4

Late 450 bhp tune with a 1,803.5 cc BDT. The power and torque references cover different competition settings.

[Technical sheet](https://tech-racingcars.wikidot.com/ford-rs200) · [rs200.org p. 30](https://www.rs200.org/RS200OCMAGS/RS200%20Owners%20Mag%20No2.pdf#page=30) · [www-live-dr.ricardo.com](https://www-live-dr.ricardo.com/projects/ford-rs200-drivetrain-solution) · [s3cf792cad773e861.jimcontent.com p. 157](https://s3cf792cad773e861.jimcontent.com/download/version/1501815917/module/12670981622/name/Ford%2520RS200_Owners_Manual.pdf#page=157)

### 05 · Mamba TC

480 bhp option with 966 kg from Stellantis Heritage. The transition between the blower and turbo is modeled.

[Stellantis Heritage](https://www.stellantisheritage.com/en-uk/heritage/news/lancia-delta-s4) · [Ultimatecarpage](https://www.ultimatecarpage.com/spec/249/Lancia-Delta-S4-Group-B.html) · [Technical sheet](https://tech-racingcars.wikidot.com/lancia-delta-s4) · [chelseamagazines.com p. 49](https://www.chelseamagazines.com/wp-content/uploads/2017/01/Racecar-Engineering-February-2017.pdf#page=49) · [classicdriver.com](https://www.classicdriver.com/de/car/lancia/delta/1985/740664) · [rallyssimo.it](https://www.rallyssimo.it/2020/04/05/lancia-delta-s4-tecnica-2-la-trasmissione/)

### 06 · Tasman 6R

Early 270 bhp competition engine and 960 kg homologation floor. Torque, peak speeds, track and gear set remain estimates.

[supercarnostalgia.com](https://supercarnostalgia.com/blog/porsche-911-sc-rs-954) · [FIA 207 p. 34](https://historicdb.fia.com/sites/default/files/car_attachment/1601080201/homologation_form_number_207_group_b.pdf#page=34)

### 07 · Bantam 6X

International high-rev engine. Keep the 2,400 mm wheelbase from the model. Published wheelbase figures differ.

[Technical sheet](https://tech-racingcars.wikidot.com/austin-mg-metro-6r4) · [Ultimatecarpage](https://www.ultimatecarpage.com/spec/8076/MG-Metro-6R4.html) · [mail.juwra.com](https://mail.juwra.com/mg_metro_6r4.html) · [autozine.org](https://www.autozine.org/Archive/MG/classic/Metro_6R4.html) · [6r4.com](https://www.6r4.com/6R4Transmission.htm)

### 08 · Corbeau Maxi

Renault quotes 350 hp, interpreted as metric horsepower. Torque comes from another Maxi tune. Power speed is estimated.

[Renault Classic p. 24](https://cdn.group.renault.com/ren/master/renault-classic/tools-and-services/Renault5TURBO.pdf.asset.pdf/d687c20fd2.pdf#page=24) · [Technical sheet](https://tech-racingcars.wikidot.com/renault-5-maxi-turbo) · [FIA 267 p. 66](https://historicdb.fia.com/sites/default/files/car_attachment/1589846401/homologation_form_number_267_group_b.pdf#page=66)

### 09 · Veloce HR

1992 media sheet specifies 295 CV and 43 kgf·m. The 55/12 final is a period option. Front plate settings are estimated.

[Friuli media book p. 58](https://www.rallyalpiorientali.it/wp-content/uploads/2021/08/MEDIA-BOOK-RALLY-DEL-FRIULI-ALPI-ORIENTALI_2021-compressed.pdf#page=58) · [Technical sheet](https://tech-racingcars.wikidot.com/lancia-delta-hf-integrale) · [FIA 5355](https://historicdb.fia.com/sites/default/files/car_attachment/1601056201/homologation_form_number_5355_group_a.pdf) · [FIA 1992 p. 27](https://historicdb.fia.com/sites/default/files/regulations/1440578063/appendix_j_1992.pdf#page=27)

### 10 · Sentai GT4

Toyota quotes 295 bhp and 459 Nm. The 1,200 kg figure is dry. The discs use competition fitments.

[Toyota](https://media.toyota.co.uk/toyota-celica-gt-four-st185/) · [turbocelica.nl](https://www.turbocelica.nl/grpaspecifications.htm) · [FIA 5451](https://historicdb.fia.com/sites/default/files/car_attachment/1479176401/homologation_form_number_5451_group_a.pdf) · [FIA 1992 p. 27](https://historicdb.fia.com/sites/default/files/regulations/1440578063/appendix_j_1992.pdf#page=27) · [FIA 1993 p. 29](https://historicdb.fia.com/sites/default/files/regulations/1440578161/appendix_j_1993_low.pdf#page=29)

### 11 · Acrobat 2T

Upper 320 bhp setup with active front and centre differentials. The control maps are estimates. Use 1,230 kg as the class minimum.

[Technical sheet](https://tech-racingcars.wikidot.com/subaru-impreza-gc8-555) · [impreza555.nl](https://impreza555.nl/specs.htm) · [FIA 5480](https://historicdb.fia.com/sites/default/files/car_attachment/1601049001/homologation_form_number_5480_group_a.pdf) · [FIA 1995 p. 18](https://historicdb.fia.com/sites/default/files/regulations/1440582215/appendix_j_1995_low.pdf#page=18)

### 12 · Katana Evo

Mitsubishi gives 290 PS and 52 kgf·m. Peak speeds follow a separate period specification. Plate preload and locking are estimates.

[Mitsubishi](https://www.mitsubishi-motors.com/jp/brand/motorsports/wrc/1998/) · [Technical sheet](https://tech-racingcars.wikidot.com/mitsubishi-lancer-evo-v) · [FIA 5585](https://historicdb.fia.com/sites/default/files/car_attachment/1601044202/homologation_form_number_5585_group_a.pdf) · [FIA 1998 p. 19](https://historicdb.fia.com/sites/default/files/regulations/1440582787/appendix_j_1998_low.pdf#page=19)

### 13 · Bastion RS

310 hp interpreted as mechanical horsepower. Retain the seven-speed rally option. The shift timing is simulated.

[Technical sheet](https://tech-racingcars.wikidot.com/ford-escort-mk-v-rs-cosworth) · [FIA 5466](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5466_group_a.pdf) · [FIA 1993 p. 29](https://historicdb.fia.com/sites/default/files/regulations/1440578161/appendix_j_1993_low.pdf#page=29)

### 14 · Kaiser 3R

295 hp selected within the quoted 280–300 hp range. Mechanical horsepower assumed. Five-speed dogleg with a plate rear differential.

[Technical sheet](https://tech-racingcars.wikidot.com/bmw-e30-m3) · [FIA 5327](https://historicdb.fia.com/sites/default/files/car_attachment/1662735601/homologation_form_number_5327_group_a.pdf)

### 15 · Ronin TX

Nissan lists 2,026 cc and 220 kW for the 1992 RAC car. Its torque and mass are lower bounds, so 374 Nm and 1,110 kg are estimates. Bore and stroke are unknown for this engine. A-5427 Type A gearing and rear release are options. The body retains the 1991 reference.

[Nissan Heritage](https://www.nissan-global.com/EN/HERITAGE_COLLECTION/pulsargti-r.html) · [FIA 5427 p. 30](https://historicdb.fia.com/sites/default/files/car_attachment/1731513601/homologation_form_number_5427_group_a.pdf#page=30) · [FIA 5427 p. 31](https://historicdb.fia.com/sites/default/files/car_attachment/1731513601/homologation_form_number_5427_group_a.pdf#page=31) · [FIA 5427 p. 64](https://historicdb.fia.com/sites/default/files/car_attachment/1731513601/homologation_form_number_5427_group_a.pdf#page=64) · [FIA 5427 p. 26](https://historicdb.fia.com/sites/default/files/car_attachment/1731513601/homologation_form_number_5427_group_a.pdf#page=26) · [FIA 5427](https://historicdb.fia.com/sites/default/files/car_attachment/1479168902/homologation_form_number_5427_group_a.pdf) · [FIA 1992 p. 27](https://historicdb.fia.com/sites/default/files/regulations/1440578063/appendix_j_1992.pdf#page=27)

### 16 · Hiryu 18T

The 1993 Group A floor is 1,200 kg after multiplying 1,839.6 cc by 1.7. A listed 422 Nm at 5,500 rpm implies 243.1 kW and exceeds the quoted 290–300 hp range. Use a modeled 400 Nm at 4,500 rpm and the 300 bhp endpoint.

[Technical sheet](https://tech-racingcars.wikidot.com/mazda-323-bg8-gtr) · [FIA 5473](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5473_group_a.pdf) · [FIA 1993 p. 29](https://historicdb.fia.com/sites/default/files/regulations/1440578161/appendix_j_1993_low.pdf#page=29) · [FIA 1993 p. 25](https://historicdb.fia.com/sites/default/files/regulations/1440578161/appendix_j_1993_low.pdf#page=25)

## Browser measurements

Each row sums separate studio renders in Chromium with SwiftShader. The camera includes the near crew. Visible triangles count the actual WebGL pass with the model tool’s standard daytime visibility. Geometry counts vertex and index buffers, including stored detail levels. Textures, temporary allocations and the crease workspace are excluded. These measurements do not predict phone frame rates.

| Set | Exterior triangles | Visible triangles | Draw calls | Geometry bytes | Running gear vertices |
|---|---:|---:|---:|---:|---:|
| 127 · High · B + A | 128,935 | 410,285 | 112 | 42,412,299 | 83,608 |
| 128 · High · B | 56,923 | 202,430 | 56 | 19,066,272 | 33,882 |
| 128 · High · A | 72,004 | 207,823 | 56 | 20,806,779 | 32,978 |
| 128 · High · B + A | 128,927 | 410,253 | 112 | 39,873,051 | 66,860 |
| 128 · Very Low · B + A | 113,736 | 313,070 | 96 | 33,748,903 | 62,956 |
| 128 · High · all 54 | 484,141 | 1,317,415 | 380 | 127,095,291 | 232,296 |
| 128 · Very Low · all 54 | 414,764 | 1,066,442 | 327 | 111,551,899 | 228,392 |

[Measurements for every model](measurements.json) compare the previous High build with both new detail settings. Only the Group B and Group A rows include dashboard byte counts. The old dashboard byte count is calculated from the measured component count at four bytes each. Running gear is hidden on Very Low for these 16 cars.

- The shared cockpit shader reads signed 16-bit dial and glow attributes. Face IDs and channel numbers remain integers. Unusual values outside the packed range fall back to floats. These attributes save 1,937,520 bytes across the 16 High models.
- Each coil shares vertices along a continuous spring. The spring keeps its radius and turn count as suspension travel changes its pitch. Thin link sections use five sides on High and four on Very Low. High running gear drops from 83,608 to 66,860 vertices. Group A adds 544 visible triangles while Group B drops 576. Total geometry storage falls 2,539,248 bytes across these 16 cars.
- Standard stage setups share a cached engine rating. For a linear torque segment the stationary point of power can occur between the endpoints. The evaluator checks that point and both ends. Changing the curve or rev limit produces a new result.
- No collapsed faces, non-manifold edges or winding conflicts were detected. The 16 High shells have 68–221 boundary edges each. Original triangle and draw-call warnings remain on all 16 cars. A nearby car requires seven calls on High and six on Very Low.

## Verification

Run the following from the project root with Node and Playwright available. Start the server in a second terminal with `npm start` before the browser checks.

```sh
npm run verify
node tools/models.cjs --software --render
LEVEL=vlow node tools/models.cjs --software --render
for group in --group-a --group-b
do
  node tools/models.cjs --software --render --night "$group"
  LEVEL=vlow node tools/models.cjs --software --damage "$group"
done
node tools/motion.cjs --software
```

The [spec tests](../../tests/specs128.test.cjs) check 16 sets of anchors, all three stage surfaces, final drives, brake sizes, workshop swaps and display values. The [browser tool](../../tools/models.cjs) also compares physical axle spacing with the rig, verifies the exported gearbox and starter, and checks dynamic mesh normals. These checks validate the implementation against the selected data. They cannot verify the original car’s dyno or test-stage behavior.

## WRC queue

Start with [25 · Vireo 4T](../round117/vireo_4t.jpg), the Peugeot 206 WRC reference. The [eight-car lineup](../round117/wrc.md) links to the existing views and [landmarks](../round117/wrc.json). All eight retain Build 127’s High visible triangle and draw counts. Use the current [measurements](measurements.json) as the new memory baseline because the dashboard shader is shared.

For each WRC entry, select a year and event, record how its mass was measured, and separate homologated alternatives from the chosen gearset. Record the original units and verify the full-load power and torque speeds before changing the body, cockpit and stage setups.
