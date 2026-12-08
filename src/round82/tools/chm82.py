# Round 82: read Meta's CHMv2 canopy height (1.19 m web-mercator pixels, uint8 metres) along a real course's corridor.
# usage: python3 chm82.py PACK [D=200]  -> data82/chm/PACK.npz (chm uint8 grid over the corridor's box, its mercator
# transform, the pack frame, the corridor distance per pixel in metres, quantised to 1 m (uint8, 255 beyond))
import sys, os, math, json, gzip, time
import numpy as np, rasterio
from rasterio.windows import Window
from scipy import ndimage
ENV = dict(GDAL_CURL_CA_BUNDLE='/root/.ccr/ca-bundle.crt', GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR', CPL_VSIL_CURL_ALLOWED_EXTENSIONS='.tif',
           GDAL_HTTP_MULTIRANGE='YES', GDAL_HTTP_MERGE_CONSECUTIVE_RANGES='YES', VSI_CACHE='TRUE', VSI_CACHE_SIZE='100000000', GDAL_HTTP_MAX_RETRY='4', GDAL_HTTP_RETRY_DELAY='2')
R = 6378137.0
BASE = 'https://dataforgood-fb-data.s3.amazonaws.com/forests/v2/global/dinov3_global_chm_v2_ml3/chm/'
ORIG = math.pi * R  # web-mercator half-extent
def merc(lat, lon):
    f = max(-85.05, min(85.05, lat)) * math.pi / 180
    return R * lon * math.pi / 180, R * math.log(math.tan(math.pi / 4 + f / 2))
def load_pack(path):
    raw = open(path, 'rb').read()
    try: s = gzip.decompress(raw).decode()
    except Exception: s = raw.decode()
    return json.loads(s)
def course_lines(K):
    # the course's line and its own ways (the parts of it the pack keeps as roads)
    L = [(np.array(K['r']['x'], float), np.array(K['r']['z'], float))]
    for w in K.get('ways') or []:
        if 'x' in w and len(w['x']) > 1: L.append((np.array(w['x'], float), np.array(w['z'], float)))
    return L
def qk_of(tx, ty, z):
    q = ''
    for i in range(z, 0, -1):
        d = 0; m = 1 << (i - 1)
        if tx & m: d += 1
        if ty & m: d += 2
        q += str(d)
    return q
def main(name, D=200.0, packdir='/home/claude/sr86/work/art81/real'):
    K = load_pack(os.path.join(packdir, name + '.json')); lat0, lon0 = K['o']; c = math.cos(lat0 * math.pi / 180); m0 = merc(lat0, lon0)
    L = course_lines(K)
    xs = np.concatenate([l[0] for l in L]); zs = np.concatenate([l[1] for l in L])
    pad = D + 20
    # the box in mercator metres (x east; mercator y north = -z/c)
    X0 = m0[0] + (xs.min() - pad) / c; X1 = m0[0] + (xs.max() + pad) / c; Y0 = m0[1] - (zs.max() + pad) / c; Y1 = m0[1] - (zs.min() - pad) / c
    res = 2 * ORIG / (256 * 2 ** 17)  # 1.1943 m: level-10 tiles of 32768 px
    # global pixel indices (level-17 pixels: 2^25 across)
    gx0 = int(math.floor((X0 + ORIG) / res)); gx1 = int(math.ceil((X1 + ORIG) / res)); gy0 = int(math.floor((ORIG - Y1) / res)); gy1 = int(math.ceil((ORIG - Y0) / res))
    W = gx1 - gx0; H = gy1 - gy0
    print(name, 'box px', W, H, 'ground px %.3f m' % (res * c), flush=True)
    # the corridor: distance (pack metres) from the course's lines, per pixel
    line = np.zeros((H, W), bool)
    def to_px(x, z):  # pack -> global-box pixel (col, row)
        X = m0[0] + x / c; Y = m0[1] - z / c
        return (X + ORIG) / res - gx0, (ORIG - Y) / res - gy0
    for (lx, lz) in L:
        for k in range(len(lx) - 1):
            seg = math.hypot(lx[k + 1] - lx[k], lz[k + 1] - lz[k]); n = max(2, int(seg / 0.5) + 1)
            t = np.linspace(0, 1, n); px, py = to_px(lx[k] + (lx[k + 1] - lx[k]) * t, lz[k] + (lz[k + 1] - lz[k]) * t)
            ok = (px >= 0) & (px < W) & (py >= 0) & (py < H); line[py[ok].astype(int), px[ok].astype(int)] = True
    dist = ndimage.distance_transform_edt(~line) * res * c
    chm = np.full((H, W), 255, np.uint8)
    # the blocks: each level-10 tile's 512 px blocks the corridor reaches
    t0 = time.time(); nb = 0
    with rasterio.Env(**ENV):
        for ty in range(gy0 // 32768, (gy1 - 1) // 32768 + 1):
            for tx in range(gx0 // 32768, (gx1 - 1) // 32768 + 1):
                q = qk_of(tx, ty, 10); url = '/vsicurl/' + BASE + q + '.tif'
                try: ds = rasterio.open(url)
                except Exception as e: print('no tile', q, str(e)[:80]); continue
                with ds:
                    for by in range(512 * ((max(gy0, ty * 32768) - ty * 32768) // 512), min(gy1, (ty + 1) * 32768) - ty * 32768, 512):
                        for bx in range(512 * ((max(gx0, tx * 32768) - tx * 32768) // 512), min(gx1, (tx + 1) * 32768) - tx * 32768, 512):
                            # (box pixels this block covers)
                            r0 = ty * 32768 + by - gy0; c0 = tx * 32768 + bx - gx0
                            rr0, rr1 = max(0, r0), min(H, r0 + 512); cc0, cc1 = max(0, c0), min(W, c0 + 512)
                            if rr1 <= rr0 or cc1 <= cc0: continue
                            if dist[rr0:rr1, cc0:cc1].min() > D: continue
                            a = ds.read(1, window=Window(bx, by, 512, 512)); nb += 1
                            chm[rr0:rr1, cc0:cc1] = a[rr0 - r0:rr1 - r0, cc0 - c0:cc1 - c0]
    print(name, 'blocks', nb, 'secs %.1f' % (time.time() - t0), flush=True)
    dq = np.minimum(254, np.round(dist)).astype(np.uint8); dq[dist > D] = 255
    np.savez_compressed('/home/claude/sr86/data82/chm/%s.npz' % name, chm=chm, dist=dq, gx0=gx0, gy0=gy0, res=res, lat0=lat0, lon0=lon0, c=c, m0=np.array(m0), D=D)
    v = chm[(dq < 255) & (chm < 255)]
    print(name, 'corridor px', v.size, 'canopy>=3m %.1f%%' % (100 * (v >= 3).mean()), 'mean h (>=3) %.1f' % (v[v >= 3].mean() if (v >= 3).any() else 0), 'max', v.max() if v.size else 0)
if __name__ == '__main__':
    main(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 200.0)
