# Famous highways (round 84, December 2026)

**Status: live since 10 December 2026** with rounds 83 to 85 together: the artifact as version `1796854826-26fe` (build D85A) and the website (build 21BB, commit `e07f2b0`, on GitHub Pages and the race server on Render). The page and all 56 courses fetched back from GitHub Pages and from Render match the build's by hash (`src/round85/results/fetchback85.txt`); the artifact's page and courses match by hash too. On publishing, the artifact server warned again that invited people outside the organisation can't open this version, because its page could not be reviewed (no reason given; as with rounds 75 and 82, whose page was live before it). People in the organisation and the website are unaffected. Round 84 went live inside round 85's builds, which carry it; its own builds (artifact B73C,
test copy version `1796808981-a28a`; website 5DA9) were never published. The fourteen courses went live with round
85's service and parking areas added to them.

Request (9 Dec 2026): "Let's add famous and enthusiastic highways like Shuto Expressway, Autobahn A8, etc accurately.
The whole road networks and props should be implemented accurately." Answers to the questions asked: each famous route
or loop is a course, with the network round it built as scenery; every famous and enthusiastic highway; round 83 to go
live with them.

## The courses

Real roads has a new kind of course, **Highways** (named in all seven languages). There are fourteen courses. Each is
laid on the map's own carriageway of the road it is named for, way by way (`notes/r84-courses.md`):

| Course | Country | Kind | Length | What it takes in |
|---|---|---|---|---|
| Shuto C1 Inner Circular Route, outer loop | Japan | Circuit | 13.83 km | The clockwise C1: the trench through Ginza, Hamazakibashi, the Kasumigaseki and Kitanomaru tunnels, Edobashi |
| Shuto C1 Inner Circular Route, inner loop | Japan | Circuit | 13.82 km | The same loop the other way round, on its own carriageway and through its own tunnel tubes |
| Shuto bay loop | Japan | Circuit | 17.56 km | C1, the Haneda line, the Rainbow Bridge, the Wangan, Route 9 past Tatsumi, Hakozaki junction, Route 6 |
| Shuto Wangan Route: Ariake to Daikoku | Japan | Point to point | 29.53 km | The Tokyo Port and Tama River tunnels, the Tsurumi Tsubasa Bridge, Daikoku junction's spiral down into the parking area |
| Tokyo Bay Aqua-Line | Japan | Point to point | 15.76 km | Kawasaki to Kisarazu: the 9.6 km tunnel, Umihotaru, the 4.4 km bridge, the Kisarazu-Kaneda toll plaza |
| Hanshin Expressway Loop Route, Osaka | Japan | Circuit | 10.35 km | The clockwise Kanjo-sen round central Osaka |
| A8 over the Irschenberg | Germany | Point to point | 30.18 km | Holzkirchen to the Inntal junction: the Mangfall bridge, the Seehamer See, the climb and the descent |
| A8 Albaufstieg | Germany | Point to point | 15.87 km | Mühlhausen to Merklingen up the Swabian Jura: the Todsburg and Malakoff bridges, the Lämmerbuckel tunnel |
| A8 Albabstieg | Germany | Point to point | 14.97 km | Merklingen to Mühlhausen down the Drackensteiner Hang: its 1930s bridges and 6 % grade |
| A9 Ingolstadt to Greding | Germany | Point to point | 34.36 km | 20.7 km of it without a limit, as the map has the limits; the descent into the Altmühl valley |
| A24 Fehrbellin to Wittstock | Germany | Point to point | 39.05 km | No limit from end to end |
| A75 over the Millau Viaduct | France | Point to point | 15.27 km | The toll plaza, the viaduct |
| A13 Brenner motorway | Austria | Point to point | 31.99 km | Innsbruck to the Brenner: the Europabrücke, the Schönberg toll plaza, the climb to the pass |
| Sheikh Zayed Road, Dubai | United Arab Emirates | Point to point | 22.69 km | Trade Centre to the Marina, six lanes each way, the Salik toll gantries |

