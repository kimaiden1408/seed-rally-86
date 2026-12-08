# Round 79: a circuit's start and finish nodes on the map (raceway=start / finish / start-finish ...), kept in
# work/r79/ways/<name>_sf.json. usage: python3 tools/rw79_sf.py name lat lon [radius_km]
import sys, json, math, time, urllib.request, urllib.parse, os
name, lat, lon = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]); rk = float(sys.argv[4]) if len(sys.argv) > 4 else 1.8
dlat = rk / 110.54; dlon = rk / (111.32 * math.cos(math.radians(lat)))
q = '[out:json][timeout:90];node(%f,%f,%f,%f)[raceway];out;' % (lat - dlat, lon - dlon, lat + dlat, lon + dlon)
fn = 'work/r79/ways/%s_sf.json' % name
if not os.path.exists(fn):
    for attempt in range(6):
        try:
            req = urllib.request.Request('https://maps.mail.ru/osm/tools/overpass/api/interpreter', data=urllib.parse.urlencode({'data': q}).encode(), headers={'user-agent': 'SeedRally86-test/79 (game development)'})
            d = json.loads(urllib.request.urlopen(req, timeout=150).read()); json.dump(d, open(fn, 'w')); break
        except Exception as e: print('retry', attempt, str(e)[:80], file=sys.stderr); time.sleep(10 + 10 * attempt)
d = json.load(open(fn))
for e in d['elements']: print('  node %d (%.7f,%.7f) %s' % (e['id'], e['lat'], e['lon'], e.get('tags')))
