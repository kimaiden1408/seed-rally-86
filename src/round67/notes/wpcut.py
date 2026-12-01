# Round 67: waypoints from a planned route (harness/plan67.js's json: line [lat, lon, metres along], every point of it)
# from exactly `a` m to exactly `b` m along it (interpolated), every `step` m between (so they lie on the roads it took)
import sys, json
P = json.load(open(sys.argv[1])); a, b, step = float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4])
L = P['line']
def at(d):
    for k in range(1, len(L)):
        if L[k][2] >= d:
            p, q = L[k-1], L[k]; t = (d - p[2]) / ((q[2] - p[2]) or 1e-9)
            return (p[0] + (q[0]-p[0])*t, p[1] + (q[1]-p[1])*t)
    return (L[-1][0], L[-1][1])
ds = [a]; d = a + step
while d < b - step * 0.4: ds.append(d); d += step
ds.append(b)
out = [at(x) for x in ds]
txt = ';'.join(f'{p[0]:.7f},{p[1]:.7f}' for p in out)
if len(sys.argv) > 5: open(sys.argv[5], 'w').write(txt)
print(len(out), 'points', a, '-', b, 'm; start', '%.7f,%.7f' % out[0], 'finish', '%.7f,%.7f' % out[-1])
