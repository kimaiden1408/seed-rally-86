# Hiryu 18T · Mazda 323 / Familia GT-R BG8Z · Build 127

[Eight views](exterior.jpg) · [Front and rear](elevations.jpg) · [Night kit](night.jpg) · [Day lighting](lighting.jpg) · [Night lighting](night-lighting.jpg) · [Wheels](wheels.jpg) · [Cockpit](cockpit.jpg) · [Controls](controls.jpg) · [Measurements](measurements.json)

![Hiryu 18T side, front and rear quarters. Build 126 on the left and Build 127 on the right.](comparison.jpg)

The Hiryu keeps number 16. Its three-door body follows the 1992 BG8Z with the single roof spoiler shown on the original Group A paperwork. The white body, blue bumper covers and mirrors, yellow quarter panels and six-window wheels draw on a photographed rally car. The paint, registration and number panel are adapted for the game.

## Body measurements

All dimensions are in millimetres. Width is measured across the body, excluding mirrors. The axle widths below are across the outer arch lips, separate from wheel track. Roof height excludes the antenna and spoiler.

| Dimension | Reference | Build 126 High | Build 127 High | Build 127 Very Low |
|---|---:|---:|---:|---:|
| Overall length | 4,080 | 4,075 | 4,080 | 4,080 |
| Overall width | 1,695 | 1,690 | 1,695 | 1,695 |
| Roof height | 1,390 | 1,388 | 1,390 | 1,390 |
| Wheelbase | 2,450 | 2,450 | 2,450 | 2,450 |
| Front overhang | 865 | 846 | 865 | 865 |
| Rear overhang | 765 | 779 | 765 | 765 |
| Body width at front axle | 1,690 | — | 1,690 | 1,690 |
| Body width at rear axle | 1,695 | — | 1,695 | 1,695 |

