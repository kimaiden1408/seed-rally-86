# Round 67: a stage's line from the map's ways, in the order given (each turned to meet the last), cut from the point
# nearest its start to the point nearest its finish; waypoints every --step m along it (the route planner then follows
# the same roads between them). Prints the line's length, the gaps between ways, and the waypoints.
# python3 -I path.py "lat,lon" "lat,lon" way... [--step 400] [--out wp_name.txt]
import sys; sys.path.insert(0, "/home/claude/sr86/notes/r67")
import math, json
from ovp import overpass
def dist(a, b):
    c = math.cos(math.radians((a[0]+b[0])/2)); return math.hypot((b[1]-a[1])*c*111320, (b[0]-a[0])*110574)
def proj(pts, p):
    best = None
    for k in range(len(pts) - 1):
        a, b = pts[k], pts[k+1]; c = math.cos(math.radians(a[0]))
        ax, az = (a[1]-p[1])*c*111320, (a[0]-p[0])*110574; bx, bz = (b[1]-p[1])*c*111320, (b[0]-p[0])*110574
        ex, ez = bx-ax, bz-az; L2 = ex*ex+ez*ez or 1e-9; t = max(0, min(1, -(ax*ex+az*ez)/L2)); d = math.hypot(ax+ex*t, az+ez*t)
        if best is None or d < best[0]: best = (d, k, t)
    return best
GAPS = set()
def stitch(ids):
    J = overpass(f'[out:json][timeout:90];way(id:{",".join(map(str, ids))});out tags geom;')
    W = {e['id']: e for e in J['elements']}
    pts, gaps, info = [], [], []
    for i, wid in enumerate(ids):
        g = [(p['lat'], p['lon']) for p in W[wid]['geometry']]; t = W[wid].get('tags', {})
        info.append((wid, t.get('name', ''), t.get('highway'), t.get('surface', ''), round(sum(dist(a, b) for a, b in zip(g, g[1:])))))
        if not pts:
            if len(ids) > 1:
                g2 = [(p['lat'], p['lon']) for p in W[ids[1]]['geometry']]
                if min(dist(g[0], g2[0]), dist(g[0], g2[-1])) < min(dist(g[-1], g2[0]), dist(g[-1], g2[-1])): g = g[::-1]
            pts = g; continue
        if dist(pts[-1], g[-1]) < dist(pts[-1], g[0]): g = g[::-1]
        gap = dist(pts[-1], g[0]); gaps.append((wid, round(gap)))
        if gap >= 0.5: GAPS.add(len(pts) - 1)
        pts += g[1:] if gap < 0.5 else g
    return pts, gaps, info
def cut(pts, s, e):
    ps, pe = proj(pts, s), proj(pts, e)
    def at(b): k, t = b[1], b[2]; a, c = pts[k], pts[k+1]; return (a[0]+(c[0]-a[0])*t, a[1]+(c[1]-a[1])*t)
    if (pe[1], pe[2]) < (ps[1], ps[2]): raise SystemExit('finish before start along the ways: %r %r' % (ps, pe))
    global GAPS
    GAPS = {k - ps[1] for k in GAPS if ps[1] <= k <= pe[1]}
    return [at(ps)] + pts[ps[1]+1:pe[1]+1] + [at(pe)], ps[0], pe[0]
def sample(pts, step):
    out = [pts[0]]; acc = 0
    for k, (a, b) in enumerate(zip(pts, pts[1:])):
        d = dist(a, b); s = 0
        if k in GAPS and d > 30:
            if dist(out[-1], a) > 5: out.append(a)
            out.append(b); acc = 0; continue
        while d > 0 and acc + (d - s) >= step:
            s += step - acc; t = s / d; out.append((a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t)); acc = 0
        acc += d - s
    if dist(out[-1], pts[-1]) > step * 0.3: out.append(pts[-1])
    else: out[-1] = pts[-1]
    return out
if __name__ == '__main__':
    a = sys.argv[1:]; step = 400; out = None; skip = 0; extra = []
    if '--skip' in a: i = a.index('--skip'); skip = float(a[i+1]); del a[i:i+2]
    upto = None
    if '--len' in a: i = a.index('--len'); upto = float(a[i+1]); del a[i:i+2]
    while '--then' in a: i = a.index('--then'); extra.append(tuple(map(float, a[i+1].split(',')))); del a[i:i+2]
    if '--step' in a: i = a.index('--step'); step = float(a[i+1]); del a[i:i+2]
    if '--out' in a: i = a.index('--out'); out = a[i+1]; del a[i:i+2]
    s = tuple(map(float, a[0].split(','))); e = tuple(map(float, a[1].split(','))); ids = [int(x) for x in a[2:]]
    pts, gaps, info = stitch(ids)
    for x in info: print('  way', *x)
    print('gaps', gaps)
    if '--km' in sys.argv: pass
    seg, ds, de = cut(pts, s, e)
    if skip:
        acc = 0
        for k in range(len(seg) - 1):
            d = dist(seg[k], seg[k+1])
            if acc + d >= skip:
                t = (skip - acc) / d; p0 = (seg[k][0] + (seg[k+1][0]-seg[k][0])*t, seg[k][1] + (seg[k+1][1]-seg[k][1])*t)
                GAPS_ = {g - k for g in GAPS if g >= k}; GAPS.clear(); GAPS.update(GAPS_); seg = [p0] + seg[k+1:]; break
            acc += d
    if upto:
        acc = 0
        for k in range(len(seg) - 1):
            d = dist(seg[k], seg[k+1])
            if acc + d >= upto:
                t = (upto - acc) / d; seg = seg[:k+1] + [(seg[k][0] + (seg[k+1][0]-seg[k][0])*t, seg[k][1] + (seg[k+1][1]-seg[k][1])*t)]; break
            acc += d
    seg = seg + extra
    L = sum(dist(p, q) for p, q in zip(seg, seg[1:]))
    wp = sample(seg, step)
    print(json.dumps({'len_m': round(L), 'start_off_m': round(ds), 'end_off_m': round(de), 'n': len(wp)}))
    txt = ';'.join(f'{p[0]:.6f},{p[1]:.6f}' for p in wp)
    if out: open(out, 'w').write(txt)
    print(txt[:300] + ('...' if len(txt) > 300 else ''))
