import sys; sys.path.insert(0, "/home/claude/sr86/notes/r67")
# A built course pack: its length, where its start (and finish) line lies, and the roads it runs, in order.
# usage: python3 -I packinfo.py <pack.json> [lat,lon of the real start] [lat,lon of the real finish]
import json, math
R = 6378137.0
D2R = math.pi / 180
def merc(lat, lon):
    f = max(-85.05, min(85.05, lat)) * D2R
    return R * lon * D2R, R * math.log(math.tan(math.pi / 4 + f / 2))
def frame(lat0, lon0):
    m0 = merc(lat0, lon0); c = math.cos(lat0 * D2R)
    def xz(lat, lon):
        m = merc(lat, lon); return (m[0] - m0[0]) * c, -(m[1] - m0[1]) * c
    def ll(x, z):
        mx = x / c + m0[0]; my = -z / c + m0[1]
        return (2 * math.atan(math.exp(my / R)) - math.pi / 2) / D2R, mx / R / D2R
    return xz, ll
def hav(a, b):
    p1, p2 = a[0] * D2R, b[0] * D2R; dp = p2 - p1; dl = (b[1] - a[1]) * D2R
    h = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * 6371008.8 * math.asin(math.sqrt(h))
P = json.load(open(sys.argv[1]))
xz, ll = frame(*P['o'])
r = P['r']; X, Z = r['x'], r['z']; n = len(X); a, b = r.get('a', 0), r.get('b', n - 1)
cum = [0.0]
for i in range(1, n): cum.append(cum[-1] + math.hypot(X[i] - X[i - 1], Z[i] - Z[i - 1]))
loopclose = math.hypot(X[0] - X[-1], Z[0] - Z[-1])
s = ll(X[a], Z[a]); f = ll(X[b], Z[b])
hd = math.degrees(math.atan2(X[min(a + 3, n - 1)] - X[a], -(Z[min(a + 3, n - 1)] - Z[a]))) % 360
print('name %s  kind %s  laps %s  len %s  pts %d  a %d  b %d' % (P.get('name'), P['kind'], P.get('laps'), P.get('len'), n, a, b))
print('course a..b %.1f m  whole line %.1f m  (end gap %.1f m)' % (cum[b] - cum[a], cum[-1], loopclose))
print('start line %.6f,%.6f  heading %.0f deg   wp0 %s  (%.1f m off wp0)' % (s[0], s[1], hd, P['wp'][0], hav(s, P['wp'][0])))
print('finish     %.6f,%.6f   wpN %s  (%.1f m off wpN)' % (f[0], f[1], P['wp'][-1], hav(f, P['wp'][-1])))
for k, arg in ((0, 2), (1, 3)):
    if len(sys.argv) > arg:
        t = tuple(float(v) for v in sys.argv[arg].split(','))
        q = s if k == 0 else f
        # the nearest course point to the real line, and how far along the course it is
        best = min(range(n), key=lambda i: (X[i] - xz(*t)[0]) ** 2 + (Z[i] - xz(*t)[1]) ** 2)
        print('  real %s %s: %.1f m from the pack\'s %s; nearest course point %d (%.1f m from it, %.1f m along from the start line)' % (
            'start' if k == 0 else 'finish', sys.argv[arg], hav(q, t), 'start' if k == 0 else 'finish', best, hav(ll(X[best], Z[best]), t), cum[best] - cum[a]))
W = r.get('w') or []
seq = []
for i in range(a, b):
    wi = W[i] if i < len(W) else None
    if wi is None: continue
    w = P['ways'][wi] if 0 <= wi < len(P['ways']) else None
    nm = (w['t'].get('name') or w['t'].get('ref') or '(%s)' % w['t'].get('highway')) if w else '?'
    d = math.hypot(X[i + 1] - X[i], Z[i + 1] - Z[i])
    if seq and seq[-1][0] == nm: seq[-1][1] += d
    else: seq.append([nm, d, (w or {}).get('t', {}).get('surface', '')])
for nm, d, sf in seq: print('   %7.0f m  %s  %s' % (d, nm, sf))
