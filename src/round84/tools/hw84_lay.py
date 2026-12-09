# Round 84: a highway course's line laid on the map's own carriageways (the Overpass geometry kept by hw84_fetch.py): from
# a start point, snapped to a way heading roughly the given way, through each via point in order (and back to the start
# for a loop), each leg the shortest path with one-way ways kept to their direction (a link road costs twice its length,
# so the line keeps to the main carriageway unless a via point is on a link). Prints the length, the ways it runs along
# (with their refs and names), and keeps waypoints every ~step metres for the game's builder in work/r84/lay/<name>.json.
# usage: python3 tools/hw84_lay.py name ways1[,ways2..] "lat,lon,heading" "lat,lon;lat,lon;..." [--loop] [--step 300]
#        [--avoid id,id] [--end "lat,lon"]
import sys, json, math, heapq, os
a = sys.argv[1:]; name, files, start, vias = a[0], a[1].split(','), a[2], a[3]
loop = '--loop' in a; step = float(a[a.index('--step') + 1]) if '--step' in a else 300.0
avoid = {int(x) for x in a[a.index('--avoid') + 1].split(',')} if '--avoid' in a else set()
end = tuple(map(float, a[a.index('--end') + 1].split(','))) if '--end' in a else None
main = '--main' in a  # (via points snapped to main carriageways only, not links)
tol = float(a[a.index('--tol') + 1]) if '--tol' in a else 60.0
import re as _re
hwre = _re.compile(a[a.index('--hw') + 1]) if '--hw' in a else None  # (only ways whose highway tag matches)  # (how far a snapped way's heading may be from a via point's)
W = {}
for f in files:
    for e in json.load(open('work/r84/ways/%s.json' % f))['elements']:
        if e.get('type') == 'way' and len(e.get('geometry', [])) > 1 and (not hwre or hwre.search(e.get('tags', {}).get('highway', ''))): W[e['id']] = e
sla, slo, shd = map(float, start.split(',')); V = [tuple(map(float, v.split(','))) for v in vias.split(';') if v]
KX = 111320 * math.cos(math.radians(sla)); KZ = 110540
key = lambda g: (round(g['lat'], 7), round(g['lon'], 7))
def xy(p): return ((p[1] - slo) * KX, (p[0] - sla) * KZ)
def dist(p, q): (ax, az), (bx, bz) = xy(p), xy(q); return math.hypot(bx - ax, bz - az)
def head(p, q): (ax, az), (bx, bz) = xy(p), xy(q); return math.degrees(math.atan2(bx - ax, bz - az)) % 360
G = {}
for wid, e in W.items():
    t = e.get('tags', {}); g = e['geometry']; one = t.get('oneway') in ('yes', '1', 'true') or t.get('highway', '').startswith('motorway') and t.get('oneway') != 'no'
    rev = t.get('oneway') == '-1'; pen = (2.0 if t.get('highway', '').endswith('_link') else 1.0) * (6 if wid in avoid else 1)
    pts = [key(p) for p in g]
    if rev: pts = pts[::-1]
    for p, q in zip(pts, pts[1:]):
        l = dist(p, q); G.setdefault(p, []).append((q, l * pen, l, wid)); G.setdefault(q, G.get(q, []))
        if not one and not rev: G[q].append((p, l * pen, l, wid))
def snap(pt, hd=None, mo=False):
    best = None
    for p, lst in G.items():
        for q, c, l, wid in lst:
            (ax, az), (bx, bz), (px, pz) = xy(p), xy(q), xy(pt); dx, dz = bx - ax, bz - az; L2 = dx * dx + dz * dz or 1e-12
            t = max(0, min(1, ((px - ax) * dx + (pz - az) * dz) / L2)); d = math.hypot(ax + t * dx - px, az + t * dz - pz)
            if hd is not None and abs(((head(p, q) - hd + 180) % 360) - 180) > tol: continue
            if mo and W[wid].get('tags', {}).get('highway', '').endswith('_link'): continue
            if best is None or d < best[0]: best = (d, p, q, t, wid)
    return best
def split(sn, tag):
    d, p, q, t, wid = sn; tg = W[wid].get('tags', {}); print('  snap %s: way %d %s %s head %.0f, %.0f m off' % (tag, wid, tg.get('ref', ''), tg.get('highway', ''), head(p, q), d), file=sys.stderr); S = (round(p[0] + (q[0] - p[0]) * t, 7), round(p[1] + (q[1] - p[1]) * t, 7))
    for k, (n, c, l, w) in enumerate(list(G[p])):
        if n == q and w == wid:
            r = c / max(l, 1e-9); G[p].append((S, dist(p, S) * r, dist(p, S), wid)); G.setdefault(S, []).append((q, dist(S, q) * r, dist(S, q), wid))
    return S
def path(A, B):
    D = {A: 0}; prev = {}; pq = [(0, A)]
    while pq:
        c, u = heapq.heappop(pq)
        if u == B: break
        if c > D.get(u, 1e18): continue
        for v, w, l, wid in G.get(u, []):
            nc = c + w
            if nc < D.get(v, 1e18): D[v] = nc; prev[v] = (u, l, wid); heapq.heappush(pq, (nc, v))
    if B not in D: raise SystemExit('no path to %s' % (B,))
    out = []; u = B
    while u != A: pu, l, wid = prev[u]; out.append((pu, u, l, wid)); u = pu
    return out[::-1]
S = split(snap((sla, slo), shd), 's'); targets = []
for v in V: targets.append(split(snap(v[:2], v[2] if len(v) > 2 else None, main), 'v'))
if end: targets.append(split(snap(end[:2], end[2] if len(end) > 2 else None), 'e'))
if loop: targets.append(S)
segs = []; cur = S
for T in targets: segs += path(cur, T); cur = T
L = sum(s[2] for s in segs); print('%s: %.3f km' % (name, L / 1000))
used = []
for s in segs:
    if not used or used[-1][0] != s[3]: used.append([s[3], 0.0])
    used[-1][1] += s[2]
for wid, l in used:
    t = W[wid].get('tags', {}); print('  %11d %6.0f m %-9s %-14s %-4s %-4s %s' % (wid, l, t.get('ref', ''), t.get('highway', ''), t.get('bridge', '') and 'br' + t.get('layer', ''), t.get('tunnel', '') and 'tu' + t.get('layer', ''), t.get('name', '')[:30]))
pts = [segs[0][0]] + [s[1] for s in segs]; wp = [pts[0]]; acc = 0
for p, q in zip(pts, pts[1:]):
    acc += dist(p, q)
    if acc >= step: wp.append(q); acc = 0
if wp[-1] != pts[-1]: wp.append(pts[-1])
os.makedirs('work/r84/lay', exist_ok=True)
json.dump({'name': name, 'km': L / 1000, 'loop': loop, 'wp': [[round(p[0], 6), round(p[1], 6)] for p in wp], 'ways': [u[0] for u in used], 'line': [[round(p[0], 7), round(p[1], 7)] for p in pts]}, open('work/r84/lay/%s.json' % name, 'w'))
print('waypoints', len(wp))
