# Round 387 · Ballista V10

[Compare 26 views](study.html) · [Open Solo](Seed-Rally-86-387-Fleet-Solo.html) · [Previous round](../round386)

![Driver eye, instrument face, switches and rear rain lamp](details.jpg)

## Try it

In **View car → Lights & dials**, use **Dials** for the panel and **Cabin** for the driving sightline. Compare **Power off**, **Key on**, **Lamp test**, **Shift lights**, **Shift point**, **Overheat** and **Low oil**. The switch plate and both banks have close-ups. The inspection camera clips the wheel in those views. Switch to the rear to test the single rain light, break its lens and restore it.

## What the photograph supports

The [1996 cockpit photograph](https://photos.classiccars.com/cc-temp/listing/117/6858/14964173-1996-jordan-196-formula-1-std.jpg) and [listing](https://classiccars.com/listings/view/1176858/1996-jordan-196-formula-1-for-sale-in-phoenix-arizona-85016) show a grey screen with a yellow 7–17 scale, a fine red line, a separate recess for six lamps, three display mounts, a steering connector and adjacent switch banks. The steering wheel is off in this photograph. [Round 334](../round334) covers the chassis and the period test car. The photographed chassis and equipment on the test day may differ.

For [landmarks.csv](landmarks.csv) both faces were registered to the same 16 aperture observations with an affine fit. The other points were used to design the new part. This measures agreement with one image, with perspective and marking uncertainty. Scale in millimetres is an estimate constrained by the tub and driving eye.

| Image feature | Count | 386 mean px | 387 mean px |
| --- | ---: | ---: | ---: |
| Printed numbers | 11 | 8.15 | 2.24 |
| Shift lights | 6 | 63.10 | 2.50 |
| Both | 17 | 27.55 | 2.33 |
| Switch locations | 9 | — | 4.14 |

## Behavior and limits

The scale remains visible with the power off. Live speed, gear, temperature and the pressure alarm use the same instrument feed in driving and playback. Forty quarter divisions fill the bar. The lamps come in between 14,200 and 15,750 rpm and pulse together at the shift point. Low pressure below 1 bar with the engine running takes over the speed field. Above 110 °C the temperature flashes independently. These fields, alarm thresholds, lens colors, sequence and timing are simulation choices. The unpowered photo cannot confirm the original software or the color of the darkest lens. The switch-bank hardware and legends are visual details. The game does not simulate the real car’s service overrides.

The [1996 regulations](https://historicdb.fia.com/sites/default/files/regulations/1728484331/formula_one_techical_regulations_1996.pdf), article 14.5, describe the single rear warning light. The game keeps this separate from the brake, indicator, reversing and headlight circuits. Automatic wet-weather switching is a game convenience. The car keeps the fictional body markings and steering badge.

## Checks

- [3,504 readings](readings.csv) across High, Low and Very low by day and night exercise both sides of the bar thresholds, the six lamps, gear, speed, coolant, oil, shutoff, test and rain circuit. [Browser test](bench.js)
- [Visibility](sightlines.csv) uses 702 points per camera with the wheel straight. The normal eye and inspection view cleared all 702 on each setting. The rim can still cover parts of the instruments at offset camera positions or through turns. [Ray test](sight.js)
- [642 driver frames](clearance.csv) include two steering reversals, shifting and braking on the full and reduced crew. [484 pedal samples](pedals.csv) sweep the brake and accelerator separately. No unintended contacts were found in the tested combinations. The wheel hub and hinge joints meet their mounts by design. [Pose capture](sweep.js)
- The stock distant model peaks at 13,680 triangles on High and Low, 13,199 on Very low, in four draws. The [moving tire path](headings.csv) peaks at 13,933 and 13,598 in twelve draws. The same 512 × 256 atlas feeds the active screen and six lenses. The distant pass omits switch text and uses the outer screen vertices.
- All 701 project tests passed. In the offline Solo build the inspection controls, stage countdown and recorded instrument fields were checked in Chromium. These checks do not establish performance on every device.
