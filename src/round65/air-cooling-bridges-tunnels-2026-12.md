# Air-cooled engines cooled as they are built; no ground through bridges; nothing standing in tunnels (round 65)

## Status

**Status: live** (1 December 2026, about 22:33 KST), with rounds 61 to 65 together, as the user asked ("publish",
22:31).
- **Website**: commit `547408c` on `main`: the round 61 to 65 sources fast-forwarded onto it, then the page (round 65's
  build 8F26) and its compressed copies; `real/` unchanged (none of these rounds changed a course's file).
  - Fetched back from GitHub Pages and from the race server on Render, both by hash (`index.html` `530c29b9...`; the
    Nordschleife's course file from GitHub Pages, Spa's from Render).
  - Render's brotli copy of the page unpacks to the same file.
  - `server.js` unchanged.
- **Game artifact**: version `1796132152-ad47`, checked by hash (`index.html` build 0333 `c2d5cd0a...`, `ft55.js`
  `4bd7b0b0...`, `wv35.js` `e045e244...`; its courses, other scripts and voices unchanged). The private test copy has
  the same build (version `1796131410-9c7e`).
- **Source and tests** are on `main` now too.
- **Race Friends is at version 17** (round 61 raised it from 14 to 15, round 62 to 16, round 64 to 17): a page still
  open on round 60 can't join these races until it is reloaded.
- This round's builds are the ones live: website 8F26 and artifact 0333 (on round 64's 0B6B and DD34); its source
  commit `7e1db6a`; stamps in `notes/stamps65.txt`.

The request, 1 Dec 2026 (20:13), with three screenshots: "Fix near bridge terrain geometry clipping problem and monaco
wall inside the tunnel. All air-cooled engine quickly overheats like Ketch and Ballista. Are poor air flows to engine
while driving causing problems? If it is the problem, implement real air flows or fan cooling engine exactly like real
life counterparts. Also, Ketch smoke while engine overheating comes from front hood which isn't engine placed at."

**The answer to the question: yes.** An air-cooled engine was cooled as if it were a weak radiator: too little air for
its power, nothing to its front oil cooler from the car's own speed, and its oil judged by a water-cooled engine's
coolant limits. It now has a fan driven by its crankshaft that moves the air its real counterpart's fan moves, a
cooler in the nose fed by the car's speed, thermostats and flaps that open where theirs do, and its own oil's limits.

## What was wrong

- **Air-cooled engines.** The heat an air-cooled engine shed was 0.65 of what a radiator sized for its power would,
  scaled by revs, behind a thermostat that held most of it back until 85 to 100 °C; the car's speed added nothing. Its
  oil was then judged by a water-cooled engine's limits: overheating from 112 °C, losing power from 112, wearing from
  118. On two laps of the 7.7 km GP circuit at 25 °C with the game's own driver, the Ketch passed 112 °C after 74 s,
  peaked at 126 °C and finished with 52% of its engine; the Tasman 6R after 91 s (125 °C, 59% left); the Ballista
  built as a Formula Vee after 158 s (122 °C, 66% left). The water-cooled cars ran at 87 to 91 °C.
- **Where the fumes came out.** An overheating engine's steam came out 0.35 m behind the nose of every car whose engine
  is not mid-mounted, and over the tail of every mid-engined one. The Ketch's engine is in its tail, so its steam came
  out of its front bonnet; and an air-cooled engine has no water to make steam.
- **Bridges.** Under a real course's bridge the roadside strip's ground is the map's heights. Where what passes under
  a short bridge (a stream, a lane) is narrower than the height map can show, the ground stood up through the deck: at
  all 19 of the courses' own bridges above the deck's underside, at 17 of them above the road's surface itself (worst:
  1.54 m at Turini; 0.52 m at the 24-hour course's bridge; 0.45 m at the Nordschleife one in the screenshot). It showed
  as a band of grass across the road.
