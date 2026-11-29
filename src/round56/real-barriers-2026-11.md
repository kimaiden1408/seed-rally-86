# Real barriers where they stand (round 56)

**Status: live** (29 November 2026, about 23:25 KST), with rounds 51 to 56 together, as the user asked ("publish", 23:23).
- **Website**: commit `7051c74` on `main`: the round 51 to 56 sources fast-forwarded onto it, then the page (round 56's
  build 77C4), its compressed copies and `real/` (round 56's courses).
  - Fetched back from GitHub Pages and from the race server on Render, both by hash (`index.html` `54c274a7...`, and
    the Nordschleife's, Spa's and the Turini's course files).
  - Render's brotli copy unpacks to the same file.
  - `server.js` unchanged.
- **Game artifact**: version `1795962338-8074`, checked by hash (`index.html` build 7CBC, `ft55.js`, `hl52.js` and the
  eight courses; its other scripts and voices unchanged). The private test copy has the same build (version
  `1795960738-37e9`).
- **Source and tests** are on `main` now too.

**Request (29 November, 21:45):** put real barriers and guard rails on the courses, at the exact places their real counterparts stand, with accurate shapes.

## In short

- **Where they stand comes from the map.** The game's real courses are built from OpenStreetMap. Its mappers draw a road's barriers as lines of their own, by kind: guard rails, concrete barriers, wire ropes, tyre stacks, walls, noise barriers and retaining walls.
  - Each barrier that runs along the course within a car's reach is now the course's own barrier on that side, at the distance the map has it from the road.
  - Where the map has one, the game no longer adds its own rail there.
- **They are built as their kind is built.**
  - Guard rails are steel W-beams on posts every 2 m (a circuit's: three beams stacked).
  - Concrete barriers have the New Jersey shape. Wire ropes, tyre walls, noise barriers and walls are each built to their own standard sizes.
  - Retaining walls stand on the side the map says is lower.
  - Before, the map's guard rails were drawn as wooden post-and-rail fences, and its retaining walls as ordinary walls.
- **How much of each course the map covers decides how real it is.**
  - The Nordschleife's rails are mapped on 93–95% of each side of the lap.
  - Spa has its walls on 28–53% of its sides, the GP-Strecke 22–34%, Monaco 3–8%, Inje 3%.
  - The Col de Turini and La Bollène have almost none: about 70 m of retaining walls. No open data I could reach has their real guard rails. There, the game's own rails stay where its drop rule puts them, as before.
- **Checked:**
  - In the physics, every kind is met at the face that is drawn, up to its real top.
  - No barrier stands on the road.
  - The game's own seeded stages are unchanged (the same hashes).
  - The Nordschleife costs 18% more triangles; the other courses 0–3%.

## What was wrong

- **The map's guard rails looked like farm fences.** They were drawn as timber post-and-rail fences, and the physics held them as 0.75 m boxes.
- **Its concrete barriers were plain grey walls, and its retaining walls were ordinary 1.2 m walls.** A retaining wall had no side to it.
- **The game added rails of its own where the map has real ones:**
  - its drop rule (a guard rail wherever the road runs along a drop);
  - a motorway's rails all along;
  - a circuit's rails at the back of its run-off.

  On the Nordschleife the game's own rails stood on 4,287 point-sides (a point every 2 m, each side counted). On a circuit they were left out only where the map had a barrier within 20 m. On public roads they were never left out.
- **The map's barriers stood on the raw ground at their map position.** That can be partway down an embankment or up in a cutting, where the road's edge is level.
- **Some were not solid.** Those more than 12 m from the road's line (5 m past a circuit's edge) had no solid in the physics, though a car could reach them.
- **The kinds weren't told apart.** Wire ropes and tyre stacks weren't kept at all. Guard rails' material (wood) and whether both faces are railed weren't kept either.

## What changed

**1. The map's barriers, by kind** (`rwBarOf`; the same for a course built in the game and for the game's own courses):

| Map tag | Kind | Kept |
|---|---|---|
| `barrier=guard_rail` | rail | `material=wood` (wood and steel), `two_sided=yes` (both faces), height |
| `barrier=jersey_barrier` | concrete barrier | height |
| `barrier=cable_barrier` | wire ropes | height |
| `barrier=tyres` (line or point) | tyre stack | height |
| `barrier=wall` + `wall=noise_barrier` | noise barrier | height |
| `barrier=retaining_wall` (or `wall=retaining_wall`) | retaining wall | the line's direction: the lower ground is on its right |
| `barrier=wall`, `city_wall` | wall | `wall=*` or material (concrete, brick, stone), height |
| `barrier=fence`, `hedge` | not a barrier to a car | as before |

The game's eight courses were fetched again from the map (`enrich56.js`). The data is the same as when they were made; only now its kinds are kept:
- **Nordschleife:** 41.2 km of guard rail.
- **Spa:** 13.8 km of wall, 0.8 km of rail.
- **GP-Strecke:** 10.6 km of wall, 2.6 km of rail.
- **Monaco:** 2.4 km of retaining wall, 0.6 km of wall, 0.1 km of rail.
- **Inje:** 0.9 km of retaining wall, 0.3 km of wall.
- **Turini and Bollène:** 0.8 km of retaining wall.

None of the eight has wood-and-steel or two-sided rails, wire ropes or tyre stacks on the map.

**2. Along the course, where the map has them** (`rwMapBars`, as the course is laid):
- **Which barriers count:** a map barrier counts when it runs along the road within 35 degrees of it, within a car's reach.
  - The band runs from 1.5 m inside the road's edge (the map's own error) to the stage's edge, 10 m past it.
  - It becomes the course's barrier on that side, at the map's distance from the road's line.
