# Group A · Starting point for cars 09–16

[Full fleet review](README.md) · [Per-car measurements](fleet.json) · [Existing reference list](../round106/reference.json)

[![The eight Group A game models in front-quarter, side and rear-quarter views](A.jpg)](A.jpg)

Start with **09 Veloce HR** for the first complete pass. Use **11 Acrobat 2T** to test the most demanding Group A mesh. It has 27,035 visible triangles at close range and 374 shell boundary edges, the highest count in the fleet. These are the existing game cars. The links below are working references from the project. Confirm the season, competition variant and event equipment before taking dimensions from photos.

## Stock models

Wheelbases come from the game. High and Very Low include body, wheels, trim and glass. The visible total adds the cockpit, full crew and running gear on High. The last column counts raw shell and glazing edges that meet only one triangle.

| Entry | Game ID | Working reference | Wheelbase mm | High | Very Low | Visible | Edges |
|---|---|---|---:|---:|---:|---:|---:|
| 09 · Veloce HR | `veloce_hr` | [Lancia Delta HF Integrale Evoluzione](https://www.stellantisheritage.com/it-it/heritage/storie/lancia-delta-hf-safari) | 2,480 | 7,804 | 6,574 | 22,980 | 289 |
| 10 · Sentai GT4 | `sentai_gt4` | [Toyota Celica GT-Four ST185](https://mag.toyota.co.uk/tales-from-the-trophy-cabinet-toyotas-top-14-rally-cars/) | 2,525 | 9,906 | 8,450 | 24,870 | 354 |
| 11 · Acrobat 2T | `acrobat_2t` | [Subaru Impreza 555](https://impreza555.nl/specs.htm) | 2,520 | 10,949 | 9,353 | 27,035 | 374 |
| 12 · Katana Evo | `katana_evo` | [Mitsubishi Lancer Evolution V](https://www.mitsubishi-motors.com/en/company/history/car/?carhub_generation=CC) | 2,510 | 10,653 | 8,765 | 26,205 | 336 |
| 13 · Bastion RS | `bastion_rs` | [Ford Escort RS Cosworth](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5466_group_a.pdf#page=1) | 2,550 | 9,146 | 7,722 | 24,588 | 370 |
| 14 · Kaiser 3R | `kaiser_3r` | [BMW M3 E30](https://tech-racingcars.wikidot.com/bmw-e30-m3) | 2,565 | 8,059 | 6,917 | 22,431 | 350 |
| 15 · Ronin TX | `ronin_tx` | [Nissan Pulsar GTI-R](https://www.nissan-global.com/EN/HERITAGE_COLLECTION/pulsargti-r2.html) | 2,430 | 8,602 | 7,284 | 23,790 | 298 |
| 16 · Hiryu 18T | `hiryu_18t` | [Mazda 323 GT-R](https://tech-racingcars.wikidot.com/mazda-323-bg8-gtr) | 2,450 | 8,406 | 7,112 | 23,960 | 342 |

## First checks by car

| Model | What to compare |
|---|---|
| Veloce HR | Check the five-door glass outline, square arches, four headlamps and roof spoiler mounts. |
| Sentai GT4 | Confirm the pop-up lamp positions and bonnet duct layout. Check the fastback profile and rear spoiler. |
| Acrobat 2T | Check the four-door roofline, scoop, tail-lamp curvature and wing. Inspect the engine bay around the flat four. |
| Katana Evo | Confirm the evolution and event specification. Check the nose openings, front flares and rear wing supports. |
| Bastion RS | Resolve the upper and lower spoiler supports, rear quarter windows, flares and bonnet vents. |
| Kaiser 3R | Check the C-pillars, raised boot, box flares, kidney grille and individual throttle layout. |
| Ronin TX | Check the three-door outline, bonnet intercooler inlet, rear quarter glass and hatch spoiler. |
| Hiryu 18T | Check the hatch profile, bumper openings, fender width and lamp outlines against the exact competition version. |

## Shared issues to resolve

- Seven entries use the same six forward ratios of 3.08, 2.15, 1.66, 1.32, 1.08 and 0.90. Their final drives vary. The Kaiser uses five gears. Verify gearbox type, ratio sets, gate, differential layout and control pivots before revising the physics or animations.
- All eight have the same installed lamps in their day and night builds. Inspect the auxiliary lamps, brackets and bonnet clearance appropriate to each event.
- The eight cars contain 8,380 High daytime triangles without individual part ranges. Register the bay fittings during replacement so later damage, material and topology checks can identify them.
- Each car uses nine close-view calls on High and eight on Very Low. Retain a measurement after each change. For hidden detail, use the workshop inspection views where possible.

## Where to work

The live builders are in [index.html](../../index.html). Earlier round folders contain review material and historical snapshots.

| Area | Source symbols | Verification |
|---|---|---|
| Dimensions and physics | `CARS_A`, `GA_PHYSICS_CONFIG` | Record axle centres, track, engine orientation, ratios and differential data for the chosen spec. |
| Shell and panels | `GA_ARCH`, `gaCar`, `GA_CARS` | Check front, rear, plan, both sides and quarter views. Test panel movement and wheel clearance. |
| Lamps, grilles and paint | `coach106`, `lkDesign`, `f2Lamp` | Check the final fitted car, including night equipment and custom looks. |
| Cabin and controls | `RallyCarKit.buildRig`, `CrewAnim` | Inspect eye position, pedals, lever, handbrake, seats and driver reach. |
| Engine and plumbing | `bay36Engine`, `ex36Pipe`, `MechParts` | Trace intake, charge cooling, exhaust, shafts and differentials through the installed bay and underfloor. |

Keep the Group B data in `GB107`, `GB108` and `WORKS110` separate. The [Group B review archive](README.md#group-b-archive) shows the reference coverage and inspection views used there.

## Repeat the comparison

With the [browser test environment](README.md#reproducing-the-review) running, save the candidate gallery in a separate output directory. Each comparison prints changes relative to Build 112. Positive values indicate increases.

```sh
GALLERY_DIR=review-a REPORT=a-high.json node tools/models.cjs --group-a --render --software
LEVEL=vlow REPORT=a-low.json node tools/models.cjs --group-a --render --software
REPORT=a-night.json node tools/models.cjs --group-a --render --software --night
node tools/compare-models.cjs high a-high.json
node tools/compare-models.cjs low a-low.json
node tools/compare-models.cjs night a-night.json
```

Run the full fleet checks after edits to any shared builder. Archive orthographic views, cockpit and powertrain close-ups, reference links, measured changes and remaining estimates with each reviewed car.
