# Round 67: each circuit's lap from the map (its circuit relation's track ways, pit lane left out; or the raceway ways
# given), in its driving order (the ways' one-way direction; or as `--dir` names the way after the start), started
# exactly at its start line (the map's start node, or a point given), and waypoints every 300 m from there.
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
def ways(src):
    if src.startswith('rel:'):
        J = overpass(f'[out:json][timeout:90];rel({src[4:]});out body;way(r);out body geom;')
        R = [e for e in J['elements'] if e['type'] == 'relation'][0]; W = {e['id']: e for e in J['elements'] if e['type'] == 'way'}
        out = []
        for m in R['members']:
            if m['type'] != 'way' or m['ref'] not in W or m.get('role', '') in ('pit_lane', 'pit', 'pitlane'): continue
            t = W[m['ref']].get('tags', {})
            if t.get('raceway', '') in ('pit_lane', 'pitlane', 'pit') or (t.get('name', '') or '').lower().strip() in ('pit lane', 'pitlane', 'international pit lane', 'support pit lane'): continue
            if any(w['id'] == m['ref'] for w in out): continue
            out.append(W[m['ref']])
        return out
    ids = src.split(',')
    J = overpass(f'[out:json][timeout:90];way(id:{",".join(ids)});out body geom;'); return J['elements']
def chain(ws, start, hint=None, rev=False):
    E = {}
    for w in ws:
        nd, g = w['nodes'], [(p['lat'], p['lon']) for p in w['geometry']]; ow = w.get('tags', {}).get('oneway', 'no') in ('yes', '1', 'true')
        for d in ([1] if ow else [1, -1]):
            if rev: d = -d
            n2, g2 = (nd, g) if d == 1 else (nd[::-1], g[::-1]); E.setdefault(n2[0], []).append((w['id'], n2, g2, w.get('tags', {}).get('name', '')))
    # the way the start lies on, and its direction: one-way as drawn, else as the hint names the way after it
    best = None
    for w in ws:
        b = proj([(p['lat'], p['lon']) for p in w['geometry']], start)
        if best is None or b[0] < best[0]: best = (b[0], w['id'])
    cands = [e for lst in E.values() for e in lst if e[0] == best[1]]
    tries = []
    for e0 in cands:
        used = {e0[0]}; pts = list(e0[2]); cur = e0[1][-1]; names = [e0[3]]
        for _ in range(len(ws) * 2):
            nxt = [e for e in E.get(cur, []) if e[0] not in used]
            if not nxt: break
            a = pts[-2]; b = pts[-1]
            def turn(e):
                c = e[2][1]; h1 = math.atan2(b[0]-a[0], (b[1]-a[1])*math.cos(math.radians(b[0]))); h2 = math.atan2(c[0]-b[0], (c[1]-b[1])*math.cos(math.radians(b[0]))); return abs((h2-h1+math.pi) % (2*math.pi) - math.pi)
            nxt.sort(key=turn); e = nxt[0]; used.add(e[0]); pts += e[2][1:]; cur = e[1][-1]; names.append(e[3])
            if cur == e0[1][0]: break
        tries.append((cur == e0[1][0], pts, names, used))
    ok = [t for t in tries if t[0]]
    if hint: ok = [t for t in ok if any(hint.lower() in (n or '').lower() for n in t[2][:4])] or ok
    closed, pts, names, used = (ok or tries)[0]
    # the start exactly where the start line is: the lap rotated to begin at its projection
    d, k, t = proj(pts, start); a, b = pts[k], pts[k+1]; s = (a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t)
    lap = [s] + pts[k+1:-1] + pts[:k+1] + [s]
    L = sum(dist(p, q) for p, q in zip(lap, lap[1:]))
    nm = []
    for n in names:
        if n and (not nm or nm[-1] != n): nm.append(n)
    return lap, L, closed, d, nm, [w['id'] for w in ws if w['id'] not in used]
def sample(pts, step):
    out = [pts[0]]; acc = 0
    for a, b in zip(pts, pts[1:]):
        dd = dist(a, b); s = 0
        while dd > 0 and acc + (dd - s) >= step:
            s += step - acc; tt = s / dd; out.append((a[0]+(b[0]-a[0])*tt, a[1]+(b[1]-a[1])*tt)); acc = 0
        acc += dd - s
    if dist(out[-1], pts[0]) < step * 0.5: out = out[:-1]
    return out
if __name__ == '__main__':
    a = sys.argv[1:]; name, src, st = a[0], a[1], tuple(map(float, a[2].split(','))); hint = None; step = 300; rev = False
    if '--dir' in a: hint = a[a.index('--dir') + 1]
    if '--rev' in a: rev = True
    ws = ways(src); lap, L, closed, d, nm, unused = chain(ws, st, hint, rev)
    wp = sample(lap, step)
    open(f'wp_{name}.txt', 'w').write(';'.join(f'{p[0]:.7f},{p[1]:.7f}' for p in wp))
    print(json.dumps({'name': name, 'lap_m': round(L), 'closed': closed, 'start_off_m': round(d, 2), 'n': len(wp), 'unused': len(unused)}))
    print('order:', ' > '.join(nm[:14]))
