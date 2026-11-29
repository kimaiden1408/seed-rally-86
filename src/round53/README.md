# Round 53: a real circuit's road behind its start line, a Race friends grid's back rows, and a flashback's memory

Applied to the round 52 builds (website BAB1, artifact B295) by `build53.sh` from `/home/claude/sr86`:

- `patches/r53.py`: the patch (exact-count replacements), the same for both pages: `locate` and `rwBack` (the lap's
  own road behind a circuit's run), `MP.placeCar` (a grid's back rows), `Flash.copy` (not the stage).
- `notes/stamps53.txt`: the builds' stamps and hashes.

Tests (`harness/`, run from `/home/claude/sr86`; what they printed is in `results/`):

- `back53.js`: a place walked back along the road as drawn from the start line, at its middle and 4 m either side, found
  as a car's physics finds it, against the road as drawn; and forward, as a check.
- `seam53.js`: the physics' surface over the run's first point, in 10 cm steps: the biggest kink.
- `rev53.js`: the stage started and driven backwards as a player would (brake held into reverse, steering after the
  road); `FWD=1` forwards; `GRIDSLOT=k` from a Race friends grid's place.
- `grid53.js`: an eight-car Race friends grid placed on Inje.
- `flash53.js`: a flashback, rewound and driven on.
- `mem53.js`: the browser's memory while driving.

Used as they were: `stagehash46.js`, and round 52's `mp52.js` and `art52t.js` (in their rounds' folders).
