# Round 397 · Door glass and window frames

[Compare 48 views](study.html) · [Open Solo](Seed-Rally-86-397-Fleet-Solo.html) · [Previous round](../round396)

![Katana Evo, Hiryu and Katana 4T with the same doors open at the same angle in each build](details.jpg)

## What moved

A closed door could look correct even when the lower edge of its glass had no connection to the door. Opening it revealed a strip left on the body. On other cars the window moved with its seal but the seal separated from the door.

The [fleet survey](fleet.csv) covered all 128 moving side doors in high and very low daylight detail. It found 80 affected doors on 30 cars, from Veloce HR through Ouzel 16T. On 54 of those doors the glass failed to meet any moving surround. On the other 26 it touched a frame that stopped short of the skin. The gaps along the shortest connections were 4.10 to 27.92 mm.

The repair moves the lower channel with its door. On framed doors it also separates the moving sections of long window surrounds at the door cuts. Sentai GT4 and the two Acrobat models keep a frameless upper edge. The rear of the seal on Acrobat 4T ends at the pane, leaving the pointed tip of the pillar in place. On Katana Evo the shoulder rises above the previous cutoff, so both halves of the sloping panel now move together.

[See the front and rear door map](ownership.png)

| Door | Gap before (mm) | Joined glass edges after |
| --- | ---: | ---: |
| Veloce HR rear left | 4.10 | 54 |
| Sentai GT4 front left | 13.52 | 22 |
| Katana Evo rear left | 11.53 | 85 |
| Hiryu 18T front left | 27.92 | 45 |
| Acrobat 4T front left | 19.42 | 9 |

The [connection table](connections.csv) shows all 80 doors. The gap is the longest individual link needed to connect the triangles of the moving surface by the shortest available links. After the repair every door has one connected surface using shared edges at 0.01 mm precision. Touching at one corner alone fails the check.

## Verification

* [Closed shape](closed.csv) compares all 338,018 high-detail outer shell and glass triangles with the original survey. The door assignment changed on 7,212 faces. No glass assignment or vertex position changed.
* [Motion](motion.csv) covers all 480 combinations of door, detail and lighting on these cars. The [browser test](doors.js) compared 5,990,088 positions from the game's detached panel geometry with its hinge transform in 13 poses. Maximum error was below 0.000065 mm. Each door retained a single surface and a continuous boundary without branches.
* The geometry check sampled 129 opening positions per combination, from 0.001 radians to the individual stop. No crossing with the remaining outer shell, neighbouring closed doors or glazing was found in 61,920 poses. It tests the skin and panes with one door open. Interior furniture, small trim, two doors opening simultaneously and arbitrary crash deformation fall outside this check.
* The [surface audit](surfaces.csv) examined 4,090,846 triangles across 180 builds. There were no collapsed or same-facing repeated triangles, non-manifold shell edges or inconsistent shell winding. The existing lower openings on Veloce and Sentai remain. Thin faces are recorded separately.
* [Road rendering](budgets.csv) retained the earlier counts for all 5,760 headings in this set. Each used four draw calls. The [tests](../../tests/doors397.test.cjs) cover side selection, framed and frameless doors, fixed quarters, the shared seal and the small rear corner on Acrobat 4T.

The gallery shows the open door at 46.4° using the same camera in both versions. The side map uses a separate scale for each car so the window boundaries are legible.
