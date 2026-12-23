# Formula 2 Kit Car specifications · Build 217

[Download Solo 217](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/f2-217/src/round217/Seed-Rally-86-217-F2-Solo.html) · [Specification data](specs.json) · [Desktop sheet](sheet.png) · [Mobile sheet](mobile.png)

Choose **F2** and open a car’s **Technical sheet**. Switch between gravel, tarmac, mixed conditions and snow to see how the gearing, brakes and tyres change. The source links open the period records used for that car.

## Stock specifications

The eight cars use naturally aspirated four-cylinder engines and front-wheel drive. Each row represents one competition specification for the stated season. FIA forms list approved hardware options. The final drives and brake combinations below are selections for the game. Teams varied them by rally.

| Car | Reference | cc | Power | rpm | Nm | rpm | kg |
|---|---|---:|---:|---:|---:|---:|---:|
| Esker KR | 1998 Peugeot 306 Maxi Evo 2 | 1998.2 | 285 PS | ≈8700 | ≈265 | ≈5900 | 960 |
| Corvid F2 | 1997 Renault Maxi Mégane | 1995 | 260 bhp | 7600 | 253.01 | 5900 | 960 |
| Quintel 2.0 | 1999 Citroën Xsara Kit Car | 1992.5 | ≈280 PS | ≈8750 | ≈245 | ≈6750 | 960 |
| Sorrel VE | 1997 SEAT Ibiza Kit Car E2 | 1984 | 265 PS | 7800 | 250 | 6500 | 960 |
| Pavane 2S | 1999 Hyundai Coupé Kit Car Evo II | 1973.2 | 265 bhp† | 7700 | 249.47 | 7100 | ≈1000 |
| Torvo 20 | 1997 Ford Escort Maxi Kit Car | 1998.2 | 280 bhp† | ≈8300 | 249 | 5000 | ≈960 |
| Linnet 20V | 1995 Opel Astra F GSi 16V | 1998 | 230 bhp† | 7500 | 235 | 5500 | ≈930 |
| Rhodon KX | 1998 Nissan Almera GTi Kit Car N15 | 1994.94 | 278 PS | 8700 | 237 | 6850 | 960 |

**≈** marks an estimate, an event weight based on a regulatory minimum, or a value borrowed from another tune. Mass excludes the crew. The simulation adds 160 kg for the driver and co-driver. The quoted power and torque anchor each car’s engine curve. The simulator interpolates the rest of the curve.

**†** marks reports that say HP without specifying the convention. The game interprets those figures as mechanical horsepower (bhp). French ch and Spanish CV use metric horsepower (PS). Torque conversions retain their full precision in the simulation.

## Dimensions and brake options

Measurements are in mm. Each brake entry gives the front and rear disc diameter × thickness. The model uses piston areas to calculate clamping force. Disc size and ventilation affect thermal performance.

| Car | Length × width × height | Wheelbase | Track F / R | Gravel discs | Tarmac discs |
|---|---:|---:|---:|---:|---:|
| Esker KR | 3995 × 1835 × 1330 | 2580 | 1647 / 1628 | 304 × 28 / 278 × 24 | 332 × 32 / 278 × 24 |
| Corvid F2 | 3932 × 1835 × 1350 | 2469 | 1598 / 1598 | 304 × ≈28 / 280 × ≈22 | 304 × ≈28 / 280 × ≈22 |
| Quintel 2.0 | 4175 × 1855 × ≈1305 | 2555 | ≈1620 / 1600 | ≈340 × ≈28 / ≈280 × ≈10 | ≈376 × ≈32 / ≈310 × ≈10 |
| Sorrel VE | 3869 × 1763 × 1369 | 2440 | ≈1606 / 1608 | 295 × ≈28 / 280 × ≈10 | 376 × ≈32 / 280 × ≈10 |
| Pavane 2S | 4340 × 1770 × 1313 | 2475 | 1465 / 1450 | 304 × 28 / 277.37 × 9.25 | ≈355 × ≈32 / ≈277.37 × ≈9.25 |
| Torvo 20 | 4140 × 1830 × ≈1345 | 2525 | ≈1565 / 1595 | ≈300 × ≈28 / ≈280 × ≈10 | ≈355 × ≈32 / ≈280 × ≈10 |
| Linnet 20V | 4086 × 1688 × 1410 | 2517 | 1434 / 1436 | ≈295 × ≈28 / ≈280 × ≈20 | ≈330 × ≈32 / ≈280 × ≈20 |
| Rhodon KX | 4120 × 1847 × ≈1360 | 2535 | ≈1610 / 1590 | ≈300 × ≈28 / ≈280 × ≈22 | ≈376 × ≈32 / ≈300 × ≈22 |

