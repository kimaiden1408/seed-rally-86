# Round 88: the ground's aerial photograph under each land square along the Shuto network (GSI's seamless orthophotos,
# seamlessphoto z17, about 1 m a pixel - the survey's photogrammetry), each square of 800 m (real/w86's) cut from them
# exactly in the network's frame and kept as a 512 x 512 JPEG: work/r88/photo/sq/p_<a>_<b>.jpg (the page's
# real/w88/p_<a>_<b>.jpg). Source credit: 国土地理院 (GSI Japan), シームレス空中写真.
# usage: python3 tools/photo88.py [fetch|cut|all]
import json, math, os, sys, io, time, urllib.request, concurrent.futures as cf
from PIL import Image
R = 6378137.0; D2R = math.pi / 180; O = (35.65, 139.75); C0 = math.cos(O[0] * D2R); Z = 17; N2 = 2 ** Z; TS = 800; PX = 512
def merc(la, lo): return R * lo * D2R, R * math.log(math.tan(math.pi / 4 + la * D2R / 2))
M0 = merc(*O); HALF = math.pi * R
def tile_of(mx, my): return (mx + HALF) / (2 * HALF) * N2, (HALF - my) / (2 * HALF) * N2
I = json.load(open('work/r86/world/w86/index.json')); SQ = [tuple(s) for A, B, sq in I['b'] for s in sq]
def rect(a, b):  # (the square's mercator rect: west, east, north, south)
    x0, z0 = a * TS, b * TS; return M0[0] + x0 / C0, M0[0] + (x0 + TS) / C0, M0[1] - z0 / C0, M0[1] - (z0 + TS) / C0
need = set()
for a, b in SQ:
    w, e, n, s = rect(a, b); tx0, ty0 = tile_of(w, n); tx1, ty1 = tile_of(e, s)
    for tx in range(int(tx0), int(tx1) + 1):
        for ty in range(int(ty0), int(ty1) + 1): need.add((tx, ty))
D = 'work/r88/photo/tiles'
def get(t):
    fn = os.path.join(D, '%d_%d.jpg' % t)
    if os.path.exists(fn): return 0
    for att in range(5):
        try:
            b = urllib.request.urlopen(urllib.request.Request('https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/%d/%d/%d.jpg' % (Z, t[0], t[1]), headers={'user-agent': 'SeedRally86-test/88'}), timeout=60).read(); open(fn, 'wb').write(b); return len(b)
        except urllib.error.HTTPError as e:
            if e.code == 404: open(fn, 'wb').write(b''); return 0
        except Exception: time.sleep(1 + att)
    return -1
mode = sys.argv[1] if len(sys.argv) > 1 else 'all'
if mode in ('fetch', 'all'):
    need = sorted(need); print('squares', len(SQ), 'tiles', len(need), flush=True); tot = bad = 0; t0 = time.time()
    with cf.ThreadPoolExecutor(16) as ex:
        for i, r in enumerate(ex.map(get, need)):
            if r < 0: bad += 1
            else: tot += r
            if i % 1000 == 0: print(i, round(tot / 1e6, 1), 'MB bad', bad, round(time.time() - t0), 's', flush=True)
    print('fetched', round(tot / 1e6, 1), 'MB bad', bad, flush=True)
if mode in ('cut', 'all'):
    cache = {}
    def tile(tx, ty):
        k = (tx, ty)
        if k not in cache:
            fn = os.path.join(D, '%d_%d.jpg' % k)
            try: cache[k] = Image.open(fn).convert('RGB') if os.path.getsize(fn) else None
            except Exception: cache[k] = None
            if len(cache) > 400: cache.pop(next(iter(cache)))
        return cache[k]
    n = 0; t0 = time.time()
    for a, b in SQ:
        out = os.path.join('work/r88/photo/sq', 'p_%d_%d.jpg' % (a, b))
        if os.path.exists(out): continue
        w, e, nn, s = rect(a, b); tx0, ty0 = tile_of(w, nn); tx1, ty1 = tile_of(e, s); ix0, iy0, ix1, iy1 = int(tx0), int(ty0), int(tx1), int(ty1)
        M = Image.new('RGB', ((ix1 - ix0 + 1) * 256, (iy1 - iy0 + 1) * 256), (110, 110, 105)); have = 0
        for tx in range(ix0, ix1 + 1):
            for ty in range(iy0, iy1 + 1):
                im = tile(tx, ty)
                if im: M.paste(im, ((tx - ix0) * 256, (ty - iy0) * 256)); have += 1
        if not have: continue
        box = ((tx0 - ix0) * 256, (ty0 - iy0) * 256, (tx1 - ix0) * 256, (ty1 - iy0) * 256)
        M.crop(tuple(int(round(v)) for v in box)).resize((PX, PX), Image.LANCZOS).save(out, quality=72, optimize=False); n += 1
        if n % 100 == 0: print('cut', n, round(time.time() - t0), 's', flush=True)
    print('cut', n, 'squares')
