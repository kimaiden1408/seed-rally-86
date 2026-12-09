# Round 84: for a city code, the newest PLATEAU CityGML archive on geospatial.jp and its bridge (brid) files.
# usage: python3 tools/plateau84.py CODE [CODE ...]  -> work/r84/plateau/index.json (code -> url, year, brid files)
import sys, json, os, re, urllib.request, urllib.parse
sys.path.insert(0, os.path.dirname(__file__)); import zipr84
fn = 'work/r84/plateau/index.json'; idx = json.load(open(fn)) if os.path.exists(fn) else {}
def api(q):
    u = 'https://www.geospatial.jp/ckan/api/3/action/package_search?' + urllib.parse.urlencode({'q': q, 'rows': 50})
    return json.loads(urllib.request.urlopen(urllib.request.Request(u, headers={'user-agent': 'SeedRally86-test/84'}), timeout=60).read())['result']['results']
for code in sys.argv[1:]:
    if code.split(':')[0] in idx and idx[code.split(':')[0]].get('url'): print(code, 'kept', idx[code.split(':')[0]]['name'], len(idx[code.split(':')[0]]['brid'])); continue
    best = None; code, slug = code.split(':')
    for yr in (2025, 2024, 2023, 2022, 2021, 2020):
        nm = 'plateau-%s-%s-%d' % (code, slug, yr)
        try: p = json.loads(urllib.request.urlopen(urllib.request.Request('https://www.geospatial.jp/ckan/api/3/action/package_show?id=' + nm, headers={'user-agent': 'SeedRally86-test/84'}), timeout=60).read())['result']
        except Exception: continue
        us = [r.get('url') or '' for r in p['resources']]; us = [u for u in us if u.endswith('.zip') and 'citygml' in u.lower()]
        if us: best = (yr, nm, us[0]); break
    if not best: print(code, 'none'); idx[code] = {'url': None}; continue
    D = zipr84.directory(best[2]); brid = [(e[0], e[2], e[3]) for e in D if e[0].startswith('udx/brid/') and e[0].endswith('.gml')]
    idx[code] = {'name': best[1], 'year': best[0], 'url': best[2], 'brid': brid}; json.dump(idx, open(fn, 'w'))
    print(code, best[1], 'brid files', len(brid), '%.1f MB packed' % (sum(b[1] for b in brid) / 1e6))
