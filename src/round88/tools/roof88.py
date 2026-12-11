# Round 88: each land building's roof colour from the aerial photograph over its square (GSI's seamless orthophotos,
# cut to the squares by tools/photo88.py): the median colour of the photograph's pixels inside the building's outline,
# taken in a pixel from its edges where the outline is big enough (its walls, its shadow and its neighbours left out).
# Written as the land's bundles again with each square's colours beside its buildings: q.rc[i] = 0xRRGGBB for q.bld[i],
# -1 where there is no photograph or the outline falls outside it. The bundles read from work/r86/world/w86 (round 86's),
# written to work/r88/w86rc. Source credit: 国土地理院 (GSI Japan), シームレス空中写真.
# usage: python3 tools/roof88.py
import json, os, glob, time
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
TS, PX = 800, 512
SRC, OUT, PH = 'work/r86/world/w86', 'work/r88/w86rc', 'work/r88/photo/sq'
os.makedirs(OUT, exist_ok=True)
K = PX / TS  # (pixels a metre)

def roofs(q):
    fn = os.path.join(PH, 'p_%d_%d.jpg' % (q['a'], q['b']))
    B = q.get('bld') or []
    if not os.path.exists(fn): return [-1] * len(B), 0
    im = np.asarray(Image.open(fn).convert('RGB')); out = []; got = 0
    for b in B:
        x = z = 0; P = []
        for k in range(2, len(b) - 1, 2):
            x += b[k]; z += b[k + 1]; P.append((x / 10 * K, z / 10 * K))
        if len(P) < 3: out.append(-1); continue
        xs = [p[0] for p in P]; zs = [p[1] for p in P]
        x0, x1, z0, z1 = int(np.floor(min(xs))), int(np.ceil(max(xs))), int(np.floor(min(zs))), int(np.ceil(max(zs)))
        if x1 < 0 or z1 < 0 or x0 >= PX or z0 >= PX: out.append(-1); continue
        x0c, z0c, x1c, z1c = max(0, x0), max(0, z0), min(PX - 1, x1), min(PX - 1, z1)
        w, h = x1c - x0c + 1, z1c - z0c + 1
        m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).polygon([(px - x0c, pz - z0c) for px, pz in P], fill=255)
        M = np.asarray(m) > 0
        if M.sum() > 16: M2 = np.asarray(m.filter(ImageFilter.MinFilter(3))) > 0; M = M2 if M2.sum() >= 4 else M
        sub = im[z0c:z1c + 1, x0c:x1c + 1]
        if M.sum() == 0:
            cx, cz = int(np.clip(sum(xs) / len(xs), 0, PX - 1)), int(np.clip(sum(zs) / len(zs), 0, PX - 1)); c = im[cz, cx]
        else: c = np.median(sub[M], axis=0)
        r, g, bb = (int(round(v)) for v in c); out.append((r << 16) | (g << 8) | bb); got += 1
    return out, got

t0 = time.time(); nb = ng = 0
for fn in sorted(glob.glob(os.path.join(SRC, 'b_*.json'))):
    D = json.load(open(fn))
    for q in D['sq']:
        rc, got = roofs(q); q['rc'] = rc; nb += len(rc); ng += got
    json.dump(D, open(os.path.join(OUT, os.path.basename(fn)), 'w'), separators=(',', ':'))
    print(os.path.basename(fn), nb, ng, round(time.time() - t0), 's', flush=True)
for f in ('index.json',):
    if os.path.exists(os.path.join(SRC, f)): open(os.path.join(OUT, f), 'w').write(open(os.path.join(SRC, f)).read())
print('buildings', nb, 'coloured', ng, round(time.time() - t0), 's')
