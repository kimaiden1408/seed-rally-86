import sys; sys.path.insert(0, "/home/claude/sr86/notes/r67")
import time
from ovp import overpass
N = {'silverstone': [13036050130, 13036050131], 'bathurst': [3890232203, 4438410439], 'imola': [1872449434, 5106325593, 5167232891],
     'brands': [1825805766, 9356855486], 'zandvoort': [12148116709, 12148116710], 'monaco': [4937755860], 'nring': [344795876, 370477491, 3099078401],
     'spa': [1404684961], 'lydden': [2426000180], 'loheac': [7364083784, 7364083785], 'interlagos': [13826424125, 13826424126], 'redbull': [13826152421, 13826152422]}
for k, ids in N.items():
    J = overpass(f'[out:json][timeout:60];node(id:{",".join(map(str, ids))})->.n;foreach.n->.x(.x out ids;way(bn.x);out tags;);')
    cur = None
    print('==', k)
    for e in J['elements']:
        if e['type'] == 'node': cur = e['id']; print('  node', cur)
        else:
            t = e.get('tags', {}); print('     on way', e['id'], {x: t[x] for x in ('highway', 'name', 'raceway', 'surface', 'oneway', 'width') if x in t})
    time.sleep(1)
