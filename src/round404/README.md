# Round 404 · Grilles and bonnet fit

[Compare 33 views](study.html) · [Drive Solo](Seed-Rally-86-404-Fleet-Solo.html) · [Previous round](../round403/README.md)

![Three views of the moving bonnets with the camera held in the same position across both builds](details.jpg)

Save both HTML files together and open the comparison. Select **Bonnet ajar** or **Bumper removed**. Use **Split view** to follow the join between the lamps, grille and bonnet. The two night equipment views use the same studio lighting to show the shape of the housings.

## What moves

* **Halvik 4T** carries the vertical grille on a rolled bonnet lip. The radiator surround stays between the headlamps. The folded lip and reshaped lamp pockets replace the strips that lifted separately above the lamps. See the [Cyprus front view](https://commons.wikimedia.org/wiki/File:%C5%A0koda_Fabia_WRC_Cyprus_Rally_2005_1.jpg), [open engine bay](https://thejalopy.com/25-years-skoda-world-rally-championship/) and [vehicle study](../round368/README.md).
* **Caspen 4T** lifts the top blade. The lower blade, dark intake and team badge remain on the bumper. The revised pivot clears the cowl, glass and wiper bases. See [Monte Carlo](https://girardo.com/features/reliving-loeb-s-monte-carlo-magic-with-our-title-winning-citroen-c4-wrc/), the [open front of a rallycross conversion](https://racemarket.net/rallycross/rallycross-cars-for-sale/citroen-c4-wrx-supercar-i3576) and [vehicle study](../round369/README.md). The conversion helps distinguish the parts at the join. The arrangement behind the competition body remains an inference.
* **Pellam 4T** retains the dark mesh and curved rim on the bumper. The bonnet lifts above them. Shorter returns behind the extra driving lamps clear the rim as the bonnet starts to open. See the [front and three-quarter views](https://www.wrcwings.tech/2020/04/12/hyundai-accent-wrc-aerodynamics/) and [vehicle study](../round370/README.md).

All three retain their own badges and lettering. The backs of the pressings and the hinges are modelled to fit the game vehicles. The photographs do not establish the exact shape of hidden fasteners.

## Comparison against the drawings and photographs

The [12 grille landmarks](corners.csv) use the [same 163 cameras](alignment.csv) and image points as the vehicle studies. Each camera takes an unscaled point in metres from the front axle in the original right, aft and up coordinate system. The previous coordinates match vertices in Round 403 within 0.04 mm. New points come from the dark inner opening on Halvik, the intake contour on Caspen and the outer rim on Pellam. Both sides use the same profile.

| Grille | Views | Points | Mean error in 403 | Mean error in 404 | Improved | Worsened |
|---|---:|---:|---:|---:|---:|---:|
| Halvik 4T | 53 | 294 | 5.14 px | 3.78 px | 236 | 58 |
| Caspen 4T | 54 | 308 | 4.30 px | 3.14 px | 226 | 82 |
| Pellam 4T | 56 | 321 | 5.02 px | 4.10 px | 211 | 110 |
| **Combined** | **163** | **923** | **4.82 px** | **3.68 px** | **673** | **250** |

The [breakdown](summary.csv) separates 147 photo views and 16 drawing views. Mean error fell from 4.88 to 3.68 pixels on the photographs and from 4.24 to 3.69 on the drawings. Some points still fit worse. For example, on the Pellam drawings the 90th percentile rose from 9.86 to 10.14 pixels. These views were used for fitting. The measurements describe the grille region at each image’s working resolution. They cannot establish whole-car accuracy or a physical tolerance in millimetres.

## Attachment and motion checks

* The [previous distance](before.csv) measures the shortest direct distance between a grille and the moving bonnet skin. A support can span that distance. The [new checks](supports.csv) follow the individual pieces all the way to the bonnet or the bumper. All 58 inspected joins reached their specified support with the same panel and damage assignment.
* The [seam audit](seams.csv) found one continuous bonnet perimeter, two side seams and no misplaced edges per tested configuration. The [52 solid pieces](parts.csv) had outward winding, paired edges and no detected internal crossings. Thin pressed vanes and wire highlights are open surfaces. The lowest detail level omits the wire highlights.
* In [3,204 positions](sweep.csv) from fully shut to the hinge limit, the moving exterior cleared the surrounding exterior geometry. This covers two mesh resolutions with and without extra lights, including 10 samples concentrated at the start of each lift. The [damage exercise](damage.csv) ran 18 mounted states, 24 hinge movements and six bumper releases with no wrong owners or invalid position buffers.
* Across [24 headlamp faces](light.csv), 9,048 samples at lens vertices, triangle centres and edge midpoints cleared the body and lens returns. This test checks the standard headlamps on the front axis with optional night housings excluded. It measures interference, leaving the reflector appearance, switch timing and beam distribution for separate inspection.

## Browser checks

All [18 road builds](budgets.csv) stayed within 2,600–6,200 triangles. Actual results were 5,540–6,194 triangles and four vehicle draw calls at 576 headings. The [exterior checks](surfaces.csv) found no unassigned, collapsed or duplicate faces, no triangle altitudes below 5 µm, and no open or non-manifold edges on the combined body and glass. Narrow triangles elsewhere on the cars remain recorded in the last column.

[Browser capture](inspect.js) · [Regression tests](../../tests/grilles404.test.cjs)

All 774 project tests passed. The Solo run exercised the lighting switches, instrument playback and the 54-car inspection menu without a script error. The comparison loaded all 66 images at widths of 320, 360, 770 and 1,160 pixels without horizontal overflow.
