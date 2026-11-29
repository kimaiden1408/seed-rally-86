# Round 57: the packs' local frame (as rwFrame: Mercator scaled to true metres at the origin), both ways
import math
R = 6378137.0; D2R = math.pi / 180
def merc(lat, lon):
    f = max(-85.05, min(85.05, lat)) * D2R
    return R * lon * D2R, R * math.log(math.tan(math.pi / 4 + f / 2))
class Frame:
    def __init__(s, lat0, lon0): s.m0 = merc(lat0, lon0); s.c = math.cos(lat0 * D2R)
    def xz(s, lat, lon): m = merc(lat, lon); return (m[0] - s.m0[0]) * s.c, -(m[1] - s.m0[1]) * s.c
    def ll(s, x, z):
        mx = x / s.c + s.m0[0]; my = -z / s.c + s.m0[1]
        return (2 * math.atan(math.exp(my / R)) - math.pi / 2) / D2R, mx / R / D2R
