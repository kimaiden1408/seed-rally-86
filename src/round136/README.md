# F2 Kit Cars · Build 136

Choose **F2 kit cars** in the garage. The car names link to comparisons with Build 135. Each pair uses the same camera and lighting. The night equipment views use studio lighting to show the removable four-lamp pods.

![Eight F2 Kit Cars in garage order](f2.jpg)

| No. | Comparison | Reference | Cockpit | Night kit | High exterior | Very Low exterior |
| ---: | --- | --- | --- | --- | ---: | ---: |
| 17 | [Esker KR](comparison/esker_kr.jpg) | Peugeot 306 Maxi Evo 2 | [Inside](cockpit/esker_kr.jpg) | [Pod](night/esker_kr.jpg) | 7,962 | 6,296 |
| 18 | [Corvid F2](comparison/corvid_f2.jpg) | Renault Mégane Maxi | [Inside](cockpit/corvid_f2.jpg) | [Pod](night/corvid_f2.jpg) | 8,038 | 6,371 |
| 19 | [Quintel 2.0](comparison/quintel_20.jpg) | Citroën Xsara Kit Car | [Inside](cockpit/quintel_20.jpg) | [Pod](night/quintel_20.jpg) | 8,430 | 6,780 |
| 20 | [Sorrel VE](comparison/sorrel_ve.jpg) | SEAT Ibiza Kit Car Evo 2 | [Inside](cockpit/sorrel_ve.jpg) | [Pod](night/sorrel_ve.jpg) | 7,734 | 6,155 |
| 21 | [Pavane 2S](comparison/pavane_2s.jpg) | Hyundai Coupé Kit Car | [Inside](cockpit/pavane_2s.jpg) | [Pod](night/pavane_2s.jpg) | 8,963 | 7,436 |
| 22 | [Torvo 20](comparison/torvo_20.jpg) | Ford Escort Maxi | [Inside](cockpit/torvo_20.jpg) | [Pod](night/torvo_20.jpg) | 8,156 | 6,582 |
| 23 | [Linnet 20V](comparison/linnet_20v.jpg) | Opel Astra F GSi 16V | [Inside](cockpit/linnet_20v.jpg) | [Pod](night/linnet_20v.jpg) | 7,779 | 6,280 |
| 24 | [Rhodon KX](comparison/rhodon_kx.jpg) | Nissan Almera N15 Kit Car | [Inside](cockpit/rhodon_kx.jpg) | [Pod](night/rhodon_kx.jpg) | 7,938 | 6,377 |

## How to interpret the measurements

The [per-car report](measurements.json) includes mesh counts, light circuits, control travel, wiper clearance and the original budget warnings. Counts below sum eight separate car renders. A running stage adds lighting, the road, scenery and UI.

| Geometry | Build 135 High | Build 136 High | Build 136 Very Low |
| --- | ---: | ---: | ---: |
| Exterior triangles | 69,014 | 65,000 | 52,277 |
| Complete car triangles | 184,868 | 197,952 | 156,121 |
| Draw calls per car | 7 | 7 | 6 |

Exterior counts fell 5.8% overall. Torvo gained 31 exterior triangles. Cockpits and articulated crews increased the complete High count by 7.1%. The original 5,600 authored-triangle and four-call targets remain exceeded. Each High shell has 21 free edges around the intentional engine-floor cut. No non-manifold edges, reversed seams or collapsed triangles were reported.

All eight models passed 30 landmark checks at both detail settings. Some landmarks are design targets. Passing the tests confirms agreement with the game’s stored dimensions, with no claim of millimetre accuracy against an actual chassis. The 46 other cars match their prior High reports. Vehicle IDs, engines, gearing, physics and save data are unchanged.

The web sources below include homologation photos and technical drawings where available. The 306 multi-view sheet is a scale-model reference. Base-car cabin photos establish broad features. Rally equipment, controls, graphics, surface curvature and many mounting positions are hand-built approximations. The blade catalogues supply nominal starting sizes. Installed lengths and sweeps are reduced where necessary to fit the game glass. The roof wings, vent mesh and lamps are drawn in the existing geometry batches.

## References in roster order

### 17 · Peugeot 306 Maxi Evo 2