The length is from the start to the finish, as the menu gives it. A circuit can be run for laps like the other real
circuits. Race Friends' version is 26: both pages need it.

## Built accurately

**The road.** Each course is laid on the map's carriageways, with one-way roads kept to their direction.
- The route planner snaps each point to a carriageway heading the course's way. Where tunnels or decks lie one over
  another, a course prefers the ways it was laid on, so it cannot wander onto the tube or deck above or below.
- On the A9's descent into the Altmühl valley the northbound road splits for 4.5 km: two lanes for cars, and one lane
  beside them for lorries (the map has it as `hgv=designated`). The course keeps to the cars' carriageway; the lorries'
  lane runs beside it as scenery.
- The Brenner road's Luegbrücke has one lane each way while it is rebuilt (until about 2030). The course has it as it
  is now.

**Heights.**
- The whole network's bridges and tunnels are given heights by the clearance each needs over what it crosses:
  - 6.7 m over a road, 8.5 m over a railway, 6.7 m over a lower deck, 4.5 m over nothing;
  - a tunnel 8.3 m under the ground, 9 m under a tube above it.
  They are solved layer by layer, each joined to the ways already laid.
- In Tokyo and Yokohama, the decks' measured tops from PLATEAU, Japan's 3D city models, hold them.
- The course follows them. The network's decks, piers, walls and rails stand at those heights, with T-shaped piers clear
  of the road below.
- Railways are given heights the same way, so none bumps over an elevated course.
- Buildings in Tokyo, Kawasaki, Yokohama and Osaka are as tall as PLATEAU measured them, not guessed from storeys. The
  C1's buildings have a median of 15.4 m; the tallest is 312 m.

| Checked against published figures | Published | In the game |
|---|---|---|
| Europabrücke, the deck over the Sill | 190 m | 196.6 m over the ground below |
| Millau Viaduct, the deck over the Tarn | 270 m | 286.7 m over the ground below |
| Brenner course: Innsbruck to the pass | about 770 m of climb | 726 m |
| A8 Albabstieg's grade | 6 % | 6.1 % over a kilometre, 6.5 % over 200 m |
| Hanshin Loop | 10.3 km | 10.35 km |
| Aqua-Line tunnel and bridge | 9.6 km, 4.4 km | 9.59 km, 4.41 km |
| Millau Viaduct's length | 2,460 m | 2,472 m |

**The far country.** A course built now keeps the land round it out to 130 km. The horizon is the real one, seen from
where the car is and worked out again as it goes on:
- the Alps rising south of the A8 (from the Irschenberg the Wendelstein stands 3.4° up, as the land has it);
- the mountains walling the Brenner road;
- the flat plain round Tokyo, with Fuji far off.

Courses built before keep the procedural hills they had.

**What a motorway has.**
- **Direction signs**, from the map's junctions and the destinations it gives each slip road:
  - a board 500 m before each exit, and a gantry 200 m before it, with the main road's destinations over the other lanes
    where the map has them;
  - on a viaduct or in a tunnel, the 500 m board hangs over the road too, as the Shuto's and the Hanshin's do;
  - a junction the map puts at the gore, a little before the slip road's first node, is matched to its slip road up to
    90 m on;
  - each country's colours: blue in Germany, Austria, France and Dubai, green in Japan, Italy and Switzerland; white
    letters, exit numbers in a box, German federal roads' numbers on yellow.
  The junctions on an elevated road are now found as well. Before, only those where the road was at ground level were:
  the Hanshin Loop had no signs at all, and the C1 had 4 gantries where it now has 20.
- **Toll plazas** where the map has booths on the course's own carriageway: a canopy, a booth on an island between each
  pair of lanes, the islands solid. The booths the map has a few metres off belong to the slip roads beside it and are
  no longer taken for a plaza across the main road (the C1, the Hanshin Loop and the Wangan have none on their main
  lines). The plazas built are Kisarazu-Kaneda (Aqua-Line), Millau's and Schönberg's (Brenner). Toll gantries stand where
  the map has them: the Brenner's, and Dubai's Salik.
