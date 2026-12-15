# Round 93 status (12 Dec 2026, KST)

Request (12 Dec 12:52 KST): "Proceed to next fixes and improvements."

State: on the TEST COPY only - artifact 9d26e3e1-d801-4445-9fb2-b5e06018aebb version 1797054949-700a (D93A, index.html
sha256 193c555c..., the other 429 files as before). Website page built (work/site93, stamp from its inputs) but NOT
pushed. Live is still round 90 (artifact 9f7422b5 1796998917-50f5 / website DEDF). Publish only when the user says so:
index.html to the live artifact (patch mode), work/site93/index.html (+ .br/.gz) to the website repo.

Builds: ./build93.sh [site] (art93 = art92 + patches/r93.py, stamp D92A -> D93A; site93.sh = site92 + r93.py, stamped,
notes/stamps93.txt). r93.py inserts patches/e93net.js (worker) and e93dbg.js (worker test hooks: stage timers 'times',
'joins', 'endsAt'). Hooks: code, widths, planes, elevated, joins, grading, debug.

What changed:
- Land kept under every road edge within its flat reach, the lower road's too (n93Cap in n91Grade): a node under the
  higher of two surfaces side by side took its height and the land between nodes rose over the lower road's edge -
  cars lifted onto the land, holes. Holes 32 -> 0, land over road 75 -> 2 over the 14 places.
- Junctions of bridges alone are decks (kind 1), not ground: the land rose 11 m to Mumbai's flyover junction and
  buried the Santa Cruz-Chembur Link Road's edges under it.
- Roads side by side at different heights (0.3-4.5 m) narrowed apart, the gap between their middles shared by their
  widths, 1.6 m half width at least (n93Apart): a flyover's ramp over the road it leaves (Mumbai SCLR-LBS connector).
- Minor roads (unclassified and below) narrowed where a building stands within their width on one side too.
- Junction planes fitted closest to the arms with least room to ease (weight (22 m / room)^2, at most 25).
- Road ends that meet with no connector joined by one of their own (n93Join; none found at the test places - kept as
  a safeguard).
- Audit (work/r93/audit.js): 'off' at middle samples only; a bump counted only where one of its three samples is in
  the road's own square (a square's buffer copy walked over its neighbour's surfaces is not driven - Paris's 5.9 m
  "step" at Pont d'Arcole was this).

Tests (round 93 audit; baseline = round 92's build under the same audit, a0f): holes 32 -> 0, land over road 75 -> 2,
steps > 0.2 m 569 -> 398, walls in lanes 108 -> 102, junction walks with faults 247 -> 200; biggest step 2.5 m (Paris
Pont d'Arcole's end), else <= 2.0 m. Per place (a5) holes/steps>0.2/walls: Busan 0/15/0, Gletsch 0/8/0, Korea rural
0/2/0, LA 0/62/7, Moscow 0/10/1, Mumbai 0/89/3, Munich 0/28/70, NYC 0/0/2, Paris 0/61/12, Russia rural 0/3/0, Sao
Paulo 0/61/2, Gangnam 0/3/1, Jongno 0/11/4, Tokyo 0/45/0. Packed places alps/turini/tokyo offline in art93: no errors,
no refused requests. Gletsch race: 6.21 km to the finish, no cuts, no off-road frames. Picture:
work/r93/round93_before_after.jpg (Mumbai flyover junction).

Stage times (work/r93/times.js, Tokyo, 6 squares, inclusive wall time with up to 3 squares at once): buildRoadModel
51 s (transTile 11 s, smoothLand 10 s with demEnsure, n92Place 7 s), r90Prep0 27 s (r90Bld 12 s, r90Infra 9 s,
r90Road 5 s, n91Finish 4 s of which n91Outline 4 s), n91Surface 2 s, n91Profile 1.5 s, n93Apart 1.2 s.

Known faults left: Mumbai SCLR under A H Wadia Marg and LA North Figueroa St (a bridge ending just past a road it
crosses, a junction or another road in the way of both its approach and the dip: its deck 1.2 m over the road);
Pont d'Arcole's north junction (two stacked levels, 0.45 m kinks); Tokyo Sangenjaya exit ramp (two decks 1.5 m apart
overlapping, no connector found); Munich pedestrian-zone walls (70, at lane ends against buildings); junction bumps of
0.2-0.5 m.
