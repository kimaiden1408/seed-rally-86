# Group A specifications · Build 216

[Download Solo 216](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/groupa-216/src/round216/Seed-Rally-86-216-GroupA-Solo.html) · [Specification data](specs.json) · [Desktop sheet](sheet.png) · [Mobile sheet](mobile.png)

Select **Group A**, choose a car and open **Technical sheet**. The tabs show the gearbox, brakes, tyres and setup for gravel, tarmac, mixed conditions or snow. Each sheet links to the reference documents.

## Stock specifications

Each row describes one period competition configuration. A homologation form records the available parts. Teams chose different ratios, brake packages, tyres and engine maps for different rallies. The notes below explain those choices. FIA page numbers refer to pages in the PDF.

| Car | Reference | cc | Power | rpm | Nm | rpm | kg |
|---|---|---:|---:|---:|---:|---:|---:|
| Veloce HR | 1992 Lancia Delta HF Integrale Evoluzione | 1995 | 365 PS† | 7000 | 535 | 4000 | 1100 |
| Sentai GT4 | 1993 Toyota Celica GT-Four ST185 | 1998 | 295 bhp | 5700 | 459 | 4000 | 1200 |
| Acrobat 2T | 1995 Subaru Impreza 555 GC8 | 1994.3 | 320 bhp† | 5500 | 440 | 4000 | 1230 |
| Katana Evo | 1998 Mitsubishi Lancer Evolution V | 1997 | 290 PS | ≈6000 | 509.95 | ≈3500 | 1230 |
| Bastion RS | 1993 Ford Escort RS Cosworth | 1994.4 | 310 bhp† | 6250 | 450 | 4500 | 1220 |
| Kaiser 3R | 1988 BMW M3 E30 | 2332 | ≈220 kW | 8000 | ≈270 | 7000 | 1025 |
| Ronin TX | 1992 Nissan Pulsar GTI-R RNN14 | 2026 | 220 kW | 6400 | >373 | 4800 | >1100 |
| Hiryu 18T | 1993 Mazda 323 GT-R BG8Z | 1839.6 | 300 bhp† | 7000 | 422 | ≈4500 | ≈1200 |

**≈** marks an approximate figure or a value borrowed from a different tune. **>** preserves Nissan’s published lower limits. The mass column excludes the two crew members. The simulation adds 160 kg for them.

**†** marks sources that use HP without defining the convention. The game interprets Abarth’s rating as metric horsepower (PS) and the Subaru, Ford and Mazda ratings as mechanical horsepower (bhp). One PS is 735.49875 W and one bhp is about 745.70 W. Technical sheets use these reference ratings directly. Gear speeds are calculated at the limiter with zero tyre slip.

## Dimensions and brake options

All dimensions are in mm. Brakes are listed as **diameter × thickness**, front then rear. The model uses piston areas for clamping force and disc dimensions for braking and heat capacity. An approximate size indicates a choice within a range of options.

| Car | Length × width × height | Wheelbase | Track F / R | Gravel brakes | Tarmac brakes |
|---|---:|---:|---:|---:|---:|
| Veloce HR | 3900 × 1770 × 1360 | 2480 | 1575 / 1565 | 282 × 24 / 282 × 24 | 332 × 30 / 282 × 24 |
| Sentai GT4 | 4410 × 1745 × 1300 | 2525 | 1510 / 1510 | 295 × 25.4 / 295 × 25.4 | 343 × 32 / 295 × 25.4 |
| Acrobat 2T | 4340 × 1690 × 1405 | 2520 | 1465 / 1455 | ≈300 × 28 / 280 × 22 | ≈355 × 32 / 300 × 25.4 |
| Katana Evo | 4350 × 1770 × 1395 | 2510 | 1520 / 1507 | ≈300 × 28 / 300 × 24 | ≈355 × 32 / 300 × 25.4 |
| Bastion RS | 4211 × 1742 × 1425 | 2551 | 1490 / 1505 | ≈300 × 28 / 280 × 22 | ≈355 × 32 / 300 × 25.4 |
| Kaiser 3R | 4355 × 1680 × 1350 | 2565.5 | 1412 / 1424 | 332 × 32 / 280 × 20.7 | 332 × 32 / 280 × 20.7 |
| Ronin TX | 3975 × 1695 × 1400 | 2430 | 1445 / 1435 | 295 × 25.4 / 280 × 25.4 | 315 × 28 / 280 × 25.4 |
| Hiryu 18T | 4080 × 1695 × 1390 | 2450 | 1445 / 1435 | 295 × 28 / 295 × 28 | 330 × 28 / 295 × 28 |

