# Group B specifications · Build 215

[Download Solo 215](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/groupb-215/src/round215/Seed-Rally-86-215-GroupB-Solo.html) · [Specification data](specs.json) · [Desktop sheet](sheet.png) · [Mobile sheet](mobile.png)

Select **Group B**, pick a car and open **Technical sheet**. Switch between gravel, tarmac, mixed and snow to see the selected equipment and gearing. The links below each sheet open the source documents. FIA page numbers refer to the PDF viewer.

## Stock specifications

Each row represents a competition configuration. Manufacturers offered several engine settings and homologated more than one gearbox, axle and brake package. The choices below draw on those options. They do not establish the setup of a particular chassis at a specific rally.

| Car | Reference | cc | Power | rpm | Nm | rpm | kg |
|---|---|---:|---:|---:|---:|---:|---:|
| Ardent 5T | 1985 Audi Sport quattro S1 E2 | 2110 | 350 kW | ≈7500 | 480 | ≈5500 | 1090 |
| Vespera SC | 1984 Lancia Rally 037 Evo 2 | 2110.9 | 325 PS | 8000 | 333.4 | 5500 | 980 |
| Petrel M4 | 1986 Peugeot 205 Turbo 16 Evo 2 | 1775 | 460 bhp | 7600 | 490 | 5500 | 910 |
| Halberd X4 | 1986 Ford RS200 1.8 BDT | 1803.5 | 450 bhp* | 8000 | 489 | 5500 | 1050 |
| Mamba TC | 1986 Lancia Delta S4 Corsa | 1759.3 | 480 bhp | 8400 | 490 | 5000 | 966 |
| Tasman 6R | 1984 Porsche 911 SC/RS (954) | 2994 | 270 bhp | ≈7000 | ≈277 | ≈6200 | ≈960 |
| Bantam 6X | 1986 MG Metro 6R4 International | 2991.4 | 410 bhp | 9000 | 366 | 6500 | 1040 |
| Corbeau Maxi | 1985 Renault Maxi 5 Turbo | 1527.4 | 350 PS | ≈6500 | ≈421 | ≈3750 | 905 |

PS, CV and ch use 735.49875 W per metric horsepower. Each bhp uses 745.6998715822702 W. The asterisk marks Ford’s unspecified HP convention, interpreted as bhp. The simulation anchors each full-load curve to the selected power and torque. It interpolates between those points. Mass excludes the game’s 160 kg crew allowance.

**≈** marks an estimate or a value borrowed from another tune. The remaining data also have limits. Weight distribution, steering lock, engine response, limiter speed, suspension settings and tyre fitments include assumptions. Gear speeds are calculated at the limiter with zero slip. They are not recorded stage speeds.

## Dimensions and brake options

All dimensions are in mm. Each brake cell gives front and rear **diameter × thickness**. The simulation uses the corresponding piston areas and disc thicknesses in the brake torque and thermal calculations.

| Car | Length × width × height | Wheelbase | Track F / R | Gravel brakes | Tarmac brakes |
|---|---:|---:|---:|---:|---:|
| Ardent 5T | 4240.0 × 1860.0 × 1344 | 2224.0 | 1465 / 1502 | 295 × 28 / 280 × 25.4 | 330 × 32 / 280 × 25.4 |
| Vespera SC | 3977 × 1820 × 1240 | 2440 | 1508 / 1498 | 300 × 20.1 / 300 × 20.1 | 300 × 20.1 / 300 × 20.1 |
| Petrel M4 | 3825 × 1770 × 1353 | 2540 | 1430 / 1430 | 300 × 28 / 300 × 28 | 300 × 28 / 300 × 28 |
| Halberd X4 | 4000 × 1785 × 1321 | 2530 | 1502 / 1497 | 304 × 28 / 304 × 28 | 304 × 28 / 304 × 28 |
| Mamba TC | 4092 × 1860 × 1360 | 2440 | 1510 / 1535 | 300 × 30 / 300 × 25 | 300 × 30 / 300 × 25 |
| Tasman 6R | 4291 × 1750 × ≈1320 | 2272 | ≈1430 / 1470 | 304 × 32 / 309 × 28 | 304 × 32 / 309 × 28 |
| Bantam 6X | 3657 × 1860 × 1500 | 2412 | 1510 / 1515 | 304 × 32 / 304 × 32 | 316 × 28 / 316 × 28 |
| Corbeau Maxi | 3700 × 1769 × 1320 | 2430 | 1390 / 1490 | 276.6 × 26.1 / 276.6 × 26.1 | 299 × 28 / 299 × 28 |

