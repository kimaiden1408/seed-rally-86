# Round 85: a highway course's service and parking areas (SA, PA; Raststätte, Rastplatz, aire) from the map, fetched
# for the course's extent (Overpass, the mirror the harness uses) and kept in work/r85/sapa/<name>.json.
# usage: python3 tools/sapa85.py NAME   (reads the pack in work/dev85/real)
import sys, json, gzip, math, os, time, urllib.request, urllib.parse
name = sys.argv[1]; fn = 'work/dev85/real/%s.json' % name
raw = open(fn, 'rb').read(); d = json.loads(gzip.decompress(raw) if raw[:2] == b'\x1f\x8b' else raw)
R, D2R = 6378137, math.pi / 180
lat0, lon0 = d['o']; c = math.cos(lat0 * D2R)
merc = lambda la, lo: (R * lo * D2R, R * math.log(math.tan(math.pi / 4 + max(-85.05, min(85.05, la)) * D2R / 2)))
m0 = merc(lat0, lon0)
def ll(x, z): mx = x / c + m0[0]; my = -z / c + m0[1]; return ((2 * math.atan(math.exp(my / R)) - math.pi / 2) / D2R, mx / R / D2R)
# (the course's own ways' extent, 600 m round)
xs, zs = d['r']['x'], d['r']['z']
x0, x1, z0, z1 = min(xs) - 600, max(xs) + 600, min(zs) - 600, max(zs) + 600
(s_, w_), (n_, e_) = ll(x0, z1), ll(x1, z0)
bb = '%.5f,%.5f,%.5f,%.5f' % (s_, w_, n_, e_)
q = '[out:json][timeout:180];(nwr["highway"~"^(services|rest_area)$"](%s););out tags geom;' % bb
out = 'work/r85/sapa/%s.json' % name
if not os.path.exists(out):
    for attempt in range(6):
        try:
            req = urllib.request.Request('https://maps.mail.ru/osm/tools/overpass/api/interpreter', data=urllib.parse.urlencode({'data': q}).encode(), headers={'user-agent': 'SeedRally86-test/85 (game development)'})
            txt = urllib.request.urlopen(req, timeout=240).read(); r = json.loads(txt); json.dump(r, open(out, 'w')); break
        except Exception as e:
            print('retry', attempt, str(e)[:120], file=sys.stderr); time.sleep(10 + 10 * attempt)
r = json.load(open(out)); print(name, bb, len(r['elements']), 'elements', [ (e['type'], e['tags'].get('highway'), e['tags'].get('name')) for e in r['elements']][:12])
