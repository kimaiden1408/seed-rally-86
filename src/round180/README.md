# Pinnace 20 · Group 4 · Build 180

[Download the 24-view comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/pinnace-180/src/round180/Seed-Rally-86-180-Pinnace-Views.html) · [Download Solo 180](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/pinnace-180/src/round180/Seed-Rally-86-180-Pinnace-Solo.html) · [Build history](../../README.md)

Open the downloaded HTML file in a WebGL browser. Press **B** to switch between Builds 179 and 180 at the same camera position. The arrow keys change views. Drag to look around, use the wheel to zoom and press **0** to reset.

![Pinnace cockpit, including the four main dials and navigator panel](cockpit.png)

## Driver’s view

| Build 179 | Build 180 |
|---|---|
| ![Previous cockpit](driver179.png) | ![New driver view](driver.png) |

The reference is FNO 33T, the left-hand-drive 1979 Escort Mk II used for the exterior in Build 179. Iconic Auctioneers describes its 2022 preparation for Group 4 tarmac rallies. That particular build combines the Mk II padded dashboard and heater sliders with a competition switch panel, modern trip meter, intercom and fuse carriers.

The photos guide the proportions, layout and materials. The exact switch legends, instrument scales, hidden mounting points and cage joints are estimates. The toggles, isolator and intercom are visual details. Driving controls and instruments use the existing game systems. The model keeps its own badging, engine calibration, handling, exterior and damage settings.

## Instruments and controls

![Gauge faces, individual hands and warning lamps](cluster.png)

| Location | Reading or control |
|---|---|
| Left dial | Elapsed stage hours and minutes on a 12-hour face |
| Centre pair | Coolant temperature and oil pressure |
| Right dial | 0–10,000 rpm with the game car’s 9,300 rpm redline |
| Warning lenses | Oil pressure, high beam, side lights, charging indicator and shift light. The charging indicator is a fixed lens. |
| Lower panel | Oil temperature and voltage |
| Navigator | Stage distance in kilometres, driven by the game odometer |
| Steering and transmission | Black dished wheel with drilled spokes, six fasteners, blue release sleeve and a yellow band in the rim. The H-pattern lever, gaiter, handbrake and pedals follow the crew rig. |

![Trip meter, intercom and fuse holders](navigator.png)

## Seats and cage

The two bucket seats have separate pads, high side bolsters, harness slots and pale piping. The cage follows the windscreen and roof with crossed door bars, a harness bar and crossed rear stays. Each interior door card, pull strap and winder belongs to its own door.

| Seats | Driver’s door open |
|---|---|
| ![Black competition buckets with contrasting piping](seats.png) | ![Crossed side bars and bolted feet](cage.png) |

## Verification

| Check | Result |
|---|---|
| [Instruments](instruments180.csv) | 39 comparisons covering needle angles, warning lamps, driving telemetry and reset. |
| [Road rendering](audit180.csv) | 40 configurations × 32 headings. 3,786–5,090 road triangles and four draw calls per sample, within the 2,400–5,100 road budget. The detailed cockpit uses the separate full mesh. |
| [Shell and landmarks](landmarks180.csv) | Closed outward shell, zero boundary edges, non-manifold edges or winding conflicts. All 30 landmarks passed. |
| [Door cards](door180.csv) | All 12 triangles of each backing panel were in the correct moving door in eight checks. |
| [Damage](impact180.csv) | 22 day and night cases passed, including both doors, mirrors, lamps, bumpers and rear impacts. |
| [Lids](lids180.csv) and [tyres](clearance180.csv) | No detected contacts in 168 bonnet and boot poses or 864 sampled tyre poses with the tested surfaces. |
| [Viewer](views180.csv) | 24 paired cameras, 48 WebGL captures, zero WebGL errors. |
| [On stage](stage.png) | The Solo build loaded the Pinnace and drove in cockpit view. The local web build opened in the showroom with zero model warnings. All 67 repository tests passed. Both compressed pages decode byte for byte. |

The [cockpit functions](pinnace180.js) are embedded in the [game](../../index.html). In a disposable standalone page with the final game loop start omitted, run [instrument checks](instruments180.js) and [door checks](door180.js) separately in fresh contexts. With CarLights initialized, the [mesh audit](audit180.js) takes a graphics level and night flag as a pair. The [damage test](impact180.js) takes a night flag and scenario name as a pair.

## Photographic references

The driver, navigator and rear views of FNO 33T determined the layout. Other cars illustrate variations in steering position, seats and switchgear.

- [Iconic Auctioneers · FNO 33T](<https://www.iconicauctioneers.com/1979-ford-escort-1st-gen-rec16519-2-stoneleigh-0226>)
- [FNO 33T · driver and wheel](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/large/REC16519-2/REC16519-2_5.jpg.webp?dummy=1775198406>)
- [FNO 33T · switches, seats and cage](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/large/REC16519-2/REC16519-2_10.jpg.webp?dummy=1775198406>)
- [FNO 33T · rear braces](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/large/REC16519-2/REC16519-2_23.jpg.webp?dummy=1772080421>)
- [Gipimotor · instrument panel](<https://www.gipimotor.com/image/content/dsc_0833.jpg>)
- [1977 car · right-hand drive](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/large/rec00586-3/rec00586-3_12.jpg?dummy=1772689312>)
- [1975 RS1800](<https://auto.vercity.ru/gallery/img/automobiles/Ford/1975%20Ford%20Escort%20RS1800%20Rally%20Car/900x/1975%20Ford%20Escort%20RS1800%20Rally%20Car%20012.jpg>)
- [Rothmans · driving position](<https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/974492f4-a275-478b-a19c-fdeb9d68f9e0/21.jpg?format=2500w>)
- [Rothmans · seat comparison](<https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/1741615232398-F6YPOP7IRFYZKTE68V99/15.jpg>)
