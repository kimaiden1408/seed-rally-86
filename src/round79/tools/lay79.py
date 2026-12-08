# Round 79: a circuit layout's lap found on the map's raceway ways (the Overpass geometry kept by rw79_ways.py): from the
# start point, through each "via" way in its own direction, in order, and back to the start, each leg the shortest path
# (one-way ways kept to their direction; pit lanes and "avoid" ways four times their length). Prints the lap's length,
# the ways it runs along, and waypoints every ~step metres for the game's builder; writes work/r79/lay/<name>.json.
# usage: python3 tools/lay79.py name venue "lat,lon" via1,via2,... [--avoid id,id] [--step 220]
import sys, json, math, heapq, os
args = sys.argv[1:]; name, venue, start, vias = args[0], args[1], tuple(map(float, args[2].split(','))), [int(x) for x in args[3].split(',') if x]
avoid = set(); step = 220.0
if '--avoid' in args: avoid = {int(x) for x in args[args.index('--avoid') + 1].split(',')}
if '--step' in args: step = float(args[args.index('--step') + 1])
d = json.load(open('work/r79/ways/%s.json' % venue)); W = {e['id']: e for e in d['elements']}
lat0 = start[0]; KX = 111320 * math.cos(math.radians(lat0)); KZ = 110540
key = lambda g: (round(g['lat'], 7), round(g['lon'], 7))
def dist(a, b): return math.hypot((b[1] - a[1]) * KX, (b[0] - a[0]) * KZ)
G = {}; E = {}  # adjacency: node -> list of (node, length, way id)
def add(a, b, wid, pen):
    l = dist(a, b); G.setdefault(a, []).append((b, l * pen, l, wid)); G.setdefault(b, G.get(b, []))
for wid, e in W.items():
    t = e.get('tags', {}); g = e.get('geometry', [])
    if len(g) < 2 or t.get('area') == 'yes': continue
    pit = t.get('raceway') in ('pit_lane', 'pitlane') or any(s in t.get('name', '').lower() for s in ('pit', 'box'))
    pen = (4 if pit else 1) * (4 if wid in avoid else 1); one = t.get('oneway') == 'yes'
    for a, b in zip(g, g[1:]):
        A, B = key(a), key(b); add(A, B, wid, pen)
        if not one: add(B, A, wid, pen)
def nearest_edge(p):
    best = None
    for a, lst in G.items():
        for b, c, l, wid in lst:
            ax, az = (a[1] - p[1]) * KX, (a[0] - p[0]) * KZ; bx, bz = (b[1] - p[1]) * KX, (b[0] - p[0]) * KZ; dx, dz = bx - ax, bz - az; L2 = dx * dx + dz * dz or 1e-12
            t = max(0, min(1, -(ax * dx + az * dz) / L2)); px, pz = ax + t * dx, az + t * dz; dd = math.hypot(px, pz)
            if best is None or dd < best[0]: best = (dd, a, b, t, wid)
    return best
dd, a, b, t, swid = nearest_edge(start)
S = (round(a[0] + (b[0] - a[0]) * t, 7), round(a[1] + (b[1] - a[1]) * t, 7))
# split the start edge (both directions where two-way)
for (u, v) in [(a, b), (b, a)]:
    for k, (n, c, l, wid) in enumerate(list(G.get(u, []))):
        if n == v and wid == swid:
            G[u].append((S, dist(u, S) * c / max(l, 1e-9), dist(u, S), wid)); G.setdefault(S, []).append((v, dist(S, v) * c / max(l, 1e-9), dist(S, v), wid))
def dijkstra(src, dst):
    q = [(0, src)]; best = {src: (0, None, None)}
    while q:
        c, u = heapq.heappop(q)
        if u == dst: break
        if c > best[u][0] + 1e-9: continue
        for v, cc, l, wid in G.get(u, []):
            nc = c + cc
            if v not in best or nc < best[v][0] - 1e-9: best[v] = (nc, u, wid); heapq.heappush(q, (nc, v))
    if dst not in best: raise SystemExit('no path %s -> %s' % (src, dst))
    path = []; u = dst
    while u != src: c, p, wid = best[u]; path.append((p, u, wid)); u = p
    return path[::-1]
legs = []; cur = S
for vid in vias:
    g = W[vid]['geometry']; first, last = key(g[0]), key(g[-1])
    if cur != first: legs += dijkstra(cur, first)
    for x, y in zip(g, g[1:]): legs.append((key(x), key(y), vid))
    cur = last
legs += dijkstra(cur, S)
L = sum(dist(u, v) for u, v, w in legs)
seq = []
for u, v, w in legs:
    if not seq or seq[-1][0] != w: seq.append([w, 0.0])
    seq[-1][1] += dist(u, v)
print('%s: lap %.0f m on the map, %d ways' % (name, L, len(seq)))
for w, l in seq: print('   %11d %6.0f m %s' % (w, l, W[w].get('tags', {}).get('name', '')))
# waypoints every ~step m along the lap (the start first)
pts = [S]; acc = 0.0
for u, v, w in legs:
    l = dist(u, v); s = 0.0
    while acc + (l - s) >= step:
        f = (s + step - acc) / l; pts.append((round(u[0] + (v[0] - u[0]) * f, 7), round(u[1] + (v[1] - u[1]) * f, 7))); s += step - acc; acc = 0.0
    acc += l - s
os.makedirs('work/r79/lay', exist_ok=True)
json.dump({'name': name, 'venue': venue, 'start': S, 'len': L, 'ways': seq, 'wp': pts}, open('work/r79/lay/%s.json' % name, 'w'))
print('waypoints', len(pts)); print(';'.join('%.7f,%.7f' % p for p in pts))
