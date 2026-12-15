# Round 92 status (12 Dec 2026, KST)

Request (12 Dec 08:08 KST): "Fix every wrong points to make Earth mode flawless."

State: on the TEST COPY only - artifact 9d26e3e1-d801-4445-9fb2-b5e06018aebb version 1797047221-b4ff (D92A, index.html
sha256 c4d96b32..., the other 429 files as round 91's). Website page built (work/site92, stamped from its inputs) but
NOT pushed. Live is still round 90 (artifact 9f7422b5 1796998917-50f5 / website DEDF). Publish only when the user says
so: then index.html to the live artifact (patch mode), and work/site92/index.html (+ .br/.gz) to the website repo.

Builds: ./build92.sh [site] (art92 = art91 + patches/r92.py, stamp D91A -> D92A; site92.sh = site91 + r92.py, stamped,
notes/stamps92.txt). r92.py inserts patches/e92net.js (worker) and e92dbg.js (worker test messages: netAt, rawGrid,
roadAt, segsAt, drops, clearAt, consAt). Hooks: heights, structs, anchors, ground, grading, tunnels, piers, walls,
network, page (crack tolerance), debug.

What changed (all in the worker unless said):
- Heights agree across squares: profiles from a 60 m local grade envelope (n92Envelope) instead of a square-wide
  shortest-path; heights pinned where a road crosses a square's edge (n92Pins: land target from +-12 m median and
  Gaussian, a structure's need), eased over 60 m (120 m for structures); covered runs flattened only when wholly in
  their own square, and up to 220 m long where no road at grade or railway crosses over the middle (n92Crossed).
- Structures placed in every square: a piece whose bridge/tunnel is given as shares of the whole segment was dropped
  when its square held fewer than two of the segment's connectors (22 of 64 such pieces round Gangnam). Now placed by
  following the segment into the squares around, up to three away (n92Place), and by its own true ends (n92Ends,
  n92TrueEnds: ends not cut by the buffer edge are places 0 and 1).
- Clearance (n92Clear): a bridge stands 5.8 m over the road at grade it crosses; where it falls short its approaches
  climb at 5 % (8 % at most) along their own road to its first junction or overlapping road (n92Chain, n92Ramp,
  n92Over), and the road under it dips by what is still short (3 m at most), also to its junctions. Only roads that run
  under it (not ones meeting it at its ends). Deck height from the road under it (n92UnderH); a structure's end at a
  connector held at the roads at grade there (n92ConH); connectors recounted after covered runs become grade
  (n92Regrade - a portal under a building at a junction was not held: Jongno 6.7 m step).
- Structure decks: conflicting bounds -> the line between the ends (no saw-tooth).
- Land: the town ground's opening smoothed over 25 m and applied per point (no 3-8 m stair, no +-10 m spikes - Moscow);
  graded to the lower of two surfaces a storey apart (n91GradeY: Paris lower quay under Pont d'Arcole's end); kept
  under every road near (n92Bounds: hairpins); low bridge decks graded to (n92LowDeck).
- Network: a connector's ends more than 1.5 m apart in height split into levels (n92Levels); clusters merged only over
  flat edges (n92Flat).
- Walls: building walls off any surface in their height (not just grade); tunnel walls skipped where another road runs
  beside; piers checked over their whole footprint (Tokyo Shuto, LA Harbor Freeway piers in lanes).
- Page physics: a point within 15 cm of a road triangle is on it where nothing holds it outright (cracks between a
  junction's pieces - Mumbai's elevated junction let wheels fall 11 m).

Tests: work/r92/audit.js via runaudit.sh (14 places). Round 91's table -> round 92 final (a15):
holes 1168 -> 28, steps > 0.2 m 1916 -> 559, walls in lanes 360 -> 108, land over road 71. Biggest step 11.4 m
(Mumbai) / 6.7 m (Jongno) -> 1.9 m except Paris 5.9 m. Per place (a15): Busan 0/32/0, Gletsch 0/8/0, Korea rural
0/2/0, LA 9/87/12, Moscow 0/4/1, Mumbai 1/110/5, Munich 1/17/67, NYC 0/0/2, Paris 3/94/14, Russia rural 0/25/0,
Sao Paulo 14/105/2, Gangnam 0/6/1, Jongno 0/25/4, Tokyo 0/44/0 (holes/steps>0.2/walls). Same-load comparisons
(baseline = this build without placing/clearance) in a11/b11. Packed places alps/turini/tokyo offline in art92: no
errors, no refused requests (turini's autopilot sticks on the first hairpin as in round 91). Earth race at Gletsch
(work/r90/course.js): 6.21 km to the finish, no cuts, no off-road frames. Picture: work/r92/round92_before_after.jpg.

Known faults left: Paris Pont d'Arcole's north end lies on a square edge and its junction differs between the two
squares (5.9 m step, foreign samples); Munich pedestrian-zone walls at street edges (pedestrian streets narrower than
their default width); Sao Paulo centre's valleys under viaducts too high in the land model (lower roads dip at most
3 m); junction bumps of 0.2-0.5 m in Mumbai, Tokyo, Busan; LA ramp ends. Audit counts vary a little with load order.
