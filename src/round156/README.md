# Build 156 · Siskin 16T
[Build history](https://github.com/kimaiden1408/seed-rally-86/tree/models/progress) · [Build 155](https://github.com/kimaiden1408/seed-rally-86/tree/models/separation-155/src/round155) · [Web build](https://github.com/kimaiden1408/seed-rally-86/blob/models/siskin-156/index.html)

[Download Solo](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/siskin-156/src/round156/Seed-Rally-86-156-Siskin-Solo.html) · [Download the 19-view comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/siskin-156/src/round156/Seed-Rally-86-156-Siskin-Views.html)

Open either download in a browser. Select **Rally2 → Siskin 16T** if your last choice loads first. In the gallery, press **B** to compare the two builds and **←** or **→** to change angles. Click the picture to enlarge it.

![Siskin no. 34 in Build 156](final-three.jpg)

## Comparison

The studio views use the same camera, light and setup for each pair. The photo references are listed below. The crew is hidden in the studio pictures and present in the damage tests.

| Build 155 | Build 156 |
|---|---|
| ![Old front corner](prev-corner.jpg) | ![Recessed return and swept running light](final-corner.jpg) |
| ![Old side view](prev-flank.jpg) | ![Boxed wheel arches and revised roofline](final-flank.jpg) |
| ![Old cockpit](prevcab-office.jpg) | ![Column gear display and lower engine monitor](final-office.jpg) |
| ![Old rear](prev-aft.jpg) | ![Revised wing and central exhaust](final-aft.jpg) |

### Headlamps and body

Both headlamps share ten mounting stations per side with the painted nose. The dark surround, three segmented reflector windows and hooked running light follow the same rake. The optical surface sits 5 mm in front of its backing along the vehicle axis. The old 51 mm return is gone. The new 5 mm spacing is a modelling choice to keep the layers distinct.

The front has separate radiator and brake openings, divided outer slots and lengthwise bonnet ribs. The upper fender pressings flatten above the wheels and rise towards the rear quarters. The roof, rear bumper corners, wing supports and centre exhaust have been reshaped. The car retains its own badging, number 34, existing powertrain and suspension.

### Driver controls

![View from the driver’s eye with a narrow field of view](final-driver.jpg)

The compact panel shows gear and speed with eight shift lights across the top. The lower display reads engine speed, boost, coolant temperature, oil temperature, oil pressure and voltage from the game. The sequential lever and hydraulic handbrake use separate animated pivots. The switch panel and steering buttons are visual details.

![Switch panel and separate levers](final-switches.jpg)

### Damage

| Bonnet open | Offset front impact |
|---|---|
| ![Bonnet raised with both lamps in place](final15633-hood.jpg) | ![Bumper detached with the struck light out](final15633-impact.jpg) |

The lamp backing stays on the body when the bonnet lifts or the bumper comes off. Each lamp can still break independently. The optical faces and glow points track the deformation of the surrounding ribs.

## Verification

- [40 Siskin configurations](mesh-audit.csv) cover four graphics levels, day and night and five wheel options. The shell and glass had zero open edges, non-manifold edges and winding conflicts. The road model used 5,334–5,999 triangles and four draw calls across 1,280 heading samples. Full detail with crew reached 32,831 triangles.
- [40 lamp checks](lamp-fit.csv) track 172 face vertices and glow points in each state. The checks cover an intact nose, a raised bonnet, two controlled dent steps and a repair. Maximum tracking error was below 0.001 mm relative to the model’s mounting surface. This test measures alignment within the game model.
- [54 Siskin damage cases](impact.csv) cover day and night impacts, detached parts, hinged panels, glass, saved states and repeat hits. The test harness uses deterministic hits for repeatability.
- [136 regression checks](regression.csv) cover 34 cars at high and very low quality by day and night. All 67 existing automated tests passed. The Solo and website builds both entered a stage and accelerated in cockpit view in local Chromium. The compressed web files decompress byte-for-byte to the updated page.

## Reference material

Toyota publishes a length of 3,995 mm and a width of 1,820 mm. Ride height is adjustable. The 2,556 mm wheelbase is the existing game value. The layout drawing and photos support a visual reconstruction. Exact CAD surfaces, switch coordinates and proprietary display software were unavailable.

- [Toyota specifications](https://toyotagazooracing.com/rally2/cars/) · [Five-view drawing](https://cdn-image.as-web.jp/2024/02/29123207/c62de6134f3103f961ba49d36ca6ed97.jpg)
- [Front three-quarter](https://racecarsdirect.com/content/UserImages/163780/1040909.jpg?v=0) · [Front elevation](https://siol.net/media/img/41/3f/d6bebe8598d05e8e3015-toyota-yaris-rally2.png)
- [Rear three-quarter](https://www.gotothegrid.com/storage/ads/g6etOr1cPS7uAI4ESisMSx4SM1GjX8iIbRycVpwl-800.webp) · [Rear bodywork](https://racecarsforyou.com/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-10-at-16.06.32.jpeg) · [Rear wing and bumper](https://siol.net/media/img/a4/c6/d93683ad7bda0f15bc13-toyota-yaris-rally2.jpeg)
- [Dashboard and levers](https://rallyandraces.com/wp-content/uploads/2024/03/aafc150b-2e3e-7bd3-85f2-fa237da1d9a1.jpg) · [Cabin from the door](https://www.gotothegrid.com/storage/ads/epCqV04KlwRqL0HAWy3lwpOZtskvK0AaQlJNl62Q-800.webp) · [Steering wheel](https://racecarsdirect.com/content/UserImages/163780/1040906.jpg?v=0)
- [Auto Bild driving report and instrument layout](https://www.autobild.de/artikel/test-toyota-gr-yaris-27706201.html)
