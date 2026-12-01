import sys; sys.path.insert(0, "/home/claude/sr86/notes/r67")
import json
from ovp import overpass
la, lo, r = float(sys.argv[1]), float(sys.argv[2]), int(sys.argv[3]) if len(sys.argv) > 3 else 3000
J = overpass(f'[out:json][timeout:90];way[highway=raceway](around:{r},{la},{lo})->.w;rel(bw.w);out tags;')
for el in J['elements']:
    t = el.get('tags', {})
    print(el['id'], {k: t[k] for k in t if k in ('type','name','route','circuit','sport','distance','length','name:en','ref')})
