# tonal segments of a clip: runs of frames whose strongest peak stands >= prom dB over the frame's median and stays
# within 6% of pitch; each run's time, length, median pitch, its wander (std % of pitch), its harmonics (levels of 2f,
# 3f, and of f/2, relative to f, dB) and how far it stands out
import sys, numpy as np
sys.path.insert(0, 'tools'); import snd76 as S
from scipy import signal
path = sys.argv[1]; fmin = float(sys.argv[2]) if len(sys.argv) > 2 else 400; prom = float(sys.argv[3]) if len(sys.argv) > 3 else 15
x = S.load(path); n = 4096; hop = 512
f, t, Z = signal.stft(x, S.SR, nperseg=n, noverlap=n - hop, window='hann'); P = 20 * np.log10(np.abs(Z) + 1e-12)
lo = np.searchsorted(f, fmin); hi = np.searchsorted(f, 16000); runs = []; cur = []
def lvl(k, fr):
    i = int(round(fr / (f[1] - f[0])));
    if i < 2 or i >= len(f) - 2: return -300
    return P[i - 2:i + 3, k].max()
for k in range(P.shape[1]):
    col = P[lo:hi, k]; i = int(np.argmax(col)); med = np.median(col)
    ok = col[i] - med >= prom; fr = f[lo + i]
    if ok and cur and abs(fr - cur[-1][1]) < 0.06 * cur[-1][1]: cur.append((t[k], fr, col[i], col[i] - med, k)); continue
    if len(cur) >= 3: runs.append(cur)
    cur = [(t[k], fr, col[i], col[i] - med, k)] if ok else []
if len(cur) >= 3: runs.append(cur)
for r in runs:
    fr = np.array([q[1] for q in r]); f0 = np.median(fr); ks = [q[4] for q in r]
    h2 = np.median([lvl(k, 2 * f0) - P[:, k].max() for k in ks]); h3 = np.median([lvl(k, 3 * f0) - P[:, k].max() for k in ks]); hh = np.median([lvl(k, f0 / 2) - P[:, k].max() for k in ks])
    print('t %6.2f-%6.2f  %5.0f ms  f %7.1f Hz  wander %4.1f%%  prom %4.1f dB  2f %5.1f 3f %5.1f f/2 %5.1f' % (r[0][0], r[-1][0], (r[-1][0] - r[0][0]) * 1000 + hop / 48, f0, 100 * np.std(fr) / f0, np.median([q[3] for q in r]), h2, h3, hh))
