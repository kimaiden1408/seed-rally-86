# Round 104 status (15 Dec 2026): the performance analyser

Request (15 Dec 14:43 KST): "Also, after that, build the system to analyze full game performance detailed for optimization."
Project doc: claude/performance-analyser-2026-12.md (local copy work/r104/doc/). Plan doc: claude/shared-world-2026-12.md.

## Builds
- Artifact D104 (on D103): work/art104, ./build104.sh. Changed: index.html (e92f350e...), i18n-more.js (1904c5b8...).
- Website 9FA2 (on EF57): work/site104, ./site104.sh (not pushed; live stays round 90 until "publish").
- Test copy 9d26e3e1-d801-4445-9fb2-b5e06018aebb published: version 1797318990-f1dd (15 Dec 16:16 KST), files index.html + i18n-more.js.

## Code
- patches/e104page.js: `Perf` (wrappers put on when it starts and taken off when it stops; per-label self/inclusive times in
  a Float64Array per frame; work outside a frame as "(between frames) ..."; renderer.render wrapped by scene (sky,
  world, car, other); shadowMap.render wrapped ("draw shadows"), GPU timer queries per render call, the shadows' pass
  tagged; frame records: ms, iv (rAF gap), calls, tris, world's, gpu, gpuSh, programs, textures, geometries; long tasks
  via PerformanceObserver; kinds by EARTH.mats / W86.mats names, plants (sr86-plant key), far trees, land (e91land),
  stage chunks, cars, else "root: fn:line ← fn:line" from an Object3D.add hook and perfTag (InstPool.make) - names only
  while on; memory with each ArrayBuffer once; bench (StageAI on stages/real courses - physics-step hook; Earth road
  follower ported from work/r99/drive2.js), ablate (layers.mask 0 per kind, paired with base timings before and after,
  shadows' pass held, half the pixels); HUD top right (Shift+F8, ?perf, Settings > Performance analyser, localStorage
  sr86.perf), Benchmark 30 s, Copy report (text + JSON); perfTag.
- patches/r104.py: module before roadTex; settings markup after #wvNote; Perf.init() before the first frame; perfTag in
  InstPool.make; words (7 languages) after the wheels' German line (i18n-more.js for the artifact, inline on the site).
- harness/perf104.js (LV, SECS, TOP, W, H, CAR, DRIVE=0), tools/perfsum104.py, tools/perfdiff104.py.
- Test scripts: work/r104/hudshot.js, paneltest.js, langtest.js.

## Tests
- Panel opens by Shift+F8, shows numbers, closes with every wrapper removed; settings section and note; the panel's
  Benchmark 30 s and Copy report work; no page errors.
- Words in ko/ja/zh/es/fr/de on the website page.
- Analyser's own cost: not measurable within the noise (Gfx.busy 9.4 off, 8.5 on, 6.9 off again).
- Suites: work/r104/suite (seed 202, Ouninpohja, Monaco, Shuto C1, Earth Paris, Earth Ouninpohja forest; vlow, high)
  and work/r104/suite2 (seed 202, Paris; low, medium). Summaries: work/r104/suite_summary.md. Findings in the doc.

## Known limits
- On this machine (software rendering) frames are slow, so the 30 s drive covers only 0.02-0.4 km of game time; the
  savings in "between frames" are quantized to the screen's frames - read the graphics card column.
- Kinds are named by the code that built them only for what was built while the analyser was on.
- Earth worker time (EARTH.stats.ms) counts tiles only.

## Published live (15 Dec, about 16:54-17:01 KST), rounds 91 to 104 together
- Artifact 9f7422b5-bdd7-4521-8310-1c5ee37770a4: 1796998917-50f5 (D90A) -> 1797321276-99a3 (D104). Changed files only:
  index.html (e92f350e...), i18n-more.js (1904c5b8...); checked by list_files. ft51.js (not loaded by the page) left out;
  the voice files are kept as they were.
- Website: commit 36cfa5d (index.html 9FA2 a33cfc4f... and its compressed copies, README, src/round91 to src/round104).
  Race server tested before the push (harness/srv90.js: every file the same, a Shuto course built with its photographs):
  work/r104/srv104.txt. After it: notes/fetchback104.sh -> work/r104/fetchback104.txt, the page and its compressed
  copies, a sample of the courses and config.js identical on GitHub Pages and Render.
- Write-ups updated to say live: earth-everywhere, earth-fixes, earth-more-real, shared-world, performance-analyser.
