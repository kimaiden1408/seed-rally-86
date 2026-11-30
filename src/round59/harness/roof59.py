# Round 59 (harness/roof59.py): each building's roof colour on the Ring's three courses, from the Rhineland-Palatinate
# survey's aerial photo (DOP20, 2023; its open web map service, EPSG:25832, at 0.4 m a pixel), (c) GeoBasis-DE /
# LVermGeoRP 2026, dl-de/by-2-0, www.lvermgeo.rlp.de [Daten bearbeitet]. For every survey building (work/r59/l2) and
# every map outline of the pack (work/site58/real/<pack>.json): the photo's pixels inside its outline drawn in to 60 %
# about its middle (a roof leans out in the photo by its height - up to 2 or 3 m - so its edges are not used), their
# median; none where fewer than 8 pixels, or where they are green (a tree over it). Then set as the game's colours: the
# photo's own asphalt along the 24 Hours layout's line (both circuits) made the game's own asphalt colour (its tarmac,
# #46484b), each channel scaled alike for every building - so a roof stands to the road as it does in the photo, and
# the photo's blue cast (about a tenth) is taken out. Only the colours are kept; the photo is not. Writes work/r59/rc/<pack>.json: {"l2": {id: "rrggbb"}, "bld": {index: "rrggbb"}}; caches the photo's squares
# (400 m, 1000 px) in work/r59/dop (downloaded data: its own directory, read only as images).
# python3 -I harness/roof59.py nordschleife n24h gp   (from /home/claude/sr86)
import sys, os, json, math, subprocess
sys.path.insert(0, '/home/claude/sr86/harness')
import numpy as np
from PIL import Image, ImageDraw
from geo57 import Frame
from utm58 import fwd
DOP, OUT, T, PX = 'work/r59/dop', 'work/r59/rc', 400, 0.4
URL = 'https://geo4.service24.rlp.de/wms/rp_dop20.fcgi?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=rp_dop20&STYLES=&CRS=EPSG:25832&BBOX=%d,%d,%d,%d&WIDTH=1000&HEIGHT=1000&FORMAT=image/jpeg'
tiles, stats = {}, {'fetched': 0, 'cached': 0}

def tile(e0, n0):
    k = (e0, n0)
    if k in tiles: return tiles[k]
    f = os.path.join(DOP, '%d_%d.jpg' % (e0, n0))
    if not os.path.exists(f):
        subprocess.run(['curl', '-s', '--max-time', '90', '--retry', '3', '-o', f, URL % (e0, n0, e0 + T, n0 + T)], check=True); stats['fetched'] += 1
    else: stats['cached'] += 1
    a = np.asarray(Image.open(f).convert('RGB'))
    if a.shape != (1000, 1000, 3): raise SystemExit('bad tile %s' % f)
    tiles[k] = a; return a

