# Group 4 specifications · Build 214

[Download Solo 214](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/group4-214/src/round214/Seed-Rally-86-214-Group4-Solo.html) · [Specification data](specs.json) · [Technical sheet](sheet.png) · [Mobile layout](mobile.png)

Open the downloaded HTML file, select **Group 4**, choose a car and open **Technical sheet**. The top row shows the reference car. Switch surfaces to inspect the tyres and brake packages. The stage tab includes your saved setup. The figures beside each gear are calculated road speeds at the rev limit with zero slip.

## Stock specifications

The power column preserves the original rating. The two rpm columns belong to power and torque respectively. **≈** marks a selected mass within a range, an approximate published weight or a torque estimate from another tune. Cars in this table exclude the game’s 160 kg crew.

| Game car | Reference | cc | Power | rpm | Nm | rpm | kg | Gearbox |
|---|---|---:|---:|---:|---:|---:|---:|---|
| Xebec 24V | 1977 Lancia Stratos HF 24V | 2418 | 320 HP | 8500 | ≈300 | 6000 | 980 | 5-speed dogleg |
| Lugger 18 | 1973 Alpine-Renault A110 1800 | 1796 | 185 bhp | 7000 | 195 | 5000 | 750 | 5-speed manual |
| Tartane 16V | 1980 Fiat 131 Abarth Rally | 1995 | 245 HP | 7500 | ≈235 | 5600 | ≈980 | 5-speed manual |
| Pinnace 20 | 1979 Ford Escort Mk II RS1800 | 1975 | 275 HP | 9000 | 237 | 6900 | ≈1000 | 5-speed dogleg |
| Shallop 22 | 1980 Talbot Sunbeam Lotus | 2174 | 245 HP | 7000 | 256 | 6000 | 1000 | 5-speed dogleg |
| Carrack 24 | 1982 Opel Ascona 400 | 2410 | 191 kW | 7000 | 280 | 5500 | ≈1050 | 5-speed dogleg |
| Felucca 14T | 1980 Renault 5 Turbo · works | 1397 | 210 PS | 7000 | ≈274.6 | 4500 | ≈900 | 5-speed manual |
| Barque 21T | 1981 Audi quattro 10V | 2145 | 320 HP | 6500 | 412 | 3250 | 1190 | 5-speed manual |
| Ketch 30 | 1981 Porsche 911 SC 3.0 | 2994 | 206 kW | 7000 | ≈300 | 5500 | 990 | 5-speed manual |
| Galliot V8 | 1980 Mercedes-Benz 500 SLC | 4973 | 250 kW | 6400 | 421.7 | 4300 | ≈1420 | 4-speed automatic |
| Yawl 20T | 1978 Saab 99 Turbo Combi Coupé | 1985 | 270 HP | 6000 | 340 | 5000 | 1080 | 4-speed manual |
| Polacca V4 | 1972 Lancia Fulvia Coupé 1.6 HF | 1584.3 | 165 HP | 7200 | 172 | 6000 | 825 | 5-speed manual |

The game groups these cars by era. The 500 SLC was homologated in Group 2. The Alpine, Porsche and Fulvia files include Group 3 base cars. The notes below identify the specific extensions and the competition data used. Turbo displacement is the physical swept volume before the FIA class multiplier.

## Changes from Build 213

The old column is the former simulated crank peak in kW. The new column is the reference rating converted to kW. The last two columns give front/rear disc diameters in mm. The Stratos final drive includes its transfer gears.

