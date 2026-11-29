# Round 57: plot what harness/physmap57.js found. python3 -I harness/physplot57.py <tag> [mark x,z ...]
import json, sys
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
tag = sys.argv[1]; d = json.load(open(f'work/r57/phys/{tag}.json'))
fig, ax = plt.subplots(figsize=(11, 11), dpi=110)
C = d['course']
runs = []
for c in C:
    if runs and c[0] == runs[-1][-1][0] + 1: runs[-1].append(c)
    else: runs.append([c])
for R in runs:
    ax.plot([c[1] for c in R], [c[2] for c in R], color='#888', lw=0.6, ls='--')
    ax.plot([c[3] for c in R], [c[4] for c in R], color='k', lw=1); ax.plot([c[5] for c in R], [c[6] for c in R], color='k', lw=1)
    for c in R[::10]: ax.text(c[1], c[2], str(c[0]), fontsize=6, color='#666')
cols = ['#1f6fd1', '#d17a1f', '#1fa15a', '#a11f8c', '#666']
for L in d['lanes']:
    P = L['pts']; col = cols[L['li'] % len(cols)]
    ax.plot([p[0] for p in P], [p[1] for p in P], color=col, lw=0.6, ls=':')
    ax.plot([p[2] for p in P], [p[3] for p in P], color=col, lw=1.2); ax.plot([p[4] for p in P], [p[5] for p in P], color=col, lw=1.2)
    ax.text(P[len(P) // 2][0], P[len(P) // 2][1], f"L{L['li']}", color=col, fontsize=8)
for S in d.get('spurs', []):
    P = S['pts']; ax.plot([p[2] for p in P], [p[3] for p in P], color='#999', lw=0.8); ax.plot([p[4] for p in P], [p[5] for p in P], color='#999', lw=0.8)
    ax.text(P[0][0], P[0][1], f"s{S['si']}", color='#777', fontsize=6)
KC = {1: '#7a3', 2: '#a33', 3: '#c60', 4: '#963', 6: '#c60', 7: '#a33', 8: '#a33', 9: '#c60', 10: '#333', 11: '#a33', 12: '#a33'}
for B in d['bars']:
    q = B['q']; xs = [q[0], q[2], q[4], q[6], q[0]]; zs = [q[1], q[3], q[5], q[7], q[1]]; ax.fill(xs, zs, color=KC.get(B['kind'], 'm'), alpha=0.8, lw=0)
for B in d['boxes']:
    q = B['q']; xs = [q[0], q[2], q[4], q[6], q[0]]; zs = [q[1], q[3], q[5], q[7], q[1]]
    ax.fill(xs, zs, color='#555' if B['pitw'] else ('#b85' if B['pitb'] else '#99c'), alpha=0.25 if B['soft'] else 0.7, lw=0.4, ec='k')
for o in d['cols']: ax.add_patch(plt.Circle((o['x'], o['z']), max(0.2, o['r']), color='#0a0', alpha=0.6))
for g in d.get('gapRec', []): ax.plot([g[2]], [g[3]], marker='+', color='#e00', ms=7, mew=1.2)
if d.get('path'): ax.plot([p[0] for p in d['path']], [p[1] for p in d['path']], color='r', lw=0.8)
for m in sys.argv[2:]:
    x, z = map(float, m.split(',')); ax.plot([x], [z], 'rx', ms=10, mew=2)
ax.set_xlim(d['X'] - d['R'], d['X'] + d['R']); ax.set_ylim(d['Z'] + d['R'], d['Z'] - d['R']); ax.set_aspect('equal'); ax.grid(alpha=0.2)
ax.set_title(f"{tag}: course (black), pit lanes (colour), course barriers (red/brown), boxes (grey: pit wall's back, tan: pit building)")
plt.savefig(f'work/r57/phys/{tag}.png', bbox_inches='tight'); print('ok')
