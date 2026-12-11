# Round 88: PLATEAU's bridge parts (tools/plateau88_parts.py) matched to the Shuto network's roads
# (work/r87/world/shuto_net.json): each pier under a road's deck (its road, point and the deck's height over its top),
# each noise barrier on a road's parapet (by road, side and run of points, its height over the road), each enclosure's
# roof over a road (its outline and its height over the road). -> work/r88/plateau/w88parts.json (the page's
# real/w88parts.json, gzipped)
import json, math, sys, collections
N = json.load(open('work/r87/world/shuto_net.json')); PT = json.load(open('work/r88/plateau/parts.json'))
def dd(A, q):
    o = []; p = 0
    for v in A: p += v; o.append(p / q)
    return o
def unrle(A, n, q):
    o = []
    for j in range(0, len(A) - 1, 2): o += [A[j] / q] * A[j + 1]
    return (o + [o[-1]] * n)[:n] if o else [0] * n
W = []
for i, w in enumerate(N['ways']):
    X, Z, Y, G = dd(w['x'], 100), dd(w['z'], 100), dd(w['y'], 100), dd(w['g'], 10); n = len(X)
    W.append({'i': i, 'x': X, 'z': Z, 'y': Y, 'g': G, 'el': unrle(w['el'], n, 100), 'er': unrle(w['er'], n, 100), 'br': w['br'], 'tu': w['tu'], 'n': n, 'f': w['f']})
CELL = 20.0; grid = collections.defaultdict(list)
for R in W:
    for k in range(R['n'] - 1):
        x0, x1 = sorted((R['x'][k], R['x'][k + 1])); z0, z1 = sorted((R['z'][k], R['z'][k + 1])); r = max(R['el'][k], R['er'][k]) + 6
        for a in range(int(math.floor((x0 - r) / CELL)), int(math.floor((x1 + r) / CELL)) + 1):
            for b in range(int(math.floor((z0 - r) / CELL)), int(math.floor((z1 + r) / CELL)) + 1): grid[(a, b)].append((R['i'], k))
def near(x, z):
    out = []; seen = set()
    for e in grid.get((int(math.floor(x / CELL)), int(math.floor(z / CELL))), []):
        if e in seen: continue
        seen.add(e); R = W[e[0]]; k = e[1]; ax, az = R['x'][k], R['z'][k]; ex, ez = R['x'][k + 1] - ax, R['z'][k + 1] - az; L2 = ex * ex + ez * ez
        if L2 < 1e-6: continue
        t = max(0, min(1, ((x - ax) * ex + (z - az) * ez) / L2)); L = math.sqrt(L2); lat = ((x - ax) * ez - (z - az) * ex) / L * -1  # (left of the way positive: x east, z south)
        along = ((x - ax) * ex + (z - az) * ez) / L
        el = R['el'][k] + (R['el'][k + 1] - R['el'][k]) * t; er = R['er'][k] + (R['er'][k + 1] - R['er'][k]) * t; y = R['y'][k] + (R['y'][k + 1] - R['y'][k]) * t
        out.append((R, k, t, lat, el, er, y, along, L))
    return out
# (the lateral's sign: the network's left - its el side - is (cos h, -sin h) for heading h = atan2(ex, ez); a point's
# lateral is ((x - ax) * cos h - (z - az) * sin h), which is ((x - ax) * ez - (z - az) * ex) / L)
def latOf(R, k, x, z):
    ax, az = R['x'][k], R['z'][k]; ex, ez = R['x'][k + 1] - ax, R['z'][k + 1] - az; L = math.hypot(ex, ez) or 1e-9
    return ((x - ax) * ez - (z - az) * ex) / L
piers = []; st = collections.Counter()
for p in PT['piers']:
    x, z, a, b, h, g, top, rnd = p; best = None
    for R, k, t, _, el, er, y, along, L in near(x, z):
        if along < -2 or along > L + 2: continue
        lat = latOf(R, k, x, z)
        if lat > el + 4 or -lat > er + 4: continue
        dy = y - top  # (the deck's top over the pier's)
        if dy < 0.4 or dy > 6.5: continue
        if not R['br']: continue
        sc = abs(dy - 2.3) + abs(lat) * 0.05
        if best is None or sc < best[0]: best = (sc, R['i'], k, dy)
    if best is None: st['unmatched'] += 1; continue
    st['matched'] += 1; piers.append([round(x, 2), round(z, 2), round(a, 2), round(b, 2), round(h, 3), round(g, 2), round(top, 2), rnd, best[1], best[2]])
