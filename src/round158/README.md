# Build 158 · Siskin 16T

[Build history](https://github.com/kimaiden1408/seed-rally-86/tree/models/progress) · [Build 157](../round157/README.md) · [Download Solo](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/siskin-158/src/round158/Seed-Rally-86-158-Siskin-Solo.html) · [Three cockpit views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/siskin-158/src/round158/Seed-Rally-86-158-Siskin-Views.html)

## Comparison

The yellow centre stripe follows the steering wheel rim at 12 o’clock. The raised yellow cube is gone. Press **B** in the downloaded gallery to switch between Builds 157 and 158.

| Build 156 · Stripe and cube | Build 157 · Plain rim | Build 158 · Stripe only |
|---|---|---|
| ![Yellow cube on the stripe](../round157/final-driver.jpg) | ![Plain black rim](../round157/final157-driver.jpg) | ![Yellow centre stripe flush with the rim](driver158.jpg) |

## Verification

The [steering checks](steering.csv) recorded two rim colours and zero raised blocks on both Siskin meshes. The Avocet control was unchanged. The only game code change from Build 157 restores the original rim colour rule. Bodywork, damage handling and vehicle setup are unchanged.

All 67 repository tests passed. The standalone and website builds both ran a stage in cockpit view.
