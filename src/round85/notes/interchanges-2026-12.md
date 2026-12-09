# Interchanges and junctions (round 85, December 2026)

**Status: live since 10 December 2026** with rounds 83 to 85 together: the artifact as version `1796854826-26fe` (build D85A) and the website (build 21BB, commit `e07f2b0`, on GitHub Pages and the race server on Render). The page and all 56 courses fetched back from GitHub Pages and from Render match the build's by hash (`src/round85/results/fetchback85.txt`); the artifact's page and courses match by hash too. On publishing, the artifact server warned again that invited people outside the organisation can't open this version, because its page could not be reviewed (no reason given; as with rounds 75 and 82, whose page was live before it). People in the organisation and the website are unaffected. The private test copy (`1796833316-aaf5`) holds the same page and courses.

Request (9 Dec 2026, 22:24 KST): "Highway Junctions and Interchanges should be connected accurately since current
Japan highways overlapped roads are all messed up. Implement real IC, JC/JCT, Ramp, Exit, Merge, Diverge,
Mainline/Throughway, Acceleration lane, Deceleration lane, Frontage road, Service road, Overpass/Underpass, TG, SA, PA,
Conzone, etc accurately."

Reading taken: "Conzone" in the Korea Expressway sense (콘존): the stretch of a highway between one node and the next
(an interchange, a junction, a toll barrier, a service or parking area), shown while driving.

## What was wrong

The Japanese courses' networks were a tangle where expressways meet. Four causes, all fixed:

1. **Widths.** Japan's urban expressways (Shuto, Hanshin, Nagoya, Fukuoka, Kitakyushu, Hiroshima, Kyoto) were laid as
   wide as national expressways: 3.5 m lanes and 1.75 m shoulders, 10.5 m for two lanes. They are built to the urban
   class: 3.25 m lanes and shoulders of about 0.75–1 m, 8.2 m for two lanes. Neighbouring carriageways overlapped by
   metres.
2. **Lines closer than the roads' widths.** The map draws many slip roads and parallel carriageways a few metres from
   the course's centre line. Shiodome's entrance runs 2.1–2.4 m from the C1's line for 380 m.
3. **Heights.** The map's layers only say what passes over what at a crossing. Decks running alongside or over the course
   at a shallow angle were laid 1–5 m above or below it, through its surface.
4. **A drawing bug.** Network decks were kept off "the ground" by a height that includes the course's own surface, so a
   deck passing under the course was lifted up to the course's surface wherever it passed under it.

## What the game does now

**Junctions with the course** (merge, diverge, acceleration and deceleration lanes)
- Where a slip road or another expressway leaves or joins the course, the course gets a speed-change lane with its taper,
  as long as the country's design rules give for the road's speed:
  - Germany, Austria, Switzerland: 250 m deceleration, 250 m acceleration;
  - France, Italy, Spain: 200 m and 250 m;
  - Japan: 100–180 m by design speed.
- The slip road's own lane runs beside the course to its nose, with the painted gore and a crash cushion at a diverge's
  nose. The slip road is held level with the course to there and eased into its own heights after it. The course's
  parapet, rail or barrier moves out to the lane's edge. The slip road is closed just past its nose (the course stays
  the course).
