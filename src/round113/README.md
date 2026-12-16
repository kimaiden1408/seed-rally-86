# Seed Rally 86 · Group A · Build 113

Select a car under its existing game name. Open **Looks → Interior** for **Shifter**, **Pedals**, **Engine bay**, **Intake**, **Exhaust** or **Tailpipe**. Drag either isolated assembly to rotate it. Pinch or scroll to zoom.

[![All eight cars with front, side and rear views](A.jpg)](A.jpg)

[Cars with rally lamps](night.jpg) · [Gear options and photographic references](sources.json) · [Dimensions, clearances and geometry counts](measurements.json) · [Build 112 comparison](../round112/group-a.md)

## Individual inspection sheets

Open a car name to see its six exterior views, fascia close-ups, cockpit, seats, drivetrain, controls, intake and exhaust. Exterior counts include wheels, trim and glass. Visible counts include the full crew, cabin and running gear at close range. The last column is the change in visible triangles from Build 112.

| No. | Reference and sheet | Game name | Gearbox | High exterior | Very Low exterior | High visible | Change |
|---:|---|---|---|---:|---:|---:|---:|
| 9 | [Lancia Delta HF Integrale Evoluzione](veloce_hr.jpg) | Veloce HR | 6-speed H | 6,953 | 6,423 | 24,206 | +1,226 |
| 10 | [Toyota Celica GT-Four ST185](sentai_gt4.jpg) | Sentai GT4 | 6-speed H | 7,731 | 7,137 | 24,343 | -527 |
| 11 | [Subaru Impreza 555](acrobat_2t.jpg) | Acrobat 2T | 6-speed H | 7,612 | 6,994 | 24,685 | -2,350 |
| 12 | [Mitsubishi Lancer Evolution V](katana_evo.jpg) | Katana Evo | 6-speed sequential | 7,465 | 6,981 | 24,422 | -1,783 |
| 13 | [Ford Escort RS Cosworth](bastion_rs.jpg) | Bastion RS | 7-speed H | 7,145 | 6,509 | 24,051 | -537 |
| 14 | [BMW M3 E30](kaiser_3r.jpg) | Kaiser 3R | 5-speed dogleg | 6,997 | 6,467 | 23,562 | +1,131 |
| 15 | [Nissan Pulsar GTI-R](ronin_tx.jpg) | Ronin TX | 6-speed H | 6,986 | 6,372 | 23,777 | -13 |
| 16 | [Mazda 323 GT-R](hiryu_18t.jpg) | Hiryu 18T | 6-speed H | 6,893 | 6,277 | 23,232 | -728 |

## How the cars differ

- **Delta** has squared arch extensions, unequal round headlamps, a raised bonnet section, an offset tachometer and a transverse turbo four.
- **Celica** uses lidded pop-ups in daylight and raised buckets in the night build, with a water-cooled charge core above the engine.
- **Impreza** has a scoop, paired bonnet vents, round bumper lamps and two opposed banks feeding a common turbo. The gearbox sits behind the boxer.
- **Lancer** uses a vented bonnet, large corner lamp openings, a high rear wing and a tall sequential lever.
- **Escort** has two wing levels, a longitudinal turbo four, a separate front drive shaft and a four-plane seven-speed gate.
- **M3** has paired kidney grilles, four round headlamps, a dogleg first gear, individual throttles, rear drive and paired exhaust tips. The 40/8 axle set allowed the car to upshift before losing speed in the flat-stage test.
- **Pulsar** uses a raised scoop above a top-mounted charge cooler, bonnet vents and a compact six-speed transaxle.
- **323** has three bonnet openings, round recessed driving lamps and a transverse turbo four with a front-mounted cooler.

The new parts use the existing body, glass, trim, cabin and crew materials. Gear teeth determine the simulation ratios. The mechanical model shows external cases, differentials, shafts, collectors and hoses. Gear internals are not simulated as separate rotating meshes. The workshop builds its extra 2,772–4,262 triangles per car on first inspection and reuses them. Closing the view hides those details. The car's disposal path releases the buffers.

## Browser measurements

These are sums of eight separate stock cars in Chromium using SwiftShader. The test compares each measured WebGL pass against the factory's visible mesh count. It excludes the inspection mesh and optional lighting overlays. Geometry memory counts unique attribute and index buffers across both crew meshes, including the inactive one. The numbers exclude textures, CPU objects and stage scenery.

| Mode | Exterior triangles, 112 → 113 | All visible triangles, 112 → 113 | Geometry bytes, 112 → 113 | Calls per car |
|---|---:|---:|---:|---:|
| High, day | 73,525 → 57,782 | 195,859 → 192,278 | 20,774,538 → 19,408,841 | 9 |
| Very Low, day | 62,177 → 53,160 | 159,657 → 151,830 | 18,367,722 → 16,975,556 | 8 |
| High, night | 73,525 → 60,474 | 195,859 → 194,970 | 20,774,538 → 19,754,657 | 9 |

High exterior triangle count fell 21.4% and total geometry memory fell 6.6%. The Delta and M3 each use more visible triangles at close range. The new instruments, crew controls and drivetrain account for those increases. Draw-call counts stayed constant. The cabin uses normalized integer normals, colours and roughness where each value fits. Positions, animated weights and dial coordinates retain their original precision.

## Evidence and limits

- The eight models passed the lamp, gauge, axle, pedal travel, joint binding, exhaust outlet and cutaway checks. Minimum sampled clearance from the pedals to the firewall was 20 mm. All engines have four inlet runners and four exhaust primaries.
- The measured length and width of each model are within 3 mm of the game's target. That is an internal consistency check. The targets, profiles, dashboard, lever coordinates and piping do not constitute a surveyed replica of any one chassis.
- The technical links record which gearbox options were used. Several competition ratios were available per car. The Delta and Pulsar retain estimated final drives. The Impreza reverse ratio uses the listed tooth counts where the printed ratio conflicts. Differential preloads, ramps, control travel, pipe diameters and hidden routing remain estimates. Photos include restored and production variants, especially for the Mazda and Lancer.
- The shell and glass sets have 175–243 open edges on High. They include separate glass and wheel openings. No collapsed triangles, non-manifold edges, conflicting winding or untagged triangles were reported in the Group A review. The original 5,300 authored-triangle and four-call budgets are still exceeded. Hardware frame rates on mobile devices remain unmeasured.

## Reproduce the checks

Follow the [browser setup](../round112/README.md#reproducing-the-review). From the repository root, run the following with the local server available.

```sh
npm run verify
GALLERY_DIR=review/day REPORT=day.json node tools/models.cjs --group-a --render --software
LEVEL=vlow REPORT=low.json node tools/models.cjs --group-a --render --software
GALLERY_DIR=review/night REPORT=night.json node tools/models.cjs --group-a --night --render --software
node tools/compare-models.cjs high day.json
node tools/compare-models.cjs low low.json
node tools/compare-models.cjs night night.json
for view in bodywork cabin drivetrain plumbing; do
  GALLERY_DIR=review/$view node tools/models.cjs --group-a --"$view" --render --software
done
```

Omit the class and detail flags to check all 54 cars. The review sheets combine the four detail renders per car. The simulation test launches, shifts and brakes all eight cars in each of Group A and Group B with a fixed 240 Hz step.
