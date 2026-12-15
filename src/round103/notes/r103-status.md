# Round 103 status (15 Dec 2026, KST)

State: TEST COPY only - artifact 9d26e3e1-d801-4445-9fb2-b5e06018aebb version 1797314671-c3ba (D103, index.html
sha256 acbb93ca103bcb3d...), published 15 Dec 15:04 KST. Website page work/site103 (stamp EF57 on 5855) NOT pushed. Live
is still round 90.

Request (15 Dec 14:26 KST): "Every terrain, roads, surfaces, road side geometries, vegetation, props, buildings, etc
generating mechanisms should be best quality and shared across all game modes stages generated to provide identical
quality of driving environment." Then (14:43): "Also, after that, build the system to analyze full game performance
detailed for optimization." Plan: one builder per part for every mode, a round each - vegetation (103), the performance
analysis system (104), buildings, roadside, ground and road surfaces; then props, water.

Builds: ./build103.sh [site] (art103 = art102 + patches/r103.py, D102 -> D103). r103.py inserts patches/e103net.js
(worker) and patches/e103page.js (page, before roadTex). Parts: code, trees, shared, earth.

What changed:
- The stages and the real courses already shared the country kit (SPECIES/growTree, plantGeos, the plant shaders,
  InstPool, FAR_TREE/farStandGeo, LOOK, RW82_TAXA). The Earth had its own five n97 shapes. Now:
  - worker (treesOf, every setting): per tree five Int16 (n103Put): cx 1 lone / 2 row / 3 wood / 4 scrub / 5 street,
    + leaf type << 3, + leaf cycle << 5; genus/species index + 1 into tgen; height dm; crown dm; distance to the nearest
    road's line (8 m chamfer field n103RoadField, m to 250). Message: trees (as before), tmeta, tgen.
  - page: e103Plants per square - look e103Look (rwLookFor at the square's middle, summer unless dry), palms' share
    e103Palm (n97TreeCtx's); kind e103Kind (shrubs in scrub 70 %, palms, rw82Kind on the map's tags, else the look's
    forest / open lists); size from the map's height and crown via rw82Fit/rw82Scaled, else by cx. Trees within
    e103Lv().full of a road (high 90 m, medium 60, low 40, lowest 25) grown in full (growTree into plantParts), the rest
    one far shape each (farStandGeo built at FAR_TREE's height, farLook colours, farMat as the far woods'). Grown 24 at a
    time, 4 ms a frame (e103Step in EARTH.tick). Pools per part and per far species (e103Pool -> InstPool.make with a
    flat matrix array; P.dmax: high 1700 m, medium 1000, low 520, lowest 260); placed again on a rebase (e103Place,
    from the square's own places), dropped with the square (e103Drop). n97 trees no longer drawn; their places stay
    in g.userData.trees for the trunks (treeIndex), now on every setting.
  - shared: plantMat(k) - the plants' materials, one definition (flushPlants uses it); InstPool.make takes a flat
    Float32Array of matrices; cullPools honours a pool's own reach (P.dmax); cullChunks runs when there are pools but
    no chunks (the Earth has none).
- Physics: trees' trunks are met on every setting (before, the low and lowest settings had no trees at all).

Tests:
- Ouninpohja forest (61.78, 25.03), eye level: high 3.83M -> 1.25M triangles, draws 357 -> 324 (plants 348k, far
  trees 347k); lowest 255k -> 292k triangles, 114 -> 142 draws (trees now drawn there, within 260 m). Per-frame pool
  culling at high: 1.6 ms median, 2.2 p90 (631k instances, 138 pools); lowest 0.2 ms.
- Pictures: Ouninpohja spruce/scots/birch as the real course; Paris plane trees; Hakone cedars and pines; Miami
  broadleaf with palms (25 %).
- Alps drive 1.12 km no hits; Gletsch race 278.4 s, 0 cuts (website EF57). A rally seed stage renders as round 102
  (2215 of 921600 pixels differ); the Ouninpohja real course differs run to run in round 102 too (its planting).