| Car | Old kW | New kW | Old → new kg | Old → new final | Gravel discs | Tarmac discs |
|---|---:|---:|---:|---:|---:|---:|
| Xebec 24V | 219.5 | 235.4 | 950 → 980 | 4.2060 → 4.2059 | 267/267 | 267/267 |
| Lugger 18 | 130.4 | 138.0 | 730 → 750 | 4.1250 → 3.7778 | 254/254 | 254/254 |
| Tartane 16V | 171.2 | 180.2 | 980 → 980 | 4.8800 → 4.8750 | 275/252 | 300/252 |
| Pinnace 20 | 200.7 | 202.3 | 1000 → 1000 | 5.3000 → 5.2857 | 265/254 | 279/265 |
| Shallop 22 | 182.5 | 180.2 | 1000 → 1000 | 4.6000 → 4.6250 | 264/264 | 304/292 |
| Carrack 24 | 193.5 | 191.0 | 1050 → 1050 | 4.7500 → 4.7500 | 279/277 | 289/304 |
| Felucca 14T | 186.5 | 154.5 | 900 → 900 | 3.8890 → 3.8889 | 278/278 | 278/278 |
| Barque 21T | 231.5 | 235.4 | 1200 → 1190 | 4.1110 → 4.1111 | 280/245 | 280/245 |
| Ketch 30 | 205.1 | 206.0 | 1040 → 990 | 4.3750 → 4.3750 | 304/309 | 304/309 |
| Galliot V8 | 224.7 | 250.0 | 1420 → 1420 | 3.4600 → 3.4615 | 300/304 | 300/304 |
| Yawl 20T | 201.6 | 198.6 | 1080 → 1080 | 4.5670 → 5.1667 | 270/270 | 270/270 |
| Polacca V4 | 119.1 | 121.4 | 850 → 825 | 4.3000 → 3.9091 | 257/257 | 257/257 |

[![Group 4 technical sheet in the garage](garage.png)](garage.png)

[Stage run with Xebec 24V](stage.jpg)

## How to read the sources

FIA forms document eligible equipment. An optional component on a form does not establish that a team used it at a particular rally. Each stock setup picks one period combination. The setup menu offers alternative reduction ratios from the same family. Existing saved ratios outside the available choices fall back to the recommendation when loaded.

The simulation uses 735.49875 W per PS and 745.69987 W per bhp. Where the European source uses unqualified HP, this build assumes metric horsepower. Published kW takes priority where given. A different HP convention would change converted power by about 1.4%. We use the numbers printed by the manufacturer or technical source for the rating, then calculate torque at that rpm from power and angular speed. Intermediate points remain approximations.

Ride heights, effective tyre radii, aerodynamic coefficients, traction settings, shift times, rev limits, axle loads and undocumented suspension or brake dimensions remain simulation inputs. Some wheel tracks, widths and tyre combinations follow the flared model or an equivalent modern size. The racing setup is a reconstruction. No event-specific dyno traces or complete corner-weight records were available across all twelve cars.

## References by car

### 39 · Xebec 24V

Heritage Hub gives the 24-valve rating and mass. The 300 Nm figure comes from a 294 HP tune. Compression is estimated. The effective final drive includes the 33/30 transfer and 65/17 axle. The 1977 brake option uses four pistons at both ends. The 24-valve data is paired with the shorter rally gears. Both axle choices include the transfer ratio. The 15-inch tarmac tyres use the P7 sizes on the running-gear sheet.

