import sys; sys.path.insert(0, "/home/claude/sr86/notes/r67")
# Round 67: a circuit's course pack turned round its lap so that its start is where the real start line is.
# A loop's start is its line's first point (the game lays a circuit's start, and times its laps, there). Turning the
# loop moves what follows the line with it: the line's points and the way of each stretch (r.x, r.z, r.w), where side
# roads meet it (jn[].at), its heights every pds m and cross-fall every xd m along it (prof, xs), its waypoints and the
# code made from them. Everything else in a pack is in the frame's metres and stays as it is.
# usage: python3 -I rotloop.py in.json out.json (--line ax,az,bx,bz | --at lat,lon) [--snap 0.05]
import json, math, base64, array
from packinfo_lib import frame, hav, code_of

def f32(o):
    a = array.array('f'); a.frombytes(base64.b64decode(o['$f32'])); return a
def f32o(a):
    return {'$f32': base64.b64encode(array.array('f', a).tobytes()).decode()}

def main():
    src, dst, mode, arg = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    P = json.load(open(src, encoding='utf-8'))
    assert P['kind'] == 'loop'
    xz, ll = frame(*P['o'])
    R = P['r']; X, Z, W = R['x'], R['z'], R['w']; n = len(X)
    assert abs(X[0] - X[-1]) < 1e-6 and abs(Z[0] - Z[-1]) < 1e-6, 'not closed'
    assert len(W) == n - 1
    cum = [0.0]
    for i in range(1, n): cum.append(cum[-1] + math.hypot(X[i] - X[i - 1], Z[i] - Z[i - 1]))
    L = cum[-1]
    # the start: where the real line crosses the course (a line), or the course's nearest place to a point
    if mode == '--line':
        ax, az, bx, bz = map(float, arg.split(','))
        ex, ez = bx - ax, bz - az; el = math.hypot(ex, ez); ux, uz = ex / el, ez / el
        ax, az, bx, bz = ax - ux * 5, az - uz * 5, bx + ux * 5, bz + uz * 5  # 5 m past either end
        hits = []
        for k in range(n - 1):
            px, pz, qx, qz = X[k], Z[k], X[k + 1], Z[k + 1]
            dx, dz = qx - px, qz - pz; fx, fz = bx - ax, bz - az
            den = dx * fz - dz * fx
            if abs(den) < 1e-12: continue
            t = ((ax - px) * fz - (az - pz) * fx) / den; u = ((ax - px) * dz - (az - pz) * dx) / den
            if 0 <= t <= 1 and 0 <= u <= 1: hits.append((k, t, u))
        assert len(hits) == 1, ('crossings', hits)
        k, t, u = hits[0]; off = 0.0
    else:
        la, lo = map(float, arg.split(',')); tx, tz = xz(la, lo); best = None
        for k in range(n - 1):
            px, pz, qx, qz = X[k], Z[k], X[k + 1], Z[k + 1]; dx, dz = qx - px, qz - pz; L2 = dx * dx + dz * dz or 1e-12
            t = max(0.0, min(1.0, ((tx - px) * dx + (tz - pz) * dz) / L2)); d = math.hypot(px + dx * t - tx, pz + dz * t - tz)
            if best is None or d < best[2]: best = (k, t, d)
        k, t, off = best
        assert off < 3.0, ('the point is %.1f m off the course' % off)
    seg = cum[k + 1] - cum[k]; s0 = cum[k] + t * seg
    snap = float(sys.argv[sys.argv.index('--snap') + 1]) if '--snap' in sys.argv else 0.05
    if t * seg <= snap: v = k
    elif (1 - t) * seg <= snap: v = k + 1
    else: v = None
    if v is not None and v == n - 1: v = 0
    if v is not None:
        s0 = cum[v]
        NX = X[v:n - 1] + X[0:v] + [X[v]]; NZ = Z[v:n - 1] + Z[0:v] + [Z[v]]
        NW = W[v:n - 1] + W[0:v]
        vmap = lambda i: (i - v) % (n - 1)
        Sx, Sz = X[v], Z[v]
    else:
        Sx = round(X[k] + (X[k + 1] - X[k]) * t, 4); Sz = round(Z[k] + (Z[k + 1] - Z[k]) * t, 4)  # (on the segment: no bend at the start, see rwCenter)
        NX = [Sx] + X[k + 1:n - 1] + X[0:k + 1] + [Sx]; NZ = [Sz] + Z[k + 1:n - 1] + Z[0:k + 1] + [Sz]
        NW = [W[k]] + W[k + 1:n - 1] + W[0:k] + [W[k]]
        vmap = lambda i: (i - k) if i > k and i < n - 1 else (i % (n - 1)) + (n - 1 - k)
    assert len(NW) == len(NX) - 1
    NL = sum(math.hypot(NX[i] - NX[i - 1], NZ[i] - NZ[i - 1]) for i in range(1, len(NX)))
    # heights and cross-fall: the same places, counted from the new start
    def rot(a, d):
        m = len(a); last = (m - 1) * d
        def at(s):
            s %= L; f = s / d; j = int(f)
            if j + 1 < m: p, q, w = a[j], a[j + 1], f - j
            else:
                p, q = a[m - 1], a[0]; gap = L - last; w = (s - last) / gap if gap > 1e-9 else 0.0
            if p != p: return q
            if q != q: return p
            return p + (q - p) * w
        return [at(s0 + j * d) for j in range(m)]
    prof = f32(P['prof']); xs = f32(P['xs'])
    nprof = rot(prof, P.get('pds') or 2); nxs = rot(xs, P.get('xd') or 4)
    # side roads: the same vertex, renumbered
    jn = []
    for j in P['jn']:
        j = dict(j); j['at'] = vmap(j['at']); jn.append(j)
    # waypoints: the real start first, then the rest in the order the lap comes to them
    S_ll = ll(Sx, Sz)
    def s_of(la, lo):
        tx, tz = xz(la, lo); best = None
        for i in range(n - 1):
            px, pz, qx, qz = X[i], Z[i], X[i + 1], Z[i + 1]; dx, dz = qx - px, qz - pz; L2 = dx * dx + dz * dz or 1e-12
            tt = max(0.0, min(1.0, ((tx - px) * dx + (tz - pz) * dz) / L2)); d = math.hypot(px + dx * tt - tx, pz + dz * tt - tz)
            if best is None or d < best[0]: best = (d, cum[i] + tt * math.sqrt(L2))
        return best[1]
    rest = []
    for p in P['wp']:
        ds = (s_of(p[0], p[1]) - s0) % L
        if ds < 20 or ds > L - 20: continue
        rest.append((ds, p))
    rest.sort()
    wp = [[round(S_ll[0], 7), round(S_ll[1], 7)]] + [p for _, p in rest]
    old = dict(start=ll(X[0], Z[0]), code=P.get('code'))
    P['r'] = dict(R, x=NX, z=NZ, w=NW, a=0, b=len(NX) - 1)
    P['jn'] = jn; P['prof'] = f32o(nprof); P['xs'] = f32o(nxs); P['wp'] = wp
    P['code'] = code_of(P['kind'], P.get('laps') or 1, wp)
    with open(dst, 'w', encoding='utf-8') as f: json.dump(P, f, ensure_ascii=False, separators=(',', ':'))
    print('%s: start moved %.1f m along the lap (%.1f m in a straight line), from %.7f,%.7f to %.7f,%.7f; %s; course %.1f m (was %.1f); %d points (was %d); wp %d (was %d); code %s -> %s; %.2f m off the target' % (
        src.split('/')[-1], s0, hav(old['start'], S_ll), old['start'][0], old['start'][1], S_ll[0], S_ll[1], 'at a vertex' if v is not None else 'a point inserted', NL, L, len(NX), n, len(wp), len(P['wp']) if False else len(rest) + 1, old['code'], P['code'], off))
main()
