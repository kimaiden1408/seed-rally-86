# Veloce HR · 1992 Lancia Delta HF Integrale Evoluzione Group A · Build 120

[Exterior](exterior.jpg) · [Cockpit](cockpit.jpg) · [Controls and drivetrain](controls.jpg) · [Night kit](night.jpg) · [Lighting](lighting.jpg) · [Wheels](wheels.jpg) · [Measurements](measurements.json)

![Build 119 above and 120 below, from identical WebGL cameras.](comparison.jpg)

The Veloce keeps number 9 and the game's fictional paint scheme. The revised five-door body has a narrower rear axle section, round wheel openings inside angular flares, a shorter rear quarter window, deeper black mirrors and a steep, body-colour hatch spoiler on two hinge plates. The bonnet has three pairs of vents. The new front panel carries four round headlights, a split vertical grille, round fog lamps, amber indicators and separate cooling openings. The exhaust exits on the left below the bumper.

## Reference fit

![Side elevations with Build 119 on the left and Build 120 on the right.](profile.jpg)

| Body measurement | Reference in mm | High in mm | Very Low in mm |
|---|---:|---:|---:|
| Length | 3,900 | 3,900 | 3,900 |
| Width at front axle | 1,770 | 1,770 | 1,770 |
| Width at rear axle | 1,735 | 1,735 | 1,735 |
| Wheelbase | 2,480 | 2,480 | 2,480 |
| Front overhang | 765 | 765 | 765 |
| Rear overhang | 655 | 655 | 655 |
| Roof height | 1,360 | 1,360 | 1,360 |

The inspector intersects the flare triangles with each axle plane. It measures overhang to the outer bumper surface. The body envelope includes the shell, glass, bumpers, flares and splitter. It excludes the mirrors, antenna, roof hardware, spoiler, exhaust and auxiliary lights. The previous mesh reached 1,364 mm at the roof. The new target uses Abarth's competition specification.

The side view in the 1,280 × 905 rally illustration places the axle centres near columns 198 and 636. The wheelbase sets the scale at about 5.66 mm per horizontal pixel. Relative to the axle midpoint at column 417, the B-pillar and quarter divider are roughly 249 and 878 mm aft. The model places the door shut at 242 mm and the quarter divider near 876 mm. The illustration and production drawing guide proportions. The FIA dimensions and the published competition height take priority where the drawings differ.

