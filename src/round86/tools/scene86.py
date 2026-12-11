# Round 86: the land along the whole Shuto network, from GSI's vector map tiles (experimental_bvmap z16, cached in
# work/r86/gsi by tools/gsivt86_fetch.py): every building with its kind and a height for it, every street at ground
# level (its width), the railways on the ground and on viaducts, the water - in squares of 800 m of the network's frame
# (the frame of work/r86/world/shuto_net.json), each square one file: work/r86/world/scene/s_A_B.json, an index of them
# in work/r86/world/scene/index.json. Coordinates in decimetres from the square's corner, each ring or line delta-coded.
# Heights (GSI gives a building's kind, not its height): an ordinary building (普通建物) 6-10 m; a sturdy one (堅ろう建物:
# reinforced concrete or steel) taller the nearer the city's middle and the bigger it is, 9 m to some 45 m in the
# wards; a high-rise (高層建物) 60-180 m; a shed open at the sides 3.5 m. usage: python3 tools/scene86.py
import json, math, os, glob, hashlib, collections
import mapbox_vector_tile as mvt
SRC = 'work/r86/gsi'; OUT = 'work/r86/world/scene'; os.makedirs(OUT, exist_ok=True)
NET = json.load(open('work/r86/world/shuto_net.json')); O = NET['o']; TS = 800
R = 6378137.0; D2R = math.pi / 180
def merc(la, lo): return R * lo * D2R, R * math.log(math.tan(math.pi / 4 + la * D2R / 2))
M0 = merc(*O); C0 = math.cos(O[0] * D2R)
def xz(la, lo): m = merc(la, lo); return (m[0] - M0[0]) * C0, -(m[1] - M0[1]) * C0
TOKYO = xz(35.6812, 139.7671)
def tile_ll(tx, ty, px, py, z=16):
    n = 2 ** z; fx = tx + px / 4096.0; fy = ty + (4096.0 - py) / 4096.0  # (mapbox_vector_tile gives y up: flip)
    lo = fx / n * 360 - 180; la = math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * fy / n)))); return la, lo
def rnd(*k): h = hashlib.md5(('|'.join(map(str, k))).encode()).digest(); return h[0] / 255.0
def area(r): return abs(sum(r[i][0] * r[(i + 1) % len(r)][1] - r[(i + 1) % len(r)][0] * r[i][1] for i in range(len(r)))) / 2
def dp(pts, eps):
    if len(pts) < 3: return pts
    a, b = pts[0], pts[-1]; dx, dz = b[0] - a[0], b[1] - a[1]; L = math.hypot(dx, dz) or 1e-9; best, bi = -1, 0
    for i in range(1, len(pts) - 1):
        d = abs((pts[i][0] - a[0]) * dz - (pts[i][1] - a[1]) * dx) / L
        if d > best: best, bi = d, i
    if best <= eps: return [a, b]
    return dp(pts[:bi + 1], eps)[:-1] + dp(pts[bi:], eps)
def simp_ring(r, eps):
    if len(r) < 4: return r
    # (split at the point farthest from the first, simplify both halves)
    far = max(range(len(r)), key=lambda i: (r[i][0] - r[0][0]) ** 2 + (r[i][1] - r[0][1]) ** 2)
    a = dp(r[:far + 1], eps); b = dp(r[far:] + [r[0]], eps); return a[:-1] + b[:-1]
def height(kind, cx, cz, ar):
    d = math.hypot(cx - TOKYO[0], cz - TOKYO[1]) / 1000; urban = max(0.25, min(1.0, 1 - d / 25)); u = rnd('h', round(cx, 1), round(cz, 1))
    if kind in (3111, 3112): return 3.5
    if kind == 3101: return 6 + 4 * u
    if kind == 3103: return 60 + 120 * u * urban
    big = min(1.0, ar / 1500.0); return 9 + (36 * urban ** 1.5) * (0.35 * u ** 1.3 + 0.65 * big * u) + 6 * big * urban
tiles = collections.defaultdict(lambda: {'b': [], 'r': [], 'l': [], 'w': []}); seenB = set(); stats = collections.Counter()
def put_line(kind, coords, extra):
    pts = [xz(*c) for c in coords]
    if len(pts) < 2: return
    # (a line split among the squares its stretches' middles lie in)
    cur, key = [pts[0]], None
    for a, b in zip(pts, pts[1:]):
        k2 = (int(math.floor((a[0] + b[0]) / 2 / TS)), int(math.floor((a[1] + b[1]) / 2 / TS)))
        if key is not None and k2 != key: tiles[key][kind].append((extra, cur)); cur = [a]
        key = k2; cur.append(b)
    if key is not None and len(cur) > 1: tiles[key][kind].append((extra, cur))
