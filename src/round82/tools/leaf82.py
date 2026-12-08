# Round 82: which trees keep their leaves - from Sentinel-2 (ESA Copernicus, L2A, AWS open data COGs): the woods' NDVI
# with leaves on (mid-summer) against their NDVI in the dormant season, snow-free and cloud-free by the scene
# classification (SCL), per 10 m pixel. A tree that drops its leaves (or needles: larch) loses much of its green; an
# evergreen keeps it. -> data82/s2/PACK.npz: grid over the course's box in the pack frame (10 m cells): ndvi_on, ndvi_off
# (medians), n_on, n_off (observations), and the box (x0, z0, cell).
# usage: python3 leaf82.py PACK [D=1400]
import sys, os, math, json, gzip, time, urllib.request
import numpy as np, rasterio
from rasterio.vrt import WarpedVRT
from rasterio.enums import Resampling
from rasterio.transform import from_origin
sys.path.insert(0, os.path.dirname(__file__))
from chm82 import load_pack, course_lines, merc
ENV = dict(GDAL_CURL_CA_BUNDLE='/root/.ccr/ca-bundle.crt', GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR', CPL_VSIL_CURL_ALLOWED_EXTENSIONS='.tif',
           GDAL_HTTP_MULTIRANGE='YES', GDAL_HTTP_MERGE_CONSECUTIVE_RANGES='YES', VSI_CACHE='TRUE', GDAL_HTTP_MAX_RETRY='4', GDAL_HTTP_RETRY_DELAY='2')
STAC = 'https://earth-search.aws.element84.com/v1/search'
def search(bbox, dt, cc, limit=200):
    out, body = [], {'collections': ['sentinel-2-l2a'], 'bbox': bbox, 'datetime': dt, 'query': {'eo:cloud_cover': {'lt': cc}}, 'limit': 100}
    url = STAC
    while url and len(out) < limit:
        req = urllib.request.Request(url, data=json.dumps(body).encode(), headers={'Content-Type': 'application/json'})
        d = json.load(urllib.request.urlopen(req, timeout=60)); out += d.get('features', [])
        nxt = [l for l in d.get('links', []) if l.get('rel') == 'next']
        if not nxt: break
        url = nxt[0]['href']; body = nxt[0].get('body', body)
    return out
def windows_for(lat, alt):
    # (months: leaf-on, dormant) by hemisphere and latitude; the dormant window spans the edges of winter (leaves off,
    # snow not yet or no longer down) - the scene classification drops snow wherever it lies
    if lat < 0: return [(1, 2)], [(6, 7, 8)]
    if lat > 58: return [(7, 8)], [(4, 5), (10, 11)]
    if alt > 900: return [(7, 8)], [(3, 4), (11, 12)]
    return [(6, 7, 8)], [(12, 1, 2, 3)]
def ranges(months, years):
    R = []
    for y in years:
        for M in months:
            if 12 in M and 1 in M:  # (across the new year)
                R.append('%d-%02d-01T00:00:00Z/%d-%02d-28T23:59:59Z' % (y, M[0], y + 1, M[-1]))
            else: R.append('%d-%02d-01T00:00:00Z/%d-%02d-%02dT23:59:59Z' % (y, M[0], y, M[-1], 30 if M[-1] in (4, 6, 9, 11) else 28 if M[-1] == 2 else 31))
    return R
