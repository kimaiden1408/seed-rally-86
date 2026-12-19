# Build 163 · Ouzel 16T

[Build history](https://github.com/kimaiden1408/seed-rally-86/tree/models/progress) · [Previous round](../round162/README.md) · [Play offline](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/ouzel-163/src/round163/Seed-Rally-86-163-Ouzel-Solo.html) · [Download 28 paired views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/ouzel-163/src/round163/Seed-Rally-86-163-Ouzel-Views.html)

Car 38 now follows the M-Sport Ford Fiesta Rally2 in blue MS-RT colours. The web build keeps the existing vehicle selection. For a direct look at the Ouzel, open the Solo file with a fresh browser profile or select **Rally2 → Ouzel 16T**.

## Comparison

Both columns show the Ouzel. Open the gallery in a browser and press **B** to switch builds at a fixed camera angle. The arrow keys move between cameras. The last three comparisons show the bonnet open, the bumper removed and a left-front impact.

| Build 162 | Build 163 |
|---|---|
| ![Side profile before](prev163-flank.jpg) | ![Side profile after](final163-flank.jpg) |
| ![Front three-quarter before](prev163-three.jpg) | ![Front three-quarter after](final163-three.jpg) |
| ![Front before](prev163-nose.jpg) | ![Front after](final163-nose.jpg) |
| ![Rear three-quarter before](prev163-aft.jpg) | ![Rear three-quarter after](final163-aft.jpg) |
| ![Rear before](prev163-hatch.jpg) | ![Rear after](final163-hatch.jpg) |
| ![Cockpit before](prev163-office.jpg) | ![Cockpit after](final163-office.jpg) |
| ![Wheel and display before](prev163-wheel.jpg) | ![Wheel and display after](final163-wheel.jpg) |

## Modeling notes

- The three-door Fiesta Rally2 is the car originally sold as the Fiesta R5 Mk II. M-Sport specifies 4,065 mm overall length and 1,820 mm width. The OMAE table lists 2,493 mm between axles for A 5775. The simulator and body now use that wheelbase, up 3 mm, with the rear overhang shortened accordingly. The 1,600 mm track, height and individual panel sections are estimates. No engine or suspension retune was made.
- The five-view livery drawings guided the roofline, overhangs, glasshouse and long side doors. The flares follow separate front and rear profiles with a broad rear shoulder. The blue MS-RT graphics use an original layout for car 38. Multiple cars supplied the visual references. No factory surface model was available.
- Each headlamp has two bowls, an indicator and a curved guide. Twelve cross-sections on each side carry the lamp through deformation. The bonnet takes the catches and louvres with it, leaving the headlamps on the car. The bumper carries the hexagonal grille, lower opening, brake ducts and lip. Intake runners, pipework and reservoirs stay inside the engine bay.
- The hatch carries two inner light sections, the centre brake light and the wing. The outer rear lamps remain on the quarters. The blade has a rolled trailing edge, two guide fins and separate endplates. A low rear hit can take the bumper off independently of the wing.
- The cockpit follows photographs of chassis 138. Two six-button pads flank the quick release. The yellow centring mark sits flush with the steering rim. The sequential lever and hydraulic handbrake pivot independently. The dashboard and trip meter use live telemetry. Screen layouts, key legends, cable paths and dimensions inside the engine bay are approximations.

## Verification

| Check | Result |
|---|---|
| [Mesh and budget](audit163.csv) | All 40 Ouzel builds passed across four quality levels, five wheel configurations and day and night. Zero reported shell boundaries, non-manifold edges or winding conflicts. |
| Road views | 5,350–5,980 triangles and four draw calls across 32 headings per configuration. The existing limit is 6,000. |
| Close views | Up to 42,326 triangles with crew. The road visibility masks are separate from the inspection mesh. |
| [Wheelhouses](clearance163.csv) | Zero intersections in 32 checks covering both sides, both axles, four tyre sets and two mesh levels. Minimum static clearance was 57 mm. At 100 mm compression the smallest gaps were 16.77 mm front and 11.08 mm rear. |
| [Headlight fit](lamp-fit163.csv) | 374 lens and glow vertices per case, 40 checks with parked, open and dented geometry. The light surfaces follow the carriers at the designed 5 mm offset. |
| [Damage and repair](round163-crashes.csv) | 27 scenarios passed in daylight at high quality and at night at very low quality, including local hits, panel movement, detachments, glass damage, repeated hits, old saves and restoration. |
| [Fleet checks](regression163.csv) | 152 checks across 38 cars at high and very low detail, day and night. |
| Browser builds | Both the standalone and packaged web versions drove a stage in cockpit view. All 67 repository tests passed. Both compressed pages decompressed byte-for-byte to the web build. |
| Gallery | All 28 pairs loaded. Browser checks covered enlarged views, keyboard comparison and a 390 px mobile layout. |

To repeat the wheel opening test, run [check-wheelhouses.js](check-wheelhouses.js) in the browser console after the game loads. The script clips non-wheel triangles to each opening and reports crossings deeper than 0.05 mm. The clearance CSV also measures projected distances with the wheels straight and the suspension at three fixed positions. Steering, crash deformation and dynamic suspension motion can change those gaps. The crash tests verify in-game part behaviour. They do not measure real-world impact forces.

## Drawings and photographs

- [M-Sport · Ford Fiesta Rally2](https://www.m-sport.co.uk/fiesta-rally2)
- [M-Sport · Fiesta R5 Mk II specifications](https://www.m-sport.co.uk/_files/ugd/89553f_621ede2335ac4c48a5cb1abb1f96d215.pdf)
- [OMAE · Technical list, A 5775, page 5](https://www.omae-epa.gr/images/documents/2022/Tech_List_SPECS_Popular_A_N_R_Rally_2022.pdf#page=5)
- [M-Sport · Five-view livery drawings](https://www.m-sport.co.uk/single-post/2020/07/06/liveries-revealed-as-m-sport-return-to-competition)
- [C&M Motorsport · Chassis 138, exterior, cabin and engine](https://candmmotorsport.com/stock/ford-fiesta-rally2-chassis-138/)
- [Revista Scratch · Blue MS-RT livery](https://revistascratch.com/internacionales/noticia/adrien-fourmaux-al-campeonato-britanico-de-rallyes-con-un-ford-fiesta-rally2-68061)
- [TyreTrade · Side profile](https://www.tyretrade.ie/index.php/keith-cronin-teams-up-with-hankook-for-2021-return/30401)
- [DirtFish · Rear three-quarter](https://dirtfish.com/rally/wrc/new-differential-added-to-ford-fiesta-rally2/)
- [Speedweek · Roof and wing](https://www.speedweek.com/a/wrc/m-sport-mit-weiterentwickeltem-ford-fiesta-rally2)
- [Diario de Almería · Front view](https://www.diariodealmeria.es/deportes/victoria-david-perez-leseduarte-sevilla_0_2002606287.html)
- [Speed Action TV · R5 Mk II body](https://www.speedactiontv.be/Philippe_Steveny_en_Ford_Fiesta_R5_MK2_au_Rallye_de_Hannut_-29334-1.aspx)
