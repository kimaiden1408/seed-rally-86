# Round 66: each car's aerodynamics part by part, and drafting

Applied to the round 65 builds (website 8F26, artifact 0333) by `build66.sh` from `/home/claude/sr86`, giving website
1078 and artifact 93C9. No course's pack, voice, race server file or artifact module changed (`ft55.js` and `wv35.js`
are round 64's). Race Friends stays at version 17: nothing a page sends changed in form.

The request (2 Dec 2026, 00:35 KST): "Implement real aerodynamics and drafting(slipstreaming) for all cars which gives
every shape of cars and parts affecting air flows and car behaviors with real physical mechanisms accurately." What was
built, what the tests showed and what is estimated are in `aerodynamics-drafting-2026-12.md` (also the project doc
`claude/aerodynamics-drafting-2026-12.md`).

Files:

- `patches/r66_aero.js`: the module, put in before `stepCar`:
  - `AE66`: the constants (the wake's two parts, the paths kept, a nose close behind, cars side by side, the devices'
    loss in a wake, the body in yaw, pitch and height); `AE66.on` false gives the old sum of the air (for the checks);
  - `ae66Sheet` (each car's parts, cached by its spec), `ae66Prof` (the body's sections from its drawing),
    `ae66Parts` (each fitting's kind, place and size), `ae66Formula` (a single-seater's parts from its build),
    `ae66Build`, `ae66Plain` (a car with no shape to read), `ae66Match` (the parts' sum matched to the car's figures),
    `ae66Ge` (the ground-effect laws);
  - `ae66Step` (each step: the air each part meets and its forces where it acts), `ae66Push`, `ae66Dents`;
  - `ae66Near` (the cars near: their wakes along the paths they drove, a nose close behind, the pull alongside) and
    `ae66Crumb` (a point on a car's path).
- `patches/r66.py`: the patch (7 replacements on each build): the module; `stepCar`'s sum of the air replaced (the old
  kept for `AE66.on` false); the engine's cooling air and air temperature; the brakes' cooling air; a fitting torn off
  marked for the physics (realistic damage); the body's repair clearing it; the build stamp.
- `patches/r66_i18n.js`: empty (no new text).
- `build66.sh`: both builds, stamped, every script parse-checked, the website's compressed copies.
- `harness/`: `survey66.js` (what each car's aero can be built from), `aero66.js` (sheets; ride heights at rest; the
  parts' answer to yaw, pitch and height; drafting at set gaps; damage), `dyn66.js` (flat out and coasting, a
  crosswind, two cars flat out one behind the other; new air against old), `stage66.js` (the stage driver on seeded
  stages, still and windy, new against old), `rx66.js` (a rallycross race against the game's drivers), `bench66.js`
  (the cost of a step), `stagehash66.js` (stagehash46 with the parts' air switchable).
- `notes/`: `stamps66.txt`, `wakefit.py` (the wake's constants fitted to the measurements), `chart66.py` (the chart).
- `results/`: `run.sh` and what it wrote; `pics/aero66.png` the chart.

Third-party documents are not kept here.
