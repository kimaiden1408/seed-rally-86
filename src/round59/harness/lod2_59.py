# Round 59 (harness/lod2_59.py): the survey's 3D buildings (LoD2) for the Ring's three courses - every building within
# the course's corridor (330 m of its line, as the game keeps the map's) as surveyed: its walls and roof faces, its use
# (the cadastre's building function) and roof type, storeys and height. From the Rhineland-Palatinate survey's open data
# (c) GeoBasis-DE / LVermGeoRP 2026, dl-de/by-2-0, www.lvermgeo.rlp.de [Daten bearbeitet]: the CityGML tiles
# LoD2_32_<E>_<N>_2_RP.gml in work/r59/lod2 (ETRS89 / UTM 32N, heights DHHN2016).
# Writes work/r59/l2/<pack>.json: a list of buildings, each
#   id   the survey's id;   f  its function (the cadastre's code: 31001_1000 -> 1000; a structure 51009_1610 -> 51610)
#   rt   roof type (1000 flat, 2100 shed, 3100 gable, 3200 hip, 3300 half-hip, 3400 mansard, 3500 pyramid, 3600 cone,
#        3700 dome, 3800 sawtooth, 3900 barrel, 4000 tower roof, 5000 mixed, 9999 other);  st storeys;  h height (m)
#   c    its middle [x, z] in the pack's frame (m, to 0.1);  a  its ground area (m2)
#   g    its ground outline, [x, z, x, z, ...] in decimetres from c (its largest; g2 its other parts', where it has more)
#   w, r its wall and roof faces: each [x, y, z, x, y, z, ...] in decimetres from c, y from its lowest ground
# python3 -I harness/lod2_59.py nordschleife n24h gp   (from /home/claude/sr86)
import sys, os, json, math, glob
import xml.etree.ElementTree as ET
sys.path.insert(0, '/home/claude/sr86/harness')
from geo57 import Frame
from utm58 import inv

NS = {'bldg': 'http://www.opengis.net/citygml/building/1.0', 'gml': 'http://www.opengis.net/gml', 'core': 'http://www.opengis.net/citygml/1.0'}
B, G = '{%s}' % NS['bldg'], '{%s}' % NS['gml']
SRC, OUT, COR = 'work/r59/lod2', 'work/r59/l2', 330 + 40

def rings(el):
    # (the exterior rings of every polygon under el: lists of (E, N, H))
    out = []
    for pl in el.iter(G + 'posList'):
        # (only exterior rings: an interior ring's posList sits under gml:interior)
        v = [float(t) for t in pl.text.split()]
        out.append([(v[k], v[k + 1], v[k + 2]) for k in range(0, len(v) - 2, 3)])
    return out

def exterior_rings(surf):
    out = []
    for poly in surf.iter(G + 'Polygon'):
        ex = poly.find(G + 'exterior')
        if ex is None: continue
        for pl in ex.iter(G + 'posList'):
            v = [float(t) for t in pl.text.split()]
            out.append([(v[k], v[k + 1], v[k + 2]) for k in range(0, len(v) - 2, 3)])
    return out

def unit_of(bel):
    # (a building's attributes and faces, its parts' with it)
    def attr(e, tag):
        x = e.find(B + tag)
        return x.text.strip() if x is not None and x.text else None
    f, rt, st, mh = attr(bel, 'function'), attr(bel, 'roofType'), attr(bel, 'storeysAboveGround'), attr(bel, 'measuredHeight')
    faces = {'W': [], 'R': [], 'G': []}
    def take(e):
        for bb in e.findall(B + 'boundedBy'):
            for child in bb:
                tag = child.tag.split('}')[1]
                k = {'WallSurface': 'W', 'RoofSurface': 'R', 'GroundSurface': 'G'}.get(tag)
                if k: faces[k].extend(exterior_rings(child))
    take(bel)
    hs = [float(mh)] if mh else []; sts = [int(st)] if st and st.isdigit() else []
    for cp in bel.findall(B + 'consistsOfBuildingPart'):
        for part in cp.findall(B + 'BuildingPart'):
            take(part)
            f = f or attr(part, 'function'); rt = rt or attr(part, 'roofType')
            x = attr(part, 'measuredHeight'); y = attr(part, 'storeysAboveGround')
            if x: hs.append(float(x))
            if y and y.isdigit(): sts.append(int(y))
    return f, rt, (max(sts) if sts else 0), (max(hs) if hs else 0.0), faces

def fcode(f):
    if not f: return 0
    a, _, b = f.partition('_')
    try: return int(b) + (50000 if a == '51009' else 0)
    except ValueError: return 0

def seg_dist_grid(RX, RZ):
    cell = 100.0; grid = {}
    for k in range(len(RX) - 1):
        x0, z0, x1, z1 = RX[k], RZ[k], RX[k + 1], RZ[k + 1]
        for gx in range(int(math.floor(min(x0, x1) / cell)) - 4, int(math.floor(max(x0, x1) / cell)) + 5):
            for gz in range(int(math.floor(min(z0, z1) / cell)) - 4, int(math.floor(max(z0, z1) / cell)) + 5):
                grid.setdefault((gx, gz), []).append(k)
    def near(x, z):
        best = 1e18
        for k in grid.get((int(math.floor(x / cell)), int(math.floor(z / cell))), []):
            ax, az, ex, ez = RX[k], RZ[k], RX[k + 1] - RX[k], RZ[k + 1] - RZ[k]; L2 = ex * ex + ez * ez or 1e-9
            t = max(0.0, min(1.0, ((x - ax) * ex + (z - az) * ez) / L2)); best = min(best, (ax + ex * t - x) ** 2 + (az + ez * t - z) ** 2)
        return math.sqrt(best)
    return near

