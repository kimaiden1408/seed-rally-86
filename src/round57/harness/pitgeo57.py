# Round 57: across each pit lane, every 20 m: how far the track's middle, barriers and buildings are on either side
# python3 -I harness/pitgeo57.py <area> <way ids comma>
import json, sys, math, os, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
area, ids = sys.argv[1], [int(v) for v in sys.argv[2].split(',')]
d = json.load(open(f'work/r57/osm/{area}.json'))
E = [e for e in d['elements'] if e['type'] == 'way' and 'geometry' in e]
lat0 = sum(p['lat'] for e in E for p in e['geometry'] if p) / sum(1 for e in E for p in e['geometry'] if p)
c = math.cos(lat0 * math.pi / 180)
xy = lambda p: ((p['lon']) * 111320 * c, -(p['lat']) * 110574)
PIT = re.compile(r'pit|boxen|stands|피트|ピット', re.I)
def segs(e): g = [xy(p) for p in e['geometry'] if p]; return list(zip(g, g[1:]))
track = [s for e in E if e['tags'].get('highway') == 'raceway' and not PIT.search(e['tags'].get('name', '') + e['tags'].get('raceway', '')) for s in segs(e)]
bars = [(e['tags']['barrier'], s) for e in E if 'barrier' in e['tags'] for s in segs(e)]
blds = [(e['tags'].get('building'), e['tags'].get('name') or e['tags'].get('description') or '', s) for e in E if 'building' in e['tags'] for s in segs(e)]
def ray(o, dvec, S, maxd=60):
    best = None
    for item in S:
        (a, b) = item[-1] if isinstance(item, tuple) and len(item) and isinstance(item[-1], tuple) and isinstance(item[-1][0], tuple) else item
        ex, ez = b[0] - a[0], b[1] - a[1]; den = dvec[0] * ez - dvec[1] * ex
        if abs(den) < 1e-9: continue
        t = ((a[0] - o[0]) * ez - (a[1] - o[1]) * ex) / den; u = ((a[0] - o[0]) * dvec[1] - (a[1] - o[1]) * dvec[0]) / den
        if 0 < t < maxd and 0 <= u <= 1 and (best is None or t < best[0]): best = (t, item)
    return best
for wid in ids:
    W = next(e for e in E if e['id'] == wid); g = [xy(p) for p in W['geometry'] if p]
    cum = [0]
    for a, b in zip(g, g[1:]): cum.append(cum[-1] + math.dist(a, b))
    print(f'== {wid} {W["tags"].get("name")} length {cum[-1]:.0f} m')
    s = 5
    while s < cum[-1]:
        k = max(i for i in range(len(cum) - 1) if cum[i] <= s); t = (s - cum[k]) / max(1e-9, cum[k + 1] - cum[k])
        a, b = g[k], g[k + 1]; o = (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t); L = math.dist(a, b); fx, fz = (b[0] - a[0]) / L, (b[1] - a[1]) / L
        out = []
        for side, dv in (('L', (fz, -fx)), ('R', (-fz, fx))):
            tr = ray(o, dv, track); br = ray(o, dv, [(k_, s_) for k_, s_ in bars]); bl = ray(o, dv, [(k_, n_, s_) for k_, n_, s_ in blds])
            out.append(f"{side}: track {tr[0]:.1f}" if tr else f"{side}: track -")
            out[-1] += f" bar {br[1][0]}@{br[0]:.1f}" if br else ""
            out[-1] += f" bld {bl[1][0]}:{bl[1][1][:16]}@{bl[0]:.1f}" if bl else ""
        print(f'  s {s:5.0f}  ' + ' | '.join(out))
        s += 20
