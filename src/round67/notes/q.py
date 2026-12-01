# a compact list of what an Overpass query returns: type, id, centre, the tags that say what it is
import sys; sys.path.insert(0, "/home/claude/sr86/notes/r67")
from ovp import overpass
KEYS = ('name','place','highway','amenity','historic','natural','tourism','religion','surface','raceway','sport','tunnel','bridge','ref','oneway','width','lanes','access','tracktype','landuse','railway','waterway','barrier','leisure','man_made')
J = overpass(sys.argv[1])
for e in J['elements'][:int(sys.argv[2]) if len(sys.argv) > 2 else 80]:
    t = e.get('tags', {}); c = e.get('center') or {'lat': e.get('lat'), 'lon': e.get('lon')}
    la = c.get('lat'); lo = c.get('lon')
    print(e['type'], e['id'], '%.5f,%.5f' % (la, lo) if la is not None else '', {k: t[k] for k in t if k in KEYS})
print('total', len(J['elements']))
