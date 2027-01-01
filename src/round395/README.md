# Round 395 · Door mirrors and cabin pedestals

[Compare 48 views](study.html) · [Open Solo](Seed-Rally-86-395-Fleet-Solo.html) · [Previous round](../round394)

![Matching camera views of Sentai and Acrobat, with close-ups of Katana, Ronin and Quintel](details.jpg)

## How each mirror sits on the car

The exterior mirrors were moving with the correct doors, but there was air between the mounting feet and the painted door skins. On Bastion, for example, measuring to any part of the car gave 7.9 mm. The distance to the door metal was 27.8 mm. Each base now picks up the moving skin below the glass. The heads have a closed outer surface and a recessed face. Ronin has two separate arms with a gap between them. Each mirror can break away independently, including with the door open.

The source links below open the earlier studies with the reference photographs, drawings, competition variants and camera data. The third column gives the shortest original distance from the left assembly to its own door skin. After fitting, all 16 mounts intersect that skin. The last column measures one point per observation, the centre of the bounds of the housing, using the same camera and reference mark in both builds.

| Reference study | Change | Original gap (mm) | Marks | Mean error before → after (px) |
| --- | --- | ---: | ---: | ---: |
| [Sentai GT4](../round344) | Smaller swept black pod with a low nose | 12.62 | 12 | 27.05 → 11.06 |
| [Acrobat 2T](../round347) | Tall dark housing and sloped inner edge | 3.91 | 13 | 12.73 → 4.31 |
| [Katana Evo](../round348) | Shorter base and corrected winding around the glass | 30.24 | 19 | 13.86 → 10.37 |
| [Bastion RS](../round349) | Short stem and a tapered mount below the pane | 27.84 | 17 | 5.73 → 4.65 |
| [Kaiser 3R](../round350) | Curved shoulder and long white taper | 11.33 | 19 | 11.38 → 4.40 |
| [Ronin TX](../round351) | Compact oval head on two arms | 20.03 | 12 | 6.72 → 3.90 |
| [Hiryu 18T](../round352) | Wide housing and raised foot | 37.28 | 34 | 12.46 → 6.71 |
| [Esker KR](../round353) | Low red head, shorter post and door plate | 11.89 | 32 | 6.60 → 6.52 |

Across the [158 marks](alignment.csv), mean error fell from 11.28 to 6.53 pixels at an image width of 900 pixels. Of these, 132 moved closer. Esker's small change is within the uncertainty of placing a mark by eye. Individual photos include differences in paint, hardware, viewing angle and camera calibration. A centre measurement cannot establish the exact three-dimensional outline.

[Quintel 4T](../round363) retains the pair of inside mirrors seen on the early car. Both pedestals start in the outer shoulder of the crash pad. The [before and after measurements](pedestals.csv) show where the 55.11 and 55.30 mm gaps closed. The heads, instruments and glazing stay in place.

## Checks

* [Seating](seating.csv) covers both sides in high daylight and very low night detail. Each fitting is connected internally. Each individual solid in the eight pairs has positive volume and two opposite directed uses per edge at 0.001 mm precision. Contact with the door is deliberate. The smallest separation from side glass was 0.291 mm and the smallest clearance between a reflective face and its supports was 2.578 mm. No contact with the fixed exterior appeared at the 4,128 sampled hinge positions.
* [Damage](release.csv) covers all three detail settings by day and night. The [browser check](damage.js) compares 1,237,392 transformed vertices in 13 poses per door against the hinge transform. It tests a hit, a miss, separation from a loose door, another deformation, reload with one and then both mirrors lost, and repair. All 96 cases kept the lamps intact.
* [Exterior audit](surfaces.csv) covers 1,266,822 triangles across 54 builds of nine cars. It found no collapsed or same-facing repeated triangles, non-manifold shell edges or winding conflicts on the shell. The low openings on Sentai and the existing thin triangles remain. The [capture code](inspect.js) reads the assembled geometry in the running game.
* [Road budgets](budgets.csv) cover 1,728 headings. All stayed within each car's triangle range at four draw calls. The denser high-detail covers add up to 358 triangles per car. The road renderer uses the rebuilt visibility masks. These checks do not establish a frame rate on every device.

The [regression tests](../../tests/mirrors395.test.cjs) rebuild both sides and check winding, closure, symmetry, support contacts and lens clearance.
