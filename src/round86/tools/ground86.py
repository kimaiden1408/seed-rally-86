# Round 86: the ground under each land square (tools/scene86.py's): GSI's heights (dem5a, else dem 10 m) every 16 m over the
# square, in decimetres above Tokyo Peil, none where GSI has no height (the sea, rivers, the bay's water) - added to the
# squares' files as 'gd' (51 x 51, row by row from the square's north-west corner going east). usage: python3 tools/ground86.py
import json, math, os, glob, io
from PIL import Image
D = 'work/r86/world/scene'; DEM = 'work/r84/dem'; NET = json.load(open('work/r86/world/shuto_net.json')); O = NET['o']; TS = 800; G = 16; N = TS // G + 1
R = 6378137.0; D2R = math.pi / 180
def merc(la, lo): return R * lo * D2R, R * math.log(math.tan(math.pi / 4 + la * D2R / 2))
M0 = merc(*O); C0 = math.cos(O[0] * D2R)
def ll(x, z): mx = x / C0 + M0[0]; my = -z / C0 + M0[1]; return (2 * math.atan(math.exp(my / R)) - math.pi / 2) / D2R, mx / R / D2R
cache = {}
def tile(kind, z, x, y):
    k = (kind, z, x, y)
    if k in cache: return cache[k]
    fn = os.path.join(DEM, '%s_%d_%d_%d.png' % k); T = None
    if os.path.exists(fn) and os.path.getsize(fn):
        try: T = Image.open(fn).convert('RGB').load()
        except Exception: T = None
    cache[k] = T; return T
def h(la, lo):
    for kind, z in (('dem5a', 15), ('dem', 14)):
        n = 2 ** z; fx = (lo + 180) / 360 * n; fy = (1 - math.log(math.tan(math.radians(la)) + 1 / math.cos(math.radians(la))) / math.pi) / 2 * n
        x, y = int(fx), int(fy); T = tile(kind, z, x, y)
        if T is None: continue
        r, g, b = T[int((fx - x) * 256), int((fy - y) * 256)]; v = r * 65536 + g * 256 + b
        if v == 8388608: continue
        return (v - 16777216 if v > 8388608 else v) * 0.01
    return None
files = sorted(glob.glob(os.path.join(D, 's_*.json'))); nn = 0
for i, f in enumerate(files):
    q = json.load(open(f)); x0, z0 = q['a'] * TS, q['b'] * TS; gd = []
    for j in range(N):
        for k in range(N):
            v = h(*ll(x0 + k * G, z0 + j * G)); gd.append(-32768 if v is None else round(v * 10))
    q['gd'] = gd; nn += sum(1 for v in gd if v != -32768); open(f, 'w').write(json.dumps(q, separators=(',', ':')))
    if i % 100 == 0: print(i, len(files), flush=True)
print('ground points', nn)