def main(names, D=1400.0, packdir='/home/claude/sr86/work/art81/real'):
    name = names[0]; packs = [load_pack(os.path.join(packdir, n + '.json')) for n in names]; K = packs[0]
    lat0, lon0 = K['o']; c = math.cos(lat0 * math.pi / 180); m0 = merc(lat0, lon0)
    xs, zs = [], []
    for P in packs:  # (each member's lines in the first one's frame)
        mp = merc(*P['o']); cp = math.cos(P['o'][0] * math.pi / 180)
        for l in course_lines(P): xs.append(((mp[0] + l[0] / cp) - m0[0]) * c); zs.append(-((mp[1] - l[1] / cp) - m0[1]) * c)
    xs = np.concatenate(xs); zs = np.concatenate(zs)
    cell = 10.0; x0 = math.floor((xs.min() - D) / cell) * cell; z0 = math.floor((zs.min() - D) / cell) * cell
    nx = int(math.ceil((xs.max() + D - x0) / cell)); nz = int(math.ceil((zs.max() + D - z0) / cell))
    # (the grid in web-mercator: pixel cell/c mercator metres; top-left at (x0, z0) of the pack frame)
    tf = from_origin(m0[0] + x0 / c, m0[1] - z0 / c, cell / c, cell / c)
    # (the box in lon/lat for the catalogue)
    def ll(x, z):
        X = m0[0] + x / c; Y = m0[1] - z / c; return X / 6378137.0 * 180 / math.pi, (2 * math.atan(math.exp(Y / 6378137.0)) - math.pi / 2) * 180 / math.pi
    lo0, la0 = ll(x0, z0 + nz * cell); lo1, la1 = ll(x0 + nx * cell, z0); bbox = [lo0, la0, lo1, la1]
    alt = float(K.get('alt') or 0) if not isinstance(K.get('alt'), (list, dict)) else 0.0
    won, woff = windows_for(lat0, alt)
    years = [2021, 2022, 2023, 2024]
    print(name, 'grid', nx, nz, 'bbox', [round(v, 4) for v in bbox], 'alt', alt, 'on', won, 'off', woff, flush=True)
    acc = {}
    for tag, wins, cc in (('on', won, 15), ('off', woff, 40)):
        feats = []
        for dt in ranges(wins, years): feats += search(bbox, dt, cc)
        # (one scene a day and orbit: the tile that covers the most of the box first)
        feats.sort(key=lambda f: f['properties'].get('eo:cloud_cover', 99))
        seen = set(); pick = []
        for f in feats:
            k = f['properties']['datetime'][:10] + f['properties'].get('sat:relative_orbit', '').__str__() + f['properties'].get('s2:mgrs_tile', f['id'].split('_')[1])
            if k in seen: continue
            seen.add(k); pick.append(f)
        pick = pick[:20 if tag == 'off' else 10]
        print(' ', tag, 'scenes found', len(feats), 'used', len(pick), flush=True)
        stack = []
        with rasterio.Env(**ENV):
            for f in pick:
                A = f['assets']
                try:
                    bands = {}
                    for b, key in (('r', 'red'), ('n', 'nir'), ('s', 'scl')):
                        with rasterio.open('/vsicurl/' + A[key]['href']) as ds:
                            with WarpedVRT(ds, crs='EPSG:3857', transform=tf, width=nx, height=nz, resampling=Resampling.nearest if b == 's' else Resampling.bilinear, nodata=0) as v:
                                bands[b] = v.read(1)
                    r = bands['r'].astype(np.float32); n = bands['n'].astype(np.float32); s = bands['s']
                    ok = np.isin(s, (4, 5, 7)) & (r > 0) & (n > 0)  # (vegetation, bare, unclassified - not cloud, shadow, snow, water)
                    # (the 2022 baseline change: an offset of 1000 on the reflectances from processing baseline 04.00)
                    # (the AWS COGs are harmonized - no +1000 on the counts whatever the metadata says - but a scene whose
                    # darkest vegetation reads over 1000 still carries it)
                    off = 1000.0 if ok.any() and np.percentile(r[ok], 2) > 1000 else 0.0
                    rr = np.maximum(r - off, 1); nn = np.maximum(n - off, 1)
                    nd = np.where(ok, (nn - rr) / (nn + rr), np.nan).astype(np.float32)
                    if np.isfinite(nd).mean() < 0.02: continue
                    stack.append(nd)
                except Exception as e:
                    print('   skip', f['id'], str(e)[:80], flush=True)
        S = np.stack(stack) if stack else np.full((1, nz, nx), np.nan, np.float32)
        acc[tag] = (np.nanmedian(S, axis=0) if tag == 'on' else np.nanpercentile(S, 35, axis=0), np.isfinite(S).sum(0).astype(np.uint8))
        print(' ', tag, 'scenes read', len(stack), 'pixels with obs %.0f%%' % (100 * (acc[tag][1] > 0).mean()), flush=True)
    for n, P in zip(names, packs):  # (the same grid for each member, its corner in that member's frame)
        mp = merc(*P['o']); cp = math.cos(P['o'][0] * math.pi / 180); X = m0[0] + x0 / c; Y = m0[1] - z0 / c
        np.savez_compressed('/home/claude/sr86/data82/s2/%s.npz' % n, ndvi_on=acc['on'][0].astype(np.float16), ndvi_off=acc['off'][0].astype(np.float16), n_on=acc['on'][1], n_off=acc['off'][1],
                            x0=(X - mp[0]) * cp, z0=-(Y - mp[1]) * cp, cell=cell * cp / c, nx=nx, nz=nz)
if __name__ == '__main__':
    import warnings; warnings.filterwarnings('ignore')
    for grp in sys.argv[1:]:  # (each argument a group: names joined by '+', the first's frame used)
        t0 = time.time()
        try: main(grp.split('+'))
        except Exception as e: print(grp, 'FAILED', str(e)[:200], flush=True)
        print(grp, 'done secs %.0f' % (time.time() - t0), flush=True)
