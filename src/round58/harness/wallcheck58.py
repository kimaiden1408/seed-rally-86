# Round 58 (harness/wallcheck58.py): where the game draws T13's pit wall and the guard rail before it, against where the
# laser model has them. The survey (work/r58/t13_survey.json) puts the wall's middle 0.67 m beyond the north-east white
# line's middle (s 415-621) and the rail's face 0.50 m beyond it (s 326-415), along the strip of OSM ways from the Hohenrain
# chicane to the Sabine-Schmitz-Kurve (s along it, o to its left).
#   python3 -I harness/wallcheck58.py pts        writes work/r58/probe/wall_pts.json: every 10 m, 31 places 4 cm apart
#                                                across each, centred on the measured line (then run rayprobe58.js on it)
#   python3 -I harness/wallcheck58.py <probe>    what rayprobe58.js found: the run of places where something stands 0.4 m
#                                                or more over the level of the road, verge or lane there: the wall's middle, the
#                                                rail's face toward the track, and how wide it is drawn
import sys, json
import numpy as np
sys.path.insert(0, '/home/claude/sr86/harness')
from ustrip58 import Strip, lineU, E0, N0
from utm58 import inv
from geo57 import Frame

FX = json.load(open('/home/claude/sr86/work/r58/t13_survey.json'))['fix'][0]
SS = np.arange(318, 318 + 2 * len(FX['w']), 2)
NE = lambda s: float(np.interp(s, SS, np.array(FX['c']) - np.array(FX['w']) / 2))  # the NE line's middle, o
PLACES = [('rail', s, NE(s) - 0.50) for s in range(330, 411, 10)] + [('wall', s, NE(s) - 0.67) for s in range(420, 621, 10)]
OUT = 'work/r58/probe/wall_pts.json'

if sys.argv[1] == 'pts':
    S = Strip(lineU([799394495, 41395668, 41395670, 41395673, 1009142894])); F = Frame(50.3591155, 6.96278395); pts = []
    for k, s, o0 in PLACES:
        for j in range(31):
            o = round(o0 + (j - 15) * 0.04, 3); e, n = S.at(s, o); la, lo = inv(float(e[0]) + E0, float(n[0]) + N0); x, z = F.xz(la, lo)
            pts.append([s, o, round(x, 3), round(z, 3)])
    json.dump(pts, open(OUT, 'w')); print('written', OUT, len(pts))
    sys.exit(0)

res = json.load(open(sys.argv[1]))['res']; rows = []
for k, s, o0 in PLACES:
    R = [r for r in res if r['s'] == s]; oo = [r['o'] for r in R]
    # (the level there: the track's surface met across the sweep, else the pit lane's, else the middle of the lowest
    # surfaces met - not the lowest itself: by a bridge's deck that is the land under it, and only the first four surfaces
    # each ray met are kept, so where it met a rail they may all be the rail's)
    tr = [h['y'] for r in R for h in r['hits'] if h['mat'] == 'multi'] or [h['y'] for r in R for h in r['hits'] if h['rw'] == 'pitlane']
    base = float(np.median(tr)) if tr else float(np.median([min(h['y'] for h in r['hits']) for r in R if r['hits']]))
    up = [bool(r['hits']) and max(h['y'] for h in r['hits']) - base >= 0.4 for r in R]
    j = [i for i, u in enumerate(up) if u]
    if not j: rows.append((k, s, None, None, round(base, 2))); continue
    a, b = min(j), max(j)  # (the run's two ends: a sample 4 cm apart either side, so +-0.02 m)
    rows.append((k, s, ((oo[a] + oo[b]) / 2 if k == 'wall' else oo[b] + 0.02) - o0, oo[b] - oo[a] + 0.04, round(base, 2)))  # (the rail: its face)
for k in ('rail', 'wall'):
    R = [r for r in rows if r[0] == k]; d = np.array([r[2] for r in R if r[2] is not None])
    print(('%s: %d places, found at %d; its ' + ('middle' if k == 'wall' else 'face') + ' %+.3f m from where measured on average (+: toward the track), largest %.2f; drawn %.2f-%.2f m wide') % (
        k, len(R), len(d), d.mean() if len(d) else 0, np.abs(d).max() if len(d) else 0, min(r[3] for r in R if r[3]), max(r[3] for r in R if r[3])))
    print('  ' + ' '.join('s%d:%s/%s' % (r[1], ('%+.2f' % r[2]) if r[2] is not None else '-', ('%.2f' % r[3]) if r[3] else '-') for r in R))
