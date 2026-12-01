import sys; sys.path.insert(0, "/home/claude/sr86/notes/r67")
import time, math
from ovp import overpass
C = {'suzuka': (34.8431,136.5410), 'fuji': (35.3714,138.9271), 'tsukuba': (36.1503,139.9200), 'monza': (45.6156,9.2811), 'laguna': (36.5843,-121.7535),
 'holjes': (60.917,12.554), 'montalegre': (41.846,-7.757), 'hell': (63.406,10.919), 'spa': (50.4372,5.9714), 'inje': (38.0035,128.2905)}
def L(g): return sum(math.hypot((b['lon']-a['lon'])*math.cos(math.radians(a['lat']))*111320,(b['lat']-a['lat'])*110574) for a,b in zip(g,g[1:]))
for k in sys.argv[1:] or C:
    la, lo = C[k]
    J = overpass(f'[out:json][timeout:90];way[highway=raceway](around:3000,{la},{lo});out tags geom;')
    pits = [e for e in J['elements'] if ('pit' in (e.get('tags',{}).get('raceway','')+e.get('tags',{}).get('name','')).lower() or 'ピット' in e.get('tags',{}).get('name','') or '피트' in e.get('tags',{}).get('name','') or 'box' in e.get('tags',{}).get('name','').lower())]
    print('==', k, 'raceways', len(J['elements']), 'pits', len(pits))
    for e in pits[:6]:
        g = e['geometry']; m = g[len(g)//2]; print('   pit', e['id'], round(L(g)), 'mid %.6f,%.6f' % (m['lat'], m['lon']), e.get('tags',{}).get('name',''), e.get('tags',{}).get('raceway',''))
    names = {}
    for e in J['elements']:
        n = e.get('tags', {}).get('name')
        if n: names[n] = names.get(n, 0) + round(L(e['geometry']))
    print('   named:', list(names.items())[:15])
    time.sleep(1)
