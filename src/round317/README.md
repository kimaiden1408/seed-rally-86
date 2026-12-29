# Cockpit rendering · Round 317

[Compare 54 cockpits](study.html) · [Play offline](Seed-Rally-86-317-Fleet-Solo.html) · [Previous round](../round316)

Use **Day**, **Night** and **Compare** to inspect each dashboard. Select **Instruments** to take the steering wheel out of the sight line. These views use test readings and omit the outer body and crew. The gallery uses high detail for both lighting conditions.

![Six dashboards and their instrument panels after dark](details.jpg)

## The instrument pass

The former shared interior program made 15 texture samplers active in WebGL. Each car now selects the gauge faces, displays and inks in its own vertex data. The dial textures and live readings are still shared. A Dunlin can draw both its driver and navigator pages. The Ballista has a separate canvas for the main display and five shift lights.

On Low and Very Low, the driven car keeps the large dashboard program off the body and plain cabin surfaces. Only faces with instrument data need it. A temporary index preserves triangle winding and the order of the printed scales and illuminated elements. The original buffers are restored after the draw. The contact, panel, replay and repair routines still see their original vertex and triangle numbers.

In the [108 instrument checks](instruments.csv), the new interior program used one sampler in 54 cases, two in 50, three in two and none in the two Ballista cases. The separate Ballista display continued to respond when its test values changed. A 384 × 216 WebGL readback compared the previous shader, the selected shader and the separate surface draw on the same geometry. No colour or alpha channel changed in those frames. The test covers high daylight and very low night settings.

## Measured cost

[Paired measurements](pairs.csv) use Chromium with SwiftShader, a 900 × 540 viewport, Very Low and the Ouzel driver camera. The same geometry ran with the previous rendering path and then the new path, alternating order. Each time includes a synchronous pixel read to wait for the renderer. Values below are medians over five pairs, including the first pass. The last pair in each case produced matching pixels.

| Car pass | Triangles | Previous draws | New draws | Previous ms | New ms |
|---|---:|---:|---:|---:|---:|
| 630 × 378 | 61,706 | 5 | 8 | 1,199.2 | 173.8 |
| 450 × 270 | 61,706 | 5 | 8 | 730.6 | 110.1 |
| 450 × 270 with a door loose | 62,770 | 10 | 11 | 191.5 | 97.0 |

A separate [stage run](stage.csv) measured the interval between updates after the start. The median fell from 1,469.65 ms over 12 frames to 183.9 ms over 18. Automatic scaling reached 0.5 on the new build and stayed at 0.7 on the previous build. The last-pass counters in the log cover the car scene alone. These short software-rendered runs still show long frames. They cannot predict performance on a phone or a particular graphics card.

## Body and crew

The Ouzel lower lamp edge and painted bumper now share a contour while keeping separate mounts. The Pipit and Ouzel keep their raised lettering at distance. Their distant meshes still use four base draws. The Avocet and Siskin crew belts use the colours specified for those cars. The visual references are in [Round 310](../round310), [311](../round311), [315](../round315) and [316](../round316).

All 503 automated tests passed. All 216 fleet geometry and distance checks passed. The four affected Rally2 cars also passed eight damage, replay and repair checks. The standalone build started a stage without a script exception.
