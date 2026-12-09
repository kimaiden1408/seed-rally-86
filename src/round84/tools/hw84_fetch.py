# Round 84: the map's ways for a highway course (Overpass, the mail.ru mirror the harness uses), kept in
# work/r84/ways/<name>.json. usage: python3 tools/hw84_fetch.py name "overpass query body ({{bbox}} allowed)" s,w,n,e
import sys, json, time, urllib.request, urllib.parse, os
name, body, bb = sys.argv[1], sys.argv[2], sys.argv[3]
q = '[out:json][timeout:180];(' + body.replace('{{bbox}}', bb) + ');out tags geom;'
fn = 'work/r84/ways/%s.json' % name
if not os.path.exists(fn):
    for attempt in range(6):
        try:
            req = urllib.request.Request('https://maps.mail.ru/osm/tools/overpass/api/interpreter', data=urllib.parse.urlencode({'data': q}).encode(), headers={'user-agent': 'SeedRally86-test/84 (game development)'})
            txt = urllib.request.urlopen(req, timeout=240).read(); d = json.loads(txt); json.dump(d, open(fn, 'w')); break
        except Exception as e:
            print('retry', attempt, str(e)[:120], file=sys.stderr); time.sleep(10 + 10 * attempt)
d = json.load(open(fn)); print(name, len(d['elements']), 'elements')
