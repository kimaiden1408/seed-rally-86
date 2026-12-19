# 155 · Exterior separation

[Build history](https://github.com/kimaiden1408/seed-rally-86/tree/models/progress) · [Previous round](../round154/README.md) · [Download Solo 155](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/separation-155/src/round155/Seed-Rally-86-155-Separation-Solo.html) · [Compare all 32 cars](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/separation-155/src/round155/Seed-Rally-86-155-Separation-Views.html)

Open either download in a browser. Solo starts with the Vireo 4T on a fresh profile. Choose Realistic damage for the full suspension and bodywork response. In the comparison, drag across the image or press **B** to switch builds. Press **V** to turn the car around. Arrow keys select a car.

## Results

The day and night kits use the same panel mounts. Each cell counts affected cars in 154 → 155, with eight cars in each class. The columns overlap.

| Class | Bonnet opening cuts main lights | Rear lid opening cuts outer lights | More than one bumper group at either end |
|---|---:|---:|---:|
| Group B | 2 → 0 | 6 → 0 | 2 → 0 |
| Group A | 0 → 0 | 5 → 0 | 0 → 0 |
| F2 | 8 → 0 | 8 → 0 | 8 → 0 |
| WRC | 8 → 0 | 5 → 0 | 8 → 0 |
| Total | **18 → 0** | **24 → 0** | **18 → 0** |

[Build 154 baseline](fleet-154.csv) · [Build 155 results](fleet-155.csv)

The rear test covers both boots and hatches. It excludes central brake lamps and reversing lamps. This expands the hatch-only count from the previous review. The two Group B cars with the headlight fault were the Halberd X4 and Tasman 6R. The other 16 were every F2 and WRC entry.

## Comparison

| 154 | 155 |
|---|---|
| ![Vireo bonnet and headlights before separation](old24-nose.jpg) | ![Vireo headlights remain on the nose](final24-nose.jpg) |
| ![Acrobat rear lighting and wing before separation](old27-hatch.jpg) | ![The roof vane stays in place while the boot wing lifts](final27-hatch.jpg) |
| ![Halberd with the original panel assignments](old03-nose.jpg) | ![Halberd with fixed headlights and trimmed door cards](final03-nose.jpg) |
| ![Pavane with its original bonnet](old20-nose.jpg) | ![The Pavane emblem follows the bonnet](final20-nose.jpg) |

The game rendered both versions in studio lighting. Forced opening angles expose the seams. The separate impact tests use recorded damage events and controlled hinge releases.

## What changed

- Paint labels no longer group unrelated parts into one hinge assembly. Mirrors and door trim follow the correct side. The bonnet carries its vents, pins and attached driving lights. Fixed headlights and outer tail lamps stay in place during a panel lift.
- A lamp attached to a moving panel follows its hinge, including its lens and glow. Breaking a fitting disconnects its own lights. Direct crush can still break lamps, and removing a bumper with built-in lights takes those lights with it.
- Each bumper releases in one piece. Mounts, uprights and end plates follow their wing. The Acrobat 4T has a separate roof vane. The Vespera’s ducktail and Linnet’s moulded lip are part of their opening covers.
- The game checks the impact footprint against individual triangles in nearby assemblies. A torn-off wing stops contributing its existing aerodynamic effect when it leaves with the lid. New saves use fitting and circuit keys. Earlier fitting indices map to the corresponding assemblies.

## Verification

- [448 scenarios](damage.csv) cover 32 cars, each in high-quality day and very-low-quality night configuration. The scenarios include two corner strikes, a direct headlamp hit, fitting impacts, opening all panels, tearing off three panels, scraping and a damage-off control. The tests exercised 272 individual panel lifts in the opening scenario and 320 save and restore cycles. A fixed random value makes latch and failure outcomes repeatable.
- [32 workshop checks](garage.csv) open and close the engine cover and a front door, verify the old front bumper mapping and restore a damaged night car into its daytime kit.
- [272 mesh checks](mesh.csv) cover the 32 cars and both Rally2 cars at four graphics settings, day and night. Each checks 32 road angles. The undamaged cars passed the shell, winding and render budget checks.
- [Geometry fingerprints](geometry.csv) match the 154 source positions and colours byte for byte across 256 high-quality meshes. This covers the body, trim, interior and glass for both kits on all 32 cars.
- All 67 repository tests passed. Solo and the local website build reached a driving stage. Both compressed copies unpack to the exact root HTML.
- Run `python check-separation.py` in this folder with Python Playwright, Chromium, the Solo file and [the scenario script](separation155.js). Set `CHROMIUM` to select an installed executable.

## Scope

Contact and breakage remain a simulation. The game retains the existing vehicle collision hull, dent law and material thresholds. The new contact check uses the half-depth contour of a dent in the car’s original local frame. These tests establish repeatable in-game behaviour without validating real crash loads. The shell uses thin surfaces, so exposed seams can remain visible at extreme angles. Hinges and debris add draws during damage. This round covers the stock day and night kits. The two Rally2 cars keep their Build 154 behaviour.