## Transmission and tyres

Final drives include the transfer gears. The stock setup menu uses the researched alternatives in [specs.json](specs.json). Old saves with an unavailable ratio fall back to the surface recommendation. Tyre sizes below are front then rear. A single size applies to both axles.

| Car | Forward gears | Gravel final | Tarmac final | Gravel tyres | Tarmac tyres |
|---|---:|---:|---:|---|---|
| Ardent 5T | 6 | 4.6250 | 4.6250 | 235/60 R15 | 255/50 R16 |
| Vespera SC | 5 | 5.6250 | 5.6250 | 205/55 R16 / 225/50 R16 | 205/50 R15 / 265/40 R18 |
| Petrel M4 | 5 | 5.9357 | 5.9357 | 215/65 R15 | 235/50 R16 |
| Halberd X4 | 5 | 5.0658 | 4.5652 | 225/50 R16 | 245/40 R16 |
| Mamba TC | 5 | 5.6821 | 5.6821 | 205/55 R16 | 235/660 R16 / 290/660 R16 |
| Tasman 6R | 5 | 4.3750 | 4.3750 | 205/65 R15 / 235/60 R15 | 205/55 R16 / 225/50 R16 |
| Bantam 6X | 5 | 5.5219 | 4.9903 | 225/60 R15 / 235/60 R15 | 255/50 R16 / 315/40 R16 |
| Corbeau Maxi | 5 | 3.8889 | 3.8889 | 195/65 R15 / 235/60 R15 | 205/55 R15 / 265/45 R15 |

## Car-by-car sources

### Ardent 5T · Audi Sport quattro S1 E2

Audi quotes 350 kW and 480 Nm. Peak speeds are estimates from a higher boost setting. B-264 corrects the wheelbase on page 56 and updates the body on page 73. Six-speed manual with the centre locked. Pages 60 and 62 list the 295/280 and 330/280 mm brake pairs. The 16-inch tarmac wheel follows the S1 specification. The tyre sections and gravel fit are approximations.