- **How the distance is set:**
  - It is smoothed along the road (a median of five points, then a mean of three), so the map's drawing doesn't zigzag.
  - Breaks of up to 4 m between two of the map's lines of the same kind are joined.
  - A face that would be on the road is moved out to 0.12 m past the edge.
- **Retaining walls:** one counts only where the road is on its lower side, the wall rising beside it. One the road stands on is left where the map has it.
- **The game's own rails on that side are left out there:** the drop rule's, the motorway's and the circuit's.
- **The rest of the map's lines stand where the map has them, as before.** That is where they leave the road, cross it, stand out of reach, or are fences and hedges.
- **The crews' line on a circuit** keeps 3.3 m off the map's barriers along it, as it kept off them before.
- **Signs** stand behind them.

**3. Shapes, as built** (`rwMbDim`, `rwMbSweep`; the same in the scenery and in the physics):

| Kind | As built | From |
|---|---|---|
| Guard rail, road | Steel W-beam, 0.31 m deep. Its top 0.70 m above the ground. On C100 posts every 2 m behind spacers. Ends turned down into the ground | France's GS2: profile A beam, C100 posts every 2 m, 0.70 m (Tertu, Marcegaglia; Aximum 0.72 m) |
| Guard rail, circuit | Three W-beams stacked to 1.10 m, posts every 2 m | The FIA's standard circuit guard rail is a triple one; its drawings are in an FIA guideline that isn't public, so the height is my estimate |
| Wood and steel | Half logs 18 cm across over the steel, top 0.70 m, wooden posts | French wood-and-steel rails (Tertu: 16–18 cm half logs, 0.70 m) |
| Two-sided | A W-beam on each face of the posts | — |
| Concrete barrier | New Jersey shape: 0.81 m high, 0.61 m across its foot, 0.15 m at its top. Its face rises 75 mm, then at 55 degrees to 0.33 m, then near upright. Cast in 4 m lengths | FHWA |
| Wire ropes | Four 19 mm ropes at 0.48, 0.56, 0.64 and 0.72 m, posts every 2.5 m | Safence / Flexfence (VicRoads, Valmont) |
| Tyre stack | 1.0 m high, 1.2 m deep, a belt across its face | FIA Safety Bulletin 41: at least 1 m |
| Wall | As high as the map says, else 1.2 m (a circuit's concrete 1.0 m, in 4 m panels) | The map; my default |
| Noise barrier | As high as the map says, else 3 m, posts every 4 m | The map; my default |
| Retaining wall | Its face up to the ground 1.5 m behind it (1–6 m) | The map's line and the land |

In the physics:
- The car meets each at its face (thin ones from the side it comes from, as the game's rails already are).
- Each is solid up to its top.
- A rail's ends turn down as drawn.
- Steel gives back a blow and grips as the game's rails do, concrete and walls as its walls. Tyres give back little (6%) and spread the damage (0.4 of a wall's).

## Tests

**How much of each course has the map's barrier along it** (`bars56.js`, round 56; a point every 2 m):

| Course | Left side | Right side | What | Distance from the road's edge (median; 10–90%) |
|---|---|---|---|---|
| Nordschleife, 20.8 km | 92.6% | 94.7% | guard rail (19,345 point-sides), wall (100) | rail 2.4 m (1.0–5.5) |
| Spa, 7.0 km | 28.2% | 53.3% | wall (2,763), rail (91) | wall 3.9 m (1.8–7.7) |
| GP-Strecke, 5.1 km | 21.5% | 33.6% | wall (1,412) | 6.3 m (2.6–9.3) |
| Monaco, 3.3 km | 7.5% | 3.1% | retaining wall (115), wall (56), rail (5) | retaining 5.2 m, wall 4.3 m |
| Inje, 3.9 km | 2.7% | 0 | wall (54) | 4.7 m |
| Col de Turini, 12.5 km | 0.5% | 0.1% | retaining wall (34), rail (4) | retaining 0.6 m |

- **Faces on the road:** none.
  - Moved off it: 434 of the Nordschleife's 19,445 point-sides (2.2%, at most 1.71 m).
  - Elsewhere: Spa 17 (at most 1.63 m), the GP-Strecke 9, the Turini 5, Inje 1, Monaco none.
- **What the map's barriers took over.**
  - The Nordschleife: 39.0 km of its 45.2 km of barrier lines (86%) are now the course's own; the rest stand on their own.
  - The game's own rails there: 4,287 point-sides before (drop rule and the circuit's), 296 after (where the map has none).
  - Elsewhere the game's own rails stand where the map has nothing within reach, as before (Spa 3,102 → 3,038).

