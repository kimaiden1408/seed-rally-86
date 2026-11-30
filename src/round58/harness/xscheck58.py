# Round 58 (harness/xscheck58.py): what stands over T13's pit lane, from rayprobe58.js's output on the cross-sections
# (work/r58/probe/xs_pts.json: every 10 m from s 440 to 590, every 0.25 m from o -2 to -12). For each place on a pit
# lane's surface, every surface the ray met above the lane's own mesh is sorted as the stop area's paint (drawn 14 mm up,
# white), the fuel pad's concrete (8 mm up), or anything else - the land, the track's roadside strip, a wall.
# Usage: python3 -I harness/xscheck58.py work/r58/probe/xs_final.json [more probe outputs...]
import sys, json, collections

def kind(h, ly):
    up, vc = h['y'] - ly, h['vc']
    if h['rw'] == 'lines' or (vc == '0.81,0.81,0.78' and 0.010 <= up <= 0.018): return 'paint'
    if vc == '0.49,0.47,0.42' and 0.005 <= up <= 0.011: return 'fuel pad'
    return 'other'

for f in sys.argv[1:]:
    res = json.load(open(f))['res']; lane = [r for r in res if r['lane'] is not None]
    n, kinds, worst, spots = 0, collections.Counter(), 0.0, []
    for r in lane:
        top = [h for h in r['hits'] if h['rw'] == 'pitlane']
        if not top: continue
        n += 1; ly = max(h['y'] for h in top); ks = set()
        for h in r['hits']:
            if h['rw'] == 'pitlane' or h['y'] <= ly + 0.001: continue
            k = kind(h, ly); ks.add(k)
            if k == 'other': worst = max(worst, h['y'] - ly); spots.append((r['s'], r['o'], round(h['y'] - ly, 3)))
        for k in ks: kinds[k] += 1
    ss = sorted(set(s for s, o, u in spots))
    print('%s: %d places on the lane; with paint over it %d, the fuel pad %d, anything else %d%s' % (f, n, kinds['paint'], kinds['fuel pad'], kinds['other'],
          (' (up to %.3f m, at s %s)' % (worst, ', '.join(str(s) for s in ss))) if spots else ''))