- **Monaco's tunnel.** Three parts of the building over the tunnel (from the map, 12.5 m tall) stood in the tube with
  their walls across the road: the game kept whole buildings out of a tunnel's tube but not buildings' parts. And 26
  spectators of the town's street crowd, 6 camping chairs and the crowd's steel barriers stood on the tunnel's
  walkways, which count as pavement. (The round white thing beyond the wall in the screenshot is the end of a jet fan
  hung from the tunnel's roof, seen from far off: a road tunnel's ventilation. It stays.)

## What changed

### Air-cooled engines

The heat an air-cooled engine sheds each second is now the sum of:

- **The fan's air through the fins and the cooler in its housing.** The fan is driven from the crankshaft at a fixed
  ratio, so the air it moves is in proportion to the revs (the fan law): it cools most flat out, least lugging in a
  high gear. The car's speed adds nothing to it (the intake is in the engine's housing). How near the fins bring that
  air to the heads' heat falls as the flow rises (transfer units going as the flow to the -0.3). The air is as dense as
  the course's height and the day's temperature make it.
- **A cooler in the nose**, where the car has one, fed by a third of the car's speed through it (est.) once its
  thermostat opens: nothing when standing still, the most at speed.
- **Thermostats and flaps.** A 911-type engine sends its oil through the cooler in the fan's air only once past 83 °C
  (with it shut, the fins alone: 45% of the fan path, est.), and to the nose once past 87 °C, each fully open about
  12 °C on (est.). A Volkswagen-type engine's flaps in its housing hold the air back until 65 °C and are fully open by
  80 °C (est.; shut, 30% of the air).
- The engine itself to the air around it, and water splashed on it (as before).

| | Ketch 30, Tasman 6R | Ballista as a Formula Vee | Any other air-cooled Workshop build |
|---|---|---|---|
| Fan | 1,390 litres a second at 6,100 rpm (the 2.0-litre 911 S's) | 566 litres a second at 4,000 rpm (the Type 1's 1300-1600) | a flat-six: the 911's; a flat-four of up to 2.1 litres: the Type 1's; any other: 10.5 litres a second for each kW at its revs of most power |
| Its oil cooler | in the fan's air, and in the nose: 0.07 m² (Ketch), 0.08 m² (Tasman), est. | inside the fan housing, as Formula Vee rules keep it | in the nose if the build has an oil cooler (0.35 cm² for each kW, est.); a flat-six without one, 0.06 m² |
| Fins' transfer units | 1.06 (Ketch), 0.86 (Tasman) | 0.48 | set the same way |
| Warm / hot / overheating | 115 / 121 / 125 °C | 110 / 116 / 120 °C | as the 911-type (a Type 1-type flat-four: as the Vee) |
| Losing power / wearing / smoking | from 128 / 132 / 128 °C | from 124 / 128 / 124 °C | as the 911-type (a Type 1-type flat-four: as the Vee) |

The fins' transfer units are set for each engine so that, held flat out at 150 km/h on a 25 °C day, its oil settles
at 110 °C: the hard-driving figure owners and racers of these cars give. The limits are the oil temperatures they
give: a 911 about 90 °C on the road, time to ease off at 121 °C on a track, 125 to 130 °C too hot; a Volkswagen 90 °C
best, up to 120 °C, critical beyond. The heads run hotter than the oil (1.7 times as far above the air, est.: about
170 °C heads with 110 °C oil on a 25 °C day), which is what the fan's air is warmed by. The readouts (OIL on the dash, the damage
panel) turn amber and red at each engine's own limits. Water-cooled engines are as they were.

A blow where an air-cooled engine's cooler sits (the nose for the Ketch and the Tasman; the engine bay for the Vee)
now says "Oil cooler holed: watch the temperature" and takes that share of its cooling; a water-cooled car's still says
"Radiator holed". The new text is in all six languages.

### Fumes from where they come out

