# Round 58: the Nordschleife's T13 as measured (work/r58/t13_survey.json, from t13survey58.py) put into the real courses
# that pass it - the Nordschleife and the 24 Hours layout - in each pack's own frame (rwFrame's: Mercator scaled to true
# metres at the pack's origin): fix (the track's measured centre and width where the map's line is off), apr (the pit
# stop area: its outline, the far side its lane is bounded by, its painted lines, its surface's heights on a 2 m grid from
# the terrain model), stand (the building), obj (the fuel pad and pump, chargers, footbridge, toilet cabin), the wall at
# the back of its forecourt. Everything else in the pack is left as it was. Reads work/r57/packs, writes work/r58/packs.
# Run with python3 -I from /home/claude/sr86.
import json, sys, math, os
import numpy as np
from scipy.ndimage import map_coordinates
sys.path.insert(0, 'harness')
from geo57 import Frame
from utm58 import fwd
SRC, OUT = 'work/r57/packs', 'work/r58/packs'; os.makedirs(OUT, exist_ok=True)
S = json.load(open('work/r58/t13_survey.json')); Z = np.load('work/r58/t13_dgm.npz')
OE, ON = float(Z['OE']), float(Z['ON'])
# (the terrain model where it is the surface: not under a bridge's deck or at its abutments - the surface model more than
# 0.3 m over it there, within 2 m - nor on an embankment's slope (over 12 %); smoothed (1.5 m) over those cells alone)
from scipy.ndimage import gaussian_filter, binary_dilation
DG = np.load('work/r58/dgm_win.npy').astype(np.float64); DO = np.load('work/r58/dom_win.npy').astype(np.float64)
gy, gx = np.gradient(gaussian_filter(DG, 1.0))
ok = ~binary_dilation(np.abs(DO - DG) > 0.3, iterations=2) & (np.hypot(gx, gy) < 0.12)
# (a parked car or a sign on the stop area is not a bridge: cells it hides are filled from round them)
ok |= binary_dilation(ok, iterations=3) & (np.abs(DO - DG) < 2.5) & (np.hypot(gx, gy) < 0.12)
num = gaussian_filter(np.where(ok, DG, 0.0), 1.5); den = gaussian_filter(ok.astype(np.float64), 1.5)
G = np.where(den > 0.35, num / np.maximum(den, 1e-9), np.nan)
def dgm_ll(lat, lon):
    E, N = fwd(lat, lon); v = float(map_coordinates(G, [[ON - N], [E - OE]], order=1, mode='nearest')[0]); return v
