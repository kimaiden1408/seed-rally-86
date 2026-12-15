# Round 95 status (13 Dec 2026, KST)

Request (13 Dec 02:05 KST): "Fix remainings" - the faults round 94's report left.

State: on the TEST COPY only - artifact 9d26e3e1-d801-4445-9fb2-b5e06018aebb version 1797105199-2c8a (D95A, index.html
sha256 9867eeff86649077...; the other 429 files as before). Website page built (work/site95, stamp 432C on 7378) but
NOT pushed. Live is still round 90 (artifact 9f7422b5 1796998917-50f5 / website DEDF).
Publish only when the user says so: index.html to the live artifact (patch mode), work/site95/index.html (+ .br/.gz)
to the website repo.

Builds: ./build95.sh [site] (art95 = art94 + patches/r95.py, stamp D94A -> D95A; site95.sh = site94 + r95.py,
stamped, notes/stamps95.txt). r95.py inserts patches/e95net.js (worker; empty this round but its header). Parts: code,
land, edgepins, planes, covered. env R95SKIP=part,part leaves parts out (tests only).

What changed:
- land: a land tile the source lacks at this zoom (Mapterhorn stops at z12-13 beyond the lidar - most of the world) is
  made from its parent, and now with the parent's neighbours in too (one parent pixel round it), so the pixels along
  its edges blend real heights. Before, they blended whatever tile was in at any zoom, often kilometres wide: a 1.6 km
  pit in the land at Los Caracoles' hairpins (the hairpins and a snow shed plunging to 2144 m), two squares' land
  metres apart where they met (a junction on the edge buried 1.3 m), Shimla's 58 m steps, Mexico City's bumps.
- edgepins: a bridge's or tunnel's height pinned where it crosses a square's edge (round 92) was spread 120 m along it,
  over its own ends too (where it meets a road at grade), and the pin knew only the portals on its own road within 12
  m. A connector with a road at grade is now a portal to the pin too, every portal bounds the pin (6 % from it, as the
  structure's own heights are bound), and the spread stops at the structure's ends: Buenos Aires' garage tunnels
  along a square edge had been pulled 4-7 m below the streets they leave; London's and Vladivostok's tunnel junctions.
- planes: a junction's plane was fitted closest to the arms with the least room (round 93) - a lane's or an alley's
  too: Hong Kong's Chiu Lung Street (a stepped lane, 11 m) set its junction with Des Voeux Road 1.8 m over the main
  road. Where the plane then misses a main arm's end (an arm within two classes of the junction's biggest) by more than
  0.4 m, it is fitted again with the lanes at their width's weight only; where it misses by less, the lane is still
  eased in (fitting the lanes out everywhere put 0.8 m kinks into service lanes in London and Cape Town).
- covered: a covered run laid at grade (round 92) that ended at its road's end left the last point's kind a tunnel's,
  so the connector there counted the road a structure: a junction of covered lanes was no junction, and a tunnel's
  portal there was not held (Hong Kong's garage ramp began 7.4 m below the lanes it leaves).
- The audit (work/r95/audit.js, run by work/r95/runaudit.sh): the circle is round the car's place when the audit
  starts (the car rolls while the squares are waited for); a junction is made of one square's road ends only and
  walked against that square's surfaces (a square's copy of a junction on its neighbour's ground had been walked:
  Los Caracoles' 215 "holes"); a hole is no road surface within 2.5 m of the road's height, or land over it (a
  junction's eased arm over the model's straight line between points had counted). Baseline: round 94's page under
  this audit (work/r95/b94); round 95: work/r95/a95.

Results (50 places, 743.5 km walked in both; round 94's page against round 95's under the same audit):
holes 242 -> 55, steps over 0.2 m 3354 -> 2946, walls in lanes 401 -> 329, surface off the road's height 1179 -> 1046,
land over the road 7 -> 6, junction walks with a fault 986 -> 986. Biggest step 59.9 m (Shimla) -> 11 m (Shanghai's
gore, one sample). By place: Shimla holes 123 -> 0 and its biggest step 59.9 -> 1.7 m; Hong Kong 51 -> 0 (7.1 -> 2.1
m); Vladivostok 11 -> 0 (8.3 -> 1.2 m); Buenos Aires 2 -> 0 (6.7 -> 1.7 m), its walls in lanes 75 -> 0; Los Caracoles'
biggest step 16.9 -> 1.3 m, steps 581 -> 465; Mexico City steps 49 -> 1; Chongqing 23 -> 13 and off its height 21 -> 0;
Munich steps 24 -> 16. Slightly worse: Buenos Aires steps 114 -> 166 (its garage ramps now joined to the streets they
leave, kinked where they overlap), London 75 -> 83, Geiranger 6 -> 14 (a track's small bumps on the real land), Paris'
and Busan's junction walks 17 -> 23 and 9 -> 13 (0.2-0.3 m kinks), Hong Kong's walls 35 -> 44.
Offline packed places alps/turini/tokyo in art95: no errors, no refused requests (the autopilot leaves the road at
Turini and sticks at Tokyo's start as before; at Turini the stuck car was thrown 115 m up, as round 93's was 505 m).
Gletsch race: 6.21 km to the finish, no cuts, no off-road frames. Picture: work/r95/round95_before_after.jpg (Los
Caracoles: round 94's pit in the land, round 95's hairpins and snow shed on the mountainside).

Known faults left: Cape Town's station parking deck (51 holes: its aisles, bridges 0.3-0.8 m over a land model that
already has the deck in it, are slivers between junctions 8 m apart); Rio's 4 holes; Shanghai's Yan'an elevated road
(an 11 m drop at one sample, a wheel's width in the gore where a ramp leaves the deck); Nairobi expressway (5.2 m
step); decks too low over the road under them at Mumbai (0.4-1.5 m) and LA (1.4-2.9 m); Hong Kong Central's land
model 35 m too high under its towers (no lidar; the roads sit on it consistently); Buenos Aires' overlapping garage
ramps.
