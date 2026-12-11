# Round 88: the Shuto network drawn as the course is (10 Dec 2026)

Request (21:47 KST): "Roads, junctions and other models which aren't the main path are simplified and low quality even
if player leaves the main course path."

Status: on the private test copy only (artifact `9d26e3e1…`, version `1796911852-39d6`, build D88A). Not live. Only
`index.html` changed since round 87 (the network and land files are the same).

## What was wrong

The network round the course (round 86–87) was drawn as placeholders:
- flat grey asphalt with no texture, plain white lines;
- flat-coloured parapets and decks, box piers;
- no lamps or signs;
- plain tunnels;
- buildings as untextured prisms, ground in four flat colours.

The course itself has textured asphalt with the day's layers (wet, dirt), Phong paint, rails, signs, lamps, and buildings
with windows. Picture pairs taken from the same chase camera: `work/r87/s_course.png` (course) and `work/r87/s_net1.png`
(network, Route 3).

## What changed (`patches/w86world.js`, `patches/r86.py`)

Roads:
- **Asphalt:** the course's own road material: the same texture, relief on high, and the day's layers carried as the
  course's side roads carry them (spurLay, refreshed when the layers change). It sits a little under the course's road
  where the two meet, so the course draws over it.
- **Paint:** edge lines, broken lane lines 8 m in 20 (solid yellow in tunnels), and thick broken lines beside added lanes.
- **Shared points:** each road is drawn in runs of shared points, so it shades smoothly round bends and has no slits.

Viaducts:
- **Parapet:** concrete in a safety shape, with weathered concrete (streaks where rain runs down) and its ends closed.
- **Under the deck:** the fascia, the slab's underside, and girders. Steel plate girders with cross frames on most
  routes; a concrete box on others (chosen by route).
- **Piers every 32 m:** a T-headed column (round or square), or a portal frame where the deck is wide or a road runs
  under its middle; steel piers on some steel routes; footings.
- **Lamps on the parapet every 40 m:** both sides on roads of three lanes or more. Each is lowered under a deck above,
  or left out where there is no room. They glow after dark.
- **Delineators:** every 20 m, white on the left and orange on the right.

Tunnels:
- **Inside:** walkway kerbs, wall panels with joints, bare upper wall and haunch, roof.
- **Lighting:** an unbroken line of lamps along each wall.
- **Safety fittings:** a hydrant every 50 m and a green exit sign every 200 m.
- **Portals:** a head wall round each mouth.
- **Exposed tube:** where the land is lower than the roof, the tube's outside is drawn as a concrete box.

Junctions:
- **Gantries:** 302 gantries before the network's diverges, 180 m back. Each carries a board per way on in the
  course's style (`rw84Board`): the route straight on with an up arrow, or the number and name of the route a junction
  leads to, or the exit's name and 出口. Exit names come from the map's junction names, first at the diverge point, then
  along the slip road, then the nearest one to where it ends. None stand where a deck above leaves no room.
- **Gores:** outlined and hatched.
- **Cushions:** yellow drums with black bands.

Toll plazas:
- Canopy with a green band, a purple ETC board over each lane, columns, booths, glass, and islands with yellow noses.
- **New:** the islands are solid (183). There is one between each two of the road's own lanes. A single-lane ramp has
  its booth island in its right shoulder, with the lane left clear.
- Toll gantries are a frame with a reader over each lane.

Land:
- **Buildings:** walls carry rows of windows in the course's window styles (house, block of flats with shops, office
  band, glass tower, shed strip), chosen by the map's kind and height. Colours are Tokyo's. Small four-cornered houses
  have pitched roofs; blocks have their plant rooms on top.
- **Ground:** the land's grain (`landDetailShader`).
- **Streets:** the course's asphalt, with edge lines and a broken centre line (yellow on wide streets).
- **Railways:** ballast and rails.
- **Water:** lit by the sun.
- **Two fixes:** the map's land is taken down under network roads at grade or in cuttings (it stood over them). Streets
  are left out over a network road at their level, and where the map's land heights leap.

Course side streets (`streets88`): the map's other roads beside every real-road course get an asphalt grain laid by
their place on the ground (`w88Grain`). They were flat grey.

Camera (`look88`): the chase camera takes a network road under it as the ground. It is no longer lifted out of a network
tunnel or a cutting by the course's land above.

Performance:
- **Spread over frames:** squares of the network and the land are built a piece at a time, at most 5 ms a frame. A dense
  square costs about 16 ms (up to 32) to build and a land square about 20 ms, so building them at once would stall a
  frame.
- **Lower settings:** no delineators, lamps every 80 m, the plain box girder.
- **Typical views:** 100–140k triangles and 40–70 draw calls on the network alone. A dense network square is about 26k
  triangles and a dense land square about 22k.

## Checks

- Pictures of each part: `work/r88/*.png`:
  - `s2` Route 3;
  - `under` under the viaduct;
  - `tun` Wangan tunnel;
  - `gcl33` gantry;
  - `toll`;
  - `jn12` and `jn60` junctions;
  - `night`;
  - `low` low setting.
- Full laps with the game's physics, both lanes, network on and off (C1 outer, Wangan): 8 of 8 complete, no strikes.
- 26 network drives: 17 run through (round 87: 14). Two of the stops end on a toll plaza's island: the test follows
  the road's middle, which is a lane line there.
- Junction drives from the course: C1 outer 4 of 10, C1 inner 2 of 6. This is the same as round 87, and the same
  failures, mostly the closures where slip roads meet the street.
- The bay loop and C1 inner build cleanly with the network. No script errors.

## Known limits

- **Not drawn from data:** sound barriers. The network data has none.
- **Night:** lamps glow but light no pools on the road. The course is the same.
- **The course's own street bridges** (`rwBridges`) are still plain. They are the course's drawing, not the network's.
- **Island stops:** the drive test's middle line runs into toll islands on two-lane plazas.
