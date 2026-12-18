# 151 · Avocet 16T

[Latest progress](https://github.com/kimaiden1408/seed-rally-86/tree/models/progress) · [Previous round · 150](https://github.com/kimaiden1408/seed-rally-86/tree/models/mesh-150/src/round150) · [Website source](https://github.com/kimaiden1408/seed-rally-86/tree/models/avocet-151)

[Download build 151 Solo](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/avocet-151/src/round151/Seed-Rally-86-151-Avocet-Solo.html) and open the HTML file in your browser.

**Rally2 · Car 33** &nbsp; [Download the interactive gallery](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/avocet-151/src/round151/Seed-Rally-86-151-Avocet-Views.html) · [Mesh audit](mesh-audit.csv) · [33-car regression checks](regression.csv)

The Avocet follows the Škoda Fabia RS Rally2 in green launch trim. Its length is 4,108 mm, its width is 1,820 mm and its wheelbase is 2,569 mm. The model keeps the in-game badges and driving physics. Body contours, trim and control positions are estimates from photographs and drawings without factory CAD verification.

## Gallery

![Avocet 16T from the front on tarmac wheels](studio-three.png)

The grille has 24 vertical fins. Brake ducts sit on either side of the lower intake and twin banks of five vanes vent the bonnet.

![Avocet 16T from the rear showing the wing and exhaust](studio-aft.png)

The rear lamps wrap onto the quarter panels. The wing sits on two swept supports above the centre stop light. A single offset exhaust exits below the bumper.

![Drivers view with telemetry screens and sequential shift lever](studio-office.png)

The two displays read live telemetry. The shift lever and handbrake follow the crew animation. The studio views hide the crew to expose the controls.

<details>
<summary>Four elevations and close-ups of the lamps, wing and steering wheel</summary>

| Side | Roof |
|---|---|
| ![Side elevation](studio-flank.png) | ![Plan view](studio-plan.png) |
| **Front** | **Rear** |
| ![Front elevation](studio-nose.png) | ![Rear elevation](studio-hatch.png) |
| **Headlamp and duct** | **Wing and tail lamp** |
| ![Headlamp detail](studio-light.png) | ![Wing detail](studio-wing.png) |

![Steering wheel switches, rotaries and gear indicator](studio-wheel.png)

</details>

<details>
<summary>Dipped beams, brake lights and gravel wheels</summary>

| Dipped beams | Brake lights |
|---|---|
| ![Dipped beams](studio-night.png) | ![Brake lights](studio-stop.png) |

The tarmac model uses 18-inch rims with 355 mm discs. The gravel model below uses 15-inch rims with 300 mm discs.

![Gravel setup from the same front angle](studio-gravel.png)

</details>

## Geometry and rendering

The [40 Avocet checks](mesh-audit.csv) cover four graphics levels, five wheel configurations and two lighting conditions. Across 1,280 headings, the road model used 5,223–5,991 triangles against a 6,000 limit and four draw calls. There were no open shell edges, non-manifold edges or winding conflicts. The detailed model with crew peaked at 31,268 triangles.

The [regression run](regression.csv) covered the previous 32 cars and the Avocet at High and Very Low in daylight and at night. All 132 checks passed.

## Škoda reference material

[Specifications](https://www.skoda-motorsport.com/en/skoda-fabia-rs-rally2/) · [Aerodynamics](https://cdn.skoda-storyboard.com/2022/06/FABIA_RS_Rally2_Aerodynamics.pdf) · [Front illustration](https://cdn.skoda-storyboard.com/2022/06/FABIA_RS_Rally2_Exterior_I.pdf) · [Rear illustration](https://cdn.skoda-storyboard.com/2022/06/FABIA_RS_Rally2_Exterior_II.pdf) · [Profile](https://cdn.skoda-storyboard.com/2022/06/03_FabiaRS_Rally2_STUDIO-SIDE.jpg) · [Rear three-quarter](https://cdn.skoda-storyboard.com/2022/06/08_FabiaRS_Rally2_STUDIO-34REAR-L2.jpg) · [Dashboard](https://skoda-motorsport.s3.amazonaws.com/com/2024/10/Rally2_dashboard.jpg) · [Steering wheel](https://skoda-motorsport.s3.amazonaws.com/com/2024/10/Rally2_steering_wheel.jpg)