def area2(P):
    return 0.5 * abs(sum(P[k][0] * P[(k + 1) % len(P)][1] - P[(k + 1) % len(P)][0] * P[k][1] for k in range(len(P))))

def face_area(R):
    # (a 3D polygon's area: half the length of the sum of its corners' cross products)
    sx = sy = sz = 0.0; n = len(R)
    for k in range(n):
        a, b = R[k], R[(k + 1) % n]
        sx += a[1] * b[2] - a[2] * b[1]; sy += a[2] * b[0] - a[0] * b[2]; sz += a[0] * b[1] - a[1] * b[0]
    return 0.5 * math.sqrt(sx * sx + sy * sy + sz * sz)

def main(names):
    os.makedirs(OUT, exist_ok=True)
    packs = {}
    for nm in names:
        K = json.load(open('work/site58/real/%s.json' % nm))
        packs[nm] = {'F': Frame(*K['o']), 'near': seg_dist_grid(K['r']['x'], K['r']['z']), 'out': [], 'seen': set()}
    for fn in sorted(glob.glob(os.path.join(SRC, 'LoD2_32_*_2_RP.gml'))):
        n0 = {nm: len(P['out']) for nm, P in packs.items()}
        for ev, el in ET.iterparse(fn, events=('end',)):
            if el.tag != B + 'Building': continue
            f, rt, st, mh, faces = unit_of(el); bid = el.get('{%s}id' % NS['gml'])
            el.clear()
            allp = [p for k in 'WRG' for R in faces[k] for p in R]
            if not allp or not faces['W'] and not faces['R']: continue
            gpts = [p for R in faces['G'] for p in R] or allp
            y0 = min(p[2] for p in gpts)
            E = sum(p[0] for p in gpts) / len(gpts); N = sum(p[1] for p in gpts) / len(gpts)
            la, lo = inv(E, N)
            for nm, P in packs.items():
                if bid in P['seen']: continue
                cx, cz = P['F'].xz(la, lo)
                if P['near'](cx, cz) > COR: continue
                # (each corner into the pack's frame: by the frame's scale at the building, as a small step from its middle)
                lb, lob = inv(E + 1.0, N); x1, z1 = P['F'].xz(lb, lob); lc, loc = inv(E, N + 1.0); x2, z2 = P['F'].xz(lc, loc)
                ax, az, bx, bz = x1 - cx, z1 - cz, x2 - cx, z2 - cz   # (how one metre east and one north lie in the frame)
                cxr, czr = round(cx, 1), round(cz, 1)
                def conv(R, keep3=True):
                    o = []
                    for (e, n, h) in R:
                        de, dn = e - E, n - N; x = cx + de * ax + dn * bx - cxr; z = cz + de * az + dn * bz - czr
                        q = [round(x * 10), round((h - y0) * 10), round(z * 10)] if keep3 else [round(x * 10), round(z * 10)]
                        if not o or o[-len(q):] != q: o.extend(q)
                    d = 3 if keep3 else 2
                    if len(o) >= 2 * d and o[:d] == o[-d:]: o = o[:-d]
                    return o
                w = [conv(R) for R in faces['W'] if face_area(R) >= 0.3]; r = [conv(R) for R in faces['R'] if face_area(R) >= 0.3]
                w = [q for q in w if len(q) >= 9]; r = [q for q in r if len(q) >= 9]
                gr = max(faces['G'], key=lambda R: area2([(p[0], p[1]) for p in R])) if faces['G'] else None
                g = conv(gr, False) if gr else []
                g2 = [conv(R, False) for R in faces['G'] if R is not gr and area2([(p[0], p[1]) for p in R]) >= 2.0]   # (its other parts' ground rings)
                g2 = [q for q in g2 if len(q) >= 6]
                A = area2([(p[0], p[1]) for p in gr]) if gr else 0.0
                P['out'].append({'id': bid, 'f': fcode(f), 'rt': int(rt) if rt and rt.isdigit() else 0, 'st': st, 'h': round(mh, 1), 'c': [cxr, czr], 'a': round(A + sum(area2([(p[0], p[1]) for p in R]) for R in faces['G'] if R is not gr)), 'g': g, **({'g2': g2} if g2 else {}), 'w': w, 'r': r})
                P['seen'].add(bid)
        print(os.path.basename(fn), ' '.join('%s+%d' % (nm, len(P['out']) - n0[nm]) for nm, P in packs.items()), flush=True)
    for nm, P in packs.items():
        s = json.dumps(P['out'], separators=(',', ':'))
        open(os.path.join(OUT, nm + '.json'), 'w').write(s)
        nw = sum(len(b['w']) for b in P['out']); nr = sum(len(b['r']) for b in P['out'])
        print(nm, len(P['out']), 'buildings', nw, 'walls', nr, 'roof faces', '%.2f MB' % (len(s) / 1e6))

if __name__ == '__main__':
    main(sys.argv[1:] or ['nordschleife', 'n24h', 'gp'])
