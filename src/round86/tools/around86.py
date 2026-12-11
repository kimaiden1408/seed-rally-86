# Round 86: the roads and railways within 45 m of the network, fetched for a few hundred of its ways at a time (one query
# for all of them is too heavy for the mirror), merged into work/r86/osm/around45.json.
import json, subprocess, os, sys
N = json.load(open('work/r86/net/shuto.json')); ids = [w['id'] for w in N['ways']]; B = 220; parts = []
for k in range(0, len(ids), B):
    fn = 'work/r86/osm/around45_%03d.json' % (k // B); parts.append(fn)
    if os.path.exists(fn): continue
    q = '[out:json][timeout:600][maxsize:1000000000];way(id:%s)->.sh;(way(around.sh:45)["highway"];way(around.sh:45)["railway"~"^(rail|light_rail|subway|monorail|tram|narrow_gauge|funicular)$"];);out body geom;' % ','.join(map(str, ids[k:k + B]))
    r = subprocess.run(['python3', 'tools/ovp86.py', fn, q], capture_output=True, text=True); print(k, r.stdout.strip(), r.stderr.strip()[-200:], flush=True)
    if r.returncode: sys.exit(1)
E = {}
for fn in parts:
    for e in json.load(open(fn))['elements']: E[e['id']] = e
json.dump({'elements': list(E.values())}, open('work/r86/osm/around45.json', 'w')); print('merged', len(E))