The 1998 Monte Carlo five-view drawing and dashboard assembly guided the shallow stepped headlights, circular fog lamps, five-spoke wheels, narrow center extractor and high hatch spoiler. The phase-two road dash also appears in [A-5576, sheet 18](https://rallybodykits.com/pdf/fia-homologation-papers-peugeot-306-16v-phase-2-group-a-number-5576.pdf#page=18).

[Form 5510](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=145) · [Rear view](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=148) · [Five-view drawing](https://media.spotmodel.com/docs/Beemax%20Model%20Kits/BX24026.pdf#page=14) · [Blade catalogue](https://wiperindex.com/make/peugeot/306/1998)

### 18 · Renault Mégane Maxi

The second kit extension shows the two-door coupé, small quarter glass, boot lid, exposed wing supports and paired lamp bowls. The rear equipment box has a shorter case so it clears the boot and bumper.

[Form 5548](https://rallybodykits.com/pdf/fia-homologation-papers-renault-megane-coupe-kit-car-number-5548.pdf#page=68) · [First kit](https://rallybodykits.com/pdf/fia-homologation-papers-renault-megane-coupe-kit-car-number-5548.pdf#page=22) · [Cabin](https://rallybodykits.com/pdf/fia-homologation-papers-renault-megane-coupe-kit-car-number-5548.pdf#page=18) · [Additional views](https://commons.wikimedia.org/wiki/Category%3ARenault_Maxi_M%C3%A9gane) · [Blade catalogue](https://www.oximo.pl/en/wiper-car/renault/megane/coupe-i-coupe-da-x64-1996-01-01/)

### 19 · Citroën Xsara Kit Car

The original Xsara has a slim grille, separate chevrons, tapering lenses, long doors and a low boot wing. This profile is independent of the later WRC car. A tall switch panel and two trip displays sit beside the driver.

[Form 5583](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=27) · [Cabin](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=18) · [Additional views](https://commons.wikimedia.org/wiki/File%3AJes%C3%BAs_Puras_-_1999_Rallye_Cantabria.jpg) · [Blade catalogue](https://www.oximo.pl/en/wiper/citroen-xsara-n0-coupe-1998-02-01-wus-0/)

### 20 · SEAT Ibiza Kit Car Evo 2

The April 1997 12/02 VK opening diagram is the basis for the wide lower intake, two small upper slots and rectangular outboard ducts. The shorter body has a steep hatch and a nearly flush roof lip. The dash layout uses the Ibiza family fascia as a guide.

[Form 5517](https://historicdb.fia.com/sites/default/files/car_attachment/1601047801/homologation_form_number_5517_group_a.pdf#page=86) · [Bumper drawing](https://historicdb.fia.com/sites/default/files/car_attachment/1601047801/homologation_form_number_5517_group_a.pdf#page=93) · [Additional views](https://commons.wikimedia.org/wiki/Category%3ASEAT_Ibiza_Kit_Car) · [Ibiza cabin](https://historicdb.fia.com/sites/default/files/car_attachment/1601045701/homologation_form_number_5563_group_a.pdf#page=18) · [Blade catalogue](https://wipers.si/en/wiper-blades-seat/ibiza/1409/)

### 21 · Hyundai Coupé Kit Car

The kit retains its existing curved side-window tracing. The August 1998 front, top and rear views show the bonnet slot, low rear number plate and dropped spoiler tips. The dashboard photo shows the round center vents. The competition cockpit keeps the game’s driver side.

[Form 5571](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=76) · [Exterior details](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=84) · [Cabin](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=18) · [Blade catalogue](https://www.silbak.com/en/urun/SS76RT/hyundai-coupe-05-1996-to-04-2002-rd)

### 22 · Ford Escort Maxi

The July 1997 14/02 VK distinguishes the widened front and rear arches. The earlier extension also shows the wing and bonnet vents. The 2,525 mm wheelbase and 3.000 to 1.273 ratios identify the Escort. The source list previously attributed Torvo to Nissan.

[Form 5450](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5450_group_a.pdf#page=67) · [Exterior details](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5450_group_a.pdf#page=54) · [Cabin](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5450_group_a.pdf#page=13) · [Additional views](https://commons.wikimedia.org/wiki/Category%3AFord_Escort_RS2000_MKVI) · [Blade catalogue](https://windshieldwipers.com/products/ford-escort-windshield-wiper-blades)

### 23 · Opel Astra F GSi 16V

The Astra F kit extension has blank bodywork panels. The base form and rally images guide the long side glazing, flatter grille, taller lamp corners and bumper strip. The existing no-wing configuration is retained. The flare shape and competition dashboard are estimates.

[Form 5452](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5452_group_a.pdf#page=97) · [Base body](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5452_group_a.pdf#page=1) · [Cabin](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5452_group_a.pdf#page=14) · [Kit sheet](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5452_group_a.pdf#page=104) · [Additional views](https://commons.wikimedia.org/wiki/Category%3AOpel_Astra_F_in_rallying) · [Blade catalogue](https://7zap.com/en/catalog/cars/vauxhall/astra-f-parts-catalog/windscreen-wiper/)

### 24 · Nissan Almera N15 Kit Car

The 02/01 VK drawing shows the cage in side view. The bonnet opening tapers from 660 to 600 mm in plan. The roof blade measures 1,000 mm across, with a 170 by 85 mm section. The 2,535 mm wheelbase and 1,847 mm width identify the Almera. The source list previously attributed Rhodon to Ford.

[Form 5570](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=53) · [Body fittings](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=60) · [Dimensions](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=62) · [Cabin](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=18) · [Additional views](https://carimages.org/cars/nissan/almera/n15/) · [Blade catalogue](https://www.oximo.pl/en/wiper/nissan-almera-i-n15-sedan-1995-09-01-wus-0/)

## Reproduce the checks

Run the server with `npm start` and use a second terminal with Playwright and Chromium installed. Set `CHROMIUM_PATH` when needed.

```sh
npm run verify
node tools/models.cjs --software --render
node tools/models.cjs --software --f2 --render
LEVEL=vlow node tools/models.cjs --software --f2 --render
node tools/models.cjs --software --f2 --damage
GALLERY_DIR=review/cockpit node tools/models.cjs --software --f2 --render --cabin
GALLERY_DIR=review/night node tools/models.cjs --software --f2 --render --bodywork --night
node tools/motion.cjs --software
```

The checks use software WebGL in Chromium. They do not establish a minimum frame rate on physical phones.
