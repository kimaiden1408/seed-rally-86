# Round 55: the ring tyre tested against FTire and real tyres; its losses and heat put right

Applied to the round 54 builds (website 1C40, artifact 2E24) by `build55.sh` from `/home/claude/sr86`:

- `patches/r55.py`: the patch (exact-count replacements) for the website, the artifact and the artifact's ring module:
  - `ftModal`, `ftKernel`, `ftSub`, `ftNormal`, `ftFricNew`: every loss of the ring (the tread's and belt's hysteresis
    and their viscous damping) scaled per wheel by `P.hq` = (nominal load / load)^`FT_HK`, `FT_HK` = 1.2; the caches keyed
    by it (caps raised: solutions 400 to 600, kernels 700 to 1,400);
  - `ftWheel`: the load smoothed over 0.1 s and taken in steps of 13% for `P.hq`; the slip work the contact rows missed
    (`Pex`) counted as friction (the tread's surface share heated, the tread worn) and only what is left beyond the
    whole slip work counted as hysteresis (`wh.ftQ`);
  - the artifact loads its ring module as `ft55.js` (made from `ft51.js`).
- `notes/stamps55.txt`: the builds' stamps and hashes (website F04B, artifact AB82).
- `ring-tyre-real-tests-2026-11.md`: the write-up (also the project doc `claude/ring-tyre-real-tests-2026-11.md`).

Tests (`harness/`, run from `/home/claude/sr86`; they use `lib46.js` from `src/round46/harness`; what they printed is in
`results/`):

- `mf62.js`: an MF 6.1/6.2 evaluator (forces, moments, rolling resistance, vertical, patch, standing stiffness, rolling
  radius) for a `.tir` file. The measured tyre is TNO's 205/60 R15 (MF-Swift 6.2), from
  https://github.com/OpenTire/sandbox (`MFeval_to_C++/TNO_car205_60R15.tir`); it is not copied here.
- `ftreal.js`: the ring built to that tyre's specs, four numbers fitted, then every test against the MF side: vertical,
  patch, standing, lateral, longitudinal, camber, pressure, rolling resistance (the ISO 28580 point too), relaxation,
  modes. `VAR` sets a variant of the ring's own parameters (`variants*.sh` run 33 of them, on round 54).
  `ftcmp.js` prints the key figures one line each.
- `ftcleat.js`: the FTire paper's measured obstacle runs (a triangle 200 × 10 mm and a cleat 28 × 10 mm, fixed spindle at
  2,950 N, 40/80/120 km/h): the ring over the exact shapes and over them sampled as the game samples a road.
- `ftev.js`: rig runs (`EXP=static,modal,roll,rollx,cleat,relax,heat`); `heat` is FTire's identification run (steady
  slip at 50/100/200 km/h and 0°/4° at 100 km/h, 30 min, from 15 °C). On round 55 the rig's own heat split is the
  wheel step's.
- `ftstage.js`: the player's car driven by the game's stage driver over a run of stages on one set of tyres (classic or
  ring), with temperatures, pressures, wear and each tyre's heat budget (`STAGES`, `CLASSIC`, `PAGE`, `OUT`).
- `ft55chk.js`: a seeded repeat and a flashback's copy driven twice (bit-identical), and the cost per car step of the
  ring and the classic tyre.

Results:

- `results/measured/`: the TNO tyre against rounds 54 and 55 (`summary.txt` is `ftcmp.js` on both).
- `results/variants/`: the 33 variants (round 54).
- `results/cleat.*`: the obstacle runs.
- `results/rig54/`: round 54's rig (a: static, modal, rolling; b, c: rolling by speed; d: cleat, relaxation, heat).
- `results/rig55_heat.*`: round 55's heat rig.
- `results/stages/`: `stage_classic_*` (the classic tyre), `stage_ring_*` (round 54's ring), `stage_ring55_*` and
  `heat55_*` (round 55's first try, the load scaling alone; `heat55_*` with heat budgets), `stage_ring55b_*` (round 55 as
  built), `art55_stage.*` (one stage on the artifact build). `stage_classic_maquis.txt` timed out; the mountain run on
  the ring did not finish.
- `results/checks55.txt`: `ft55chk.js` on round 54's website and round 55's website and artifact.
- `results/stage_hashes.txt`: 13 seeded stages, the same on rounds 54 and 55.
