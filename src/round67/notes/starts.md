# Round 67: where each stage starts and finishes, and what that rests on

## ouninpohja (Rally Finland 2024, SS13/SS16, 32.98 km)
- Route (rallyjournal.com, "Legendary Ouninpohja returns"): from just past the Hämepohja junction along Ouninpohjantie,
  left at Mutasen risteys onto Okskulmantie (12.7 km), Kakaristo, Salinmäentie, Pitkäjärventie (~24 km),
  Liisanmutka, Hassintie (finish). Length 32.98 km (juwra.com, pistik.net results).
- Placed: start 12.70 km before the Okskulmantie junction along the map's road; finish 32.98 km after the start
  (1.08 km into Hassintie). Both from published distances: about +-50 m.

## whaanga (Repco Rally New Zealand 2022, SS2/SS5, 29.27 km)
- Route (rallynz.org.nz FAQ, road closures): "Whaanga Coast from Te Mata to Whale Bay (Waimaori Rd, onto Matawha Rd,
  onto Tuturimu Rd onto Ruapuke Rd onto Whaanga Rd, stopping close to Te Hui Rd)". The map has no Te Hui Rd; Te Tuhi
  Road meets Whaanga Rd near Whale Bay (taken as it). Length 29.27 km (FIA, eWRC).
- From the Te Mata junction to Te Tuhi Rd the map's roads measure 31.2 km, 2 km more than the stage: placed with the
  finish 100 m before the Te Tuhi Rd junction and the start 29.27 km before it, 2.1 km into Waimaori Rd. The start
  could be up to ~2 km either way if the finish was further from Te Tuhi Rd than taken: not exact.

## pikespeak (Pikes Peak International Hill Climb course)
- PPIHC: start line at the Mile 7 marker, 9,390 ft (2,862 m), at the main pit area, Crystal Reservoir below it; finish
  at the 14,115 ft summit; 12.42 mi (19.99 km), 156 turns (ppihc.org FAQ and course names; Wikipedia).
- Placed: start where the road leaves the pit area's car park at 2,862 m on the terrain model, at a light line across
  the road in Esri's aerial picture (38.922058, -105.036244): within about 30 m. Finish at the end of the highway on
  the summit (38.83982, -105.04485; the terrain model gives 4,296 m there). The map's road measures 19.62 km between
  them, 1.8 % short of the published 19.99 km (its line cuts the hairpins a little).

## circuits: the map's own start lines (OpenStreetMap nodes on the track, raceway=start/start-finish)
- silverstone 52.069337,-1.022152 (raceway=start/finish, Hamilton Straight; the finish node 52.068261,-1.023487 is 140 m
  before it); bathurst -33.439265,149.558242 ("Start Line", Pit Straight; "Finish Line" -33.439489,149.559843);
  imola 44.344406,11.714017 (raceway=start; finish 44.344048,11.716687); brands 51.360238,0.260075 (start-finish,
  Brabham Straight); zandvoort 52.389453,4.541185 (Start; Finish 52.388995,4.540876); interlagos -23.703747,-46.699980
  (Start Line; Finish Line -23.703224,-46.700127); redbullring 47.220015,14.765198 (Start Line; Finish Line
  47.220296,14.766729); lydden 51.177357,1.198216 (start-finish, Canterbury Straight); loheac 47.862184,-1.894827
  (Ligne de Départ; Ligne d'Arrivée 47.862583,-1.895125); monaco (already) 43.735027,7.421265 (start-finish).
- monza: not in the map; read from Esri's aerial picture (a solid white line across the track just past the footbridge,
  with the grid's slot marks behind it): 45.61620, 9.28078, within a few metres.
- The game starts and times each lap at the start line; where the real finish line is elsewhere (above), laps are
  timed at the start line.

## stelvio (touge, p2p)
- Start: the uphill "Trafoi" village sign on the SS38 (OSM node 2519195103, traffic_sign=city_limit, 46.5517064,10.5095096), on the road (0.0 m).
- Finish: the top of the pass, "Passo dello Stelvio - Stilfser Joch" saddle (46.52862,10.45321), 0.3 m from the road line.
- Planned length 14,050 m, all on SS38, asphalt. No race uses this road; the points are mapped landmarks, not a timing line.

## transfagarasan (touge, p2p)
- Start: the DN7C abreast of the Bâlea Cascadă cable-car station (OSM node 1094990179, 45.6364724,24.6073088); the station is 80 m off the road; the start is the nearest road point (45.637053,24.606689).
- Finish: the north portal of the Capra–Bâlea tunnel by Bâlea Lac (first node of way 37339527, 45.602476,24.614009).
- Planned length 13,015 m, all DN7C. Needed a waypoint on way 672807767 (45.610049,24.615072): without it the planner cut a hairpin pair by a 316 m gravel track.

## moved after the first build (notes/r67/p2pstart.py)
- irohazaka: the start 30 m on from the top junction (the course turned 150 degrees there, and a car set down on the
  line faced the run-up's way: the test drivers left the road at once), now 36.7431541,139.5061493; the finish 30 m
  before the Umagaeshi junction (a sign post stood in the laid road 4 m before it), now 36.7389672,139.5270738.
  Course 5,708.6 m, all on 第一いろは坂.
- transfagarasan: the start 50 m on, out of the hairpin it was in, onto the straight after it: 45.6374685,24.6066531.
  Course 13,021.1 m.
- Other starts checked for a turn of more than 45 degrees within 15 m either side: El Cóndor's (53 degrees, the
  junction with RP34 the stage starts from) kept; Stelvio's (10 degrees at the sign) kept; Dragon's (25) kept.

## circuits: the start against the painted lines in Bing's aerial picture (notes/r67/sfimg.py, stripes_lib.py)
- Full-width lines nearest each start (+ ahead along the lap): Zandvoort +0.08, Spielberg +0.07, Interlagos -0.35,
  Imola -0.38, Monza -0.39 (the picture's line is its basis), Lydden +0.53, Monaco +0.71, Silverstone +1.08,
  GP-Strecke -1.21, Bathurst +1.28 (z19), Brands Hatch +2.24 m. Lohéac: no line seen. Starts kept on the mapped nodes.
- Spa: the map has no line (its only raceway=start-finish node is on the karting track). Bing z20 shows four lines
  across the pit straight; the F1 grid's slots (16 m apart each side, staggered 8 m) end 2 m behind the third, 345.7 m
  along way 613486590 from the Bus Stop end: taken as the start line, 50.4440566,5.9651695. The circuit's own map has
  separate start and finish lines (the finish not identified here).
- Inje: the map has no line. Bing z19 (blurry, no z20) shows one full-width white line on the pit straight beside the
  pit building, 38.0022267,128.2913955; a dark band 35 m on is probably a gantry's shadow. Superrace's 2025 map lists a
  start line and a separate finish/control line ("red line"). Taken as the start: precision about a metre, but which
  of the two it is is not certain.
