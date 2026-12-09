# Round 85: a highway course's service and parking areas (work/r85/sapa/<name>.json, from tools/sapa85.py) added to its
# pack as 'sapa': [{k: 'S' (services) | 'P' (rest area), nm, en, x: [...], z: [...]} - an area's outline, or a point],
# those within 400 m of the course's line that are what they say (not a car park or a park's smoking corner the map
# tags so). usage: python3 tools/sapa85_add.py NAME SRC_PACK OUT_PACK
import sys, json, gzip, math, re
name, src, dst = sys.argv[1], sys.argv[2], sys.argv[3]
raw = open(src, 'rb').read(); gz = raw[:2] == b'\x1f\x8b'; d = json.loads(gzip.decompress(raw) if gz else raw)
R, D2R = 6378137, math.pi / 180; lat0, lon0 = d['o']; c = math.cos(lat0 * D2R)
merc = lambda la, lo: (R * lo * D2R, R * math.log(math.tan(math.pi / 4 + max(-85.05, min(85.05, la)) * D2R / 2)))
m0 = merc(lat0, lon0)
def xz(la, lo): m = merc(la, lo); return ((m[0] - m0[0]) * c, -(m[1] - m0[1]) * c)
RX, RZ = d['r']['x'], d['r']['z']
def dcourse(x, z): return min(math.hypot(x - RX[k], z - RZ[k]) for k in range(0, len(RX), 2))
JUNK = re.compile(r'コインパーキング|ユアーズ|Smoking|green belt|Park(?!platz)|Autohof|Total |Tankstelle', re.I)
out = []
for e in json.load(open('work/r85/sapa/%s.json' % name))['elements']:
    t = e.get('tags', {}); nm = t.get('name') or ''; en = t.get('name:en') or ''
    if JUNK.search(nm) or JUNK.search(en): continue
    if e['type'] == 'node':
        if not nm: continue
        x, z = xz(e['lat'], e['lon']); X, Z = [round(x, 1)], [round(z, 1)]
    elif e['type'] == 'way' and e.get('geometry'):
        P = [xz(g['lat'], g['lon']) for g in e['geometry']]; X = [round(p[0], 1) for p in P]; Z = [round(p[1], 1) for p in P]
    elif e['type'] == 'relation':
        outer = [m for m in e.get('members', []) if m.get('role') == 'outer' and m.get('geometry')]
        if not outer: continue
        P = [xz(g['lat'], g['lon']) for g in outer[0]['geometry']]; X = [round(p[0], 1) for p in P]; Z = [round(p[1], 1) for p in P]
    else: continue
    cx, cz = sum(X) / len(X), sum(Z) / len(Z); dc = min(dcourse(x, z) for x, z in zip(X[::max(1, len(X) // 12)], Z[::max(1, len(Z) // 12)]))
    if dc > 400: continue
    out.append({'k': 'S' if t.get('highway') == 'services' else 'P', 'nm': nm, 'en': en, 'x': X, 'z': Z, 'dc': round(dc)})
d['sapa'] = [{k: v for k, v in o.items() if k != 'dc'} for o in out]
txt = json.dumps(d, ensure_ascii=False, separators=(',', ':')).encode('utf8')
open(dst, 'wb').write(gzip.compress(txt, 9) if gz else txt)
print(name, len(out), [(o['k'], o['nm'] or '-', o['dc']) for o in out])
