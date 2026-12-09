# Round 84: the ways of a fetched region whose ref or name matches a pattern: id, highway, ref, name, length, the first and
# last points and the heading - to choose a course's via points.  usage: python3 tools/hw84_ways.py file regex [--hw re]
import sys, json, math, re, collections
f, pat = sys.argv[1], re.compile(sys.argv[2]); hwre = re.compile(sys.argv[sys.argv.index('--hw') + 1]) if '--hw' in sys.argv else None
E = [e for e in json.load(open('work/r84/ways/%s.json' % f))['elements'] if e.get('type') == 'way' and e.get('geometry')]
def L(g):
    s = 0
    for p, q in zip(g, g[1:]): s += math.hypot((q['lon'] - p['lon']) * 111320 * math.cos(math.radians(p['lat'])), (q['lat'] - p['lat']) * 110540)
    return s
def hd(p, q): return math.degrees(math.atan2((q['lon'] - p['lon']) * math.cos(math.radians(p['lat'])), q['lat'] - p['lat'])) % 360
tot = collections.Counter()
for e in E:
    t = e.get('tags', {}); s = ' '.join([t.get('ref', ''), t.get('name', ''), t.get('name:en', '')])
    if not pat.search(s) or (hwre and not hwre.search(t.get('highway', ''))): continue
    g = e['geometry']; l = L(g); tot[t.get('highway')] += l
    print('%11d %-13s %-6s %5.0fm (%.5f,%.5f)->(%.5f,%.5f) h%3.0f %s%s %s' % (e['id'], t.get('highway'), t.get('ref', ''), l, g[0]['lat'], g[0]['lon'], g[-1]['lat'], g[-1]['lon'], hd(g[0], g[-1]), 'br' if t.get('bridge') else '', 'tu' if t.get('tunnel') else '', (t.get('name:en') or t.get('name', ''))[:40]))
print(dict(tot))
