# Round 60: Race Friends on real roads, laid out on every driver's page

Applied to the round 59 builds (website BA1F, artifact 9AFD) by `build60.sh` from `/home/claude/sr86`. No course's
pack, artifact module or race server file changed; the builds carry round 59's over.

The request: in Race Friends, a real-roads course sometimes loaded on the host's page and not on the others'. What was
wrong, what changed and what the tests showed are in `race-friends-real-roads-2026-11.md` (also the project doc
`claude/race-friends-real-roads-2026-11.md`).

Files:

- `patches/r60_mp.js`: the module, put in by the patch before round 47's laps:
  - `MP60.pub`, `MP60.shed`: a page's presence in a race room kept under 4,000 bytes (the room's cap is 4,096), the
    parts the others can best do without shed first;
  - `MP60.cgOf`, `MP60.loading`, `MP60.waiting`, `MP60.hasLast`: each driver's word on the room's course (`cg` in its
    presence: `[course, 'ok' | percent | 'l' | 'x']`), who is still getting it, whom the host's start waits for, and
    who has the course when the room needs a new host;
  - `MP60.want`, `MP60.laid`, `MP60.after`: Ready pressed before the course is in (`cw` in the presence), and ready once
    it is laid out; a driver still getting the course when the host asks to start, put on the grid once it has it;
  - `MP60.startOrHold`, `MP60.holdCheck`, `MP60.tick`: the host's start waiting (`wa` in the race's settings, 90 s at
    most);
  - `MP60.rowSt`, `MP60.status`, `MP60.goBtn`: the room's list, status line and button;
  - `MPRW` (round 46's course sharing): `stage` (laid out a moment after it says so; a failure caught, tried again,
    said; marked as the course only once built), `fetch` and `download` (the game's courses with a percentage),
    `from` and `ask` (pieces asked of a page that has the course), `flush` and `pump` (pieces sent as requests come in,
    40 a second, 12 while racing, 12 at once at most), `idle` (laid out or got again when nothing is under way),
    `cgSet`, `myCg`, `has`; `sig`, `done`, `detach` wrapped; `MP.applyCfg` wrapped.
- `patches/r60.py`: the patch (20 exact-count replacements, the same for both pages): the module; the new texts in
  Korean, Japanese, Chinese, Spanish, French and German; `MP.pub` through `MP60.pub`; a race's lap times and awards
  cleared on going back to the room (`MP.back`); the button (`MP.go`); the stage's readiness (`MP.stage`); `cw` cleared
  on the grid, on entering and leaving a room (`MP.begin`, `MP.enter`, `MP.leave`); `wa` in the start (`MP.start`) and
  in the settings as checked (`MP.checkCfg`); `MP60.tick` in `MP.tick`; a host with the course preferred
  (`MP.pickHost`); the room's list (a driver's course on a line of its own, `.mpplayers small.mpcg`), status and button
  (`MP.render`).
- `build60.sh`: both builds from round 59's. `notes/stamps60.txt`: the builds' stamps and hashes (website 31FD,
  artifact E9FE).
- `race-friends-real-roads-2026-11.md`: the write-up.

Tests (`harness/`, run from `/home/claude/sr86`; `mp60.js` is built on `src/round46/harness/mp46.js`'s servers and
pages; what they printed is in `results/`):

- `mp60.js`: the stress test, eleven situations, on round 59's build (`mp60_before.json` and `.log`: three, hostbg,
  joinbg, cut, switch; `mp60_slow_before.json`: an earlier version of slow; `mp60_old2.json` and `.log`: slow, hold,
  fail, replaced, late; `mp60_big_old.json` and `.log`: big) and on this round's (`mp60_after.json` and `.log`: all
  eleven on the final build; `mp60_after_earlier_build.json` and `.log`: on the build before the driver list's layout
  fix; `mp60_hold_new.json`, `mp60_big_new.json`: single runs while writing it; `mp60.js pics`: the pictures
  `results/pics/room_host_waiting.jpg` and `room_driver_getting.jpg`, the race room while the host's start waits). The first run of the old build's
  scenarios shared its log with a second run; its JSON is the second run's.
- `size60.js` (`size60.txt`): how big a page's presence gets - a dressed look, a workshop build's code, a series'
  settings - against the cap.
- `stagehash46.js` (`hash60.txt`, `hash60_art.txt`), `mp46.js` (`mp46_60.json`, `mp46_60.log`), `art52t.js`
  (`art60.json`, `art60.log`), `pitdrive58.js` (`pitdrive60.txt`), `i18n60.js` (`i18n60.txt`: the new texts in each
  language): on the final builds (31FD, E9FE).
