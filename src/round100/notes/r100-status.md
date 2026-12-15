# Round 100 status (15 Dec 2026, KST)

State: TEST COPY only - artifact 9d26e3e1-d801-4445-9fb2-b5e06018aebb version 1797296680-71de (D100), published
15 Dec 10:04 KST. Website page work/site100 NOT pushed. Live is still round 90.

Builds: ./build100.sh [site] (art100 = art99 + patches/r100.py, D99A -> D100). r100.py inserts patches/e100net.js
(worker). Parts: code, floors, roofs, page (opt.bdet: 2 high, 1 medium, 0 below), shader (RW59_WIN_GLSL).
Round 99's patches were changed too (rebuilt into art99/site99, not republished as 99): the town test for the banks now
also takes Overture land_cover 'urban' (satellite built-up land: Tokyo, Seoul have little land_use); trunk roads in town
no longer banked (Japan's national routes are trunk); no bank where the road turns under 1.5-4 degrees over 40 m.

What changed (buildingsOf):
- Storeys: height over num_floors when the map gives them (2.5-6.5 m), else by kind (homes 3.0, shops 3.8, offices
  3.7, public 4.0, works and churches 5); windows on those storeys (nl capped at 99).
- Shop fronts: on walls facing a town street (a road with buildings along it - p90.urb - 3-14 m out), on buildings
  that have shops under them by kind and region (n100ShopP): window style 1 (shop + homes' windows) or new style 9
  (shop + offices' bands); lit warm at night.
- Facades (n100Mat -> vWn.z += 1000 x code; shader draws them at their scale, fading where too fine): 1 brick
  (0.225 x 0.075 m, running bond), 2 stone (0.62 x 0.4 m blocks), 3 concrete panels (bay x storey), 4 boards, 5 metal
  ribs. From facade_material, else by kind and country (houses of brick in GB/IE/NL/BE/DK; boards in Scandinavia and
  N. America; Paris's blocks stone; Soviet and Korean/Chinese towers panels; works metal).
- Roofs (n100Roof, n100RoofMesh): dome, onion, cone, round (vault), mansard from roof_shape; pyramidal on raised parts
  or with roof_height -> a pyramid over the outline (tent roofs, minaret caps); parts over others (min_height) take
  their shapes from their own foot; roof_height honoured. Mansards also for France's town blocks of 12-38 m with no
  roof in the map (zinc grey unless the photograph gives a colour); none on the low settings. Colours by shape and kind
  (a mosque's or church's dome mostly lead; onions gilt, green, blue, tin).
- Flat roofs: walls raised 0.9 m (works 0.5) past the roof - a parapet, no triangle more (medium and high). On high:
  roofs over 12 m and 250 m2 get plant - 1-2 boxes, a stair/lift housing on 6+ storeys and 250 m2, New York's timber
  water towers (6-20 storeys, a third), Korea/China/Taiwan water tanks, solar water heaters round the Mediterranean,
  the Middle East, China. None a wall for the car.
- Columns, obelisks, chimneys, slender towers (under 120 m2, taller than 4 x their width): no windows.

Measured: New York's squares at high: walls as round 99, roofs 91k -> 278k triangles over 6 squares (the plant; the
parapets' inner faces were tried and dropped - 2.75x the walls). Paris at the lowest setting: buildings unchanged
(224.5k -> 224.7k). Audit, 18 places (12 mountain/rural + Paris, NYC, Tokyo, Seoul, Moscow, Istanbul) against round 97:
holes 0/0, walls 12/12, junction faults 135/135, land over road 3/2, steps over 0.2 m 1055/1068 (hairpins' inner
lines), off-height 345/354 (Hakone +8 beside old ones). Alps drive 1.13 km, no hits.
Picture: work/r100/round100_buildings.jpg (Blue Mosque, St Basil's, Place Vendome, West Village).
Seen, not fixed: overhead wires over Manhattan's roofs; a block of central Paris near Boulevard Haussmann drawn empty
(as in round 99 - its data, to look into); windows' proportions the same everywhere.
