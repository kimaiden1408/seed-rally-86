import sys; sys.path.insert(0, "/home/claude/sr86/notes/r67")
import json, math
from ovp import overpass
def dist(a, b):
    c = math.cos(math.radians((a[0]+b[0])/2)); return math.hypot((b[1]-a[1])*c*111320, (b[0]-a[0])*110574)
def rel(rid):
    J = overpass(f'[out:json][timeout:90];rel({rid});out body;way(r);out tags geom;')
    R = [e for e in J['elements'] if e['type'] == 'relation'][0]
    W = {e['id']: e for e in J['elements'] if e['type'] == 'way'}
    return R, W
if __name__ == '__main__':
    R, W = rel(int(sys.argv[1]))
    print(R.get('tags'))
    tot = 0
    for m in R['members']:
        if m['type'] != 'way': print('  ', m['type'], m['ref'], m.get('role')); continue
        w = W.get(m['ref']);
        if not w: print('  missing', m['ref']); continue
        g = [(p['lat'], p['lon']) for p in w['geometry']]; l = sum(dist(a, b) for a, b in zip(g, g[1:])); tot += l
        t = w.get('tags', {})
        print('  ', m['ref'], repr(m.get('role')), round(l), t.get('name', ''), t.get('highway'), t.get('surface', ''), t.get('oneway', ''), t.get('width', ''))
    print('total', round(tot))
