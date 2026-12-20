# Build 174 · Lugger 18

[Compare 26 views of Builds 173 and 174](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/lugger-174/src/round174/Seed-Rally-86-174-Lugger-Views.html) · [Download Solo 174](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/lugger-174/src/round174/Seed-Rally-86-174-Lugger-Solo.html) · [Build 173](../round173/README.md)

Open the downloaded comparison in a browser. Press **B** to switch builds at the same camera position. Use the arrow keys to move through the views.

![Rear engine bay in Build 174](engine.jpg)

## 1973 Alpine A110 1800 Group 4

Select the Lugger 18 in the workshop and open the engine view. Both covers lift on the game hinges. Rotate to the front for the spare wheel and radiator. The close-ups in the gallery use the same camera in each build. The captions identify views where the bonnet, body or surrounding equipment has been hidden for inspection.

### Engine and gearbox

The 1,796 cm³ inline four sits behind the rear axle. The type 364 gearbox extends towards the cabin. From behind the car, the twin Weber 45 DCOEs sit to the left of the blue rocker cover. Each float chamber feeds two runners. The four orange plug leads come from the distributor near the gearbox.

![Rocker cover, plug leads, filler and breather](above.jpg)

![Carburettor lids, couplings, filters, linkage and fuel line](carbs.jpg)

The four pale primary pipes curve down the right side. Their collector meets a flanged outlet at the sloping floor and feeds the transverse silencer. The tailpipe opening is aligned with the game exhaust outlet.

![Header and breather](manifold.jpg)

### Front compartment

The bonnet now pivots at the nose. The spare lies on a tilted tray between the front wheel housings. A tensioning cord and two striped ties hold it in place. The radiator and its header tank span the front. The battery sits on the driver’s side and a washer bottle on the other side.

![Front compartment with the bonnet hidden](front.jpg)

![Six-spoke spare and restraints](spare.jpg)

![Battery, hydraulic reservoirs and fuses](battery.jpg)

### Suspension and cover movement

The earlier A110 rear suspension uses a swing axle on each side, a coil, two dampers and a radius rod. The car retains upper and lower front wishbones with rack steering. These parts animate from the game’s existing wheel positions. The simulation still uses the previous handling model, including its rear suspension parameters.

![Rear swing axle, coil and paired dampers](rearaxle.jpg)

![Front wishbones and steering](frontaxle.jpg)

![Gearbox and output flanges](trans.jpg)

Both liners, their edge returns and the fasteners follow the covers. The equipment stays on the car and responds to the damage and repair system.

![Both covers open](open.jpg)

### Reference choices

The engine finish and wiring follow photographs of the restored 1973 Alpenfahrt car. The second works car guided the carburettor castings, cap and oil lines. The front compartment follows the 1973 development car. Period equipment varied. Dimensions, mounting offsets, hose paths and suspension hardpoints are estimates based on the available images. This reconstruction does not represent a measured individual chassis.

## Verification

| Check | Result |
|---|---|
| [Equipment and suspension](service174.csv) | 264 passed across eight day, night and detail combinations. Includes cover controls, axle movement, damage, repair and detail visibility. |
| [Equipment clearances](bounds174.csv) | No intersections in the tested pairs, including the fixed engine and compartment equipment against the body shell. |
| [Cockpit](cockpit174.csv) | All 248 checks passed. |
| [Cabin clearance](fit174.csv) | No triangle crossings in the 29 tested pairs at rest. |
| [Body and rendering](audit174.csv) | 40 configurations × 32 road views. No boundary edges, non-manifold edges or winding conflicts. 4,102–5,009 road triangles and four draw calls. |
| [Glazing](panes174.csv) | All 498 source glass triangles accounted for. Each side has 27 door triangles and 22 fixed quarter-light triangles. Rear and side break tests left the windscreen intact. |
| [Wiper sweep](glazing174.csv) | Both blades stayed on the glass through 129 poses with 49 points per blade. High and very low detail, day and night. |
| [Impact scenarios](impact174.csv) | 22 passed, covering panel movement, lamps, mirrors, bumpers and exhaust. |
| [Tyre clearance](clearance174.csv) | 648 sampled positions without intersections with the shell or tested bay and exterior parts. |
| [Hinge clearance](travel174.csv) | 168 positions across both lids and lighting kits without intersections with the tested lights, bumpers, bay, exhaust or tyres. |
| [Fleet comparison](regression174.csv) | All 53 other cars returned identical audit rows to Build 173. Fourteen retain earlier warnings. |

The checks exercise the game geometry and damage logic. They do not establish real-world crash loads. See the [model code](lugger174.js), [glass and wiper checks](glazing174.js) and [impact checks](impact174.js). See the [equipment and suspension tests](service174.js) and [instrument tests](cockpit174.js) for details.

## Reference photographs and restoration

- [AlpineLAB · 1973 Alpenfahrt restoration](https://www.alpinelab.de/en/post/a110-1800-gr-iv-alpenfahrt-1973-2)
- [Artcurial · 1973 A110 1800 Group 4](https://www.artcurial.com/en/sales/3888/lots/75-a)
- [Artcurial · 1973 factory development car](https://www.artcurial.com/en/sales/4164/lots/37-a)
- [Sport Auto · 1973 engine and suspension](https://www.sportauto.fr/alpine/a110/alpine-a110-1800-gr-4-1973-reine-mere-rallye-wrc-50-ans-396401.html)
- [1972–73 Group 4 specifications](https://www.ultimatecarpage.com/spec/6743/Alpine-A110-1800-Group-4.html)
- [A110 workshop manual · chassis and axles](https://www.loutrel.org/Bibliographie_files/MR_Alpine_Renault_A110.pdf#page=9)
- [AlpineLAB · engine from above](https://silodrome.com/wp-content/uploads/2020/09/Alpine-A110-Rally-AlpineLAB-Engine.jpg)
- [Works car · complete engine bay](https://www.artcurial.com/item-images/FR/873/10646873_Vue%2022.jpg?force_webp=true&w=700)
- [Exhaust and ignition leads](https://www.ultimatecarpage.com/images/gallery/quail2016/Alpine-A110-1800-Group-4-71223.jpg)
- [Carburettors from the left](https://www.artcurial.com/item-images/FR/873/10646873_Vue%2023.jpg?force_webp=true&w=700)
- [Weber cover and fittings](https://www.artcurial.com/item-images/FR/873/10646873_Vue%2024.jpg?force_webp=true&w=700)
- [Development car · rocker cover](https://www.artcurial.com/item-images/FR/854/10714854_Vue%2025.jpg?force_webp=true&w=700)
- [Development car · front compartment](https://www.artcurial.com/item-images/FR/854/10714854_Vue%2031.jpg?force_webp=true&w=700)
- [Fuses and cabling](https://www.artcurial.com/item-images/FR/873/10646873_Vue%2025.jpg?force_webp=true&w=700)
- [Washer tank and identification plates](https://www.artcurial.com/item-images/FR/873/10646873_Vue%2026.jpg?force_webp=true&w=700)
- [Swing axle housings for four dampers](https://cdn.lesanciennes.com/5/4/54b91f25d46b0476988fa1c5c08b37f9.jpg)
- [Chassis and front suspension](https://www.alpine-a110.com/images/alpine/04/amx0016.jpg)
