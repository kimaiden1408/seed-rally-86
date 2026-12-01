import sys; sys.path.insert(0, "/home/claude/sr86/notes/r67")
import time
from ovp import overpass
C = {'mettet': (50.3036,4.6436), 'estering': (53.4590,9.6830), 'riga': (56.9616,24.2386), 'troisrivieres': (46.3654,-72.5560), 'kouvola': (60.8573,26.7357), 'nysum': (56.27,9.95), 'lanken_hell': (63.4060,10.9190), 'kerlabo': (47.17,-2.64), 'dreux': (48.73,1.38), 'essay': (48.53,0.25), 'lessay': (49.22,-1.53)}
for k, (la, lo) in C.items():
    try:
        J = overpass(f'[out:json][timeout:60];(node[raceway~"start|finish"](around:2500,{la},{lo});node["name"~"start|finish|départ|arrivée|Ziel",i](around:2500,{la},{lo}););out tags;')
    except Exception as e: print(k, 'FAIL'); continue
    print(k, [(e['id'], e.get('lat'), e.get('lon'), e.get('tags')) for e in J['elements']][:4]); time.sleep(1)
