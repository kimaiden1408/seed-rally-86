# Round 58 (harness/crops58.py): the survey crops round T13 that the other round 58 scripts read, cut from the
# Rhineland-Palatinate survey's open data tiles (c) GeoBasis-DE / LVermGeoRP 2026, dl-de/by-2-0, www.lvermgeo.rlp.de
# [Daten bearbeitet] - in work/r58/rlp, as downloaded from the survey's open data: the aerial photo DOP20 RGB tile
# dop_354_5578.jp2 (2023, 20 cm, 2 km square), the surface model DOM1 and the terrain model DGM1 tiles dom1_353_5578.tif,
# dom1_354_5578.tif, dgm1_353_5578.tif, dgm1_354_5578.tif (2025, 1 m, 1 km squares; ETRS89 / UTM 32N).
#   work/r58/dop_t13b.png   the photo from E 354000 to 354340, N 5578460 down to 5578050 (1700 x 2050 pixels)
#   work/r58/dom_win.npy    the surface model, 400 x 300 cells, the first cell's centre at E 353972.5, N 5578416.5
#   work/r58/dgm_win.npy    the terrain model, the same cells;  work/r58/nd_win.npy: the one less the other
# python3 -I harness/crops58.py [--write]   (from /home/claude/sr86; without --write it compares with the crops there)
import sys, os
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
W, R = 'work/r58/', 'work/r58/rlp/'

def win(kind):  # (the two tiles side by side: their first cells' centres at E 353000.5 / 354000.5, N 5578999.5)
    a = np.asarray(Image.open(R + '%s1_353_5578.tif' % kind)); b = np.asarray(Image.open(R + '%s1_354_5578.tif' % kind))
    return np.concatenate([a, b], axis=1)[583:883, 972:1372].astype(np.float32)

dom, dgm = win('dom'), win('dgm')
dop = np.asarray(Image.open(R + 'dop_354_5578.jp2').crop((0, 7700, 1700, 9750)).convert('RGB'))  # (its first pixel's centre: E 354000.1, N 5579999.9)
out = {'dom_win.npy': dom, 'dgm_win.npy': dgm, 'nd_win.npy': dom - dgm, 'dop_t13b.png': dop}
for name, a in out.items():
    p = W + name
    if '--write' in sys.argv or not os.path.exists(p):
        (Image.fromarray(a).save(p) if name.endswith('.png') else np.save(p, a)); print('written', p)
    else:
        old = np.asarray(Image.open(p).convert('RGB')) if name.endswith('.png') else np.load(p)
        print(name, 'the same' if old.shape == a.shape and np.array_equal(old, a) else 'DIFFERENT')
