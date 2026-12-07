# a clip's tonal map: every 'step' s, the strongest peaks (prominence over the +-1/3 octave median >= prom dB) with
import os
# their level relative to that window's loudest bin, and the window's level (dB re full scale)
import sys, numpy as np
sys.path.insert(0, 'tools'); import snd76 as S
from scipy import signal
p = sys.argv[1]; step = float(sys.argv[2]) if len(sys.argv) > 2 else 0.25; prom = float(sys.argv[3]) if len(sys.argv) > 3 else 18
t0 = float(sys.argv[4]) if len(sys.argv) > 4 else 0; t1 = float(sys.argv[5]) if len(sys.argv) > 5 else None
x = S.load(p, t0, t1); W = int(step * S.SR)
for a in range(0, len(x) - W, W):
    seg = x[a:a + W]; lv = 20 * np.log10(np.sqrt((seg * seg).mean()) + 1e-20)
    f, P = signal.welch(seg, S.SR, nperseg=4096, noverlap=2048); L = 10 * np.log10(P + 1e-30)
    pk, _ = signal.find_peaks(L, distance=3); out = []
    for i in pk:
        if f[i] < 150 or f[i] > float(os.environ.get('FMAX', 12000)): continue
        lo, hi = np.searchsorted(f, f[i] / 1.26), np.searchsorted(f, f[i] * 1.26); ref = np.concatenate([L[lo:max(lo, i - 2)], L[i + 3:hi]])
        if len(ref) < 4: continue
        pr = L[i] - np.median(ref)
        if pr >= prom: out.append((pr, f[i], L[i] - L.max()))
    out.sort(reverse=True)
    import os
    if os.environ.get('DOM') and not any(pr >= float(os.environ['DOM']) and rl >= -12 for pr, fr, rl in out): continue
    print('%6.2f %6.1f dB | ' % (t0 + a / S.SR, lv) + '  '.join('%6.0f(%2.0f,%3.0f)' % (fr, pr, rl) for pr, fr, rl in out[:5]))
