# Round 65: air-cooled engines cooled as they are built; no ground through bridges; nothing standing in tunnels

Applied to the round 64 builds (website 0B6B, artifact DD34) by `build65.sh` from `/home/claude/sr86`, giving website
8F26 and artifact 0333. No course's pack, voice, race server file or artifact module changed (`ft55.js` and `wv35.js`
are round 64's). Race Friends stays at version 17: nothing a page sends changed in form.

The request (1 Dec 2026, 20:13 KST): the ground poking through a bridge near the Nordschleife, the wall inside
Monaco's tunnel, air-cooled engines (the Ketch, the Ballista as a Formula Vee) overheating quickly - whether poor
airflow was the cause, and if so cooling them as their real counterparts are cooled - and the Ketch's overheating
smoke coming out of its front bonnet when its engine is in the tail. What was built, what the tests showed and what is
estimated are in `air-cooling-bridges-tunnels-2026-12.md` (also the project doc
`claude/air-cooling-bridges-tunnels-2026-12.md`).

Files:

- `patches/r65_mod.js`: the module, put in before `ENG_DEF`:
  - `COOL65_TL`: each kind of engine's limits (water-cooled as before; a 911-type and a Volkswagen-type oil's);
  - `COOL65_FAN`, `COOL65_CAR`, `COOL65_REF`: the two published fans (a 911's, a Volkswagen Type 1's), the two stock
    air-cooled cars' front oil coolers, and the point every air-cooled engine is calibrated to;
  - `cool65Prep` (at `engLayout`: the engine's fan, coolers, thermostats or flaps, and its fins' transfer units),
    `cool65Out` (the heat it sheds each second), `cool65Fume` (how hard it smokes or steams), `cool65Puff` (where a
    puff comes out: a radiator's vents, a single-seater's sidepods, an air-cooled engine's underside and grille);
  - `rwDeckClear65` (the ground under a real bridge's deck kept below it), `rwInTube65` (a point inside a real tunnel).
- `patches/r65.py`: the patch (27 replacements on each build): the module; `engLayout` calls `cool65Prep`; the
  Workshop's engine layout carries layout, cylinders, litres and oil cooler; the heat shed; `engineStep`'s wear and
  news and `engineFactor`'s loss of power by the engine's own limits; the two temperature readouts and the damage
  panel by them; the fume rate in the damage panel's data, replays and the live car; the three places a puff is made
  (the car, replays, other players' cars); a front blow's news (oil cooler or radiator); the roadside strip under a
  real bridge; `rwFit` (houses and now houses' parts out of a tube's walkway); the crowd's places, the walk map, and a
  town's street crowd and its barriers kept out of tubes; the texts; the build stamp.
- `patches/r65_i18n.js`: one new text (an oil cooler holed) in the six languages.
- `build65.sh`: both builds, stamped, every script parse-checked, the website's compressed copies.
- `harness/`: `cool65.js` (engine temperatures: on a level plane at set speeds, held flat out at 150 km/h, or a real
  course with the game's own driver), `deck65.js` (the ground under every real bridge against its deck),
  `bridge65.js` (pictures at bridges and rays down onto the road), `tunobj65.js` (what stands in each real tunnel, from
  the stage's data), `tun65.js` (pictures along a tunnel), `fume65.js` (pictures of each car's fumes, its engine held
  hot), `nose65.js` (a blow where each car's cooling sits, and what the damage says).
- `results/`: `run.sh` and what it wrote; `pics/` the picture sheets.
- `notes/stamps65.txt`, `notes/sum65.py` (the cooling runs as compact tables).

Third-party documents are not kept here.
