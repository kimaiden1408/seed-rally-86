# Round 67: an aerial picture round a point, to read where a painted start line is (viewed only: nothing of it is
# shipped). Tiles cached in work/r67/imgtiles (untrusted: only decoded as images). Draws the map's raceway/road lines
# given (overpass ids) and a grid every `grid` m with its labels, so a pixel can be read back as lat/lon.
# python3 -I img.py out.png lat lon [--z 19] [--n 3] [--src esri|gsi] [--ways id,id] [--mark lat,lon ...] [--grid 25]
import sys, os, math, io, urllib.request, hashlib
sys.path.insert(0, '/home/claude/sr86/notes/r67')
from PIL import Image, ImageDraw
CACHE = '/home/claude/sr86/work/r67/imgtiles'
SRC = {'esri': 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
       'gsi': 'https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg'}
def qk(z, x, y):
    q = ''
    for i in range(z, 0, -1):
        d = 0; m = 1 << (i - 1)
        if x & m: d += 1
        if y & m: d += 2
        q += str(d)
    return q
def tile(src, z, x, y):
    u = ('https://ecn.t%d.tiles.virtualearth.net/tiles/a%s.jpeg?g=1' % ((x + y) % 4, qk(z, x, y))) if src == 'bing' else SRC[src].format(z=z, x=x, y=y); f = os.path.join(CACHE, hashlib.sha1(u.encode()).hexdigest() + '.img')
    if not os.path.exists(f):
        b = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'SeedRally86-test/67'}), timeout=40).read(); open(f, 'wb').write(b)
    return Image.open(f).convert('RGB')
def px(la, lo, z):
    n = 2 ** z; x = (lo + 180) / 360 * n; s = math.sin(math.radians(la)); y = (0.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * n
    return x * 256, y * 256
def ll(X, Y, z):
    n = 2 ** z; lo = X / 256 / n * 360 - 180; yy = math.pi * (1 - 2 * Y / 256 / n); return math.degrees(math.atan(math.sinh(yy))), lo
a = sys.argv[1:]; out, la, lo = a[0], float(a[1]), float(a[2]); opt = {}
k = 3
while k < len(a):
    if a[k] == '--mark': opt.setdefault('mark', []).append(tuple(map(float, a[k+1].split(',')))); k += 2
    else: opt[a[k][2:]] = a[k+1]; k += 2
z = int(opt.get('z', 19)); n = int(opt.get('n', 3)); src = opt.get('src', 'esri'); grid = float(opt.get('grid', 25))
cx, cy = px(la, lo, z); tx0, ty0 = int(cx // 256) - n // 2, int(cy // 256) - n // 2
img = Image.new('RGB', (256 * n, 256 * n))
for i in range(n):
    for j in range(n): img.paste(tile(src, z, tx0 + i, ty0 + j), (i * 256, j * 256))
X0, Y0 = tx0 * 256, ty0 * 256; d = ImageDraw.Draw(img)
mpp = 156543.03392 * math.cos(math.radians(la)) / 2 ** z
if 'ways' in opt:
    from ovp import overpass
    J = overpass(f'[out:json][timeout:60];way(id:{opt["ways"]});out geom;')
    for e in J['elements']:
        P = [px(p['lat'], p['lon'], z) for p in e['geometry']]; d.line([(x - X0, y - Y0) for x, y in P], fill=(0, 255, 255), width=1)
for m in opt.get('mark', []):
    x, y = px(m[0], m[1], z); x -= X0; y -= Y0; d.ellipse([x - 4, y - 4, x + 4, y + 4], outline=(255, 0, 255), width=2)
# a grid every `grid` m (approx, in pixels) with lat/lon labels at its lines
step = grid / mpp
for g in range(0, 256 * n, max(8, int(step))):
    d.line([(g, 0), (g, 256 * n)], fill=(255, 255, 0), width=1); d.line([(0, g), (256 * n, g)], fill=(255, 255, 0), width=1)
    gla, glo = ll(X0 + g, Y0 + g, z); d.text((g + 2, 2), '%.6f' % glo, fill=(255, 255, 0)); d.text((2, g + 2), '%.6f' % gla, fill=(255, 255, 0))
img.save(out)
print('saved', out, 'm/px %.3f' % mpp, 'origin', X0, Y0, 'z', z, 'grid px', round(step, 1))
