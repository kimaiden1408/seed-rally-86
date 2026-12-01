# Round 65: this round's regression results against round 64's (same harness, same inputs), key by key; differences in
# page names, build stamps and timings are left out.
import json, sys, os
R64, R65, T64, T65 = 'work/r64/results', 'work/r65/results', 'work/r64/tests', 'work/r65/tests'
SKIP = {'page', 'build', 'ms', 't0', 'time', 'took', 'elapsed', 'stamp', 'PAGE', 'when', 'wall', 'secs'}
def walk(a, b, p, out):
    if len(out) > 12: return
    if isinstance(a, dict) and isinstance(b, dict):
        for k in sorted(set(a) | set(b)):
            if k in SKIP: continue
            if k not in a or k not in b: out.append(p + '/' + k + ' only in ' + ('64' if k in a else '65')); continue
            walk(a[k], b[k], p + '/' + k, out)
    elif isinstance(a, list) and isinstance(b, list):
        if len(a) != len(b): out.append('%s len %d vs %d' % (p, len(a), len(b)))
        for i, (x, y) in enumerate(zip(a, b)): walk(x, y, p + '[%d]' % i, out)
    elif a != b:
        if isinstance(a, str) and isinstance(b, str) and ('site64' in a or 'art64' in a or 'r64' in a): return
        out.append('%s: %s -> %s' % (p, json.dumps(a)[:80], json.dumps(b)[:80]))
pairs = [(R64 + '/others64.json', R65 + '/others65.json'), (R64 + '/crew64_reg.json', R65 + '/crew65_reg.json'), (R64 + '/crew64.json', R65 + '/crew65.json'),
         (R64 + '/sheet64.json', R65 + '/sheet65.json'), (R64 + '/sheet64_art.json', R65 + '/sheet65_art.json'),
         (R64 + '/check62on64.json', R65 + '/check62on65.json'), (R64 + '/check63on64.json', R65 + '/check63on65.json'), (R64 + '/check63on64_art.json', R65 + '/check63on65_art.json'),
         (R65 + '/drive64.json', R65 + '/drive65.json')]
for a, b in pairs:
    if not (os.path.exists(a) and os.path.exists(b)): print('MISSING', a if not os.path.exists(a) else b); continue
    out = []; walk(json.load(open(a)), json.load(open(b)), '', out)
    print('%-55s %s' % (os.path.basename(a) + ' vs ' + os.path.basename(b), 'same' if not out else 'DIFFERS (%d+)' % len(out)))
    for o in out[:8]: print('     ', o)
for a, b in [(T64 + '/hash64.txt', T65 + '/hash65.txt'), (T64 + '/hash64_art.txt', T65 + '/hash65_art.txt'), (T64 + '/pitdrive64.txt', T65 + '/pitdrive65.txt')]:
    x, y = open(a).read().strip().splitlines(), open(b).read().strip().splitlines()
    print('%-55s %s' % (os.path.basename(a) + ' vs ' + os.path.basename(b), 'same' if x == y else 'DIFFERS'))
    if x != y:
        for i, (p, q) in enumerate(zip(x, y)):
            if p != q: print('      line', i, p[:150], '\n         ->', q[:150])
