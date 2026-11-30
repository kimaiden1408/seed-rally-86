# Round 61: tyres and wheels of your own design

Applied to the round 60 builds (website 31FD, artifact E9FE) by `build61.sh` from `/home/claude/sr86`. No course's
pack, voice or race server file changed; the builds carry round 60's over. Of the artifact's modules only `ft55.js`
(the flexible ring) and `wv35.js` (the detailed wheels) changed, with its page.

The request: let players build any tyre in the Workshop, from 1920s thin tyres to wide GT and Formula slicks, with
every characteristic acting on the tyre's behaviour, temperature and wear as the real tyres' do. What was wrong, what
changed and what the tests showed are in `own-tyres-and-wheels-2026-11.md` (also the project doc
`claude/own-tyres-and-wheels-2026-11.md`).

Files:

- `patches/r61_ty.js`: the module, put in by the patch after round 43's build keys:
  - `TY61_CON`, `TY61_PAT`, `TY61_RUB`, `TY61_WHL`: the nine constructions, 16 tread patterns, 16 rubber compounds and
    nine kinds of wheel, each with what it does to the tyre (and the published figures it is set by, in comments);
  - `ty61Axle`, `ty61Code`, `ty61Parse`, `ty61Clean`: a design (`B.tyd`: `1|front|rear`, each axle
    `construction,width,profile,rim,rim width,pattern,depth,rubber,wheel`) read, checked and written;
  - `ty61Dim`: its size as it is written (`30 x 3½`, `5.50-16`, `205/55 R16`, `305/670-13`);
  - `ty61Comp`, `ty61Sheet`: the compound and the data sheet worked out from a design, as the rally tyres' are;
  - `ty61Reg`: a build's design among the compounds (each axle's sheet and compound with it);
  - `ty61Spec`, `ty61Cold`, `ty61PLim`, `ty61WH`: the setup's spec, cold pressures and pressure range, each axle its
    own;
  - `ty61Apply`, `ty61Design`, `ty61MeshOf`, `ty61Show`: the build's spec and look on its own tyres (the radius each
    axle's suspension was built round, `tyRref`; the wheels drawn at each axle's size; the Workshop's car standing on
    them);
  - `ty61EraMu`, `ty61Peak`, `ty61Corner`: the grip the crew drivers plan on, and the sheet's grip and cornering figures;
  - `TY61_PRE`: the 23 real tyres to start from; `ty61Own`: the body's own gravel tyres as a design;
  - `ws61Tab`: the Workshop's Tyres tab.
- `patches/r61.py`: the patch (exact-count replacements; the page's own script for both builds, and the artifact's
  `ft55.js` and `wv35.js`): the module and its build key; the design found as the rally compounds are (`tyreFor`,
  `tyresFor`, `tyreSheet`, `tyreCompound`, `tyreEraMu`, `tyreWheelFor`, `tyreBuild`); the setup (`setupRec`,
  `setupSpec`); the physics each axle its own (`stepCar`: radius, inertia, compound, pressure, heat, cooling, flexing,
  wear; the grip floor out of the window; four-wheel drive's final drives geared apart, `diffSolve`'s centre coupling
  with them; `carSetup`'s struts as built for the body's own tyres); the ring (`ftPrep`, `ftColumns`); the dashboard's
  tyre colours; the setup's pressure range; the Workshop's tab, its framing, the Chassis tab's and the wheels' note;
  the wheels drawn (`tyreMeshFit`, `showroomCar`; wire and wooden wheels; the detailed wheels' treads and radii);
  Race Friends version 15.
- `patches/r61_tr.py` writes `patches/r61_i18n.js`: the tab's 151 new texts in Korean, Japanese, Chinese, Spanish,
  French and German.
- `build61.sh`: both builds from round 60's, every script checked to parse. `notes/stamps61.txt`: the builds' stamps
  and hashes (website 2289, artifact 0FE1).
- `own-tyres-and-wheels-2026-11.md`: the write-up.

Tests (`harness/`, run from `/home/claude/sr86` by `results/run.sh`; what they printed is in `results/`; they use the
shared `lib46.js`, `lib.js` and `shot46.js` as in `src/round49/harness/`):

- `ty61sheet.js` (`sheet61.json`): every real tyre's sheet, and the checks against published figures.
- `ty61ride.js` (`ride61.txt`): the car's height at rest on the rally sets, on veteran tyres and on 1975 Formula One
  slicks.
- `ty61roll.js` (`roll61.json`): each axle's wheels rolling at the road's speed at a steady 80 km/h; four-wheel drive's
  centre coupling's slip and torque.
- `ty61edge.js` (`edge61.json`): designs at the ends of the range, driven for a minute.
- `ty61drive.js` (`drive61.json`, the brush; `drive61_ring.json`, the flexible ring): two laps of Inje by the crew
  driver on each design. `drive61_copy.json`: the Carrack's rally tarmac tyres copied as designs (its own sizes, and
  235/40 R18); `drive61_copy_modern.json` (`ONLY='on BODY' BODY=avocet_16t`): a modern car's rally sets against a
  design copying them. `drive61_first_wear.json`: the first drives, on an earlier build, before the racing compounds'
  wear was set by race distances (and before four-wheel drive's gearing and the ride height).
- `ws61.js` (`ws61.json`, `pics/ws61_*.jpg`): the Workshop's Tyres tab, the texts left as in English in each language,
  the setup screen's line; `pics61.js` (`pics/stage61_*.jpg`): the designs on a stage.
- `ty61keys.py`, `ty61keys_have.js` (`i18n61_keys.json`, `i18n61_had.json`): the tab's texts, and which the page's
  tables already had.
- Round 60's checks on the final builds: `stagehash46.js` (`hash61.txt`, `hash61_art.txt`), `mp46.js` (`mp46_61.json`,
  `.log`), `art52t.js` (`art61.json`, `.log`), `pitdrive58.js` (`pitdrive61.txt`).
