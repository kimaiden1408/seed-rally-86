# heights at points from the terrain tiles the game uses (AWS terrarium, z14..15; Mapterhorn webp where finer), bilinear
import sys, math, os, hashlib, urllib.request, io
from PIL import Image
C = '/home/claude/sr86/work/r67/dem'
def tile(z, x, y, src):
    u = (f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png' if src == 'aws' else f'https://tiles.mapterhorn.com/{z}/{x}/{y}.webp')
    f = os.path.join(C, hashlib.sha1(u.encode()).hexdigest())
    if not os.path.exists(f): open(f, 'wb').write(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'SeedRally86-test/67'}), timeout=40).read())
    return Image.open(f).convert('RGB')
def h(la, lo, z=15, src='aws'):
    n = 2 ** z; X = (lo + 180) / 360 * n * 256; s = math.sin(math.radians(la)); Y = (0.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * n * 256
    sz = 256 if src == 'aws' else 512
    if src != 'aws': X *= 2; Y *= 2
    def v(px, py):
        T = tile(z, int(px // sz), int(py // sz), src); r, g, b = T.getpixel((int(px % sz), int(py % sz))); return r * 256 + g + b / 256 - 32768
    x0, y0 = math.floor(X - 0.5), math.floor(Y - 0.5); fx, fy = X - 0.5 - x0, Y - 0.5 - y0
    return (v(x0, y0) * (1 - fx) * (1 - fy) + v(x0 + 1, y0) * fx * (1 - fy) + v(x0, y0 + 1) * (1 - fx) * fy + v(x0 + 1, y0 + 1) * fx * fy)
if __name__ == '__main__':
    src = os.environ.get('SRC', 'aws'); z = int(os.environ.get('Z', 15))
    for p in sys.argv[1:]:
        la, lo = map(float, p.split(',')); print(p, round(h(la, lo, z, src), 1), 'm', round(h(la, lo, z, src) / 0.3048), 'ft')
