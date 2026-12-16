# Seed Rally 86 · Fleet review · Build 112

[Group A handoff](group-a.md) · [Group A comparison sheet](A.jpg) · [Measurements for every car](fleet.json) · [Earlier fleet references](../round106/models.md)

The largest saving is in the buffers used by the browser. Each of the 54 stock models needs less geometry storage. The suspension, brakes and shafts now update **37.5% fewer vertices**. The driving parameters and wheelbases are unchanged.

## Measurements

Each row below sums 54 separate High daytime builds. The game loads the cars it needs for a scene. A fleet total is useful for comparing builds and does not describe a single frame.

| Measure | Build 111 | Build 112 | Reduction |
|---|---:|---:|---:|
| Vertex attributes and index buffers, bytes | 175,846,072 | 138,146,980 | 21.4% |
| Per-model crease and weld arrays, bytes | 26,203,736 | 7,345,200 | 72.0% |
| Dynamic running gear vertices | 401,118 | 250,720 | 37.5% |
| Body, wheels, trim and glass triangles | 478,712 | 477,938 | 0.16% |
| Visible triangles including cockpit, crew and running gear | 1,310,423 | 1,305,497 | 0.38% |

The mean geometry allocation fell from 3.11 to 2.44 MiB per stock car. This includes alternate crew meshes and indices. It excludes textures, driver allocations, JavaScript objects and the shared normals workspace. The latter grows to fit the largest processed mesh in blocks of 4,096 vertices. The shade and dirt cache retains at most 24 variants. Both masks use normalized bytes on opaque meshes. Glass retains floats for windscreen fracture interpolation.

The running gear shares corners within each quad. The brake patterns, normals and moving parts retain separate vertices across hard edges. A check across all 54 models compared the corners of the old and new side faces at rest and after steering, wheel rotation, suspension travel and body roll. Position, normal and colour checksums agreed at both poses. The flat end caps now use perimeter fans. Panel and damage geometry keeps its original triangle layout, apart from targeted removal of redundant rim, bezel and grille surfaces.

## Browser evaluation

Each of the 54 factory rigs ran in Chromium with SwiftShader on High day, Very Low day and High with night equipment. The inspector matched WebGL's triangle and draw counts in all 162 single-camera passes. These are studio renders with the near crew visible, no shadows and no backfire. The night pass tests installed equipment under the same studio lighting. Mobile frame times, thermal throttling and full-stage GPU load still need device measurements.

The first three numeric totals after the car count are exterior triangles summed across a class. The last two columns are means per car on High day.

| Class | Cars | High | Very Low | High night | Visible triangles | Geometry KiB |
|---|---:|---:|---:|---:|---:|---:|
| B | 8 | 55,507 | 50,219 | 58,235 | 25,355 | 2,715 |
| A | 8 | 73,525 | 62,177 | 73,525 | 24,482 | 2,536 |
| F2 | 8 | 67,522 | 55,674 | 67,522 | 23,072 | 2,372 |
| WRC | 8 | 89,571 | 74,777 | 89,571 | 26,570 | 2,697 |
| R2 | 6 | 59,389 | 49,877 | 59,389 | 25,069 | 2,547 |
| G4 | 12 | 91,663 | 75,451 | 94,783 | 22,400 | 2,312 |
| SP | 4 | 40,761 | 38,929 | 40,761 | 22,613 | 2,332 |
| All | 54 | 477,938 | 407,104 | 483,786 | 24,176 | 2,498 |
## What the checks found

- **Geometry.** The exterior scan found no collapsed faces, invalid attributes, out-of-range panel spans or wrong wheelbases. Skin indices and weights passed on both crew levels, the body and the cockpit. No shell had non-manifold edges or winding conflicts.
- **Curved lamps.** The previous housing-centre test flagged 40 outward-facing triangles on the Acrobat 2T, Quintel 4T, Brenik 4T and Avocet 16T. Front facets now use their optical axis. Sidewalls retain the housing check. A test deliberately reverses a face to verify detection.
- **Overlapping surfaces.** Removed a second backing behind the Corvid F2 twin lamps, coincident grille bars on the Sorrel VE and hidden wheel-centre geometry on three vehicles. Touching caps between separate closed solids remain in place.
- **Lifecycle.** The inspector now uses the supplied car, counts visible material groups and excludes hidden levels. Removing a car releases each shared skeleton once. Switching quality preserves the exposed suspension on open-wheel cars.

## Remaining issues

1. **Shell boundaries.** All 54 raw shell and glass sets have open edges, ranging from 89 to 374. Counts are unchanged from Build 111 on High day. This check excludes liners and floor inserts. The model builders cut floor openings and panel seams, so an edge count alone cannot establish a visible gap. Inspect the underside, glazing seams and open panels before closing any edges.
2. **Legacy budgets.** On High day, 50 of 54 cars exceed their original authored triangle ceilings and all 54 exceed their old draw-call ceilings. A near car uses 9–11 calls, including four for the crew. The original targets remain visible in the report. The browser checks fail on geometry errors and report the legacy limits as advisories.
3. **Part coverage.** Across 43 cars, 46,988 triangles lie outside registered part ranges. The inspector now includes them in the totals. They pass the exterior triangle scan, but lack individual solid checks. Register the older bay fittings as they are replaced. All eight Group B models have full part coverage.

## Reproducing the review

Run `npm run verify` at the repository root, then start `npm start` and leave the server running. The browser tool uses Playwright and Chromium. It accepts `CHROMIUM_PATH` and `PORT` if needed. Run these commands in another terminal.

```sh
REPORT=high.json node tools/models.cjs --software --render
LEVEL=vlow REPORT=low.json node tools/models.cjs --software --render
REPORT=night.json node tools/models.cjs --software --render --night
node tools/compare-models.cjs high high.json
node tools/compare-models.cjs low low.json
node tools/compare-models.cjs night night.json
REPORT=plumbing.json node tools/models.cjs --software --plumbing
```

In [fleet.json](fleet.json), `before` describes Build 111 High day. The new `high`, `low` and `night` objects match the commands above. `exterior` includes the body, wheels, trim and glass. `authored` adds the cockpit. `triangles` and `calls` are the active colour pass. `geometryBytes` covers attributes and indices. `creaseBytes` covers retained per-model arrays. `boundaryEdges` is measured after welding positions on a 0.1 mm grid. `untagged` and `gearVertices` describe High day. The comparison tool accepts individual classes as well as the fleet.

## Group B archive

[Proportions and reference drawings](../round107/README.md) · [Bodywork](../round108/README.md) · [Cockpits](../round109/README.md) · [Drivetrains and controls](../round110/README.md) · [Intake and exhaust](../round111/README.md)