r1 = lambda v: round(float(v), 2)
for name in ('nordschleife', 'n24h'):
    K = json.load(open(f'{SRC}/{name}.json')); F = Frame(*K['o']); y0 = K['y0']
    xz = lambda p: F.xz(p[0], p[1]); XZ = lambda L: [[r1(c) for c in xz(p)] for p in L]
    # the track's measured centre and width
    # (and its verges beyond the white lines' outer edges: vl on the left of the line's own way - its points' order - vr on
    # the right; where a barrier stands close by, as narrow as it leaves)
    K['fix'] = [{'x': [c[0] for c in XZ(f['ll'])], 'z': [c[1] for c in XZ(f['ll'])], 'w': f['w'], 'k': f['k'], 'y': [r1(v - y0) for v in f['y']], 'vl': f['vl'], 'vr': f['vr'], 'src': 't13'} for f in S['fix']]
    # the pit stop area
    apr = []
    for a in S['apr']:
        P = XZ(a['poly']); FAR = XZ(a['far'])
        xs = [p[0] for p in P]; zs = [p[1] for p in P]; c = 2.0
        x0 = math.floor(min(xs) / c) * c - 6; z0 = math.floor(min(zs) / c) * c - 6; nx = int((max(xs) + 6 - x0) / c) + 2; nz = int((max(zs) + 6 - z0) / c) + 2
        # (cells within 8 m of the outline or inside it; heights in cm over the pack's base level, -32768 none)
        PA = np.array(P); h = []
        def inside(x, z):
            n = len(P); s = False; j = n - 1
            for i in range(n):
                if (P[i][1] > z) != (P[j][1] > z) and x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]: s = not s
                j = i
            return s
        def near(x, z):
            d = PA - np.array([x, z]); return float(np.min(np.hypot(d[:, 0], d[:, 1]))) < 8
        for j in range(nz):
            for i in range(nx):
                x = x0 + i * c; z = z0 + j * c
                v = dgm_ll(*F.ll(x, z)) if (inside(x, z) or near(x, z)) else float('nan')
                h.append(int(round((v - y0) * 100)) if v == v else -32768)
        mk = [{'x': [p[0] for p in XZ(m['ll'])], 'z': [p[1] for p in XZ(m['ll'])], 'w': m['w'], **({'dash': m['dash']} if 'dash' in m else {})} for m in a['mk']]
        apr.append({'id': a['id'], 'name': a['name'], 'x': xs, 'z': zs, 'fx': [p[0] for p in FAR], 'fz': [p[1] for p in FAR], 'mk': mk, 'nf': a['nf'], 'g': {'x0': x0, 'z0': z0, 'c': c, 'nx': nx, 'nz': nz, 'h': h}})
    K['apr'] = apr
    # (its outline paved in the land's own cover too: where the lane laid over it does not reach - its corners - the land
    # is the stop area's surface, not grass)
    K['lc'] = [l for l in K['lc'] if l.get('src') != 't13'] + [{'k': 'paved', 'o': [[a['x'], a['z']]], 'in': [], 'src': 't13'} for a in apr]
    # the building
    K['stand'] = []
    for st in S['stand']:
        f = XZ(st['f']); b = XZ(st['b'])
        K['stand'].append({'fx': [f[0][0], f[1][0]], 'fz': [f[0][1], f[1][1]], 'bx': [b[0][0], b[1][0]], 'bz': [b[0][1], b[1][1]], 'yf': [r1(v - y0) for v in st['yf']], 'yb': [r1(v - y0) for v in st['yb']],
                           'gb': [r1(v - y0) for v in st['gb']], 'gf': [r1(v - y0) for v in st['gf']], 'vom': st['vom'], 'len': st['len'], 'dep': st['dep'], 'pv': st['pv'], 'name': st['name']})
    # what stands in it
    obj = []
    for o in S['obj']:
        q = {'k': o['k']}
        for key in ('a', 'b', 'c', 'f'):
            if key in o: q[key] = [r1(v) for v in xz(o[key])]
        if 'll' in o: P2 = XZ(o['ll']); q['x'] = [p[0] for p in P2]; q['z'] = [p[1] for p in P2]
        for key in ('w', 'n', 'h'):
            if key in o: q[key] = o[key]
        for key in ('y', 'yd', 'yt', 'ga', 'gb'):
            if key in o: q[key] = r1(o[key] - y0)
        obj.append(q)
    K['obj'] = obj
    # the wall at the back of the forecourt (the map's barrier=yes, as the survey measures it); the map's pit wall and the
    # guard rail by the pit entry lane where the survey has them (the pack's own lines - the map's - found by lying on the
    # map's way within 0.3 m, and their points replaced)
    K['bar'] = [e for e in K['bar'] if e.get('src') != 't13']
    OSM = {e['id']: e for e in json.load(open('work/r58/osm/t13_all.json'))['elements'] if e['type'] == 'way'}
    for b in S['bar']:
        P2 = XZ(b['ll'])
        if 'rep' not in b: K['bar'].append({'k': b['k'], 'x': [p[0] for p in P2], 'z': [p[1] for p in P2], 'h': b['h'], 'wt': b['wt'], 'src': 't13'}); continue
        g = np.array([xz((q['lat'], q['lon'])) for q in OSM[b['rep']]['geometry']]); hit = []
        for i, e in enumerate(K['bar']):
            if e.get('k') != b['k'] or len(e['x']) < 2: continue
            E2 = np.array([e['x'], e['z']]).T; d = np.min(np.hypot(E2[:, None, 0] - g[None, :, 0], E2[:, None, 1] - g[None, :, 1]), 1)
            if np.mean(d < 0.3) > 0.9: hit.append(i)
        assert len(hit) == 1, (name, b['rep'], hit)
        e = K['bar'][hit[0]]; e['x'] = [p[0] for p in P2]; e['z'] = [p[1] for p in P2]; e['src0'] = 't13'
        print(name, 'bar', hit[0], b['k'], 'the map way', b['rep'], 'replaced by the survey line (%d points, %.2f m beyond the white line)' % (len(P2), b['g']))
    K['svsrc'] = S['src']
    js = json.dumps(K, separators=(',', ':'), ensure_ascii=False)
    open(f'{OUT}/{name}.json', 'w', encoding='utf-8').write(js)
    a = K['apr'][0]; print(name, '%.2f MB' % (len(js) / 1e6), 'apron grid %dx%d (%d cells with heights)' % (a['g']['nx'], a['g']['nz'], sum(1 for v in a['g']['h'] if v != -32768)), 'fix points', len(K['fix'][0]['x']))
