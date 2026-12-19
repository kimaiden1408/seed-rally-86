# Build 169 · Mechanical inspection

[Play Solo](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/mechanics-169/src/round169/Seed-Rally-86-169-Mechanics-Solo.html) · [Open the 3D comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/mechanics-169/src/round169/Seed-Rally-86-169-Mechanics-Views.html) · [Build 168](../round168/README.md)

Save either HTML file and open it in a WebGL browser. In the game, select **View car → Mechanics**. The separate inspection page opens directly on the Siskin 16T. It runs the same drawing code on an independent stock car, leaving the stage car and saved setup alone.

![Siskin engine, cooling and transmission](siskin.jpg)

## Comparing models

Pick a vehicle in the top bar. Choose **168** or **169** to hide or show the new parts without moving the camera. Press **B** to switch, drag to orbit, scroll or pinch to zoom and Shift-drag to pan. **Reset** restores the selected camera and centres steering and travel. On a phone the overview is omitted from the narrow toolbar.

The axle views remove the wheelhouse and body to show the running gear. Adjust steering and travel or spin the hubs. These controls demonstrate the mesh attachments at illustrative poses. They do not run a suspension test or change steering limits. The comparison shows the stock mechanical assemblies from each build with exterior panels, crew and road wheels removed.

| Build 168 | Build 169 |
|---|---|
| ![Siskin before](before.jpg) | ![Siskin after](siskin.jpg) |

## What changed

* **Engine bays.** Separate parts for inline, V and horizontally opposed layouts. Castings, intake lips, injector connections, cam fasteners, pressure pipes and timing drives follow the existing crank and port positions. Accessory mounts follow the radiator, brake hydraulics and battery when fitted. The Xebec retains its twin clamshells and six screened intakes.
* **Transmission.** Selector and clutch fittings, flanges, casing ribs and output couplings follow the gearbox location. Live axles carry their own differential covers. The Halberd retains its front gearbox with separate input and return shafts. The F2 cars keep front drive only.
* **Suspension and brakes.** Spring seats, damper collars, steering bellows and CV boots use the moving endpoints of their parent parts. The disc faces, vent bridges and hub fasteners spin with the wheel. Calipers follow the upright. The six-wheeler retains its tandem bogie, leaves and drums.
* **Special vehicles.** The Ballista cutaway shows its V10, ten intake mouths, exhaust collectors, cooling cores, rear transmission and inboard spring units. It has no hinged engine panel. Its prior engine view has no separate engine mesh. Diesel installations use fuel lines and pump hardware in place of spark ignition.
* **Damage and rendering.** The normal closed model keeps its original geometry. Inspection or opening a cover creates the detailed static mesh and a second mesh for moving hardware. Collision exposure follows the existing graphics setting. The lowest setting retains the simpler base engine. The damage system applies the bay deformation field to the additional static geometry and hides wheel fittings on lost corners. The extra meshes are outside the closed-car render budget.

| Individual throttles | Inboard springs and V10 |
|---|---|
| ![Esker KR](16-engine.jpg) | ![Ballista](53-engine.jpg) |
| **Steering and front brake** | **Front gearbox and twin shafts** |
| ![Siskin steering](front.jpg) | ![Halberd driveline](3-drive.jpg) |

## Scope and checks

Build 169 changes the visuals and inspection controls. Power curves, ratios, tyre data, handling and damage thresholds are unchanged. The existing car descriptions and mounting points drive the models. Exact castings, plumbing, colours, fastener counts and hidden hardpoints are reconstructions. Shared engine families use common geometry. The Ballista is the game's fictional single-seater.

* [Mechanical test results](audit169.csv) cover all 54 entries at high detail by day and very low detail by night. Each row exercises five steering and wheel-travel poses, wheel loss, restoration and detail visibility. The 53 vehicles with a hinged engine cover also test opening, closing and local dent recovery. The clearance columns are static-detail vertex samples relative to nominal upright wheel cylinders at rest and 100 mm bump. They are not full swept-volume certification.
* [Build 168 baseline](baseline169.csv) and [Build 169 closed-car checks](regression169.csv) match byte for byte across 216 configurations. The 39 previously refined models retain clean shell and road checks. The remaining 11 Group 4 cars and four specials retain prior shell-boundary and draw-call warnings. They need separate exterior work.
* The 67 repository tests passed. Solo and the packaged site build both reached a driving stage in Chromium. Both compressed responses decoded to the published index exactly. A desktop and a narrow [mobile viewport](mobile.jpg) were inspected.
* To repeat the stock tests, save [retest169.py](retest169.py), [audit169.js](audit169.js), the Solo file and both audit and baseline CSV files in one folder. With Python, Playwright and Chromium installed, run `python retest169.py`. The optional `CHROME` environment variable sets the Chromium executable.

## Layout references

The [Ford RS200 manual](https://s3cf792cad773e861.jimcontent.com/download/version/1501815917/module/12670981622/name/Ford%2520RS200_Owners_Manual.pdf#page=157) describes the two propeller shafts. The [Audi quattro history](https://porschecarshistory.com/wp-content/old/biblio4/25/Audi%20Quattro.pdf#page=55) describes the rear cooling pack. [Toyota's Rally2 specification](https://newsroom.toyota.eu/gr-yaris-rally2-granted-fia-homologation/) identifies the turbo three. [The Delta S4 works car](https://rmsothebys.com/auctions/lf22/lots/r0039-1985-lancia-delta-s4-group-b-works/) illustrates the twin-charged installation. These references check selected layouts. They do not establish exact dimensions for every car.

![Xebec 24V reference installation](38-engine.jpg)
