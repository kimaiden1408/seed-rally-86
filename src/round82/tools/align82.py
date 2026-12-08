# Round 82: does the canopy's gap over the road lie where the game's road is? The canopy height across the road, sampled
# along each normal of the course's line, in wooded stretches (canopy over 6 m on both sides): the gap's middle (between
# where the canopy first rises past half its height each side) against the line's own place.
import sys, math, json, gzip, numpy as np
from scipy import ndimage
sys.path.insert(0, '/home/claude/sr86/tools')
from chm82 import load_pack
name = sys.argv[1]
Z = np.load('/home/claude/sr86/data82/chm/%s.npz' % name); K = load_pack('/home/claude/sr86/work/art81/real/%s.json' % name)
chm = Z['chm'].astype(np.float32); chm[chm == 255] = np.nan; res = float(Z['res']); c = float(Z['c']); m0 = Z['m0']; gx0 = int(Z['gx0']); gy0 = int(Z['gy0'])
ORIG = math.pi * 6378137.0
def px(x, z): X = m0[0] + x / c; Y = m0[1] - z / c; return (X + ORIG) / res - gx0 - 0.5, (ORIG - Y) / res - gy0 - 0.5
RX = np.array(K['r']['x']); RZ = np.array(K['r']['z']); cum = np.concatenate([[0], np.cumsum(np.hypot(np.diff(RX), np.diff(RZ)))])
S = np.arange(20, cum[-1] - 20, 10.0); X = np.interp(S, cum, RX); Zs = np.interp(S, cum, RZ)
X2 = np.interp(S + 2, cum, RX); Z2 = np.interp(S + 2, cum, RZ); X1 = np.interp(S - 2, cum, RX); Z1 = np.interp(S - 2, cum, RZ)
h = np.arctan2(X2 - X1, Z2 - Z1); lx, lz = np.cos(h), -np.sin(h)  # (left of the way along)
off = np.arange(-25, 25.01, 0.5)
P = np.zeros((len(S), len(off)))
for j, o in enumerate(off):
    cc, rr = px(X + lx * o, Zs + lz * o); P[:, j] = ndimage.map_coordinates(np.nan_to_num(chm, nan=-1), [rr, cc], order=1, mode='constant', cval=-1)
good = (P[:, off < -12].mean(1) > 6) & (P[:, off > 12].mean(1) > 6) & (P.min(1) >= 0)
mid = []
for k in np.nonzero(good)[0]:
    p = P[k]; hl = p[off < -12].mean(); hr = p[off > 12].mean(); i0 = np.argmin(np.abs(off))
    # walk out from the line each side to where the canopy passes half the side's height
    L = next((off[j] for j in range(i0, -1, -1) if p[j] >= hl / 2), None); R_ = next((off[j] for j in range(i0, len(off)) if p[j] >= hr / 2), None)
    if L is not None and R_ is not None: mid.append(((L + R_) / 2, R_ - L))
mid = np.array(mid)
print(name, 'wooded samples', good.sum(), 'of', len(S), '| gap middle offset (m, + left): median %.2f, mean %.2f, IQR %.2f..%.2f' % (np.median(mid[:, 0]), mid[:, 0].mean(), *np.percentile(mid[:, 0], [25, 75])), '| gap width median %.1f m' % np.median(mid[:, 1]))
mp = P[good].mean(0); print('  mean profile (every 2.5 m from -25):', ' '.join('%.1f' % v for v in mp[::5]))
