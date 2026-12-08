# Round 79: a layout's waypoints from the map's ways it runs along, in order: the start point, then each way's middle
# (and its two quarter points when it is longer than 600 m). usage: python3 tools/wp79.py venue "lat,lon" id[,id...]
import sys, json, math
venue, start, ids = sys.argv[1], sys.argv[2], [int(x) for x in sys.argv[3].split(',')]
d = json.load(open('work/r79/ways/%s.json' % venue)); W = {e['id']: e for e in d['elements']}
def L(g): return sum(math.hypot((b['lon'] - a['lon']) * 111320 * math.cos(math.radians(a['lat'])), (b['lat'] - a['lat']) * 110540) for a, b in zip(g, g[1:]))
def at(g, f):
    tot = L(g); want = tot * f; s = 0
    for a, b in zip(g, g[1:]):
        l = math.hypot((b['lon'] - a['lon']) * 111320 * math.cos(math.radians(a['lat'])), (b['lat'] - a['lat']) * 110540)
        if s + l >= want and l > 0: t = (want - s) / l; return (a['lat'] + (b['lat'] - a['lat']) * t, a['lon'] + (b['lon'] - a['lon']) * t)
        s += l
    return (g[-1]['lat'], g[-1]['lon'])
pts = [tuple(map(float, start.split(',')))]; tot = 0
for i in ids:
    g = W[i]['geometry']; l = L(g); tot += l
    for f in ([0.25, 0.5, 0.75] if l > 600 else [0.5]): pts.append(at(g, f))
print(';'.join('%.7f,%.7f' % p for p in pts)); print('ways %.0f m, %d waypoints' % (tot, len(pts)), file=sys.stderr)
