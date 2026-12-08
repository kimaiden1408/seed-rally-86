# Round 79: a pixel of an aerial79.py picture back to latitude and longitude. usage: python3 tools/px2ll79.py lat lon z n px py
import sys, math
lat, lon, z, n, px, py = float(sys.argv[1]), float(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), float(sys.argv[5]), float(sys.argv[6])
s = math.sin(math.radians(lat)); fx = (lon + 180) / 360 * 2 ** z; fy = (0.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * 2 ** z
tx0, ty0 = int(fx) - n // 2, int(fy) - n // 2; X = tx0 + px / 256; Y = ty0 + py / 256
lo = X / 2 ** z * 360 - 180; la = math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * Y / 2 ** z))))
print('%.7f,%.7f' % (la, lo))
