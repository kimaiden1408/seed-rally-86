# Round 63: the single-seater in the Workshop - a working dash, its own parts, classes in one step, any car you like

Applied to the round 62 builds (website 12CC, artifact 6198) by `build63.sh` from `/home/claude/sr86`, giving website
F27E and artifact ED4F. No course's pack, voice or race server file changed, and none of the artifact's modules: the
builds carry round 62's over. Race Friends stays at version 16.

The requests: a working gauge like the real car's; the Ballista fully customisable, drivetrain to suspension and aero,
with parts of its own, so it can be turned into a Formula 3000, Formula Ford or Formula Vee car and the like; then,
players free to build whatever cars they want. What was built, what changed and what the tests showed are in
`single-seater-workshop-2026-12.md` (also the project doc `claude/single-seater-workshop-2026-12.md`). The user's
photos are not kept here.

Files:

- `patches/t63/mk63_fm.py`: run by the build; reads round 62's module (`patches/r62_fm.js`, in `src/round62`) and
  writes `patches/r63_fm.js` (kept here as built), the car's builder with its parts read from the build:
  - `FM63_STOCK`, `fm63P`: the parts as first built, and a build's own (`S.fm`);
  - `fm63M`: the wheelbase's remap (the tub kept, the engine bay and all behind it moved);
  - `FM63_FW`, `FM63_RW`: the wings by kind; spans, height and flap from the build;
  - `fm63Dash`: the display and the dials on one canvas, the shift lights' strip and the window as two faces;
  - `fm63Engine`, `fm63Hoop`: the engine in the open by its layout and cylinders, the roll hoop;
  - in `fm62BuildRig`: sidepods or open radiators, the cover by kind, the four floors, wheels and tyres by design, the
    lever (gate, sequential, paddles) and clutch pedal, the bulkhead, its switches and the lights' pod;
  - in `fm62Mech`: push-rods, outboard coil-overs or a beam axle and swing axles; drums or discs; driveshafts where
    the wheels are driven; `fm62Shell`: the contact points for the build's sizes.
- `patches/t63/r63_wsA.js`: the build's new keys (`FM63_KEYS`, `FM63_DEF`), the Grand Prix engine's shaping
  (`CU_TUNE_GP`).
- `patches/t63/r63_wsB.js`: `fm63Clean`, `fm63Parts` (weights), `fm63Aero` (drag, downforce and balance from the
  parts), `fm63Apply` (the build onto the car the physics drives), `fm63Design`, `FM63_CLS` and `fm63Class` (the
  classes), `fm63Tabs`, `fm63Tab`, `fm63After` (the Workshop's tabs for it).
- `patches/r63.py`: the patch (exact-count replacements; parse-checked by the build).
- `patches/r63_tr.py` writes `patches/r63_i18n.js`: 95 texts in six languages.
- `build63.sh`.
- `harness/fm63check.js`, `fm63phys.js`, `fm63game.js`, `fm63pics.js`, `ws63.js`.
- `results/`: the checks' outputs and the pictures' sheets.
- `notes/stamps63.txt`: the builds' stamps and hashes.