## Transmission and tyres

The final reductions include the transfer gears. [Specification data](specs.json) lists the alternative reductions, gear ratios, bore sizes, piston counts, differential types and sources. Older saves with unavailable final drives fall back to the surface recommendation. In a competition size such as 245/610 R17, 610 is the overall diameter in mm.

| Car | Gearbox | Gravel final | Tarmac final | Gravel tyres | Tarmac tyres |
|---|---|---:|---:|---|---|
| Veloce HR | 6-speed H | 4.5833 | 4.5833 | 185/660 R16 | 245/610 R17 |
| Sentai GT4 | 6-speed H | 4.2857 | 3.8000 | 205/70 R15 | 235/40 R17 |
| Acrobat 2T | 6-speed H | 4.8750 | 4.4444 | 205/65 R15 | 225/40 R18 |
| Katana Evo | 6-speed sequential | 4.8750 | 4.5294 | 205/55 R16 | 225/45 R17 |
| Bastion RS | 7-speed dogleg | 7.8047 | 7.0735 | 205/55 R16 | 210/610 R18 |
| Kaiser 3R | 5-speed dogleg | 5.0000 | 4.7500 | 205/50 R16 | 235/590 R16 |
| Ronin TX | 6-speed H | 4.5000 | 4.5000 | 195/70 R16 | 205/50 R16 |
| Hiryu 18T | 6-speed H | 4.2143 | 3.7692 | 195/50 R15 | 205/50 R16 |

The restrictor is 38 mm for the 1992–93 turbo cars and 34 mm for the 1995 and 1998 cars. The BMW is naturally aspirated. Unpublished weight distributions, steering lock, some rev limits, boost response, intermediate torque samples, damper settings and differential control maps remain simulation estimates. Tyre allocations vary by event.

## Car-by-car sources

### Veloce HR · Lancia Delta HF Integrale Evoluzione

Abarth lists 365 HP at 7,000 rpm, 1,100 kg and 245/610-17 tyres for the 1992 Evoluzione. HP is treated as metric. The competition sheet supplies 535 Nm and the 45/55 split. The 295 CV event sheet describes a different tune. The 1992 sheet gives 1,575 and 1,565 mm tracks and a 7.7 compression ratio. The selected six-speed has a 55/12 final. The earlier 1,200 kg, 47/53 configuration is preserved in Build 215.

