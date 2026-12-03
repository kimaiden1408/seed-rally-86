# Round 69: every real course inspected, and its faults fixed

The 29 built-in Real roads courses inspected point by point and pictured along their whole length; their folded
hairpins, roadsides over the road, things standing in the road, a bridge under a lake, a run-off under a river, mud on
circuits and dirt across whole roads fixed. The write-up is `stage-inspection-2026-12.md` (also the project doc
`claude/stage-inspection-2026-12.md`).

## Rebuilding

From `/home/claude/sr86` with round 68's builds in `work/site68` and `work/art68` (see `../round68/build68.sh`):

    sh build69.sh

It writes `work/site69` and `work/art69` and `notes/stamps69.txt`. The stamps must come out as in `notes/stamps69.txt`
here (website B50F, artifact 4429).

## What is where

- `patches/r69.py`: the patch (22 replacements on each build). `patches/r69_st.js`: the round's functions, put in
  before `rwCenter`.
- `harness/`: the inspector (`insp69.js`, `insp69_page.js`), the pictures (`tour69.js`, `spot69.js`), a probe runner
  (`probe69.js`), and two crew runners (`crew69.js`, `crew69trace.js`). Round 67's `ride67.js`, `crew67.js`,
  `preset67.js` and `mp67.js`, round 66's `stagehash66.js` and round 52's `art52t.js` were run as they are.
- `notes/`:
  - `stamps69.txt`;
  - the picture tools: `sheet69.py`, `montage69.py`, `plotbend.py`;
  - `cmp69.py`: the inspector's before-and-after table;
  - `probes/`: the probes run with `probe69.js`;
  - `t69_synthetic.js`: the hairpin rule on a made-up bend;
  - `fetchback69.sh` (with `unbr.js`): the live check after publishing; `fetchback69.txt`: its result.
- `results/`: what the tests wrote, each file named for the build it ran on (`r68` is round 68's 3FA6).
  `results/tries/` holds the runs of what was tried and left out, and runs on builds in between.
- `pics/`: before and after; four contact sheets of round 68's courses.

## The runs

    node harness/insp69.js work/site68/index.html work/r69/insp68c stelvio irohazaka ...     # five or six courses a run
    node harness/insp69.js work/site69/index.html work/r69/insp69 stelvio irohazaka ...
    python3 -I notes/r69/cmp69.py work/r69/insp68c work/r69/insp69
    node harness/tour69.js work/site68/index.html work/r69/tour 400 stelvio ...               # then sheet69.py
    W=640 H=360 TAG=f69_stelvio node harness/spot69.js work/site69/index.html work/r69/ba stelvio 2934,6360 chase,top
    node harness/probe69.js work/site69/index.html notes/probes/pr_stats.js 0 stelvio ...
    PAGE=work/site69/index.html PACKS=work/site69/real SPEED=40 TMAX=4000 node harness/ride67.js stelvio ...
    PAGE=work/site69/index.html SEEDS=1,2,3,4,5 node harness/crew67.js stelvio ...           # and work/site68
    PAGE=work/site69/index.html SEEDS=3 LAPS=1 node harness/crew67.js lydden loheac ...
    node harness/preset67.js work/site69/index.html turini bollene_rt ...                     # and work/art69
    node harness/stagehash66.js work/site69/index.html off                                    # and on; and work/art69
    node harness/mp67.js work/site69 work/site69/server.js work/r50/packs/hangye.json all work/r69/results/mp69.json
    PAGE=work/art69/index.html node harness/art52t.js work/r69/results/art69

The inspector keeps one page open for all the courses it is given; more than about eight in one run ran the test
machine's browser out of memory.