[Mazda’s FIA A-5473 form](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5473_group_a.pdf#page=2) gives the Group A dimensions on page 2. Pages 1 and 19 show the end profiles and short upper spoiler. The homologation took effect on 1 January 1993. The [Japanese catalogue](https://toyota.jp/ucar/catalog/brand-MAZDA/car-FAMILIA/199306/2501268/) gives the 1,390 mm roof height. Its 4,075 × 1,690 mm road-car dimensions differ slightly from the FIA measurements. [J’s Garage](https://j-garage.com/mazda/familia.html) dates the introduction to April 1992.

The [four-view drawing](https://autoautomobiles.narod.ru/autoautomobiles/mazda/mazda-323-gtr-1992.gif) shows the wheel centres about 514 pixels apart. The 2,450 mm wheelbase gives a scale of about 4.77 mm per pixel. The model places the door edges 715 mm ahead of and 549 mm behind the axle midpoint. The handle sits 338 mm behind that midpoint. The side glass follows the slanted centre pillar and the taper of the fixed quarter window. The drawing supplies proportions. It has no documented factory tolerances.

## Photographic references

| Source | Details used |
|---|---|
| [Competition car, front quarter](https://www.racedandrallied.com/sites/default/files/styles/large/public/classified-images/1715964536/15062011167.jpg.webp?itok=kY7bTlV-) | Blue bumper covers, side graphics, wheel openings, shallow bonnet vents and the lower intake pattern |
| [GT-R front](https://espirituracer.com/archivos/2022/12/mazda-323-gt-1.webp) | Rounded inboard headlight edges, clear dividers, amber returns, twin grille and recessed round fog lamps |
| [Rear quarter](https://images.collectingcars.com/063499/0A6A9431.jpg?auto=format%2Ccompress&cs=srgb&fit=clip&q=85&w=2000) | Door handle, side guard, left fuel flap and hatch. This example carries an extra spoiler across the glass. The model uses the FIA roof lip only. |
| [Rear light close-up](https://images.collectingcars.com/063499/0A6A9421.jpg?auto=format%2Ccompress&cs=srgb&fit=clip&q=85&w=2000) | Curved clear strip, red upper cell, lower reflector, central garnish, plate recess and right-hand exhaust outlet |
| [Left-hand-drive cockpit](https://www.auctomobile.com/data/media/foto/large/162.jpg) | Dark dashboard, paired instruments, split centre vent, hazard switch, drilled steering wheel with red marker and slim silver-capped gear lever |
| [RS Watanabe fitment guide, BG8Z GT-R row](https://www.rs-watanabe.co.jp/wp-content/uploads/2022/12/1a91c78c9bfbc2cabaf1fde5bc0d6c24.pdf#page=23) | Five fasteners on a 114.3 mm bolt circle. Both wheel settings share the six-arm layout. |

The rally cockpit combines these references with the game’s left-hand drive, auxiliary instruments, navigation equipment, handbrake and six-speed setup. The FIA dashboard photograph shows right-hand drive. The cockpit photograph shows a modified car. The instrument functions and transmission remain those of the game. Surface curvature, lens depth, spoiler section, wheel profiles, control reach and the detachable night kit are visual estimates. No production surface data or dimensioned works cockpit drawing was available.

## Browser checks

| Model and preset | Exterior triangles | Cabin triangles | Visible triangles | Draw calls | Geometry bytes |
|---|---:|---:|---:|---:|---:|
| 126 High | 8,527 | 2,275 | 24,872 | 7 | 2,606,927 |
| 127 High | 8,952 | 2,385 | 25,691 | 7 | 2,720,303 |
| 127 Very Low | 7,907 | 1,376 | 20,154 | 6 | 2,301,863 |
| 127 High with night kit | 9,300 | 2,385 | 26,039 | 7 | 2,764,967 |

Visible counts include crew and running gear. The table excludes shadows, separate lamp faces and glow. With daytime lamp faces and glow enabled, High draws 25,879 triangles in nine calls and Very Low draws 20,334 in eight. Both keep the previous call count. The four night lamps sit forward of all three bonnet vents and follow main beam. The two bumper lamps follow the fog switch.

The clear strip uses a curved inner shoulder and a separate reverse circuit. The curved red glass spans several facets, but only two red bulbs and one reversing bulb per side produce glow. The unlit outboard section and lower reflectors stay at their baseline brightness during braking. Tests sample each side of the rendered car with glow hidden.

The combined shell and glazing have 77 open boundary edges on High, down from 225, and 78 on Very Low. Neither mesh is watertight. The checks found no non-manifold shell edges, winding conflicts or collapsed triangles. Both settings exceed the original 5,300-triangle body and cabin target and four-call rendering target. These are software WebGL measurements. Phone frame times remain unmeasured.

The three rubber blades measure 475 and 450 mm at the front and 360 mm at the rear in the simulation. Their sweeps are 86°, 103° and 147°. The tests check blade clearance, wet glass, washer operation and return to park. The three pedals complete their full strokes. Damage tests exercise an oblique impact and the front left door.

All 98 automated tests and all 54 model checks passed. The 53 other fleet reports match Build 126. The Group A comparison also matched every other car. Both quality settings passed the motion checks across 142 wiper assemblies. The Hiryu’s measured blade gaps ranged from 2.4 to 3.5 mm.

### Reproduce

Run `npm run verify` and `npm start` at the repository root. With Playwright and Chromium available, run these commands in another terminal.

```sh
mkdir -p out
GALLERY_DIR=out/day REPORT=out/group-a.json node tools/models.cjs --software --render --group-a --bodywork
LEVEL=vlow REPORT=out/low.json node tools/models.cjs --software --render --group-a --bodywork --car=hiryu_18t
GALLERY_DIR=out/night REPORT=out/night.json node tools/models.cjs --software --render --group-a --bodywork --night --car=hiryu_18t
GALLERY_DIR=out/cabin node tools/models.cjs --software --render --group-a --cabin --car=hiryu_18t
GALLERY_DIR=out/controls node tools/models.cjs --software --render --group-a --drivetrain --car=hiryu_18t
REPORT=out/damage.json node tools/models.cjs --software --damage --car=hiryu_18t
BG_LIGHTS=out/lighting.jpg BG_BAR=out/night-lighting.jpg BG_WHEELS=out/wheels.jpg REPORT=out/motion.json node tools/motion.cjs --software
LEVEL=vlow BG_LIGHTS=out/low-lights.jpg BG_BAR=out/low-night.jpg REPORT=out/low-motion.json node tools/motion.cjs --software
REPORT=out/fleet.json node tools/models.cjs --software --render
```
