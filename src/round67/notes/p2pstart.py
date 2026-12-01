import sys; sys.path.insert(0, "/home/claude/sr86/notes/r67")
# Round 67: a point-to-point course pack's start moved along its own line by `d` metres (+ further on into the stage, -
# back into its run-up), so that it starts on a straight rather than in a junction's turn or a hairpin. A point is put
# into the line there (on it, so the line's shape and distances are unchanged): the line's points and ways (r.x, r.z,
# r.w), where side roads meet it (jn[].at), the start's and finish's indices (r.a, r.b) and the waypoints (the start's
# first; those now behind it dropped) and the code made from them follow; heights and cross-fall (prof, xs) are by
# distance from the line's first point and stay as they are.
# usage: python3 -I p2pstart.py in.json out.json d
import json, math
from packinfo_lib import frame, hav, code_of
src, dst, D = sys.argv[1], sys.argv[2], float(sys.argv[3]); DF = float(sys.argv[4]) if len(sys.argv) > 4 else 0.0  # (DF: the finish moved too, - back along the course)
P = json.load(open(src, encoding='utf-8')); assert P['kind'] in ('p2p', 'rt')
xz, ll = frame(*P['o'])
R = P['r']; X, Z, W = R['x'], R['z'], R['w']; n = len(X); a, b = R['a'], R['b']
cum = [0.0]
for i in range(1, n): cum.append(cum[-1] + math.hypot(X[i] - X[i - 1], Z[i] - Z[i - 1]))
s = cum[a] + D; assert 0 < s < cum[b] - 100
k = max(i for i in range(n - 1) if cum[i] <= s); seg = cum[k + 1] - cum[k]; t = (s - cum[k]) / seg
if t * seg < 0.05: v = k; ins = False
elif (1 - t) * seg < 0.05: v = k + 1; ins = False
else: v = k + 1; ins = True
if ins:
    Sx = round(X[k] + (X[k + 1] - X[k]) * t, 4); Sz = round(Z[k] + (Z[k + 1] - Z[k]) * t, 4)
    X = X[:k + 1] + [Sx] + X[k + 1:]; Z = Z[:k + 1] + [Sz] + Z[k + 1:]; W = W[:k + 1] + [W[k]] + W[k + 1:]
    sh = lambda i: i + 1 if i > k else i
else: sh = lambda i: i
na, nb = v, sh(b)
jn = []
for j in P['jn']:
    j = dict(j); j['at'] = sh(j['at']); jn.append(j)
S_ll = ll(X[na], Z[na])
def s_of(la, lo):
    tx, tz = xz(la, lo); best = None
    for i in range(len(X) - 1):
        dx, dz = X[i + 1] - X[i], Z[i + 1] - Z[i]; L2 = dx * dx + dz * dz or 1e-12; u = max(0.0, min(1.0, ((tx - X[i]) * dx + (tz - Z[i]) * dz) / L2))
        d = math.hypot(X[i] + dx * u - tx, Z[i] + dz * u - tz); c = sum(math.hypot(X[q + 1] - X[q], Z[q + 1] - Z[q]) for q in range(i)) if False else None
        if best is None or d < best[0]: best = (d, i, u)
    return best
cum2 = [0.0]
for i in range(1, len(X)): cum2.append(cum2[-1] + math.hypot(X[i] - X[i - 1], Z[i] - Z[i - 1]))
s_new = cum2[na]
wp = [[round(S_ll[0], 7), round(S_ll[1], 7)]]
for p in P['wp'][1:]:
    d, i, u = s_of(p[0], p[1]); sp = cum2[i] + u * (cum2[i + 1] - cum2[i])
    if sp > s_new + 20: wp.append(p)
if DF:
    sf = cum2[nb] + DF; assert cum2[na] + 100 < sf < cum2[-1]
    k2 = max(i for i in range(len(X) - 1) if cum2[i] <= sf); seg2 = cum2[k2 + 1] - cum2[k2]; t2 = (sf - cum2[k2]) / seg2
    if t2 * seg2 < 0.05: nb = k2
    elif (1 - t2) * seg2 < 0.05: nb = k2 + 1
    else:
        Fx = round(X[k2] + (X[k2 + 1] - X[k2]) * t2, 4); Fz = round(Z[k2] + (Z[k2 + 1] - Z[k2]) * t2, 4)
        X = X[:k2 + 1] + [Fx] + X[k2 + 1:]; Z = Z[:k2 + 1] + [Fz] + Z[k2 + 1:]; W = W[:k2 + 1] + [W[k2]] + W[k2 + 1:]
        for j in jn:
            if j['at'] > k2: j['at'] += 1
        nb = k2 + 1
    cum2 = [0.0]
    for i in range(1, len(X)): cum2.append(cum2[-1] + math.hypot(X[i] - X[i - 1], Z[i] - Z[i - 1]))
    F_ll = ll(X[nb], Z[nb]); wp = [q for q in wp[:-1] if s_of(q[0], q[1])[1] < nb - 1] + [[round(F_ll[0], 7), round(F_ll[1], 7)]]
    print('finish moved %+.1f m along the course, to %.7f,%.7f' % (DF, F_ll[0], F_ll[1]))
old = (ll(R['x'][a], R['z'][a]), P['code'])
P['r'] = dict(R, x=X, z=Z, w=W, a=na, b=nb); P['jn'] = jn; P['wp'] = wp; P['code'] = code_of(P['kind'], P.get('laps') or 1, wp)
assert len(P['r']['w']) == len(X) - 1
with open(dst, 'w', encoding='utf-8') as f: json.dump(P, f, ensure_ascii=False, separators=(',', ':'))
print('%s: start moved %+.1f m along the course, from %.7f,%.7f to %.7f,%.7f (%.1f m apart); course now %.1f m (was %.1f); %s; wp %d (was %d); code %s -> %s' % (
    src.split('/')[-1], s_new - cum[a] - (0 if not ins else 0), old[0][0], old[0][1], S_ll[0], S_ll[1], hav(old[0], S_ll), cum2[nb] - cum2[na], cum[b] - cum[a],
    'a point inserted' if ins else 'at a vertex', len(wp), len(P['wp']) if False else len(P['wp']), old[1][:16], P['code'][:16]))
