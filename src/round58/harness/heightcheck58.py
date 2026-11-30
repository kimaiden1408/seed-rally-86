# Round 58 (harness/heightcheck58.py): the game's track heights on T13's straight against the survey's measured heights
# (work/r58/t13_survey.json 'fix': every 2 m, from the bare-ground model, or the surface model on a bridge's deck). The
# course's middle line as laid (a dump58.js output) is followed to each survey place where the survey is applied in full
# (k = 1), its height there taken between its two nearest points. Usage:
#   python3 -I harness/heightcheck58.py work/r58/dump/ns58_final_t13.json
import sys, json
import numpy as np
sys.path.insert(0, '/home/claude/sr86/harness')
from geo57 import Frame

F, Y0 = Frame(50.3591155, 6.96278395), 600.0  # the Nordschleife pack's frame
D = json.load(open(sys.argv[1])); P = sorted(D['pts'], key=lambda p: p['i'])
X = np.array([p['x'] for p in P]); Z = np.array([p['z'] for p in P]); Y = np.array([p['y'] for p in P])
fx = json.load(open('/home/claude/sr86/work/r58/t13_survey.json'))['fix'][0]
d = []
for (la, lo), y, k in zip(fx['ll'], fx['y'], fx['k']):
    if k < 1 or y is None: continue
    x, z = F.xz(la, lo); best = None
    for j in range(len(P) - 1):
        ex, ez = X[j + 1] - X[j], Z[j + 1] - Z[j]; L2 = ex * ex + ez * ez
        t = min(1, max(0, ((x - X[j]) * ex + (z - Z[j]) * ez) / L2)) if L2 > 0 else 0
        dd = np.hypot(X[j] + ex * t - x, Z[j] + ez * t - z)
        if best is None or dd < best[0]: best = (dd, Y[j] + (Y[j + 1] - Y[j]) * t)
    if best[0] < 3: d.append(best[1] + Y0 - y)
d = np.array(d); a = np.abs(d)
print('%d places: the game %+.3f m against the survey on average, spread %.3f, within 2 cm %d, within 5 cm %d, largest %.3f m' % (len(d), d.mean(), d.std(), (a <= 0.02).sum(), (a <= 0.05).sum(), a.max()))
