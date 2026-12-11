# Round 88: the Shuto network's heights mended where they leap. Round 87's network (work/r87/world/shuto_net.json) still
# has roads whose height jumps a metre or more between points a few metres apart - a deck pulled to the wrong one of a
# stack of surveyed decks - 75 roads with a drivable stretch steeper than 12 % (31 of them carriageways), some over
# 50 %: a ramp in the road, a car thrown or stopped dead. Each road is mended alone, and only where it meets no other:
#  - a point is held where it is if it is a road's end (a node, shared with the roads meeting there), if its stretch is
#    not drivable (left out, under another road's deck), or if another road's drivable deck is there at the same height
#    (within 0.4 m) - where a slip road joins or leaves, where two roads share a deck: both stay as they were, so no
#    step is made between them;
#  1. any other point is an outlier where it stands off the median of the road's points within 15 m of it by more than
#     0.5 m: it is set on the line between the nearest points either side that are not (twice over);
#  2. then the steepest stretch over the limit - 10 % on a carriageway, 15 % on a slip road - eased: a stretch about it
#     grown a point at a time toward the side nearer it, but never past a held point, until the height between its ends
#     over its length is within 80 % of the limit, its points between set on the line between its ends; again until
#     none is over, or none can be eased more;
#  3. last, roads near one another (another's deck within reach and within 1.5 m in height as they were) must have moved
#     alike: where two such points moved more than 0.3 m apart, both are held as they were and every road is mended
#     again from the start - until none has (a junction whose roads share a wrong height is mended only where they all
#     move together).
# Written to work/r88/world/shuto_net.json with what was done (r88).
# usage: python3 tools/grade88.py
import json, math, statistics as stt, os
SRC, OUT = 'work/r87/world/shuto_net.json', os.environ.get('OUT', 'work/r88/world/shuto_net.json')
HOLD_DY = float(os.environ.get('HOLD_DY', '0.4'))  # (another road's deck within this height of a point holds it)
N = json.load(open(SRC)); W = N['ways']
def dd(a):
    out, v = [], 0
    for d in a: v += d; out.append(v)
    return out
def enc(vals):
    out, p = [], 0
    for v in vals: out.append(v - p); p = v
    return out
def unrle(a, n):
    o = []
    for j in range(0, len(a) - 1, 2): o += [a[j] / 100] * a[j + 1]
    return (o + [o[-1] if o else 0] * n)[:n]
drv = lambda w, k: not (int(w['f'][min(k, len(w['f']) - 1)]) & 1)  # (the file's flags: an odd figure is a stretch left out)
for w in W:
    X, Z = dd(w['x']), dd(w['z']); n = len(X); w['_x'] = [v / 100 for v in X]; w['_z'] = [v / 100 for v in Z]
    w['_y'] = [v / 100 for v in dd(w['y'])]; w['_y0'] = list(w['_y']); el, er = unrle(w['el'], n), unrle(w['er'], n); w['_hw'] = [max(a, b) for a, b in zip(el, er)]
    s = [0.0]
    for k in range(1, n): s.append(s[-1] + math.hypot(X[k] - X[k - 1], Z[k] - Z[k - 1]) / 100)
    w['_s'] = s
