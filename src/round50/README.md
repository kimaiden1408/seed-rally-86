# Round 50: source and tests

Laid on round 49 (`../round49`, not yet published). Not yet published.

1. **Every road as wide as it is** (`rw_survey.js`). Where a national survey reaches a page, each road of the course
   and of the network round it is read every 4 m:
   - France: IGN BD TOPO's carriageway widths and lane counts. Widths worked out from the lane count are left out.
   - Wallonia: the PICC's road edges.
   - The Netherlands: the BGT's carriageway areas.
   - Anywhere: the map's own road outlines.

   Readings are checked against their neighbours and the road's class. The course, its side roads and the network's
   ribbons are laid at those widths. Japan's survey was tried and left out: its edges take in pavements in some
   cities and not in others.
2. **Every real road laid once, the course a path over them** (`rw_share.js`).
   - A later pass over road already laid drives the first pass's road and is not drawn again.
   - Where the course crosses or rejoins itself it drives onto the earlier road, its own laid up to that road's edge.
   - Side roads: one each, and none closed across the course's own later road.
   - The course's own map ways are not drawn again beside it.
3. **Packs keep each road's parts' tags** (turn, bus and cycle lanes, parking, shoulders, sidewalks): not yet laid.

## What is here

- `patches/r50.py`: the patch script, applied to the round 49 builds.
- `patches/t50/`:
  - `rw_survey.js`: the surveys, reading a road, a pack's readings, widths from them, the builder's step.
  - `rw_share.js`: later passes and crossings marked, their heights, a car on them found on the earlier road, side
    roads kept.
  - `rw_net.js`: the network's ribbons and lines at their surveyed widths.
- `build50.sh`: both builds from round 49's, and the game's courses from `work/r50/packs`. `notes/stamps50.txt`.
- `harness/`:
  - `lib50.js`: round 46's harness with the survey servers allowed.
  - `enrich50.js`: the game's courses brought up to date: parts' tags, road outlines, survey readings.
  - `svcheck50.js`: each survey against the map's own widths in sample places.
  - `overlap50.js`, `overlap50b.js`: test courses that drive their own roads again (Turini; Monaco twice and a bit).
  - `share50.js`: later passes counted and checked (a car on them found on the earlier road; its surface against that
    road's); side roads; the crew.
  - `crew50.js`: the crew with three seeds.
  - `views50.js`: pictures along a course, any build.
  - `ui50.js`: the Real roads tab, building a course on the map (with the survey step).
  - `art50t.js`: the artifact offline.
- `results/`: what they printed; pictures (`pics50/`: round 49 against round 50; `ui50/`: the tab).

The write-up is `road-widths-and-network-2026-11.md`, also the project doc `claude/road-widths-and-network-2026-11.md`.