files = sorted(glob.glob(os.path.join(SRC, '*.pbf')))
for fi, f in enumerate(files):
    b = open(f, 'rb').read()
    if not b: continue
    tx, ty = map(int, os.path.basename(f)[:-4].split('_')); d = mvt.decode(b)
    for ft in d.get('building', {}).get('features', []):
        g = ft['geometry']; kind = ft['properties'].get('ftCode', 3101)
        polys = [g['coordinates']] if g['type'] == 'Polygon' else g['coordinates'] if g['type'] == 'MultiPolygon' else []
        for poly in polys:
            ring = poly[0]
            if len(ring) < 4: continue
            cx = sum(p[0] for p in ring[:-1]) / (len(ring) - 1); cy = sum(p[1] for p in ring[:-1]) / (len(ring) - 1)
            if not (0 <= cx < 4096 and 0 <= cy < 4096): continue  # (kept by the tile its middle is in: the buffer's copy left)
            pts = [xz(*tile_ll(tx, ty, p[0], p[1])) for p in ring[:-1]]; ar = area(pts)
            if ar < 12 and kind != 3102: stats['tiny'] += 1; continue
            pts = simp_ring(pts, 0.5)
            if len(pts) < 3: continue
            mx = sum(p[0] for p in pts) / len(pts); mz = sum(p[1] for p in pts) / len(pts); key = (int(math.floor(mx / TS)), int(math.floor(mz / TS)))
            sig = (round(mx), round(mz), round(ar))
            if sig in seenB: continue
            seenB.add(sig); tiles[key]['b'].append((kind, height(kind, mx, mz, ar), pts)); stats['bld'] += 1
    for ft in d.get('road', {}).get('features', []):
        p = ft['properties']; c = p.get('ftCode', 0)
        if not (2700 <= c < 2800) or p.get('motorway', 0) == 1 or p.get('lvOrder', 0) != 0 or c == 2704: continue
        w = p.get('Width'); rw = {0: 2.5, 1: 4.5, 2: 8.0, 3: 15.0, 4: 22.0}.get(p.get('rnkWidth', 1), 5.0)
        try: w = float(w) if w not in (None, '', '0') else rw
        except Exception: w = rw
        w = max(2.5, min(40.0, w)); g = ft['geometry']
        lines = [g['coordinates']] if g['type'] == 'LineString' else g['coordinates'] if g['type'] == 'MultiLineString' else []
        for ln in lines:
            # (a line inside the tile and its buffer: kept only its stretches whose middle lies in the tile)
            keep = []; cur = []
            for a, bb in zip(ln, ln[1:]):
                mx, my = (a[0] + bb[0]) / 2, (a[1] + bb[1]) / 2
                if 0 <= mx < 4096 and 0 <= my < 4096:
                    if not cur: cur = [a]
                    cur.append(bb)
                elif cur: keep.append(cur); cur = []
            if cur: keep.append(cur)
            for seg in keep: put_line('r', [tile_ll(tx, ty, q[0], q[1]) for q in seg], round(w * 10)); stats['road'] += 1
    for ft in d.get('railway', {}).get('features', []):
        p = ft['properties']; c = p.get('ftCode', 0)
        if c not in (2801, 2803, 2821, 2841, 2843): continue
        el = 1 if c in (2803, 2843) else 0; g = ft['geometry']
        lines = [g['coordinates']] if g['type'] == 'LineString' else g['coordinates'] if g['type'] == 'MultiLineString' else []
        for ln in lines:
            keep = []; cur = []
            for a, bb in zip(ln, ln[1:]):
                mx, my = (a[0] + bb[0]) / 2, (a[1] + bb[1]) / 2
                if 0 <= mx < 4096 and 0 <= my < 4096:
                    if not cur: cur = [a]
                    cur.append(bb)
                elif cur: keep.append(cur); cur = []
            if cur: keep.append(cur)
            for seg in keep: put_line('l', [tile_ll(tx, ty, q[0], q[1]) for q in seg], el); stats['rail'] += 1
    for ft in d.get('waterarea', {}).get('features', []):
        g = ft['geometry']; polys = [g['coordinates']] if g['type'] == 'Polygon' else g['coordinates'] if g['type'] == 'MultiPolygon' else []
        for poly in polys:
            ring = poly[0]
            if len(ring) < 4: continue
            # (water clipped to the tile itself: its buffer's strip left to the next tile's)
            pts = [(min(4096, max(0, p[0])), min(4096, max(0, p[1]))) for p in ring[:-1]]
            pts = [xz(*tile_ll(tx, ty, p[0], p[1])) for p in pts]
            if area(pts) < 200: continue
            pts = simp_ring(pts, 1.0); mx = sum(p[0] for p in pts) / len(pts); mz = sum(p[1] for p in pts) / len(pts)
            tiles[(int(math.floor(mx / TS)), int(math.floor(mz / TS)))]['w'].append((0, pts)); stats['water'] += 1
    if fi % 200 == 0: print(fi, len(files), dict(stats), flush=True)
# ---- out ----
def enc(pts, x0, z0):
    o = []; px = pz = 0
    for x, z in pts: X = round((x - x0) * 10); Z = round((z - z0) * 10); o += [X - px, Z - pz]; px, pz = X, Z
    return o
index = []; tot = 0
for (a, bb), T in tiles.items():
    x0, z0 = a * TS, bb * TS
    o = {'a': a, 'b': bb, 'bld': [[k, round(h * 2), *enc(p, x0, z0)] for k, h, p in T['b']], 'rd': [[w, *enc(p, x0, z0)] for w, p in T['r']], 'rl': [[e, *enc(p, x0, z0)] for e, p in T['l']], 'wa': [enc(p, x0, z0) for _, p in T['w']]}
    s = json.dumps(o, separators=(',', ':')); open(os.path.join(OUT, 's_%d_%d.json' % (a, bb)), 'w').write(s); tot += len(s)
    index.append([a, bb, len(T['b']), len(s)])
json.dump({'ts': TS, 'o': O, 'tiles': index}, open(os.path.join(OUT, 'index.json'), 'w'))
print('squares', len(index), 'MB', round(tot / 1e6, 1), dict(stats))
