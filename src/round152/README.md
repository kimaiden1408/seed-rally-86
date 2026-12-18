# 152 · Siskin 16T

[Build history](https://github.com/kimaiden1408/seed-rally-86/tree/models/progress) · [Previous round · Avocet 16T](https://github.com/kimaiden1408/seed-rally-86/tree/models/avocet-151/src/round151) · [Website source](https://github.com/kimaiden1408/seed-rally-86/tree/models/siskin-152)

**Rally2 · Car 34** &nbsp; [Download Solo](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/siskin-152/src/round152/Seed-Rally-86-152-Siskin-Solo.html) · [Download the 13-view gallery](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/siskin-152/src/round152/Seed-Rally-86-152-Siskin-Views.html) · [Compare the two builds](#comparison)

Open either download in a browser. In Solo, select **Rally2 → Siskin 16T** if a saved choice loads another car. In the gallery, use the arrow keys to change views and click the image to enlarge it.

![Build 152 Siskin 16T from the front in tarmac trim](studio-three.png)

The 2024 Toyota GR Yaris Rally2 supplied the reference for the three-door body, the deep bumper ducts and the single driver display. The car wears white competition paint with a dark roof, Siskin badges and number 34 on the quarter windows.

## Comparison

Both columns show the Siskin with the same camera positions and studio lighting. The driver and co-driver are hidden so the controls are visible.

| Build 151 | Build 152 |
|---|---|
| ![Front quarter before](before-three.png) | ![Front quarter after](studio-three.png) |
| ![Rear quarter before](before-aft.png) | ![Rear quarter after](studio-aft.png) |
| ![Side elevation before](before-flank.png) | ![Side elevation after](studio-flank.png) |
| ![Front elevation before](before-nose.png) | ![Front elevation after](studio-nose.png) |
| ![Rear elevation before](before-hatch.png) | ![Rear elevation after](studio-hatch.png) |
| ![Dashboard before](before-office.png) | ![Dashboard after](studio-office.png) |

## Gallery

![Siskin rear lamp panel and offset exhaust](studio-aft.png)

The rear window slopes under a swept wing. Segmented lamps wrap around the quarters and meet a dark panel across the hatch. Below the painted bumper, a single pipe exits through the left side of the lower valance.

| Projectors, running lights and corner duct | Rear wing and lamp panel |
|---|---|
| ![Front lamp and grille](studio-light.png) | ![Hatch and wing](studio-wing.png) |
| **Headlamps** | **Brake lights** |
| ![Headlamps illuminated](studio-night.png) | ![Rear lamps and high stop light illuminated](studio-stop.png) |

![Dashboard, wheel, control panel and sequential lever](studio-office.png)

The gear indicator and shift lights read live telemetry in the game. These views use sample readings. The centre stack holds a service cover, two switches and a 16-key control panel.

| Driver controls | Roof, intake and bonnet vents |
|---|---|
| ![Steering wheel and instrument panel](studio-wheel.png) | ![Plan view](studio-plan.png) |

### Wheel and brake models

| Surface | Tyre reference | Front disc | Rear disc |
|---|---|---|---|
| Tarmac | 235/40 R18 | 355 mm | 300 mm |
| Gravel | 205/65 R15 | 300 mm | 300 mm |

![Gravel setup at the same angle as the opening view](studio-gravel.png)

## Dimensions and sources

Toyota lists a length of **3,995 mm**, a width of **1,820 mm** and adjustable height. The model uses those length and width values and retains the game’s 2,556 mm wheelbase and driving physics. The drawing is a livery layout. It and the photographs guided the roofline, arch profiles, trim and control positions. Factory CAD and exact component measurements were unavailable.

- [Toyota specifications](https://toyotagazooracing.com/rally2/cars/) · [Five-view drawing](https://cdn-image.as-web.jp/2024/02/29123207/c62de6134f3103f961ba49d36ca6ed97.jpg)
- [Front three-quarter](https://racecarsdirect.com/content/UserImages/163780/1040909.jpg?v=0) · [Front elevation](https://siol.net/media/img/41/3f/d6bebe8598d05e8e3015-toyota-yaris-rally2.png)
- [Rear three-quarter](https://www.gotothegrid.com/storage/ads/g6etOr1cPS7uAI4ESisMSx4SM1GjX8iIbRycVpwl-800.webp) · [Rear bodywork](https://racecarsforyou.com/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-10-at-16.06.32.jpeg) · [Rear wing and bumper](https://siol.net/media/img/a4/c6/d93683ad7bda0f15bc13-toyota-yaris-rally2.jpeg)
- [Dashboard and levers](https://rallyandraces.com/wp-content/uploads/2024/03/aafc150b-2e3e-7bd3-85f2-fa237da1d9a1.jpg) · [Cabin from the door](https://www.gotothegrid.com/storage/ads/epCqV04KlwRqL0HAWy3lwpOZtskvK0AaQlJNl62Q-800.webp) · [Steering wheel](https://racecarsdirect.com/content/UserImages/163780/1040906.jpg?v=0)

## Geometry and rendering

The Siskin shell and glass went from 311 open edges to zero. The [40 Siskin checks](mesh-audit.csv) cover four graphics settings, five wheel configurations and day and night lighting. All passed with zero open edges, non-manifold edges or winding conflicts.

Across 1,280 camera samples, the road model used **5,273–5,996 triangles** against its 6,000 limit, with four draw calls. The full model including crew reached 31,800 triangles. The [34-car regression run](regression.csv) passed all 136 checks on High and Very Low, in daylight and at night.

Both the Solo and website builds entered a stage and accelerated in cockpit view. All 67 existing automated tests passed.
