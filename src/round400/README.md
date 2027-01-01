# Round 400 · Windscreen curvature and bonnet cuts

[Compare 116 views](study.html) · [Open Solo](Seed-Rally-86-400-Fleet-Solo.html) · [Previous round](../round399/README.md)

![Comparison of the front pillar, windscreen and wiper mounts](details.jpg)

## Looking along the screen

The upper corners of the glass and the row along the cowl constrain the curve between the pillars. Changing the spacing and shape of the intervening rows reduced sharp changes in slope on seven cars. [Measurements of adjacent triangles](glass.csv) include the unchanged Tasman, Veloce and Sentai screens as controls.

| Car and original reference views | Largest bend before | After | Change in pane triangles |
|---|---:|---:|---:|
| [Ardent 5T](../round335/README.md) | 16.16° | 6.03° | +40 |
| [Vespera SC](../round336/README.md) | 16.12° | 6.69° | −6 |
| [Petrel M4](../round337/README.md) | 17.61° | 6.00° | +40 |
| [Halberd X4](../round338/README.md) | 24.55° | 5.28° | −16 |
| [Mamba TC](../round339/README.md) | 14.85° | 5.26° | −16 |
| [Bantam 6X](../round341/README.md) | 22.61° | 9.90° | 0 |
| [Corbeau Maxi](../round342/README.md) | 28.84° | 6.18° | −18 |

On Corbeau the lower pillar now sweeps outward. The [edge trim](reveal.csv) follows the change in curvature below the roof. A [comparison with six photographs](rail.csv) puts mean horizontal error at 2.29 pixels, down from 3.22 at a common image width of 900 pixels. Four views improved. The average in views 9 and 10 rose by about 0.2 and 1.1 pixels respectively. The 36 marks are estimates of the visible seal edge.

## Which part moves

* All 20 front [posts](mounts.csv) crossed the glass in the previous build. Each now sits on fixed metalwork with at least 4.35 mm to the glass and 3.71 mm to the closed bonnet. The [cowl check](cowl.csv) covers 7,740 bonnet positions. The strip between the moving clamshell and the screen stays on Vespera, Halberd and Mamba when the front lifts.
* On [Tasman 6R](../round340/README.md) and Bantam, the arms park towards the right as seen from in front of the car. At 12 estimated [pivot locations](positions.csv) in six photos the mean projected distance fell from 69.62 to 10.28 pixels at 900 pixels wide. Perspective, image registration and the visibility of the pivot cap limit this comparison.
* The [arms](wipers.csv) stayed connected at 15,480 sampled positions. The [backing strips](sweeps.csv) run 1.77–5.50 mm above the glass along their lower centrelines. The flexible lip that would bridge this clearance remains to be modelled. The [rain test](rain.csv) compared 727,560 points on the visible path with the projected wipe and checked the timing of 5,703,366 mask cells.
* On eight cars including [Veloce HR](../round343/README.md) and [Sentai GT4](../round344/README.md), the [sunstrips and lettering](print.csv) follow the inside of the curved glass. They clear the moving arms. [Contacts](contacts.csv) list where fixed hardware seats against other pieces. In [100 damage and repair checks](ejection.csv), ejecting the screen removed its print with it and left the surrounding body and other panes intact.

## Cost and remaining limits

The [surface audit](surfaces.csv) covers 1,020,676 exterior triangles in 60 builds. There were no collapsed or duplicate faces, non-manifold shell edges or shell winding conflicts. The 17 existing [lower body openings](openings.csv) on nine cars retain their earlier outlines. Very thin triangles remain listed separately. The [change in face count](cost.csv) ranged from −96 to +218. All [1,920 sampled road views](budgets.csv) stayed within each car’s triangle budget at four draw calls.

[Browser measurements](inspect.js) · [Glass damage check](loss.js) · [Regression tests](../../tests/screens400.test.cjs)

The checks cover three detail settings with day and night equipment. They establish clearances in the sampled game models. They cannot certify exact factory geometry, every combination of damage or performance on all browser hardware.
