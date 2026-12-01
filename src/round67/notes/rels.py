import sys; sys.path.insert(0, "/home/claude/sr86/notes/r67")
import time
from ovp import overpass
C = {'fuji': (35.3714,138.9271), 'tsukuba': (36.1503,139.9200), 'monza': (45.6156,9.2811), 'silverstone': (52.0733,-1.0147),
 'bathurst': (-33.4469,149.5571), 'laguna': (36.5843,-121.7535), 'imola': (44.3439,11.7167), 'brands': (51.3569,0.2631),
 'zandvoort': (52.3888,4.5409), 'lydden': (51.1782,1.1988), 'loheac': (47.864,-1.8935), 'holjes': (60.917,12.554), 'montalegre': (41.846,-7.757), 'hell': (63.406,10.919)}
for k in sys.argv[1:] or C:
    la, lo = C[k]
    J = overpass(f'[out:json][timeout:90];(way[highway=raceway](around:2500,{la},{lo});way[highway](around:300,{la},{lo}););rel(bw)[type~"circuit|route"];out tags;')
    print('==', k)
    for e in J['elements'][:8]:
        t = e.get('tags', {}); print('   rel', e['id'], {x: t[x] for x in ('type', 'name', 'name:en', 'route', 'sport', 'distance', 'length') if x in t})
    time.sleep(1)