- **Emergency phones** where the map has them. On German and Austrian motorways where it has none, there is one every
  2 km, the rule's spacing: an orange column. In Japan, a green box on the wall.
- **Delineator posts** every 50 m on German, Austrian, French, Italian and Swiss motorways where no rail runs.
- **Lamps** every 40 m where the road is lit. In Japan and Dubai the city expressways are lit end to end. In Dubai they
  stand in the median with two arms. They glow after dark.
- **The great bridges' towers and cables**, from the map's bridge outlines, built to their published spans:
  - the Rainbow Bridge, a suspension bridge: 570 m main span, 126 m towers (the map calls it cable-stayed);
  - the Tsurumi Tsubasa Bridge: cable-stayed, 510 m main span, 183 m towers;
  - the Millau Viaduct: seven 87 m masts over the deck, 342 m spans.
- **The skyline's towers** within 3 km: any building the map gives 150 m or more stands on the horizon (the Burj
  Khalifa from Sheikh Zayed Road).
- **No spectators** along a motorway.
- **Winter:** a motorway's lanes are ploughed and salted, the snow lying beside them.

| Course | Boards | Gantries | Toll plazas and gantries | Booths | Phones | Posts | Lamps | Great bridges |
|---|---|---|---|---|---|---|---|---|
| Shuto C1, outer loop | 23 | 20 | – | – | 1 | – | 256 | – |
| Shuto C1, inner loop | 17 | 15 | – | – | 5 | – | 257 | – |
| Shuto bay loop | 29 | 24 | – | – | 1 | – | 424 | 1 |
| Shuto Wangan | 16 | 14 | – | – | 9 | – | 571 | 1 |
| Aqua-Line | 2 | 2 | 1 | 2 | – | – | 165 | – |
| Hanshin Loop | 21 | 21 | – | – | – | – | 257 | – |
| A8 Irschenberg | 11 | 6 | – | – | 19 | 10 | – | – |
| A8 Albaufstieg | 5 | 3 | – | – | 14 | 173 | – | – |
| A8 Albabstieg | 4 | 2 | – | – | 12 | 226 | – | – |
| A9 | 11 | 5 | – | – | 19 | 13 | – | – |
| A24 | 10 | 5 | – | – | 14 | 14 | – | – |
| A75 Millau | 4 | 2 | 1 | 4 | 8 | 6 | – | 1 |
| A13 Brenner | 26 | 18 | 2 | 6 | 2 | 26 | 3 | – |
| Sheikh Zayed Road | 24 | 16 | 3 | – | – | – | 573 | – |

(Boards counts every board, on a gantry or at the roadside. A circuit's figures are for one lap.)

**The sea.**
- Before, the game took every place below the sea's level for the sea. The Shuto's trench through Ginza runs below it,
  so the sea's sheet covered the road and the car drowned there.
- On a course built now, the sea is where the map has it: its coastline's areas, and open water the map's coastline
  never reaches (the middle of Tokyo Bay).
- No tunnel's tube is ever under water, so the Wangan's and the Aqua-Line's tunnels under the bay are dry.

**The look.** The Alpine foreland (Bavaria, Upper Austria and the Swiss plateau, below 900 m) is now green farmland and
spruce, not the high heath the rest of central Europe's high ground is given. None of the courses from before lies in it.

## Memory

Opening one course after another in the menu kept every one of them in memory. A car's shade keeps the stage it was last
laid on until 300 frames have gone by without it, and in the menu no frame goes by. The page ran out of memory on the
thirteenth highway opened in a row. A new stage now lets the shades forget the last one, for every course, not only the
highways.

Sixteen courses opened in a row now keep the page's memory between 0.4 and 0.9 GB. Before, it grew by about 80 MB with
each of the smaller courses. Now and then the course opened before is still kept for a while after another is opened,
so the memory can hold about one course more than the one being driven; it does not grow beyond that. What keeps it
there is not yet found.

## Limits

- **No sea bed in the elevation data.** Neither Mapterhorn nor the AWS terrain tiles have Tokyo Bay's depths. The
  Aqua-Line's tunnel runs about 8 m under the sea's level, where the real one reaches 60 m.
- **Short kinks where a bridge meets a bank or a hillside.** The elevation data's cells are about 30 m, so the ground
  at a bridge's ends is a little off. On the A9 the road dips 3 m below its banks just before the Altmühl bridge (9.5 %
  over 50 m). Below the Brenner pass it climbs 7 m in 70 m off a bridge (9.3 % over 50 m).
