# a stretch of a course seen from above: the laid road (its middle, its edges) against the map's own line and nodes.
# python3 notes/r69/plotbend.py <pts.json> <metres from start> <half window m> <out.png>
import sys, json, math
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
R = json.load(open(sys.argv[1])); d0, win, out = float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
P, s = R['P'], R['start']; i0 = max(0, int(s + (d0 - win) / 2)); i1 = min(len(P) - 1, int(s + (d0 + win) / 2))
xs, zs, L, Rt = [], [], [], []
for p in P[i0:i1 + 1]:
    x, z, y, h, w = p[:5]; lx, lz = math.cos(h), -math.sin(h); xs.append(x); zs.append(z); L.append((x + lx * w / 2, z + lz * w / 2)); Rt.append((x - lx * w / 2, z - lz * w / 2))
cx, cz = sum(xs) / len(xs), sum(zs) / len(zs)
fig, ax = plt.subplots(figsize=(7, 7)); ax.plot(xs, zs, 'k-', lw=0.8, label='laid middle'); ax.plot([a for a, b in L], [b for a, b in L], 'b-', lw=0.8, label='edges'); ax.plot([a for a, b in Rt], [b for a, b in Rt], 'b-', lw=0.8)
mx = [(x, z) for x, z in zip(R['rx'], R['rz']) if abs(x - cx) < win * 0.6 and abs(z - cz) < win * 0.6]; ax.plot([a for a, b in mx], [b for a, b in mx], 'r.-', ms=4, lw=0.6, label='map line')
for k in range(i0, i1 + 1, 10): ax.annotate(str(int((k - s) * 2)), (P[k][0], P[k][1]), fontsize=6, color='gray')
ax.set_aspect('equal'); ax.set_xlim(cx - win * 0.45, cx + win * 0.45); ax.set_ylim(cz - win * 0.45, cz + win * 0.45); ax.invert_yaxis(); ax.legend(fontsize=7); ax.set_title(f'{d0:.0f} m'); fig.savefig(out, dpi=110); print(out)
