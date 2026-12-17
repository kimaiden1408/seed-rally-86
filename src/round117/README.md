# Seed Rally 86 · Fleet review · Build 117

[WRC starting models](wrc.md) · [Per-car measurements](fleet.json) · [Earlier fleet review](../round112/README.md)

Every stock car now uses two fewer draw calls in the near camera. All 54 models keep their Build 116 exterior and cockpit triangle counts. Driving parameters, wheels and suspension travel are unchanged.

## Browser measurements

Each row sums **54 separate studio renders** in Chromium with SwiftShader. High night mounts the available night equipment under the same studio lights. The near crew is visible, with shadows and temporary effects off. The inspector and WebGL agreed on calls and visible triangles in all 162 cases.

| Quality | Calls 116 → 117 | Reduction | Geometry bytes 116 → 117 | Reduction | Visible triangles 116 → 117 |
|---|---:|---:|---:|---:|---:|
| High day | 488 → 380 | 22.1% | 139,582,872 → 129,966,574 | 6.9% | 1,321,184 → 1,312,870 |
| Very Low day | 435 → 327 | 24.8% | 122,490,457 → 113,313,713 | 7.5% | 1,070,866 → 1,062,552 |
| High night | 488 → 380 | 22.1% | 140,592,648 → 130,976,350 | 6.8% | 1,329,816 → 1,321,502 |

Geometry storage counts attribute and index buffers for the stock rig, including both crew detail levels. Textures, transient allocations, driver overhead and the crease workspace are outside this measure. Individual Group A cars gained 8,674–14,758 bytes on High to keep cockpit shading correct when dented. The other 46 rigs got smaller on High. All 54 got smaller on Very Low.

### High daytime by class

Exterior includes the body, wheels, trim and glass. Visible adds the cockpit, crew and running gear. The last column counts previously unregistered triangles that now belong to a named part.

| Class | Cars | Exterior | Visible | Draw calls | Geometry bytes | Newly registered |
|---|---:|---:|---:|---:|---:|---:|
| Group B | 8 | 56,923 | 203,006 | 56 | 20,454,840 | 0 |
| Group A | 8 | 68,424 | 202,702 | 56 | 21,170,998 | 0 |
| F2 | 8 | 69,014 | 184,868 | 56 | 18,010,743 | 7,680 |
| WRC | 8 | 91,019 | 212,823 | 56 | 20,627,740 | 10,444 |
| R2 | 6 | 60,581 | 150,715 | 42 | 14,582,761 | 8,016 |
| G4 | 12 | 93,359 | 268,553 | 84 | 26,212,039 | 11,600 |
| Special | 4 | 41,241 | 90,203 | 30 | 8,907,453 | 868 |

## Repairs and checks

- **Crew.** Combined procedural materials into one draw and kept faces in a second draw. Both detail levels use packed static attributes. The mesh builder removes unused samples and skips collapsed faces only when coincident corners have matching skin influences. Separately animated seams remain independent.
- **Cabin damage.** Restored writable floating-point normals where Three recomputes them after a dent. Door cards and debris now decode packed colours. The browser dented and repaired 54 cabins and detached one door on each of 53 enclosed cars. The open Ballista V10 has no door to detach.
- **Running gear.** Repaired vertical links whose cross sections collapsed when their direction matched the reference axis. Box updates now transform eight corners and reuse per-rig working arrays. The stock scan found zero collapsed running gear faces.
- **Pipework.** Registered 38,608 triangles on 35 cars. Pipe walls, end caps and heat shields respect the enclosing assembly. Tight bends keep consistent winding. Both Group A and Group B passed the detailed plumbing checks. Flame cones share ring vertices and a single tip, reducing each from 540 vertices to 91.
- **Driving.** The motion check covered 142 wiper assemblies on 54 cars, plus lights, wet glass and replay. Short Very Low driving tests used touch input with WebGL 1 and keyboard input with WebGL 2. Both recorded zero lost simulation time. Software rendering tests cannot predict sustained FPS or thermal behaviour on phones.

## Open findings

1. All 54 shell and glass scans have 89–351 boundary edges after welding positions on a 0.1 mm grid. Counts are unchanged. There were zero non-manifold edges and zero winding conflicts in those scans. Inspect floor openings, panel edges and glazing against the liners before closing a seam. A boundary alone does not establish a visible hole.
2. On High, 50 cars exceed their original authored triangle limits and 54 exceed their draw-call limits. The inspector keeps the original budgets as warnings. A near car takes seven calls, except the Ballista V10 at nine. Check visible detail and browser cost together before reducing a model further.
3. [WRC](wrc.md) still uses shared cabin components and estimates. The roster and comparison views are ready for the next modeling pass.

## Repeat the checks

Run `npm run verify` and start the server with `npm start`. In another terminal with Playwright and Chromium available, run the commands below. Set `CHROMIUM_PATH` or `PORT` if needed.

```sh
REPORT=high.json node tools/models.cjs --software --render
LEVEL=vlow REPORT=low.json node tools/models.cjs --software --render
REPORT=night.json node tools/models.cjs --software --render --night
node tools/compare-models.cjs high high.json 117
node tools/compare-models.cjs low low.json 117
node tools/compare-models.cjs night night.json 117
REPORT=damage.json node tools/models.cjs --software --damage
node tools/models.cjs --software --group-a --plumbing
node tools/models.cjs --software --group-b --plumbing
node tools/motion.cjs --software
node tools/browser.cjs --software --touch --webgl1
node tools/browser.cjs --software
```

[The data](fleet.json) pairs each Build 117 mode with its Build 116 measurements under `before`. The `authored` count adds the cabin to the exterior. `creaseBytes` records the per-rig crease arrays separately. `issues`, `gearVertices` and `crewLevels` describe High day. The comparison tool subtracts the selected baseline from the current report. Omit the final argument to use the archived Build 112 baseline.

## Model archive

**Group A** · [Cockpits and mechanical layout](../round113/README.md) · [Bodywork](../round114/README.md) · [Wings, lights and wipers](../round115/README.md) · [Reference views](../round116/README.md)

**Group B** · [Proportions](../round107/README.md) · [Bodywork](../round108/README.md) · [Cockpits](../round109/README.md) · [Drivetrains](../round110/README.md) · [Intake and exhaust](../round111/README.md)
