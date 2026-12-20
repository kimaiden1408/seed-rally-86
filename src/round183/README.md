# Shallop 22 · Group 4 cockpit · Build 183

[Download the 25-view comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/shallop-183/src/round183/Seed-Rally-86-183-Shallop-Views.html) · [Download Solo 183](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/shallop-183/src/round183/Seed-Rally-86-183-Shallop-Solo.html) · [Cockpit geometry](shallop183.js)

Open the downloaded file in a browser. In the comparison, press **B** to toggle builds, **←** or **→** to step through angles and **0** to reset the view. Drag to look around or scroll to zoom. Start with **Driver’s eye**, then **Instrument cluster** and **Navigator panel**.

![Left-hand-drive Sunbeam Lotus rally cockpit](cockpit.png)

| Build 182 | Build 183 |
|---|---|
| ![Earlier dashboard](cockpit182.png) | ![Revised fascia](cockpit.png) |
| ![Earlier driving position](driver182.png) | ![Revised wheel and dials](driver.png) |

## What the photographs establish

FIA form 662 identifies the Chrysler Sunbeam Lotus in Group 4. The main visual reference is the French, left-hand-drive 1979 Talbot Sunbeam Lotus from Artcurial sale 3359, lot 112. Its gallery shows both sides of the cockpit, the transmission tunnel, the dashboard underside and the area behind the seats. The listing describes a six-point bolted cage. The right-hand-drive ex-works KKV 394V and other rally examples show different layouts.

This build follows the photographed 1979 car, including its competition seats and drilled foot plates. It does not establish that a specific factory entry ran this exact interior in 1979. Instrument calibration, the identities of some small gauges, hidden mounts and wiring routes are reconstructions. The crew, controls and driving model remain part of the game.

| Driver | Navigator |
|---|---|
| ![Left door open](open-door.png) | ![Passenger door open](navigator.png) |
| ![Slotted three-spoke steering wheel](wheel.png) | ![Aluminium panel, fuses, toggles and green rocker](switches.png) |
| ![Metal drilled pedals](pedals.png) | ![Heater, starter and cut-off](console.png) |

## Instruments and controls

The wheel has one slot per spoke, six fasteners and a flush centre cap. The wheel, pedals, gear lever and handbrake use the existing animated rig. Each door carries its inner trim, handle and window crank.

| Day | Instrument lights |
|---|---|
| ![Metric speedometer, tachometer and four ancillary instruments](gauges.png) | ![Lit dials](lights.png) |

- The speedometer uses a 220 km/h scale and a five-digit stage distance register. The tachometer spans 0–8,000 rpm. The comparison shows 87.2 km/h, 5,800 rpm and 12.34 km.
- The oil pressure, coolant and voltage needles respond to the simulation. The indicator strip includes oil pressure, high revs and light status.
- There is no fuel-level input in this car's simulation. The fuel needle is fixed. Dashboard switches, cut-off handles and the heater slider are visual details.
- The handbrake runs down the centre tunnel alongside a square bellows and an alloy shift knob. A red extinguisher sits lengthwise beside the navigator’s foot brace.

## Seats, harnesses and cage

| Front compartment | Behind the seats |
|---|---|
| ![White piping and separate seat pads](seats.png) | ![Main hoop, harness rail and stays](rear.png) |
| ![Single diagonal door bar](door-bar.png) | ![Strapped spare viewed through the hatch](hatch.png) |
| ![Moving control rig](gear-lever.png) | ![Crew in position](crew.png) |

The front cage legs follow the windscreen pillars. Each single door bar connects a front leg to the main hoop. Backstays and a diagonal frame the upright spare. The exterior proportions and panel hinges carry over from [Build 182](../round182/README.md).

## Checks