- **The Wangan's run-out.** Past the finish line at Daikoku the ramp drops into the parking area at 10 % for its last
  100 m.
- **Sign text is the map's.** A slip road without destinations, at a junction without a name, gets no board. The
  lettering is the device's own type, not the countries' sign alphabets.
- **The lamps do not light the road.** They glow; the car's lamps light it.
- **The great bridges are their outline.** Their towers and cables are drawn to their spans; the Rainbow Bridge's lower
  deck is not.
- **Emergency phones by rule** on the German and Austrian courses stand at the rule's spacing, not where the real
  ones are.

## Tests

All on the test build's page (`work/dev84/test.html`, the same patch as the builds), unless named.
- **The menu.** The Highways button lists the fourteen courses in the menu's language. Each opens as the menu opens it,
  all fourteen one after another in one page, with no page errors (`harness/menu84.js`). Before the memory fix the page
  crashed on the thirteenth.
- **Memory.** Sixteen courses opened in a row, with garbage collected after each, kept the heap between 0.41 and
  0.87 GB (`harness/mem84.js`). On round 83's page the heap grew from 0.23 to 0.78 GB over eight small courses.
- **Plants on roads.** The fourteen highways grow 548,651 plants; none stands on a road, a path or a railway
  (`harness/onroad83.js`).
- **The game's own stages are unchanged** on the artifact build: stage hash `890ffbd78ac8` (air on) and `fa8afef7b331`
  (air off), car hash `1ed4fc2f37cc` (54 cars), the same as round 83's.
- **Courses from before** are untouched. Their packs have no far land of their own, so they keep the old sea and
  horizon, and none lies in the Alpine foreland.
- **Heights and grades** probed along every course: the table above, and the props' counts in the second table.
- **The A9** was re-laid onto the cars' carriageway and checked along the Altmühl descent: two lanes, about 8 m wide,
  where it had been on the lorries' single lane.
- **Pictures**, among them the Hanshin Loop's and the C1's new gantries, the A9's Altmühl valley, and Sheikh Zayed Road
  with the Burj Khalifa.
- **The test copy** serves the build: its page and the fourteen packs match the local files by hash.

## Builds and files

- Artifact build **B73C** (on 4B0F): `index.html` 7,142,251 bytes, sha256 `016c5c45…71d7ed`. It has 56 packs in
  `real/` (round 83's 42 and the 14 highways, gzipped). On the test copy as version `1796808981-a28a`.
- Website build **5DA9** (on F4CB): `index.html` 8,969,138 bytes, sha256 `e78477b2…be26d6`, with the 56 packs as plain
  JSON. Never pushed: round 85's website build 21BB, which carries it, went live instead.
- Stamps: `notes/stamps84.txt`. Patch: `patches/r84.py` and its parts `patches/hw84elev.js`, `hw84deck.js`,
  `hw84far.js`, `hw84props.js`, `hw84menu.py`. Lengths as built: `notes/r84-km.json`.
- Tools: `tools/hw84_fetch.py`, `hw84_lay.py`, `hw84_ways.py`, `courses84.py`, `install84.py`, `build84q.sh`;
  `build84.sh` builds both pages.
- Harness: `harness/pack84.js`, `probe84.js`, `shot84.js`, `menu84.js`, `mem84.js`, `leak84.js`, `leak84c.js`.
