# Round 79: a circuit's raceway ways on the map (Overpass, the mail.ru mirror the harness uses), each with its tags and
# length, kept in work/r79/ways/<name>.json; printed as a table. usage: python3 tools/rw79_ways.py name lat lon [radius_km]
import sys, json, math, time, urllib.request, urllib.parse, os
name, lat, lon = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]); rk = float(sys.argv[4]) if len(sys.argv) > 4 else 1.8
dlat = rk / 110.54; dlon = rk / (111.32 * math.cos(math.radians(lat)))
q = '[out:json][timeout:90];way(%f,%f,%f,%f)[highway=raceway];out tags geom;' % (lat - dlat, lon - dlon, lat + dlat, lon + dlon)
os.makedirs('work/r79/ways', exist_ok=True); fn = 'work/r79/ways/%s.json' % name
if not os.path.exists(fn):
    for attempt in range(6):
        try:
            req = urllib.request.Request('https://maps.mail.ru/osm/tools/overpass/api/interpreter', data=urllib.parse.urlencode({'data': q}).encode(), headers={'user-agent': 'SeedRally86-test/79 (game development)'})
            txt = urllib.request.urlopen(req, timeout=150).read(); d = json.loads(txt); json.dump(d, open(fn, 'w')); break
        except Exception as e:
            print('retry', attempt, str(e)[:80], file=sys.stderr); time.sleep(10 + 10 * attempt)
d = json.load(open(fn))
def L(g): return sum(math.hypot((b['lon'] - a['lon']) * 111320 * math.cos(math.radians(a['lat'])), (b['lat'] - a['lat']) * 110540) for a, b in zip(g, g[1:]))
rows = []
for e in d['elements']:
    t = e.get('tags', {}); g = e.get('geometry', [])
    rows.append((e['id'], L(g), t.get('name', ''), {k: v for k, v in t.items() if k in ('access', 'service', 'raceway', 'area', 'historic', 'surface', 'bridge', 'tunnel', 'oneway', 'motor_vehicle', 'note', 'description', 'disused', 'motorcycle', 'width')}, g[0], g[-1]))
tot = sum(r[1] for r in rows)
print('%s: %d raceway ways, %.1f km' % (name, len(rows), tot / 1000))
for r in sorted(rows, key=lambda r: (r[2], -r[1])):
    print('  %11d %6.0f m %-34s %s  (%.5f,%.5f)->(%.5f,%.5f)' % (r[0], r[1], r[2][:34], r[3], r[4]['lat'], r[4]['lon'], r[5]['lat'], r[5]['lon']))
