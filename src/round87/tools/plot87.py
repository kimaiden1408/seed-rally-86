# Round 87: a top-down picture of the network round a place, for checking: each drivable stretch from edge to edge
# coloured by its height (blue low ... red high, the scale in the corner), held stretches pale, parapets black, each road's
# id at its middle, and the audit's spots (tools/audit87.js --json) as dots (red wall, orange low, magenta step).
# usage: python3 tools/plot87.py FILE X Z R OUT.png [AUDIT.json]
import sys, json, math
from PIL import Image, ImageDraw, ImageFont
F, X, Z, R, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4]), sys.argv[5]
AUD = json.load(open(sys.argv[6])) if len(sys.argv) > 6 else None
N = json.load(open(F)); S = 1100; sc = S / (2 * R)
def dd(A, q):
    o = []; p = 0
    for v in A: p += v; o.append(p / q)
    return o
def unrle(A, q):
    o = []
    for j in range(0, len(A), 2): o += [A[j] / q] * A[j + 1]
    return o
P = lambda x, z: ((x - X) * sc + S / 2, (z - Z) * sc + S / 2)
segs = []; ys = []
PLAIN = N.get('v') == 'plain'  # (a network as a stage has it: work/r87/probe/exportnet.js)
for w in N['ways']:
    x = w['X'] if PLAIN else dd(w['x'], 100); z = w['Z'] if PLAIN else dd(w['z'], 100)
    if min(x) > X + R + 30 or max(x) < X - R - 30 or min(z) > Z + R + 30 or max(z) < Z - R - 30: continue
    y = w['Y'] if PLAIN else dd(w['y'], 100); el = w['EL'] if PLAIN else unrle(w['el'], 100); er = w['ER'] if PLAIN else unrle(w['er'], 100); f = [int(c) for c in w['f']]
    for k in range(len(x) - 1):
        if abs(x[k] - X) > R + 30 or abs(z[k] - Z) > R + 30: continue
        segs.append(((y[k] + y[k + 1]) / 2, w, k, x, z, y, el, er, f)); ys.append(y[k])
if not segs: print('nothing there'); sys.exit()
y0, y1 = min(ys), max(ys)
def col(y, hid):
    t = (y - y0) / max(1e-6, y1 - y0); r = int(60 + 190 * t); b = int(250 - 190 * t); g = int(110 + 60 * (1 - abs(t - 0.5) * 2))
    return (int(r * 0.35 + 165), int(g * 0.35 + 165), int(b * 0.35 + 165)) if hid else (r, g, b)
img = Image.new('RGB', (S, S), (250, 250, 245)); d = ImageDraw.Draw(img)
segs.sort(key=lambda a: a[0])
for ym, w, k, x, z, y, el, er, f in segs:
    h = math.atan2(x[k + 1] - x[k], z[k + 1] - z[k]); ox, oz = math.cos(h), -math.sin(h)
    q = [P(x[k] + ox * el[k], z[k] + oz * el[k]), P(x[k + 1] + ox * el[k + 1], z[k + 1] + oz * el[k + 1]), P(x[k + 1] - ox * er[k + 1], z[k + 1] - oz * er[k + 1]), P(x[k] - ox * er[k], z[k] - oz * er[k])]
    d.polygon(q, fill=col(ym, f[k] & 1), outline=None)
    if f[k] & 2: d.line([q[0], q[1]], fill=(0, 0, 0), width=2)
    if f[k] & 4: d.line([q[3], q[2]], fill=(0, 0, 0), width=2)
    d.line([P(x[k], z[k]), P(x[k + 1], z[k + 1])], fill=(255, 255, 255), width=1)
seen = set()
for ym, w, k, x, z, y, el, er, f in segs:
    if w['id'] in seen: continue
    seen.add(w['id']); m = len(x) // 2
    if abs(x[m] - X) < R and abs(z[m] - Z) < R: d.text(P(x[m], z[m]), str(w['id']) + ' ' + str(round(y[m], 1)), fill=(20, 20, 20))
if AUD:
    for kind, c in [('wall', (230, 0, 0)), ('low', (255, 140, 0)), ('step', (220, 0, 220))]:
        for r in AUD['out'].get(kind, []):
            if abs(r[1] - X) < R and abs(r[2] - Z) < R: px, pz = P(r[1], r[2]); d.ellipse([px - 4, pz - 4, px + 4, pz + 4], fill=c)
import os
if os.environ.get('COURSE'):  # (a course's road over it - env COURSE=work/r87/course/NAME.json: its edges and its junction lanes' edges green, its index every 25 points)
    C = json.load(open(os.environ['COURSE']))['pts']
    def edge(i, l):
        c = C[i]; h = c[4]; return P(c[0] + math.cos(h) * l, c[1] - math.sin(h) * l)
    for i in range(len(C) - 1):
        a, b = C[i], C[i + 1]
        if abs(a[0] - X) > R + 20 or abs(a[1] - Z) > R + 20: continue
        for l0, l1, cc in [(a[3] / 2, b[3] / 2, (0, 140, 0)), (-a[3] / 2, -b[3] / 2, (0, 140, 0)), (a[3] / 2 + a[5], b[3] / 2 + b[5], (0, 200, 90)), (-a[3] / 2 - a[6], -b[3] / 2 - b[6], (0, 200, 90))]:
            d.line([edge(i, l0), edge(i + 1, l1)], fill=cc, width=2)
        d.line([edge(i, 0), edge(i + 1, 0)], fill=(0, 90, 0), width=1)
        if i % 25 == 0: d.text(edge(i, 0), str(i) + ' ' + str(round(a[2], 1)), fill=(0, 90, 0))
d.text((10, 10), 'height %.1f (blue) to %.1f (red) m; %d m across' % (y0, y1, 2 * R), fill=(0, 0, 0))
img.save(out); print(out, len(segs))
