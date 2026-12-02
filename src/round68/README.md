# Round 68: the four classes' own bodies

Formula 3000, Formula 3, Formula Ford and Formula Vee builds of the single-seater each drawn with a body of their own,
to their classes' real cars. The write-up is `classes-own-bodies-2026-12.md` (also the project doc
`claude/classes-own-bodies-2026-12.md`).

## Rebuilding

From `/home/claude/sr86` with round 67's builds in `work/site67` and `work/art67` (see `../round67/build67.sh`):

    sh build68.sh

It writes `work/site68` and `work/art68` and `notes/stamps68.txt`. The stamps must come out as in `notes/stamps68.txt`
here (website 3FA6, artifact FF04).

## What is where

- `patches/r68_fm.js`: the shapes and their builder. `patches/r68_ws.js`: the Workshop's part. `patches/r68.py`: the
  patch. `patches/r68_tr.py` writes `patches/r68_i18n.js`.
- `harness/`: `fm68check.js`, `fm68phys.js`, `fm68fit.js`, `fm68shell.js`, `ws68.js`. Round 63's `fm63pics.js` and
  `fm63game.js`, round 66's `stagehash66.js`, round 46's `mp46.js` and round 52's `art52t.js` were run as they are.
- `results/`: what the tests wrote. `pics/`: the classes from four sides, and the Workshop.
- `notes/`: `stamps68.txt`; `refgrid.py` and `refsize.py` (a pixel grid over a reference photograph, for reading sizes
  off it; the photographs themselves are not kept here); `grab.py` (prints a function of a built page).

## The runs

    node harness/fm68check.js work/site67/index.html work/r68/results/check67_site.json        # round 67's codes
    CODES=work/r68/results/check67_site.json node harness/fm68check.js work/site68/index.html work/r68/results/check68_site.json
    CODES=work/r68/results/check67_site.json node harness/fm68check.js work/art68/index.html work/r68/results/check68_art.json
    PAGE=work/site68/index.html BUILD='{"cls":"vee"}' node harness/fm68phys.js                  # and f3000, f3, ff
    node harness/fm68fit.js work/site68/index.html
    node harness/fm68shell.js work/site68/index.html
    node harness/ws68.js work/site68/index.html work/r68/ws
    BUILD='{"cls":"ff"}' TAG=ff node harness/fm63pics.js work/site68/index.html work/r68/pics side,q1,q2,top,eye,rear
    PAGE=work/site68/index.html node harness/fm63game.js spa work/r68/game f3000,f3,ff,vee
    node harness/stagehash66.js work/site68/index.html off                                      # and on; and the artifact build
    node harness/mp46.js work/site68 work/site68/server.js work/r50/packs/hangye.json inje work/r68/results/mp46_68.json
    PAGE=work/art68/index.html node harness/art52t.js work/r68/results/art68