[Stellantis Heritage](<https://www.heritagehubitaly.com/en-uk/heritage/stories/lancia-stratos>) · [Stratos running gear](<https://tech-racingcars.wikidot.com/lancia-stratos-hf>) · [Racing Cars technical sheet](<https://tech-racingcars.wikidot.com/lancia-stratos-hf-24v>) · [FIA 640 PDF](<https://historicdb.fia.com/sites/default/files/car_attachment/1662976801/homologation_form_number_640_group_4.pdf>)

### 40 · Lugger 18

The 1800 Group 4 sheet gives output, 36/64 balance, tracks, tyres and 254 mm discs. The August 1973 A110 1600 SC extension of FIA 3035 on p. 33 provides a related five-speed and 34/9 axle. The calipers are estimates. The rear suspension now uses swing-axle camber gain. The effective pivot is estimated at the vehicle centreline. The Michelin dimensions apply to the tarmac preset.

[Ultimatecarpage](<https://www.ultimatecarpage.com/spec/6743/Alpine-A110-1800-Group-4.html>) · [Racing Cars technical sheet](<https://tech-racingcars.wikidot.com/renault-alpine-a110-1-8>) · [FIA 3035 PDF](<https://historicdb.fia.com/sites/default/files/car_attachment/1759327201/homologation_form_number_3035_group_3.pdf>)

### 41 · Tartane 16V

Late injected engine at the top of Fiat’s 225–245 HP range. The earlier 226 Nm figure is below the torque required for 245 HP at 7500 rpm. Peak torque is modelled. Mass is a selection within the published 950–1020 kg range. Direct fifth bypasses the 23/22 pair. The 38.1 mm four-piston option appears on FIA 647 p. 21. The 300/252 mm tarmac disc diameters and 20 mm thickness are on p. 15.

[Stellantis Heritage](<https://www.heritagehubitaly.com/en-uk/heritage/stories/fiat-131-abarth-rally-gr-4>) · [Racing Cars technical sheet](<https://tech-racingcars.wikidot.com/fiat-131-abarth>) · [FIA 647 PDF](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036402/homologation_form_number_647_group_4.pdf>)

### 42 · Pinnace 20

The high-revving asphalt specification pairs 275 HP with 237 Nm. JuWRA describes a 272 hp injected version. The selected mass sits within 980–1040 kg. ZF close ratios and a 37/7 axle are one rally combination. The forestry and tarmac brake options differ. The two-litre injected car uses the 90 mm bore. The 175/70-13 and 195/50-15 tyre sets follow the competition sheet.

[JuWRA](<https://www.juwra.com/ford_escort_rs1800.html>) · [Racing Cars technical sheet](<https://tech-racingcars.wikidot.com/ford-escort-mk-ii-rs>) · [FIA 650 PDF](<https://historicdb.fia.com/sites/default/files/car_attachment/1601033401/homologation_form_number_650_group_4.pdf>)

### 43 · Shallop 22

Chrysler Sunbeam Lotus, FIA 662. The 2.2 uses twin Dellortos and a close ZF box. The 37/8 axle and the larger tarmac brakes come from the 1980 options. The flared body measures 1709 mm across. The 13-inch gravel wheels take the smaller discs. The 15-inch tarmac wheels take the 304/292 mm set. Tarmac tyre width is estimated.

[Lotus](<https://www.lotuscars.com/en-CH/lotus-story/road-cars/sunbeam>) · [Racing Cars technical sheet](<https://tech-racingcars.wikidot.com/chrysler-sunbeam-lotus>) · [FIA 662 PDF](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036101/homologation_form_number_662_group_4.pdf>)

### 44 · Carrack 24

Opel quotes up to 191 kW (260 PS), 280 Nm and approximately 1050 kg without crew. The phase-two gearbox uses a 27/26 input and direct fifth. Ventilated rear discs follow the phase-two option. Opel’s 1982 competition release is the power and torque reference. Reverse uses the stated 2.650 ratio. The selected tarmac wheel width is 8 inches.

[Opel](<https://www.media.stellantis.com/em-en/opel/press/40-years-ago-walter-roehrl-won-world-title-in-opel-ascona-400>) · [Racing Cars technical sheet](<https://tech-racingcars.wikidot.com/opel-ascona-b-400>) · [FIA 666 PDF](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036101/homologation_form_number_666_group_4.pdf>)

### 45 · Felucca 14T

The model follows Renault’s 1980 works car B0000036. Early Group 4 figures span 180–210 PS. The Cévennes sheet supplies the upper tune, 28 kgf·m and 900 kg as proxies. Torque rpm is estimated. Renault dates the 240 hp Group B car to 1983. FIA 669 pp. 21–22 show the 278 mm competition brakes. The technical sheet lists the close five-speed and the 35/9 and 35/8 options.

[RM Sotheby’s](<https://rmsothebys.com/auctions/mc22/lots/r0056-1980-renault-5-turbo-group-4/>) · [Renault Classic](<https://cdn.group.renault.com/ren/master/renault-classic/tools-and-services/Renault5TURBO.pdf.asset.pdf/d687c20fd2.pdf>) · [Ate Up With Motor](<https://ateupwithmotor.com/model-histories/renault-5-turbo/>) · [Racing Cars technical sheet](<https://tech-racingcars.wikidot.com/renault-5-turbo-cevennes>) · [FIA 669 PDF](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036101/homologation_form_number_669_group_4.pdf>)

### 46 · Barque 21T

FIA 671 p. 5 lists the close gearset. The 3003 cc class figure includes the turbo factor. The early specification gives peak torque at 3250 rpm, another sheet gives 3500. The 22.2 mm ventilated option appears on pp. 11 and 15. Rear diameter is a proxy from the standard brake. The 1190 kg figure is the low end of the early-car range. Full boost now reaches the torque peak under steady throttle. The turbo lag between throttle changes remains modelled.

[Audi rallye quattro archive](<https://www.ableitet.no/audi-rallye-quattro/>) · [JuWRA](<https://www.juwra.com/audi_quattro.html>) · [Racing Cars technical sheet](<https://tech-racingcars.wikidot.com/audi-quattro>) · [FIA 671 PDF](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036101/homologation_form_number_671_group_4.pdf>)

### 47 · Ketch 30

Sanremo-style SC using the published 206 kW competition tune. The same table’s 250 Nm cannot support that power at 7000 rpm, so peak torque is estimated. FIA 3062 extension 2/1E lists the 2994 cc engine and gearset on p. 15. The 1980 Group 4 axle is on p. 22. The exact event ratios remain unconfirmed. The 35/8 option is explicitly marked for Group 4 only. The 915 reverse ratio is taken from the technical sheet. The 990 kg competition weight may vary by event.

[Stuttcars](<https://www.stuttcars.com/porsche-911-sc-san-reno/>) · [Racing Cars technical sheet](<https://tech-racingcars.wikidot.com/porsche-911-sc>) · [FIA 3062 PDF](<https://historicdb.fia.com/sites/default/files/car_attachment/1601075701/homologation_form_number_3062_group_3.pdf>)

### 48 · Galliot V8

FIA 1706 lists the 500 SLC in Group 2. It remains in the game’s Group 4 class. The 4973 cc V8 uses the four-speed automatic on p. 5. The earlier 450 SLC 5.0 ran a three-speed. Torque is converted from 43 kgf·m. The selected mass is within 1350–1450 kg. FIA 1706 records 4973 cc. The competition sheet pairs 340 HP with 6400 rpm and rally history gives 250 kW. The simulation retains the torque converter and allows the service brakes to hold the driven wheels at idle.

[SLC rally history](<https://slc4dirt.wordpress.com/about/the-inspiration/>) · [Racing Cars technical sheet](<https://tech-racingcars.wikidot.com/mercedes-c107-500-slc>) · [FIA 1706 PDF](<https://historicdb.fia.com/sites/default/files/car_attachment/1601081101/homologation_form_number_1706_group_2.pdf>)

### 49 · Yawl 20T

FIA 652 p. 5 includes 27/23 in gears one to three and reverse. Fourth is direct. Both axles from p. 12 are available, with 31/6 selected for shorter stages. Page 21 shows a ventilated front option. The handbrake acts on the front wheels. The high-output 99 Turbo figures are a series reference for the Combi Coupé. The FIA sheets specify 1985 cc before the turbo factor. The front caliper has four 34 mm pistons and the rear has two 33 mm pistons. The original 27/23 input is no longer multiplied into the axle a second time.

[JuWRA](<https://www.juwra.com/saab_99_turbo.html>) · [Racing Cars technical sheet](<https://tech-racingcars.wikidot.com/saab-99-turbo>) · [FIA 652 PDF](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036402/homologation_form_number_652_group_4.pdf>)

### 50 · Polacca V4

FIA 3006 gives 1584.3 cc for the 82 × 75 mm engine. Heritage Hub lists a 1599 cc version and supplies the 165 HP and 825 kg figures. The 1972 extension 15/8E pairs a 35/24 input and direct fifth with a 43/11 axle. Third uses the published ratio because its printed tooth counts disagree. See FIA 3006 p. 5 for displacement and p. 33 for the 1972 gear set. The listed third gear is 1.719. Its printed tooth pair implies a different value. The gearbox replaces the circuit ratios in Build 213.

[Stellantis Heritage](<https://www.heritagehubitaly.com/en-uk/heritage/stories/lancia-fulvia-coupe-rally>) · [Racing Cars technical sheet](<https://tech-racingcars.wikidot.com/lancia-fulvia-coupe-1-6-hf>) · [FIA 3006 PDF](<https://historicdb.fia.com/sites/default/files/car_attachment/1649336401/homologation_form_number_3006_group_3.pdf>)

## Verification

Run `node --test tests/group4.test.cjs` to check the 12 reference records, full-throttle peaks, boost response, ratios, surface equipment and offline simulation. Run `node --test --test-name-pattern="Group 4 drivetrains" tests/simulation.test.cjs` to drive each car through a launch, upshift and stop. These checks verify the game against the selected data. They cannot resolve conflicts between historical sources.
