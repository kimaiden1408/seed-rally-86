# Driver fit · Round 362

[Play Solo 362](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-362/src/round362/Seed-Rally-86-362-Fleet-Solo.html) · [Compare 45 views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-362/src/round362/study.html) · [Previous round](../round361)

Download the comparison file and drag across a view. Each cockpit has two side sections, a pedal close-up, a driver's view and a wider cut through the cage. The side sections use the same camera for the released and pressed pedals.

![Four cockpits with their pedal boxes and steering clearance](details.jpg)

## Changes

The seat runners move the driver, navigator, steering wheel and eye points together. The scuttle and the sill mounts keep their own body coordinates. Revised column angles and lever positions give the driver's knees room as the left foot switches from the tray to the brake.

The eight kit cars and Vireo have individual clutch, brake and throttle pivots. A short bend behind each pad keeps the metal web away from the driver's toe. A boot follows the rotation of the lever about its bearing. It comes off the pad before moving across the footwell. The right boot rolls as space opens during simultaneous clutch, brake and throttle use.

The Pavane's main hoop and harness attachment sit behind the helmet. The Rhodon's forward bars land on the sill beside the pedal box. The upper dash, instrument legends, seat shells, trim and body panels retain the models from the preceding rounds.

## What changed in the contact test

In the High preset, these were the detected contacts in [Round 361](contacts-361.csv). All five columns are zero in [Round 362](contacts-362.csv).

| Car | Pedal positions of 51 | Leg vs cabin frames of 157 | Shoes or pedals | Wheel vs legs | Helmet vs cage pairs |
|---|---:|---:|---:|---:|---:|
| Esker KR | 51 | 156 | 56 | 157 | 0 |
| Corvid F2 | 51 | 157 | 56 | 3 | 0 |
| Quintel 2.0 | 45 | 157 | 56 | 3 | 12 |
| Sorrel VE | 43 | 157 | 56 | 4 | 0 |
| Pavane 2S | 51 | 157 | 56 | 3 | 0 |
| Torvo 20 | 51 | 157 | 56 | 4 | 0 |
| Linnet 20V | 17 | 157 | 117 | 4 | 0 |
| Rhodon KX | 34 | 157 | 117 | 4 | 0 |
| Vireo 4T | 0 | 157 | 84 | 151 | 0 |

The pose counts in the middle columns can overlap. A contact in one frame can involve more than one triangle. The same test also ran on Low and Very Low, for 4,239 crew poses and 1,377 individual pedal samples overall. The [audit files](audit) describe the checks, exclusions and how to repeat them.

## Build checks

- [203,904 wheel and suspension poses](wheel-travel.csv) across the same three settings with no detected crossings.
- 252 damage and refit checks across the nine cars.
- 602 project tests passed. Solo reached the countdown, and all 45 views fit at 360 and 1,120 CSS pixels.

The seat offsets, joint paths and clearances describe the game's crew geometry. They are fitted to the car interiors and the animated occupants. They are estimates where workshop measurements were unavailable. These tests cover the sampled surfaces and positions. They do not establish exact real-world dimensions, crash behaviour or performance on every browser.
