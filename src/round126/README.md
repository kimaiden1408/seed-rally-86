# Ronin TX · 1991 Nissan Pulsar / Sunny GTI-R Group A · Build 126

[Eight views](exterior.jpg) · [Front and rear](elevations.jpg) · [Night kit](night.jpg) · [Day lighting](lighting.jpg) · [Night lighting](night-lighting.jpg) · [Wheels](wheels.jpg) · [Cockpit](cockpit.jpg) · [Controls](controls.jpg) · [Measurements](measurements.json)

![Side, front quarter and rear quarter. Build 125 on the left and Build 126 on the right.](comparison.jpg)

The Ronin keeps number 15. The three-door shell follows Nissan’s RNN14 with the colour divisions, white wheels and equipment of the J2 NME rally car. The short red wing sits on two shaped feet above the inclined hatch. A painted tailgate and recessed yellow plate separate the two rear clusters. Their lower red lenses wrap around the corners. The upper row has a clear reversing lens inboard and an amber lens outboard. Two tow eyes and a single right-hand exhaust finish the rear bumper.

Four slatted openings rise from the bonnet above the top-mounted intercooler. Two staggered banks of extractors sit on each side. Clear corner lenses wrap past the front wings. In daylight, the fog switch controls the lamps behind the outer bumper mesh. The night kit puts four main-beam lamps and two lower fog lamps on a removable rail. The amber inserts stay passive.

## Dimensions

| Measurement in mm | Reference | Build 125 High | Build 126 High | Build 126 Very Low |
|---|---:|---:|---:|---:|
| Bumper to bumper | 3,975 | 3,975 | 3,975 | 3,975 |
| Overall body width | 1,695 | 1,690 | 1,695 | 1,695 |
| Roof height | 1,400 | 1,398 | 1,400 | 1,400 |
| Wheelbase | 2,430 | 2,430 | 2,430 | 2,430 |
| Front overhang | 815 | 823 | 815 | 815 |
| Rear overhang | 730 | 722 | 730 | 730 |
| Width at front axle | 1,695 | — | 1,695 | 1,695 |
| Width at rear axle | 1,695 | — | 1,695 | 1,695 |