- A water-cooled engine's steam comes out over its radiator: through the bonnet over the radiator in the nose of a
  front-radiator car, behind the cabin over the side radiators of a mid-engined one, and out of the tops of a
  single-seater's sidepods (its nose, where it has none).
- An air-cooled engine makes **blue-grey oil smoke**, not steam, from 128 °C (a Volkswagen's from 124): most of it
  blown out under the back of the engine by the fan's air and rising behind the car, some seeping up through the
  grille over the engine. A holed cooler in a Volkswagen's fan housing smokes too.
- The same in replays and on other players' cars in Race Friends.

### Bridges

Under a real course's bridge, the roadside strip's ground is kept at least 0.35 m below the deck's underside (the
road's surface less the deck's depth), out to 0.85 m past the road's edge, and rises beside it no steeper than 0.9 in
1 to the map's ground. Only the courses' own bridges (19, on the Nordschleife, the 24-hour course, the GP circuit,
Turini and Bollène) are touched.

### Tunnels

- A building's parts are left out where any of their walls comes within a tube's walkway of the road's line (half the
  road, the gutter, the walkway and 0.3 m), as whole buildings already were.
- No spectator stands in a tunnel's tube: not the stage's crowd, not the town's street crowd (and so none of their
  camping chairs), and the street crowd's steel barriers are not put there either. The walk map marks a tube as no
  place to stand or run to.

## Tests

All on the final builds. The machine ran three sets of tests side by side; the two-page race ran alone.

**Nothing else moved.** The seeded stage's hash is still fa8afef7b331 and the 13 seeded drives hash as round 64's on
both builds. Every other body's builds and codes (53) read as on round 64; every other car's crew the same; the tyre
catalogue's sheet (111 tyres) the same on both builds; round 62's and 63's checks of the single-seater the same (63's
on both builds). The pit-lane drive is as round 64's. The artifact runs offline with its five modules. Two pages raced
over the race server at version 17 with no errors. Water-cooled cars on a level plane (the Halberd X4, the Katana Evo
and the Ballista, at 60, 110 and 150 km/h and flat out) read exactly as on round 64's build, every sample.

**Air-cooled engines on a level plane** (dry tarmac, the gearbox shifting itself, 3 minutes at each speed, then 4
minutes flat out; Damage: Real). Oil temperature at the end of each, °C:

| Car | Air | Round 64: 60, 110, 150 km/h | flat out | Now: 60, 110, 150 km/h | flat out |
|---|---|---|---|---|---|
| Ketch 30 | 25 °C | 91, 97, 111 | peaked 128, losing power at 157 km/h; engine left 39% | 78, 87, 89 | 99 at 243 km/h |
| Tasman 6R | 25 °C | 93, 96, 110 | peaked 127 at 153 km/h; 46% left | 85, 87, 89 | 95 at 214 km/h |
| Formula Vee | 25 °C | 93, 102, 123 (it could hold only 136 km/h) | peaked 123 at 115 km/h; 44% left | 72, 76, 87 | 99 at 160 km/h |
| Ketch 30 | 35 °C | 93, 100, 119 | peaked 130; 26% left | 84, 88, 90 | 108 at 241 km/h |
| Tasman 6R | 35 °C | 95, 98, 117 | peaked 127; 41% left | 87, 88, 91 | 100 at 217 km/h |
| Formula Vee | 35 °C | 94, 107, 124 (only 119 km/h) | peaked 124; 32% left | 74, 80, 96 | 109 at 160 km/h |

None overheated, lost power or wore at all now. **Held flat out at 150 km/h** (as up a long climb, 7 minutes, 25 °C):
the Ketch settled at 106 °C (third gear, 6,990 rpm), the Tasman at 98 °C (fourth, 6,100 rpm), the Vee at 103 °C
(fourth, 5,940 rpm); on round 64's build all three passed 123 °C and lost power. Air-cooled Workshop builds on the
generic fan (an inline-four and a mid-engined four made air-cooled) settled at 107 and 116 °C held flat out at
150 km/h, 84 and 81 °C flat out on the level.

