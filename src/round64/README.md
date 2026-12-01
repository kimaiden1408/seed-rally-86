# Round 64: every racing class's tyres and wheels; the single-seater's wheels meet the wall

Applied to the round 63 builds (website F27E, artifact ED4F) by `build64.sh` from `/home/claude/sr86`, giving website
0B6B and artifact DD34. No course's pack, voice or race server file changed. Two of the artifact's modules changed
under their own names: `ft55.js` (the flexible ring: a racing compound's graining, blistering and cliff, strip by
strip) and `wv35.js` (the detailed wheels: ten tread drawings, the sidewall band). Race Friends goes to version 17.

The requests: every wheel and tyre compound across four-wheeled motorsport, with treads, performance, wear and
thermodynamics as in life; and the Ballista's collider, whose invisible box met walls before its wheels did, so that
wheels and suspension never tore off. What was built, what the tests showed and what is estimated are in
`series-tyres-2026-12.md` (also the project doc `claude/series-tyres-2026-12.md`).

Files:

- `patches/r64_ty.js`: the module, put in before `ws61Tab`:
  - limits widened (`TY61_LIM`), constructions `endur`, `oval`, `drag`, `dirt`, `kart`, `truck`, `xcr`, and `ty64Dim`
    (each class's way of writing a size);
  - treads `gp4`, `wetv`, `gtwet`, `aw`, `rwet`, `rx`, `at`, `dirtb`, `drag`, `trib`, `ff`;
  - `ty64R` and the 52 compounds (best temperature, window, wear, and `gr`, `bl`, `cl`, `hk`, `warm`, `band`);
  - wheels `mgcover`, `alu1`, `steel5`, `rallyw`, `beadlock`, `spindle`, `truckal`;
  - `ty64Comp` (a compound's extras onto the tyre the physics uses), `ty64K` (grip lost to graining, blistering and the
    cliff), `ty64Step` (how graining and blistering grow and heal), `ty64Report` (the stage report's lines);
  - `ty64X`, `TY64_F1`, `TY64_WET`, `TY64_SER`: the catalogue, 33 classes and 111 tyres;
  - `ty64Pick`, `ty64RubSel`, `ty64Rows`: the Workshop's two lists, the compound list by class, the sheet's lines;
  - `FM64`, `fm64Boxes` (the single-seater's ten boxes), `fm64WheelBars` (a tyre against a barrier as three circles),
    `fm64Torn` (a torn-off wheel's upright and brake hidden, its links left as stubs).
- `patches/r64.py`: the patch. `page`: the module, sizes, warmers, the grip factor in both branches of `stepCar`,
  sliding heat, `ty64Step` in the wear step and after the ring's, the report, the picker, the collider (boxes, wheel
  contacts, a wheel's own blow, the wing passing its blow on, `applyHits`, `cornerBlow`, a lost wheel's box skipped,
  the running gear told whose damage to read, hidden parts in `MechParts.sync`), `MP_V` 17, the texts. `page_ft`: the
  ring's strips. `page_wv`: tread drawings, names, the band.
- `patches/r64_tr.py`, `patches/r64_i18n.js`: 131 texts; Korean all of them, the other five languages the picker, the
  sheet, the compounds and the report.
- `build64.sh`: both builds, stamped, every script parse-checked.
- `harness/ty64sheet.js` (every catalogue tyre's sheet, 36 published figures), `ty64heat.js` and `heatshow64.py`
  (where tyres settle on a level plane), `ty64treads.js` and `pics64.js` (pictures), `ws64.js` (the Workshop's lists,
  languages, a phone-sized window), `fm64wall.js` (boxes and five runs at a wall), `fm64game.js` (into a barrier in the
  game with the keys), `fm62drive.js` (round 62's lap harness, now able to run a catalogue tyre: env TYD).
- `results/`: `run.sh` and what it wrote; `pics/` the picture sheets.
- `notes/tyres64_research.md` (published figures and their sources), `notes/tyres64_table.md` (the catalogue as
  built), `notes/stamps64.txt`.

Third-party documents are not kept here.