[Nissan’s FIA homologation A-5427, page 2](https://historicdb.fia.com/sites/default/files/car_attachment/1731513601/homologation_form_number_5427_group_a.pdf#page=2) gives the length, wheelbase, both axle widths and overhangs. The renderer test intersects the arch faces with each axle plane and measures between wheel centres and bumpers. The dimensions exclude the mirrors, exhaust tip and additional lighting. The baseline overhangs use the previous end sections plus the 90 mm bumper allowance.

[Nissan Heritage Collection 519](https://www.nissan-global.com/EN/HERITAGE_COLLECTION/519_pulsar_gti-r.html) gives the 1,400 mm height used here. That 1992 car is listed at 1,690 mm wide. For the 1991 car the model uses 1,695 mm from the competition form. This increases the width in the shared car specification by 5 mm. The 1991 Type A six-speed option under article 603 matches the existing gears, including reverse. Gear ratios, mass, torque, suspension settings and aero coefficients remain unchanged.

## Drawings and photographs

| Reference | How it was used |
|---|---|
| [N14 dimension sheet and elevations](https://i.ebayimg.com/images/g/7KYAAOSwIYJeQsM3/s-l1200.jpg) · [Mechanical cutaway](https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/9571d38d-93a0-4e55-b48a-2075a5e83a13/art-mg-nissanpulsarsunnygtir14.jpg?format=2500w) | Check roof and sill lines, short rear overhang, quarter window, bonnet and intercooler layout. |
| [Invelt Collection J2 NME](https://www.inveltcollection.com/nissan-sunny-gti-r-gr-a-j2-nme/p-101/) · [Side](https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1709629712DSC06013.jpg) | Scale the photograph between the two hubs and place door seams, handle, rear pillar, filler, wing, colour boundaries and eight-spoke wheels. |
| [Front](https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1709629700DSC05710.jpg) · [Front quarter](https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1709629712DSC06019.jpg) | Shape the lamp corners, grille pair, bumper openings, mesh, scoop, extractor banks and two-level lamp rail. |
| [Rear quarter](https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1709629711DSC06008.jpg) | Fit the wing feet, rear screen, wraparound lenses, plate, tow eyes and outlet. |
| [Cockpit](https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1709629703DSC05735.jpg) · [Instruments](https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1709629707DSC05755.jpg) | Place the drilled wheel with a yellow centre mark, tachometer, twin centre instruments, switch panel, cut-off, navigation computer, tall alloy lever, handbrake and hanging pedals. |

At the inspected scale the wheel centres span about 656 pixels, or about 3.70 mm per pixel. The leading and trailing door seams are roughly 205 and 140 pixels either side of the axle midpoint. The model places them 758 mm ahead and 522 mm behind it. Perspective, lens distortion and ride height limit the accuracy of that estimate.

These references include a road-car drawing and a preserved competition car. No factory surface model or complete competition body tooling drawings were available. Curvatures, lamp outlines, wing section, wheel details and control positions are estimates. The paint layout is adapted for the game, with a fictional registration and no sponsor graphics. The lamp bar has exposed lenses for night driving.

## Browser checks

| Model and preset | Exterior triangles | Cabin triangles | Visible triangles | Draw calls | Geometry bytes |
|---|---:|---:|---:|---:|---:|
| 125 High | 8,053 | 2,203 | 24,836 | 7 | 2,563,518 |
| 126 High | 8,830 | 2,365 | 25,455 | 7 | 2,676,006 |
| 126 Very Low | 7,636 | 1,390 | 19,760 | 6 | 2,265,783 |
| 126 High with night kit | 9,458 | 2,365 | 26,083 | 7 | 2,757,630 |

Visible counts include the crew and running gear. The table excludes shadows, glow and separate lamp faces. With daytime lamp faces and glow enabled, High draws 25,587 triangles in nine calls and Very Low draws 19,892 in eight. Compared with Build 125 these are increases of 703 and 800 triangles at the same draw counts. The optional detailed wheels were tested separately with 205/50 R16 tarmac tyres and 3 kN per wheel.

On High, the shell and glazing have 76 open boundary edges, down from 217. Very Low has 78. The shell remains open at both settings. Checks found no collapsed triangles, winding conflicts or non-manifold shell edges. The combined body and cabin exceed the original 5,300-triangle budget and rendering exceeds the original four-call budget. These are Chromium software WebGL measurements. Frame rates on physical phones have not been measured.

All 96 automated tests and 54 WebGL model checks passed. The other 53 car reports match Build 125. Tests cover axle widths, overhangs, lamp coverage, switch states, pedal travel, driver contact, front-left door damage and deformation recovery. The wiper checks exercised 142 assemblies on 54 vehicles at each quality preset, including the Ronin’s two front blades and rear blade.

Day and night tests sample both sides of the car with glow disabled. The upper four auxiliary lamps light with main beam and the lower two respond to the fog switch. The brake test samples the centres of two red sections and the amber section. The renderer feeds 8% of tail intensity into adjacent passive optics. The test checks that the amber section stays within the existing spill tolerance and that the clear lens responds separately in reverse.

### Reproduce

Run `npm run verify` and `npm start` at the repository root. With Playwright and Chromium available, run these commands in another terminal.

```sh
mkdir -p out
GALLERY_DIR=out/day REPORT=out/group-a.json node tools/models.cjs --software --render --group-a --bodywork
LEVEL=vlow REPORT=out/low.json node tools/models.cjs --software --render --group-a --bodywork --car=ronin_tx
GALLERY_DIR=out/night REPORT=out/night.json node tools/models.cjs --software --render --group-a --bodywork --night --car=ronin_tx
GALLERY_DIR=out/cabin node tools/models.cjs --software --render --group-a --cabin --car=ronin_tx
GALLERY_DIR=out/controls node tools/models.cjs --software --render --group-a --drivetrain --car=ronin_tx
REPORT=out/damage.json node tools/models.cjs --software --damage --car=ronin_tx
N14_LIGHTS=out/lighting.jpg N14_BAR=out/night-lighting.jpg N14_WHEELS=out/wheels.jpg REPORT=out/motion.json node tools/motion.cjs --software
LEVEL=vlow N14_LIGHTS=out/low-lights.jpg N14_BAR=out/low-night.jpg REPORT=out/low-motion.json node tools/motion.cjs --software
REPORT=out/fleet.json node tools/models.cjs --software --render
```
