# Round 84: ground heights from GSI's 5 m elevation tiles (dem5a, Tokyo Peil; dem10b where none), cached.
import math, os, io, urllib.request
from PIL import Image
C = {}; DIR = 'work/r84/dem'
def tile(kind, z, x, y):
    k = (kind, z, x, y)
    if k in C: return C[k]
    fn = os.path.join(DIR, '%s_%d_%d_%d.png' % k)
    if not os.path.exists(fn):
        try: open(fn, 'wb').write(urllib.request.urlopen(urllib.request.Request('https://cyberjapandata.gsi.go.jp/xyz/%s_png/%d/%d/%d.png' % k, headers={'user-agent': 'SeedRally86-test/84'}), timeout=60).read())
        except Exception: open(fn, 'wb').write(b'')
    b = open(fn, 'rb').read(); C[k] = Image.open(io.BytesIO(b)).convert('RGB').load() if b else None; return C[k]
def h(la, lo):
    for kind, z in (('dem5a', 15), ('dem10b', 14)):
        n = 2 ** z; fx = (lo + 180) / 360 * n; fy = (1 - math.log(math.tan(math.radians(la)) + 1 / math.cos(math.radians(la))) / math.pi) / 2 * n
        x, y = int(fx), int(fy); px, py = int((fx - x) * 256), int((fy - y) * 256); T = tile(kind, z, x, y)
        if T is None: continue
        r, g, b = T[px, py]; v = r * 65536 + g * 256 + b
        if v == 8388608: continue
        return (v - 16777216 if v > 8388608 else v) * 0.01
    return None
