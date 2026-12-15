# One world kit for every mode (December 2026, rounds 103 onward)

Requests (15 Dec, KST):
- 14:26: "Every terrain, roads, surfaces, road side geometries, vegetation, props, buildings, etc generating mechanisms should be best quality and shared across all game modes stages generated to provide identical quality of driving environment."
- 14:43: "Also, after that, build the system to analyze full game performance detailed for optimization."

Rounds 103 and 104 went live on 15 Dec 2026 with rounds 91 to 102 (artifact version 1797321276-99a3, build D104; website build 9FA2, commit 36cfa5d). Later rounds go to the test copy first and live when the user says "publish".

## Where things stood

The game builds its world three ways:

- **Rally stages**, generated from a seed, use the country kit (`LOOK` per stage type): trees by species with textured crowns that sway, shrubs, grass tussocks, fields and their walls, hedges and fences, houses by style, logs, and roadside drains and ditches by country.
- **Real-road courses** (the packs: Ouninpohja, Monaco, Hakone and others) use the same kit, placed from the map: the map's tree species (`RW82_TAXA`), rows, orchards, vineyards and woods.
- **Earth mode** had its own simpler set: five flat-shaded tree shapes, plain props, and no grass. Its buildings (storey heights, shop fronts, facade materials and roof shapes from round 100) are now the most detailed in the game.

Plan, one builder per part for every mode, a round each:

1. vegetation (round 103, done)
2. the performance analysis system (round 104, done: see `claude/performance-analyser-2026-12.md`)
3. buildings: Earth's builder for real-road courses and rally villages
4. roadside: ditches and drains by country, breakable signs, fences and rails in Earth; kerbs, sidewalks and car parks in towns everywhere
5. ground and road surfaces
6. then props and water

Each round is checked with the analyser (`harness/perf104.js` before and after, `tools/perfdiff104.py`). Its first runs point at the costs to keep in mind:

- The ground and road are the largest per-pixel cost on every course, so the shared surfaces (step 5) should also get a cheaper lower-setting version.
- Plants and far trees come next where there is forest.
- On the Earth in Paris: buildings with windows, road paint (276k triangles) and poles (167k triangles).

## Round 103 (test copy 1797314671-c3ba, 15 Dec)

**The Earth's plants from the country kit.** Each tree the map has is now grown the way a stage or real course in that country grows it:

- **The country's look:** the stage type whose country the place is like, the same one a real course there takes. Trees are in summer leaf to match the Earth's aerial photographs, except in dry countries.
- **The species:** the one the map names (genus or species), else one fitting the map's leaf type and leaf cycle, else one from that country's own woods (inside a wood) or its open ground (alone, in a row, on a street).
- **Palms** where they grow: the tropics, the arid belt and the warm west coasts.
- **Scrub** grows the country's shrubs.
- **Size:** as tall and wide as the map says, where it says.

Trees within 90 m of a road (60, 40 and 25 m on the lower settings) are grown in full, trunk to leaves, and drawn far off in their simpler versions. Trees deeper in are drawn as the stages' far woods draw theirs, one simple shape per tree. Each square's plants are one instanced pool per part, and only what can be seen is drawn each frame, as on a stage. Drawing reaches 1.7 km on High, 1 km on Medium, 520 m on Low and 260 m on the lowest setting. Trees are grown a few milliseconds' worth per frame, so a new square fills in over a second or two.

**Physics:** trees are now on every setting, and the car meets their trunks on every setting. Before, the two lower settings had no trees at all.

**Shared code:** the plants' materials now have one definition for all three ways of building, and the per-frame culling also runs where a world has only pools.

**Tests:**

- Ouninpohja's forest at eye level, High: 3.83M → 1.25M triangles; draws 357 → 324.
- The same view at the lowest setting: 255k → 292k triangles; draws 114 → 142. Trees are now drawn there within 260 m.
- Culling the pools takes 1.6 ms a frame (median) on High.
- The Alps drive (1.12 km, no hits) and the Gletsch race (278.4 s, no cuts) are unchanged.
- A rally stage looks the same as before.

## Round 104 (test copy 1797318990-f1dd, 15 Dec; live the same day)

The performance analyser: in the game (Settings > Performance analyser, Shift+F8, `?perf`) and as a test harness. Details and first results are in `claude/performance-analyser-2026-12.md`.
