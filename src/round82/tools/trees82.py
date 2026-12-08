# Round 82: each tree from the canopy heights (data82/chm/PACK.npz): its top (a local maximum of the smoothed canopy
# within a window as wide as a crown of its height - Popescu & Wynne's crown-width allometry), its height (the canopy's
# there), its crown (the watershed of the canopy about the tops, counted where the canopy stands over half the top's
# height). -> data82/chm/PACK.trees.npz: x, z (pack metres), h (m), r (crown radius, m), d (distance from the course)
import sys, math, numpy as np
from scipy import ndimage
from skimage.segmentation import watershed
def disk(rp):
    n = int(math.ceil(rp)); y, x = np.mgrid[-n:n + 1, -n:n + 1]; return (x * x + y * y) <= rp * rp + 1e-6
def detect(name, HMIN=3.0):
    Z = np.load('/home/claude/sr86/data82/chm/%s.npz' % name)
    chm = Z['chm'].astype(np.float32); dist = Z['dist']; res = float(Z['res']); c = float(Z['c']); m0 = Z['m0']; gx0 = int(Z['gx0']); gy0 = int(Z['gy0'])
    gp = res * c  # ground metres a pixel
    valid = (chm < 255) & (dist < 255); chm[~valid] = 0
    hs = ndimage.gaussian_filter(chm, 0.85) + np.random.default_rng(1).random(chm.shape, dtype=np.float32) * 1e-3  # (uint8 metres: smoothed, ties broken)
    # window radius by height: crown width CW = 2.515 + 0.00901 H^2 (m; Popescu & Wynne 2004, deciduous) - the window is the crown
    def rad(h): return 0.5 * (2.515 + 0.00901 * h * h)
    bands = [(3, 6), (6, 9), (9, 12), (12, 15), (15, 18), (18, 22), (22, 26), (26, 32), (32, 80)]
    top = np.zeros(chm.shape, bool)
    for lo, hi in bands:
        sel = (hs >= lo) & (hs < hi) & (chm >= HMIN)
        if not sel.any(): continue
        rp = max(1.0, rad(0.5 * (lo + min(hi, 40))) / gp)
        mx = ndimage.maximum_filter(hs, footprint=disk(rp), mode='nearest')
        top |= sel & (hs >= mx - 1e-6)
    ty, tx = np.nonzero(top)
    print(name, 'tops', len(ty), flush=True)
    # crowns: the watershed of the smoothed canopy from the tops, over canopy >= 2 m
    markers = np.zeros(chm.shape, np.int32); markers[ty, tx] = np.arange(1, len(ty) + 1)
    lab = watershed(-hs, markers, mask=hs >= 2.0)
    htop = hs[ty, tx]; lim = np.concatenate([[0], 0.5 * htop]).astype(np.float32)
    inner = (lab > 0) & (hs >= lim[lab])
    area = ndimage.sum(inner, lab, index=np.arange(1, len(ty) + 1)) * gp * gp
    r = np.sqrt(np.maximum(area, 0.3) / math.pi)
    # pack coordinates of each top (pixel centre)
    X = (gx0 + tx + 0.5) * res - math.pi * 6378137.0; Y = math.pi * 6378137.0 - (gy0 + ty + 0.5) * res
    x = (X - m0[0]) * c; z = -(Y - m0[1]) * c
    h = chm[ty, tx]; d = dist[ty, tx].astype(np.float32)
    np.savez_compressed('/home/claude/sr86/data82/chm/%s.trees.npz' % name, x=x.astype(np.float32), z=z.astype(np.float32), h=h.astype(np.float32), hs=htop.astype(np.float32), r=r.astype(np.float32), d=d)
    for a, b in [(0, 15), (15, 60), (60, 120), (120, 200)]:
        m = (d >= a) & (d < b); ring = ((dist >= a) & (dist < b)).sum() * gp * gp / 1e4
        print('  %3d-%3d m: %6d trees, %.1f ha, %.0f/ha, h med %.1f, r med %.2f' % (a, b, m.sum(), ring, m.sum() / max(ring, 1e-6), np.median(h[m]) if m.any() else 0, np.median(r[m]) if m.any() else 0))
if __name__ == '__main__':
    detect(sys.argv[1])
