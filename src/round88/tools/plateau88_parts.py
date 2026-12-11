# Round 88: the parts of PLATEAU's bridge models (the cached city archives' udx/brid files, work/r84/plateau/gml - see
# plateau86_decks.py) that the Shuto network's drawing takes from them: each pier's footprint (a GroundSurface the
# bridge stands on: its oriented rectangle, its foot's height, the underside over it), and the walls standing on a deck
# (a WallSurface whose foot is at a floor's height and which rises 1.8 m or more over it: a noise barrier or an
# enclosure's wall) with the roofs over a deck (an enclosure's). Heights are the model's own (JGD2011, orthometric, as the
# network's). Positions in the network's frame (Web Mercator times cos 35.65, from 35.65 N 139.75 E).
# usage: python3 tools/plateau88_parts.py   -> work/r88/plateau/parts.json
import re, os, json, math, glob, sys, time
from shapely.geometry import Polygon
R = 6378137.0; D2R = math.pi / 180; O = (35.65, 139.75); C0 = math.cos(O[0] * D2R)
def merc(la, lo): return R * lo * D2R, R * math.log(math.tan(math.pi / 4 + la * D2R / 2))
M0 = merc(*O)
def xz(la, lo): m = merc(la, lo); return ((m[0] - M0[0]) * C0, -(m[1] - M0[1]) * C0)
SURF = ['GroundSurface', 'OuterCeilingSurface', 'OuterFloorSurface', 'WallSurface', 'RoofSurface']
out = {'piers': [], 'walls': [], 'roofs': [], 'floors': 0, 'files': 0}
t0 = time.time()
for fn in sorted(glob.glob('work/r84/plateau/gml/*.gml')):
    s = open(fn, encoding='utf-8', errors='replace').read(); out['files'] += 1
    polys = {}
    for m in re.finditer(r'<gml:Polygon gml:id="([^"]+)">(.*?)</gml:Polygon>', s, re.S):
        pl = re.search(r'<gml:posList>([^<]+)</gml:posList>', m.group(2))
        if not pl: continue
        v = list(map(float, pl.group(1).split())); P = []
        for i in range(0, len(v) - 2, 3): x, z = xz(v[i], v[i + 1]); P.append((x, z, v[i + 2]))
        polys[m.group(1)] = P
    for bm in re.finditer(r'<brid:Bridge gml:id="([^"]+)">(.*?)</brid:Bridge>', s, re.S):
        body = bm.group(2); S = {k: [] for k in SURF}
        for k in SURF:
            for sm in re.finditer(r'<brid:%s[^>]*>(.*?)</brid:%s>' % (k, k), body, re.S):
                for pid in re.findall(r'gml:Polygon gml:id="([^"]+)"', sm.group(1)):
                    P = polys.get(pid)
                    if P and len(P) >= 4: S[k].append(P)
        floors = []  # (shapely polygon, min z, max z, the ring)
        for P in S['OuterFloorSurface']:
            try:
                pg = Polygon([(p[0], p[1]) for p in P])
                if pg.area < 2: continue
                floors.append((pg.buffer(0.3), min(p[2] for p in P), max(p[2] for p in P), P))
            except Exception: pass
        out['floors'] += len(floors)
        ceil = []
        for P in S['OuterCeilingSurface']:
            try:
                pg = Polygon([(p[0], p[1]) for p in P])
                if pg.area >= 1: ceil.append((pg.buffer(0.5), min(p[2] for p in P), P))
            except Exception: pass
        # piers: a ground surface 1.5 to 400 m2, compact, with a ceiling or a floor 3 m or more over it
        for P in S['GroundSurface']:
            try: pg = Polygon([(p[0], p[1]) for p in P])
            except Exception: continue
            if not pg.is_valid: pg = pg.buffer(0)
            if pg.area < 1.5 or pg.area > 400: continue
            g = min(p[2] for p in P); c = pg.centroid; top = None
            for cp, cz, _ in ceil:
                if cz > g + 3 and cp.contains(c) and (top is None or cz < top): top = cz
            if top is None:
                for fp, fz, fz2, _ in floors:
                    if fz > g + 3 and fp.contains(c) and (top is None or fz - 1.5 < top): top = fz - 1.5
            if top is None: continue
            r = pg.minimum_rotated_rectangle; X = list(r.exterior.coords)[:4]
            e1 = (X[1][0] - X[0][0], X[1][1] - X[0][1]); e2 = (X[2][0] - X[1][0], X[2][1] - X[1][1]); a = math.hypot(*e1); b = math.hypot(*e2)
            if a < b: a, b, e1 = b, a, e2
            if a / max(b, 0.3) > 14: continue
            h = math.atan2(e1[0], e1[1])  # (the long side's heading)
            rnd = pg.area / max(1e-6, a * b) < 0.86 and a / max(b, 0.3) < 1.35  # (a round column: its outline fills less of its box)
            out['piers'].append([round(c.x, 2), round(c.y, 2), round(a, 2), round(b, 2), round(h, 3), round(g, 2), round(top, 2), 1 if rnd else 0])
        # walls standing on a deck: vertical, their foot within 1.2 m of a floor's height there, 1.8 m or more tall
        for P in S['WallSurface']:
            zs = [p[2] for p in P]; z0, z1 = min(zs), max(zs)
            if z1 - z0 < 1.8: continue
            xs = [p[0] for p in P]; ys = [p[1] for p in P]
            if max(max(xs) - min(xs), max(ys) - min(ys)) > 60: continue
            # (its horizontal run: the two points furthest apart)
            best = None
            for i in range(len(P)):
                for j in range(i + 1, len(P)):
                    d = math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1])
                    if best is None or d > best[0]: best = (d, i, j)
            if not best or best[0] < 0.3: continue
            mx, mz = (P[best[1]][0] + P[best[2]][0]) / 2, (P[best[1]][1] + P[best[2]][1]) / 2
            from shapely.geometry import Point
            pt = Point(mx, mz); fl = None
            for fp, fz, fz2, _ in floors:
                if fp.distance(pt) < 1.5 and z0 > fz - 1.2 and z0 < fz2 + 1.2: fl = max(fl or -1e9, fz2)
            if fl is None: continue
            out['walls'].append([round(P[best[1]][0], 2), round(P[best[1]][1], 2), round(P[best[2]][0], 2), round(P[best[2]][1], 2), round(z0, 2), round(z1, 2)])
        for P in S['RoofSurface']:
            try: pg = Polygon([(p[0], p[1]) for p in P])
            except Exception: continue
            if pg.area < 4: continue
            zr = min(p[2] for p in P); over = [f for f in floors if f[0].intersects(pg) and zr > f[2] + 3.5 and zr < f[2] + 12]
            if not over: continue
            out['roofs'].append([[round(p[0], 2), round(p[1], 2), round(p[2], 2)] for p in P])
    if out['files'] % 20 == 0: print(out['files'], 'files', len(out['piers']), 'piers', len(out['walls']), 'walls', len(out['roofs']), 'roofs', round(time.time() - t0), 's', flush=True)
json.dump(out, open('work/r88/plateau/parts.json', 'w'))
print('done', out['files'], 'files', out['floors'], 'floors', len(out['piers']), 'piers', len(out['walls']), 'walls', len(out['roofs']), 'roofs', round(time.time() - t0), 's')
