# Round 82: the map's own record round a real course (OpenStreetMap, via Overpass): its leaf types and cycles (woods'
# polygons), its trees and rows of trees (with species, genus, height, crown), and everything that tells of the signs by
# the roads - traffic signs by code, stop and give-way points with their direction, city limits, milestones, guideposts,
# level crossings, traffic calming, speed cameras, places and their names, and every road with all its tags.
# usage: python3 osm82.py PACK [PAD=250] -> data82/osm/PACK.json (raw Overpass elements)
import sys, os, json, math, time, urllib.request, urllib.parse
sys.path.insert(0, os.path.dirname(__file__))
from chm82 import load_pack, course_lines, merc
EP = 'https://maps.mail.ru/osm/tools/overpass/api/interpreter'
def bbox_of(K, pad):
    lat0, lon0 = K['o']; c = math.cos(math.radians(lat0)); m0 = merc(lat0, lon0); R = 6378137.0
    L = course_lines(K); xs = [v for l in L for v in l[0]]; zs = [v for l in L for v in l[1]]
    def ll(x, z): X = m0[0] + x / c; Y = m0[1] - z / c; return math.degrees(2 * math.atan(math.exp(Y / R)) - math.pi / 2), math.degrees(X / R)
    la0, lo0 = ll(min(xs) - pad, max(zs) + pad); la1, lo1 = ll(max(xs) + pad, min(zs) - pad)
    return '%.6f,%.6f,%.6f,%.6f' % (la0, lo0, la1, lo1)
def main(name, pad=250.0):
    out = '/home/claude/sr86/data82/osm/%s.json' % name
    if os.path.exists(out) and os.path.getsize(out) > 100: print(name, 'cached'); return
    K = load_pack('/home/claude/sr86/work/art81/real/%s.json' % name); bb = bbox_of(K, pad)
    parts = {
      'leaf': 'way["leaf_type"](%(b)s);relation["leaf_type"](%(b)s);way["leaf_cycle"](%(b)s);relation["leaf_cycle"](%(b)s);',
      'trees': 'node["natural"="tree"](%(b)s);way["natural"="tree_row"](%(b)s);',
      'signs': ('node["traffic_sign"](%(b)s);way["traffic_sign"](%(b)s);'
                'node["highway"~"^(stop|give_way|milestone|traffic_signals|crossing|speed_camera|traffic_mirror|passing_place|turning_circle|motorway_junction)$"](%(b)s);'
                'node["traffic_calming"](%(b)s);node["railway"~"^(level_crossing|crossing)$"](%(b)s);node["place"](%(b)s);'
                'node["tourism"="information"]["information"~"^(guidepost|board|route_marker)$"](%(b)s);node["hazard"](%(b)s);way["hazard"](%(b)s);'
                'node["mountain_pass"="yes"](%(b)s);node["natural"="saddle"](%(b)s);'),
      'roads': 'way["highway"](%(b)s);',
    }
    allel = []
    for key, body in parts.items():
        q = '[out:json][timeout:170];(' + (body % {'b': bb}) + ');out body geom qt;'
        for attempt in range(5):
            try:
                t0 = time.time(); req = urllib.request.Request(EP, data=urllib.parse.urlencode({'data': q}).encode())
                d = json.load(urllib.request.urlopen(req, timeout=200)); allel += d.get('elements', [])
                print(name, key, 'elements', len(d.get('elements', [])), 'secs %.0f' % (time.time() - t0), flush=True); break
            except Exception as e:
                print(name, key, 'attempt', attempt, str(e)[:80], flush=True); time.sleep(15 + 20 * attempt)
        else:
            print(name, key, 'FAILED', flush=True); return
    seen = set(); els = []
    for el in allel:
        k = (el['type'], el['id'])
        if k in seen: continue
        seen.add(k); els.append(el)
    json.dump({'elements': els}, open(out, 'w')); print(name, 'saved', len(els), flush=True)
if __name__ == '__main__':
    for n in sys.argv[1:]: main(n)
