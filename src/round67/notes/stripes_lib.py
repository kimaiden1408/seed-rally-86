import sys; sys.path.insert(0, "/home/claude/sr86/notes/r67")
# Round 67: the pieces of stripes.py as functions (aerial tiles, a way's line, brightness along it, lines across it).
# Viewed only: nothing of a picture is shipped. Tiles cached in work/r67/imgtiles (untrusted: only decoded as images).
import os, math, hashlib, urllib.request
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
def lum(src, z, X, Y):
    x0, y0 = int(math.floor(X)), int(math.floor(Y)); fx, fy = X - x0, Y - y0; v = 0.0
    for dx, dy, w in ((0, 0, (1 - fx) * (1 - fy)), (1, 0, fx * (1 - fy)), (0, 1, (1 - fx) * fy), (1, 1, fx * fy)):
        gx, gy = x0 + dx, y0 + dy; t = tile(src, z, gx // 256, gy // 256); v += w * t.getpixel((gx % 256, gy % 256))
    return v
class Way:
    def __init__(self, G):
        self.G = G; self.mx = 111320 * math.cos(math.radians(G[0][0])); self.my = 110574
        self.P = [((lo - G[0][1]) * self.mx, (la - G[0][0]) * self.my) for la, lo in G]; self.cum = [0.0]
        for i in range(1, len(self.P)): self.cum.append(self.cum[-1] + math.hypot(self.P[i][0] - self.P[i - 1][0], self.P[i][1] - self.P[i - 1][1]))
    def at(self, s):
        P, cum = self.P, self.cum
        for i in range(1, len(P)):
            if cum[i] >= s or i == len(P) - 1:
                t = (s - cum[i - 1]) / ((cum[i] - cum[i - 1]) or 1e-9); e = P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t; n = P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t
                L = math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]) or 1; return e, n, (P[i][0] - P[i - 1][0]) / L, (P[i][1] - P[i - 1][1]) / L
    def ll(self, e, n): return self.G[0][0] + n / self.my, self.G[0][1] + e / self.mx
def way(wid):
    J = overpass(f'[out:json][timeout:60];way(id:{wid});out geom;'); return Way([(p['lat'], p['lon']) for p in J['elements'][0]['geometry']])
def along(W, pt):  # (place along the way nearest a point, metres; its distance off the way)
    e0, n0 = (pt[1] - W.G[0][1]) * W.mx, (pt[0] - W.G[0][0]) * W.my; best = None
    for i in range(1, len(W.P)):
        a, b = W.P[i - 1], W.P[i]; dx, dy = b[0] - a[0], b[1] - a[1]; L2 = dx * dx + dy * dy or 1e-9; t = max(0, min(1, ((e0 - a[0]) * dx + (n0 - a[1]) * dy) / L2))
        d = math.hypot(a[0] + dx * t - e0, a[1] + dy * t - n0)
        if best is None or d < best[1]: best = (W.cum[i - 1] + t * math.sqrt(L2), d)
    return best
def scan(W, s0, s1, offs, src, z, K, ds=0.05, need=None):
    S = []; s = s0
    while s <= min(s1, W.cum[-1]): S.append(s); s += ds
    D = {}
    for o in offs:
        row = []
        for s in S:
            e, n, ue, un = W.at(s); la, lo = W.ll(e + un * o, n - ue * o); X, Y = gpx(la, lo, z); row.append(lum(src, z, X, Y))
        h = int(1.0 / ds); out = []
        for i in range(len(row)):
            w = sorted(row[max(0, i - h):i + h + 1]); out.append(row[i] - w[len(w) // 2])
        D[o] = out
    need = need or max(2, len(offs) - 1); m = len(S); i = 0; found = []
    while i < m:
        if sum(1 for o in offs if D[o][i] > K) >= need:
            j = i
            while j + 1 < m and sum(1 for o in offs if D[o][j + 1] > K) >= need: j += 1
            c = (i + j) // 2; e, n, _, _ = W.at(S[c]); la, lo = W.ll(e, n)
            found.append((S[i], S[j], la, lo, [o for o in offs if max(D[o][i:j + 1]) > K], max(max(D[o][i:j + 1]) for o in offs))); i = j + 1
        else: i += 1
    return found
