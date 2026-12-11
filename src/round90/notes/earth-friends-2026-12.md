# Race Friends on the Earth: a race or a cruise from any start (round 90, December 2026)

**Status: live on the website since 11 December 2026** (build DEDF, commit `5deee1f`, on GitHub Pages with the race
server on Render). The page fetched back from both matches the repository's (`src/round90/results/fetchback90.txt`).
The race server's room code is unchanged: the Earth's course travels between pages as a real course's does. The live
artifact (version `1796998917-50f5`) has the same code, but Race Friends cannot run in an artifact (no room connection
there), so this part is for the website.

Request (11 Dec 19:14 KST): "Race Friends host should be possible to select a starting point on Earth map and race or
cruise with friends." The player's choice for a race: start and finish picked on the map, the game plans the route along
real roads, checkpoints and a route line, first across the finish wins. A cruise: everyone starts at the start and drives
anywhere together, untimed. The roads' own parts: `claude/earth-roads-2026-12.md`.

## For the players

- **In the race room** the host picks Course → **Earth**, then **Race** or **Cruise**, then **Pick on the map**. The
  Earth's map opens:
  - for a race: tap a start, then a finish; the route along the real roads is drawn, with its length;
  - for a cruise: tap a start only;
  - **Pick the start again** clears the picks;
  - limits: a route from 0.3 to 40 km.
- **What everyone gets:**
  - The Earth is built round the start on every page. The cars are on the grid in rows of two, or in single file on a
    road narrower than 7 m.
  - **A race:**
    - a green START gate, CHECKPOINT gates (two to four, by length) and a chequered FINISH;
    - a cyan line of chevrons along the road for the next 900 m;
    - the route on the map, and "x km to the finish" on the HUD;
    - the clock, splits and cut rule as on any course; first across the finish wins, with the race's usual points;
    - the results line reads "The Earth · start road → finish road".
  - **A cruise:** untimed; drive anywhere; when the host ends it, everyone goes back to the room, with no places.

## How it works

- **The route:**
  - planned by OSRM on OpenStreetMap (FOSSGIS's routing.openstreetmap.de, the server BeamNG.Earth's GPS uses);
  - simplified to 1.5 m;
  - laid as a course with points every 2 m, as the game's courses have them; widths from the roads it follows;
  - locate on the Earth follows the course.
- **The host's settings** travel as a real course's do:
  - the route goes from the host's page in pieces and is checked by its hash;
  - every page uses the same anchor frame, and the frame is not moved during the race, so all cars agree on where they
    are.
- **Files:**
  - `patches/e90course.js`: the course, gates, line and map picking;
  - `patches/e90mp.js`: EarthMP, the room's Earth row and the course sent between pages;
  - hooks in `patches/r90.py` and `patches/e89earth.js`;
  - in the website's repository: `src/round90/` (with `harness/mp90.js`).

## Checks (December 11)

- **One page** (streaming, Gletsch → Oberaar, 6.2 km): route planned in about 1–2 s; course 3,101 points; carried
  along it to the finish with no cuts and no frame off the road; gates and line drawn.
- **Two browsers through a copy of the race server** (`harness/mp90.js`):
  - both pages laid out the same course (same hash, same anchor);
  - both on the grid, both seeing each other, both driving;
  - finish order and points right;
  - cruise laid out, driven and ended back in the room;
  - no page errors.
- Rerun after the road parts were added: same result.
- **The page as published** differs from the tested one only in its build stamp (DEDF), checked line by line against
  the artifact's changes.

## Limits

- Website only: an artifact page cannot reach the room or the routing server.
- Players meet only others on the same build: a page left open on an older version is in rooms of its own until it is
  reloaded.
- The route needs the routing server (fair use, about one request a second). A host whose page cannot reach it cannot
  plan a race; a cruise needs no route.
- Grids and starts are on the road at the start point. There are no pits or parc fermé on the Earth.
- In a cruise, the HUD still shows a position and standings (meaningless in a cruise).

## Credits

Routes: OSRM, routing.openstreetmap.de by FOSSGIS e.V., data © OpenStreetMap contributors (ODbL).
