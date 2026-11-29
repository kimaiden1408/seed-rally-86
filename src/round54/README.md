# Round 54: a quicker look back from the cockpit, one race order right in every event, and the sim HUD

Applied to the round 53 builds (website 9581, artifact C35D) by `build54.sh` from `/home/claude/sr86`:

- `patches/r54.py`: the patch (exact-count replacements), the same for both pages:
  - `cockpitCamera`: a held look-back turns round in 0.14 s and back in 0.1 s, eased (reversing keeps its spring);
  - `locate`: `rd`, how far along the run a car is (a circuit's laps and a there-and-back's way back included);
  - Race friends (`MP.myM`, `MP.along`, `MP.field`, `MP.gapPut`, `MP.gapOf`): places by `rd`; gaps in seconds;
  - rallycross (`RX.track`, `RX.regrid`) and the super special's duel (`Duel.update`): each car's trace for the gaps;
  - `RWLap.view`: a circuit's lap, sectors, last, best and running delta, for the HUD;
  - `startRun`, `updateHud`: the sim HUD set up and drawn; `FEEL_DEF.hud` and the Feel page's HUD row;
  - the new words in Korean, Japanese, Chinese, Spanish, French and German.
- `patches/r54_hud.js`: the sim HUD's code (`Gaps`, `shiftRpm`, `RaceInfo`, `SimHud`), put in by the patch.
- `patches/r54_hud.css`: its style, put in by the patch as one line (`SIMHUD_CSS`).
- `notes/stamps54.txt`: the builds' stamps and hashes.

Tests (`harness/`, run from `/home/claude/sr86`; what they printed is in `results/`):

- `drive54.js`: the player's car driven by the game's own drivers (the stage AI, the rallycross AI), for the tests.
- `hud54.js`: a single stage; the dashboard's figures against the game's, four times a second.
- `modes54.js`: `MODE=rally` (places and gaps against the crews' times at each point), `MODE=rx` (places, laps, the
  field's order and gaps against a record of every car every step), `MODE=circuit` (laps, sectors, last, best,
  delta and predicted lap).
- `duel54.js`: a super special's duel; the words in Korean; the classic HUD chosen on the Controls' Feel page.
- `mp54.js`: Race friends with two pages and a race server: places on a there-and-back after the turn and on a
  circuit's second lap (`OLD=1` on a round 53 build), and the gaps live.
- `look54.js`: the cockpit look-back, timed (on round 54 and round 53).
- `perf54.js`: what the HUD costs a frame.
- `phone54.js`: the panels' boxes against each other and the touch buttons on phones and a tablet; `DESKTOP=1` windows.
