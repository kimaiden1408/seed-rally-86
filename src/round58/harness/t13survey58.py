# Round 58: the Nordschleife's T13 measured - its straight, its pit stop area, the building and what stands in it - from
# the Rhineland-Palatinate survey's open data (orthophoto DOP20 2023, 20 cm; surface model DOM1 and terrain model DGM1
# 2025, 1 m: (c) GeoBasis-DE / LVermGeoRP 2026, dl-de/by-2-0, www.lvermgeo.rlp.de) and the map (OpenStreetMap). Reads the
# survey crops and the map extract in work/r58 (see the round's README); writes work/r58/t13_survey.json in latitude and
# longitude (each pack's frame is applied by enrich58.py) and work/r58/t13_dgm.npz (the terrain model, smoothed, for the
# stop area's heights). Run with python3 -I from /home/claude/sr86.
import json, sys, math
import numpy as np
from scipy.ndimage import median_filter, gaussian_filter
sys.path.insert(0, 'harness')
from ustrip58 import Strip, lineU, U, E0, N0, DGM, DOM, OE, ON, hs, ways
from utm58 import inv
W58 = 'work/r58/'
def ll(e, n): return list(inv(E0 + e, N0 + n))
def sm(lo, hi, x): t = min(1, max(0, (x - lo) / (hi - lo))); return t * t * (3 - 2 * t)
P = lineU([799394495, 41395668, 41395670, 41395673, 1009142894]); S = Strip(P)
def at(s, o): E, N = S.at(s, o); return float(E[0]), float(N[0])
out = {'src': '©GeoBasis-DE / LVermGeoRP 2026, dl-de/by-2-0, www.lvermgeo.rlp.de [Daten bearbeitet] (DOP20 2023, DOM1 2025, DGM1 2025); OpenStreetMap contributors (ODbL)'}

# ---- the straight: the track's centre and width, between its white lines, every 2 m ----
R = np.load(W58 + 'track_lines_raw.npy'); s_all = R[:, 0]; c_all = (R[:, 2] + R[:, 3]) / 2; w_all = R[:, 2] - R[:, 3]
ok = ~np.isnan(c_all) & (w_all > 7.0) & (w_all < 10.6) & ~((s_all >= 411) & (s_all <= 431)) & ~((s_all >= 531) & (s_all <= 558))
cm = median_filter(np.where(ok, c_all, np.nan_to_num(c_all)), 9); wm = median_filter(np.where(ok, w_all, np.nan_to_num(w_all)), 9)
ok &= (abs(c_all - cm) < 0.3) & (abs(w_all - wm) < 0.4)
ss = np.arange(318, 703, 1.0); C = np.interp(ss, s_all[ok], c_all[ok]); Wd = np.interp(ss, s_all[ok], w_all[ok])
box = lambda A, r: np.convolve(np.pad(A, r, mode='edge'), np.ones(2 * r + 1) / (2 * r + 1), mode='valid')
C = box(C, 4); Wd = box(Wd, 4)
NE = lambda s: float(np.interp(s, ss, C)) - float(np.interp(s, ss, Wd)) / 2   # (the north-east white line's middle)
# (the barrier on the north-east side, from the surface model - laser heights, 1 m cells - against the white line: the
# pit wall's middle 0.67 m beyond the line's middle (s 415-622, the map's wall), the guard rail's face 0.50 m beyond it
# (s 326-415, the map's rail, by the pit entry lane). The course there ends 0.12 m short of the barrier's face, so its
# verge beyond the line's outer edge (0.065 m out from its middle) is that much narrower than the usual 1.2 m; on the
# south-west side the usual 1.2 m (the photo: a light band some 1.3 m wide beyond the line, then grass))
G_WALL, G_RAIL, T_WALL = 0.67, 0.50, 0.30
V_WALL = round(G_WALL - T_WALL / 2 - 0.065 - 0.12, 3); V_RAIL = round(G_RAIL - 0.065 - 0.12, 3)
def vr_at(s):
    if s < 322 or s > 628: return 1.2
    if s < 326: return 1.2 + (V_RAIL - 1.2) * (s - 322) / 4
    if s <= 415: return V_RAIL
    if s <= 622: return V_WALL
    return V_WALL + (1.2 - V_WALL) * (s - 622) / 6
fix = {'ll': [], 'w': [], 'k': [], 'c': [], 'vl': [], 'vr': []}
for s in np.arange(320, 701, 2.0):
    c = float(np.interp(s, ss, C)); w = float(np.interp(s, ss, Wd)); k = sm(320, 332, s) * (1 - sm(680, 700, s))
    fix['ll'].append(ll(*at(s, c))); fix['w'].append(round(w, 2)); fix['k'].append(round(k, 3)); fix['c'].append(round(c, 2)); fix['vl'].append(1.2); fix['vr'].append(round(vr_at(s), 3))
