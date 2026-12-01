# Round 67: a circuit's lap from the map's ways (a circuit relation's members, or raceway ways given), in the order
# they are driven (their one-way direction), started from the point given; waypoints every `step` m along it.
import sys; sys.path.insert(0, "/home/claude/sr86/notes/r67")
import math, json
from ovp import overpass
def dist(a, b):
    c = math.cos(math.radians((a[0]+b[0])/2)); return math.hypot((b[1]-a[1])*c*111320, (b[0]-a[0])*110574)
def ways_of_rel(rid, skip_roles=('pit_lane',)):
    J = overpass(f'[out:json][timeout:90];rel({rid});out body;way(r);out body geom;')
    R = [e for e in J['elements'] if e['type'] == 'relation'][0]
    W = {e['id']: e for e in J['elements'] if e['type'] == 'way'}
    out = []
    for m in R['members']:
        if m['type'] == 'way' and m['ref'] in W and m.get('role', '') not in skip_roles: out.append(W[m['ref']])
    return out
def ways_by_id(ids):
    J = overpass(f'[out:json][timeout:90];way(id:{",".join(map(str, ids))});out body geom;')
    W = {e['id']: e for e in J['elements']}
    return [W[i] for i in ids if i in W]
def chain(ways, start, rev=False):
    # directed segments: each way forward (or both ways when not one-way); walk from the way nearest `start`
    E = {}
    for w in ways:
        nd, g = w['nodes'], [(p['lat'], p['lon']) for p in w['geometry']]
        ow = w.get('tags', {}).get('oneway', 'no') in ('yes', '1', 'true')
        dirs = [1] if ow else [1, -1]
        if rev: dirs = [-d for d in dirs]
        for d in dirs:
            n2, g2 = (nd, g) if d == 1 else (nd[::-1], g[::-1])
            E.setdefault(n2[0], []).append((w['id'], n2, g2))
    # nearest way point to start
    best = None
    for w in ways:
        for k, p in enumerate(w['geometry']):
            dd = dist((p['lat'], p['lon']), start)
            if best is None or dd < best[0]: best = (dd, w['id'], k)
    # start from the first edge of that way in its driving direction
    cand = [e for lst in E.values() for e in lst if e[0] == best[1]]
    e0 = cand[0]; used = {e0[0]}; pts = list(e0[2]); cur = e0[1][-1]; order = [e0[0]]
    for _ in range(len(ways) * 2):
        nxt = [e for e in E.get(cur, []) if e[0] not in used]
        if not nxt:
            break
        # prefer the edge whose first segment turns least
        a = pts[-2] if len(pts) > 1 else pts[-1]; b = pts[-1]
        def turn(e):
            c = e[2][1]; h1 = math.atan2(b[0]-a[0], b[1]-a[1]); h2 = math.atan2(c[0]-b[0], c[1]-b[1]); return abs((h2-h1+math.pi) % (2*math.pi) - math.pi)
        nxt.sort(key=turn); e = nxt[0]
        used.add(e[0]); order.append(e[0]); pts += e[2][1:]; cur = e[1][-1]
        if cur == e0[1][0]: break
    closed = cur == e0[1][0]
    # rotate so the lap starts at the point nearest `start`
    k0 = min(range(len(pts)), key=lambda k: dist(pts[k], start))
    if closed: pts = pts[k0:-1] + pts[:k0+1]
    L = sum(dist(a, b) for a, b in zip(pts, pts[1:]))
    return pts, L, closed, order, [w['id'] for w in ways if w['id'] not in used]
def sample(pts, step):
    out = [pts[0]]; acc = 0
    for a, b in zip(pts, pts[1:]):
        d = dist(a, b); s = 0
        while acc + (d - s) >= step:
            s += step - acc; t = s / d; out.append((a[0] + (b[0]-a[0])*t, a[1] + (b[1]-a[1])*t)); acc = 0
        acc += d - s
    return out
if __name__ == '__main__':
    rid = int(sys.argv[1]); st = tuple(map(float, sys.argv[2].split(','))); step = float(sys.argv[3]) if len(sys.argv) > 3 else 300
    ws = ways_of_rel(rid)
    pts, L, closed, order, left = chain(ws, st)
    wp = sample(pts, step)
    if closed and dist(wp[-1], wp[0]) < step * 0.5: wp = wp[:-1]
    print(json.dumps({'len': round(L), 'closed': closed, 'n': len(wp), 'unused': left}))
    print(';'.join(f'{a:.6f},{b:.6f}' for a, b in wp))
