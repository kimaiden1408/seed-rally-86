# Round 67: the game's local frame (rwFrame), distances on the ground, and a course's code (rwCodeOf), in Python
import math
R = 6378137.0
D2R = math.pi / 180
B32 = '0123456789abcdefghjkmnpqrstvwxyz'
def merc(lat, lon):
    f = max(-85.05, min(85.05, lat)) * D2R
    return R * lon * D2R, R * math.log(math.tan(math.pi / 4 + f / 2))
def frame(lat0, lon0):
    m0 = merc(lat0, lon0); c = math.cos(lat0 * D2R)
    def xz(lat, lon):
        m = merc(lat, lon); return (m[0] - m0[0]) * c, -(m[1] - m0[1]) * c
    def ll(x, z):
        mx = x / c + m0[0]; my = -z / c + m0[1]
        return (2 * math.atan(math.exp(my / R)) - math.pi / 2) / D2R, mx / R / D2R
    return xz, ll
def hav(a, b):
    p1, p2 = a[0] * D2R, b[0] * D2R; dp = p2 - p1; dl = (b[1] - a[1]) * D2R
    h = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * 6371008.8 * math.asin(math.sqrt(h))
def jsround(v):  # JavaScript's Math.round
    return math.floor(v + 0.5)
def code_of(kind, laps, wp):
    by = [1, {'p2p': 0, 'rt': 1, 'loop': 2}.get(kind, 0), max(1, min(50, laps or 1))]
    def vi(v):
        v = -2 * v - 1 if v < 0 else 2 * v
        while v >= 128:
            by.append((v & 127) | 128); v = v // 128
        by.append(v)
    vi(len(wp)); la = lo = 0
    for p in wp:
        a = jsround(p[0] * 1e6); b = jsround(p[1] * 1e6); vi(a - la); vi(b - lo); la = a; lo = b
    s = ''; acc = 0; nb = 0
    for b in by:
        acc = acc * 256 + b; nb += 8
        while nb >= 5:
            nb -= 5; s += B32[(acc // 2 ** nb) & 31]; acc %= 2 ** nb
    if nb: s += B32[(acc * 2 ** (5 - nb)) & 31]
    return s
