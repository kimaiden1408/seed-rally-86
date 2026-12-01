# turning per km along a plan (plan67 json): where a road's bends are, km by km, and the height isn't known here
import sys, json, math
P = json.load(open(sys.argv[1])); pts = P['pts']
def hd(a, b): return math.atan2((b[1]-a[1])*math.cos(math.radians(a[0])), b[0]-a[0])
tot = {}
for i in range(1, len(pts) - 1):
    d = hd(pts[i], pts[i+1]) - hd(pts[i-1], pts[i]); d = (d + math.pi) % (2*math.pi) - math.pi
    km = int(pts[i][2] // 1000); tot[km] = tot.get(km, 0) + abs(math.degrees(d))
for k in sorted(tot): print(k, round(tot[k]), pts[min(len(pts)-1, (k*1000)//200)][:2])
