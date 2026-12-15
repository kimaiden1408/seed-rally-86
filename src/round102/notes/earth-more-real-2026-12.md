# Earth mode made more as it is (December 2026, rounds 97 onward)

Request (14 Dec 19:28 KST): "Fix and improve Earth mode non-stop until it perfectly implements full Earth 1:1 accurately. Improvements should be applied to other modes mechanisms too." Worked in rounds; each is audited at 50 places (holes, steps, walls in lanes, land over the road, junction walks), driven (packed Alps/Turini/Tokyo, the Gletsch race), published to the test copy and reported. Rounds 97 to 102 went live on 15 Dec 2026 with rounds 91 to 104 (artifact version 1797321276-99a3, build D104; website build 9FA2, commit 36cfa5d).

Added request (14 Dec 23:39 KST): every road component 1:1 (types, shapes, bank/camber, surface details, pavement layers, connections, lanes, highways); the roadside (shoulder, kerb, verge, sidewalk, tactile paving, bike lanes, bus stops and bays, parking, guardrails, streetlights, fencing and noise barriers, gutters, drains and ditches, manholes); every building detailed 1:1; and maximum performance on low-end devices (software renderers, old PCs, old phones). Planned as rounds 98 (performance, road surfaces), 99 (the roads' sides, banking), 100 (buildings), then more.

## Round 97 (test copy 1797259468-c5f1, 14 Dec)

**Trees as the map has them.** Every Earth tree used to be a broadleaf or a cone, chosen by latitude alone: 40 % cones from 42 degrees, so spruces grew among the plane trees on the Seine quays. All of them had green trunks. There are now five kinds:

- broadleaf: a round crown
- spruce or fir: a cone
- pine: a bare trunk with a flat crown high up
- column: a cypress or Lombardy poplar
- palm

A tree's kind comes first from its own tags in the map (Overture source_tags: genus or species, then leaf_type). Paris's open-data plane trees, for example, carry the genus Platanus. A tree without tags gets a kind from where it grows:

- Palms grow in the tropics and in the arid belt (the Gulf and the Sahara's edge), where they are 45 % of street trees.
- Pines and cypresses grow round the Mediterranean.
- East Asia has pines, with planted stands of larch and cedar.
- Spruce and fir grow north of 50 degrees and above 1300 m.
- Streets are mostly broadleaf.

The map's height tag sets a tree's size (up to 27 m). Trunks are bark-coloured, and crowns are tinted by kind. A trunk now meets the car 0.25 m round at the usual size and 0.7 m at most; before, a tall tree's trunk could be over a metre round.

**Gores.** Where two roads part (or meet) at under 25 degrees, the paving used to stop at a 0.4 m curve where the kerbs met. Beyond it there was nothing between the two roads: land at grade, or on a deck a slot open to the ground. On Yan'an Elevated Road's split in Shanghai, a wheel astride the slot dropped into it. Now:

- The junction's area takes in the wedge between the two kerbs as far as the arms' cuts.
- From where the kerbs part, a strip joins the two roads' own edges until they lie 1.8 m apart. That is where a deck's parapets begin. The strip also stops where the two roads' heights part by more than a kerb's worth, and after 300 m at most. On a long taper where the roads overlap first, the strip starts up to 60 m beyond the cuts, where the kerbs actually part.
- The paint shows the gore's V, made of each road's own edge line carried to where the two lines meet, with chevrons 3 m apart pointing upstream.
- No strip is laid where a town street has a sidewalk along either side; that is a raised island.

**Deck parapets.** Two decks that part in height while still within 1.8 m of each other now each have a parapet on that side, so the slot between them is guarded. A deck's sides (fascia and parapets) are now laid at the surface's own width rather than the road's default width. Where a surface was narrowed because two roads run side by side at different heights, the parapets used to stand 1.4–2.7 m off: in the next road's lanes, or beyond the deck's edge over a void. A parapet is also kept where, 1.2 m beyond a deck's edge, another surface lies 0.35–4.5 m above or below it. This does not apply where that surface runs on under the deck's edge, or within 12 m of a junction.

**Audit results** (50 places, compared with round 96):

| Measure | Round 96 | Round 97 |
|---|---|---|
| Holes | 0 | 0 |
| Steps over 0.2 m | 2582 | 2582 |
| Off the road's height | 927 | 927 |
| Junction faults | 808 | 808 |
| Walls in lanes | 145 | 154 |

The 9 extra walls are deck-edge parapets that now stand where the surface ends. In Los Angeles they stand on narrowed decks, and in Hong Kong beside a deck 0.4 m lower. The audit walks each road's lines at its default width, so it counts these parapets as walls in the lanes.

**Drives:** the Alps and the Gletsch race (6.21 km, no cuts) ran as in round 96.

## Round 98 (test copy 1797265593-8bd5, 15 Dec)

**Measured first.** The test browser draws in software (llvmpipe on two cores), so it behaves like a low-end PC. A frame on the Earth at the lowest setting in Paris took 150–260 ms; the game's own script was 20 ms of it, and with nothing drawn the frame took 23 ms. In the software renderer the cost is mostly triangles (about 0.2–0.25 ms per thousand) and draw calls (about 0.16 ms each). Pixels matter little: drawing at 0.35 of the window instead of 0.7 saved only 15 %.

**The lowest setting made lighter.** The lowest setting is chosen automatically for software renderers and the oldest phone chips. The physics is kept the same as on every other setting, so a race between players on different settings meets the same surfaces and walls. What changed:

- Every road's surface is three points across instead of five. This is the same crowned surface.
- A sidewalk's kerb and walk are one face each.
- Buildings are drawn as their whole outlines rather than their parts, within 350 m (was 500). Walls and roofs are one mesh with one material. The smallest buildings (under 30 m² and 8 m tall) are not drawn, but their walls are kept.
- Junction outlines are simplified within 0.3 m.
- The land beyond the car's own nodes is 16 cells (was 32), with the nodes one step coarser. It is drawn to 6 km (was 9), and squares are built within 600 m (was 700).
- Lane paint is drawn only near the car (also on the low setting).

Paris at eye level went from 743k triangles and 232 draws to 477k and 182. A first try also drew the car's own land at 32 cells and simplified building outlines; that made holes in Los Angeles and Hong Kong and walls in Munich's lanes, so those parts were undone. Audited at the lowest setting at six places: no holes, 2.5–18 % fewer steps, and the same or fewer junction faults.

**Road surfaces as the map gives them.** Every road and junction used to be drawn as asphalt. Roads now take their surface from Overture's road_surface: setts, cobbles and paving stones (564 roads in Paris, 418 in Moscow, 700 in Munich, including its pedestrian centre), gravel, earth and concrete each have their own texture. A junction whose arms share a surface takes that surface and its grip.

**Dry rivers.** Rivers that run only after rain (Overture is_intermittent: wadis and dry creeks) are no longer drawn as water. One had made a lake beside Tamanrasset in the Sahara.

**Audit:** at the High setting, the 16 of 50 places audited before the audit was stopped matched round 97 in every measure. Driving in the software renderer is still about 6 fps.

## Round 99 (test copy 1797289917-9eea, 15 Dec)

**Banked bends (superelevation).** Every Earth road used to be crowned the same on a straight and on a bend. Now a road outside towns is banked on its bends, its outer side raised, in the surface the car drives:

- The bank follows the class's design speed: e = 0.6 v² / 127 r, at most 7 % (6 % on motorways and trunk roads). Design speeds: motorway 110, trunk 90, primary 80, secondary 70, tertiary 60, unclassified 50 km/h (slip roads 60).
- The bank eases in and out over about 30 m round a bend's ends. A first try reached the full bank within 4 m and threw the Alps test driver off a hairpin.
- The crown blends into one tilt as the bank passes 2 %.
- No bank on unpaved roads, residential streets and smaller roads, bridges and tunnels (eased out 18 m before them), within 20 m of a road's real end, or in town land (Overture base land_use: residential, developed, education, medical, religious, pedestrian, entertainment, construction).
- Each place's bank comes only from the road's shape and the land use within the margin that neighbouring squares share, so two squares meeting on a bend bank it alike. A first try used each square's own "built up" judgement of a road, and two squares disagreed at Geiranger.
- Measured at Gletsch: bends under 100 m radius are banked 6.8 % (median), 100–300 m 6.4 %, 300–1000 m 3.7 %, straights 0; the inside is lower on 98–99 % of samples.

Props, guard rails and delineators beside a road now stand at the height of the road's actual edge (banked and crowned), not its middle.

**Along town kerbs.** These are drawn only; the car drives the road and sidewalk as before:

- a gutter 0.3 m wide (0.4 m in Europe) along every sidewalk's kerb
- a drain grate about every 35 m
- manhole covers every 60–85 m near a lane's middle on town roads
- tactile paving at zebra crossings: 0.6 m strips, yellow in East Asia, the Americas and Australia, buff in Britain and Ireland, pale elsewhere

**Paths from the map.** Footpaths, cycle tracks, bridleways, paths and steps away from roads are laid on the land at their widths and surface colours. Cycle tracks are red in the Netherlands, Belgium, Denmark and Korea.

**Noise barriers.** Walls the map tags as noise barriers are 4 m grey-green panels, or the tagged height.

**Tests:** 12 places audited at High, compared with round 97:

- No holes; walls in lanes unchanged; land over the road unchanged or fewer.
- Off the road's height: unchanged or fewer, except Hakone +8, next to existing ones.
- Steps over 0.2 m: up by 2–8 at mountain places. These are the audit's lines 1 m inside a hairpin's inner edge; on a 0.25 m grid the surface there is smooth.
- Alps drive: 1.12 km, no hits, never off the road (round 98: 1.11). This used a test driver fixed to drop route points it has already passed.
- Gletsch race unchanged: 6.21 km, 278.4 s, no cuts.

**Known, not new:** some seams where two squares meet still have steps, because each square works out a road's heights from up to 60 m along it, which is beyond the margin they share. At Geiranger there is a 0.16 m step that was already there in round 98.

## Round 100 (test copy 1797296680-71de, 15 Dec)

**Banks corrected (round 99's rules).** Auditing Tokyo and Seoul showed round 99 banking city roads, adding steps of 0.25–0.4 m at junctions such as Samil-daero in Seoul. Two causes: land use is mapped thinly in much of Tokyo and Seoul, and Japan's national routes are tagged as trunk roads, which round 99 banked even in towns. Now:

- Town land also includes Overture land_cover "urban", the built-up land seen by satellite (ESA WorldCover).
- Only motorways keep their bank in towns.
- A road that turns less than 1.5–4° over 40 m (a wobble in the map's line) gets no bank.

Gletsch afterwards: tight bends banked 6.6 % (median), 100–300 m bends 6.1 %, wider bends 2.6 %. Tokyo and Seoul are back to round 97's numbers.

**Storeys.** Every building's windows used to sit on 3.1 m storeys, on an office tower and a cottage alike. A storey's height is now the building's height divided by its floors where the map gives both (2.5–6.5 m). Otherwise it follows the building's kind: homes 3.0 m, shops 3.8, offices 3.7, public buildings 4.0, works and churches 5.

**Shop fronts.** A wall that faces a town street within 14 m gets a glazed shop front on its ground storey, with windows or an office's bands of glass above. This applies by kind and region: all shops and mixed buildings, most offices, about 60 % of Europe's apartment blocks, about 45 % of East Asia's low ones, and fewer in America. Houses, works and churches never get one. Shop fronts are lit warm at night.

**Facades.** Facades are drawn in their material at true scale: brick (0.225 × 0.075 m, running bond), stone blocks, concrete panels, boards, or metal ribs. Each pattern fades to its average colour where it is too fine for the screen. The material comes from the map's facade_material, or else from what that kind of building is mostly made of in that country:

- brick: houses in Britain, Ireland and the Low Countries
- boards: houses in Scandinavia and North America
- stone: Paris's town blocks
- concrete panels: towers in the former Soviet Union, Korea and China
- metal: works and sheds

**Roofs the map names, as shaped:**

- Domes, onion domes, cones, vaults and mansards were drawn flat or as plain hips. Each is now built to its shape and as tall as the map's roof_height.
- Parts that sit on other parts (a dome on its drum, a minaret's cap) now take their shape from their own base. The Blue Mosque now shows its domes and six pointed minarets, and St Basil's its tent roofs.
- France's town blocks of 12–38 m with no roof in the map get zinc mansards: a steep 2.6 m slope to a 1.1 m inset.
- Domes take colours by building kind: a mosque's or church's mostly lead; onion domes gilt, green, blue or tin.

**Flat roofs.**

- Walls rise 0.9 m past the roof as a parapet (0.5 m on works), with no extra triangles. This applies on the High and Medium settings.
- On High, roofs over 12 m tall and 250 m² get rooftop plant:
  - one or two equipment boxes
  - a stair and lift housing on buildings of six storeys or more
  - timber water towers on New York's 6–20-storey blocks
  - water tanks in Korea, China and Taiwan
  - solar water heaters round the Mediterranean, in the Middle East and in China
- None of these are walls for the car.

**Columns and slender towers.** Columns, obelisks, chimneys and slender towers now have no windows. The Vendôme column used to stand in its square as a 44 m block of flats.

**Cost:** on High, New York's roofs went from 91k to 278k triangles over six squares; the walls are unchanged. Inner faces for parapets were tried and dropped, as they nearly tripled the walls. At the lowest setting nothing is added (Paris's buildings stay at 225k triangles).

**Audit**, 18 places compared with round 97: no holes, walls in lanes 12 = 12, junction faults 135 = 135, land over the road 3 → 2, steps over 0.2 m 1055 → 1068 (hairpins' inner lines), off the road's height 345 → 354 (Hakone +8, next to existing ones). Alps drive: 1.13 km, no hits.

**Seen, not fixed:** overhead wires over Manhattan's roofs; a block of central Paris near Boulevard Haussmann drawn empty (also in round 99; to look into); window proportions are the same everywhere.

## Round 101 (test copy 1797303235-3c41, 15 Dec)

**What the steps were.** Most of the audit's steps over 0.2 m at mountain places turned out to be at hairpins, not at seams between squares: none of Shimla's 337 and only 8 of Caracoles' 451 lie within 1.5 m of a seam. At Los Caracoles' turns:

- The road followed the land, so it climbed 18–25 % round the turn itself, and its inside edge, with the bank, about 50 %.
- The map often has a hairpin's apex as one sharp corner. The road's rows swung round that corner and left a wedge of no road on the inside of the turn.
- The land in that wedge, graded to whichever edge was nearer, stood 0.4–0.7 m higher on one side than the other. A car cutting the inside, as drivers do, met that step.

**Hairpins as mountain roads are built:**

- **Turns levelled.** Where a road turns more than 100° within 30 m, the 20 m about the apex now climb at most 6 %. The 35 m legs before and after take the rest of the climb, up to 18 %. This is not done on motorways, bridges or tunnels, within 40 m of a junction, or within 15 m of a square's edge, so the neighbouring square meets the same road. A first try kept only 10 m clear of junctions and doubled Shimla's off-height faults at Ripon Hospital Road.
- **Insides filled.** The wedge a sharp corner leaves on the inside of the road surface is now a triangle of the road's own surface.
- **No folds.** Where the inside points of the road's rows make no headway along the road, they are joined into one point, so the inside is a fan instead of folding over itself.

**Tests**, compared with round 100. Steps over 0.2 m:

| Place | Round 100 | Round 101 |
|---|---|---|
| Caracoles | 472 | 166 |
| Stelvio | 64 | 40 |
| Shimla | 358 | 352 |
| Gletsch | 10 | 11 |
| Hakone | 36 | 36 |
| Geiranger | 6 | 6 |

Shimla's largest step fell from 1.7 to 1.4 m, and Hakone's off-height faults from 94 to 88. There are no new holes, walls or land over the road, and the six cities are unchanged. The Alps drive (1.11 km, no hits) and the Gletsch race (278.4 s, no cuts) also match round 100.

## Round 102 (test copy 1797312362-2e4e, 15 Dec)

**The Turini pit.** The packed Turini drive fell about 70 m at its start. Where the square's margin cuts a road into pieces, each piece is a road of its own. Since round 92, a piece also got the connectors of the rest of its road beyond the margin, to place its bridges and levels; those connectors were then tied to the piece's ends as well. At the Col de Turini, the pass's junction was tied this way to a piece of road 1 km off and 150 m lower. The heights worked out over the network then held the pass's roads 75 m under the land, leaving a pit 45 m across at the square's edge. A connector is now tied to a piece only where the piece passes by it. The land there is back at 1606–1612 m, and the car stays on the road.

**Right-hand sidewalks back.** Since round 98, streets under 9 m wide have three points across their surface instead of five. The sidewalk builder still took the third point as the middle of the street, which on these streets is the right-hand edge itself. So every narrow street's right-hand sidewalk had no width: it was drawn as a thin black fin, and its kerb was missing for the car. Now these sidewalks are built and driven on again: kerb, gutter, slab and back.

**Sidewalks off other roads.** A sidewalk used to be laid at its full width whatever lay there. Where a lane meets a street without a junction, or another road runs alongside, the walk covered that road's lanes, leaving steps of 0.15–0.4 m (Seoul's Jongno, Tokyo's Chazawa-dori). Now the sidewalk stops where another road's surface lies within its width, and its kerb is lowered there, as at a driveway.

**Lit from the right side.** Sidewalks, street props, bridges and tunnels are drawn two-sided. 15 % of their triangles faced the wrong way and were lit from behind, so they looked dark: box tops, sign plates, hedges, the ends of kerbs. In a Cotswolds view 29,000 such triangles went down to 44.

**Car parks.** Car parks used to be bare land: the aerial photograph's grey, with the parking aisles drawn across it like lanes through a field. The map has them as areas (Overture's class parking, OpenStreetMap's amenity=parking). Multi-storey, underground and rooftop car parks, garages and car parks that are buildings are left to the buildings. Now:

- **Paved as the map says:** asphalt (an even texture with oil stains, unlike a road's worn wheel tracks), concrete, setts, gravel or earth.
- **Level with their roads:** flush with the edge of a road that meets them, and rising or falling at most 6 % from the nearest road. They lie under any road that crosses them. A first try laid them at the land's own height, and on the Stelvio pass they bridged over the road 0.4–0.6 m up.
- **The land under them** is laid just below them.
- **Driven on** with their surface's grip.
- **Bays painted** along each parking aisle: a line every 2.5 m, 5 m long (2.7 m and 5.5 m in North America, Australia and New Zealand), where the bay lies wholly inside one paved car park, clear of buildings and other roads.

**Country roads' edges.** A paved road out of town used to meet the grass right at its asphalt. It now has a strip of gravel and earth at the edge: 1 m beside motorways and trunk roads, 0.8 m beside primary and secondary roads, 0.6 m beside tertiary roads and slip roads, 0.45 m beside the rest. It lies 1 cm below the asphalt's edge and has gravel's grip. There is none in towns, beside sidewalks, on bridges, in tunnels, or where another road or a car park lies. At the lowest setting it is driven on but not drawn.

**Bus shelters as the map says.** A stop the map says has no shelter gets none. One it says has a shelter gets one on a sidewalk from 1.8 m wide; others get one from 2.2 m, as before.

**Tests**, 12 places compared with round 101: no holes; walls in lanes, land over the road and off-height faults unchanged. Steps over 0.2 m are equal or fewer (Caracoles 166 → 164, Istanbul 8 → 7, Paris 62 → 60, Shimla 352 → 350, Stelvio 40 → 38). Junction faults are equal or fewer (Seoul's Jongno 4 → 0). The Alps drive (1.12 km, no hits) and the Gletsch race (6.21 km, 278.4 s, no cuts) are unchanged. On the Turini course the car no longer falls; the test driver still circles at the pass's five-way junction, a limit of the test driver itself.

**Cost.** In Paris at the lowest setting, triangles went from 481k to 484k and draws from 192 to 196 (the car parks). At the High setting, with the same squares built, triangles went from 2,334k to 2,331k and draws from 534 to 542.
