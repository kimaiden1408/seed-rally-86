# round 92: every fault the audit found at each place, by kind and by where (20 m cells), the worst first
import json, sys, os, glob, collections
D = sys.argv[1]; only = sys.argv[2:] 
for f in sorted(glob.glob(D + '/*.txt')):
    name = os.path.basename(f)[:-4]
    if only and name not in only: continue
    t = open(f).read(); L = [x for x in t.splitlines() if x.startswith('{"waited"')]
    if not L: print(name, 'no result'); continue
    r = json.loads(L[0])['roads']; A = r.get('all', [])
    kinds = collections.Counter(a[0] for a in A)
    print(f"== {name}: km {r['km']} holes {r['holes']} bumps {r['bumps']} (>0.2 {r['bigBumps']}) walls {r['walls']} land {r['landOver']} off {r['offModel']} | dumped {len(A)} {dict(kinds)}")
    # holes: by kind of road and whether the surface found is lower or higher than the model
    hk = collections.Counter()
    for a in A:
        if a[0] == 'hole': hk[(a[2], 'below' if a[6] < a[5] else 'above')] += 1
    if hk: print('   holes by road kind / land:', dict(hk))
    cells = collections.defaultdict(list)
    for a in A:
        x, z = (a[3], a[4]) if a[0] in ('hole', 'off', 'bump') else (a[2], a[3])
        cells[(round(x / 20), round(z / 20))].append(a)
    top = sorted(cells.items(), key=lambda kv: -len(kv[1]))[:int(os.environ.get('TOP', 8))]
    for (cx, cz), L2 in top:
        c = collections.Counter(a[0] for a in L2); tags = collections.Counter(a[1] for a in L2)
        smp = L2[0]
        print(f'   at ({cx*20},{cz*20}) {len(L2)}: {dict(c)} roads {dict(tags.most_common(3))} e.g. {smp}')
