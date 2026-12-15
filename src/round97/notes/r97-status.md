# Round 97 status (14 Dec 2026, KST)

Request (14 Dec 19:28 KST): "Fix and improve Earth mode non-stop until it perfectly implements full Earth 1:1
accurately. Improvements should be applied to other modes mechanisms too." Worked in rounds (97, 98, ...): each
audited, fixed, verified, published to the TEST COPY and reported briefly, then the next.

State: TEST COPY only - artifact 9d26e3e1-d801-4445-9fb2-b5e06018aebb version 1797259468-c5f1 (D97A, index.html
sha256 f39af9c4af6b2b32...; the other 429 files as before), published 14 Dec 23:44 KST.
Website page built (work/site97, stamps in notes/stamps97.txt) but NOT pushed. Live is still round 90 (artifact
9f7422b5 1796998917-50f5 / website DEDF). Publish live only when the user says so.

Builds: ./build97.sh [site] (art97 = art96 + patches/r97.py, stamp D96A -> D97A; site97.sh = site96 + r97.py,
stamped). r97.py inserts patches/e97net.js (the Earth's worker) and patches/e97page.js (the page). Parts: code, trees,
treedraw, gores, trunks. env R97SKIP=part,part leaves parts out (tests only).

What changed:
- Trees as the map has them (trees, treedraw, trunks). Every Earth tree was a broadleaf or a cone, chosen by latitude
  alone (40 % cones from 42 degrees: Paris's quays planted with spruces among the plane trees), with green trunks.
  Now five kinds - broadleaf (round crown), spruce/fir (cone), pine (bare trunk, flat crown high up), column
  (cypress, Lombardy poplar) and palm - chosen first from the tree's own tags (Overture source_tags: genus/species,
  leaf_type; Paris's open-data plane trees carry genus Platanus), else from where it grows: palms in the tropics and
  the arid belt (Gulf, Sahara's edge, 45 % of street trees), pines and cypresses round the Mediterranean, pines with
  stands of larch/cedar in East Asia, spruce and fir north of 50 degrees and above 1300 m; streets mostly broadleaf;
  a Lombardy poplar now and then in rows at 40-55 degrees. The map's height sets a tree's size (to 27 m). Trunks are
  bark-brown (palms pale, pines reddish), crowns tinted per kind. Counts round the start: Dubai 966 broadleaf/253
  palm, Rome 424 pines/105 cypresses, Moscow 441 spruces/142 pines, Paris 2803 broadleaf and almost no conifers,
  rural Korea red pines dominant. A trunk meets the car 0.25 m round at the usual size, 0.7 m at most (was 0.3 of
  its size - over a metre for tall trees).
- Gores (gores). Where two roads part (or meet) at under 25 degrees, the junction's area ended at a 0.4 m fillet
  where their kerbs met, and beyond it nothing lay between them: the land, or on a deck a slot to the ground - a wheel
  astride Yan'an Elevated Road's split in Shanghai dropped into it. Now the junction's area takes in the wedge between
  the kerbs out to the arms' cuts, and from where the kerbs part (at the cuts, or up to 60 m beyond them where a long
  taper overlaps first) a strip joins the two roads' own edge points until they lie 1.8 m apart (where a deck's
  parapets begin), or their heights part by more than a kerb's worth, or 300 m on. Painted: the gore's V (each road's
  own edge line, carried into the junction to where the lines meet) and chevrons 3 m apart pointing upstream. Not
  where a town street's sidewalk runs along either side (an island there).
- Parapets where decks part in height. Beyond a gore's strip, while two decks stay within 1.8 m of each other but at
  different heights, each now has its parapet on that side (was open: the slot between them unguarded). A deck's
  sides (fascia, parapets) are laid at the surface's own width, not the road's default width: where the surface was
  narrowed (two roads side by side at different heights) the parapets had stood 1.4-2.7 m off - in the next road's
  lanes or beyond the deck's edge over a void. Elsewhere a parapet is kept where 1.2 m beyond a deck's edge there is
  a surface 0.35-4.5 m above or below it (a step) - not where that surface runs on under the deck's edge, nor within
  12 m of a junction.

Results (50 places, work/r97/g97 vs work/r96/f96; work/r97/cmp_g97.txt): holes 0 -> 0, steps over 0.2 m 2582 -> 2582,
off the road's height 927 -> 927, land over the road 6 -> 6, junction faults 808 -> 808, biggest step 2.0 m (Hong
Kong) as before; walls in lanes 145 -> 154: Los Angeles +6 (r363, r600: a narrowed deck's parapets now at its
surface's edge - the audit's edge lines run at the road's own width less a metre; r1148: a 0.4 m step between two
decks side by side, now guarded), Hong Kong +1 (Rumsey Street Flyover beside a deck 0.37 m lower), Cairo +1 and
Geiranger +1 (single points). Round 97 changes nothing else the audit measures: its gores are between roads (the
audit walks roads' own lines), its trees off them. A first try put parapets on any deck beside a surface at another
height: Shanghai's walls 8 -> 47 (decks overlapping a road 0.4-0.8 m under them at junctions) - so not where the
other surface runs on under the deck's edge, nor within 12 m of a junction. A gore whose kerbs still overlapped at
the cuts got its strip across the two roads' lanes and its paint the wrong way round - now it starts where they part.
Packed drives (art97): Alps 60 s/1.11 km no hits (as round 96); Turini off at its first hairpin as in round 96 (the
autopilot); Tokyo's start among narrow lanes as in round 96. Gletsch race: 6.21 km, 278.4 s, no cuts, 0 off-road
frames (identical).

Pictures: work/r97/shg_cmp.jpg (Yan'an from the deck, round 96 | 97: parapets now at the narrowed decks' edges, a
barrier where the decks part in height), work/r97/la_gores5.jpg (LA: a deck gore and an at-grade motorway gore,
paved, V and chevrons), work/r97/v_paris.jpg / v_paris97.jpg (trees).
