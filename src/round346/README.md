# Wheel housings · Round 346

[Download Solo](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-346/src/round346/Seed-Rally-86-346-Fleet-Solo.html) · [Compare 54 views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-346/src/round346/study.html)

Download the gallery and open it locally. Pick a car and use **Section** to compare the gap at a point where the tyre used to cross the body. The cyan outline shows the wheel. Amber marks changed surfaces. Each small square in a section is 10 mm across. The [sample table](sections.csv) gives the position and attitude of the wheel for each cut. An overview shows the sampled wheel against the other wheels at rest.

![Sections through the old contact locations](details.jpg)

## Changes

| Cars | Changes |
| --- | --- |
| Ardent 5T | Round the tyre shoulders. Shape the inner wing around the steered wheel. Reposition the flap, coolant pipe and footboard and narrow the front spring cup. |
| Vespera SC, Petrel M4 | Reshape the clamshell lining and wheel housings. Raise the front lip and adjust the reservoirs on Petrel. |
| Halberd X4, Mamba TC, Tasman 6R | Shape the inner edges of the front wings around the turning wheels. Move the Tasman battery with its clamp. |
| Bantam 6X | Curve the lower corner of the apron away from the rear sidewall. |
| Veloce HR, Sentai GT4 | Check both mounted tyre widths at the lip. Keep the crown of the front arch at reduced detail. Route the Veloce cage inboard before it reaches the tower. Continue the Sentai arch down to the bumper. |
| Xebec 24V, Tartane 16V | Fold the toe boards back from the front wheels. Taper the Xebec rear housing. Move the Tartane crush boxes onto the front rails. |
| Shallop 22, Carrack 24, Barque 21T | Reshape the wheel housings. Raise the front covers on Carrack and Barque and move the air meter on Barque. |
| Ketch 30, Galliot V8 | Retain the open centre of each Ketch damper tower. Route the Galliot filler above the rear wheel to the sleeve behind the flap. |
| Yawl 20T, Polacca V4 | Recess the rear enclosures and seat supports. Fold the Yawl panels back towards the toe board. |

## Wheel clearance

[Round 345](baseline.csv) had 8,049 stage poses and 4,596 stress poses with at least one triangle crossing in the selected comparisons. The baseline covers the 18 edited cars on High plus Sentai on Very Low.

[Round 346](clearance.csv) covers vehicle numbers 1–10 and 39–54, including Caisson, Limber, Palanquin and Ballista. All three tested presets passed.

| Preset | Stage samples | Extended samples | Poses with a crossing |
| --- | ---: | ---: | ---: |
| High | 123,048 | 39,584 | 0 |
| Low | 123,048 | 39,584 | 0 |
| Very Low | 63,576 | 39,584 | 0 |

A sample is one wheel, fitment, steering and suspension position, wheel rotation and mesh. The stage sample uses the setup for the surface, including camber, toe, steering geometry and suspension travel. The extended check turns a basic wheel independently of camber, up to 0.76 radians on the rally cars. Some of these positions exceed normal steering lock. The test uses the fixed model, cabin and service geometry. It checks edges passing through triangles. It does not measure microscopic gaps or collisions during an impact.

## Mesh and damage checks

* [Road detail](detail.csv) covers 72 builds and 32 headings per build. Each stayed within its own triangle budget. No shell had a non-manifold edge or conflicting face direction. The older bodies on eight cars have open boundaries, including wheel openings.
* [Render comparison](pixels.csv) covers 432 views at 116 × 58 pixels in Chromium. The reduced car took up to 4 calls and 5,294 triangles. Across the paired silhouettes, 4,108 of 407,146 covered pixels (1.01%) fell below the alpha threshold and 338 exceeded it in the other direction. These measurements exclude the course and additional running gear. They do not predict frame rate on a particular phone.
* [Impact checks](impact.csv) cover glass cuts, successive dents, a moving contact, release, replay and repair in 36 runs. The largest saved position difference was 0.00024 mm rounded up. Retained vertices returned to their original positions after repair.
* All 596 repository tests passed. The offline build entered a stage in Chromium. The comparison gallery loaded all 54 pairs at widths of 360 and 1,120 pixels.

## Repeating the checks

Run `npm run verify` at the repository root. The separate [geometry checks](audit/sweep.sh) use Node with Playwright and Chromium, a C++17 compiler and Python with NumPy and SciPy on Linux. From `src/round346/audit` in a Round 346 checkout, run `sh sweep.sh ../../../index.html h`. Use `l` or `v` to select the other presets. An optional third argument selects vehicle numbers, such as `'9|10'`. Set `CHROMIUM` to use an installed executable. The script prints the location of the temporary exports and writes the two sets of CSV files under `qa/duoRun` and `qa/twinRun`.

The [render](audit/comp.js), [budget](audit/pass290.js) and [impact](audit/damage.js) probes use the same [local harness](audit/capture.cjs). For example, run `node capture.cjs comp.js /tmp/compare ../../../index.html '9|10' h,vn 1 0.3.5.7.9.12.16.21.24.27.29.31`.
