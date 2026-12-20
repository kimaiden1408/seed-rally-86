# Felucca 14T · Build 191

[Download the 22-view comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/felucca-191/src/round191/Seed-Rally-86-191-Felucca-Views.html) · [Download Solo 191](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/felucca-191/src/round191/Seed-Rally-86-191-Felucca-Solo.html) · [Build 190 exterior](../round190/README.md) · [Build index](../../README.md)

Open the downloaded viewer in a browser. Press **B** to switch between Builds 190 and 191. Use the arrow keys to change cameras. Drag to look around and scroll to zoom. Cameras 21 and 22 include the crew.

[![Felucca cockpit viewer](viewer.png)](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/felucca-191/src/round191/Seed-Rally-86-191-Felucca-Views.html)

## Renault 5 Turbo Group 4

This reconstruction uses period and restoration photographs of the early Calberson works car, particularly the passenger-side view of its communications equipment, the driver’s side of the fascia and the open door. Renault’s manual provides the positions and functions of the instruments. A straight-on photograph of the Jaeger pair supplies their orange lettering, segmented arcs and numbering.

Felucca keeps its number 45, yellow and white exterior, driving setup and physics. The early works layout is an informed choice for the 1981-themed car. The photographs do not establish the exact equipment or colours fitted on every stage of Monte Carlo. Seat padding, the 350 mm wheel diameter, cage geometry, trim colours and concealed mountings are estimates. The 1982 interior in the reference list illustrates a different preparation.

## Compare the two builds

| Camera | Build 190 | Build 191 |
|---|---|---|
| Cockpit | ![Build 190](<cockpit190.png>) | ![Build 191](<cockpit.png>) |
| Driving position | ![Build 190](<driver190.png>) | ![Build 191](<driver.png>) |
| Open driver’s door | ![Build 190](<left190.png>) | ![Build 191](<left.png>) |
| Steering wheel | ![Build 190](<wheel190.png>) | ![Build 191](<wheel.png>) |
| Instrument panel | ![Build 190](<cluster190.png>) | ![Build 191](<cluster.png>) |
| Lighting | ![Build 190](<night190.png>) | ![Build 191](<night.png>) |
| Navigator’s side | ![Build 190](<trip190.png>) | ![Build 191](<trip.png>) |
| Seats | ![Build 190](<seats190.png>) | ![Build 191](<seats.png>) |
| Main hoop | ![Build 190](<cage190.png>) | ![Build 191](<cage.png>) |
| Crew | ![Build 190](<crew190.png>) | ![Build 191](<crew.png>) |

## Cockpit details

- The [driver’s instruments](jaeger.png) have recessed faces, a 240 km/h speedometer, an 8,000 rpm tachometer, two distance windows and a separate clock. The two windows use the game’s stage and section distances. The clock and navigator’s stopwatch follow elapsed stage time.
- The [left bank](switches.png) carries coolant temperature, oil pressure, oil temperature and charging voltage. The [right bank](rightbank.png) carries fuel, boost, oil level and clock. The fuel needle stays fixed because the game has no fuel sender. Oil level displays at rest and parks with the engine running. Boost uses the game’s normalized turbo signal.
- The wheel has three solid spokes, separate fasteners, an inset horn button and rim stitching. The hub rotates inside the fixed column assembly. The [gear lever](gear.png), handbrake and [pedals](pedals.png) move with the crew rig.
- The [centre console](console.png) includes vents, sliders, heater controls, a microphone with a coiled lead and a radio. The four windows on the navigator’s keypad show stage distance, section distance, stage distance in decimal form and speed. The switches, radio and keypad are visual details. Their physical appearance is photo-derived and the readouts use game data.
- The [red bucket seats](bucket.png) have curved shoulder wings, low cushion inserts and harness guides. [Blue harnesses](belts.png) hold the crew. The [roof rails](roof.png), padded front legs, side bars, single diagonal, harness rail and bolted feet surround the seats. The [footwell](footwell.png) contains the navigator’s strapped extinguisher.
- The [ribbed cards](door.png), pulls and window cranks move with the doors. The cage remains attached to the body. [Passenger-side view](right.png) · [Mobile viewer](mobile.png) · [Stage test](stage.png)

