# Round 82: a real course's trees as they stand. From Meta's CHMv2 canopy height (1.19 m web-mercator pixels, metres),
# Sentinel-2's leaf-on/leaf-off greenness (leaf82.py, 10 m), and the map's woods, trees and rows (osm82.py):
#  - near the course (to DN m): every crown top the canopy shows (a local maximum within a crown's width for its height),
#    and nearer (to DF m) the canopy filled between them with trees as wide as their height and kind make them, each as
#    tall as the canopy over it; the map's own trees at their surveyed places;
#  - further out (to DG m): the canopy's cover and height in 20 m cells, and how much of it drops its leaves;
#  - each tree's leaf cycle (Sentinel-2) and leaf type (the map's), and its species where the map gives it.
# -> written into the pack (K.veg) as typed columns.  usage: python3 veg82.py PACK [--write]
import sys, os, math, json, gzip, time, base64
import numpy as np, rasterio
from rasterio.windows import Window
from scipy import ndimage
from skimage.segmentation import watershed
sys.path.insert(0, os.path.dirname(__file__))
from chm82 import load_pack, merc, qk_of, ENV, BASE
from matplotlib.path import Path as MPath
RE = 6378137.0; ORIG = math.pi * RE; RES = 2 * ORIG / (256 * 2 ** 17)
DN, DF, DG, GC = 150.0, 40.0, 1400.0, 20.0
def disk(rp):
    n = int(math.ceil(rp)); y, x = np.mgrid[-n:n + 1, -n:n + 1]; return (x * x + y * y) <= rp * rp + 1e-6
def r_fill(h, cyc):
    # a filled tree's crown: no narrower than a stand's trees grow apart (some 285 a hectare where the canopy closes: the
    # density the game's own woods are planted at), and as wide as its height makes it where it is taller
    return np.maximum(r_allo(h, cyc), np.where(cyc == 1, 2.3, np.where(cyc == 2, 2.7, 2.5)))
def r_allo(h, cyc):
    # a crown's radius in a closed stand for a tree of height h: evergreens (mostly conifers) narrow, deciduous broad
    e = np.clip(0.9 + 0.11 * h, 1.3, 4.0); d = np.clip(1.2 + 0.16 * h, 1.6, 6.0)
    return np.where(cyc == 1, e, np.where(cyc == 2, d, 0.5 * (e + d)))
class CHM:
    def __init__(s): s.ds = {}; s.nb = 0
    def tile(s, tx, ty):
        k = (tx, ty)
        if k not in s.ds:
            try: s.ds[k] = rasterio.open('/vsicurl/' + BASE + qk_of(tx, ty, 10) + '.tif')
            except Exception as e: print('  no tile', qk_of(tx, ty, 10), str(e)[:60]); s.ds[k] = None
        return s.ds[k]
    def block(s, gbx, gby):  # a 512 px block by its global block index -> uint8 (255 none)
        tx, ty = (gbx * 512) // 32768, (gby * 512) // 32768; d = s.tile(tx, ty)
        if d is None: return np.full((512, 512), 255, np.uint8)
        s.nb += 1; return d.read(1, window=Window(gbx * 512 - tx * 32768, gby * 512 - ty * 32768, 512, 512))
class Frame:
    def __init__(s, lat0, lon0):
        s.c = math.cos(math.radians(lat0)); s.m0 = merc(lat0, lon0)
    def px(s, x, z):  # pack -> global pixel (float col, row)
        X = s.m0[0] + np.asarray(x) / s.c; Y = s.m0[1] - np.asarray(z) / s.c; return (X + ORIG) / RES, (ORIG - Y) / RES
    def xz(s, col, row):  # global pixel centre -> pack
        X = (np.asarray(col) + 0.5) * RES - ORIG; Y = ORIG - (np.asarray(row) + 0.5) * RES; return (X - s.m0[0]) * s.c, -(Y - s.m0[1]) * s.c
    def ll(s, x, z):
        X = s.m0[0] + x / s.c; Y = s.m0[1] - z / s.c; return math.degrees(2 * math.atan(math.exp(Y / RE)) - math.pi / 2), math.degrees(X / RE)
