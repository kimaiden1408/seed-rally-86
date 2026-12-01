import sys; sys.path.insert(0, "/home/claude/sr86/notes/r67")
import json, math, sys
from ovp import overpass, nominatim
def L(g):
    d=0
    for a,b in zip(g,g[1:]):
        c=math.cos(math.radians(a['lat'])); d+=math.hypot((b['lon']-a['lon'])*c*111320,(b['lat']-a['lat'])*110574)
    return d
for name in sys.argv[1:]:
    N=nominatim(name)
    if not N: print('##',name,'not found'); continue
    la,lo=float(N[0]['lat']),float(N[0]['lon'])
    print('##',name,'->',N[0].get('display_name','')[:90],la,lo)
    J=overpass(f'[out:json][timeout:60];way[highway=raceway](around:1500,{la},{lo});out tags geom;')
    tot=0
    for el in J['elements']:
        t=el.get('tags',{}); l=L(el['geometry']); tot+=l
        print('   way',el['id'],round(l),'m',{k:t[k] for k in t if k in('name','surface','raceway','sport','oneway','width','area','access','motor_vehicle')})
    print('   total',round(tot))
