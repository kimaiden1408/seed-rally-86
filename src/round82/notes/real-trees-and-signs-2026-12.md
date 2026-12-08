# Real roads: trees and signs from the map (round 82, December 2026)

## Status
- **Live since 8 December** (22:26-22:33 Korea time), with rounds 78-81, on which it was built.
  - **Artifact**: version `1796736469-5bb6` of "Seed Rally 86", build EEA5. Its page (`012ab317…`) and all 42 course
    files (13 of them new, from round 79) were read back by hash and match the private test copy's. The other files are
    unchanged.
  - **Website**: commit `b5aa3c8` on `main`, build 373E. The page (`a1bad56e…`) was fetched back from GitHub Pages and from
    the race server on Render. Render's brotli and gzip copies unpack to it, and all 42 course files and `config.js` match
    (`src/round82/notes/fetchback82.sh`).
  - **Race server fix** (commit `ec47092`). The first fetch-back found Render answering "Not found" for
    `real/silverstone_international.json`: the server took course-file names of up to 24 letters, and that name (round
    79's) has 25. It now takes up to 40. After the fix all 42 match on Render too. Nothing else in `server.js` changed.
- Race Friends is at version 25 (from round 79): a page still on round 77 must reload to race.
- The artifact server warned that invited people outside the organisation can't open this version, because its page
  could not be reviewed. No reason is recorded; the cause it suggests (hundreds of `data:` URIs) doesn't apply, as the page
  has one. People in the organisation and the website are unaffected. Round 75's page had the same problem, round 77's
  did not.
- The private test copy (`1796732371-a7ec`) holds the same page and courses.

**What this round does.** Every real course draws its plants and road signs from what OpenStreetMap records. That covers the bundled courses and every course a player makes in the map editor, anywhere in the world, built by the same code path. The game's own generated stages are unchanged.

## Why OpenStreetMap, and what was dropped
The round first tried per-tree placement from satellite-derived canopy height:
- Meta's CHMv2, 1.2 m
- leaf cycle from Copernicus Sentinel-2 greenness with leaves on and off
- French species from IGN BD Forêt

Against aerial imagery at Turini it put trees and leaf types in the right places. But it only ran offline on our side, and the canopy data's server refuses browser requests (no CORS headers; the preflight gets 403). So the map editor could never use it for a player's course. As the user asked, the round uses the map's own data instead, and **none of the canopy work ships**.

## What the course builder keeps now
The builder is `rwBuildPack`, used by the map editor; the bundled packs were enriched through the same code (`rw82Extras`). Its box query adds: signs hung on ways, level crossings, traffic calming, hazards, shrubs, places and mountain passes. Each pack gains:
- **vg**: woods, scrub, orchards and vineyards whose tags say what grows there (leaf type, leaf cycle, genus or species, an orchard's `trees=*`, crop), with their outlines.
- **tr**: every mapped tree, with species, height, crown diameter, girth, leaf tags and denotation.
- **trw**: rows of trees, with their tags.
- **sg**: level crossings, traffic calming, point hazards, milestones (distance, road number), guideposts, mountain passes (name and height), places (names, used for town boards), and signs hung on ways.
- **nt**, per road by OSM id:
  - speed limit, per direction, and why (`maxspeed:type`, `source:maxspeed`, `zone:traffic`)
  - overtaking
  - height, weight and width limits
  - hazard, priority, one-way, name, ref
  - signs hung on the road

## Plants
- **Woods.** Round 46's planting stopped about 32 m from the road: the road-point search ends there, and planting refused points past it. That left a bare ring out to the far woods at 115 m. On real courses:
  - trees now stand past that ring, thinned with distance and by graphics setting;
  - the far woods take over from 85 m and fully from 150 m;
  - each tree is of the kind its wood's tags say (genus or species; else leaf type × leaf cycle among the country's own trees; else the country's mix);
  - far stands are evergreen or deciduous to match, so deciduous woods are bare in winter.
- **Mapped trees** stand where they are mapped, at the tagged height and crown width. Girth sets the trunk. One mapped over the road edge is set back to the verge, as an avenue tree would be.
- **Tree rows** are planted along their lines: every 6 m for poplars and cypresses, 5 m for fruit, 8 m otherwise. None goes where a mapped tree already stands.
- **Orchards** within 120 m of the road are planted in rows along the plot's longest side. Fruit kind, row and tree spacing and height come from `trees=*` (apple 4.5×3.5 m, olive 7×6 m, citrus, cherry, walnut, palms and others). **Vineyards** get vine rows 2.4 m apart.
- **Hedges and scrub** are as before; mapped shrubs use the country's shrubs.

## Signs
Every sign is placed on the side of the road the country drives on, facing the traffic it is for.

**Signs the map records** are each placed where mapped:
- point signs with their direction, or forward/backward along their road;
- signs hung on a way: at its start for its own direction, at its end for the other;
- stop and give-way signs, on the side roads they govern;
- city limits.

Codes are read in the national numberings of DE, AT, CH, FR/MC, BE, NL, IT, PL, CZ, ES, FI, SE, NO, GB/IE, US/CA (MUTCD), JP, KR, AU/NZ and BR, and in OSM's own words.

**Signs the road tags imply** go at the exact points:
- **Speed limits:** where the limit changes, one sign for each direction showing the limit being entered. Zone limits get zone signs and end-of-zone signs.
- **Town boards** replace a speed sign where the change is a town's limit:
  - when the map tags it as an urban rule;
  - or, inferred (see below), when the change is to or from the country's town limit (50 km/h in most of Europe) at the edge of the houses: dense on one side, few on the other.
  The name comes from the nearest place the map names. Leaving a town for a limit other than the country's default, that limit's sign stands there too.
- **Restrictions and hazards:**
  - no-overtaking signs and their end;
  - height, weight and width limits and tagged hazards, where they begin;
  - point hazards, 40 m ahead. A mapped curve becomes a left or right curve warning from the road's own bend.
- **Level crossings:** St Andrew's crosses at the rails each way, with the warning 150 m ahead (50 m in towns).
- **No entry** at the mouth of a one-way road that can't be entered from the course.
- **Other boards:** mountain pass boards with name and height, milestones, guideposts.
- **Not used on circuits:** none of these are added where most of the course is a raceway.

**Faces in each country's design:**
- warning signs: white triangle, yellow triangle (FI, SE, NO, PL, KR), or yellow diamond (Americas, JP, AU/NZ, IE);
- speed limits: a red disc, the yellow field in FI/SE, Japan's blue figures, or the US and Canadian boards;
- STOP / PARE / ALTO / 止まれ / 정지, YIELD / GIVE WAY / 徐行;
- town boards in national colours (DE yellow, FR white with red border, NL and CH blue, US green CITY LIMIT);
- chevrons; milestones (French bornes coloured by road class, US mile markers).

## What the map has on the 42 bundled courses
- **Woods:** 188 tagged areas; 185 say leaf type or cycle, 5 give a genus or species. One orchard is tagged with its fruit.
- **Trees:** 1,420 mapped trees (192 with species, height or leaf tags) and 59 tree rows. 17 courses have no mapped trees at all, including Turini, Stelvio, Transfăgărășan, Ouninpohja, Pikes Peak, Akagi, Irohazaka and Usui.
- **Signs:**
  - 168 mapped point signs plus 17 hung on ways; 16 courses have none.
  - 4,225 roads with sign-relevant tags, 1,221 of them with speed limits.
  - 183 hazards (all curves, on Transfăgărășan), 110 guideposts, 175 places, 31 traffic-calming points, 9 milestones, 6 level crossings, 5 passes.

**Signs placed (all 42, high graphics):**
- 230 mapped;
- 172 hazard warnings (Transfăgărășan's curves);
- 39 guideposts, 35 no-entry, 28 speed limits;
- 5 milestones, 4 pass boards, 3 limit signs.

Examples:
- **Monaco:** 45 mapped, 14 no-entry, 4 speed, 2 limits.
- **Bollène:** its two real town boards.
- **Stelvio:** 2 speed, the pass board, a milestone.
- **Transfăgărășan:** 172 curve warnings, 4 speed, the pass.
- **Pikes Peak:** 14 speed, 4 mile markers.

**Plants placed:**
- 1,385 mapped trees and 1,238 row trees;
- woods trees on every course, out to the far woods.

## What the map does not record (so it can't be exact)
- **Trees inside woods.** Woods are outlines, so the trees within them stand where the planting puts them. Their kinds follow the tags, and heights are random within 7–17 m as before. Only individually mapped trees stand exactly where they really are.
- **Unmapped signs.** Most rural signs aren't mapped: curve warnings, chevrons, reflector posts, direction signs. None are added where the map says nothing. The one inference is the town board at a built-up edge, described above.
- **Exact speed-sign positions.** A speed sign stands where the map splits its ways. Mappers usually split at the sign, but not always.
- **Field crops** are still the game's own layout within the map's farmland.

## Tests
- **The game's own stages are unchanged:** stage hash 890ffbd78ac8 (air on) and fa8afef7b331 (air off), and car hash 1ed4fc2f37cc (54 cars), identical to round 81.
- **All 42 courses** build without page errors at high graphics.
- **Editor-built courses**, made live through `rwBuildPack`:
  - **Kochel am See → Kesselberg (DE):** the town's end and entry boards, the 60 limit beyond, a no-entry and the guideposts.
  - **Lana (IT):** about 5,700 apple trees in their orchards' rows, 79 vine rows, and 11 mapped stop and give-way signs.
- **Cost on heavily wooded courses:**

| Course | Graphics | Trees, round 81 | Trees, round 82 | Instances, round 81 | Instances, round 82 |
|---|---|---|---|---|---|
| Turini | high | 16,271 | 25,760 | 177k | 311k |
| Akagi | high | 18,652 | 32,296 | 67k | 116k |
| Turini | lowest | 9,286 | 11,611 | 102k | 141k |
| Dragon | lowest | 15,398 | 19,861 | 65k | 83k |

  Build time is up by about 1–2 s on forested courses. The automatic graphics setting steps down on slower machines.

## Builds
- Artifact build EEA5 (on FB38) and website build 373E (on 45FE).
- Live since 8 December with rounds 78-81 (see Status); the private test copy is version 1796732371-a7ec.
