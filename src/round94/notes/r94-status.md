# Round 94 status (12 Dec 2026, KST)

Request (12 Dec 15:29 KST): "Fix all. Every locations on Earth should be accurately implemented."

State: on the TEST COPY only - artifact 9d26e3e1-d801-4445-9fb2-b5e06018aebb version 1797080290-dcbf (D94A, index.html
sha256 2dc3dc2d22363d05..., the other 429 files as before). Website page built (work/site94, stamp 7378 on 03AC) but
NOT pushed. Live is still round 90 (artifact 9f7422b5 1796998917-50f5 / website DEDF). Publish only when the user says
so: index.html to the live artifact (patch mode), work/site94/index.html (+ .br/.gz) to the website repo.

Builds: ./build94.sh [site] (art94 = art93 + patches/r94.py, stamp D93A -> D94A; site94.sh = site93 + r94.py,
stamped, notes/stamps94.txt). r94.py inserts patches/e94net.js (worker). Hooks: code, portals, cracks, steep,
underground. env R94SKIP=part,part leaves parts out (tests only).

What changed:
- Steep places (steep): a road's profile was held to its class's limit (25 % for small roads, 12-18 % for bigger
  ones) and a junction's plane to 12 %, flatter than the hillsides of Shimla, Hong Kong, San Francisco, Rio or the
  Norwegian and Andean hairpins: roads were cut flat into the hill, the land closed over their uphill edges, holes.
  Now a stretch of road may be as steep as its land (its slope over 40 m each side, plus 5 %, 37 % at most - Baldwin
  Street's), the slope taken from each half of that span and the lesser of the two (a hillside is steep both ways;
  one building's, cutting's or trench's edge in the land model is steep on one side only: Chicago, Gangnam). Land no
  steeper than the old limit keeps it, and so does the first 10 m from a junction (the new limit reached 40 m out):
  an arm let down from a junction's plane as steep as its land fell from the plane's edge as a cliff (Chongqing). A
  junction's plane may be as steep as its steepest arm (plus 3 %, 37 % at most) where its land is steeper than 12 %.
  (n94G, n94Jn, n94Cap.)
- Cracks: the worker's own query of the surface (n91Y) now bridges a junction's cracks as the physics has since round
  92 (15 cm): a building's wall piece in a crack stood in the junction (Munich walls 70 -> 21).
- Underground: a junction of tunnels alone is a tunnel's floor (kind 2), not ground (Buenos Aires' Paseo del Bajo).
- Portals: road ends with no connector are joined across levels where one is at grade and the other a bridge's or
  tunnel's end.
- Tried and left out: n94Apply (a bridge's approaches raised and the road under it dipped through one junction: no
  measurable gain - Mumbai's and LA's low decks unchanged); long structures followed across squares to their portals
  (n94Ext/n94Portals/n94Line: Paris's Pont d'Arcole junction got 6 holes, a 10.6 m step; no gain elsewhere). Their code
  is in the round's history only.

Tests: the audit (work/r93/audit.js, now skipping squares not built) at 50 places - the 14 of rounds 91-93 and 36
round the world (work/r94/worldA.txt, worldB.txt: London, Rome, Istanbul, Cairo, Lagos, Nairobi, Cape Town, Dubai,
Delhi, Bangkok, Hong Kong, Shanghai, Singapore, Jakarta, Sydney, Mexico City, Rio, Buenos Aires, Bogota, Chicago, San
Francisco, Reykjavik, Geiranger, Los Caracoles, Shimla, Alice Springs, Tamanrasset, Hakone, Stelvio, Ames, Chongqing,
Almaty, Tehran, Vladivostok, Pyongyang, Honolulu). Baseline: round 93's page under the same audit (a5, w0). 741 km of
road walked. Holes 2510 -> 863, off the model 4680 -> 2539, steps > 0.2 m 4206 -> 3469, walls in lanes 537 -> 416,
land over road 8 -> 6, junction walks with faults 1104 -> 1033. Per place holes: Hong Kong 837 -> 162, Shimla 914 ->
218, Rio 202 -> 5, San Francisco 44 -> 0, Pyongyang 32 -> 17, Geiranger 22 -> 4, Sydney 2 -> 2; unchanged: Los
Caracoles 215, Buenos Aires 83, Cape Town 51, London 41, Hakone 31, Vladivostok 31, Chicago 3. Slightly worse: Cape
Town steps > 0.2 m 53 -> 66, Mexico City 46 -> 49, Shimla walls 4 -> 8. Packed places alps/turini/tokyo offline in
art94: no errors, no refused requests (the autopilot leaves the road at Turini and sticks at Tokyo's start as in round
93). Gletsch race: 6.21 km to the finish, no cuts, no off-road frames. Picture: work/r94/round94_before_after.jpg
(Lombard Street, San Francisco: round 93's road flattened into a mound, round 94's up the hill).

Audit caveat found this round: the car rolls while the audit waits for the squares (about 2.7 m/s on Moscow's
Tverskaya), so a long wait (network) moves the 400 m circle - Moscow's "regression" (42 steps) was 2.5 km more road
walked; with the same wait round 94 is 10 steps, as round 93. Compare km before trusting a difference.

Known faults left: Los Caracoles (215 holes, junctions on the hairpins buried by the uphill land, J10); Buenos Aires
and London (tunnel and street arms joined at one connector - the junction walks between them cannot pass); Hong Kong
and Shimla (stacked hairpins: 162 and 218 holes, steps up to 58 m where a walk passes between levels); Cape Town
(parking-aisle and driveway bridges with missing decks); Hakone (a small bridge's deck 1.2 m under its banks);
Vladivostok tunnel junction (8.3 m); Shanghai Yan'an elevated (11 m); Mumbai r418 and LA r620/r855 decks 0.4-2.9 m
over the road under them; Tokyo Sangenjaya overlapping ramps.
