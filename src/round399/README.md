# Round 399 · Windscreen, cowl and wipers

[Compare 96 views](study.html) · [Open Solo](Seed-Rally-86-399-Fleet-Solo.html) · [Previous round](../round398/README.md)

![The lower glass edge, scuttle and offset wiper arms at matched camera positions](details.jpg)

## Where the glass meets the body

This pass covers cars 11–38, from Acrobat 2T through Ouzel 16T. The dashboard ledge turns up behind the windscreen, meets the lower row of glass and rolls out to the fixed panel below the wipers. Each span follows the actual pane, including the bow across its width. The three joints between the four trim strips share their edges in opposite directions. The front edge and the rubber lip stay on the car when the bonnet moves.

Four cars still had a central stripe pulling the outer vertices of the lowest row into the middle of the pane. The [corner measurements](corners.csv) compare those vertices with the corrected model. The centre of the pane stays in place. These are widths between model vertices. They do not establish the factory dimensions of the glass.

| Car and reference study | Previous row | Revised row |
|---|---:|---:|
| [Acrobat 2T](../round347/README.md) | 380 mm | 1,400 mm |
| [Ronin TX](../round351/README.md) | 380 mm | 1,402 mm |
| [Hiryu 18T](../round352/README.md) | 380 mm | 1,420 mm |
| [Corvid F2](../round354/README.md) | 380 mm | 1,398 mm |

## Mounts and motion

* [Mounts](mounts.csv) compares the 56 front spindles at high detail. In the earlier build 50 crossed the glass. Each now touches the fixed scuttle or body. The smallest post-to-glass distance across the six configurations was 1.201 mm. The thinnest clearance from a spindle to a closed bonnet was 1.188 mm.
* [Cowl and bonnet](cowl.csv) covers 3,000 spans and 21,672 opening positions. The hinge axis rose by 20 mm on Acrobat and 37 mm on [Linnet](../round359/README.md). On [Caspen](../round369/README.md) the underside of the trim now folds behind the bonnet lip. No moving bonnet triangle hit the cowl strips, posts or parked mechanism at the sampled angles.
* [Arms and blades](wipers.csv) checks 43,344 positions. The spindle, bent arm, saddle and blade stayed connected. [Dunlin](../round373/README.md) retains the centres of its mounts with new offset arms. [Jacana](../round374/README.md) and [Ouzel](../round376/README.md) retain their own linkages. All three now carry the spindles in the lower detail versions.
* [Rain](rain.csv) compares the visible mechanism with the wiped area. All 2,037,168 samples matched the wet-screen calculation to within 0.001 mm on the projected plane. The check also compared the sweep times for 15,505,368 mask cells.
* [Blade paths](sweeps.csv) records the lower centreline of the four animated sections. These have 1.93–5.05 mm relief over the triangles of the glass. The sections represent the backing of the blade. A flexible wiping lip is still missing. The [contact list](contacts.csv) distinguishes the embedded supports from overlaps with the thin upper sun-strip graphics and edges on Corvid, Sorrel, Pavane and Dunlin.

## Geometry and rendering

The [surface check](surfaces.csv) examined 3,901,884 exterior triangles in 168 builds, using day and night equipment at three detail levels. All 28 shells with glass were closed and outward facing. The audit found no collapsed faces, same-facing duplicates, non-manifold shell edges or conflicting shell winding. Thin triangles are listed separately. The [change in face count](cost.csv) ranged from 72 to 120 per build. All [5,376 road headings](budgets.csv) stayed within the individual triangle budgets at four draw calls.

The [browser audit](inspect.js) uses the game meshes, hinge axes, blade transforms and rain map. The [regression tests](../../tests/cowls399.test.cjs) exercise the mount placement, stops and linked motion. These checks cover undamaged vehicles and the sampled positions. They do not establish exact production-car dimensions, all combinations of damage and moving parts, or frame rates on every device.
