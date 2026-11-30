# Buildings as built, and what stands by the roads (round 59)

**Status: live** (30 November 2026, about 21:42 KST), with rounds 57 to 60 together, as the user asked ("give pictures
and publish", 21:40).
- **Website**: commit `32b982e` on `main`: the round 57 to 60 sources fast-forwarded onto it, then the page (round 60's
  build 31FD), its compressed copies and `real/` (round 59's courses; round 60 changed none).
  - Fetched back from GitHub Pages and from the race server on Render, both by hash (`index.html` `a39d7a31...`, and
    the Nordschleife's, Spa's and the Turini's course files; the GP-Strecke's from GitHub Pages too).
  - Render's brotli copy of the page unpacks to the same file.
  - `server.js` unchanged.
- **Game artifact**: version `1796042520-afed`, checked by hash (`index.html` build E9FE `43b56588...` and the eight
  courses; its other scripts and voices unchanged). The private test copy has the same build (version
  `1796041132-ba5d`).
- **Source and tests** are on `main` now too.
- **Race Friends is at version 14** (round 57 raised it from 13): a page still open on round 56 can't join these races
  until it is reloaded.
- This round's own builds, never live by themselves: website BA1F (on round 58's 5077), artifact 9AFD (on C09C);
  stamps in `notes/stamps59.txt`.

**Request (30 November, 16:25):** "Every building's shapes, height and intended using/zoning with purpose-built designs
should be accurately implemented to match every buildings to their real life counterparts. Every parking lots and
infrastructures like utility poles, street lights, traffic lights, road signs, bollards, wind turbines, and other props
should be modeled and placed exactly how they look and where they are at real life accurately."

## In short

- **On the Ring's three courses, every building near the course is the state survey's 3D model.**
  - The source is the Rhineland-Palatinate survey's open 3D buildings (LoD2): each building's walls and roof faces as
    surveyed, its height, its roof type and its use from the land register.
  - That is every building within 370 m of the course's line:
    - Nordschleife: 795. They stand for 425 of the map's 470 outlines, and 277 of them the map does not have.
    - 24 Hours layout: 885 (453 of the map's 517 outlines; 330 not in the map).
    - GP-Strecke: 203 (85 of 109; 96 not in the map).
  - Where the map's outline is still drawn (a grandstand, a pit building, or one the survey hardly covers), the survey's
    faces over it are left out. What the survey leaves out of an outline it does cover is drawn from the map: 8 parts
    at the Nordschleife (2,243 m2), the largest 769 m2 of the Dorint hotel.
  - Their roofs take their colours from the state's aerial photo (2023): 782 of 795 at the Nordschleife. The other 13
    read green (a tree over them) or were too small to sample, and keep the rule's colour.
  - The building behind Tribune 13, left out in round 58, now stands there (18.2 m).
- **Everywhere, the map's buildings are built to their shape and use.**
  - Pitched roofs over L- and T-shaped outlines, their wings meeting in valleys. Before, only a plain rectangle got one;
    anything else was flat or a low slope.
  - Mono-pitch, pyramid, dome and onion roofs where the map says so; a roof's direction where the map gives it.
  - The map's building parts, each its own height and base (Monaco has 36).
  - Walls and windows by use: shopfronts toward the street, office bands of glass, a works' high strip windows,
    garage doors, a church's tall windows, a car park's open decks, a glasshouse's panes.
  - Grandstands as stands (rows of seats, a roof on posts); filling stations' canopies with their pump islands.
- **What stands by the roads is drawn where the map has it**, each kind as it is mounted or tagged:
  - street lamps (on an arm, on top of a mast, a cast lantern, on a wall; one arm or two);
  - traffic signals: a post with three lenses on the traffic's side of each way into the junction;
  - signs painted from their codes in Germany's, France's and Belgium's catalogues: speed limits with their figure, give
    way, stop, no entry, priority road, warnings, blue mandatory signs, parking, crossings, and a place's name sign with
    its name toward those coming in and crossed out toward those leaving;
  - bus stops (pole and sign, a shelter where the map has one), bollards and rows of them, gates and lift barriers
    (open where the course goes through), blocks, benches, bins, post boxes, phones, fire hydrants, advertising columns
    and boards, flagpoles, street cabinets, wayside crosses, information boards, picnic tables, vending machines,
    chargers, milestones, speed cameras;
  - power lines: at each support the map's kind - a wooden or concrete pole with its cross-arm, a lattice or tubular
    tower as tall as its voltage needs - and the wires, three to a circuit and an earth wire, sagging between;
  - wind turbines within 12 km, as tall as the map says (hub and rotor), their rotors turning, a red light on each at
    night; masts, towers, chimneys and water towers the map gives a height.
- **Car parks are drawn as surfaced.** The Ring's grass and gravel car parks were drawn as asphalt; now they are grass
  and gravel: 262,000 m2 at the GP-Strecke, 352,000 m2 in the 24 Hours layout. White bays only where the map draws
  them, or in rows along a paved car park's edges.
- **The game's own invented signs are no longer put on real courses**: the bend chevrons, warning triangles, a
  village's name boards and the street lamps it lined villages with. The map's own are there instead.
- **Solid where they stand**: the buildings beside the course by the survey's outlines; lamp posts, signal posts,
  bollards, hydrants, poles, advertising columns and the map's signs (breakable, as the game's are) within reach.
- **Every building and sign on Earth exactly is not possible from open data.** The section on limits says what is and
  is not there.

## What was wrong

Before this round:

- **Buildings** were the map's outlines, as tall as the map's height or levels, else by rule. Only a plain rectangle got
  a pitched roof; any other outline was flat or a low slope. A building's use changed little but its materials. Roof
  colours were the region's by rule: the Ring's villages got red tiles. In the photo most of their roofs are dark
  grey; 29 of the Nordschleife's 782 read red.
- **By the roads** there were only the map's lone trees, its tyre stacks, one kind of street lamp and one kind of power
  line (a box tower or a pole). Signals, signs, bus stops, bollards and the rest were in the packs but not drawn.
- **Car parks** were drawn as asphalt whatever the map said they were.
- **On real courses the game invented signs**: chevrons round sharp bends, warning triangles before them, name boards
  and lamp posts in villages. None of them were where real ones are.

Found by checking this round's first builds:

- **A survey building under several of the map's outlines went whole with one of them.** At the GP-Strecke the
  ring°werk complex (23,000 m2 in the survey) lies mostly under the BMW stand, so it was left out for the stand, and the
  boulevard, the arena and the event centre over the rest of it stood empty. Now only the survey's faces over what the
  game draws itself are left out.
- **Where the survey covered most of a map outline but not all of it, the rest went missing** (769 m2 of the Dorint
  hotel). Those parts are now drawn from the map.
- **The turbines beyond the stage's land all stood at one height**, the land's edge. Some were sunk 30 m into hills.
  They now stand on the far land's heights.
- **The first build stopped with an error when it drew a grandstand** (a name clash in the stand's code).
- **White bays were painted on grass car parks.** Bays are now inferred only on car parks the map says are paved.
- **A long power line was drawn kilometres from the course** (Inje's: 117 points). Lines are now kept within 630 m
  of the course (370 m for a minor line).
- **Communication towers with no height in the map were drawn 60 m tall.** Only those the map gives a height are
  drawn now.
- **Supplementary plates (Germany's 1000-series codes) were read as warning signs.** The codes are now matched whole.
- **A survey wall higher up a building was stretched down to the ground** (a tower's walls over its podium's roof).
  Only a wall's foot near the ground is now taken into the ground.
- **The photo's roof colours came out pale and blue in the game.** The photo reads blue by about a tenth, and it is
  brighter than the game's colours (its asphalt reads 124 to 135 of 255; the game's own asphalt colour is 70 to 75).
  The colours are now set so the photo's asphalt is the game's asphalt.

## What changed

**The packs** (`harness/enrich59.js`, `lod2_59.py`, `roof59.py`): the eight real courses fetched again from the map
(30 November 2026, 07:50 to 08:14 UTC), in the boxes each pack's map was fetched in:

- **Each building of the pack** gets the map's tags that shape it: its use, roof direction, dome or onion, and whether
  parts stand for it. 2,770 of the 2,793 outlines matched today's map.
- **The map's building parts**, car parks (outline, surface, kind) and mapped bays.
- **Every point the game now draws**, with the road it stands on (its width and heading there), the ways through a
  junction, a sign's codes, a place sign's name and end, a lamp's mount and arms, a support's material.
- **Power lines** with each support's kind, voltage and circuits.
- **The skyline from 12 km round**: turbines (hub height and rotor diameter from the map, else the maker's figures for
  the model it names, else a rule), and masts, towers, chimneys and water towers with a mapped height.
- **On the Ring's three courses, the survey's buildings** (`l2`), each matched to the map's outline it stands for:
  - Where the survey covers a map outline for the most part (40 %, or 25 % with a survey building's middle in it), the
    survey's buildings are drawn there and the map's outline is not.
  - Where the map's outline is drawn - a grandstand, a pit building, or one the survey covers less - the survey's faces
    over it are left out, and the rest of each survey building is drawn. One survey building can stand under several
    of the map's outlines: the ring°werk's 23,000 m2 under the BMW stand, the boulevard, the arena and the event centre.
  - A grandstand stays the game's stand, as tall as the survey's roof over it (the BMW stand 24.1 m, the Mercedes stand
    22.1 m).
  - What the survey leaves out of an outline it covers - a part of 60 m2 or more once slivers under 4 m wide are taken
    away (the two outlines lie a metre or two apart) - is traced and drawn from the map: 8 parts at the Nordschleife
    (2,243 m2), 8 in the 24 Hours layout (2,358 m2), 2 at the GP-Strecke (1,054 m2).
- **Roof colours from the state's aerial photo** (DOP20, 2023, from its web map service at 0.4 m a pixel):
  - the median of the photo inside each outline, drawn in to 60 % about its middle (a roof leans out in the photo by its
    height, up to 2 or 3 m);
  - none where a tree covers it;
  - set as the game's colours by the asphalt: along the 24 Hours layout's line (both circuits) the photo's asphalt
    reads red 124, green 128, blue 135; the game's own asphalt colour is 70, 72, 75. Each channel is scaled by that, for
    every building alike, so a roof stands to the road as it does in the photo.
- **Car parks' land cover** by their surface: grass, gravel or earth where the map says so.

**The game** (`patches/r59.py`, `patches/r59_scn.js`):

- **The pack builder** fetches and keeps all of the above for any course a player makes, except the survey's
  buildings and the roof colours.
- **Buildings** (`rwBuildings59`, `rw59L2Draw`): as listed in the summary. The windows are drawn by the walls' shader
  (no extra triangles), a pattern for each use.
- **What stands by the roads** (`rwScenery59`, `rw59Signs`):
  - Signs and signals stand on the traffic's side of the road they face, outside the course. Where the map puts one
    point in a junction's middle, each post is set back along its way in by the road across's half-width and 1.5 m.
  - Signs on posts the cars can break, as the game's own were.
  - The turbines' rotors turn with the game's landmarks, each its own size and speed.
- **Car parks**: grass and gravel by surface; bays where mapped; on paved ones, bays 2.5 m wide in rows along edges
  where 5 m deep fits.
- **Real courses**: no invented chevrons, warning signs, name boards or village lamp posts. A crossing the map has
  unmarked is no longer painted as a zebra.
- **The Real roads menu** credits the survey's 3D buildings and photo under the map's credit: "Nürburgring 3D buildings
  (LoD2) and their roofs' colours (aerial photo), Nordschleife T13: ©GeoBasis-DE / LVermGeoRP 2026, dl-de/by-2-0
  (www.govdata.de/dl-de/by-2-0), www.lvermgeo.rlp.de [Daten bearbeitet]."

## Tests

All on the final builds (BA1F and 9AFD), except where said.

- **The survey's buildings against the state's aerial photo**: drawn on the photo in Nürburg and Breidscheid, their
  outlines sit on the roofs (`results/pics/roofs_on_photo_nuerburg.jpg`, `roofs_on_photo_breidscheid.jpg`).
  - The map's outlines lie 1.4 m from the survey's: the median distance between their middles, over 257 one-to-one
    pairs at the Nordschleife.
- **The seeded stages** are unchanged: `fa8afef7b331`, on both the website and artifact builds.
- **Pit lanes** (`pitdrive58.js`): all 14 got through at 60 km/h without a blow, in the same times as round 58 (to
  0.1 s), with the same hardest wheel loads (to 0.01; Spa's first lane 4.4, as before 4.3 to 4.4).
  - On an earlier build of this round, one run of Spa's first lane brushed the course's own guard rail at 1.2 m/s
    (3 cm). Four more runs of that build and three of round 58's did not, and nothing this round adds stands there. That
    lane's run varies a little from one run to the next on both rounds' builds.
- **The T13 straight at 60 km/h** (`coursedrive57.js`): as round 58, no blow, 35.5 s, hardest load 2.13.
- **Race Friends** (`mp46`): host and joiner agree, and the course hashes are round 58's: Inje `4466b3e`, the player's
  course `da1d94b6`, Monaco `7eb853ab`, a seeded stage `67440cba`. No errors.
- **The artifact, offline** (`art52t`): no errors, no network requests.
- **Every course built and started on both builds** (`load59.js`, software rendering):
  - No errors.
  - Time to build and start: no difference beyond the spread between runs of the same build. Round 58's took 10.0 to
    13.3 s for the Nordschleife over three runs, this round's 12.0 to 12.8 s; the 24 Hours layout 12.6 to 16.0 s and
    14.9 to 15.7 s. Run one after the other, round 59's was the quicker on both.
  - Of that, the scenery's own part takes about half a second more in the 24 Hours layout (2.3 to 2.5 s before, 2.8
    to 3.0 s now).
  - Draw calls in the first frame: +2 to +20 (the GP-Strecke 223 to 243, the 24 Hours layout 226 to 246); Inje's has 6
    fewer, with the invented signs gone. Triangles in it: up to 4 % more (the GP-Strecke 668k to 693k).
- **Pictures**: the same places before and after, and each kind of thing up close (`results/pics`).

## Limits, plainly

- **Only the Ring's three courses have measured buildings.** These 3D buildings are Rhineland-Palatinate's. Most German
  states publish the same as open data, as do some other countries; each place would be work like this round's.
  - Courses a player makes get the map's buildings. The game does not fetch the survey's files itself: here they came
    as 2 km squares of up to 45 MB each (0.5 to 45 MB), read by a script.
  - Elsewhere the outlines are the map's, traced by volunteers (here 1.4 m from the survey's). Heights are the map's
    or its levels, else by rule. Roof shapes are the map's, else by rule.
  - The map says what a building is for at only some of them: 75 of 470 at the Nordschleife, 459 of 757 in Monaco.
    The others look like houses or sheds by size.
- **The survey's buildings are LoD2**: their outlines and roof planes, not balconies, dormers, chimneys or awnings.
- **Walls and windows are not measured.** Wall colours and materials are the region's by rule, or the map's colour
  tag. Windows are a pattern for the building's use, not where the real ones are.
- **Roof colours** are from one photo (2023, summer, midday), with the sun's light in them. They are set to the game's
  colours by one measure, the asphalt, and were checked by eye at two villages only. Roofs elsewhere are by rule.
- **What stands by the roads is only what the map has.** At the Nordschleife the map has 1 street lamp and 2 signs (two
  place-name signs). Monaco has 27 lamps, 15 signalled junctions, 55 bus stops. Whatever the map lacks is not drawn.
- **How each thing looks is its kind's model**, sized by the map where it says (a lamp's or pole's height), not the
  real one's exact design.
  - Signs are painted for codes from Germany's, France's and Belgium's catalogues. Other codes are not drawn
    (Inje's: none mapped).
  - Signals: the map usually has one point per junction. The posts are placed by rule from it, not where they stand.
  - Turbines: round the Ring all but one have their size (hub and rotor) from the map. Spa's 9 have none and are drawn
    by rule (82 m rotor, 94 m hub). How fast they turn is by rule.
  - Inferred bays: lines in rows along a paved car park's edges, not the real layout.
- **Fewer signs on real courses.** With the invented ones gone: Turini 48 to 30, Spa 31 to 23, Inje 26 to 18. The
  remaining ones are the rally's own boards and the map's signs. If the bend chevrons and warning signs should stay on
  the rally stages as a driving aid, that is a small change back.
- **Costs**: up to 20 more draws in a frame on the Ring's courses; the scenery takes about half a second longer to
  build there. The start times measured here vary by up to 3 s from run to run, so a change smaller than that would
  not show.

## Files

- `patches/r59.py`, `patches/r59_scn.js`: the patch and its module.
- `build59.sh`: both builds from round 58's.
- `harness/enrich59.js`: the packs. `harness/lod2_59.py`: the survey's 3D buildings. `harness/roof59.py`: the roof
  colours; `harness/roofchk59.py`: the photo with outlines and colours drawn on it.
- `harness/load59.js`, `pics59.js`, `gallery59.js`, `stats59.js`: measurements and pictures.
- `data/l2_*.json`: the survey's buildings in each Ring course's frame. `data/rc_*.json`: the roof colours. Both:
  ©GeoBasis-DE / LVermGeoRP 2026, dl-de/by-2-0, www.lvermgeo.rlp.de [Daten bearbeitet].
- `results/`: what the tests printed, and pictures.
