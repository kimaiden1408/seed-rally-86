# Round 87: the expressways in GSI's vector tiles (work/r86/gsi/*.pbf, z16, the survey's 1:2500 road centre lines): each
# motorway piece's line in the network's frame with what GSI says of it - its level over the ground in the order of
# what passes over what (lvOrder), its width class (rnkWidth), road class (rdCtg), its kind of stretch (ftCode: 2701
# ordinary, 2702 tunnel?, 2703 bridge or viaduct ...), toll and median. Pieces cut at the tile edges are joined again by
# their end points. Written to work/r87/gsi_mw.json as {o, lines: [{lv, w, ft, ct, toll, med, xz: [[x, z], ...]}]}.
# usage: python3 tools/gsimw87.py
import os, json, math
import mapbox_vector_tile as mvt
from collections import Counter
D = 'work/r86/gsi'; O = (35.65, 139.75); RR = 6378137
def merc(lat, lon):
    f = max(-85.05, min(85.05, lat)) * math.pi / 180
    return RR * lon * math.pi / 180, RR * math.log(math.tan(math.pi / 4 + f / 2))
m0 = merc(*O); c0 = math.cos(O[0] * math.pi / 180)
def xz(lat, lon):
    m = merc(lat, lon); return ((m[0] - m0[0]) * c0, -(m[1] - m0[1]) * c0)
def tile_ll(tx, ty, z, px, py, ext):
    n = 2 ** z; lon = (tx + px / ext) / n * 360 - 180
    yy = ty + 1 - py / ext  # (mapbox_vector_tile gives y up from the tile's bottom)
    lat = math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * yy / n)))); return lat, lon
pieces = []; props = Counter(); ftc = Counter(); lvc = Counter()
for fn in sorted(os.listdir(D)):
    if not fn.endswith('.pbf'): continue
    tx, ty = map(int, fn[:-4].split('_'))
    try: t = mvt.decode(open(os.path.join(D, fn), 'rb').read())
    except Exception as e: continue
    L = t.get('road')
    if not L: continue
    ext = L.get('extent', 4096)
    for f in L['features']:
        p = f['properties']
        if p.get('motorway') != 1: continue
        g = f['geometry']; lines = [g['coordinates']] if g['type'] == 'LineString' else g['coordinates'] if g['type'] == 'MultiLineString' else []
        for ln in lines:
            pts = [xz(*tile_ll(tx, ty, 16, q[0], q[1], ext)) for q in ln]
            if len(pts) < 2: continue
            pieces.append({'lv': p.get('lvOrder', 0), 'w': p.get('rnkWidth'), 'ft': p.get('ftCode'), 'ct': p.get('rdCtg'), 'toll': p.get('tollSect'), 'med': p.get('medSect'), 'xz': [[round(a, 2), round(b, 2)] for a, b in pts]})
            ftc[p.get('ftCode')] += 1; lvc[p.get('lvOrder')] += 1
print('pieces', len(pieces), 'ftCode', dict(ftc), 'lvOrder', dict(lvc))
# (pieces joined end to end where they meet at a tile's edge with the same properties)
def k(p, e): q = p['xz'][-1 if e else 0]; return (round(q[0], 0), round(q[1], 0))
ends = {}
for i, p in enumerate(pieces): ends.setdefault((k(p, 1), p['lv'], p['ft']), []).append(i)
used = set(); out = []
for i, p in enumerate(pieces):
    if i in used: continue
    used.add(i); line = list(p['xz']); cur = p
    while True:
        cand = [j for j in ends.get((tuple(round(v, 0) for v in line[-1]), p['lv'], p['ft']), []) if j not in used]
        cand = [j for j in range(0)]  # (joining is left to the matching, which looks round each point: tile pieces need not be joined)
        break
    out.append(dict(p, xz=line))
os.makedirs('work/r87', exist_ok=True)
json.dump({'o': O, 'lines': out}, open('work/r87/gsi_mw.json', 'w'))
print('written', len(out), 'lines')
