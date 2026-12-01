import sys; sys.path.insert(0, "/home/claude/sr86/notes/r67")
import json, time
from ovp import overpass
Q = [
 ("Colin's Crest", '[out:json][timeout:60];nwr["name"~"Colin",i](59.5,12.5,60.6,14.5);out tags center;'),
 ("Pedra Sentada", '[out:json][timeout:60];nwr["name"~"Pedra Sentada|Confurco|Lameirinha",i](41.35,-8.30,41.55,-8.05);out tags center;'),
 ("Isegami", '[out:json][timeout:60];nwr["name"~"伊勢神"](34.9,137.0,35.5,137.7);out tags center;'),
 ("Hell's Gate roads", '[out:json][timeout:60];way[highway](-0.98,36.28,-0.84,36.40);out tags center;'),
 ("Panzerplatte", '[out:json][timeout:60];nwr["name"~"Panzerplatte",i](49.5,7.1,49.75,7.45);out tags center;'),
 ("Sweet Lamb", '[out:json][timeout:60];nwr["name"~"Sweet Lamb",i](52.3,-3.9,52.6,-3.5);out tags center;'),
 ("Holjes raceway", '[out:json][timeout:60];way[highway=raceway](60.85,12.5,60.97,12.7);out tags center;'),
 ("Montalegre raceway", '[out:json][timeout:60];way[highway=raceway](41.82,-7.80,41.87,-7.72);out tags center;'),
 ("Hell raceway", '[out:json][timeout:60];way[highway=raceway](63.40,10.85,63.47,11.0);out tags center;'),
]
for name, q in Q:
    try:
        J = overpass(q)
    except Exception as e:
        print('##', name, 'FAILED', e); continue
    els = J['elements']
    print('##', name, len(els))
    for el in els[:25]:
        t = el.get('tags', {}); c = el.get('center') or {'lat': el.get('lat'), 'lon': el.get('lon')}
        print('  ', el['type'], el['id'], round(c['lat'], 5) if c.get('lat') else '', round(c['lon'], 5) if c.get('lon') else '', {k: t[k] for k in t if k in ('name', 'highway', 'surface', 'sport', 'tunnel', 'tourism', 'natural', 'raceway', 'oneway', 'access', 'tracktype', 'landuse', 'military')})
    time.sleep(2)
