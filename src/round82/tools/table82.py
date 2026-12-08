# Round 82: the doc's tables - what the map has on each bundled course (data82/osm82) and what the game plants and signs
# (results/r82/all_final.json against round 81's all_base81.json, high graphics).
import json, os, collections, sys
F = json.load(open('/home/claude/sr86/results/r82/all_final.json')); B = json.load(open('/home/claude/sr86/results/r82/all_base81.json'))
rows = []; tot = collections.Counter()
for name in sorted(F):
    f = F[name]; b = B.get(name, {}); d = json.load(open('/home/claude/sr86/data82/osm82/%s.json' % name))
    sg = collections.Counter(q['k'] for q in d['sg']); ms = sum(1 for o in d['nt'].values() if o.get('ms') or o.get('msf') or o.get('msb'))
    S = f.get('signs') or {}; imp = S.get('implied') or {}; m = f.get('map') or {}
    rows.append((name, f.get('cc'), len(d['vg']), len(d['tr']), len(d['trw']), sum(sg.values()), ms, b.get('trees'), f.get('trees'), m.get('trees', 0) + m.get('rowTrees', 0) + m.get('orchTrees', 0), m.get('vineRows', 0), S.get('mapped', 0) + S.get('wsign', 0), sum(imp.values()), ','.join('%s %d' % kv for kv in sorted(imp.items())), b.get('buildMs'), f.get('buildMs'), len(f.get('errors') or [])))
    tot['trees81'] += b.get('trees') or 0; tot['trees82'] += f.get('trees') or 0; tot['inst81'] += b.get('inst') or 0; tot['inst82'] += f.get('inst') or 0; tot['err'] += len(f.get('errors') or [])
print('| Course | Country | Woods tagged | Trees mapped | Tree rows | Sign points | Roads with limits | Woods trees r81 | r82 | Map trees planted | Vine rows | Signs mapped | Signs from tags | Kinds | Build ms r81 | r82 |')
print('|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|')
for r in rows: print('| ' + ' | '.join(str(v if v is not None else '') for v in r[:-1]) + ' |')
print(); print(dict(tot))