## Transmission and tyres

The ratios below give driven and driving tooth counts. The [data file](specs.json) includes the alternative final drives, gear ratios, wheel widths, caliper bore diameters and piston counts. The Corvid’s Michelin 17/65-15 marking describes 170 mm of tread and a 650 mm outside diameter. Other tyre entries use section width and aspect ratio.

| Car | Gearbox | Gravel final | Tarmac final | Gravel tyres | Tarmac tyres |
|---|---|---:|---:|---|---|
| Esker KR | 7-speed sequential | 53/12 | 52/13 | 195/65 R15 | 225/45 R17 |
| Corvid F2 | 6-speed sequential | 55/12 | 52/12 | 170/650 R15 | 225/40 R18 |
| Quintel 2.0 | 6-speed sequential | 51/11 | 62/14 | 205/55 R17 | 225/40 R18 |
| Sorrel VE | 6-speed sequential | 62/14 | 54/13 | 195/65 R15 | 215/40 R18 |
| Pavane 2S | 6-speed sequential | 56/12 | 50/12 | 195/65 R15 | 215/45 R17 |
| Torvo 20 | 6-speed sequential | 52/11 | 48/11 | 195/65 R15 | 215/40 R18 |
| Linnet 20V | 6-speed H-pattern | 67/15 | 59/14 | 195/65 R15 | 215/45 R17 |
| Rhodon KX | 6-speed sequential | 65/14 | 58/13 | 195/65 R15 | 225/40 R18 |

The surface presets use representative tyre profiles where the references give only the rim size. Weight distribution, rev limiters, differential behaviour, spring and damper rates, aero coefficients and shift times remain simulation estimates. Some brake thicknesses, piston bores and disc combinations also depend on the selected options. The notes distinguish those choices from published dimensions.

## Car-by-car sources

FIA links use PDF page numbers. Each Appendix J link gives the weight rules for that year.

### 17 · Esker KR · 1998 Peugeot 306 Maxi Evo 2

Peugeot gives 285 ch. The published 265 Nm at 8,900 rpm would exceed 285 ch. This tune uses 265 Nm at an estimated 5,900 rpm and peak power at an estimated 8,700 rpm. The seven-speed sequential and both final drives are from the April 1998 extension. The brake packages use the front and rear options on pages 40 and 42.

The seven-speed replaces the previous six-speed. Page 155 gives the tooth counts, including the 53/12 and 52/13 reductions. The new 1,647 and 1,628 mm tracks move the wheels out by 21 and 24 mm per side.

Forward gears 36/12 · 34/14 · 28/14 · 31/18 · 30/20 · 28/21 · 28/23. Reverse 35/13.

