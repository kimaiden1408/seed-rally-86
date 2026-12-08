# Round 82: France's forest map (IGN BD Foret V2, Licence Ouverte 2.0, via the Geoplateforme's WFS): each stand's
# dominant species ('essence') round a French course. usage: python3 fr82.py PACK [PAD=1500] -> data82/fr/PACK.json
import sys, os, json, math, urllib.request, urllib.parse
sys.path.insert(0, os.path.dirname(__file__))
from chm82 import load_pack
from osm82 import bbox_of
def main(name, pad=1500.0):
    K = load_pack('/home/claude/sr86/work/art81/real/%s.json' % name); la0, lo0, la1, lo1 = [float(v) for v in bbox_of(K, pad).split(',')]
    feats, start = [], 0
    while True:
        q = {'SERVICE': 'WFS', 'VERSION': '2.0.0', 'REQUEST': 'GetFeature', 'TYPENAMES': 'LANDCOVER.FORESTINVENTORY.V2:formation_vegetale', 'COUNT': '5000', 'STARTINDEX': str(start),
             'OUTPUTFORMAT': 'application/json', 'SRSNAME': 'EPSG:4326', 'BBOX': '%f,%f,%f,%f,urn:ogc:def:crs:EPSG::4326' % (la0, lo0, la1, lo1)}
        d = json.load(urllib.request.urlopen('https://data.geopf.fr/wfs/ows?' + urllib.parse.urlencode(q), timeout=180)); f = d.get('features', []); feats += f
        if len(f) < 5000: break
        start += 5000
    json.dump({'type': 'FeatureCollection', 'features': feats}, open('/home/claude/sr86/data82/fr/%s.json' % name, 'w'))
    from collections import Counter
    print(name, 'stands', len(feats), Counter(x['properties'].get('essence') for x in feats).most_common(12))
if __name__ == '__main__':
    for n in sys.argv[1:]: main(n)