- A merge and the next diverge on the same side less than about 200 m apart become one weaving lane.
- New this round:
  - a slip road the map draws over the course's edge all the way from its start beside it is taken as starting there
    (Shiodome's entrance is now a 380 m acceleration lane);
  - a lane that would run into a tunnel ends short of it, at least 80 m from the junction.
- C1 outer loop: 19 junctions, 17 lanes.

**Overpass and underpass: the network's decks clear of the course** (`rw85Clear`)
- A deck that crosses the course (over it, under it, or along it at a shallow angle) is lifted or dropped until its top
  is 6 m from the course's. That leaves a 1 m girder and the 4.7 m clearance Japan's and Germany's standards keep. The
  change eases in and out at no more than 5 % and is carried on into the decks it meets. Nothing moves where a deck
  meets the ground, the course, or a road on the ground.
- A deck running beside the course is trimmed back to the course's edge: they stand side by side.
- What cannot be cleared in time is handled by where it lies:
  - a crossing more than 3 m over the course is left, so a car still passes under it (a street's bridge over the C1's
    cutting, its ends on the street);
  - a deck lying on the course's own surface, or under it, is not drawn there.
- Decks are kept off the land only, not lifted onto the course's surface where they pass under it (the bug above).

**Junctions between the network's own decks**
- Where a branch parts from or joins a main deck, it is held level with the main deck and trimmed back to its edge until
  the two are clear of each other, then eased into its own heights. The branch can leave from one of the main deck's
  points, from its end, or from its line.
- A deck stacked over another too closely, by height and by the map's layer, is lifted clear (no more than 8 m).
- Decks at one level that the map's lines put over each other are trimmed apart, the lesser one back to the other's edge.

**TG: toll gates.**
- Round 84's main-line plazas stay.
- New: the map's booths on slip roads off the course are drawn across the slip road at its own height: a canopy, islands
  with booths either side and between the lanes, and in Japan the ETC lane's purple board.
- The C1 now has 12 such gates, the Wangan 13 and Hanshin 9.

**SA and PA: service and parking areas** (packs' new `sapa` layer, from the map)
- The map's areas within 400 m of each course, with names: 大井PA, 海ほたるPA, 辰巳第一PA, 湊町PA, Irschenberg Süd,
  Seehamer See, Raststation Europabrücke, Gries, Matrei, Brennersee, Köschinger Forst, Greding, Walsleben, Aire du
  Viaduc de Millau and others.
- Each area gets:
  - its ground paved, kept clear of woods;
  - a rest house where the map has no building there;
  - a fuel station's canopy at a service area;
  - a tall sign: Japan's green SA/PA sign, or the blue P sign with a pump for a service area.
- On the side the course drives, its boards: 1 km, 500 m, and an arrow where its slip road leaves.
- The C1 and Sheikh Zayed Road have none on the map near them.

**Conzone: sections on the instruments**
- Under the clock, while driving a highway, the instruments show the road, the last node passed, the next and how far it
  is. For example "C1 · 銀座 IC → 汐留 IC 1.2 km" or "A 8 · Weyarn IC → Seehamer See West PA 4.6 km".
- Nodes are the map's motorway junctions on the course's own side (one per name, both slip roads together), the toll
  barriers, and the areas on its side. Their names are the map's own; ジャンクション is shortened to JCT, and 出口/入口 are
  dropped.
- The C1 outer loop has 17 sections: 京橋, 新富町, 銀座, 汐留, 浜崎橋JCT, 芝公園, 一ノ橋JCT, 飯倉, 飯倉料金所, 谷町JCT, 霞が関,
  三宅坂JCT, 代官町, 竹橋JCT, 神田橋, 江戸橋JCT, 宝町.

**Frontage and service roads** are the map's own streets and service roads beside the highways. They are drawn as before
(round 84), on the ground. None was added.

**No one on foot by a motorway.** The set pieces' spectators and the controls' marshals are no longer placed by a
highway course. Round 84 had removed only the crowd props.

## Measured

Each figure counts 2 m samples, so the counts are comparable between rounds but not lengths in metres.
- Against the course: network deck samples overlapping the course in plan by 1.5 m or more within 5.7 m above or below
  its surface (A over it, B under it, C level with it).
- Deck pairs: pairs of decks overlapping each other in plan within 0.6–5.7 m of height.

| Course | Against the course, round 84 (A/B/C) | Round 85 | Deck pairs, round 84 | Round 85 |
|---|---|---|---|---|
| Shuto C1 outer | 955 / 922 / 1007 | 37 / 0 / 1 | 9656 | 1398 |
| Shuto C1 inner | 693 / 783 / 1156 | 39 / 0 / 1 | 10356 | 1648 |
| Shuto bay loop | 559 / 437 / 694 | 84 / 0 / 0 | 13282 | 2686 |
| Wangan | 304 / 308 / 285 | 36 / 0 / 0 | 4518 | 2180 |
| Aqua-Line | 5 / 0 / 35 | 0 / 0 / 0 | 966 | 276 |
| Hanshin loop | 442 / 967 / 706 | 0 / 0 / 0 | 5888 | 2782 |
| A13 Brenner | 341 / 1712 / 334 | 20 / 0 / 0 | 576 | 96 |
| A75 Millau | 20 / 12 / 95 | 15 / 2 / 1 | 0 | 0 |
| Sheikh Zayed Road | 173 / 0 / 0 | 31 / 0 / 0 | 1288 | 726 |

What is left over the course is mostly streets' bridges 5.0–5.6 m over it. On the bay loop, two carriageways at
Hamazakibashi still pass 3.1–4.5 m over it.

Checks on the test build:
- all 14 highway courses open from the menu, with no page errors;
- the generated stages' hashes (890ffbd78ac8, and fa8afef7b331 with the air off) and all 54 cars' set-ups (1ed4fc2f37cc)
  are unchanged from round 84;
- no plant stands on any road on the 14 courses.
- Opening a course takes about 0.5–1 s more for the new passes, within the run-to-run spread.

## Limits

- The network is only as accurate as the map's lines. Where it draws two roads on top of each other the game chooses:
  stacked, side by side, or one road.
- Where a slip road dives under the course right after leaving it (Kandabashi's exit, part of Edobashi), the stretch
  under the course is not drawn. It cannot get under in time.
- The areas' rest houses and canopies are generic, not the real buildings (where the map has the building, that is
  drawn instead).
- The sections' names are the map's. Korea's conzone codes are not in it, so a section is shown by its two ends.

## Builds and files

- Artifact build **D85A** (on B73C): `index.html` 7,209,185 bytes, sha256 `ef220e16…5089ffa`, with the 56 packs
  (the 14 highways' with their areas, gzipped). Live as version `1796854826-26fe`; on the test copy as `1796833316-aaf5`.
- Website build **21BB** (on 5DA9): `index.html` 9,036,072 bytes, sha256 `7bdcf947…5641e8`, with the 56 packs as plain
  JSON. Live from commit `e07f2b0`. Checked before going live: all 14 highway courses open from the menu with no page
  errors; the generated stages' hash is unchanged (890ffbd78ac8).
- `build85.sh` builds both pages; stamps in `notes/stamps85.txt`; `notes/fetchback85.sh` checks the live website.
- Patch: `patches/r85.py` and its parts `patches/hw85junc.js`, `patches/hw85sapa.js`. Tools: `tools/sapa85.py`,
  `tools/sapa85_add.py` (and the fetched areas, `tools/sapa/`), `tools/plan85.py`, `tools/psheet85.py`,
  `tools/linecomment_check.py` (a comment-only remainder no longer counts as code swallowed). Harness:
  `harness/jview85.js`, `harness/menuprobe85.js`, probes in `harness/probes/`. Results: `results/`.
