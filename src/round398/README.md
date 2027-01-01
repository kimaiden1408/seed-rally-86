# Round 398 · Fog lamps and bumper fit

[Compare 115 views](study.html) · [Open Solo](Seed-Rally-86-398-Fleet-Solo.html) · [Previous round](../round397/README.md)

![The same cameras before and after fitting the front fog lamps on Sorrel VE, Linnet 20V and Vireo 4T](details.jpg)

## What the driver sees

The daytime cars have a mixture of covers, ducts and small recesses. Switching on the front fog lamps used to put a flat light in the vicinity of the cover. At high detail, twelve of the 46 lights were fully hidden by other surfaces and another seven were partly hidden. Thirteen were more than 12 mm from the nearest panel. On the left of Sorrel VE that distance reached 109.84 mm.

The switched insert now has a rim, a barrel and a back. A clipped rectangle fills the recess on Linnet and Rhodon. The projecting lamps on Sorrel and Katana 4T carry painted barrels. The yellow lens on Caspen sits ahead of its daytime blank. On the night version of Sorrel the paint and the dark rim now meet along a single ring.

The switch stands in for fitting the optional daytime lamp. Switching it off reveals the existing cover or duct immediately. The game does not simulate a crew fitting the hardware, a moving cover or a measured light distribution. The gallery shows the earlier view, the replacement, the open or covered pocket, a front view and the night equipment from the same build. Kaiser uses a wider night view to show the four driving lamps above its unchanged fog lamp pockets.

## Attachment and damage

The switched assemblies share the existing lamp mesh and follow the matching damage unit. Passive material on the barrel receives surface lighting. Only the lens emits light. On 21 cars both sets follow the front bumper. Bastion RS carries the pair in the fixed nose. Ronin TX carries the daytime pair on its bumper and the night pair on the removable lamp bar. The lamp keys used to restore damage are retained.

* [Daytime geometry](day.csv) records the two optical centres and the earlier and revised visibility for each side. Every added housing contacted the correct carrier with no contact against an unrelated damage unit. The sampling changed with the lens outlines. There were 734 blocked samples out of 2,336 before and zero out of 2,208 after at high detail.
* [Night equipment](night.csv) records the very low detail comparison. The largest link on the path from an optic to its carrier fell from 16.352 mm to 2.000 mm. The measurement follows a minimum spanning tree of distances between triangles up to the largest connected group on the carrier. It includes the offset of the luminous face above a lens. It differs from a direct housing contact test.
* [All lamps](lamps.csv) lists 276 lamps from 138 builds with high, low and very low detail in both kits. The 150 added housings each formed a closed volume with the lens, with matched edges and consistent orientation. All 12,880 forward samples and all 25,344 daytime samples across four directions were clear. Of 51,520 probes overall, 31 met nearby night equipment in the 24° inward view on Bastion and Corvid. The oblique check measures occlusion, including real overlap in the line of sight. It does not measure beam intensity.
* [Circuits](circuits.csv) and [hardware](hardware.csv) cover 1,797 state checks and 141 carrier removals. The [browser test](inspect.js) checks each side, both sides, the remaining bulb, repair, restoring a saved break, and removal of the bumper or lamp bar. The [unit tests](../../tests/lamps398.test.cjs) check the contours and the routing of the two kits.

## Geometry and rendering

The [surface audit](surfaces.csv) checked 3,036,888 triangles. It found no collapsed faces, same-facing duplicates, non-manifold shell edges or reversed shell seams. Halberd has 238 pre-existing open shell edges. The other 22 bodies in this set are closed with the glazing in place. Narrow triangles are reported separately. Compared with the previous round the change in inspected faces ranges from zero to 156 per build.

The [road budgets](budgets.csv) cover 4,416 headings. Every view stayed within the car's triangle budget with four draw calls. These are model counts. Frame rates on different phones, browsers and GPUs can still vary.

## Reference studies

The lamp positions use the archived front and corner photographs with the existing panel measurements. The gallery renders are generated from the game. Full source links and the earlier camera comparisons are in the following studies.

* [Halberd X4](../round338/README.md), [Acrobat 2T](../round347/README.md), [Katana Evo](../round348/README.md), [Bastion RS](../round349/README.md), [Kaiser 3R](../round350/README.md), [Ronin TX](../round351/README.md), [Hiryu 18T](../round352/README.md)
* [Esker KR](../round353/README.md), [Corvid F2](../round354/README.md), [Quintel 2.0](../round355/README.md), [Sorrel VE](../round356/README.md), [Pavane 2S](../round357/README.md), [Torvo 20](../round358/README.md), [Linnet 20V](../round359/README.md), [Rhodon KX](../round360/README.md)
* [Vireo 4T](../round361/README.md), [Quintel 4T](../round363/README.md), [Brenik 4T](../round364/README.md), [Acrobat 4T](../round366/README.md), [Katana 4T](../round367/README.md), [Halvik 4T](../round368/README.md), [Caspen 4T](../round369/README.md), [Pellam 4T](../round370/README.md)
