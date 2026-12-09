# Round 84: working notes for later rounds

## The memory hold still open
- Fixed: CarShade's entries kept `s.T` (and `s.info`, `s.q.wi`, `s.sc`) of the stage each shade was last laid on; they are
  dropped only after 300 idle frames in `CarShade.frame()`, which the menu never calls. buildStage now clears them.
- Still open: now and then (about 3 times in 5 for `shuto_c1_out` then `akagi`, never seen with the older courses) the
  previous stage stays reachable after another is opened, even 40 s later. Seen for the C1 outer loop and the Wangan;
  not for the bay loop, the Hanshin Loop, the Aqua-Line or the Albabstieg (one run each).
- What it is not: anything reachable from the window or the script's top-level names through data properties, Map or
  Set entries or symbol keys (`harness/leak84.js`); any closure of 12,000 reachable functions or of the DOM's on-handlers
  (`harness/leak84c.js`, which reads each closure's scope through the DevTools protocol); three.js's render lists
  (`renderer.renderLists.dispose()` frees nothing). Stubbing `rw84HwProps`, `rw84LampGlow` and `rw84SeaSheets` together
  freed it once, but with the hold coming and going that proves little.
- A heap snapshot with the stage held runs the page out of memory (over 4.8 GB while it is taken); one with it freed
  works (130 MB). V8's `--track-retaining-path` is not in this Chrome.
- Next to try: a snapshot with less in the page (a smaller held course: the Wangan's start), or the retainers of the
  marker object `OldStageMark84` found by streaming the snapshot to disk and walking it in Node.

## Kinks at bridge ends
- rw84Solve holds a bridge's ends at the at-grade roads' heights there, which are the elevation tiles' ground at the end
  node. At a river bank or a hillside abutment that ground is off by metres (30 m cells): A9 at the Altmühl (deck 3.05,
  approach ground 6.7: the course dips 3 m, 9.5 % over 50 m); A13 below the pass (deck end 655.7, ground 663.7 within
  60 m: 9.3 % over 50 m).
- A fix would hold a bridge end at the approach's ground some 20-40 m back from the abutment, or smooth the at-grade
  course with a motorway's vertical curves (sag about 4 km, crest about 10 km). Either changes every real course's
  heights, so needs every pack rebuilt and checked.

## Map details met
- The A9 northbound on the Altmühl descent (km 22.4-26.8 of the lay): a one-lane `hgv=designated` carriageway beside a
  two-lane `hgv=discouraged` one. The lay now lists the cars' ways (the original is kept as
  `work/r84/lay/a9_unlimited.truckroad.json.bak`).
- The A13's Luegbrücke: `lanes=1`, `maxspeed=60`, a note of the rebuild until about 2030.
- Main-line toll booths lie within 1 m of the course's line (Kisarazu-Kaneda 0.9 m, Schönberg 0.2 m, Millau 0.9 m, Salik
  0.2-0.6 m); slip-road booths beside an expressway lie 3.8 m or more off it. The plaza test is now 2.5 m.
- The road field (`T.fieldAt`) skips its search where no ground-shaping road is within 75 m, so it never finds an
  elevated road's points; the props now use `rw84Pt` (the course's own points in 32 m cells, the first lap on a circuit).
