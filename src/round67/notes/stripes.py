import sys; sys.path.insert(0, "/home/claude/sr86/notes/r67")
# Round 67: painted lines across a straight, found in an aerial picture (viewed only, nothing of it shipped): the picture's
# brightness sampled along the map's line of the track and along lines beside it (offsets across, metres), every 5 cm;
# a stripe brighter than the asphalt around it at most offsets is a line across the track. Prints each such stripe's
# place along the line (from the way's first point), its latitude and longitude on the map's line, and at which offsets
# it shows. Tiles as img.py's (cached in work/r67/imgtiles; untrusted: only decoded as images).
# usage: python3 -I stripes.py wayid [--src bing] [--z 20] [--off -5,-2.5,0,2.5,5] [--from m] [--to m] [--k 18]
import os, math, hashlib, urllib.request, io
from PIL import Image
from ovp import overpass
CACHE = '/home/claude/sr86/work/r67/imgtiles'
SRC = {'esri': 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'}
def qk(z, x, y):
    q = ''
    for i in range(z, 0, -1):
        d = 0; m = 1 << (i - 1)
        if x & m: d += 1
        if y & m: d += 2
        q += str(d)
    return q
TILES = {}
def tile(src, z, x, y):
    key = (src, z, x, y)
    if key in TILES: return TILES[key]
    u = ('https://ecn.t%d.tiles.virtualearth.net/tiles/a%s.jpeg?g=1' % ((x + y) % 4, qk(z, x, y))) if src == 'bing' else SRC[src].format(z=z, x=x, y=y)
    f = os.path.join(CACHE, hashlib.sha1(u.encode()).hexdigest() + '.img')
    if not os.path.exists(f):
        b = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'SeedRally86-test/67'}), timeout=40).read(); open(f, 'wb').write(b)
    im = Image.open(f).convert('L'); TILES[key] = im; return im
def gpx(la, lo, z):
    n = 2 ** z; x = (lo + 180) / 360 * n; s = math.sin(math.radians(la)); y = (0.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * n
    return x * 256, y * 256
def lum(src, z, X, Y):  # bilinear brightness at global pixel (X, Y)
    x0, y0 = int(math.floor(X)), int(math.floor(Y)); fx, fy = X - x0, Y - y0; v = 0.0
    for dx, dy, w in ((0, 0, (1 - fx) * (1 - fy)), (1, 0, fx * (1 - fy)), (0, 1, (1 - fx) * fy), (1, 1, fx * fy)):
        gx, gy = x0 + dx, y0 + dy; t = tile(src, z, gx // 256, gy // 256); v += w * t.getpixel((gx % 256, gy % 256))
    return v
a = sys.argv[1:]; wid = a[0]; opt = {}
k = 1
while k < len(a): opt[a[k][2:]] = a[k + 1]; k += 2
src = opt.get('src', 'bing'); z = int(opt.get('z', 20)); offs = [float(v) for v in opt.get('off', '-5,-2.5,0,2.5,5').split(',')]
J = overpass(f'[out:json][timeout:60];way(id:{wid});out geom;'); G = [(p['lat'], p['lon']) for p in J['elements'][0]['geometry']]
la0 = G[0][0]; mx = 111320 * math.cos(math.radians(la0)); my = 110574
P = [((lo - G[0][1]) * mx, (la - G[0][0]) * my) for la, lo in G]  # east, north metres
cum = [0.0]
for i in range(1, len(P)): cum.append(cum[-1] + math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
s0, s1 = float(opt.get('from', 0)), float(opt.get('to', cum[-1])); ds = 0.05
def at(s):
    for i in range(1, len(P)):
        if cum[i] >= s or i == len(P) - 1:
            t = (s - cum[i - 1]) / ((cum[i] - cum[i - 1]) or 1e-9); e = P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t; n = P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t
            L = math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]) or 1; return e, n, (P[i][0] - P[i - 1][0]) / L, (P[i][1] - P[i - 1][1]) / L
S = []; s = s0
while s <= s1: S.append(s); s += ds
prof = {}
for o in offs:
    row = []
    for s in S:
        e, n, ue, un = at(s); e2, n2 = e + un * o, n - ue * o  # (offset to the right of the way's direction)
        la, lo = G[0][0] + n2 / my, G[0][1] + e2 / mx; X, Y = gpx(la, lo, z); row.append(lum(src, z, X, Y))
    prof[o] = row
K = int(opt.get('k', 18))  # brighter than the median of the 2 m around by this much
def stripes(row):
    out = []; m = len(row); h = int(1.0 / ds)
    for i in range(m):
        w = sorted(row[max(0, i - h):i + h + 1]); med = w[len(w) // 2]; out.append(row[i] - med)
    return out
D = {o: stripes(prof[o]) for o in offs}
# runs where most offsets are bright together
m = len(S); i = 0; found = []
while i < m:
    cnt = sum(1 for o in offs if D[o][i] > K)
    if cnt >= max(2, len(offs) - 1):
        j = i
        while j + 1 < m and sum(1 for o in offs if D[o][j + 1] > K) >= max(2, len(offs) - 1): j += 1
        c = (i + j) // 2; e, n, _, _ = at(S[c]); la, lo = G[0][0] + n / my, G[0][1] + e / mx
        shows = [o for o in offs if max(D[o][i:j + 1]) > K]
        found.append((S[i], S[j], la, lo, shows, max(max(D[o][i:j + 1]) for o in offs)))
        i = j + 1
    else: i += 1
print('way', wid, 'length %.1f m' % cum[-1], 'sampled %.1f to %.1f m, every %.2f m, offsets %s' % (s0, s1, ds, offs))
for f in found: print('  line across %.2f to %.2f m (%.2f m wide) at %.7f,%.7f  shows at %s  contrast %.0f' % (f[0], f[1], f[1] - f[0] + ds, f[2], f[3], f[4], f[5]))