**Two laps of the GP circuit** (15.4 km, the game's own driver, 25 °C, at most 520 s):

| Car | Round 64: over 112 °C after | peak | engine left | Now: peak | engine left |
|---|---|---|---|---|---|
| Ketch 30 | 74 s | 126 °C | 52% | 95 °C | 100% |
| Tasman 6R | 91 s | 125 °C | 59% | 95 °C (finished, 519.8 s) | 100% |
| Formula Vee | 158 s | 122 °C | 66% | 91 °C | 100% |
| Halberd X4 (water) | – | 90 °C | 100% | 90 °C | 100% |
| Katana Evo (water) | – | 90 °C | 100% | 91 °C | 100% |

**A blow where the cooling sits** (each car square into a wall at 45 km/h, nose first, or tail first where its cooler
or radiator is behind the cabin): the Ketch and the Tasman "Oil cooler holed" (78% and 71%), their cooling at
110 km/h and 100 °C oil down to 91% and 90% of an unhurt car's; the Vee "Oil cooler holed" (70%), down to 64%; the
Katana and the Halberd "Radiator holed".

**Bridges.** The ground under every one of the 19 bridges measured against its deck, column by column across the
deck's width and parapets: on round 64's build it stood above the deck's underside at all 19 and above the road's
surface at 17; now it is at least 0.35 m below the underside everywhere and 1.43 m or more below the road. Pictures at
the Nordschleife bridge in the screenshot and its twin on the 24-hour course, from a chase camera's place and from
above: the band of grass across the road is gone.

**Tunnels.** What stands in each real course's tunnels (Monaco's two, Turini's and Bollène's), from the stage's own
data: in Monaco, building parts across the tube 3 then, none now; spectators in a tube 26 then, none now; camping
chairs 6 then, none now (Monaco's crowd is 260, from 295). Turini's and Bollène's tunnels had none and have none.
Pictures every 12 m along Monaco's long tunnel from a driver's height: the stone wall and the chairs are gone; the jet
fans hang from the roof as before.

**Fumes.** Each car at the start of the GP circuit with its engine held hot (140 °C air-cooled, 125 °C water-cooled),
pictures from the side, a rear three-quarter and a front three-quarter: on round 64's build the Ketch steamed from its
front bonnet; now it smokes blue-grey from under its tail and through its engine grille, as do the Tasman and the Vee;
the Katana steams over its radiator in the nose, the single-seater from its sidepods.

## Limits, plainly

- **Published:** the two fans' flows; the 911's oil thermostats' opening points (83 and 87 °C from the 1969 S; 83 °C
  for the front cooler in the 993's manual); that a Formula Vee's oil cooler stays in the fan housing. **From owners and
  specialists, not makers:** the oil temperatures the limits and the 110 °C calibration rest on.
- **Estimated:** the front coolers' sizes and the share of the car's speed through them; how far past opening the
  thermostats and flaps are fully open; the fins' share with the oil thermostat shut; the heads' temperature against
  the oil's (1.7 times as far above the air); the heat going into the oil (the game's own figure for every engine:
  0.85 of the gross power, 0.75 turbocharged, plus 3 kW). Each engine is calibrated to one point (110 °C held flat out
  at 150 km/h, 25 °C); nothing was checked against a real car's gauge over a lap.
- **Not modelled:** the heads' own temperature (the gauge reads the oil, as these cars' gauges do), the fan's own
  power (a 911's takes about 5% of the engine's), the later 911s' fan on the front cooler, a little ram air into the
  engine lid's grille at speed, oil lost from a holed cooler (a holed cooler in a Volkswagen's housing takes up to 55%
  off its whole fan path, which stands in for it and is harsher than the cooler's own share).
