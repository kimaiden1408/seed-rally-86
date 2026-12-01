# Round 62: the single-seater (the Ballista V10) among the special vehicles, its driver, and a driver's own field of view

Applied to the round 61 builds (website 2289, artifact 0FE1) by `build62.sh` from `/home/claude/sr86`, giving website 12CC
and artifact 6198. No course's pack, voice or race server file changed, and none of the artifact's modules: the builds
carry round 61's over.

The requests: put the 1996 Formula One car in the user's photos into the special category, every size, proportion and
part modelled as on the real car; then give it the same driver model as the other cars, and make the default field of
view a real driver's view rather than life-size. What was built (an original car of that kind, at the published sizes of
a 1996 Formula One car and to that year's rules; its driver the crew's own model; a driver's own field of view, 120
degrees across, as the default lens), what changed and what the tests showed are in `single-seater-2026-12.md` (also the
project doc `claude/single-seater-2026-12.md`). The photos are not kept here.

Files:

- `patches/r62_fm.js`: the module, put in by the patch after the special vehicles' factory:
  - `FM62`: the sizes, the tub's and nose's sections, the sidepods', the engine cover's, the wings' places, the livery;
    the driver's eye, seat and feet;
  - `fm62TubLoop`, `fm62Wall`, `fm62PodLoop`, `fm62CoverLoop`, `fm62Loft`, `fm62Plate`, `fm62Foil`, `fm62Lathe`,
    `fm62Box`, `fm62Blob`: the sections (the cockpit's wall among them) and the ways of making surfaces from them;
  - `fm62BuildRig`: the car's meshes (body, trim, glass, cockpit; the wheels on bones), its driver built by the crew's
    model (`crewBuild`, alone: its bones, its mesh and light copy, the steering column it turns), lamps, cameras,
    exhausts and rig, as the car kit's rigs are;
  - `fm62Mech`: the running gear by MechParts' parts (wishbones, push-rods, track rods, toe links, driveshafts,
    uprights, discs, calipers, ducts), following the wheels;
  - `fm62Shell`: the points it meets the ground and walls with;
  - the special vehicles' factory handing the car to its builder; its tyres set up as round 61's designs.
- `patches/r62.py`: the patch (exact-count replacements): the car's figures among the special vehicles, its suspension
  type, engine place, design, sound settings and starter; its fuel; its own setup on every surface and its rake; tyre
  warmers; no beams from a car without head lamps; not a Workshop body; the wheels at each axle's own size; Race Friends
  version 16; `CREW`: the crew's model for a driver alone (`o.solo`), a car's own feet (`o.feet`), no handbrake
  (`o.hb.kind` 'none') and a cockpit's own walls (`R.walls`), and the replay's cameras for a driver alone - every other
  car's crew built and moved as before; `VIEW`: a driver's own field of view (`VIEW_DRV`, View 'driver') as the default
  lens, the choices kept from before read (`View.s.v` 2), the View tab's option and texts.
- `patches/r62_tr.py` writes `patches/r62_i18n.js`: the ten new texts in Korean, Japanese, Chinese, Spanish, French
  and German.
- `harness/fm62pics.js`: the model in a lit room, true-projection views over a grid, close views, the driver's view, and
  its extents; `fm62check.js`: every car built, the single-seater measured, its texts; `fm62crew.js`: the driver as
  built and moved, every other car's crew hashed (run on round 61's build too), the lens for a set of screens;
  `fm62phys.js`: its figures on a level plane; `fm62drive.js`: laps of a real circuit by the game's driver;
  `fm62game.js`: the game played with it on Spa; `fm62replay.js`: its replay's cameras; `fov62perf.js`: the two lenses'
  drawing cost; `sheets62.py`: the pictures put together.
- `notes/stamps62.txt`: the builds' stamps and hashes.
- `results/`: the checks' output (`check62*`, `crew6*`, `phys62.txt`, `drive62.*`, `snd62.txt`, `hash62*.txt`,
  `mp46_62.*`, `art62.log`, `pitdrive62.txt`, `fm62replay.*`, `fov62perf.*`, `game62.json`) and `results/pics/`
  (`round62_views.jpg`, `round62_details.jpg`, `round62_driver.jpg`, `round62_view.jpg`, `round62_game.jpg` and the
  pictures they are made from).
