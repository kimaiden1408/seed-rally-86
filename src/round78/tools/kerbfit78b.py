# Round 78: the kerb model with each blow's two parts - the tyre pushed over the rib (smooth, d/v long) and the tread
# striking the rib's edge (a click, 0.4 ms, growing with speed) - fitted to the recorded kerbs' harmonics 2-20
import numpy as np, itertools
from scipy.signal import lfilter
from kerbfit78 import bq, harm, TGT, sr
def blows2(v, secs, d, jit, cw, seed=1, lam=0.5):
    r = np.random.default_rng(seed); n = int(secs * sr); x = np.zeros(n); c = np.zeros(n); f0 = v / lam; T = sr / f0
    tau = int(np.clip(d / v * sr, 0.0008 * sr, 0.6 * T)); pul = 0.5 - 0.5 * np.cos(2 * np.pi * np.arange(tau) / tau)
    tc = max(3, int(0.0004 * sr)); clk = np.sin(np.pi * np.arange(tc) / tc)
    t = 0.0
    while t < n - tau - 2:
        i = int(t); a = 1 + 0.25 * r.standard_normal(); x[i:i + tau] += a * pul; c[i:i + tc] += a * cw * (0.6 + 0.8 * r.random()) * clk; t += T * (1 + jit * r.standard_normal())
    return x, c
def model2(v, d, gT, gC, gB, gL, c0, p, jit=0.012, secs=1.5):
    cw = c0 * (v / 36) ** p; x, c = blows2(v, secs, d, jit, cw); y = np.zeros_like(x)
    for (typ, f, q, g) in [('bp', 80, 2.5, gT), ('bp', 212, 9, gC), ('bp', 430, 2, gB), ('lp', 700, 0.7, gL)]:
        b, a = bq(typ, f, q); y += g * lfilter(b, a, x)
    b, a = bq('lp', 2500, 0.7); y += lfilter(b, a, c); return y
if __name__ == '__main__':
    best = []
    for d, gT, gC, gB, gL, c0, p in itertools.product([0.1, 0.16, 0.25], [1, 2], [0.5, 1], [1, 2, 4], [0.5, 1], [0.1, 0.2, 0.4, 0.8], [1.5, 2.5]):
        err = 0; out = {}
        for f0, T in TGT.items():
            H = harm(model2(f0 * 0.5, d, gT, gC, gB, gL, c0, p), f0); H = H - H[1:].max(); Tt = np.array(T) - max(T[1:]); e = (H - Tt)[1:20]; err += float(np.mean(e ** 2)); out[f0] = H
        best.append((err / 3, d, gT, gC, gB, gL, c0, p, out))
    best.sort(key=lambda q: q[0])
    for b in best[:3]:
        print('rms err %.1f dB  d %.2f tyre %.1f cav %.1f body %.1f lp %.1f click %.2f p %.1f' % (np.sqrt(b[0]), *b[1:8]))
        for f0 in TGT: print('   %6.2f model ' % f0, ' '.join('%+.0f' % h for h in b[8][f0][:20])); print('          rec   ', ' '.join('%+.0f' % (h - max(TGT[f0][1:])) for h in TGT[f0][:20]))
