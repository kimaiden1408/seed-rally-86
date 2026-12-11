# Round 86: a top-down picture of the built network round a place (for checking junctions): each road's deck from edge to
# edge (drawn: grey by height; held under a widened main road to its nose: pale blue), its parapets (black), the noses'
# cushions (red), the gores (yellow), the closures (magenta). usage: python3 tools/plot86.py X Z [R] OUT.png
import sys, json, math
from PIL import Image, ImageDraw
X, Z = float(sys.argv[1]), float(sys.argv[2]); R = float(sys.argv[3]) if len(sys.argv) > 4 else 250; out = sys.argv[-1]
N = json.load(open('work/r86/world/shuto_net.json')); S = 1200; sc = S / (2 * R)
def dd(A, q):
    o = []; p = 0
    for v in A: p += v; o.append(p / q)
    return o
def unrle(A, q):
    o = []
    for j in range(0, len(A), 2): o += [A[j] / q] * A[j + 1]
    return o
for w in N['ways']:
    w['x'] = dd(w['x'], 100); w['z'] = dd(w['z'], 100); w['y'] = dd(w['y'], 100); w['el'] = unrle(w['el'], 100); w['er'] = unrle(w['er'], 100)
    f = w['f']; w['hid'] = ''.join('1' if int(c) & 1 else '0' for c in f); w['wl'] = ''.join('1' if int(c) & 2 else '0' for c in f); w['wr'] = ''.join('1' if int(c) & 4 else '0' for c in f)
img = Image.new('RGB', (S, S), (250, 250, 245)); d = ImageDraw.Draw(img)
P = lambda x, z: ((x - X) * sc + S / 2, (z - Z) * sc + S / 2)
segs = []
for w in N['ways']:
    x, z, y = w['x'], w['z'], w['y']
    if min(x) > X + R or max(x) < X - R or min(z) > Z + R or max(z) < Z - R: continue
    for k in range(len(x) - 1):
        if abs(x[k] - X) > R + 30 or abs(z[k] - Z) > R + 30: continue
        segs.append(((y[k] + y[k + 1]) / 2, w, k))
segs.sort(key=lambda a: (a[1]['hid'][a[2]] != '1', a[0])); lines = []
for ym, w, k in segs:
    x, z = w['x'], w['z']; h = math.atan2(x[k + 1] - x[k], z[k + 1] - z[k]); ox, oz = math.cos(h), -math.sin(h)
    el0, el1, er0, er1 = w['el'][k], w['el'][k + 1], w['er'][k], w['er'][k + 1]
    poly = [P(x[k] + ox * el0, z[k] + oz * el0), P(x[k + 1] + ox * el1, z[k + 1] + oz * el1), P(x[k + 1] - ox * er1, z[k + 1] - oz * er1), P(x[k] - ox * er0, z[k] - oz * er0)]
    hid = w['hid'][k] == '1'; g = int(max(120, min(225, 225 - ym * 2.5)))
    d.polygon(poly, fill=(150, 190, 240) if hid else (g - 40, g - 40, g) if w['tu'] else (g, g, g) if w['m'] else (g, g - 25, g - 60))
    lines.append((poly, w, k, hid))
for poly, w, k, hid in lines:
    if w['wl'][k] == '1' and not hid: d.line([poly[0], poly[1]], fill=(20, 20, 20), width=3)
    if w['wr'][k] == '1' and not hid: d.line([poly[3], poly[2]], fill=(20, 20, 20), width=3)
    x, z = w['x'], w['z']; d.line([P(x[k], z[k]), P(x[k + 1], z[k + 1])], fill=(90, 90, 90), width=1)
for g in N['gores']:
    for p in g['a']: d.line([P(p[0], p[1]), P(p[2], p[3])], fill=(230, 200, 0), width=1)
for c in N['cushions']:
    a, b = P(c[0], c[1]); d.ellipse([a - 4, b - 4, a + 4, b + 4], fill=(220, 0, 0))
for c in N['close']:
    w = N['ways'][c[0]]; a, b = P(w['x'][c[1]], w['z'][c[1]]); d.rectangle([a - 4, b - 4, a + 4, b + 4], fill=(200, 0, 200))
img.save(out); print(out, len(segs))
