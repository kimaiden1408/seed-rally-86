# Nothing grows on a road (round 83, December 2026)

**Status: live since 10 December 2026** with rounds 83 to 85 together: the artifact as version `1796854826-26fe` (build D85A) and the website (build 21BB, commit `e07f2b0`, on GitHub Pages and the race server on Render). The page and all 56 courses fetched back from GitHub Pages and from Render match the build's by hash (`src/round85/results/fetchback85.txt`); the artifact's page and courses match by hash too. On publishing, the artifact server warned again that invited people outside the organisation can't open this version, because its page could not be reviewed (no reason given; as with rounds 75 and 82, whose page was live before it). People in the organisation and the website are unaffected. Round 83 went live inside round 85's builds, which carry it; its own builds (artifact 4B0F,
test copy version `1796740729-67a8`; website F4CB) were never published.

Request (8 Dec 2026, after rounds 78-82 went live): "Vegetations are all over the place on the roads."

## What was wrong

1. **Round 82 hid the planting's road test.** Its patch put a line comment (`// ...`) in the middle of a line of the
   planting's clearance test (`clearOf` in `plantStage`). Everything after it on that line became part of the comment:
   - the test of the course's own road (half its width, its clearance and the planting band's margin);
   - the test of a real tunnel's tube.

   From round 82 on, the woods and the scrub were planted on the road itself, on every stage, generated and real alike.
   Trees within reach of the road are made solid, so a car could hit one standing in the road.

   Why the checks missed it: the code stayed valid, so no error showed. The stage and car hashes cover the road's layout
   and the cars' physics, not the planting, and round 82's per-course checks counted trees without checking where they stood.
2. **The same mistake in the map editor's builder** (`rwBuildPack`). It hid round 59's points with their roads (benches,
   bus stops, hydrants and the like). A course made in the editor while round 82 was up keeps them in the older, less
   detailed form. Making it again with round 83 restores them.
3. **Older, on Real roads only.** The planting checked only the course's own road, its side roads' mouths and its pit
   lanes, never the map's other roads, paths and railways. Round 82's woods, reaching out to the far woods, made this much
   more common. Round 81 had it too: on Turini, 101 trees, 2 shrubs and 447 far stands stood on or within 6 m of another
   road or path.

## Counted

`harness/onroad83.js` builds each stage at high graphics and records every plant from every source:
- the woods and scrub by the road;
- the map's own trees, rows, orchards and vineyards;
- the fields' crops;
- the map's hedges;
- the far woods' stands, lone trees and hedgerows.

A plant counts as on a road when its trunk stands on the surface. For a far-woods stand (about 21 m across), it counts
when its centre is within 6 m of the edge.

| All 42 courses | Round 82 (live) | Round 83 |
|---|---|---|
| On the course's own road, its side roads' mouths, its pit lanes | 14,804 (11,905 trees, 2,896 shrubs) | 0 |
| On the map's other roads, paths and railways | 19,697 (10,072 far stands, 5,632 trees, 1,830 shrubs, 1,039 hedgerows) | 0 |

- **The worst on their own road:** Irohazaka 3,176; Haruna 1,352; Akagi 1,289; Stelvio 1,133; Usui 969; Turini 870.
- **Generated stages:** seed 1 had 111 plants on its road; now none. On six seeds, every plant is where round 81 put it
  (the same fingerprint of all positions, to 1 cm).
- **Courses made in the map editor:**
  - Kochel am See → Kesselberg: 461 on its road and 627 on others before; none now.
  - Lana: 18 and 149 before (orchard trees and hedgerows on its lanes); none now.

## What changed

- **The two comments are block comments now**, so the code after them runs again.
- **On a real course, plants keep off the map's other roads.** A new index holds the roads, paths and railways as the game
  draws them (each road's ribbon max(1.2, width) wide, a railway's ballast 3.2 m; bridges included, tunnels not), in
  cells of 16 m. Every planting keeps clear of them:
  - the woods by the road: 2 m from the edge; the scrub: 0.8 m;
  - the map's own trees and its rows of trees: set back to the verge, as by the course's own road (at most 2.6 m from
    where the map has them), or left out;
  - orchards: 1 m; vineyards' rows: 0.6 m, and cut where a road crosses them. Neither grows in a building or in anything
    else the scenery keeps clear;
  - the map's hedges, and the game's own fields' bounds, crops, vines and orchards on a real course: cut or kept off;
  - the far woods: no stand within 9 m of a road's edge (a lone tree stands there instead), no lone tree within 2.2 m,
    no hedgerow within 1.5 m.
- **A guard in the build.** `tools/linecomment_check.py` refuses a patch whose comment would hide code after it. It still
  finds round 82's two lines.

## Tests

- **All 42 courses:** no plant on any road, no page errors. The website build plants exactly as the artifact build
  (identical fingerprints on four courses and a seed).
- **Generated stages:** planted as round 81 planted them on six seeds.
- **Unchanged:** stage hash 890ffbd78ac8 (air off fa8afef7b331) and car hash 1ed4fc2f37cc (54 cars).
- **What it does to the woods:**

  | Course | Trees, round 81 | Trees, round 82 | Trees, round 83 | Solid trees by the road, round 82 → 83 |
  |---|---|---|---|---|
  | Turini | 16,271 | 25,760 | 22,430 | 7,094 → 4,059 |
  | Akagi | 18,652 | 32,296 | 26,614 | 8,001 → 3,134 |
  | 24 Hours | - | 21,742 | 17,206 | 3,001 → 945 |

  The extra solid trees in round 82 were the ones standing in the road.
- **Build time:** within the run-to-run spread (Turini 6.5-7.2 s; Ouninpohja, the longest, 20-25 s).
- **Pictures:** the same places on both builds (Stelvio, Turini, Monaco and a generated stage),
  `results/r83/before_after.jpg`.

## Builds and files

- **Artifact 4B0F** (on EEA5): index.html 71179d65afbc2d44dfff755ee3e45d92a9b57075d4a95e01adca4711f9bffcbd, 7,065,316
  bytes. Published to the private test copy 9d26e3e1-d801-4445-9fb2-b5e06018aebb (version 1796740729-67a8); only
  index.html changed.
- **Website F4CB** (on 373E): index.html 996f9b0d4c47ba06ffa7ba2b0d9c3c7f3db23063c4ed1feadeb72f6eceb6fe5e, 8,892,203
  bytes. Never pushed: round 85's website build 21BB, which carries it, went live instead.
- **Patch and build:** `patches/r83.py` (16 replacements), `patches/veg83main.js`, `build83.sh`.
- **Harness:** `harness/onroad83.js` (plants on roads), `shot83.js` (pictures), `editor83.js` (a course made as the map
  editor makes it).
- **Tools:** `tools/linecomment_check.py`.
- **Results:** `results/r83/`.