# noise barriers: each wall on a road's parapet line (within 2.2 m of its edge, its foot within 1.6 m of the road's
# height there), by road, side and point; then runs along each road and side, small gaps closed
bar = collections.defaultdict(dict)  # (way, side) -> {k: height}
for x0, z0, x1, z1, y0, y1 in PT['walls']:
    L = math.hypot(x1 - x0, z1 - z0); m = max(1, int(L // 2))
    for q in range(m + 1):
        x = x0 + (x1 - x0) * q / m; z = z0 + (z1 - z0) * q / m; best = None
        for R, k, t, _, el, er, y, along, Ls in near(x, z):
            if along < -1 or along > Ls + 1: continue
            lat = latOf(R, k, x, z); sd = 1 if lat > 0 else -1; e = el if sd > 0 else er
            off = abs(abs(lat) - e - 0.3)
            if off > 2.2 or abs(y0 - y) > 1.6: continue
            if best is None or off < best[0]: best = (off, R['i'], k if t < 0.5 else k + 1, sd, y)
        if best is None: st['wallMiss'] += 1; continue
        hgt = min(10.0, y1 - best[4])
        if hgt < 1.8: continue
        D = bar[(best[1], best[3])]; D[best[2]] = max(D.get(best[2], 0), hgt); st['wallPts'] += 1
barriers = []
for (wi, sd), D in bar.items():
    R = W[wi]; ks = sorted(D); s = [0.0]
    for k in range(1, R['n']): s.append(s[-1] + math.hypot(R['x'][k] - R['x'][k - 1], R['z'][k] - R['z'][k - 1]))
    run = None
    for k in ks:
        if run and s[k] - s[run[1]] <= 12: run[1] = k; run[2].append(D[k]); continue
        if run and s[run[1]] - s[run[0]] >= 8: barriers.append([wi, sd, run[0], run[1], round(sorted(run[2])[len(run[2]) // 2], 1)])
        run = [k, k, [D[k]]]
    if run and s[run[1]] - s[run[0]] >= 8: barriers.append([wi, sd, run[0], run[1], round(sorted(run[2])[len(run[2]) // 2], 1)])
st['barrierRuns'] = len(barriers); st['barrierKm'] = round(sum(sum(math.hypot(W[b[0]]['x'][k + 1] - W[b[0]]['x'][k], W[b[0]]['z'][k + 1] - W[b[0]]['z'][k]) for k in range(b[2], b[3])) for b in barriers) / 1000, 1)
# enclosure roofs: the road under each (its height there), the roof's height over it
roofs = []
for P in PT['roofs']:
    cx = sum(p[0] for p in P) / len(P); cz = sum(p[1] for p in P) / len(P); zr = min(p[2] for p in P); best = None
    for R, k, t, _, el, er, y, along, L in near(cx, cz):
        dy = zr - y
        if dy < 3.5 or dy > 11: continue
        lat = latOf(R, k, cx, cz)
        if lat > el + 6 or -lat > er + 6: continue
        if best is None or dy < best[0]: best = (dy, R['i'], k, y)
    if best is None: st['roofMiss'] += 1; continue
    roofs.append([best[1], best[2], [[round(p[0], 2), round(p[1], 2), round(p[2] - best[3], 2)] for p in P]])
st['roofs'] = len(roofs)
json.dump({'v': 1, 'src': 'PLATEAU bridge models (MLIT, CC BY 4.0), cached work/r84/plateau/gml', 'piers': piers, 'barriers': barriers, 'roofs': roofs}, open('work/r88/plateau/w88parts.json', 'w'), separators=(',', ':'))
print(dict(st), 'piers', len(piers))
if len(sys.argv) > 1 and sys.argv[1] == 'dbg':
    import random; random.seed(1); S = random.sample(PT['piers'], 25)
    for p in S:
        x, z, a, b, h, g, top, rnd = p; best = None
        for R, k, t, _, el, er, y, along, L in near(x, z):
            lat = latOf(R, k, x, z); d = max(0, abs(lat) - (el if lat > 0 else er))
            if best is None or d < best[0]: best = (round(d, 1), R['i'], k, round(y, 1), R['br'], round(lat, 1))
        print('pier', round(x), round(z), 'g', g, 'top', top, 'size', a, b, '-> nearest', best)
if len(sys.argv) > 1 and sys.argv[1] == 'dbgw':
    import random; random.seed(2); S = random.sample(PT['walls'], 4000); H = collections.Counter(); HY = collections.Counter()
    for x0, z0, x1, z1, y0, y1 in S:
        x, z = (x0 + x1) / 2, (z0 + z1) / 2; best = None
        for R, k, t, _, el, er, y, along, L in near(x, z):
            lat = latOf(R, k, x, z); e = el if lat > 0 else er; off = abs(lat) - e
            if best is None or abs(off) < abs(best[0]): best = (off, y0 - y, R['br'])
        if best is None: H['none'] += 1; continue
        H[int(math.floor(best[0]))] += 1
        if abs(best[0]) < 3: HY[int(math.floor(best[1]))] += 1
    print('lateral offset from edge (m):', sorted(H.items(), key=lambda kv: (isinstance(kv[0], str), kv[0]))[:40])
    print('foot height minus road (m), near edges:', sorted(HY.items()))
if len(sys.argv) > 1 and sys.argv[1] == 'dbgw2':
    HT = collections.Counter(); n = 0
    for x0, z0, x1, z1, y0, y1 in PT['walls']:
        x, z = (x0 + x1) / 2, (z0 + z1) / 2; best = None
        for R, k, t, _, el, er, y, along, L in near(x, z):
            lat = latOf(R, k, x, z); e = el if lat > 0 else er; off = abs(lat) - e
            if abs(off) < 2.0 and (best is None or abs(off) < abs(best[0])): best = (off, y0 - y, y1 - y)
        if best is None: continue
        n += 1; HT[(int(math.floor(best[1])), int(math.floor(best[2])))] += 1
    print(n, 'walls by an edge; (foot, top) over the road, the commonest:', HT.most_common(30))
