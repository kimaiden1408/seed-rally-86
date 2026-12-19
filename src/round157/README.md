# Build 157 · Siskin 16T

[Build history](https://github.com/kimaiden1408/seed-rally-86/tree/models/progress) · [Build 156](../round156/README.md) · [Web build](../../index.html)

[Play offline](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/siskin-157/src/round157/Seed-Rally-86-157-Siskin-Solo.html) · [Download the 19-view comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/siskin-157/src/round157/Seed-Rally-86-157-Siskin-Views.html)

Open either HTML file in a browser. If a saved selection loads, choose **Rally2 → Siskin 16T**. In the gallery, press **B** to switch builds and **←** or **→** to change cameras.

## Comparison

The same studio cameras show the previous and current mesh. The car keeps its suspension setup, wheelbase, track and tyre choices.

| Build 156 | Build 157 |
|---|---|
| ![Previous side view](final-flank.jpg) | ![Revised roofline and wheel openings](final157-flank.jpg) |
| ![Raised yellow wheel marker](final-driver.jpg) | ![Plain black steering rim](final157-driver.jpg) |
| ![Previous front quarter](final-three.jpg) | ![Revised bonnet and front arch](final157-three.jpg) |
| ![Previous rear quarter](final-aft.jpg) | ![Revised rear flare and wing supports](final157-aft.jpg) |

### Steering wheel

The raised block and the yellow strip at 12 o’clock are gone from both steering wheel meshes. The [rim check](steering.csv) counts vertex colours on the rim and box primitives placed at the top of the wheel. It also checks the Avocet as a control. The Siskin keeps its buttons, shift lights and live displays.

### Body profile

The bonnet now rises further as it approaches the windscreen. The roof peaks earlier and slopes down into a shorter roof panel. The side glass follows the new roof and the rear quarter window tapers above the shoulder. Both front and rear wheel wells share their opening contours with the liners and fenders. The rear flare sweeps forward towards the door. Curved outer supports join the hatch lip to the wing blade.

| In-game measurement | Build 156 | Build 157 |
|---|---:|---:|
| Bonnet height at front axle | 889 mm | 920 mm |
| Front opening at axle centre | 717 mm | 728 mm |
| Rear opening at axle centre | 717 mm | 787 mm |
| Roof crown, excluding scoop | 1,397 mm | 1,374 mm |
| Roof crown behind front axle | 1,423 mm | 1,359 mm |
| Roof end behind front axle | 2,571 mm | 2,455 mm |

[Body sections](profile.csv) sample the generated mesh by intersecting triangle edges with planes across the car. Positive distances run rearward from the front axle. Heights use the model ground plane. The upper shell column excludes glazing, so the rear side pillars can sit below the centre of the rear window. The crown and roof end in the table come from the model’s defining points.

### Verification

- [40 Siskin configurations](mesh-audit.csv) cover four graphics levels, five wheel choices and day and night. Each passed all 32 headings with zero shell or glass boundary, non-manifold or winding errors. The road mesh used 5,075–5,967 triangles and four draw calls. Full detail with crew reached 33,069 triangles.
- [Bumper clearance](bumper-clearance.csv) sampled 16,520 points along the outer bumper triangle edges across both sides and axles. None entered the wheel openings at rest. The file records the axle as 0 for front or 1 for rear, the side as ±1 and the longitudinal extent in metres.
- [40 headlamp checks](lamp-fit.csv) tested the two lamps with the bonnet shut and open, two dent states and repair. [54 damage checks](impact.csv) exercised breakaway parts, glass, hinges, stored damage and repeat impacts.
- [136 regression checks](regression.csv) cover 34 cars at high and very low quality by day and night. All 67 repository tests passed. Both the standalone and website builds entered a stage in cockpit view and accelerated.

![Bonnet open with lights attached to the nose](final15733-hood.jpg)
![Offset impact with front panel and lamp damage](final15733-impact.jpg)

### Real-car references

- [Toyota Gazoo Racing specifications](https://toyotagazooracing.com/rally2/cars/)
- [Toyota side photograph](https://www.toyota.pl/content/dam/toyota/nmsc/poland/news/2023/toyota-gr-yaris-rally2-uzyskala-rajdowa-homologacje-fia/Toyota_GR_Yaris_Rally_2_1600x900_hea1.jpg.thumb.1280.1280.png)
- [Five-view livery drawing](https://cdn-image.as-web.jp/2024/02/29123207/c62de6134f3103f961ba49d36ca6ed97.jpg)

Toyota lists the GR Yaris Rally2 at 3,995 mm long and 1,820 mm wide with adjustable ride height. The side photo was scaled using the wheel centres and the existing 2,556 mm in-game wheelbase. Perspective and suspension setup limit the accuracy of this reconstruction. The measurements above describe the game models. Factory panel coordinates were unavailable.
