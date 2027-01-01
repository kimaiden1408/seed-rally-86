# Round 405 · Reflectors and brake lights

[Compare 53 matched views](study.html) · [Drive Solo](Seed-Rally-86-405-Fleet-Solo.html) · [Previous round](../round404/README.md)

![The same three camera positions and switches in both builds](details.jpg)

Save the two HTML files together and open the comparison. Select **Caspen 4T** and try **Centre under braking**, then **Centre in reverse**. **Split view** compares both versions with the camera fixed. The night equipment views use studio lighting so that the lamp covers stay visible.

## What changed

* **Halvik 4T** has an inner main beam and a wider stepped dip reflector behind each clear cover. The two clear rear openings stop at the red shoulder and share one continuous outer moulding. Compare the [collection photographs](https://www.inveltcollection.com/skoda-fabia-wrc/p-107/), the [Cyprus front view](https://commons.wikimedia.org/wiki/File:%C5%A0koda_Fabia_WRC_Cyprus_Rally_2005_1.jpg) and the [registered study](../round368/README.md).
* **Caspen 4T** has two distinct front bowls, a high clear corner and a smoked red rear tower. Its [centre stop](third.csv) had been reassigned to reverse because the five-piece corner lamp rule also ran on the clipped hatch lamp. The centre now responds to the brake pedal and remains dark in reverse. The sides retain their own reverse chambers. See the [three-door bulb diagram](https://c4owners.org/images/c4/bulbs/rear-lightc.jpg), [rear corner](https://images.girardo.com/girardo/image/upload/2021/07/b31i7736.jpg), [exterior gallery](https://girardo.com/features/reliving-loeb-s-monte-carlo-magic-with-our-title-winning-citroen-c4-wrc/) and [registered study](../round369/README.md).
* **Pellam 4T** uses the fluted round unit for dip and main. The inboard silver panel stays dark in both settings. The outer signal sits behind clear ribs. A single sloped band carries the rear signal and reverse lights. The [X22 HMC photographs](https://www.inveltcollection.com/hyundai-accent-wrc/p-108/) and [registered study](../round370/README.md) show the single visible bowl. The filament arrangement and relative output are an interpretation of those views.

The lens graphics are drawn from scratch. Their visible surfaces follow the existing bent glass. The individual facets, prism pattern, bulb colours, beam reach and intensity are approximations. The build retains the fictional team names and markings.

## Front light positions

The [focus coordinates](foci.csv) use the existing cover profiles. Each pair mirrors across the centreline. The [image observations](alignment.csv) use the same cameras as rounds [368](../round368/cameras.csv), [369](../round369/cameras.csv) and [370](../round370/cameras.csv). They measure the distance from a projected light source to the corresponding image mark in working pixels. The comparison includes dip, indicator and separate main bulbs where present.

| Car | Views | Marks | Mean in 404 | Mean in 405 | Improved | Worsened |
|---|---:|---:|---:|---:|---:|---:|
| Halvik 4T | 39 | 204 | 8.65 | 6.74 | 136 | 68 |
| Caspen 4T | 52 | 279 | 7.39 | 4.90 | 206 | 73 |
| Pellam 4T | 63 | 199 | 6.64 | 4.42 | 132 | 67 |
| **Total** | **154** | **682** | **7.54** | **5.31** | **474** | **208** |

Every third numbered view was left out of the bulb adjustment. In those [49 check views](summary.csv) the mean fell from 7.61 to 5.37 pixels across 223 marks. The cameras, body and glass were fitted in earlier studies, so these views are only independent of the latest bulb adjustment. Across all 142 photographic views the mean fell from 7.86 to 5.47 pixels. On the 12 drawing views it fell from 3.43 to 3.25 pixels, while the 90th percentile increased from 8.20 to 8.30. This measures front source placement alone. It cannot certify the complete body, reflector shape or real photometry.

## Checks in the game

* The [geometry audit](surface.csv) covers 52 head and tail assemblies in 12 builds. All 6,760 triangles retained their vertex positions. Each of the [156 projected sources](positions.csv) lies in the matching chamber. The difference between the curved depth calculation and the triangle surface stayed below 1 mm.
* The [switch check](switches.csv) covers 13 combinations per build including dip, main, brake, reverse, independent indicators and hazards. The [damage check](damage.csv) breaks each housing individually. All 100 breaks shut down the affected bulbs and preserved the other circuits. The [playback test](playback.csv) checks 960 indicator samples and [528 peer states](weather.csv).
* Twelve new optics share the existing 1,024 and 2,048 pixel square atlases. Stacking the two slim beam images reduces their resolution. Both still have full filtering gutters. No additional texture or draw call is required.
* All [18 road builds](budgets.csv) retained the same counts as Round 404 across 576 camera headings. They used 5,540–6,194 car triangles and four draw calls. The [exterior audit](surfaces.csv) found no collapsed, duplicate or unassigned faces, shell winding conflicts or non-manifold shell edges. It records 148 narrow triangle occurrences across builds. These figures do not measure whole-scene frame rate.

[Source positions](probe.js) · [Damage and replay exercise](bench.js) · [Exterior capture](inspect.js) · [Regression tests](../../tests/optics405.test.cjs)

All 779 project tests passed. The Solo run exercised both inspection modes, light controls and instrument playback without a script error. All 106 images loaded at widths of 320, 360, 770 and 1,160 pixels without horizontal overflow.
