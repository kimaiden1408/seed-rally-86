# Round 401 · Wipers, glass and moving panels

[Compare 130 views](study.html) · [Open Solo](Seed-Rally-86-401-Fleet-Solo.html) · [Previous round](../round400/README.md)

![Where the arms attach on Limber, Hiryu and Felucca](details.jpg)

## Two cab roofs

[Limber 4x4](../round333/README.md) keeps the two-door high body from the three supplied photographs. The three posts move 11 mm down the plane of the windscreen. Each cap has one mounting block, with room between the rail fasteners. The revised arms park closer to the line of the upper seal. The sweep limit is 82°. The visible working length is 294.65 mm after allowing for the available height of the pane.

| Photo | Width | Mean [pivot error](limber.csv) in pixels | Mean [blade end error](park.csv) before | After |
|---|---:|---:|---:|---:|
| 1 | 1,600 | 2.73 | 12.72 | 6.03 |
| 2 | 600 | 5.75 | 23.46 | 16.85 |
| 3 | 1,440 | 3.96 | 19.06 | 14.24 |

The [original camera calibrations](../round333/cameras.json) are unchanged. Across nine pivot marks the mean distance fell from 4.91 to 4.15 pixels. Across 18 estimated blade ends it fell from 18.41 to 12.37 pixels. These comparisons use native image sizes. The blade ends are small and partly obscured, especially in the front view. These are projections of the rendered mesh using the same photographs used for fitting.

On [Caisson 6x6](../round330/README.md), the revised [blocks, rail and centre trim](header.csv) sit clear of both panes. The old covers were 10.45 mm from their spindles. Each now touches both its post and the header and clears the glass by 7.67 mm. The 39 mm centre trim sits inside the 42 mm opening.

## Bonnet edges and front glass

The [mounts](mounts.csv) include 30 front pivots on cars 39–53 and three rear pivots. In the previous build, 27 front pivots and all three rear pivots crossed the glass. The front spindles now clear it by at least 4.73 mm and the closed bonnet by at least 7.52 mm. The [bonnet check](cowl.csv) includes 13,158 positions, with the two front assemblies on Bastion and Hiryu kept as controls.

* [Xebec](../round318/README.md) retains its single arm. Its upper shoulder stays on the body. On [Lugger](../round319/README.md) and [Tartane](../round320/README.md), both skins of the bonnet end before the mounting strip. [Felucca](../round324/README.md) has a shorter rear cut and six slats following the raised outlet. The panel edges and hinges on [Yawl](../round328/README.md) and [Palanquin](../round332/README.md) also leave room at the scuttle.
* The [sweep test](sweeps.csv) samples 1,382,364 points. The longer blades on Xebec and Palanquin now use six and eight articulated sections. Their largest measured gaps fell from 7.71 to 5.28 mm and 9.80 to 5.93 mm, respectively, compared with the four-section trial. The other blades retain four sections. The [rain effect](rain.csv) tracks the moving assembly at 1,236,852 positions, with 9,255,342 mask cells checked for timing.
* On [Carrack](../round323/README.md), Felucca, [Barque](../round325/README.md) and [Ketch](../round326/README.md), the lettering and band follow the inside of the windscreen. The [damage check](ejection.csv) covers 120 states. Removing the glass removed all 6,498 associated print triangles across the 24 builds. Other glass and surrounding body panels remained.
* [Pinnace](../round321/README.md), [Shallop](../round322/README.md), [Galliot](../round327/README.md) and [Polacca](../round329/README.md) have new fixed mounting points and paired arms. [Articulation](wipers.csv) and [contact measurements](contacts.csv) cover all 17 cars in this round.

## Moving rear glass

The spindles on [Bastion RS](../round349/README.md), [Hiryu 18T](../round352/README.md) and Palanquin move with the hatch. Each [rear arm](rear.csv) can still sweep when the hatch comes loose. The [heater lines](film.csv) on Bastion and Hiryu follow the interior of the rear glass. [Hatch contacts](hatch.csv) record the parts touching each spindle.

The [damage and reload test](lift.csv) tracked 1,067,040 vertex positions over 3,510 poses, including a loose panel restored from a saved state. Maximum departure from the independent hinge and arm calculation was below 0.0001 mm. This is a check of animation consistency.

## Geometry and cost

The [surface check](surfaces.csv) covers 2,045,688 exterior triangles in 102 builds. All 17 shells in this set were closed, with no non-manifold edges, winding conflicts, collapsed faces or same-facing duplicates. Opposing faces are the touching ends of separate blade sections. Very thin faces are counted separately. The [face count](cost.csv) changed by −88 to +247. All [3,264 road views](budgets.csv) stayed within their individual budgets at three or four draw calls.

[Rounds 399](../round399/README.md), [400](../round400/README.md) and 401 cover all 53 vehicles with conventional windscreens. [Ballista](../round334/README.md) has an open cockpit. The lower centreline of each front backing strip ran 1.37–6.77 mm above the pane in this set. The flexible wiping lip remains to be modelled. Passing these checks does not certify every other attachment, factory accuracy or performance on every device.

[Mesh and rain check](inspect.js) · [Screen ejection](loss.js) · [Hatch motion](hoist.js) · [Regression tests](../../tests/hatches401.test.cjs)