# (the held points)
G = {}
for wi, w in enumerate(W):
    for k in range(len(w['_x'])):
        if drv(w, k) or (k > 0 and drv(w, k - 1)): G.setdefault((int(w['_x'][k] // 20), int(w['_z'][k] // 20)), []).append((wi, k))
for wi, w in enumerate(W):
    n = len(w['_x']); H = [False] * n; H[0] = H[n - 1] = True
    for k in range(n):
        if not (drv(w, k) or (k > 0 and drv(w, k - 1))): H[k] = True; continue
        x, z, y, hw = w['_x'][k], w['_z'][k], w['_y0'][k], w['_hw'][k]; cx, cz = int(x // 20), int(z // 20)
        for a in (cx - 1, cx, cx + 1):
            for b in (cz - 1, cz, cz + 1):
                for wj, q in G.get((a, b), ()):
                    if wj == wi: continue
                    o = W[wj]
                    if abs(o["_y0"][q] - y) <= HOLD_DY and math.hypot(o['_x'][q] - x, o['_z'][q] - z) <= max(hw, o['_hw'][q]) + 0.5: H[k] = True; break
                if H[k]: break
            if H[k]: break
    w['_h'] = H
def steep(w, key='_y'):
    y, s, worst = w[key], w['_s'], 0
    for k in range(len(y) - 1):
        ds = s[k + 1] - s[k]
        if ds >= 3 and drv(w, k): worst = max(worst, abs(y[k + 1] - y[k]) / ds)
    return worst
before = sum(1 for w in W if steep(w) > 0.12); beforeM = sum(1 for w in W if w.get('m') and steep(w) > 0.12)
def mend(w, R=15.0, tol=0.5):
    y, s, n, H = w['_y'], w['_s'], len(w['_y']), w['_h']
    for _ in range(2):
        bad = [False] * n
        for k in range(1, n - 1):
            if H[k]: continue
            win = [y[j] for j in range(n) if abs(s[j] - s[k]) <= R]
            if len(win) >= 3 and abs(y[k] - stt.median(win)) > tol: bad[k] = True
        if not any(bad): return
        for k in range(1, n - 1):
            if not bad[k]: continue
            a = k - 1
            while a > 0 and bad[a]: a -= 1
            b = k + 1
            while b < n - 1 and bad[b]: b += 1
            y[k] = y[a] + (y[b] - y[a]) * (s[k] - s[a]) / max(1e-6, s[b] - s[a])
def ease(w):
    gh = 0.10 if w.get('m') else 0.15; y, s, n, H = w['_y'], w['_s'], len(w['_y']), w['_h']; did = False; tried = set()
    for _ in range(80):
        worst, kw = 0, -1
        for k in range(n - 1):
            ds = s[k + 1] - s[k]
            if ds < 1.0 or k in tried or not drv(w, k): continue
            g = abs(y[k + 1] - y[k]) / ds
            if g > worst: worst, kw = g, k
        if worst <= gh: break
        a, b = kw, kw + 1
        while abs(y[b] - y[a]) / max(1e-6, s[b] - s[a]) > 0.8 * gh:
            canA, canB = a > 0 and not H[a], b < n - 1 and not H[b]
            if not canA and not canB: break
            if canA and (not canB or s[kw] - s[a] <= s[b] - s[kw + 1]): a -= 1
            else: b += 1
        moved = False
        for k in range(a + 1, b):
            if H[k]: continue
            v = y[a] + (y[b] - y[a]) * (s[k] - s[a]) / max(1e-6, s[b] - s[a])
            if abs(v - y[k]) > 1e-4: y[k] = v; moved = True
        if not moved: tried.add(kw)  # (held at both ends: left as it is)
        else: did = True
    return did
# (then, roads near one another - another's deck within reach, within 1.5 m in height as they were - must have moved
# alike: where two such points moved more than 0.3 m apart, both are held where they were and every road mended again
# from the start; until none has)
NEAR = []
for wi, w in enumerate(W):
    for k in range(len(w['_x'])):
        if not (drv(w, k) or (k > 0 and drv(w, k - 1))): continue
        x, z, y, hw = w['_x'][k], w['_z'][k], w['_y0'][k], w['_hw'][k]; cx, cz = int(x // 20), int(z // 20)
        for a in (cx - 1, cx, cx + 1):
            for b in (cz - 1, cz, cz + 1):
                for wj, q in G.get((a, b), ()):
                    if wj <= wi: continue
                    o = W[wj]
                    if abs(o['_y0'][q] - y) <= 1.5 and math.hypot(o['_x'][q] - x, o['_z'][q] - z) <= max(hw, o['_hw'][q]) + 0.5: NEAR.append((wi, k, wj, q))
rounds = 0
for rounds in range(1, 8):
    for w in W: w['_y'] = list(w['_y0'])
    for w in W: mend(w)
    eased = sum(1 for w in W if ease(w))
    bad = [(wi, k, wj, q) for wi, k, wj, q in NEAR if abs((W[wi]['_y'][k] - W[wi]['_y0'][k]) - (W[wj]['_y'][q] - W[wj]['_y0'][q])) > 0.3]
    if not bad: break
    for wi, k, wj, q in bad: W[wi]['_h'][k] = True; W[wj]['_h'][q] = True
changed = 0; worstMove = 0; moves = []; nHeld = sum(sum(w['_h']) for w in W); nPts = sum(len(w['_h']) for w in W)
for w in W:
    d = max(abs(a - b) for a, b in zip(w['_y'], w['_y0']))
    if d > 0.005: changed += 1; moves.append((round(d, 2), w['id'], w.get('ref', ''), 'main' if w.get('m') else 'slip'))
    worstMove = max(worstMove, d)
after = sum(1 for w in W if steep(w) > 0.12); afterM = sum(1 for w in W if w.get('m') and steep(w) > 0.12)
for w in W:
    w['y'] = enc([int(round(v * 100)) for v in w['_y']])
    for k in [k for k in w if k.startswith('_')]: del w[k]
N['r88'] = {'rounds': rounds, 'steepBefore': before, 'steepMainBefore': beforeM, 'steepAfter': after, 'steepMainAfter': afterM, 'roadsChanged': changed, 'eased': eased, 'worstMove': round(worstMove, 2), 'held': nHeld, 'points': nPts}
os.makedirs(os.path.dirname(OUT), exist_ok=True); json.dump(N, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print(json.dumps(N['r88'])); moves.sort(reverse=True); print('largest moves', moves[:15])