## Verification

- [66 instrument and control checks](instruments191.csv) covered synchronized readings, driving, warning lamps, stage distance, splits and restarts. [Eight door checks](door191.csv) verified the card backing followed each door.
- [94 fit checks](fit191.csv) found no intersections between the tested cockpit and body surfaces. Both door trims cleared the interior over 0–80° in 4° steps at high and very low graphics quality.
- [40 rendering configurations](audit191.csv) covered four graphics levels, five tyre configurations and two lighting kits. Across 32 road headings per configuration the model used 3,796–4,989 triangles and four draw calls. The game’s road budget is 2,400–5,100 triangles. The close-up model retains the full dashboard and crew geometry.
- The 4,568-triangle shell had zero boundary edges, non-manifold edges, winding conflicts or detected self-intersections. All [30 landmarks](landmarks191.csv), [864 wheel sweeps](clearance191.csv), [248 lid positions](lids191.csv) and [22 damage scenarios](impact191.csv) passed.
- [44 viewer renders](views191.csv) passed. The [original Felucca](baseline191.csv) in the comparison viewer and [Corbeau Maxi](maxi191.csv) matched Build 190 in all 20 geometry comparisons each.
- The web garage and standalone stage ran in Chromium. The 67 repository tests passed. Both compressed files expanded to the exact root page.

[Model source](felucca191.js) · [Dashboard test](instruments191.js) · [Door test](door191.js) · [Render checks](audit191.js) · [Damage checks](impact191.js) · [Glass](glass191.csv) · [Measurements](vertices191.csv) · [Camera settings](cameras191.json)

## References

- [Renault 5 Turbo manual · dashboard, gauges and switch functions, PDF pp. 8–11](<https://www.renault5turbo.de/site/documents/BA1.pdf#page=8>)
- [Artcurial · Group 4 Calberson competition and restoration photographs](<https://www.artcurial.com/ventes/2400/lots/424-a>)
- [Artcurial · period navigator view, intercom and shelf](<https://www.artcurial.com/item-images/FR/576/10468576_Vue%2029.jpg?force_webp=true&w=700>)
- [Artcurial · cockpit colours, controls and navigation panel](<https://www.artcurial.com/item-images/FR/576/10468576_Vue%2006.jpg?force_webp=true&w=700>)
- [Ecurie · early works car, wheel, buckets, pedals and side bars](<https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1650922516662-JVN4117J5ICN14SV59WO/1980-Renault-5-Turbo-Group-41241351_.jpg>)
- [RM Sotheby’s · history of 126 TZ 91](<https://rmsothebys.com/auctions/mc22/lots/r0056-1980-renault-5-turbo-group-4/>)
- [PlanetCarsZ · left bank and telltales](<https://www.planetcarsz.com/img/carros/galeria/2022/05/renault-5-turbo-grupo-4-1980-016-20220502123139-1600x1200.jpg>)
- [PlanetCarsZ · right bank and rockers](<https://www.planetcarsz.com/img/carros/galeria/2022/05/renault-5-turbo-grupo-4-1980-017-20220502123139-1600x1200.jpg>)
- [Motor1 · wheel boss and red bucket bolsters](<https://cdn.motor1.com/images/mgl/9nqWG/s1/renault-5-turbo-grupo-4-calberson-1980.jpg>)
- [Collecting Cars · road car Jaeger scale close-up](<https://collectingcars.imgix.net/011818/DSC-8828.jpg?auto=format%2Ccompress&cs=srgb&fit=fillmax&max-w=2000&q=85+1x%2Chttps%3A%2F%2Fcollectingcars.imgix.net%2F011818%2FDSC-8828.jpg%3Ffit%3Dfillmax&q=85+2x%2Chttps%3A%2F%2Fcollectingcars.imgix.net%2F011818%2FDSC-8828.jpg%3F%3Ffit%3Dfillmax&q=85+3x>)
- [1982 Group 4 · alternate later cabin for comparison](<https://cdn.rmsothebys.com/7/0/2/5/2/3/702523dd40dd2d820a3fd03867a817e7d15e5c1b.webp>)