# (its surface's height along it: the terrain model where that is the surface, the surface model on a bridge's deck -
# not where something stands over it, the footbridge by the pit entry - in between from either side; eased over 10 m)
yy = []
for p in fix['ll']:
    q = U(*p); g = float(hs(DGM, [q[0]], [q[1]])[0]); m = float(hs(DOM, [q[0]], [q[1]])[0]); nd = m - g
    yy.append(g if abs(nd) < 0.3 else m if nd > 2.0 else float('nan'))
yy = np.array(yy); good = ~np.isnan(yy)
for it in range(2):
    idx = np.arange(len(yy)); ref = np.interp(idx, idx[good], yy[good]); med = median_filter(ref, 9)
    good &= abs(yy - med) < 0.3
yi = np.interp(np.arange(len(yy)), np.arange(len(yy))[good], yy[good]); yi = box(yi, 2)
fix['y'] = [round(float(v), 2) for v in yi]
print('fix heights: %d of %d measured, the rest between them; %.2f..%.2f' % (int(good.sum()), len(yy), yi.min(), yi.max()))
out['fix'] = [fix]
print('fix: centre %+.2f..%+.2f m from the map line, width %.2f..%.2f m' % (min(fix['c']), max(fix['c']), min(fix['w']), max(fix['w'])))

# ---- the pit stop area: its far side (south-east to north-west), its side by the track, its painted lines ----
A = np.array([63.82, -49.03]); u = np.array([-0.71875956, 0.69525873]); v = np.array([0.69525873, 0.71875956]); LST = 114.17
def stand(t, vv): p = A + u * t + v * vv; return float(p[0]), float(p[1])
vf = lambda t: -2.1 + 0.0135 * t   # the building's front face (surface model), from the map's outline of its seats
far = [at(s, o) for s, o in ((296, -14.0), (300, -12.4), (305, -10.6), (310, -9.5), (315, -8.9), (320, -8.7))]  # (the exit lane's mouth off Hohenrain)
for s in np.arange(326, 405, 4.0): far.append(at(s, -8.7 + (-9.25 + 8.7) * sm(352, 364, s)))
far += [at(408, -9.5), at(412, -10.4)]
far += [(81.5, -67.5), (77.6, -64.0), (73.6, -60.0), (70.0, -57.0), (67.5, -55.0), (64.5, -52.0)]
far += [stand(0, vf(0)), stand(LST, vf(LST)), stand(LST, vf(LST) + 12.9)]
# (behind the building's north-west end, to the wall at the back of the forecourt, along it, the gate, the wall of the exit)
def inner(pts, side):  # a wall's line moved 0.3 m to one side (its face)
    P2 = np.array(pts, float); outp = []
    for k in range(len(P2)):
        a = P2[max(0, k - 1)]; b = P2[min(len(P2) - 1, k + 1)]; d = b - a; d /= np.linalg.norm(d); n = np.array([-d[1], d[0]]) * side
        outp.append((float(P2[k][0] + n[0] * 0.3), float(P2[k][1] + n[1] * 0.3)))
    return outp
Wy = ways(); wl = lambda i: [U(q['lat'], q['lon']) for q in Wy[i]['geometry']]
rw = wl(1501045511); rw = rw if rw[0][0] > rw[-1][0] else rw[::-1]  # east to west: (12.08,36.29) ... (-32.49,43.58)
far += inner([p for p in rw if p[0] < -8], 1)
far += [(-34.0, 47.2)]
ew = wl(371750395)   # (-25.19,53.99), (-44.18,47.94), (-49.39,48.5), (-55.27,50.06), (-73.02,73.89), (-84.92,92.22)
far += inner(ew[1:], 1)   # (its face toward the exit lane, south-west of it)
out_far = [ll(*p) for p in far]
side = [at(s, -4.2 - 0.4 * sm(296, 330, s)) for s in np.arange(296, 623, 4.0)] + [at(s, -3.9) for s in np.arange(628, 661, 4.0)]
poly = side + far[::-1]
# (where the outline crosses itself it is wrong: check)
def segx(a, b, c, d):
    def cr(o, p, q): return (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0])
    return cr(a, b, c) * cr(a, b, d) < 0 and cr(c, d, a) * cr(c, d, b) < 0
n = len(poly); bad = [(i, j) for i in range(n) for j in range(i + 2, n) if not (i == 0 and j == n - 1) and segx(poly[i], poly[(i + 1) % n], poly[j], poly[(j + 1) % n])]
print('stop area outline: %d points, %d crossings' % (n, len(bad)), bad[:5])
area = 0.5 * abs(sum(poly[i][0] * poly[(i + 1) % n][1] - poly[(i + 1) % n][0] * poly[i][1] for i in range(n)))
mk = [{'ll': [ll(*at(s, o)) for s, o in ((448, -11.4), (475, -11.6), (500, -12.0), (525, -12.5), (562, -12.7))], 'w': 0.12},
      {'ll': [ll(*at(s, o)) for s, o in ((448, -14.0), (500, -14.2))], 'w': 0.12, 'dash': [3.0, 3.0]}]