[Audi release via AUSmotive](https://www.ausmotive.com/2010/03/03/geneva-audi-quattro-celebrates-30th-birthday.html) · [Audi history](https://a1.myautoworld.com/9431) · [Tech-RacingCars](https://tech-racingcars.wikidot.com/audi-sport-quattro-s1) · [FIA B-264 p. 36](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_264_group_b.pdf#page=36) · [FIA B-264 p. 56](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_264_group_b.pdf#page=56) · [FIA B-264 p. 60](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_264_group_b.pdf#page=60) · [FIA B-264 p. 62](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_264_group_b.pdf#page=62) · [FIA B-264 p. 73](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_264_group_b.pdf#page=73)

### Vespera SC · Lancia Rally 037 Evo 2

The Evo 2 sheet gives 310–325 CV at 8,000 rpm and 34 kgf·m at 5,500. This car uses 325 CV, the common WRC ratios, 40% limited slip and 980 kg in running order. The wheelbase and overhangs give 3,977 mm within the FIA range of 3,947–4,007 mm. The original Italian rating uses CV. At 325 CV the game now delivers 239.04 kW, down from 242.35 kW with the old bhp conversion. The 34 kgf·m rating converts to 333.4261 Nm. B-210 p. 100 gives 2,110.9 cc. Page 2 gives the 2,440 mm wheelbase. The Italian sheet identifies the 960 kg cars as lighter examples and describes the staggered P7 fitment.

[Lancia Rally 037 technical data (IT)](https://www.lanciarally037.com/corsadati.htm) · [Tech-RacingCars](https://tech-racingcars.wikidot.com/lancia-rally-037) · [FIA B-210 p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1662976801/homologation_form_number_210_group_b.pdf#page=2) · [FIA B-210 p. 30](https://historicdb.fia.com/sites/default/files/car_attachment/1662976801/homologation_form_number_210_group_b.pdf#page=30) · [FIA B-210 p. 31](https://historicdb.fia.com/sites/default/files/car_attachment/1662976801/homologation_form_number_210_group_b.pdf#page=31) · [FIA B-210 p. 100](https://historicdb.fia.com/sites/default/files/car_attachment/1662976801/homologation_form_number_210_group_b.pdf#page=100)

### Petrel M4 · Peugeot 205 Turbo 16 Evo 2

The 460 bhp tune uses the B-262 Evo 2 body and five-speed manual on pages 59 and 61. The April 1986 transfer pair is 29/19. Tracks and mass follow the competition sheet. The one-third front drive share is nominal. The Evo 2 amendment supersedes the 1,674 mm width on the base sheet. Page 61 gives the 2.695 reverse ratio. The 35/9 axle can also use the July 1986 transfer on p. 121. The 430 hp listing is a different rating. Tyre sections are approximations.

[Ultimatecarpage](https://www.ultimatecarpage.com/spec/410/Peugeot-205-T16-Group-B.html) · [juwra](https://juwra.com/peugeot_205t16e2.html) · [FIA B-262 p. 7](https://historicdb.fia.com/sites/default/files/car_attachment/1611151201/homologation_form_number_262_group_b.pdf#page=7) · [FIA B-262 p. 10](https://historicdb.fia.com/sites/default/files/car_attachment/1611151201/homologation_form_number_262_group_b.pdf#page=10) · [FIA B-262 p. 59](https://historicdb.fia.com/sites/default/files/car_attachment/1611151201/homologation_form_number_262_group_b.pdf#page=59) · [FIA B-262 p. 61](https://historicdb.fia.com/sites/default/files/car_attachment/1611151201/homologation_form_number_262_group_b.pdf#page=61) · [FIA B-262 p. 100](https://historicdb.fia.com/sites/default/files/car_attachment/1611151201/homologation_form_number_262_group_b.pdf#page=100) · [FIA B-262 p. 102](https://historicdb.fia.com/sites/default/files/car_attachment/1611151201/homologation_form_number_262_group_b.pdf#page=102) · [FIA B-262 p. 121](https://historicdb.fia.com/sites/default/files/car_attachment/1611151201/homologation_form_number_262_group_b.pdf#page=121)

### Halberd X4 · Ford RS200 1.8 BDT

The 1.8-litre BDT uses the 450 HP end of the published range, interpreted as bhp. The 37/63 Ferguson split and 22/19 transfer are period options. Dry Monte Carlo tyres measure 245/40 R16. FIA B-280 p. 2 gives 1,803.5 cc, a 2,530 mm wheelbase and the 4,000 × 1,785 mm body. Page 25 specifies 304 × 28 mm discs. The tarmac setting uses the 24/23 transfer. The 225/50 R16 tyre is a period fit selected for gravel. The 2.1-litre Evolution has a different engine.

[Tech-RacingCars](https://tech-racingcars.wikidot.com/ford-rs200) · [FIA B-280 p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601077501/ford_rs_200_homologation_280_group_b_-_full_copy.pdf#page=2) · [FIA B-280 p. 6](https://historicdb.fia.com/sites/default/files/car_attachment/1601077501/ford_rs_200_homologation_280_group_b_-_full_copy.pdf#page=6) · [FIA B-280 p. 25](https://historicdb.fia.com/sites/default/files/car_attachment/1601077501/ford_rs_200_homologation_280_group_b_-_full_copy.pdf#page=25)

### Mamba TC · Lancia Delta S4 Corsa

The 480 bhp engine is paired with the 966 kg figure from Stellantis. The B-276 competition body measures 4,092 × 1,860 mm. The 1986 gearbox uses 37/14 axles and a 43/20 transfer. The 40/60 split is one of several settings. Page 2 gives the 2,440 mm wheelbase. Page 38 supersedes the base body dimensions. Page 73 lists 36 and 44 mm piston bores on both axles. The tarmac tyre designation gives a diameter of 660 mm at each axle. The 205/55 R16 is a period alternative selected for gravel.

[Ultimatecarpage](https://www.ultimatecarpage.com/spec/249/Lancia-Delta-S4-Group-B.html) · [Stellantis Heritage](https://www.heritagehubitaly.com/en-uk/heritage/news/lancia-delta-s4) · [Tech-RacingCars](https://tech-racingcars.wikidot.com/lancia-delta-s4) · [FIA B-276 p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_276_group_b.pdf#page=2) · [FIA B-276 p. 38](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_276_group_b.pdf#page=38) · [FIA B-276 p. 73](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_276_group_b.pdf#page=73)

### Tasman 6R · Porsche 911 SC/RS (954)

Early 270 bhp competition engine. FIA B-207 extension 06/02 ET supplies the body width, transmission and brakes. The 960 kg class minimum stands in for actual mass. Torque, peak speeds, tracks and height are estimates. Page 2 gives the original length and wheelbase. Pages 32–36 give the 1984 width, the close five-speed option, reverse, axle gears and four-piston brakes. The 16-inch tyres come from the factory fit. The road engine was rated at 255 bhp. The existing gravel tyre sizes remain estimates.

[Supercar Nostalgia](https://supercarnostalgia.com/blog/porsche-911-sc-rs-954) · [FIA B-207 p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601080201/homologation_form_number_207_group_b.pdf#page=2) · [FIA B-207 p. 32](https://historicdb.fia.com/sites/default/files/car_attachment/1601080201/homologation_form_number_207_group_b.pdf#page=32) · [FIA B-207 p. 34](https://historicdb.fia.com/sites/default/files/car_attachment/1601080201/homologation_form_number_207_group_b.pdf#page=34) · [FIA B-207 p. 35](https://historicdb.fia.com/sites/default/files/car_attachment/1601080201/homologation_form_number_207_group_b.pdf#page=35) · [FIA B-207 p. 36](https://historicdb.fia.com/sites/default/files/car_attachment/1601080201/homologation_form_number_207_group_b.pdf#page=36)

### Bantam 6X · MG Metro 6R4 International

The International V64V uses the 410 bhp tune. B-277 gives a 2,412 mm wheelbase and 1,860 mm width. The 1986 axle pair is 31/8 with a 57/40 transfer and 35/65 torque split. Page 2 gives 2,991.4 cc. Pages 31 and 34 specify 38.1 and 41.27 mm piston bores with different discs. The tarmac setup pairs a 29/7 axle with a 53/44 transfer. The tyre sections are estimates.

[Ultimatecarpage](https://www.ultimatecarpage.com/spec/8076/MG-Metro-6R4.html) · [Tech-RacingCars](https://tech-racingcars.wikidot.com/austin-mg-metro-6r4) · [FIA B-277 p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_277_group_b.pdf#page=2) · [FIA B-277 p. 31](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_277_group_b.pdf#page=31) · [FIA B-277 p. 34](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_277_group_b.pdf#page=34)

### Corbeau Maxi · Renault Maxi 5 Turbo

Renault lists 350 ch and 905 kg. Torque and peak speeds come from a different 360 HP tune. The short gearbox uses 29/23 fourth, a 35/9 axle and a 40% limited slip. Renault Classic quotes 905 kg and the museum quotes 350 ch. B-267 pp. 21–23 give the Maxi body width of 1,769 mm, capacity and gearbox. Page 66 corrects fourth to 29/23. Pages 50 and 52 specify the 276.6 mm and 299 mm brake options. The gravel tyre sizes remain estimates.

[Renault museum](https://theoriginals.renault.com/maxi-5-turbo) · [Renault Classic p. 24](https://cdn.group.renault.com/ren/master/renault-classic/tools-and-services/Renault5TURBO.pdf.asset.pdf/d687c20fd2.pdf#page=24) · [Tech-RacingCars](https://tech-racingcars.wikidot.com/renault-5-maxi-turbo) · [FIA B-267 p. 21](https://historicdb.fia.com/sites/default/files/car_attachment/1589846401/homologation_form_number_267_group_b.pdf#page=21) · [FIA B-267 p. 22](https://historicdb.fia.com/sites/default/files/car_attachment/1589846401/homologation_form_number_267_group_b.pdf#page=22) · [FIA B-267 p. 23](https://historicdb.fia.com/sites/default/files/car_attachment/1589846401/homologation_form_number_267_group_b.pdf#page=23) · [FIA B-267 p. 50](https://historicdb.fia.com/sites/default/files/car_attachment/1589846401/homologation_form_number_267_group_b.pdf#page=50) · [FIA B-267 p. 52](https://historicdb.fia.com/sites/default/files/car_attachment/1589846401/homologation_form_number_267_group_b.pdf#page=52) · [FIA B-267 p. 66](https://historicdb.fia.com/sites/default/files/car_attachment/1589846401/homologation_form_number_267_group_b.pdf#page=66)

## Verification

The stock tests sweep the engine curves at one-rpm intervals, run the boost model from rest at each rating and check dimensions, stage mass, transmission, brakes, tyres and final drive choices on all four surfaces. The web and Solo versions share identical simulation code. To run the Group B rating checks from the repository root, use the following command.

```sh
node --test --test-name-pattern='stock competition|Ardent 5T|Vespera SC|Petrel M4|Halberd X4|Mamba TC|Tasman 6R|Bantam 6X|Corbeau Maxi' tests/specs128.test.cjs
```