**In the physics** (`phys56.js`, the longest run of each kind on four courses): a point moved across from 0.6 m before the face to past the back.
- **First contact:** at the face that is drawn (within the probe's 2 cm) every time, of the right kind (rail, wall).
- **Heights:** contact 0.12 m under the top, none 0.12 m over it. The tops are 0.70 m (a road's rail), 1.10 m (a circuit's), 1.0 m (a circuit's wall) and 1.2 m (a wall).

**The crews** (`crew56.js`; pace 0.9, damage on, their random draws seeded so both builds see the same). Round 55 against round 56:
- **Nordschleife:** 572.0 s and 571.8 s. Neither touched a barrier.
- **Monaco:** the same run on both, out at 2.5 km after a rail at 234 m (the game's own rail, not the map's).
- **Spa:** 604.8 s and 626.4 s.
  - Both runs go off at 2.84 km. On round 55 the car spun. On round 56 it rolled against the wall the map has there, 9–10 m past the edge.
  - Before, the map's barriers more than 12 m from the road's line had no solid at all. A car could drive through them up to the stage's edge. Now the ones along the course are solid out to that edge.

**The game's own stages:** the 13 seeded-stage hashes are the same as round 55's (`fa8afef7b331` over all of them).

**What drawing them costs** (`bars56.js`, triangles and draw calls in the first frame, round 55 → 56):
- Nordschleife: 480k → 565k (+18%), 118 → 129 calls.
- Spa: 486k → 500k. GP-Strecke: 513k → 518k. Monaco, Inje, Turini: within 0.2%.

**Pictures** (`pics56.js`, `results/pics`): the Nordschleife's triple rails (and the same spot on round 55, with the game's own single rail), Spa's walls, Monaco's and the Turini's retaining walls, and a free-standing concrete barrier at the Nordschleife.

## Limits, plainly

- **The map is the only source of where barriers are, and it is uneven.**
  - The Nordschleife is mapped almost everywhere, Spa and the GP in part, the street circuits and Inje little.
  - The Col de Turini and La Bollène have no mapped guard rails.
  - Neither France's IGN (its BD TOPO has no guard rails, and none of its walls there) nor any other open data I could reach has them.
  - There, the game's own drop rule decides, and those rails are where road builders would put them, not where they are.
- **The map's position is the mappers'.** It is usually traced from aerial pictures, a metre or so either way. The game keeps it, smoothed, and only moves it off the road.
- **The map doesn't say much about the shape.**
  - It names a guard rail; it doesn't say whether it is single, double or triple, nor how high.
  - So a road's rail is France's standard one everywhere: Germany's are about the same, though I didn't find a source for theirs.
  - A circuit's rail is the FIA's triple one, its height my estimate.
- **Spa's and the GP's barriers are mapped mostly as plain walls.** The map doesn't tell Armco, concrete or tyres apart there, so they are concrete walls.
- **Circuits' barriers farther than 10 m past the edge** (behind the GP-Strecke's gravel traps) stand where the map has them but are out of reach. The car is held at the stage's edge as before.
- **Not built:**
  - debris fences on top of walls;
  - tyre walls in front of rails (the map has none on these courses);
  - a guard rail's give in a crash: it stops a car as a rigid rail does;
  - posts every 4 m on straights (GS4): always 2 m.
