# Round 85 analysis (interchanges)

Build: `cp work/art84/index.html work/dev85/test.html && python3 patches/r85.py work/dev85/test.html art B73C D85A`
(41 replacements). Packs: `work/r85/packs/*.json` (14 highway packs with `sapa`), copied into `work/dev85/real/`
(other packs are symlinks to `work/art84/real`).

Order at stage time (rwStageOf, hw84 only): rw85Widths (pack, before layout) → generateStage → rw85Plan (junction lanes,
clip85/hold85 on slip roads) → rw85Clear (decks vs course: needs → grade-limited profiles carried to neighbours, 4
passes; decks vs decks by height+layer; side trims; rw85Splits; final trims/hides → L.adj85, o.tr85, clip85 [a,b,1]).
Props: rw85Draw (lanes), rw85SaPaDraw, rw85RampTolls. HUD: rw85ZoneHud each frame (G.prog).

Key thresholds: RW85C top/bot 6.0 (top-to-top), lvl 1.0, g 0.05, ang 0.42 rad, gap 0.45; split reach = sum of half
widths + 0.6, node level tolerance 1.5 m, hold ≤ 8 m; deck–deck lift needs dy ≥ 1.5 and higher layer, ≤ 8 m; low
crossings > 3 m kept, else hidden.

Diagnosis tools: `work/r85/probes/clash3.js` (per-way clashes as drawn, trims and land clamp included), `sum85.js`
(one-line summary; `sum85b.js` works on round 84), `lowA.js`, `plan.js` + `tools/plan85.py` (plan pictures with hidden
stretches and height changes), `over.js`, `split.js`, `hidden.js`, `sapa.js`, `tg.js`; `harness/probe84.js` takes env
PRE (a script run in the page first, e.g. `globalThis.DBG85=1` for rw85Clear's debug records `T.c85.dbg/why/sdbg`).

Findings worth keeping:
- groundY includes the course's strip: rwBridges' clamp lifted any deck under the course onto its surface (fixed for hw84
  with rw85Land = terrain only).
- OSM layers contradict heights on stacked bridges (Rainbow Bridge upper deck's two directions at layers 3 and 4, same
  height): lifting by layer alone cascaded to 29 m. Lift only when already above by ≥ 1.5 m and the layer agrees.
- Shiodome entrance: no nose by separation (drawn 2.1–2.4 m from the course line for 380 m); taken from its start beside
  the course, the lane cut short of the C1's underpass.
- Crowd (spectators/marshals) came from the set pieces, not T.props: emptied for hw84 before crowdPlaceProps.
