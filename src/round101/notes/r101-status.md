# Round 101 status (15 Dec 2026, KST)

State: TEST COPY only - artifact 9d26e3e1-d801-4445-9fb2-b5e06018aebb version 1797303235-3c41 (D101), published
15 Dec 11:54 KST. Website page work/site101 NOT pushed. Live is still round 90.

Builds: ./build101.sh [site] (art101 = art100 + patches/r101.py, D100 -> D101). r101.py inserts patches/e101net.js
(worker). Parts: code, unfold, notches, hairpins.

Found: the audit's big steps at mountain places are mostly hairpins, few at square seams (Shimla 0 of 337, Caracoles 8
of 451 within 1.5 m of a seam - work/r100/seamcls.js). At Los Caracoles' turns (work/r100 grid probes): the road's line
climbed 18-25 % round the turn (the land's own fall), the inside edge some 50 % with the bank; the rows' inside points
swung round the line's corner point, leaving a wedge of no road inside the turn - the land there graded to whichever
edge was nearer, 0.4-0.7 m apart on its two sides (a car cutting the inside met it).

What changed (worker, road model):
- n101Hairpins (in r90Prep0, before the square's parts): where a road turns > 100 deg within 30 m (not a motorway, not
  on a bridge/tunnel, not unpaved beyond gravel/earth), its 20 m about the apex climb at most 6 %, the rest of the climb
  shared by 35 m of each leg while they stay under 18 %; not within 40 m of a junction on that road (planes reach along
  arms - a first try with 10 m doubled Shimla's off-height faults at Ripon Hospital Road), not within 15 m of the
  square's edge. Profile laid as a mean over 6 m.
- n101Notches: on each ribbon edge, a row's point inside the chord from the row before to the row after (a sharp
  corner's notch, area over 0.1 m2) gets a triangle of the road's surface on those three points.
- n101Unfold: on the side the road turns to, a column's points that make no headway along the line (projection advance
  under a fifth of the rows') are merged into one point (a cut end's own where present) - a fan, not a fold.

Tests vs round 100 (work/r101/g101, g101c vs work/r100/gF): steps over 0.2 m Caracoles 472 -> 166, Stelvio 64 -> 40,
Shimla 358 -> 352 (max 1.7 -> 1.4), Gletsch 10 -> 11, Hakone 36 = 36 (off 94 -> 88), Geiranger 6 = 6; no holes, walls,
land-over changes. Six cities identical. Alps drive 1.11 km no hits; Gletsch race 278.4 s, 0 cuts; Turini pack drive
fails at its start in both rounds 100 and 101 (the test driver; to look into).
