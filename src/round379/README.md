# Round 379 · Lights and instruments

[Play Solo](Seed-Rally-86-379-Fleet-Solo.html) · [Compare 378 and 379](study.html) · [Previous round](../round378/README.md)

Download the HTML files to the same folder and open them locally. In Solo, choose **View car → Lights & dials**. Use the arrows or the car list to move between all 54 vehicles. The selected vehicle in the game stays unchanged.

![Light pattern before and after damage](details.jpg)

## Try it on the car

- In **Front** or **Rear**, drag to rotate and use a wheel or pinch to zoom. Change the time of day and the night kit independently. Choose a gear, apply the brake and switch the lamps. The readout lists the circuits that have working bulbs.
- In **Beams**, switch between dipped and main. The screen is 20 m beyond the average front headlamp position. The lines are 1 m apart horizontally and 0.5 m vertically. Small marks on the ground show 5 m intervals.
- Choose a lamp from **All intact** to fail that housing. L and R refer to the driver's left and right. All bulbs in the damaged housing go out. Choose **All intact** to restore the same car. Test damage stays in the viewer.
- **Cabin** keeps the steering wheel in view. **Dials** moves closer to the instruments and cuts away the foreground column with the camera. Drag to look across the panel. The two sliders set engine and road speeds independently, so a dial can be checked even outside the normal ratios for a gear. The viewer supplies sample oil pressure, coolant temperature, fuel and voltage. Driving uses the live vehicle.
- While driving, **L** cycles Auto, Off, Side, Dipped and Main. **F** operates the fog lamps that are fitted. On a car with both circuits there is a front-only position. Automatic beam choice takes rain and visibility into account.

## What is connected

The visible lens pieces determine the circuits. A dipped reflector, separate main beam and a clear corner lens can share one housing. Multiple pieces of one bulb count once. A dedicated stop chamber, a dual-filament rear lamp and a high centre brake lamp have different connections. On the two retractable designs the position lamps work with the pods shut. The beam grows as the pods reach the end of their travel.

Damage changes the direction, origin and output of the projected beams and the mist effect. A separate rear fog switch no longer produces a red pool on the road when the vehicle has no such lens. The test below counts equipment combinations, including the two kits on the same car. Driving light commands and switch states are distinct from emitted light. For example, a switch can still be on when the housing has broken.

| Check across 108 builds | 378 | 379 |
| --- | ---: | ---: |
| Front fog selected without a front fog lamp | 42 | 0 |
| Rear fog selected without a rear unit | 82 | 0 |
| Reverse selected without a reverse lamp | 12 | 0 |
| High beam selected without a headlight | 2 | 0 |
| Visible scattering after every housing failed | 108 | 0 |
| Red light on the road after every housing failed | 96 | 0 |

## Ballista V10

![Rear rain light and driver display](display.jpg)

The single-seater has a single red rear light. **L** or **F** cycles through the rain-light settings while driving. The car has no headlight, fog, brake, reverse or indicator circuits. In the viewer select **Rain on**. The automatic assistance uses the game's precipitation and low-visibility thresholds.

The [1996 technical regulations, Article 14.5, printed pages 31 and 33](https://historicdb.fia.com/sites/default/files/regulations/1728484331/formula_one_techical_regulations_1996.pdf) specify a rear-facing red light under the driver's control, within 100 mm of centre, at least 350 mm above the reference plane and at least 450 mm behind the rear axle. The existing model's lamp is centred, 447 mm above the model origin and 462 mm aft of the axle. The [rear photograph](https://gpcars4sale.com/wp-content/uploads/F1_Jordan_196_Barrichello_1996_klein-27-1200x800.jpg) and [Round 334 study](../round334/README.md) give the shape and position context. The game uses its own identity and markings.

## Instrument samples

![Instrument samples from the same viewer](instruments.jpg)

The [comparison page](study.html) includes a cabin and an instrument frame for every car. The samples use the night kit, third gear and 90 km/h. The kit buttons on that page select the lamp test records. Open Solo to change the actual vehicle, lighting and instrument inputs together.

## Two screens on the Caspen 4T

![Driver and navigator displays before and after the clearance corrections](comparison.jpg)

The curved carbon hood now goes around the driver’s LCD. The lower fastener sits below the bezel and the support for the navigator’s display ends inside its case. The [service photos](https://girardo.com/features/ride-along-as-we-shake-down-sebastien-loeb-s-title-winning-citroen-c4-wrc/) and the [Round 308 study](../round308/README.md) show the layout used here. Both columns use the same game viewer and lighting. Only the dashboard geometry changes.

The [sample counts](sight.csv) cover the two LCDs and the high gear pod. For each surface [the check](trace.js) looks for other geometry in the first 90 mm in front of it, at the angle of the instrument close-up. In each kit the count at full detail fell from 94 blocked samples to zero out of 298. At very low detail it fell from 87 to zero. The test concerns parts intersecting or immediately covering the display. The driver’s arms and steering wheel can still obscure it from the seat.

## Evidence and limits

| File | Contents |
| --- | --- |
| [Assemblies](assemblies.csv) | Equipment counts from both builds of each vehicle. A housing can serve more than one circuit. |
| [Switches](outputs.csv) | 2,376 snapshots from [the same scenarios](baseline.js) on the two builds. Power values are inputs to the renderer before beam shaping. |
| [Damage](loss.csv) | 952 individual housing tests, including 884 powered assemblies. The final column measures source placement against the remaining bulb locations. |
| [Peer comparison](remote.csv) | 1,188 local and remote lens comparisons. [The test](bench.js) also checks failed assemblies, restoration and transformed lens positions. |
| [Screen readings](screen.csv) | Mean positive pixel difference from the dark image and horizontal centre of that difference in a fixed crop. Pixel values are from the game. |
| [Regression tests](../../tests/lighting379.test.cjs) | Chamber ownership, damaged sources, retractables, rain and running lights, and the 256 combinations of the network lighting byte. |

The change reuses the lamp, glow and interior meshes and the existing light count. The viewer shares the renderer, builds only its current car and redraws when a control or view changes. No extra lamp texture sampler or multiplayer packet byte is needed.

These checks cover the installed equipment and simulated circuits. They cannot certify real photometry, every historical event's wiring or every dashboard calibration. Turn signals, emergency flashers and individual dashboard scales need separate inspection. The projected low and high beams still share a spotlight, with the active bulb count and position supplied to the shader.
