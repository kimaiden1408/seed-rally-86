# Round 84: the measured decks of the bridges along a course, from PLATEAU's bridge models (each city's CityGML archive,
# its udx/brid files read by HTTP range - see zipr84.py and plateau84.py): every bridge's outer floor surfaces (the
# deck's top, where the traffic runs), sampled every ~4 m inside each polygon, kept within the corridor round the course's
# laid line. Heights are the model's own (JGD2011, Tokyo Peil). Kept in work/r84/obs/<name>.json as [[lat, lon, h], ...].
# Round 86: the same over the whole Shuto network (work/r86/net/shuto.json, its ways resampled every 10 m), kept within 40 m
# of any of them: work/r86/obs_shuto.json. usage: python3 tools/plateau86_decks.py
import sys, os, json, math, re
sys.path.insert(0, os.path.dirname(__file__)); import zipr84
name = 'shuto'; cor = 40.0
NET = json.load(open('work/r86/net/shuto.json')); line = []
for w in NET['ways']:
    G = w['g']
    for (a, b), (c, d) in zip(G, G[1:]):
        L = math.hypot((c - a) * 110540, (d - b) * 111320 * math.cos(math.radians(a))); m = max(1, int(L // 10))
        for q in range(m): line.append((a + (c - a) * q / m, b + (d - b) * q / m))
    line.append(tuple(G[-1]))
idx = json.load(open('work/r84/plateau/index.json'))
lat0 = line[0][0]; KX = 111320 * math.cos(math.radians(lat0)); KZ = 110540
def mesh(la, lo):
    p = int(la * 1.5); u = int(lo - 100); la1 = la - p / 1.5; lo1 = lo - 100 - u
    q = int(la1 / (5 / 60)); v = int(lo1 / (7.5 / 60)); la2 = la1 - q * 5 / 60; lo2 = lo1 - v * 7.5 / 60
    r = int(la2 / (30 / 3600)); w = int(lo2 / (45 / 3600)); return '%02d%02d%d%d%d%d' % (p, u, q, v, r, w)
need = set()
for la, lo in line[::3]:
    for dla in (-cor, 0, cor):
        for dlo in (-cor, 0, cor): need.add(mesh(la + dla / KZ, lo + dlo / KX))
# a coarse grid of the line, to keep only points within the corridor
G = {}
for k, (la, lo) in enumerate(line): G.setdefault((int((lo - line[0][1]) * KX // 50), int((la - lat0) * KZ // 50)), []).append((la, lo))
def near(la, lo):
    cx, cz = int((lo - line[0][1]) * KX // 50), int((la - lat0) * KZ // 50); r = int(cor // 50) + 1
    for i in range(cx - r, cx + r + 1):
        for j in range(cz - r, cz + r + 1):
            for a, b in G.get((i, j), []):
                if math.hypot((lo - b) * KX, (la - a) * KZ) < cor: return True
    return False
cache = 'work/r84/plateau/gml'; os.makedirs(cache, exist_ok=True); pts = []; files = 0
for code, ent in idx.items():
    if not ent.get('url'): continue
    for (member, csz, usz) in ent['brid']:
        m = re.search(r'/(\d{8})_brid', member)
        if not m or m.group(1) not in need: continue
        fn = os.path.join(cache, '%s_%s.gml' % (code, m.group(1)))
        if not os.path.exists(fn):
            D = zipr84.directory(ent['url']); e = next(e for e in D if e[0] == member); open(fn, 'wb').write(zipr84.get(ent['url'], e))
        s = open(fn, encoding='utf-8').read(); files += 1
        polys = {}
        for pm in re.finditer(r'<gml:Polygon gml:id="([^"]+)">(.*?)</gml:Polygon>', s, re.S):
            pl = re.search(r'<gml:posList>([^<]+)</gml:posList>', pm.group(2))
            if pl: v = list(map(float, pl.group(1).split())); polys[pm.group(1)] = [(v[k], v[k + 1], v[k + 2]) for k in range(0, len(v) - 2, 3)]
        for fm in re.finditer(r'<brid:OuterFloorSurface[^>]*>(.*?)</brid:OuterFloorSurface>', s, re.S):
            for pid in re.findall(r'gml:id="(poly[^"]+)"', fm.group(1)):
                P = polys.get(pid)
                if not P or len(P) < 3: continue
                # the polygon's plane, and points inside it every ~4 m (its vertices too)
                la0, lo0 = P[0][0], P[0][1]; xy = [((p[1] - lo0) * KX, (p[0] - la0) * KZ, p[2]) for p in P]
                xs = [q[0] for q in xy]; zs = [q[1] for q in xy]
                if max(xs) - min(xs) > 400 or max(zs) - min(zs) > 400: continue
                # fit h = a x + b z + c by least squares over the ring
                n = len(xy); sx = sum(q[0] for q in xy); sz = sum(q[1] for q in xy); sh = sum(q[2] for q in xy); sxx = sum(q[0] * q[0] for q in xy); szz = sum(q[1] * q[1] for q in xy); sxz = sum(q[0] * q[1] for q in xy); sxh = sum(q[0] * q[2] for q in xy); szh = sum(q[1] * q[2] for q in xy)
                A = [[sxx, sxz, sx], [sxz, szz, sz], [sx, sz, n]]; B = [sxh, szh, sh]
                det = lambda M: M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0])
                D0 = det(A)
                if abs(D0) < 1e-9: plane = lambda x, z: sh / n
                else:
                    cof = []
                    for col in range(3):
                        M = [row[:] for row in A]
                        for r_ in range(3): M[r_][col] = B[r_]
                        cof.append(det(M) / D0)
                    plane = (lambda a, b, c: (lambda x, z: a * x + b * z + c))(*cof)
                def inside(x, z):
                    c = False; j = n - 1
                    for i in range(n):
                        xi, zi, xj, zj = xy[i][0], xy[i][1], xy[j][0], xy[j][1]
                        if (zi > z) != (zj > z) and x < (xj - xi) * (z - zi) / ((zj - zi) or 1e-12) + xi: c = not c
                        j = i
                    return c
                cand = [(q[0], q[1]) for q in xy]
                gx = min(xs);
                while gx <= max(xs):
                    gz = min(zs)
                    while gz <= max(zs):
                        if inside(gx, gz): cand.append((gx, gz))
                        gz += 4.0
                    gx += 4.0
                for x, z in cand:
                    la, lo = la0 + z / KZ, lo0 + x / KX
                    if near(la, lo): pts.append([round(la, 7), round(lo, 7), round(plane(x, z), 2)])
os.makedirs('work/r84/obs', exist_ok=True)
# one point per 1.5 m cell and height band (the top of stacked decks kept apart)
seen = set(); out = []
for la, lo, h in pts:
    k = (round((lo - line[0][1]) * KX / 1.5), round((la - lat0) * KZ / 1.5), round(h / 3))
    if k not in seen: seen.add(k); out.append([la, lo, h])
json.dump(out, open('work/r86/obs_shuto.json', 'w'))
print(name, 'tiles', len(need), 'files read', files, 'deck points', len(out))