- **The smoke** is the game's particles placed from the engine bay; it was not compared with footage.
- **Laps with the game's own driver do not repeat run to run** on any build (lap times differ by fractions of a
  second, crashes come at different places), so the GP-circuit table shows whether an engine overheats, not
  bit-for-bit runs; the Ballista crashed on one of its runs here. The game's physics for water-cooled cars is unchanged
  bit for bit (the seeded drives).
- **The single-seater's crew check** differs from round 64's in the one measure noted then: the driver's arm dips
  4.1 cm into the cockpit wall at its worst against 4.5 cm (it depends on when its samples fall).
- **Bridges:** only the courses' own bridges were changed. Where another road or a railway crosses over the course,
  the ground there was not changed or measured. A picture from beside Turini's bridge, down in its valley, shows a pale
  gap under the deck on both builds; it was not looked into (a driver on the road does not see it).
- **Tunnels:** a bench, a tree, a crossing and a give-way sign of the map's stand inside Monaco's tube in the map's
  data; the game's scenery already leaves them out there, and the pictures show none.
- The Workshop still offers a radiator size for an air-cooled build; it only changes how water splashed on the engine
  cools it, as before.

## Sources

- 911 fan: forums.pelicanparts.com/5148759-post14.html (the 2.0-litre 911 S's fan, 1,390 litres a second at 6,100
  rpm, from the workshop manual; Mezger on the 917's blower); forums.pelicanparts.com/3276676-post6.html (fans by
  model at 6,100 rpm).
- 911 thermostats: forums.pelicanparts.com/11112390-post7.html (from the 1969 S: engine 83 °C, front cooler 87 °C);
  rennlist.com 993 forum attachment 773938d1383054845 (964 87 °C, 993 83 °C, per the manual).
- 911 oil temperatures: rennlist.com/forums/911-forum/114614-oil-temp-on-a-2-7-a.html;
  rennlist.com/forums/racing-and-drivers-education-forum/274800-oil-in-air-cooled-3-2-how-hot.html;
  rennlist.com/forums/911-forum/4932-pre-1989-911-engine-cooling-another-long-one.html.
- Volkswagen fan and cooling: oocities.org/vwresource/fan (20 cubic feet a second at 4,000 rpm);
  listarchive.vwtype3.org/archives/2002/august/msg00368.html (550 and 575 litres a second at 4,000 rpm);
  oocities.org/vwresource/cooling_system; oocities.org/vwresource/overheating (the flaps).
- Volkswagen oil temperatures: paruzzi.com/uk/karmann-ghia/electricity/dash-instruments/2633/.
- Formula Vee's cooler: apexspeed.com/forums/showthread.php?p=621352.
- 917: Mezger, "The development of the Porsche Type 917 car" (17 hp, 2.7% of about 630 hp), via acurazine.com;
  gt40s.com/goto/post?id=253448 (2,400 litres a second). The 911's fan's share of its power (4.7% on the first 911,
  after Ludvigson): forums.pelicanparts.com/porsche-911-technical-forum/520886-flat-fans-revisited.html.

## Files

- `patches/r65_mod.js`: the module (`COOL65_TL`, `COOL65_FAN`, `COOL65_CAR`, `COOL65_REF`, `cool65Prep`, `cool65Out`,
  `cool65Fume`, `cool65Puff`, `rwDeckClear65`, `rwInTube65`).
- `patches/r65.py` (27 replacements on each build), `patches/r65_i18n.js` (one text, six languages), `build65.sh`.
- `harness/`: `cool65.js`, `deck65.js`, `bridge65.js`, `tunobj65.js`, `tun65.js`, `fume65.js`, `nose65.js`;
  `results/run.sh` runs the lot.
- `notes/stamps65.txt`, `notes/sum65.py`, `notes/cmp65.py`, `notes/sheets65.py`, `notes/README65.md`;
  `pics/`: the three picture sheets (fumes, Monaco's tunnel, bridges).
