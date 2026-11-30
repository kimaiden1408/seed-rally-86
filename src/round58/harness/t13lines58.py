# Round 58: the Nordschleife's T13 straight, its white lines found on the orthophoto (RLP DOP20 2023, 20 cm: (c)
# GeoBasis-DE / LVermGeoRP 2026, dl-de/by-2-0), every metre along the map's line (s 320-699 of the strip along OSM ways
# Hohenrain, the south-east bridge, T13, the north-west bridge, Sabine-Schmitz-Kurve). Across each place: the photo's
# brightness every 5 cm from 12 m left (south-west) to 8 m right (north-east) of the map's line; the asphalt's level, the
# median over -1.5..2.5 m; a line is the first two samples in a row brighter than that by 30, going out from 0.5 m each
# way; its middle 7 cm further out (a line some 14 cm wide). Writes work/r58/track_lines_raw.npy: [s, asphalt, sw, ne]
# (NaN where no line). Run with python3 -I from /home/claude/sr86; compares itself with the file there if there is one.
import sys, os
import numpy as np
sys.path.insert(0, 'harness')
from ustrip58 import Strip, lineU, dop
P = lineU([799394495, 41395668, 41395670, 41395673, 1009142894]); S = Strip(P)
oo = np.arange(12.0, -8.0, -0.05); i0 = int(np.argmin(np.abs(oo - 0.5)))
rows = []
for s in range(320, 700):
    X, Y, lx, ly = S.frame(np.array([float(s)])); E = X[0] + lx[0] * oo; N = Y[0] + ly[0] * oo
    b = dop(E, N).mean(-1); A = float(np.median(b[(oo >= -1.5) & (oo <= 2.5)])); thr = A + 30
    ne = np.nan
    for i in range(i0, len(oo) - 1):
        if b[i] > thr and b[i + 1] > thr: ne = oo[i] - 0.07; break
    sw = np.nan
    for i in range(i0, 0, -1):
        if b[i] > thr and b[i - 1] > thr: sw = oo[i] + 0.07; break
    rows.append([s, A, sw, ne])
R = np.array(rows)
out = 'work/r58/track_lines_raw.npy'
if os.path.exists(out):
    old = np.load(out); same = np.allclose(np.nan_to_num(old[:, 2:], nan=99), np.nan_to_num(R[:, 2:], nan=99), atol=0.011)
    print('against the saved detections: %s (largest difference %.3f m)' % ('the same' if same else 'DIFFERENT', float(np.nanmax(np.abs(np.nan_to_num(old[:, 2:], nan=99) - np.nan_to_num(R[:, 2:], nan=99))))))
    if not same and '--write' not in sys.argv: sys.exit(1)
if '--write' in sys.argv or not os.path.exists(out): np.save(out, R); print('written', out)
print('lines found: south-west %d, north-east %d of %d places' % (int(np.sum(~np.isnan(R[:, 2]))), int(np.sum(~np.isnan(R[:, 3]))), len(R)))