def seg_dist(px, pz, ax, az, bx, bz):
    ex, ez = bx - ax, bz - az; L2 = ex * ex + ez * ez + 1e-9; t = np.clip(((px - ax) * ex + (pz - az) * ez) / L2, 0, 1)
    return np.hypot(px - ax - ex * t, pz - az - ez * t)
def line_dist(x, z, LX, LZ):  # distance of points to a polyline (vectorised over the points, looped over segments in chunks)
    d = np.full(np.shape(x), 1e18)
    for k in range(len(LX) - 1): d = np.minimum(d, seg_dist(x, z, LX[k], LZ[k], LX[k + 1], LZ[k + 1]))
    return d
def leaf_lookup(S, x, z):
    if S is None: return np.zeros(np.shape(x), np.uint8), np.full(np.shape(x), np.nan)
    on = S['ndvi_on'].astype(np.float32); off = S['ndvi_off'].astype(np.float32); n_off = S['n_off']
    i = np.clip(((x - float(S['x0'])) / float(S['cell'])).astype(int), 0, int(S['nx']) - 1); j = np.clip(((z - float(S['z0'])) / float(S['cell'])).astype(int), 0, int(S['nz']) - 1)
    a = on[j, i]; b = off[j, i]; n = n_off[j, i]; di = (a - b) / np.maximum(a, 0.05)
    cyc = np.zeros(np.shape(x), np.uint8)
    good = np.isfinite(a) & np.isfinite(b) & (n >= 3) & (a > 0.45)
    cyc[good & (di < 0.15)] = 1; cyc[good & (di > 0.30)] = 2
    mid = good & (di >= 0.15) & (di <= 0.30)  # (between: a mixed stand - each tree one or the other, as the share goes)
    u = (np.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1.0
    cyc[mid] = np.where(u[mid] < (di[mid] - 0.15) / 0.15, 2, 1)
    return cyc, di
def main(name, write=False, packdir='/home/claude/sr86/work/art81/real'):
    t0 = time.time(); path = os.path.join(packdir, name + '.json'); K = load_pack(path); lat0, lon0 = K['o']; F = Frame(lat0, lon0)
    RX = np.array(K['r']['x'], float); RZ = np.array(K['r']['z'], float)
    gp = RES * F.c
    S = np.load('/home/claude/sr86/data82/s2/%s.npz' % name) if os.path.exists('/home/claude/sr86/data82/s2/%s.npz' % name) else None
    O = json.load(open('/home/claude/sr86/data82/osm/%s.json' % name)) if os.path.exists('/home/claude/sr86/data82/osm/%s.json' % name) else {'elements': []}
    chm = CHM()
    # ---- the course's parts (about 3 km of its line each), so a long course is worked a box at a time ----
    cum = np.concatenate([[0], np.cumsum(np.hypot(np.diff(RX), np.diff(RZ)))]); L = cum[-1]; nparts = max(1, int(math.ceil(L / 3000.0)))
    cuts = [int(np.searchsorted(cum, L * k / nparts)) for k in range(nparts + 1)]; cuts[-1] = len(RX) - 1
    trees = []  # rows: x, z, h, r, R, cyc, src, d
    with rasterio.Env(**ENV):
        for p in range(nparts):
            a, b = cuts[p], cuts[p + 1]; PX, PZ = RX[max(0, a - 1):b + 2], RZ[max(0, a - 1):b + 2]
            # (the box: this part's line padded by DN plus a margin; the whole course's line rasterised in it, each pixel
            # labelled by the part its nearest line point is in)
            x0, x1, z0, z1 = PX.min() - DN - 30, PX.max() + DN + 30, PZ.min() - DN - 30, PZ.max() + DN + 30
            c0, r1 = F.px(x0, z1); c1, r0 = F.px(x1, z0); gx0, gy0, gx1, gy1 = int(c0), int(r0), int(c1) + 1, int(r1) + 1; W, H = gx1 - gx0, gy1 - gy0
            lab = np.zeros((H, W), np.int16)
            for k in range(len(RX) - 1):
                sx, sz = RX[k:k + 2], RZ[k:k + 2]
                if max(sx) < x0 - 50 or min(sx) > x1 + 50 or max(sz) < z0 - 50 or min(sz) > z1 + 50: continue
                n = max(2, int(math.hypot(sx[1] - sx[0], sz[1] - sz[0]) / (gp * 0.5)) + 1); t = np.linspace(0, 1, n)
                cc, rr = F.px(sx[0] + (sx[1] - sx[0]) * t, sz[0] + (sz[1] - sz[0]) * t); cc = cc.astype(int) - gx0; rr = rr.astype(int) - gy0
                ok = (cc >= 0) & (cc < W) & (rr >= 0) & (rr < H); lab[rr[ok], cc[ok]] = 1 + (1 if (a <= k < b) else 0)
            dist, ind = ndimage.distance_transform_edt(lab == 0, return_indices=True); dist *= gp; mine = lab[ind[0], ind[1]] == 2; del ind
            # (the canopy over the box: the blocks within reach)
            cm = np.full((H, W), 0, np.uint8)
            for gby in range(gy0 // 512, (gy1 - 1) // 512 + 1):
                for gbx in range(gx0 // 512, (gx1 - 1) // 512 + 1):
                    rr0, cc0 = gby * 512 - gy0, gbx * 512 - gx0; ra, rb, ca, cb = max(0, rr0), min(H, rr0 + 512), max(0, cc0), min(W, cc0 + 512)
                    if rb <= ra or cb <= ca or dist[ra:rb, ca:cb].min() > DN + 10: continue
                    blk = chm.block(gbx, gby); blk = np.where(blk == 255, 0, blk); cm[ra:rb, ca:cb] = blk[ra - rr0:rb - rr0, ca - cc0:cb - cc0]
            hsm = ndimage.gaussian_filter(cm.astype(np.float32), 0.85) + np.random.default_rng(p + 7).random((H, W), dtype=np.float32) * 1e-3
            zone = mine & (dist <= DN)
            # tops: local maxima within a crown's width (Popescu & Wynne 2004: CW = 2.515 + 0.00901 H^2 m)
            top = np.zeros((H, W), bool)
            for lo, hi in [(3, 6), (6, 9), (9, 12), (12, 15), (15, 18), (18, 22), (22, 26), (26, 32), (32, 90)]:
                sel = (hsm >= lo) & (hsm < hi) & (cm >= 3) & zone
                if not sel.any(): continue
                rp = max(1.0, 0.5 * (2.515 + 0.00901 * (0.5 * (lo + min(hi, 40))) ** 2) / gp)
                top |= sel & (hsm >= ndimage.maximum_filter(hsm, footprint=disk(rp), mode='nearest') - 1e-6)
            ty, tx = np.nonzero(top); order = np.argsort(-hsm[ty, tx]); ty, tx = ty[order], tx[order]
            mk = np.zeros((H, W), np.int32); mk[ty, tx] = np.arange(1, len(ty) + 1)
            wl = watershed(-hsm, mk, mask=(hsm >= 2.0) & (dist <= DN + 15)); htop = hsm[ty, tx]; lim = np.concatenate([[0], 0.5 * htop]).astype(np.float32)
            area = ndimage.sum((wl > 0) & (hsm >= lim[wl]), wl, index=np.arange(1, len(ty) + 1)) * gp * gp; Rseg = np.sqrt(np.maximum(area, 0.5) / math.pi)
            txz = F.xz(gx0 + tx, gy0 + ty); tcyc, _ = leaf_lookup(S, txz[0], txz[1]); th = cm[ty, tx].astype(np.float32)
            tr = np.minimum(r_allo(th, tcyc), np.maximum(Rseg, 1.0)); tR = np.clip(Rseg, 1.0, r_allo(th, tcyc) * 1.8)
            td = dist[ty, tx]
            # the canopy filled between the tops (to DF m): a jittered grid of candidates, each a tree where no crown is yet,
            # as tall as the canopy's highest within a metre and a half of it
            occ = np.zeros((H, W), bool)
            def mark(r_, c_, rad):  # (rad: the nearest another tree's trunk may stand)
                rp = rad / gp; n = int(math.ceil(rp)); ra, rb, ca, cb = max(0, r_ - n), min(H, r_ + n + 1), max(0, c_ - n), min(W, c_ + n + 1)
                yy, xx = np.ogrid[ra - r_:rb - r_, ca - c_:cb - c_]; occ[ra:rb, ca:cb] |= (yy * yy + xx * xx) <= rp * rp
            for k in range(len(ty)):
                if td[k] <= DF + 5: mark(ty[k], tx[k], 1.9 * max(float(tr[k]), 2.3))  # (no other trunk within 1.9 crown radii: crowns just touching)
            for k in range(len(ty)): trees.append((txz[0][k], txz[1][k], th[k], tr[k], tR[k], tcyc[k], 1, td[k]))
            step = 1.6 / gp; rng = np.random.default_rng(p + 99)
            gy_, gx_ = np.mgrid[0:H:step, 0:W:step]; cy = (gy_ + rng.random(gy_.shape) * step).astype(int).ravel(); cx = (gx_ + rng.random(gx_.shape) * step).astype(int).ravel()
            ok = (cy < H) & (cx < W); cy, cx = cy[ok], cx[ok]
            ok = mine[cy, cx] & (dist[cy, cx] <= DF) & (cm[cy, cx] >= 3) & (hsm[cy, cx] >= 3) & ~occ[cy, cx]; cy, cx = cy[ok], cx[ok]
            perm = rng.permutation(len(cy)); cy, cx = cy[perm], cx[perm]
            hloc = ndimage.maximum_filter(cm, footprint=disk(1.5 / gp), mode='nearest')
            cxz = F.xz(gx0 + cx, gy0 + cy); ccyc, _ = leaf_lookup(S, cxz[0], cxz[1]); ch = hloc[cy, cx].astype(np.float32); cr = r_fill(ch, ccyc)
            nf = 0
            for k in range(len(cy)):
                if occ[cy[k], cx[k]]: continue
                mark(cy[k], cx[k], 1.9 * cr[k]); trees.append((cxz[0][k], cxz[1][k], ch[k], cr[k], 0.0, ccyc[k], 0, dist[cy[k], cx[k]])); nf += 1
            print('  part %d/%d box %dx%d px: tops %d, filled %d' % (p + 1, nparts, W, H, len(ty), nf), flush=True)
        # ---- the far canopy (to DG m) in 20 m cells: its cover, height, and share dropping its leaves ----
        gx_0 = math.floor((RX.min() - DG) / GC) * GC; gz_0 = math.floor((RZ.min() - DG) / GC) * GC
        gnx = int(math.ceil((RX.max() + DG - gx_0) / GC)); gnz = int(math.ceil((RZ.max() + DG - gz_0) / GC))
        # (which cells are within reach: their distance from the course's line, on the cell grid)
        cl = np.zeros((gnz, gnx), bool)
        for k in range(len(RX) - 1):
            n = max(2, int(math.hypot(RX[k + 1] - RX[k], RZ[k + 1] - RZ[k]) / (GC * 0.5)) + 1); t = np.linspace(0, 1, n)
            ii = ((RX[k] + (RX[k + 1] - RX[k]) * t - gx_0) / GC).astype(int); jj = ((RZ[k] + (RZ[k + 1] - RZ[k]) * t - gz_0) / GC).astype(int); cl[jj, ii] = True
        cd = ndimage.distance_transform_edt(~cl) * GC; want = cd <= DG + GC
        cnt = np.zeros(gnz * gnx); can = np.zeros(gnz * gnx); hs_ = np.zeros(gnz * gnx)
        c0, r1 = F.px(gx_0, gz_0 + gnz * GC); c1, r0 = F.px(gx_0 + gnx * GC, gz_0); nbf = 0
        for gby in range(int(r0) // 512, int(r1) // 512 + 1):
            for gbx in range(int(c0) // 512, int(c1) // 512 + 1):
                # (the block's middle: is any of it within reach?)
                bx_, bz_ = F.xz(gbx * 512 + 256, gby * 512 + 256); ii = int((bx_ - gx_0) / GC); jj = int((bz_ - gz_0) / GC); rad = int(math.ceil(512 * gp * 0.75 / GC))
                if not want[max(0, jj - rad):jj + rad + 1, max(0, ii - rad):ii + rad + 1].any(): continue
                blk = chm.block(gbx, gby); nbf += 1
                yy, xx = np.mgrid[0:512:2, 0:512:2]; v = blk[::2, ::2].ravel(); px_, pz_ = F.xz(gbx * 512 + xx.ravel(), gby * 512 + yy.ravel())
                ci = ((px_ - gx_0) / GC).astype(int); cj = ((pz_ - gz_0) / GC).astype(int); ok = (ci >= 0) & (ci < gnx) & (cj >= 0) & (cj < gnz) & (v != 255)
                k = cj[ok] * gnx + ci[ok]; vv = v[ok].astype(float)
                cnt += np.bincount(k, minlength=gnz * gnx); can += np.bincount(k, weights=(vv >= 3), minlength=gnz * gnx); hs_ += np.bincount(k, weights=np.where(vv >= 3, vv, 0), minlength=gnz * gnx)
        cov = np.where(cnt > 0, can / np.maximum(cnt, 1), -1).reshape(gnz, gnx); hgt = np.where(can > 0, hs_ / np.maximum(can, 1), 0).reshape(gnz, gnx)
        cov[~want] = -1
        gxc, gzc = np.meshgrid(gx_0 + (np.arange(gnx) + 0.5) * GC, gz_0 + (np.arange(gnz) + 0.5) * GC); gcyc, gdi = leaf_lookup(S, gxc.ravel(), gzc.ravel())
        dec = np.where(np.isfinite(gdi), np.clip((gdi - 0.15) / 0.15, 0, 1), -1).reshape(gnz, gnx)
        print('  far grid %dx%d cells, blocks %d, cover in reach %.0f%%' % (gnx, gnz, nbf, 100 * cov[cov >= 0].mean() if (cov >= 0).any() else 0), flush=True)
    T = np.array(trees, dtype=np.float64) if trees else np.zeros((0, 8))
    # ---- the map's own: leaf types of its woods, its trees (surveyed: their places win), their species ----
    els = O.get('elements', []); polys = []
    for el in els:
        tg = el.get('tags', {}); lt = tg.get('leaf_type'); lc = tg.get('leaf_cycle')
        if not (lt or lc) or tg.get('natural') == 'tree': continue
        rings = [el['geometry']] if el['type'] == 'way' and 'geometry' in el else [m['geometry'] for m in el.get('members', []) if m.get('role') == 'outer' and 'geometry' in m] if el['type'] == 'relation' else []
        for g in rings:
            if len(g) < 4: continue
            P = np.array([F_xz for F_xz in (Fxz(F, q['lat'], q['lon']) for q in g)]); polys.append((P, lt, lc))
    ltype = np.zeros(len(T), np.uint8)
    for P, lt, lc in polys:
        if len(T) == 0: break
        bb = (T[:, 0] >= P[:, 0].min()) & (T[:, 0] <= P[:, 0].max()) & (T[:, 1] >= P[:, 1].min()) & (T[:, 1] <= P[:, 1].max())
        if not bb.any(): continue
        ins = np.zeros(len(T), bool); ins[bb] = MPath(P).contains_points(T[bb, :2])
        if lt == 'needleleaved': ltype[ins] = 1
        elif lt == 'broadleaved': ltype[ins] = 2
    # (the map's trees)
    mt = [el for el in els if el['type'] == 'node' and el.get('tags', {}).get('natural') == 'tree']
    if not mt and not os.path.exists('/home/claude/sr86/data82/osm/%s.json' % name):  # (no fetch: the pack's own lone trees)
        for q in K.get('pt') or []:
            if q.get('k') == 'tree': lat_, lon_ = F.ll(q['x'], q['z']); mt.append({'type': 'node', 'lat': lat_, 'lon': lon_, 'tags': {'natural': 'tree', 'height': q.get('h')}})
    sp = np.zeros(len(T), np.uint8); src = T[:, 6].astype(np.uint8) if len(T) else np.zeros(0, np.uint8); add = []
    from scipy.spatial import cKDTree
    kd = cKDTree(T[:, :2]) if len(T) else None
    GEN = {'picea': 1, 'pinus': 2, 'larix': 3, 'abies': 4, 'cedrus': 5, 'cryptomeria': 5, 'chamaecyparis': 6, 'cupressus': 6, 'taxus': 6, 'pseudotsuga': 4,
           'betula': 10, 'quercus': 11, 'fagus': 12, 'castanea': 13, 'acer': 14, 'populus': 15, 'platanus': 16, 'tilia': 16, 'fraxinus': 16, 'carpinus': 12, 'salix': 15, 'aesculus': 16, 'prunus': 17, 'malus': 17, 'pyrus': 17, 'juglans': 16, 'robinia': 16,
           'olea': 20, 'eucalyptus': 21, 'phoenix': 22, 'washingtonia': 22, 'trachycarpus': 22, 'magnolia': 16, 'ulmus': 16, 'alnus': 15, 'sorbus': 17, 'zelkova': 16, 'ginkgo': 16, 'prunus serrulata': 17}
    for el in mt:
        q = Fxz(F, el['lat'], el['lon']); tg = el['tags']
        d = float(line_dist(np.array([q[0]]), np.array([q[1]]), RX, RZ)[0])
        if d > DN: continue
        g = (tg.get('genus') or tg.get('species') or tg.get('taxon') or '').lower().split(' ')[0]; code = GEN.get(g, 0)
        lt = tg.get('leaf_type'); lc = tg.get('leaf_cycle'); ht = num(tg.get('height')); cw = num(tg.get('diameter_crown'))
        j = None
        if kd is not None:
            dd, jj = kd.query(q, k=1)
            if dd < 3.5 and src[jj] != 2: j = jj
        if j is None:
            add.append((q[0], q[1], ht if ht and ht > 1 else 7.0, (cw / 2 if cw else 0) or 2.5, 0.0, 0, 2, d, code, 1 if lt == 'needleleaved' else 2 if lt == 'broadleaved' else 0, 1 if lc == 'evergreen' else 2 if lc == 'deciduous' else 0))
        else:
            T[j, 0], T[j, 1] = q; src[j] = 2; sp[j] = code
            if ht and ht > 1: T[j, 2] = ht
            if cw: T[j, 3] = cw / 2
            if lt == 'needleleaved': ltype[j] = 1
            elif lt == 'broadleaved': ltype[j] = 2
            if lc == 'evergreen': T[j, 5] = 1
            elif lc == 'deciduous': T[j, 5] = 2
    if add:
        A = np.array(add); T = np.vstack([T, A[:, :8]]); src = np.concatenate([src, A[:, 6].astype(np.uint8)]); sp = np.concatenate([sp, A[:, 8].astype(np.uint8)]); ltype = np.concatenate([ltype, A[:, 9].astype(np.uint8)])
        cy2 = A[:, 10].astype(np.uint8); T[-len(A):, 5] = np.where(cy2 > 0, cy2, leaf_lookup(S, A[:, 0], A[:, 1])[0])
    # ---- France's forest map (BD Foret V2): each stand's dominant species, for the trees in it that keep or drop their
    # leaves as that species does (a larch stand's evergreens are its spruces; a beech stand's evergreens its firs) ----
    FRP = '/home/claude/sr86/data82/fr/%s.json' % name
    if os.path.exists(FRP) and len(T):
        ESS = {'Pin sylvestre': (30, 'N'), 'Pin laricio, pin noir': (31, 'N'), 'Pin maritime': (32, 'N'), "Pin d'Alep": (33, 'N'), 'Pin pignon': (34, 'N'), 'Pin à crochets, pin cembro': (35, 'N'),
               'Pins mélangés': (2, 'N'), 'Autres pins': (2, 'N'), 'Sapin, épicéa': (1, 'N'), 'Douglas': (4, 'N'), 'Conifères': (0, 'N'), 'Mélèze': (3, 'L'),
               'Chênes décidus': (11, 'B'), 'Chênes sempervirents': (18, 'E'), 'Hêtre': (12, 'B'), 'Châtaignier': (13, 'B'), 'Robinier': (16, 'B'), 'Peuplier': (15, 'B'), 'Feuillus': (0, 'B')}
        nfr = 0
        for ft in json.load(open(FRP)).get('features', []):
            e = ft['properties'].get('essence'); g = ft.get('geometry') or {}
            if e not in ESS: continue
            code, lk = ESS[e]; polys_ = g.get('coordinates', []) if g.get('type') == 'MultiPolygon' else [g.get('coordinates', [])] if g.get('type') == 'Polygon' else []
            for poly in polys_:
                if not poly: continue
                P = np.array([Fxz(F, la, lo) for lo, la in poly[0]])
                bb = (T[:, 0] >= P[:, 0].min()) & (T[:, 0] <= P[:, 0].max()) & (T[:, 1] >= P[:, 1].min()) & (T[:, 1] <= P[:, 1].max()) & (src != 2)
                if not bb.any(): continue
                ins = np.zeros(len(T), bool); ins[bb] = MPath(P).contains_points(T[bb, :2]); cyc = T[:, 5]
                if lk == 'N':  # (a conifer stand: its evergreens its conifers; its deciduous trees the broadleaves among them)
                    m = ins & (cyc != 2); sp[m] = code; ltype[m] = 1; m2 = ins & (cyc == 2); ltype[m2] = 2; sp[m2] = 16
                elif lk == 'L':
                    m = ins & (cyc != 1); sp[m] = 3; ltype[m] = 1; m2 = ins & (cyc == 1); sp[m2] = 1; ltype[m2] = 1
                elif lk == 'E':
                    m = ins & (cyc != 2); sp[m] = 18; ltype[m] = 2; m2 = ins & (cyc == 2); sp[m2] = 11; ltype[m2] = 2
                else:  # (a broadleaf stand: its deciduous trees its kind; its evergreens the conifers among them)
                    m = ins & (cyc != 1); sp[m] = code; ltype[m] = 2; m2 = ins & (cyc == 1); ltype[m2] = 1; sp[m2] = 0
                nfr += int(ins.sum())
        print(name, 'BD Foret stands gave', nfr, 'trees their species', flush=True)
    n = len(T); print(name, 'trees', n, '(tops %d, filled %d, map %d)' % ((src == 1).sum(), (src == 0).sum(), (src == 2).sum()), 'leaf: evergreen %d, deciduous %d, unknown %d' % ((T[:, 5] == 1).sum(), (T[:, 5] == 2).sum(), (T[:, 5] == 0).sum()), 'needle %d broad %d' % ((ltype == 1).sum(), (ltype == 2).sum()), flush=True)
    for lo, hi in [(0, 10), (10, 20), (20, 30), (30, DF), (DF, 100), (100, DN)]:
        m = (T[:, 7] >= lo) & (T[:, 7] < hi); print('   %3d-%3d m: %6d trees, h med %.1f, r med %.2f' % (lo, hi, m.sum(), np.median(T[m, 2]) if m.any() else 0, np.median(T[m, 3]) if m.any() else 0))
    # ---- the columns: places at 0.25 m from the box's corner (uint16), height at 0.5 m, crowns at 0.1 m (uint8), the
    # tree's kind: bits 0-1 leaf cycle (1 evergreen, 2 deciduous), 2-3 leaf type (1 needle, 2 broad), 4-5 source (0 the
    # canopy filled, 1 a crown's top, 2 the map's tree), species code (the map's genus) in its own column ----
    o = np.lexsort((T[:, 1], T[:, 0])); T = T[o]; src = src[o]; sp = sp[o]; ltype = ltype[o]
    bx0 = math.floor(T[:, 0].min() - 1) if n else 0; bz0 = math.floor(T[:, 1].min() - 1) if n else 0
    ux = np.clip(np.round((T[:, 0] - bx0) * 4), 0, 65535).astype('<u2'); uz = np.clip(np.round((T[:, 1] - bz0) * 4), 0, 65535).astype('<u2')
    uh = np.clip(np.round(T[:, 2] * 2), 0, 255).astype('u1'); ur = np.clip(np.round(T[:, 3] * 10), 0, 255).astype('u1'); uR = np.clip(np.round(T[:, 4] * 10), 0, 255).astype('u1')
    ud = np.clip(np.round(T[:, 7]), 0, 255).astype('u1'); uk = (T[:, 5].astype(np.uint8) & 3) | ((ltype & 3) << 2) | ((src & 3) << 4)
    gq = np.where(cov < 0, 255, np.clip(np.round(cov * 250), 0, 250)).astype('u1'); gh = np.clip(np.round(hgt), 0, 254).astype('u1'); gd = np.where(dec < 0, 255, np.round(dec * 250)).astype('u1')
    b64 = lambda a: base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
    V = {'v': 1, 'src': 'canopy: Meta CHMv2 (DINOv3, 1.2 m; CC BY 4.0); leaf: Copernicus Sentinel-2 L2A (ESA); map: OpenStreetMap contributors (ODbL)' + ('; species: IGN BD Foret V2 (Licence Ouverte 2.0)' if os.path.exists(FRP) else ''),
         'x0': bx0, 'z0': bz0, 'n': int(n), 'DN': DN, 'DF': DF,
         't': {'x': {'$u16': b64(ux)}, 'z': {'$u16': b64(uz)}, 'h': {'$u8': b64(uh)}, 'r': {'$u8': b64(ur)}, 'R': {'$u8': b64(uR)}, 'd': {'$u8': b64(ud)}, 'k': {'$u8': b64(uk)}, 's': {'$u8': b64(sp.astype('u1'))}},
         'g': {'x0': gx_0, 'z0': gz_0, 'c': GC, 'nx': gnx, 'nz': gnz, 'DG': DG, 'cov': {'$u8': b64(gq)}, 'h': {'$u8': b64(gh)}, 'dec': {'$u8': b64(gd)}}}
    js = json.dumps(V); print(name, 'veg json %.0f KB, gz %.0f KB, secs %.0f, blocks %d' % (len(js) / 1024, len(gzip.compress(js.encode())) / 1024, time.time() - t0, chm.nb), flush=True)
    json.dump(V, open('/home/claude/sr86/data82/%s.veg.json' % name, 'w'))
def Fxz(F, lat, lon):
    m = merc(lat, lon); return ((m[0] - F.m0[0]) * F.c, -(m[1] - F.m0[1]) * F.c)
def num(v):
    try: return float(str(v).split()[0].replace(',', '.'))
    except Exception: return None
if __name__ == '__main__':
    import warnings; warnings.filterwarnings('ignore')
    main(sys.argv[1], '--write' in sys.argv)