out['apr'] = [{'id': 't13', 'name': 'Pitstop Area T13', 'far': out_far, 'poly': [ll(*p) for p in poly], 'mk': mk, 'nf': 1, 'area': round(area)}]
print('stop area: %.0f m2' % area)

# ---- the building (Tribuene 13, the Test & Performance Center): its footprint and heights from the 2025 surface model ----
def dgm(e, n): return float(hs(DGM, [e], [n])[0])
st = {'f': [ll(*stand(0, vf(0))), ll(*stand(LST, vf(LST)))], 'b': [ll(*stand(0, vf(0) + 12.9)), ll(*stand(LST, vf(LST) + 12.9))],
      'yf': [round(624.97 - 6 * 0.0305, 2), round(624.97 + (LST - 6) * 0.0305, 2)], 'yb': [round(629.97 - 6 * 0.0325, 2), round(629.97 + (LST - 6) * 0.0325, 2)],
      'gb': [round(dgm(*stand(t, vf(t) + 14.0)), 2) for t in np.linspace(0, LST, 12)], 'gf': [round(dgm(*stand(t, vf(t) - 1.0)), 2) for t in np.linspace(0, LST, 12)],
      'vom': [round(LST / 5 * (k + 0.5), 1) for k in range(5)], 'pv': 1, 'len': round(LST, 2), 'dep': 12.9, 'name': 'Tribüne 13 (Test & Performance Center | T13)'}
out['stand'] = [st]
print('building: front top %.2f..%.2f, back top %.2f..%.2f, ground behind %s' % (st['yf'][0], st['yf'][1], st['yb'][0], st['yb'][1], st['gb']))

# ---- what stands in it ----
obj = []
pad = [(-26.85, 40.35), (-17.85, 28.65), (-27.45, 19.8), (-37.35, 31.05)]
obj.append({'k': 'pad', 'll': [ll(*p) for p in pad], 'note': 'fuel pad, concrete'})
pc = np.array([-29.25, 30.15]); pa = np.array([0.66, -0.75]); pa /= np.linalg.norm(pa)
obj.append({'k': 'pump', 'a': ll(*(pc - pa * 2.5)), 'b': ll(*(pc + pa * 2.5)), 'w': 1.2, 'n': 2, 'y': round(dgm(*pc), 2)})
ch = np.array([43.68, -32.62]); tq = float((ch - A) @ u)
for d in (-1.2, 1.2):
    c = A + u * (tq + d) + v * (vf(tq + d) - 0.65); obj.append({'k': 'charger', 'c': ll(*c), 'f': ll(*(c - v)), 'y': round(dgm(*c), 2)})
obj.append({'k': 'footbridge', 'a': ll(72.0, -59.5), 'b': ll(93.25, -90.75), 'w': 2.2, 'yd': 623.9, 'yt': 626.4, 'ga': round(dgm(72.0, -59.5), 2), 'gb': round(dgm(93.25, -90.75), 2)})
cc = np.array([0.5, 40.0]); obj.append({'k': 'cabin', 'a': ll(*(cc - u * 3.25)), 'b': ll(*(cc + u * 3.25)), 'w': 3.0, 'h': 2.9, 'y': round(dgm(*cc), 2), 'note': 'toilets'})
# (the start and finish line of the record laps and the industry's timed laps, across the track: 'Start-Ziel T13')
cS = float(np.interp(452.0, ss, C)); wS = float(np.interp(452.0, ss, Wd))
obj.append({'k': 'line', 'a': ll(*at(452.0, cS + wS / 2 + 0.1)), 'b': ll(*at(452.0, cS - wS / 2 - 0.1)), 'w': 0.3})
out['obj'] = obj
out['bar'] = [{'k': 'wall', 'll': [ll(*p) for p in rw], 'h': 3.0, 'wt': 'retaining', 'id': 1501045511},
              # (the map's pit wall and guard rail, where the surface model has them: the pack's own lines replaced)
              {'k': 'wall', 'rep': 367658600, 'll': [ll(*at(s, NE(s) - G_WALL)) for s in np.linspace(415.1, 621.2, 70)], 'g': G_WALL},
              {'k': 'rail', 'rep': 1408425361, 'll': [ll(*at(s, NE(s) - G_RAIL)) for s in np.linspace(325.8, 415.1, 31)], 'g': G_RAIL}]
print('north-east barrier: wall %.2f m beyond the white line (verge %.3f m), rail face %.2f m (verge %.3f m)' % (G_WALL, V_WALL, G_RAIL, V_RAIL))

# ---- the terrain model round it, smoothed (1.5 m), for the stop area's heights ----
g = gaussian_filter(DGM.astype(np.float64), 1.5)
np.savez_compressed(W58 + 't13_dgm.npz', g=g.astype(np.float32), OE=OE, ON=ON, E0=E0, N0=N0)
json.dump(out, open(W58 + 't13_survey.json', 'w'), indent=0)
print('written', W58 + 't13_survey.json')