| Evidence | Result |
|---|---|
| [Instruments](instruments183.csv) · [test](instruments183.js) | 31 checks passed across sample readings, simulated driving, warnings and distance reset |
| [Door trim](door183.csv) · [test](door183.js) | Both door panels carried all 12 backing faces in eight checks |
| [Rendering](audit183.csv) · [test](audit183.js) | 40 configurations × 32 headings, 3,906–4,809 road triangles per car and four draw calls. No mesh or rendering warnings |
| [Dimensions](landmarks183.csv) | 30 exterior checks passed. Closed shell, zero open edges, non-manifold edges, winding conflicts or detected self-crossings |
| [Panel and impact cases](impact183.csv) · [test](impact183.js) | 22 passed in day and night configurations |
| [Bonnet and hatch](lids183.csv) · [wheel clearance](clearance183.csv) | 168 lid poses and 864 tyre samples clear of the tested parts |
| [Viewer](views183.csv) | All 25 angles rendered in both builds without WebGL errors. Desktop layout, mobile layout and keyboard controls checked |
| [Stage drive](stage.png) | Solo driving view and web garage checked. 67 regression tests passed. Brotli and gzip verified against the root page |

## Sources and visual references

The links point to the original sources. The 3D geometry and instrument artwork are generated by the game.

- [FIA · Chrysler Sunbeam Lotus, Group 4 number 662](<https://historicdb.fia.com/car/chrysler-sunbeam-lotus-0>)
- [Artcurial · 1979 Talbot Sunbeam Lotus, lot 112](<https://www.artcurial.com/ventes/3359/lots/112-a>)
- [Artcurial · Driver door and bucket seat](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%2006.jpg?force_webp=true&w=700>)
- [Artcurial · Left-hand-drive dashboard](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%2007.jpg?force_webp=true&w=700>)
- [Artcurial · Navigator side](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%2008.jpg?force_webp=true&w=700>)
- [Artcurial · Steering wheel, binnacle and slider](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%201.jpg?force_webp=true&w=700>)
- [Artcurial · Pedal box and drilled rest](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%202.jpg?force_webp=true&w=700>)
- [Artcurial · Switches, cables and gear lever](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%203.jpg?force_webp=true&w=700>)
- [Artcurial · Cut-off and starter controls](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%204.jpg?force_webp=true&w=700>)
- [Artcurial · Navigator footwell](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%205.jpg?force_webp=true&w=700>)
- [Artcurial · Handbrake linkage and seat runners](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%206.jpg?force_webp=true&w=700>)
- [Artcurial · Navigator panel and fuse box](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%207.jpg?force_webp=true&w=700>)
- [Artcurial · Spare and straps](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%208.jpg?force_webp=true&w=700>)
- [Artcurial · Rear cage and harnesses](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%209.jpg?force_webp=true&w=700>)
- [Artcurial · Backstay connection](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%2020.jpg?force_webp=true&w=700>)
- [Artcurial · Seat backs and cage diagonal](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%2021.jpg?force_webp=true&w=700>)
- [Iconic Auctioneers · ex-works KKV 394V](<https://www.iconicauctioneers.com/1979-talbot-lotus-sunbeam-rec09834-1-0720?el=12346&pn=1&pp=100>)
- [KKV 394V · cockpit](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/xlarge/rec09834-1/rec09834-1_3.jpg>)
- [1982 · dashboard and navigator equipment](<https://www.planetcarsz.com/img/carros/galeria/2023/04/talbot-sunbeam-lotus-1982-35-20230424165018-1600x1200.jpg>)
- [1982 · switches](<https://www.planetcarsz.com/img/carros/galeria/2023/04/talbot-sunbeam-lotus-1982-37-20230424165018-1600x1200.jpg>)
- [Smiths gauges · right-hand-drive scale comparison](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/large/rec12326-1/rec12326-1_5.jpg?dummy=1772064348>)
- [Prepared Sunbeam · modern seat comparison](<https://www.gotothegrid.com/storage/ads/0JLL26UWpMw9MFcG2LcGV4G8ePsWLzv3vxYRZ6L0-800.webp>)