[Abarth Japan](https://www.abarth.jp/scorpion/abarth-classiche/26581) · [Tech-RacingCars](https://tech-racingcars.wikidot.com/lancia-deltona) · [Rally media book p. 58](https://www.rallyalpiorientali.it/wp-content/uploads/2021/08/MEDIA-BOOK-RALLY-DEL-FRIULI-ALPI-ORIENTALI_2021-compressed.pdf#page=58) · [FIA A-5448 p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1731518401/homologation_form_number_5448_group_a.pdf#page=2) · [FIA A-5448 p. 11](https://historicdb.fia.com/sites/default/files/car_attachment/1731518401/homologation_form_number_5448_group_a.pdf#page=11) · [FIA A-5448 p. 41](https://historicdb.fia.com/sites/default/files/car_attachment/1731518401/homologation_form_number_5448_group_a.pdf#page=41) · [FIA A-5448 p. 43](https://historicdb.fia.com/sites/default/files/car_attachment/1731518401/homologation_form_number_5448_group_a.pdf#page=43) · [FIA A-5448 p. 45](https://historicdb.fia.com/sites/default/files/car_attachment/1731518401/homologation_form_number_5448_group_a.pdf#page=45) · [Appendix J 1992 p. 25](https://historicdb.fia.com/sites/default/files/regulations/1440578063/appendix_j_1992.pdf#page=25) · [Appendix J 1992 p. 27](https://historicdb.fia.com/sites/default/files/regulations/1440578063/appendix_j_1992.pdf#page=27)

### Sentai GT4 · Toyota Celica GT-Four ST185

Toyota gives 295 bhp and 459 Nm for the ST185. The TTE sheet gives 1,200 kg dry. The six-speed uses 60/14 on gravel and 57/15 on tarmac. The Alcon option has four pistons at each wheel. The tarmac tyre profile is estimated. Toyota’s published engine speed, wheelbase and tracks take precedence over the alternatives. The August 1993 compilation lists a 34 mm restrictor. The technical history dates that size to 1995. This build uses the 38 mm fitment reported for 1993, consistent with that year’s Appendix J maximum.

[Toyota UK](https://media.toyota.co.uk/toyota-celica-gt-four-st185/) · [ST185 technical compilation](https://www.turbocelica.nl/grpaspecifications.htm) · [Tech-RacingCars](https://tech-racingcars.wikidot.com/toyota-celica-st185-4wd-turbo) · [FIA A-5451 p. 27](https://historicdb.fia.com/sites/default/files/car_attachment/1479176401/homologation_form_number_5451_group_a.pdf#page=27) · [FIA A-5451 p. 28](https://historicdb.fia.com/sites/default/files/car_attachment/1479176401/homologation_form_number_5451_group_a.pdf#page=28) · [FIA A-5451 p. 33](https://historicdb.fia.com/sites/default/files/car_attachment/1479176401/homologation_form_number_5451_group_a.pdf#page=33) · [FIA A-5451 p. 35](https://historicdb.fia.com/sites/default/files/car_attachment/1479176401/homologation_form_number_5451_group_a.pdf#page=35) · [FIA A-5451 p. 36](https://historicdb.fia.com/sites/default/files/car_attachment/1479176401/homologation_form_number_5451_group_a.pdf#page=36) · [Appendix J 1993 p. 29](https://historicdb.fia.com/sites/default/files/regulations/1440578161/appendix_j_1993_low.pdf#page=29)

### Acrobat 2T · Subaru Impreza 555 GC8

1995 Impreza 555 with a six-speed H-pattern and 56.5% front weight. The upper end of the 300–320 HP range is read as bhp. Active differential control and tyre profiles are approximations. Brake dimensions are selections from the AP options. The 34 mm restrictor follows the 1995 regulations. The six ratios and reverse match A-5480 p. 41. The tyre sizes use the listed 15, 18 and 16 inch gravel, tarmac and winter rims.

[Tech-RacingCars](https://tech-racingcars.wikidot.com/subaru-impreza-gc8-555) · [FIA A-5480 p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601049001/homologation_form_number_5480_group_a.pdf#page=2) · [FIA A-5480 p. 20](https://historicdb.fia.com/sites/default/files/car_attachment/1601049001/homologation_form_number_5480_group_a.pdf#page=20) · [FIA A-5480 p. 41](https://historicdb.fia.com/sites/default/files/car_attachment/1601049001/homologation_form_number_5480_group_a.pdf#page=41) · [FIA A-5480 p. 46](https://historicdb.fia.com/sites/default/files/car_attachment/1601049001/homologation_form_number_5480_group_a.pdf#page=46) · [FIA A-5480 p. 47](https://historicdb.fia.com/sites/default/files/car_attachment/1601049001/homologation_form_number_5480_group_a.pdf#page=47) · [Appendix J 1995 p. 18](https://historicdb.fia.com/sites/default/files/regulations/1440582215/appendix_j_1995_low.pdf#page=18)

### Katana Evo · Mitsubishi Lancer Evolution V

Mitsubishi quotes 290 PS and 52 kgf·m (509.95 Nm). Both peak speeds are estimates from a different tune. This represents the late-season active centre with a sequential six-speed. Brake dimensions are selections within the homologated ranges. The 1,230 kg choice matches the 1998 rally minimum. The car has front struts and a multi-link rear. The technical sheet lists the 205/55 R16 and 225/45 R17 tyres. Their surface assignments are setup choices.

[Mitsubishi Motors](https://www.mitsubishi-motors.com/jp/brand/motorsports/wrc/1998/) · [Tech-RacingCars](https://tech-racingcars.wikidot.com/mitsubishi-lancer-evo-v) · [FIA A-5585 p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601044202/homologation_form_number_5585_group_a.pdf#page=2) · [FIA A-5585 p. 14](https://historicdb.fia.com/sites/default/files/car_attachment/1601044202/homologation_form_number_5585_group_a.pdf#page=14) · [FIA A-5585 p. 34](https://historicdb.fia.com/sites/default/files/car_attachment/1601044202/homologation_form_number_5585_group_a.pdf#page=34) · [FIA A-5585 p. 60](https://historicdb.fia.com/sites/default/files/car_attachment/1601044202/homologation_form_number_5585_group_a.pdf#page=60) · [FIA A-5585 p. 63](https://historicdb.fia.com/sites/default/files/car_attachment/1601044202/homologation_form_number_5585_group_a.pdf#page=63) · [FIA A-5585 p. 96](https://historicdb.fia.com/sites/default/files/car_attachment/1601044202/homologation_form_number_5585_group_a.pdf#page=96) · [Appendix J 1998 p. 19](https://historicdb.fia.com/sites/default/files/regulations/1440582787/appendix_j_1998_low.pdf#page=19) · [Appendix J 1998 p. 20](https://historicdb.fia.com/sites/default/files/regulations/1440582787/appendix_j_1998_low.pdf#page=20)

### Bastion RS · Ford Escort RS Cosworth

MS92/1 with the seven-speed dogleg. The 37/8 axle combines with a 27/16 gravel or 26/17 tarmac reduction. The 310 HP listing is read as bhp. Gravel tyre profile and brake sizes within the permitted ranges are estimates. The seven-speed shift diagram on p. 30 places reverse above first and sixth above seventh. The simulated static drive split is 34/66 within a variable range. The tarmac setup selects the listed Michelin 210/610-18 option.

[Tech-RacingCars](https://tech-racingcars.wikidot.com/ford-escort-mk-v-rs-cosworth) · [FIA A-5466 p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5466_group_a.pdf#page=2) · [FIA A-5466 p. 30](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5466_group_a.pdf#page=30) · [FIA A-5466 p. 32](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5466_group_a.pdf#page=32) · [FIA A-5466 p. 36](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5466_group_a.pdf#page=36) · [FIA A-5466 p. 37](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5466_group_a.pdf#page=37) · [Appendix J 1993 p. 29](https://historicdb.fia.com/sites/default/files/regulations/1440578161/appendix_j_1993_low.pdf#page=29)

### Kaiser 3R · BMW M3 E30

BMW Motorsport specifies the 94 × 84 mm S14, approximately 220 kW and 270 Nm, an 8,500 rpm limit and 75% limited slip. The rally specification gives 1,025 kg. The manual’s brake package is used on both surfaces. Gravel tyres are estimated. The manual gives a 2,565.5 mm wheelbase and the five-speed ratios including direct fifth. The manual’s 960 kg minimum and the other 2.3-litre tunes in the rally catalogue describe different configurations.

[BMW Motorsport p. 4](https://m3e30.e-monsite.com/medias/files/e30-m3-group-a-manual.pdf#page=4) · [BMW Motorsport p. 7](https://m3e30.e-monsite.com/medias/files/e30-m3-group-a-manual.pdf#page=7) · [BMW Motorsport p. 8](https://m3e30.e-monsite.com/medias/files/e30-m3-group-a-manual.pdf#page=8) · [BMW Motorsport p. 15](https://m3e30.e-monsite.com/medias/files/e30-m3-group-a-manual.pdf#page=15) · [Tech-RacingCars](https://tech-racingcars.wikidot.com/bmw-e30-m3) · [FIA A-5327 p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1662735601/homologation_form_number_5327_group_a.pdf#page=2) · [FIA A-5327 p. 3](https://historicdb.fia.com/sites/default/files/car_attachment/1662735601/homologation_form_number_5327_group_a.pdf#page=3) · [FIA A-5327 p. 20](https://historicdb.fia.com/sites/default/files/car_attachment/1662735601/homologation_form_number_5327_group_a.pdf#page=20)

### Ronin TX · Nissan Pulsar GTI-R RNN14

Nissan’s 1992 RAC car is listed at 2,026 cc and 220 kW. Nissan gives only lower bounds for torque and weight. Physics uses 374 Nm and 1,110 kg. Compression and tarmac tyres are estimates. The six-speed uses the type A ratios. The heritage specification takes precedence over the production SR20DET displacement. Bore and stroke are left blank because Nissan does not specify them for this example. Gravel uses Nissan’s 195/70 R16 on 7J rims. The active centre and rear release follow the homologated option.

[Nissan Heritage](https://www.nissan-global.com/EN/HERITAGE_COLLECTION/pulsargti-r.html) · [FIA A-5427 p. 26](https://historicdb.fia.com/sites/default/files/car_attachment/1731513601/homologation_form_number_5427_group_a.pdf#page=26) · [FIA A-5427 p. 27](https://historicdb.fia.com/sites/default/files/car_attachment/1731513601/homologation_form_number_5427_group_a.pdf#page=27) · [FIA A-5427 p. 30](https://historicdb.fia.com/sites/default/files/car_attachment/1731513601/homologation_form_number_5427_group_a.pdf#page=30) · [FIA A-5427 p. 31](https://historicdb.fia.com/sites/default/files/car_attachment/1731513601/homologation_form_number_5427_group_a.pdf#page=31) · [Appendix J 1992 p. 27](https://historicdb.fia.com/sites/default/files/regulations/1440578063/appendix_j_1992.pdf#page=27)

### Hiryu 18T · Mazda 323 GT-R BG8Z

The listed 422 Nm at 5,500 rpm implies 243 kW, above the listed 300 HP (read as bhp). The curve keeps 422 Nm at an estimated 4,500 rpm. The 1993 minimum of 1,200 kg is used in place of an unconfirmed event weight. The 195/50 R15 fit is assigned to gravel. Tarmac section is estimated. The 1,839.6 cc engine falls in the 3,000–3,500 cc class after the 1.7 turbo factor. The 1,100 kg catalogue weight is below the 1993 competition minimum. The first six-speed option is on p. 31, and the 49/13 tarmac final appears on p. 33.

[Tech-RacingCars](https://tech-racingcars.wikidot.com/mazda-323-bg8-gtr) · [FIA A-5473 p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5473_group_a.pdf#page=2) · [FIA A-5473 p. 14](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5473_group_a.pdf#page=14) · [FIA A-5473 p. 31](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5473_group_a.pdf#page=31) · [FIA A-5473 p. 33](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5473_group_a.pdf#page=33) · [FIA A-5473 p. 42](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5473_group_a.pdf#page=42) · [FIA A-5473 p. 43](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5473_group_a.pdf#page=43) · [FIA A-5473 p. 44](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5473_group_a.pdf#page=44) · [Appendix J 1993 p. 27](https://historicdb.fia.com/sites/default/files/regulations/1440578161/appendix_j_1993_low.pdf#page=27) · [Appendix J 1993 p. 29](https://historicdb.fia.com/sites/default/files/regulations/1440578161/appendix_j_1993_low.pdf#page=29)

## Verification

The tests sweep the torque curves in one-rpm steps, spool the turbo from rest at both rated speeds and check the four surface presets, axle options, brakes, tyres and stage mass. They also compare the published figures and links against the car data.

```sh
node --test tests/specs128.test.cjs
```
