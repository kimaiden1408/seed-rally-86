# Wheels and tyres · Round 345

[Download Solo](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-345/src/round345/Seed-Rally-86-345-Fleet-Solo.html) · [Compare 30 views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-345/src/round345/study.html) · [Release views](loose.jpg)

Open the downloaded HTML in a browser. In the gallery, pick a car and drag across the wheel. The first two views show the front wheel on tarmac and the rear on gravel. The last shows a wheel leaving the car with detailed stage tyres disabled.

![Round 344 and Round 345 stage wheels](details.jpg)

## What changed

* The 50 rally cars use the spokes, vents, dish and stud spacing of their individual wheel models on stage. Each axle keeps its own geometry. Changing the tyre fits the outer ring to the new bead. A wheel design selected in the workshop still takes priority.
* The unloaded section now reaches the specified width. The tread blocks sit 0.6 mm into the actual faceted crown. Each stud sits on the top triangle of its block. The layout follows the count specified for that tyre.
* The basic renderer releases the actual wheel. Caisson keeps the twins and both axles of a bogie together. The detailed wheels keep the spin and wear at separation. A bent rim keeps its dent, including when the tyre has already come off.
* Sentai uses the same wheel offset in both renderers. The rear wheel sits 10 mm further out on the widest setup than in the preceding basic model. The change clears the inboard splash panel at full bump with the tarmac camber setting.

## Measurements

The [section measurements](profiles.csv) cover 800 axle and setup combinations across 50 rally cars, plus Ballista’s two purpose-built slicks. All 802 passed the width, triangle and stud checks at both high and low detail. The three utility vehicles keep their separate tyre construction.

| Mean triangles per rally wheel | 344 high | 345 high | 345 low |
| --- | ---: | ---: | ---: |
| Rim assembly | 4,399 | 3,261 | 2,397 |
| Rim and tyre | 12,760 | 11,687 | 9,607 |

The table weights each sampled fitment equally. These are mesh counts. They exclude the car body, brakes and suspension. In the CSV, `air` counts tread base vertices above the faceted casing, including repeated vertices at crease edges. That count fell from 372,896 to zero across the 2,202,400 high-detail samples. The count of pins matched the tyre sheets in every case.

The [release and refit checks](separation.csv) cover 840 cases on all 54 cars in Chromium. They check the centre of the wheel at release, rotation, the presence of both rear tyres on the tandem assembly, missing wheels, refitting and the separation of a damaged rim from the shared geometry. The [shared-resource check](cachecheck.js) kept a second rig and a thrown tyre active while switching cars. The cache retains up to eight wheel geometries and four textures unless more are in use.

An additional [stage sweep](sentai.csv) checked the [Sentai](../round344/README.md) against body, cockpit and service geometry. It included steering, camber, toe, ride height, suspension travel and two spin positions. All 5,376 sampled poses cleared. The sweep tests undeformed mesh intersections in stock setups. It does not cover every dynamic force, workshop combination or crash. Other rally cars still have contacts in this wider test, especially at inner wheel boxes and cage feet.

## Repeating the checks

Run `npm run verify` at the repository root. Round 345 passed 592 tests. The [profile probe](lite.js), [mesh and pose export](expanded.js), [release probe](repair.js) and [resource check](cachecheck.js) are browser expressions. Run them inside the loaded game with the selected car in `G.spec`, a matching graphics level, and the car’s `id` and `num`, the `level`, `night` flag and an empty `extra` array as arguments in one object. Use a separate test session because the probes build and release cars and alter game state.
