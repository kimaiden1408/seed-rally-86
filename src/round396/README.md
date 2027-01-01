# Round 396 · Mirror profiles and door brackets

[Compare 52 views](study.html) · [Open Solo](Seed-Rally-86-396-Fleet-Solo.html) · [Previous round](../round395)

![Quintel, Sorrel and Acrobat from the same angles in the two versions](details.jpg)

## Door and mirror fit

Twelve pairs have new mounting faces. Each foot meets the painted panel on its own side. The lip, reflective surface, housing and support move with the door until the fitting breaks off. The tall competition mirrors on Acrobat and Katana keep their narrow faces. The two existing designs on Halvik and Caspen passed the same checks. Caspen's left and right mounts sit at different distances from the front axle.

Each car links to its source study. The [measurements](alignment.csv) project the housing onto the same views in both builds. The point is the centre of the housing bounds except on Vireo and Brenik, where it is the centre of the outermost 0.75 mm of the tip. The table gives the original left door gap and the mean distance to the reference marks at an image width of 900 pixels. The revised gaps were zero on both sides.

| Study | Detail | Gap (mm) | Marks | Mean error (px) |
| --- | --- | ---: | ---: | ---: |
| [Corvid F2](../round354) | The blue cover has round ends and a narrow neck that meets the black plate. | 13.46 | 32 | 6.37 → 5.60 |
| [Quintel 2.0](../round355) | The yellow box turns up slightly at the front. The thin black stalk sits on a short door plate. | 57.84 | 45 | 9.17 → 6.18 |
| [Sorrel VE](../round356) | The yellow outer edge is tall and nearly vertical. The upper and lower folds taper towards the black toe. | 27.91 | 41 | 13.26 → 10.71 |
| [Pavane 2S](../round357) | The black cover extends out from the mounting plate. Its top curves down towards the outer tip. | 41.98 | 26 | 7.63 → 7.41 |
| [Torvo 20](../round358) | A long, low taper runs all the way back to the edge of the triangular base. Only two calibrated marks were available. | 16.77 | 2 | 7.48 → 5.07 |
| [Linnet 20V](../round359) | The deep rectangular white housing stands away from the window on a slender post. | 47.68 | 6 | 4.08 → 3.94 |
| [Rhodon KX](../round360) | The wide cover has a nearly flat lower edge. The lower inside corner seats directly on the door plate. | 0.46 | 40 | 10.20 → 6.59 |
| [Vireo 4T](../round361) | The dark pod has an oval glass return and a low neck. The reference mark lies at the outer tip. | 7.35 | 49 | 5.37 → 5.35 |
| [Brenik 4T](../round364) | The white cap is wider at the rear and has a rounded nose. The reference mark lies at the outer tip. | 45.29 | 26 | 9.08 → 6.27 |
| [Acrobat 4T](../round366) | A tall dark head replaces the broad oval. A short lower arm turns inward to meet the foot. | 35.91 | 52 | 8.02 → 6.57 |
| [Katana 4T](../round367) | The long vertical edges have a slight lean and a narrow, rounded return around the pane. | 42.57 | 74 | 7.99 → 4.81 |
| [Halvik 4T](../round368) | The existing low white housing has a connected support on each side. Both passed the door-motion check. | 0.00 | — | Retained |
| [Caspen 4T](../round369) | The mirrors sit at different positions along the doors. Both supports remain on their original mounts. | 0.00 | — | Retained |
| [Pellam 4T](../round370) | The tall green housing rolls over the triangular cap. Its foot now extends down to the moving skin. | 5.40 | 114 | 10.90 → 9.21 |

Across 507 marks the mean distance fell from 8.99 to 7.02 pixels. 380 measurements improved. Camera fit, lens distortion and the choice of a point on the cover affect these readings. Torvo has just two usable marks. The small changes on Pavane, Linnet and Vireo are within marking uncertainty.

## Checks

* [Seating and motion](seating.csv) covers both sides on high daytime and very low nighttime builds. The supports are connected to the housings and the glass clears the nearest support by at least 3.222 mm. The closest approach to a side pane was 0.154 mm. Each solid has positive volume with two opposite uses of every edge. Across 7,224 sampled door positions no housing or support struck a fixed exterior surface.
* [Damage tests](release.csv) used the [running game](damage.js). The checks compare 1,745,640 vertex positions against the hinge rotation over 13 poses per side. The 168 cases cover a direct hit, a miss, release from a loose door, deformation, loading the saved damage and repairing it. The lamp state survived each release.
* [Surface checks](surfaces.csv) examined 1,766,532 exterior triangles in 84 builds. The combined body and glass remained closed with consistent winding. There were no collapsed or repeated triangles. Thin faces are counted separately in the last columns.
* [Road rendering](budgets.csv) stayed inside each car's limits across 2,688 headings, with four draw calls. Updated visibility tables cover the revised shapes. This measures geometry cost. Frame time also depends on the device and the rest of the stage.

The [automated tests](../../tests/mirrors395.test.cjs) build and check twenty pairs across rounds 395 and 396.
