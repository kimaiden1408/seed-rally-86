import sys; sys.path.insert(0, "/home/claude/sr86/notes/r67")
# Round 67: a course's start in its pack against the painted lines across the track in an aerial picture (viewed only,
# nothing of it shipped): the pack's own line from `span` m before its start to `span` m after it (round its join, for a
# circuit) scanned for full-width lines (see stripes_lib.scan), each line given with its distance from the start along
# the course (+ ahead of it). usage: python3 -I sfimg.py pack.json [--src bing] [--z 20] [--span 80] [--k 12] [--half 4]
# [--shift 0] [--at lat,lon: scan round this place of the course instead of its start]
import json, math, os
import importlib.util
spec = importlib.util.spec_from_file_location('stripes_mod', '/home/claude/sr86/notes/r67/stripes_lib.py'); S = importlib.util.module_from_spec(spec); spec.loader.exec_module(S)
from packinfo_lib import frame
a = sys.argv[1:]; pk = a[0]; opt = {}
k = 1
while k < len(a): opt[a[k][2:]] = a[k + 1]; k += 2
P = json.load(open(pk, encoding='utf-8')); xz, ll = frame(*P['o'])
R = P['r']; X, Z = R['x'], R['z']; n = len(X); loop = P['kind'] == 'loop'; i0 = R.get('a', 0)
span = float(opt.get('span', 80)); half = float(opt.get('half', 4)); shift = float(opt.get('shift', 0))
cum = [0.0]
for i in range(1, n): cum.append(cum[-1] + math.hypot(X[i] - X[i - 1], Z[i] - Z[i - 1]))
L = cum[-1]
s_at = cum[i0]
if 'at' in opt:
    t = tuple(map(float, opt['at'].split(','))); tx, tz = xz(*t); best = None
    for i in range(n - 1):
        dx, dz = X[i + 1] - X[i], Z[i + 1] - Z[i]; L2 = dx * dx + dz * dz or 1e-9; u = max(0, min(1, ((tx - X[i]) * dx + (tz - Z[i]) * dz) / L2)); d = math.hypot(X[i] + dx * u - tx, Z[i] + dz * u - tz)
        if best is None or d < best[1]: best = (cum[i] + u * math.sqrt(L2), d)
    s_at = best[0]
# (the course's points from span before to span after, as latitude and longitude, round the join on a circuit)
pts = []
def add(s):
    s2 = s % L if loop else max(0, min(L, s))
    for i in range(1, n):
        if cum[i] >= s2:
            u = (s2 - cum[i - 1]) / ((cum[i] - cum[i - 1]) or 1e-9); pts.append(ll(X[i - 1] + (X[i] - X[i - 1]) * u, Z[i - 1] + (Z[i] - Z[i - 1]) * u)); return
s = s_at - span
while s <= s_at + span: add(s); s += 0.5
W = S.Way(pts)
found = S.scan(W, 0, W.cum[-1], [shift + half * f for f in (-1, -0.5, 0, 0.5, 1)], opt.get('src', 'bing'), int(opt.get('z', 20)), float(opt.get('k', 12)))
c = W.cum[len(pts) // 2] if len(pts) % 2 else W.cum[len(pts) // 2]  # (the place scanned round, along the scanned line)
s_c = S.along(W, ll(*xz(*((ll(X[i0], Z[i0])) if 'at' not in opt else tuple(map(float, opt['at'].split(','))))))) [0]
print(os.path.basename(pk), 'round %s: %.7f,%.7f' % ('its start' if 'at' not in opt else 'the place given', *(ll(X[i0], Z[i0]) if 'at' not in opt else tuple(map(float, opt['at'].split(','))))), '; scanned %.0f m either side, offsets %s' % (span, [shift + half * f for f in (-1, -0.5, 0, 0.5, 1)]))
for f in found: print('   line %.2f m wide at %.7f,%.7f: %+.2f m from it along the course; contrast %.0f' % (f[1] - f[0] + 0.05, f[2], f[3], (f[0] + f[1]) / 2 - s_c, f[5]))
if not found: print('   no full-width line found')
