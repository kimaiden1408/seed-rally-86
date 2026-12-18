# Linnet 20V · Opel Astra F GSi 16V

Build 147 · F2 Kit Cars · Car 23

![Build 146 on the left and Build 147 on the right with matching cameras](preview.jpg)

[Five angles](comparison.jpg) · [Body and plan](body.jpg) · [Cockpit and cutaway](cockpit.jpg) · [Night equipment](night.jpg) · [Lamp states](lights.jpg) · [Measurements](measurements.json)

## Which Astra

Linnet 20V keeps its game name and number 23. The project identifies it as the three-door Astra F GSi **16V**. The model uses the 1995 facelift documented in [FIA A-5452](https://historicdb.fia.com/node/61980). The main rally reference is [Frans Verbaas’s works-specification Astra](https://eifel-rallye-festival.de/2026/05/18/fv-2026-opel-astra-gsi-16v-1995-gr-a-frans-verbaas/), built in 1996 and restored in Freddy Loix’s 1995 colours. The game uses original graphics, number plates and procedural meshes.

The [July 1997 kit extension](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5452_group_a.pdf#page=97) leaves the bodywork [drawing](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5452_group_a.pdf#page=104) and [photograph](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5452_group_a.pdf#page=105) fields blank. The following references support the stock-width facelift body. The model combines that shell with competition equipment seen on several cars. The evidence cannot establish every detail of one 1997 chassis.

| Reference | Application |
| --- | --- |
| [A-5452 dimensions](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5452_group_a.pdf#page=2) | 4,086 mm length, 2,517 mm wheelbase, 810 and 759 mm overhangs. Width is 1,653 mm at the front axle, 1,688 mm across the doors and 1,677 mm at the rear axle. |
| [26/04 ET, photographs 153 and 154](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5452_group_a.pdf#page=90) | New front and rear panels with unchanged dimensions. Tapered grille, headlamp edges, split bumper opening, outer fog positions, dark hatch panel and slim roof lip. |
| [Hatchback drawing](https://www.autocentrum.pl/ac-file/car-blueprint/578cc72d582c7d8f418b4bcd/szkic-techniczny-opel-astra-f-hatchback.jpg), [GSi profile](https://images.autozeitung.de/02-opel-astra-gsi-16vjpg%2Cid%3D6722de83%2Cb%3Dautozeitung%2Cw%3D980%2Crm%3Dsk.jpeg) and [rear view](https://images.autozeitung.de/03-opel-astra-gsi-16vjpg%2Cid%3Dc6983809%2Cb%3Dautozeitung%2Cw%3D980%2Crm%3Dsk.jpeg) | Roof arc, glass, A and C pillars, door opening, quarter windows, hatch angle and panel seams. Earlier GSi trim differs from the facelift. |
| [Restored front quarter](https://eifel-rallye-festival.de/wp-content/uploads/2026/04/Verbass-Opel-neu-ERF2023-05524Sascha.jpg), [1995 Sanremo](https://eifel-rallye-festival.de/wp-content/uploads/2026/04/Verbass-Opel-alt-196489_951008SanremoLoix0007hb.jpg) and [rally side view](https://cms.autosport.nl/images/stories/2025/Retro/250802_Groeten_Eifel_Rallye_Festival/ERF25-91-850_1760.jpeg) | Smooth bonnet, roof scoop, mirror shells, bumper ribs, wheel openings, vented white wheels and the colour scheme. |
| [Opel brochure, page 26](https://www.opel-team-niedersachsen.de/media/files/Astra-F-1993-08_01059-.pdf#page=26) | Production track widths of 1,430 and 1,429 mm are proxies for rally setup. The model assumes a roof 16 mm below the 1,410 mm road height. |
| [FIA interior](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5452_group_a.pdf#page=14) and [left-hand-drive rally cockpit](https://www.gotothegrid.com/storage/ads/5QFcWPiwkp8JuNk9zjvkETqReJbwxu0yv4MXQV7h-800.webp) | Instrument hood, centre vents, switch bank, heater dials, passenger tray, trip computer and cage. The game animates the three-spoke wheel, selector, hydraulic handbrake and pedals. Speed, rpm, oil pressure and coolant temperature drive the four instrument needles. |
| [Vauxhall rally lamp installation](https://mathewsons.blob.core.windows.net/stock/19177-5.jpg?v=63856995894760) | The optional four-lamp bank follows a separate rally example. Its mount and spacing are estimates. |

The visible front lenses span 437 × 144 mm per side in front projection. The rear lenses span 264 × 188 mm per side. The grille spans 666 mm and the lower intake spans 1,168 mm. These are model measurements. Optical depth, bumper recesses, cabin hardpoints, concealed surfaces, exhaust position and ride height are reconstructed.

The physics model now shares the new length, width, wheelbase and tracks. The previous wheelbase was 2,600 mm and the previous tracks were 1,555 and 1,545 mm. This can affect steering response and load transfer. The engine, gearing, tyres, mass and weight distribution retain their existing settings.

## Silhouette check

![Upper shell and glass profile against 27 points from an Astra GSi side photograph](profile.png)

The side photograph is 980 × 590 pixels. The line through the front and rear wheel centres at (198, 392) and (790, 389) sets pitch. The 592-pixel axle spacing sets the longitudinal scale. The vertical scale assumes a 1,394 mm roof and 310 mm hub height. At each of 27 stations the test samples the highest point on the shell or glazing, excluding the lip, aerial and scoop.

The mean absolute difference from the fitting trace fell from **57.07 to 3.52 mm**. The largest difference fell from 169 to 10 mm. This measures fit to the same photograph used to shape the car. Image resolution, perspective and the assumed roof height limit accuracy against an actual chassis.

## Rendering and checks

| Configuration | Exterior triangles | Interior triangles | Whole car with crew | Draw calls |
| --- | ---: | ---: | ---: | ---: |
| Build 146 High | 7,779 | 1,696 | 24,557 | 7 |
| Build 147 High | 9,344 | 1,919 | 26,249 | 7 |
| Build 147 Very Low | 8,292 | 1,509 | 21,655 | 6 |
| Build 147 High with night equipment | 10,112 | 1,919 | 27,017 | 7 |

Daytime High stays within the 9,474-triangle exterior limit. The older 5,600-triangle combined body and cabin goal and four-call goal remain exceeded. There are 13 boundary edges at the open engine floor, down from 21. The checks found no collapsed triangles, non-manifold edges or winding conflicts.

- The build and 183 tests passed. The 30 Linnet landmark checks passed at both detail levels. The other 53 High and seven Very Low F2 reports match Build 146.
- All eight F2 cars passed damage checks. The motion suite checked 130 wiper assemblies across 54 cars. Pixel tests covered dipped and main beams, fogs, auxiliary lights, sidelights, brakes and reverse.
- Solo launched offline with Linnet selected in fresh Chromium profiles. Desktop WebGL 2 and emulated touch WebGL 1 ran the driving and pause checks using SwiftShader. These runs do not predict frame rates on physical phones.

To reproduce the mesh and lighting checks, run `npm run verify`, start the server with `npm start` and run the following from another terminal with Playwright and Chromium installed.

```sh
node tools/models.cjs --software --render
LEVEL=vlow node tools/models.cjs --software --f2 --render
node tools/models.cjs --software --f2 --damage
node tools/models.cjs --software --f2 --render --night --bodywork --car=linnet_20v
LINNET_LIGHTS=lights.jpg node tools/motion.cjs --software
```