| Reference | Use |
|---|---|
| [FIA Historic Database](https://historicdb.fia.com/node/62058) · [A-5448, page 2](https://historicdb.fia.com/sites/default/files/car_attachment/1731518401/homologation_form_number_5448_group_a.pdf#page=2) | Group A homologation, wheelbase, body length, section widths and overhangs |
| [Abarth Classiche, 1992 Group A](https://www.abarth.jp/scorpion/abarth-classiche/26581) · [Front quarter](https://www.abarth.jp/scorpion/wp-content/uploads/2022/04/220401_Abarth_Classiche_01m.jpg) | Height, nose, cooling openings, bonnet, flares and wheels |
| [Dimensioned production drawing](https://i.pinimg.com/736x/8c/16/b5/8c16b5b82e96193fe91e4d4ccef5baef.jpg) · [Rally Graphics four-view illustration](https://le-de.cdn-website.com/53cbef759d90407daa7819774287e55c/dms3rep/multi/opt/01_lancia_sketch_2-1920w.jpg) | Roof, glazing, pillars, doors, hood and hatch proportions |
| [Collecting Cars, Group A Clubman rear view](https://images.collectingcars.com/019963/DSC09089.jpg?q=75&w=1920) | Tail stacks, reversing lights, plate surround, bumper, exhaust and spoiler |
| [Group A dashboard](https://www.gotothegrid.com/storage/ads/Mkq2qrqOz1gqubm3R15lnTg8DLWeR0HM18XoyMdI-800.webp) · [Earlier competition car, tunnel and seats](https://images.ctfassets.net/lym53uuylvg8/3iE558XoA0JCFd8YVga9pl/df96420cd0fc1d2683cee6bba3730a87/Lancia_Delta_Integrale_Group_A_PREVIEW__5_.jpg) | Dashboard panels, trip computer, wheel, lever supports, belts and footwell |

The drawings are public illustrations. No factory surface data or chassis-specific cockpit measurements were available. The curvature, vent depths, spoiler angle and control positions are visual estimates. Competition cars varied by event and preparation. The rear and cabin photographs supplement the 1992 works-car reference.

## Driver and navigator

![Crew hidden for the dashboard comparison. Build 119 above and 120 below.](interior-comparison.jpg)

The driver has three instruments on an alloy panel, a separate gauge at the centre vent, warning lamps and a drilled wheel with a gold hub. Two navigator gauges sit clear of the switch bank above the trip display. The [cutaway](controls.jpg) shows the upright ball lever on its supports, the angled handbrake and the pedal faces. Engine, gearbox, tyre and handling settings are unchanged. The water-ingress check follows the revised exhaust outlet.

All three pedals reach full travel. Minimum simulated clearance across eleven positions is 35 mm at the clutch, 48 mm at the brake and 20 mm at the accelerator. Front wiper blades of 475 and 450 mm sweep 83° and 101° with 2.4–3.0 mm glass clearance. The 360 mm rear blade sweeps 147° with 2.4–2.8 mm clearance. These are measurements of the rendered assembly.

## Lamp circuits and wheels

![Switch states with glare suppressed for pixel sampling.](lighting.jpg)

Dipped beam lights the outer pair. Main beam adds the inner pair. The fog switch also selects the position lights. The red sections above and below the amber lens brighten under braking. The two white reversing lights flank the plate. The pixel test samples 5 × 3 patches with halos disabled, allowing for the shader's small spill from an adjacent red lens. It tests separation and visibility, without measuring physical light output.

![Standard and optional detailed tarmac wheel at the same hub.](wheels.jpg)

Both wheels have twenty spokes, a reinforcing hoop and five fasteners. The optional detailed renderer fits the rim to the selected tyre and uses its own deformation shaders. Its separate tarmac test used a simulated 3 kN per wheel and a 235/40 R17 game setup. Each detailed assembly contains 4,796 rim and 7,232 tyre triangles. Very Low uses the standard wheels.

## Browser checks and cost

| Stock configuration | Exterior | Cabin | Visible triangles | Draws | Geometry bytes |
|---|---:|---:|---:|---:|---:|
| 119 · High | 8,016 | 2,381 | 25,311 | 7 | 2,595,722 |
| 120 · High | 8,013 | 2,450 | 25,073 | 7 | 2,606,967 |
| 120 · Very Low | 7,111 | 1,658 | 19,841 | 6 | 2,262,365 |
| 120 · High with night kit | 8,361 | 2,450 | 25,421 | 7 | 2,651,631 |

Chromium with SwiftShader rendered each car separately with standard wheels. Visible totals include crew and running gear. Counts exclude shadows and transient light effects. Geometry storage includes both crew levels and excludes textures and crease buffers. High draws 238 fewer triangles with the same seven calls and adds 11,245 geometry bytes. Device frame rates remain unmeasured.

Joining the front wheel wells to the sills reduced open boundary edges from 200 to 135. The shell remains open. Tests found no collapsed triangles, non-manifold edges or winding conflicts. The 10,463 authored triangles and seven High draws still exceed the project's older targets of 5,300 triangles and four draws.

All 84 automated tests passed. Browser checks covered all eight Group A models, door detachment and damage recovery, lamp switching, replay, washers and 142 wiper assemblies. Only the Veloce HR changed in the tracked High geometry, boundary and draw counts across all 54 cars.

### Reproduce

Run `npm run verify` and then `npm start`. Use a second terminal at the repository root with Playwright and Chromium available. Set `CHROMIUM_PATH` to use a separate browser binary.

```sh
mkdir -p out
GALLERY_DIR=out/body REPORT=out/body.json node tools/models.cjs --software --render --group-a --car=veloce_hr --bodywork
GALLERY_DIR=out/cabin node tools/models.cjs --software --render --group-a --car=veloce_hr --cabin
GALLERY_DIR=out/controls node tools/models.cjs --software --render --group-a --car=veloce_hr --drivetrain
GALLERY_DIR=out/night node tools/models.cjs --software --render --group-a --car=veloce_hr --bodywork --night
LEVEL=vlow REPORT=out/low.json node tools/models.cjs --software --render --group-a --car=veloce_hr --bodywork
REPORT=out/damage.json node tools/models.cjs --software --damage --car=veloce_hr
DELTA_LIGHTS=out/lighting.jpg DELTA_WHEELS=out/wheels.jpg REPORT=out/motion.json node tools/motion.cjs --software
LEVEL=vlow DELTA_LIGHTS=out/low-lights.jpg REPORT=out/low-motion.json node tools/motion.cjs --software
REPORT=out/group-a.json node tools/models.cjs --software --render --group-a
REPORT=out/fleet.json node tools/models.cjs --software --render
```