[Peugeot](https://www.media.stellantis.com/ch-fr/peugeot/press/301-a-la-nouvelle-308-10-generations-de-la-serie_04022022) · [Peugeot Sport](https://peugeot-sport.com/en/old_car/306maxi/) · [Tech-RacingCars](https://tech-racingcars.wikidot.com/peugeot-306-ii-maxi) · [FIA Appendix J 1998 p. 19](https://historicdb.fia.com/sites/default/files/regulations/1440582787/appendix_j_1998_low.pdf#page=19)

FIA A-5510 · [p. 28](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=28) · [p. 40](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=40) · [p. 42](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=42) · [p. 92](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=92) · [p. 120](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=120) · [p. 145](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=145) · [p. 155](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=155)

### 18 · Corvid F2 · 1997 Renault Maxi Mégane

The period F7R sheet lists 260 bhp and 25.8 kgf·m (253.01 Nm), with 4/2 pistons. Mohe lists 304/280 mm discs and a 6/4 option. The six ratios and compound reverse follow A-5548. Body and wheelbase follow the FIA drawings.

The 1998 magazine lists both output speeds for this car. For the reverse ratio the model multiplies 21/12 by 33/19. The two brake packages share disc diameters and differ in caliper piston count.

Forward gears 34/12 · 34/15 · 28/15 · 30/19 · 29/21 · 28/23. Reverse 21/12 × 33/19.

[HCMC · February 1998 p. 14](https://hcmc-archive-magazines.pages.dev/1998-02%20February%20Magazine.pdf#page=14) · [Mohe Rallyesport](https://www.mohe-rallyesport.de/index.php/bisherige-fahrzeuge/das-auto-renault-megane-maxi) · [FIA Appendix J 1997 p. 18](https://historicdb.fia.com/sites/default/files/regulations/1440582459/appendix_j_1997_low.pdf#page=18)

FIA A-5548 · [p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601046601/homologation_form_number_5548_group_a.pdf#page=2) · [p. 22](https://historicdb.fia.com/sites/default/files/car_attachment/1601046601/homologation_form_number_5548_group_a.pdf#page=22) · [p. 23](https://historicdb.fia.com/sites/default/files/car_attachment/1601046601/homologation_form_number_5548_group_a.pdf#page=23) · [p. 37](https://historicdb.fia.com/sites/default/files/car_attachment/1601046601/homologation_form_number_5548_group_a.pdf#page=37) · [p. 68](https://historicdb.fia.com/sites/default/files/car_attachment/1601046601/homologation_form_number_5548_group_a.pdf#page=68) · [p. 79](https://historicdb.fia.com/sites/default/files/car_attachment/1601046601/homologation_form_number_5548_group_a.pdf#page=79) · [p. 81](https://historicdb.fia.com/sites/default/files/car_attachment/1601046601/homologation_form_number_5548_group_a.pdf#page=81)

### 19 · Quintel 2.0 · 1999 Citroën Xsara Kit Car

The 1999 kit uses the homologated 88 × 82 mm engine. Loeb’s 2000 Xsara supplies both output points and the 960 kg figure, also the 1999 minimum. The active differential settings and brake sizes within the FIA ranges are estimates.

Pages 27–28 and 70–71 describe the short-stroke engine. Page 40 gives the six-speed. The 340 mm rough-surface front discs and 17-inch wheels are a simulation choice. No works gravel setup for this specific entry was verified.

Forward gears 36/12 · 31/13 · 28/14 · 31/18 · 30/20 · 25/19. Reverse 35/13.

[Sébastien Loeb](https://www.sebastienloeb.com/paddock/) · [Tech-RacingCars](https://tech-racingcars.wikidot.com/citroen-xsara-i-kit-car) · [FIA Appendix J 1999 p. 22](https://historicdb.fia.com/sites/default/files/regulations/1440583142/appendix_j_1999_low.pdf#page=22)

FIA A-5583 · [p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=2) · [p. 14](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=14) · [p. 20](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=20) · [p. 27](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=27) · [p. 28](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=28) · [p. 40](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=40) · [p. 46](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=46) · [p. 47](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=47) · [p. 48](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=48) · [p. 70](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=70) · [p. 71](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=71)

### 20 · Sorrel VE · 1997 SEAT Ibiza Kit Car E2

SEAT’s Spanish E2 record and A-5517 agree on 84 × 89.5 mm. The Spanish record gives 265 CV and 250 Nm at 6,500 rpm. It also specifies the 376/295 mm front discs, 280 mm rears and 6/2 pistons. The earlier Ibiza supplies approximate tracks and compression.

The Spanish and English records disagree. The Spanish bore and stroke match the FIA extension on page 84, so this build uses the Spanish power unit and torque speed. The former 265 bhp label becomes 265 PS, about 194.9 kW.

Forward gears 36/12 · 31/12 · 33/15 · 24/13 · 28/18 · 24/18. Reverse 46/16.

[SEAT Históricos · ES](https://www.seatcocheshistoricos.es/SEATHistoricos/1990/kitcarevo2.php) · [SEAT Históricos · EN](https://www.seatcocheshistoricos.es/SEATHistoricos/en/1990/kitcarevo2.php) · [Tech-RacingCars](https://tech-racingcars.wikidot.com/seat-ibiza-ii-kit-car) · [FIA Appendix J 1997 p. 18](https://historicdb.fia.com/sites/default/files/regulations/1440582459/appendix_j_1997_low.pdf#page=18)

FIA A-5517 · [p. 78](https://historicdb.fia.com/sites/default/files/car_attachment/1601047801/homologation_form_number_5517_group_n.pdf#page=78) · [p. 83](https://historicdb.fia.com/sites/default/files/car_attachment/1601047801/homologation_form_number_5517_group_n.pdf#page=83) · [p. 84](https://historicdb.fia.com/sites/default/files/car_attachment/1601047801/homologation_form_number_5517_group_n.pdf#page=84) · [p. 99](https://historicdb.fia.com/sites/default/files/car_attachment/1601047801/homologation_form_number_5517_group_n.pdf#page=99) · [p. 116](https://historicdb.fia.com/sites/default/files/car_attachment/1601047801/homologation_form_number_5517_group_n.pdf#page=116) · [p. 120](https://historicdb.fia.com/sites/default/files/car_attachment/1601047801/homologation_form_number_5517_group_n.pdf#page=120) · [p. 121](https://historicdb.fia.com/sites/default/files/car_attachment/1601047801/homologation_form_number_5517_group_n.pdf#page=121)

### 21 · Pavane 2S · 1999 Hyundai Coupé Kit Car Evo II

The Evo II form gives 1,973.2 cc. The 1999 report gives 265 hp, 184 lb-ft and about 1,000 kg. HP is read as bhp. Sixth uses the January 1999 correction to 26/22. Reverse is borrowed from another option. The rear uses struts with two transverse links and one longitudinal link. The CP4910 front caliper is paired with a selected 355 mm tarmac disc.

Pages 76–77 replace the previous 1,975.2 cc value. Compare page 91 with the correction on page 100. The model uses the revised sixth gear and the page 102 final drives. The weight increases from 960 to about 1,000 kg.

Forward gears 34/12 · 35/16 · 32/18 · 30/20 · 29/22 · 26/22. Reverse ≈39/12.

[Business Standard · 14 October 1999](https://www.business-standard.com/article/economy-policy/cabinet-to-take-up-nhai-projects-for-clearance-199101401084_1.html) · [Tech-RacingCars](https://tech-racingcars.wikidot.com/hyundai-coupe-rd-evo-2) · [FIA Appendix J 1999 p. 22](https://historicdb.fia.com/sites/default/files/regulations/1440583142/appendix_j_1999_low.pdf#page=22)

FIA A-5571 · [p. 28](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=28) · [p. 37](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=37) · [p. 62](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=62) · [p. 76](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=76) · [p. 77](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=77) · [p. 91](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=91) · [p. 100](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=100) · [p. 101](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=101) · [p. 102](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=102)

### 22 · Torvo 20 · 1997 Ford Escort Maxi Kit Car

The listed 280 HP (read as bhp) at 7,500 rpm would need 266 Nm, above the reported 249 Nm peak. Rated speed is estimated at 8,300 rpm. The 1997 minimum replaces a lower catalogue weight. Both final drives accompany the six-speed on page 62.

The 52/11 gravel and 48/11 tarmac reductions are the two options paired with this gearset. The published torque point is retained. The lower catalogue weight of 940 kg falls below the applicable 960 kg minimum.

Forward gears 36/12 · 34/14 · 29/14 · 32/18 · 30/20 · 28/22. Reverse 35/13.

[Tech-RacingCars](https://tech-racingcars.wikidot.com/ford-escort-mk-vi-maxi) · [OneMoreFord](https://onemoreford.co.uk/blogs/interesting-cars/p2-fmc/) · [FIA Appendix J 1997 p. 18](https://historicdb.fia.com/sites/default/files/regulations/1440582459/appendix_j_1997_low.pdf#page=18)

FIA A-5450 · [p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5450_group_a.pdf#page=2) · [p. 19](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5450_group_a.pdf#page=19) · [p. 21](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5450_group_a.pdf#page=21) · [p. 48](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5450_group_a.pdf#page=48) · [p. 49](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5450_group_a.pdf#page=49) · [p. 62](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5450_group_a.pdf#page=62) · [p. 64](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5450_group_a.pdf#page=64) · [p. 67](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5450_group_a.pdf#page=67)

### 23 · Linnet 20V · 1995 Opel Astra F GSi 16V

The 1995 F2 entry is the Group A Astra. The kit extension arrived in 1997. This selection uses the upper 230 HP rating (read as bhp), 11.8 compression and the TXV H-pattern. The 930 kg rally minimum is a proxy for event weight.

The 1995 Sanremo entry predates the July 1997 kit extension. The narrow body and six-speed H-pattern gearbox belong to the earlier car. The 930 kg selection falls inside the reported 925–1,000 kg range.

Forward gears 39/14 · 35/15 · 32/17 · 30/19 · 29/21 · 27/22. Reverse 35/13.

[Tech-RacingCars](https://tech-racingcars.wikidot.com/opel-astra-f-gsi-16v) · [Eifel Rallye Festival](https://eifel-rallye-festival.de/2026/05/18/fv-2026-opel-astra-gsi-16v-1995-gr-a-frans-verbaas/) · [FIA Appendix J 1995 p. 17](https://historicdb.fia.com/sites/default/files/regulations/1440582215/appendix_j_1995_low.pdf#page=17)

FIA A-5452 · [p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5452_group_a.pdf#page=2) · [p. 10](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5452_group_a.pdf#page=10) · [p. 33](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5452_group_a.pdf#page=33) · [p. 35](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5452_group_a.pdf#page=35) · [p. 38](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5452_group_a.pdf#page=38) · [p. 56](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5452_group_a.pdf#page=56) · [p. 76](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5452_group_a.pdf#page=76) · [p. 87](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5452_group_a.pdf#page=87) · [p. 97](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5452_group_a.pdf#page=97)

### 24 · Rhodon KX · 1998 Nissan Almera GTi Kit Car N15

A-5570 gives 1,994.94 cc. The 1998 Hewland sequential option has 29/16 third and 24/20 sixth. This tune uses the upper 278 ch figure. The 376 mm tarmac front discs use six pistons with 27, 32 and 38 mm bores. Rear brakes and gravel hardware are estimates.

Pages 27 and 87 show two different gearsets. The sequential car uses page 87 for third through sixth. The selected 376 mm front setup on page 94 replaces a 355 mm tarmac disc.

Forward gears 37/12 · 32/14 · 29/16 · 26/17 · 24/18 · 24/20. Reverse 46/16.

[Fail Auto](https://fail-auto.wixsite.com/website/post-1/almeraf2) · [Tech-RacingCars](https://tech-racingcars.wikidot.com/nissan-almera-n15-kit-car) · [FIA Appendix J 1998 p. 19](https://historicdb.fia.com/sites/default/files/regulations/1440582787/appendix_j_1998_low.pdf#page=19)

FIA A-5570 · [p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=2) · [p. 27](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=27) · [p. 29](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=29) · [p. 53](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=53) · [p. 54](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=54) · [p. 67](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=67) · [p. 68](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=68) · [p. 87](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=87) · [p. 91](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=91) · [p. 94](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=94)
