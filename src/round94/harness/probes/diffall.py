import json, sys
from collections import Counter
def load(f):
    for line in open(f):
        if line.startswith('{"waited"'): return json.loads(line)
A = load(sys.argv[1]); B = load(sys.argv[2]); kind = sys.argv[3] if len(sys.argv) > 3 else 'bump'
def items(d):
    out = []
    for it in d['roads'].get('all', []):
        if it[0] != kind: continue
        if kind == 'bump': tag, kd, x, z, v = it[1], it[2], it[3], it[4], it[5]; 
        elif kind in ('hole', 'off'): tag, kd, x, z, v = it[1], it[2], it[3], it[4], it[6] - it[5]
        else: tag, kd, x, z, v = it[1], '', it[2], it[3], it[4]
        if kind == 'bump' and v <= 0.2: continue
        out.append((tag, kd, x, z, v))
    return out
a = items(A); b = items(B)
print('top A', A['roads']['top'][:8]); print('top B', B['roads']['top'][:8])
sa = set((x // 4, z // 4) for _, _, x, z, _ in a)
new = [it for it in b if not any(((it[2] // 4) + dx, (it[3] // 4) + dz) in sa for dx in (-1, 0, 1) for dz in (-1, 0, 1))]
c = Counter((t, k) for t, k, _, _, _ in new)
print(kind, 'A', len(a), 'B', len(b), 'B not near A', len(new))
for (t, k), n in c.most_common(12):
    pts = [(x, z, round(v, 2)) for tt, kk, x, z, v in new if tt == t and kk == k][:4]; print(' ', t, k, n, pts)
