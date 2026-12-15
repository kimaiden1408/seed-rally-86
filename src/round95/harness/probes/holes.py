import json, sys
from collections import Counter, defaultdict
f = sys.argv[1]; kind = sys.argv[2] if len(sys.argv) > 2 else 'hole'
for line in open(f):
    if line.startswith('{"waited"'): d = json.loads(line); break
allf = d['roads'].get('all', [])
g = defaultdict(list)
for it in allf:
    if it[0] != kind: continue
    g[(it[1], it[2])].append(it[3:])
print(kind, sum(len(v) for v in g.values()), 'in', len(g), 'groups')
for (t, k), v in sorted(g.items(), key=lambda kv: -len(kv[1]))[:int(sys.argv[3]) if len(sys.argv) > 3 else 14]:
    print(' %-28s %-7s %4d' % (t[:28], k, len(v)), [tuple(round(x, 1) if isinstance(x, float) else x for x in p) for p in v[:3]])
