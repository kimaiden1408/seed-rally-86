# Round 402 · Limber 4x4 exterior fittings

[Compare the builds](study.html) · [Open Solo](Seed-Rally-86-402-Fleet-Solo.html) · [Previous round](../round401/README.md)

Select one of 19 camera angles. Use **Split view** and move the divider to see how the same part changed. The gallery includes the three viewpoints of the supplied high-roof reference and sixteen closer inspections.

![The roof supports, side vent and front lamps in rounds 401 and 402](details.jpg)

## Photo comparison

The high-roof body retains the integrated cab, single door per side, asymmetrical mirrors and three overhead wipers. The revised locker ends 24 mm higher. The vent moves forward and its six rows leave room for the vertical latch and reflector. The round front lamps now have collars that turn back into the recess. The illuminated surface of the amber lens stops at the top of the metal shield. The grille openings are shallower, with wider strips of metal between rows. Both front numbers read left to right.

The [same three cameras](../round333/cameras.json) apply to both builds. In the [registration table](registration.csv), ac1–4 and gl1–4 are the four corners of the lower cover and the side vent respectively. The other four points are the side markers, latch and round cap. Coordinates are pixels from the top left. The error is the distance between a mark on the photograph and the corresponding point projected from the model.

| Reference | Points | Mean in 401 | Mean in 402 | Largest in 402 |
|---|---:|---:|---:|---:|
| 1 · 1,600 × 1,047 | 12 | 3.85 px | 1.02 px | 1.99 px |
| 3 · 1,440 × 811 | 12 | 3.66 px | 1.93 px | 3.30 px |

These marks were used to fit the parts. They measure agreement in the two views where the side is visible. Photo 2 guided the front grille and lights. The photographs do not establish the dimensions of hidden brackets or the precise shape of the back and right side. The [camera file](cameras.json) contains the angles for the gallery. The source photographs stay outside the game and repository.

## Mounts and damage

The rear roof posts previously hung 96.6 mm away from their nearest bracket. Each now sits on a footplate and reaches a top saddle. The door hinges meet their barrels without crossing the jamb. The fixed frame carries the front guard and rear step. The side panels keep their own hinges, catches and markers when other equipment is removed.

- [Fittings](fittings.csv) and [support contacts](supports.csv) cover 35 independently detachable units. Within each unit, triangles less than 0.05 mm apart count as connected. Each resulting group must touch its own underlying panel, ignoring unrelated removable parts. In both high detail by day and minimum detail by night, all 37 groups meet their support. Two roof units have separate feet on the same roof. The [coverage table](coverage.csv) measures distance to the supporting body. The earlier roof posts stood 187 mm above the roof itself.
- [Closed parts](closed.csv) lists 499 exterior solids in each detailed inspection. Each has paired edges, consistent winding and positive volume. The check excludes moving wheels, mechanical parts under the skin, open trim, lettering and light overlays.
- [Travel](travel.csv) samples the entire range of the bonnet, both cab doors and the rear leaf in 129 steps each. No triangle contacts with other exterior parts were detected in 1,032 positions. The test uses the recorded hinge and travel limit for each panel.
- [Damage checks](damage.csv) include releasing each fitting, opening the panels, checking lamp ownership and applying local impacts. Direct blows to the arch and ladder release those parts. The same impacts inside the openings leave them attached. The 114 checks passed with unchanged damage thresholds. The lamp type field uses the internal fixture names, including `none` for lenses with no primary beam.

## Browser rendering

[Six builds](budgets.csv) cover three detail levels in daylight and darkness. At 32 headings per build the road view used 5,687–8,302 triangles and four draw calls for the vehicle. The previous high-detail road peak was 8,175. The revised peak adds 127 triangles. The most detailed inspection model grew from 60,668 to 63,322 triangles. The smallest model retains the vent pattern but omits the folded slot returns.

The [surface audit](surfaces.csv) found no open shell edges, winding conflicts, non-manifold shell edges, collapsed exterior triangles or duplicate faces with the same winding. The 14 opposing pairs belong to the two-sided wiper detail. These geometry counts measure the vehicle alone. Performance still depends on the browser, device, stage and other vehicles.

[Geometry regression tests](../../tests/limber402.test.cjs) exercise panel edges, both roof supports, shield height and the simpler vent mesh.
