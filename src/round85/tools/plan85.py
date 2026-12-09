# Round 85: plan pictures of the course and the roads round it - each road's paved width as a band, coloured by its
# height over the course's nearest point (red above, blue below, grey level), its id and layer labelled
import sys, json, math
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
from matplotlib.collections import PolyCollection
def band(x, z, w):
    P, Q = [], []
    for k in range(len(x)):
        a = max(0, k - 1); b = min(len(x) - 1, k + 1); dx, dz = x[b] - x[a], z[b] - z[a]; L = math.hypot(dx, dz) or 1; nx, nz = -dz / L, dx / L
        P.append((x[k] + nx * w / 2, z[k] + nz * w / 2)); Q.append((x[k] - nx * w / 2, z[k] - nz * w / 2))
    return P + Q[::-1]
def main(fn, out, r=120):
    D = json.load(open(fn))
    for si, S in enumerate(D):
        fig, ax = plt.subplots(1, 1, figsize=(11, 11))
        cx, cz = S['cx'], S['cz']; crs = S['course']
        def cy(x, z):
            b = min(crs, key=lambda p: (p[0] - x) ** 2 + (p[1] - z) ** 2); return b[2], math.hypot(b[0] - x, b[1] - z), b[3]
        for W in S['ways']:
            if W['own']: continue
            col = '#999999'; lw = 0.5
            for k in range(len(W['x']) - 1):
                xm, zm = (W['x'][k] + W['x'][k + 1]) / 2, (W['z'][k] + W['z'][k + 1]) / 2; y = W['y'][k] if W['y'][k] is not None else None
                yc, d, wc = cy(xm, zm)
                if y is None: c = '#cfcfcf'
                else:
                    dy = y - yc; c = '#d62728' if dy > 5.7 else '#ff9896' if dy > 0.5 else '#1f77b4' if dy < -5.7 else '#aec7e8' if dy < -0.5 else '#2ca02c'
                hid = W.get('cl') and W['cl'][k]
                ax.add_collection(PolyCollection([band(W['x'][k:k + 2], W['z'][k:k + 2], W['w'])], facecolors='white' if hid else c, edgecolors='m' if hid else 'k', linewidths=0.6 if hid else 0.2, alpha=0.55, hatch='//' if hid else None))
            mid = len(W['x']) // 2; ax.text(W['x'][mid], W['z'][mid], '%s L%s %s' % (W['id'], W['ly'], (W['hw'] or '')[:4] + ('*' if W['clip'] else '')), fontsize=8)
            for k in (0, len(W['x']) - 1):
                if W['y'][k] is not None: ax.text(W['x'][k], W['z'][k], '%.1f%s' % (W['y'][k], ('(%+.1f)' % W['ad'][k]) if W.get('ad') and abs(W['ad'][k]) > 0.05 else ''), fontsize=7, color='purple')
        X = [p[0] for p in crs]; Z = [p[1] for p in crs]
        segs = []; cur = [crs[0]]
        for a, b in zip(crs, crs[1:]):
            if b[4] != a[4] + 1: segs.append(cur); cur = [b]
            else: cur.append(b)
        segs.append(cur)
        for sg in segs:
            if len(sg) > 1: ax.add_collection(PolyCollection([band([p[0] for p in sg], [p[1] for p in sg], sg[0][3])], facecolors='#222222', edgecolors='k', alpha=0.35))
        for p in crs[::10]: ax.text(p[0], p[1], '%d:%.1f' % (p[4], p[2]), fontsize=7, color='black')
        ax.set_xlim(cx - r, cx + r); ax.set_ylim(cz + r, cz - r); ax.set_aspect('equal'); ax.set_title('f %.4f (i %d)  red: over the course <5.7 m pink, >5.7 red; blue under; green level; grey at grade' % (S['f'], S['i0']), fontsize=8)
        plt.tight_layout(); plt.savefig(out.replace('.png', '_%d.png' % si), dpi=90); plt.close(fig)
main(sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 120)
