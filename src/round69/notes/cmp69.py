# Round 69: the inspector's findings before and after, course by course. python3 -I notes/r69/cmp69.py DIR_BEFORE DIR_AFTER
import sys, json, os, glob
A, B = sys.argv[1], sys.argv[2]
def load(d, cid):
    f = os.path.join(d, cid + '.json')
    return json.load(open(f)) if os.path.exists(f) else None
ids = sorted(set(os.path.basename(f)[:-5] for f in glob.glob(os.path.join(B, '*.json'))))
cols = ['folds', 'kRoad', 'kSeg', 'kOff', 'strip', 'land', 'spur', 'solid', 'bar', 'water', 'near', 'wMin', 'wMax']
def row(R):
    if R is None or 'sum' not in R: return None
    s = R['sum']; kb = s.get('kinkBy') or {}
    return [s.get('folds', 0), kb.get('road', 0), kb.get('seg-jump', 0), kb.get('off-road', 0), s.get('stripOver', 0), s.get('landOver', 0), s.get('spurOver', 0), s.get('solidsInRoad', 0), s.get('barrierHits', 0), s.get('water', 0), len(R.get('near') or []), s.get('wMin'), s.get('wMax')]
print('%-15s' % 'course' + ''.join('%14s' % c for c in cols))
tot = None
for cid in ids:
    a, b = row(load(A, cid)), row(load(B, cid))
    if b is None: print(cid, 'missing'); continue
    cells = []
    for k in range(len(cols)):
        va = a[k] if a else None; vb = b[k]
        if isinstance(vb, float): vb = round(vb, 2)
        if isinstance(va, float): va = round(va, 2)
        cells.append(('%s>%s' % (va, vb)) if va != vb else str(vb))
    print('%-15s' % cid + ''.join('%14s' % c for c in cells))
