# The Real roads menu's time, weather and laps, and Race friends' laps and replay (round 52, November 2026)

**Status: live** (29 November 2026, about 23:25 KST), with rounds 51 to 56 together, as the user asked ("publish", 23:23).
- **Website**: commit `7051c74` on `main`: the round 51 to 56 sources fast-forwarded onto it, then the page (round 56's
  build 77C4), its compressed copies and `real/` (round 56's courses).
  - Fetched back from GitHub Pages and from the race server on Render, both by hash (`index.html` `54c274a7...`, and
    the Nordschleife's, Spa's and the Turini's course files).
  - Render's brotli copy unpacks to the same file.
  - `server.js` unchanged.
- **Game artifact**: version `1795962338-8074`, checked by hash (`index.html` build 7CBC, `ft55.js`, `hl52.js` and the
  eight courses; its other scripts and voices unchanged). The private test copy has the same build (version
  `1795960738-37e9`).
- **What went live is round 56's build**, with this round's change in it: the builds below were laid on by the later rounds first. The source and tests are on `main` now too.

- **Private test copy** updated: version `1795927660-0154`, checked by hash (`index.html` and `hl52.js`; `ft51.js` is
  round 51's).
- **Source and tests**: `src/round52/` on the branch `round52` of `kimaiden1408/seed-rally-86` (made from `round51`),
  commit `c6a06d9`. `main`, which serves the website, is unchanged.

- **Website build BAB1**: `index.html`, 7,692,978 bytes, sha256 `e0d26833...`, on round 51's E757. `real/` and
  `server.js` unchanged.
- **Game artifact build B295**: `index.html`, 5,873,307 bytes, sha256 `51436f7e...`, on round 51's 83DD. The
  highlights' code is a new file, `hl52.js` (75,524 bytes, sha256 `58068147...`), which the page loads in place of
  `hl24.js`. `ft51.js` and `real/` unchanged.
- **Seeded stages unchanged**: stage hash `fa8afef7b331` on both builds. The game's real courses are laid out the same
  as in round 51 for the same laps.
- **Race Friends version 13**: pages of round 52 race only each other (the lap counts, and a driver kept in the replay).
- **Leaderboards** carry on (`STAGE_VER` unchanged). New: a real circuit run for other laps than its own, and a real
  course under snow, each go on a board of their own.

Request (29 November 2026, 12:28): make the time of day and weather selectable on the Real roads menu. Laps should be
picked on the menu, not fixed in the map editor. Race friends' Real roads lap options should start at 1, not 3. Race
friends' result screen sends every player to the lobby when someone tries to watch the full replay.

## What was wrong

**1. The Real roads tab lost its time and weather after Race friends.**
- The time of day, weather and "Through the stage" are part of the stage setup at the top of the menu, with the
  stage's distance, surface and map. Single stage, Rallycross and Real roads all use it.
- Race friends hides the stage setup. Leaving Race friends, only the Single stage tab showed it again.
- So going from Race friends to Real roads (or Rallycross) left no time, weather, facts or map.
- Measured on round 51 (`tabs_round51.txt`): from Single stage, Full rally and Rallycross the setup was there; from
  Race friends it was hidden.
- Real courses already used the time and weather picked. They just couldn't be seen to pick them.

**2. A circuit's laps were the map's.**
- The map had its own Laps row (1, 2, 3, 5, 10), and a course kept the laps it was built with.
- The menu had a Laps row too, but below the whole list of courses. Its choice wasn't kept: opening a course, or the
  page, put the laps back to the course's own (for the game's courses, their file's).
- Times for 3 laps and for 5 laps of one circuit went on the same board. So did runs under snow and on dry roads.

**3. Race friends' real circuits used rallycross's lap buttons** (3, 4, 5, 6, 8).

**4. The full replay ended the race for everyone.**
- The host ends a race 10 seconds after the last car is in. While someone watches the highlights, it waits, four
  minutes at most.
- Going from the highlights to the full replay counted as no longer watching.
- So 10 seconds later the host sent everyone back to the start, and the replay was closed under the driver watching it.
- Measured on round 51 (`mp52_old.json`): the other driver went into the full replay; 9 seconds later both pages were
  back in the race room and the replay was gone.

**5. Found while testing: a game course in the page's address couldn't be opened again.**
- The address (`#real=...`) named it by its code, and a code only finds courses kept on the page.
- So reopening the page on Inje, or sending Inje's link, found nothing ("Pick a course, or make one on the map.").

## What changed

**1. The stage setup comes back when you leave Race friends.** Real roads and Rallycross show the time of day,
weather, "Through the stage", the facts and the map, whichever tab you come from.

**2. Laps are picked on the Real roads menu.**
- The Laps row is right under the course picked, with Season, not under the list: 1, 2, 3, 4, 5, 6, 8, 10. It shows
  for circuits only.
- The choice is kept in the browser and used for whichever circuit you open: the game's, your own, one from a file or
  a link. It stays after the page is opened again.
- The map has no Laps row any more. For a circuit it says "The number of laps is picked on the menu." (in each
  language).
- A course still carries the laps it was made with inside its code, which is part of its name. So links and kept
  courses still work.
- Boards: a circuit run for other laps than its own goes on a board of its own, and so does a real course under snow.
  Runs on the course's own laps on dry roads keep the board they had.

**3. Race friends' real circuits run for 1 to 10 laps.**
- A real circuit's lap buttons: 1, 2, 3, 4, 5, 6, 8, 10.
- Rallycross keeps 3, 4, 5, 6, 8. A lap count rallycross can't have becomes the nearest it can (1 becomes 3), the same
  on every page.

**4. Watching the replay in Race friends.**
- The full replay counts as watching, like the highlights: the race waits for it (four minutes at most, as before).
- A driver still in a replay (highlights or full) when everyone goes back to the start (the four minutes up, or the
  host's "Gather everyone at the start") stays in it.
  - The race's cars are kept as they were for the replay. Nothing of the room's next race is taken in.
  - The room shows that driver as "watching the replay" and not ready. The next race can start without them.
- Closing the replay puts them at the start with the room: watching a race under way, or ready for the next one.
- The results no longer come up over the full replay when another driver starts the highlights (not tested).

**5. A game course's address and its course link use its name** (`#real=inje`), so they open it again.

## Tests

On the final builds, unless it says otherwise. What the tests printed is in `results/`.

**Tabs** (`ui52.js`). Real roads reached from Single stage, Full rally, Rallycross and Race friends, and Rallycross
reached from Single stage, Full rally, Race friends and Real roads. Time, weather, "Through the stage", facts and map
were there in all 8. On round 51 they were hidden from Race friends.

**Laps on the menu** (`ui52.js`).
- Inje opened at 3 laps (the default; its own laps are 3).
- 5 laps: 19.73 km, "Circuit, 5 laps", its own board.
- The Nordschleife then opened at 5 laps (103.84 km; its own laps are 1).
- Turini (point to point): no Laps row. Under snow: its own board.
- Inje at 3 laps (its own): the board it had before.
- The page opened again: Inje at 5 laps.
- Phone-sized screen (412 px): the Laps row under the course, above the list; the 8 buttons on one line.

**Time and weather** (`ui52.js`). Night and Rain picked on the Real roads tab, Inje started: night and rain in the
stage (fully dark, rain 0.6, road wetness 0.9), and its own board for those conditions.

**The map** (`ui52.js`). No Laps row. The note shows for a circuit and hides for point to point. In Korean:
"랩 수는 메뉴에서 고릅니다."

**Race friends** (`mp52.js`: two pages, a race server run here, Inje).
- Lap buttons: 1, 2, 3, 4, 5, 6, 8, 10 on a real circuit; 3, 4, 5, 6, 8 on rallycross. Set to 1 lap, then switched
  to rallycross: 3 laps on both pages.
- 1 lap of Inje: 3.946 km, laid out the same on both pages (hash `11b6a806`), "Circuit, 1 lap".
- Both finished; the other driver opened the highlights, then the full replay. 25 seconds on, the race was still held
  (round 51: sent back after 9 seconds).
- The host gathered everyone at the start: the other driver stayed in the replay, shown in the host's room as
  "watching the replay". Its record of the host's car stayed at 380 states while the host raced again on its own.
- The replay closed after 55 seconds: the other driver was at the start, watching the host's race under way ("A race is
  under way. Press Ready to race the next one."). Then both at the start, and the next race together.
- A replay opened and closed before the race ended: back to the results, and the race ended by itself 10 seconds later.
- The host itself in the full replay as the race ended: kept in it, shown to the other driver as watching; closed, the
  host was at the start and the next race started with both.
- No page errors.

**The artifact** (`art52t.js`, no network): `ft51.js` and `hl52.js` loaded, Race Friends version 13; Race friends,
then Real roads with the time and weather there; Monaco at 2 laps (6.64 km), opened again by its name; a drive at
night in rain; highlights, full replay and back to the finish screen. No errors, no network requests.

**Nothing else moved.**
- Stage hash `fa8afef7b331` on both builds: the seeded stages as laid, and a car driven down two of them.
- The game's real courses laid out by both builds, hashed: Inje for 3 and 1 laps, Turini, Monaco for 2. The same.
- Round 46's Race friends test (`mp46.js`) on round 52: a game course (Inje, 5 laps, `4466b3e` as in round 51), a
  course sent from the host's page, a circuit, the host leaving, a seeded stage. As before, no errors.

## Limits, plainly

- **Changing the laps lays the course out again**: a few seconds' wait ("Building the stage…"), longer on the
  Nordschleife. In Race friends, every page does it when the host changes the laps.
- **One Laps choice for every circuit.** 5 laps of Inje means 5 laps of the Nordschleife (104 km) when you open it. The
  facts and the note say so before the start.
- **Laps: 1 to 10** (1, 2, 3, 4, 5, 6, 8, 10).
- **The time and weather are shared with the Single stage tab**, as they were.
- **Old boards**: times under snow or for other laps set before this round stay mixed into the course's board.
- **Race friends**: a driver who stays in the replay after the others go back misses the next race if it starts
  meanwhile (they watch it, and race the one after). If the host does it, the room waits: only the host can start a
  race.
- **Not tested**: the four minutes actually running out (the host's "Gather everyone" ends the race the same way); the
  results not coming up over the full replay; a link with a game course's code from before this round (it still finds
  nothing); a real phone; real players; the artifact inside Claude; Race friends in the artifact.

## Files

- `src/round52/` on GitHub (branch `round52`; to `main` when published):
  - `patches/r52.py`: the patch script;
  - `build52.sh` and `notes/stamps52.txt`;
  - `harness/`: `ui52`, `ui52probe2`, `mp52`, `art52t`, `rwhash52`;
  - `results/`: what they printed, and `pictures/`.
- Local builds: `work/site52/` and `work/art52/` (with `hl52.js`).
- Going live with round 51 (`claude/circuit-seam-and-ring-tyre-2026-11.md`): the website and race server from `main`,
  and the live artifact's `index.html`, `ft51.js` and `hl52.js`.