def crop(E0, N0, E1, N1):
    # (the photo over E0..E1, N0..N1 on the tiles' own grid of pixels: column E / PX, row -N / PX (southward); with the
    # first column and row it starts at)
    c0, c1, r0, r1 = int(math.floor(E0 / PX)), int(math.ceil(E1 / PX)), int(math.floor(-N1 / PX)), int(math.ceil(-N0 / PX))
    out = np.zeros((r1 - r0, c1 - c0, 3), np.uint8); n = int(T / PX)
    for te in range(int(E0 // T) * T, int(E1 // T) * T + 1, T):
        for tn in range(int(N0 // T) * T, int(N1 // T) * T + 1, T):
            a = tile(te, tn); tc, tr = int(round(te / PX)), int(round(-(tn + T) / PX))
            a0, a1, b0, b1 = max(c0, tc), min(c1, tc + n), max(r0, tr), min(r1, tr + n)
            if a1 > a0 and b1 > b0: out[b0 - r0:b1 - r0, a0 - c0:a1 - c0] = a[b0 - tr:b1 - tr, a0 - tc:a1 - tc]
    return out, c0, r0

def balance(K, en):
    # (the course's asphalt in the photo - a pixel's 3 x 3 every third point of its line - its median, and the gains that
    # make it grey)
    S = []
    for k in range(0, len(K['r']['x']), 3):
        e, n = en(K['r']['x'][k], K['r']['z'][k]); te, tn = int(e // T) * T, int(n // T) * T
        if (te, tn) not in tiles and not os.path.exists(os.path.join(DOP, '%d_%d.jpg' % (te, tn))): continue
        a = tile(te, tn); j = int((e - te) / PX); i = int((tn + T - n) / PX)
        if 2 <= i < 998 and 2 <= j < 998: S.append(a[i - 1:i + 2, j - 1:j + 2].reshape(-1, 3).astype(float).mean(0))
    if len(S) < 20: return [1.0, 1.0, 1.0], None, len(S)
    med = np.median(np.array(S), 0); return [float(t / v) for t, v in zip(TARMAC, med)], [round(float(v), 1) for v in med], len(S)

GAIN = [1.0, 1.0, 1.0]
TARMAC = (0x46, 0x48, 0x4b)  # (the game's own asphalt: roadTex's tarmac)
def colour(rings_en):
    # (the median of the photo inside the outlines, each drawn in to 60 % about its middle)
    E0 = min(e for R in rings_en for e, n in R) - 1; E1 = max(e for R in rings_en for e, n in R) + 1
    N0 = min(n for R in rings_en for e, n in R) - 1; N1 = max(n for R in rings_en for e, n in R) + 1
    a, c0, r0 = crop(E0, N0, E1, N1); m = Image.new('L', (a.shape[1], a.shape[0]), 0); d = ImageDraw.Draw(m)
    for R in rings_en:
        ce = sum(e for e, n in R) / len(R); cn = sum(n for e, n in R) / len(R)
        d.polygon([((ce + (e - ce) * 0.6) / PX - c0, -(cn + (n - cn) * 0.6) / PX - r0) for e, n in R], fill=1)
    px = a[np.asarray(m) > 0]
    if len(px) < 8: return None
    c = np.median(px, axis=0)
    if c[1] > c[0] * 1.08 and c[1] > c[2] * 1.05: return None  # (green: a tree over it, or the ground)
    return '%02x%02x%02x' % tuple(int(min(255, max(0, round(v * g)))) for v, g in zip(c, GAIN))

def main(names):
    os.makedirs(DOP, exist_ok=True); os.makedirs(OUT, exist_ok=True)
    global GAIN
    K0 = json.load(open('work/site58/real/n24h.json')); F0 = Frame(*K0['o']); GAIN, med, ns = balance(K0, lambda x, z: fwd(*F0.ll(x, z)))
    print('asphalt along the 24 Hours line', med, 'from', ns, 'places; gains', [round(g, 3) for g in GAIN], flush=True)
    for nm in names:
        K = json.load(open('work/site58/real/%s.json' % nm)); F = Frame(*K['o'])
        en = lambda x, z: fwd(*F.ll(x, z))
        res = {'l2': {}, 'bld': {}, 'cal': {'asphalt': med, 'n': ns, 'line': 'n24h', 'tarmac': '46484b', 'gain': [round(g, 3) for g in GAIN]}}; nl = nb = 0
        L2 = json.load(open('work/r59/l2/%s.json' % nm)) if os.path.exists('work/r59/l2/%s.json' % nm) else []
        for u in L2:
            R = []
            for g in [u['g']] + u.get('g2', []):
                if len(g) >= 6: R.append([en(u['c'][0] + g[k] / 10, u['c'][1] + g[k + 1] / 10) for k in range(0, len(g) - 1, 2)])
            if not R: continue
            c = colour(R); nl += 1
            if c: res['l2'][u['id']] = c
        for i, b in enumerate(K.get('bld', [])):
            if len(b['x']) < 3: continue
            c = colour([[en(x, z) for x, z in zip(b['x'], b['z'])]]); nb += 1
            if c: res['bld'][str(i)] = c
        json.dump(res, open(os.path.join(OUT, nm + '.json'), 'w'), separators=(',', ':'))
        print(nm, 'survey buildings %d, coloured %d; map outlines %d, coloured %d' % (nl, len(res['l2']), nb, len(res['bld'])), json.dumps(stats), flush=True)

if __name__ == '__main__':
    main(sys.argv[1:] or ['nordschleife', 'n24h', 'gp'])
