# Bastion RS · 1993 Ford Escort RS Cosworth Group A · Build 124

[Eight exterior views](exterior.jpg) · [Front and rear](elevations.jpg) · [Night kit](night.jpg) · [Lamp switches](lighting.jpg) · [Wheels](wheels.jpg) · [Cockpit](cockpit.jpg) · [Controls](controls.jpg) · [Measurements](measurements.json)

![Build 123 at left and Build 124 at right, rendered in WebGL with the same cameras and lighting](comparison.jpg)

The number 13 Bastion keeps its game livery. The front follows the daylight configuration of K748 GOO on Rally Portugal in 1993. At each corner, a clear sidelight wraps around the wing beside a round headlamp. A blue cover fills the inner opening. The amber indicators sit in the bumper alongside the brake ducts. The game’s fog switch exposes the inner lights. The separate night kit adds four driving lamps.

The revised hatch carries a broad upper wing attached at the rear pillars, a single sloping central brace and a lower lip that blends into the tailgate. A clear reversing light and an amber indicator sit above two red sections with a passive reflector between them. The single left exhaust now aligns with the rear bumper opening.

## Dimensions and reference choices

| Dimension in mm | Reference | High | Very Low |
|---|---:|---:|---:|
| Length with spoiler extended | 4,211 | 4,211 | 4,211 |
| Front axle body width | 1,735 | 1,735 | 1,735 |
| Rear axle body width | 1,742 | 1,742 | 1,742 |
| Wheelbase | 2,551 | 2,551 | 2,551 |
| Front overhang | 807 | 807 | 807 |
| Rear overhang | 853 | 853 | 853 |
| Roof height, project reference | 1,405 | 1,405 | 1,405 |

[Ford FIA A-5466, page 2](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5466_group_a.pdf#page=2) gives the first six dimensions. [Supplement 20A](https://historicdb.fia.com/sites/default/files/car_attachment/1601050201/homologation_form_number_5466_group_n.pdf#page=34) specifies the extended front spoiler for overall length. The inspector intersects the built arches at both axle planes and measures the body envelope with the splitter. It excludes mirrors, wipers, roof hatches and the exhaust. The roof datum comes from the [existing production reference](../round116/sources.json).

The shared car specification now uses 2,551 mm for wheelbase and 1,742 mm for width, changes of −1 mm and +4 mm. These dimensions also feed the simulation. Mass, engine output, gear ratios, differential settings and aerodynamic coefficients retain their earlier values.

| Visual source | How it informed the model |
|---|---|
| [Rally elevations](https://getoutlines.com/blueprints/car/ford/ford_escort_rs_cosworth.jpg) and [Black Art Graphics production drawing](https://www.blackartgraphics.com/products/1992-1996-escort-rs-cosworth) | Align each side elevation on its axle centres and scale to the FIA wheelbase. Check the bonnet line, three-door glass, arch shoulders, hatch rake and two wing levels. |
| [AutoSport Portugal, Delecour in 1993](https://images.autosport.pt/2023/01/delecour-portugal-1993-wrc.jpg) | Daytime lamps and covers, bonnet louvres, grille, bumper openings, splitter, white vented wheels and roof vents. |
| [British Motor Museum, 1993 Escort](https://www.britishmotormuseum.co.uk/online-collections/details-page?row_id=155764570177) | Auxiliary lamp installation and the relationship between the pod and bonnet. |
| [Invelt Collection, 1993 Group A Escort](https://www.inveltcollection.com/ford-escort-rs-cosworth-gr-a/p-58/) · [side](https://www.inveltcollection.com/UserFiles/Product/Image/1648648927DSC03117.jpg?v=1794994172) · [rear](https://www.inveltcollection.com/UserFiles/Product/Image/1648648928DSC03262.jpg?v=1794994172) · [rear quarter](https://www.inveltcollection.com/UserFiles/Product/Image/1648648928DSC03263.jpg?v=1794994173) · [interior](https://www.inveltcollection.com/UserFiles/Product/Image/1648648925DSC03107.jpg?v=1794994169) | Check quarter-window taper, upper wing supports, lower hatch pressing, tail lamps, plate recess, exhaust position and cockpit layout against the restored K200 FMC. |

The side photograph shows approximately 605 pixels between wheel centres. At 2,551 mm that gives about 4.2 mm per pixel near the car’s centre plane. The trailing edge of the door sits roughly 120 pixels behind the axle midpoint. The model uses 511 mm. Perspective, suspension height and differences between event cars limit the precision of this method.

The cockpit has a perforated three-spoke wheel, a top row of switches, three heater controls, two fuse banks, a cut-off switch and a lower handbrake grip. The working analogue gauges and navigator display retain the game’s live instrumentation. The lamp switching, wheel vent count, cockpit dimensions and surface contours are visual approximations. The available drawings and photographs cover several cars and configurations.

## Browser checks

| Standard wheels | Exterior triangles | Cabin triangles | Visible triangles | Draw calls | Geometry bytes |
|---|---:|---:|---:|---:|---:|
| Build 123 High | 8,417 | 2,413 | 25,317 | 7 | 2,646,464 |
| Build 124 High | 9,378 | 2,513 | 26,560 | 7 | 2,813,966 |
| Build 124 Very Low | 8,190 | 1,488 | 20,524 | 6 | 2,388,775 |
| Build 124 High with night kit | 9,698 | 2,513 | 26,880 | 7 | 2,854,766 |

The table includes crew and running gear and excludes lamp faces, glow and shadows. With the day car’s lamp faces and glow enabled, High draws 26,706 triangles in nine calls and Very Low draws 20,670 in eight. Both draw counts are unchanged. The optional detailed wheel was checked separately with the game’s 235/40 R17 tarmac setup at 3 kN per wheel.

High adds 1,243 visible triangles before lamp effects. The shell and glass have 68 open boundary edges, down from 244. Very Low has 70. Both remain open. No collapsed triangles, winding conflicts or non-manifold shell edges were detected. The car still exceeds the original 5,300 authored triangle and four draw call budgets. These are Chromium software WebGL measurements. Physical phone frame rates were not measured.

The automated suite passed 91 tests. All 54 cars passed the WebGL model check. All seven other Group A reports matched Build 123. The lighting checks sampled both sides in dipped, main, fog, tail, brake and reverse states. Wiper tests covered 142 assemblies on 54 vehicles at both presets. The Bastion also passed the front-left door detachment and deformation recovery checks.

### Reproduce

Run `npm run verify` and `npm start` in the repository. With Playwright and Chromium available, use a second terminal for the model checks.

```sh
mkdir -p out
REPORT=out/group-a.json node tools/models.cjs --software --render --group-a --bodywork
LEVEL=vlow REPORT=out/low.json node tools/models.cjs --software --render --group-a --bodywork --car=bastion_rs
GALLERY_DIR=out/night node tools/models.cjs --software --render --group-a --bodywork --night --car=bastion_rs
GALLERY_DIR=out/cabin node tools/models.cjs --software --render --group-a --cabin --car=bastion_rs
GALLERY_DIR=out/controls node tools/models.cjs --software --render --group-a --drivetrain --car=bastion_rs
REPORT=out/damage.json node tools/models.cjs --software --damage --car=bastion_rs
RS_LIGHTS=out/lighting.jpg RS_WHEELS=out/wheels.jpg REPORT=out/motion.json node tools/motion.cjs --software
LEVEL=vlow RS_LIGHTS=out/low-lights.jpg REPORT=out/low-motion.json node tools/motion.cjs --software
REPORT=out/fleet.json node tools/models.cjs --software --render
```