- **Monaco's F1 barriers** are put up for the race and aren't on the map. Its permanent walls are.
- **Bridges keep their own parapets**, not a rail the map has on them.
- **A course a player built before this round** keeps the map's lines as it saved them: a retaining wall there is an ordinary wall. Building it again reads them anew.
- **Records on the real courses aren't reset.** The roads are the same; only what stands beside them changed.

## Files

- **Branch `round56`:** `src/round56/` holds the README, `build56.sh`, `patches/r56.py`, `patches/r56_bar.js`, `notes/stamps56.txt`, `harness/` and `results/`.
- **Builds:** website 77C4 (on F04B), artifact 7CBC (on AB82), with the eight courses brought up to date. The hashes are in `notes/stamps56.txt`.
- **Test copy:** version 1795960738-37e9 (index.html 1664cfd2…, and the eight courses' files).

## Sources

1. OpenStreetMap wiki:
   - `barrier=guard_rail`, its smooth face on the right of the line and `two_sided`: https://wiki.openstreetmap.org/wiki/Tag:barrier%3Dguard_rail
   - `barrier=retaining_wall`, the lower side on the right of the line: https://wiki.openstreetmap.org/wiki/Tag:barrier%3Dretaining_wall
   - `barrier=cable_barrier`, `barrier=tyres`, `wall=noise_barrier`.
2. GS2 and GS4 guard rails: profile A beams on C100 posts, every 2 m (GS2) or 4 m (GS4), 720 mm (Aximum): https://aximum.com/sites/default/files/pdf-documentation/glissiere-metal-simple-file-gs2.pdf and https://www.aximum.com/sites/default/files/pdf-documentation/gs4-plus_1.pdf
3. Height 70 cm and wood-and-steel rails with half logs of 16–18 cm (Tertu); 700 mm above the ground (Marcegaglia): https://www.hellopro.fr/tr18-4ms2-n2-w5-asi-a-glissiere-de-securite-tertu-bois-metal-longueur-2-m-2007969-6586310-produit.html and https://www.hellopro.fr/t32-n2w2-asi-b-glissiere-de-securite-tertu-bois-metal-longueur-2-m-2007969-6586299-produit.html
4. FHWA, concrete safety shapes:
   - The New Jersey shape's slope break at 330 mm (F shape 255 mm), at least 32 in high: https://webarchive.library.unt.edu/eot2008/20090116021359/http:/www.tfhrc.gov/pubrds/marapr00/concrete.htm
   - The 24 in foot and 6 in top: https://highways.dot.gov/safety/rwd/reduce-crash-severity/hardware-eligibility-letters/safety-eligibility-letter-b-149
5. Wire ropes at 480/560/640/720 mm, 19 mm, posts every 2.5 m (Flexfence, VicRoads): https://authoring-a.vicroads.vic.gov.au/-/media/files/technical-documents-new/accepted-safety-barrier-products/detail-sheet--flexfence-tl4-wire-rope-barrier-system-jan-2020.ashx ; Safence manual: https://webassets.valmont.com/valmontstaging/product-manuals/safence_product_manual.pdf
6. FIA:
   - The triple guard rail and concrete wall are the standard types in its circuit guideline: https://www.fia.com/file/69427/download
   - Tyre barriers at least 1 m high (Safety Bulletin 41): https://autourheilu.fi/site/assets/files/49408/fia_safety_bulletin_41.pdf
7. IGN BD TOPO, its linear structures around the Col de Turini (ruins, bridges, a tunnel; no walls or rails), Géoplateforme WFS, `BDTOPO_V3:construction_lineaire`.
8. Map data © OpenStreetMap contributors (ODbL).
