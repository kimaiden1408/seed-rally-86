# Round 86: an Overpass query to a file (the mirror the harness uses), retried; prints the element count.
# usage: python3 tools/ovp86.py OUT.json "QUERY"
import sys, json, time, urllib.request, urllib.parse
out, q = sys.argv[1], sys.argv[2]
for attempt in range(8):
    try:
        req = urllib.request.Request('https://maps.mail.ru/osm/tools/overpass/api/interpreter', data=urllib.parse.urlencode({'data': q}).encode(), headers={'user-agent': 'SeedRally86-test/86 (game development)'})
        txt = urllib.request.urlopen(req, timeout=600).read(); r = json.loads(txt)
        if r.get('remark') and 'runtime error' in r['remark']: raise RuntimeError(r['remark'][:200])
        open(out, 'wb').write(txt); print(out, len(r['elements']), 'elements', round(len(txt) / 1e6, 1), 'MB'); break
    except Exception as e:
        print('retry', attempt, str(e)[:160], file=sys.stderr); time.sleep(20 + 20 * attempt)
else: sys.exit(1)
