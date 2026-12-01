# ways by name in a box: their ids, highway, surface, length, end points
import sys; sys.path.insert(0, "/home/claude/sr86/notes/r67")
import json, math
from ovp import overpass
def dist(a, b):
    c = math.cos(math.radians((a[0]+b[0])/2)); return math.hypot((b[1]-a[1])*c*111320, (b[0]-a[0])*110574)
bbox, rx = sys.argv[1], sys.argv[2]
J = overpass(f'[out:json][timeout:90];way[highway]["name"~"{rx}",i]({bbox});out tags geom;')
by = {}
for el in J['elements']:
    t = el.get('tags', {}); g = [(p['lat'], p['lon']) for p in el['geometry']]; L = sum(dist(a, b) for a, b in zip(g, g[1:]))
    n = t.get('name'); by.setdefault(n, []).append((el['id'], t.get('highway'), t.get('surface', ''), round(L), g[0], g[-1]))
for n, ws in by.items():
    tot = sum(w[3] for w in ws)
    print(n, len(ws), 'ways', tot, 'm', sorted(set((w[1], w[2]) for w in ws)))
    if '-v' in sys.argv:
        for w in ws: print('    ', w[0], w[1], w[2], w[3], '%.5f,%.5f' % w[4], '%.5f,%.5f' % w[5])
