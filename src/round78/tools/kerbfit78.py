# Round 78: fit the kerb rumble's model (a train of blows, one a rib, through the tyre's and body's resonances) to the
# three recorded kerbs' harmonic envelopes
import numpy as np, itertools
from scipy.signal import lfilter, welch
sr = 48000
def bq(typ, f, q):
    w = 2 * np.pi * f / sr; cs = np.cos(w); al = np.sin(w) / (2 * q); a0 = 1 + al
    if typ == 'lp': b = [(1 - cs) / 2, 1 - cs, (1 - cs) / 2]
    else: b = [al, 0, -al]
    return np.array(b) / a0, np.array([1, -2 * cs / a0, (1 - al) / a0])
def blows(v, secs, d, jit, seed=1, lam=0.5):
    r = np.random.default_rng(seed); n = int(secs * sr); x = np.zeros(n); f0 = v / lam; T = sr / f0
    tau = int(np.clip(d / v * sr, 0.0008 * sr, 0.6 * T)); pul = 0.5 - 0.5 * np.cos(2 * np.pi * np.arange(tau) / tau)
    t = 0.0
    while t < n - tau - 2:
        i = int(t); a = 1 + 0.25 * r.standard_normal(); x[i:i + tau] += a * pul; t += T * (1 + jit * r.standard_normal())
    return x
TGT = {36.58: [-2, 0, -11, -16, -12, -19, -28, -23, -19, -23, -26, -33, -26, -33, -39, -41, -40, -37, -39, -38, -42, -40, -38, -41, -43],
       71.93: [-3, -6, -7, -4, -5, 0, -10, -12, -18, -12, -19, -26, -23, -25, -24, -28, -29, -32, -30, -34, -33, -33, -31, -33, -38],
       101.28: [-14, 0, -10, -11, -11, -17, -17, -24, -15, -27, -19, -23, -27, -27, -21, -22, -20, -23, -26, -25, -31, -31, -30, -33, -31]}
def harm(y, f0, K=25):
    f, P = welch(y, sr, nperseg=32768); df = f[1]; H = []
    for k in range(1, K + 1): i = int(round(k * f0 / df)); w = max(1, int(0.08 * f0 / df)); H.append(10 * np.log10(P[i - w:i + w + 1].max() + 1e-30))
    H = np.array(H); return H - H.max()
def model(v, d, W, jit=0.012, secs=3, seed=1):
    x = blows(v, secs, d, jit, seed); y = np.zeros_like(x)
    for (typ, f, q, g) in W:
        if g == 0: continue
        b, a = bq(typ, f, q); y += g * lfilter(b, a, x)
    return y
if __name__ == '__main__':
    best = []
    for d, gT, gC, gB, gL, fL in itertools.product([0.05, 0.08, 0.12, 0.18], [1, 2], [0.5, 1, 2], [0.5, 1, 2, 3], [0.25, 0.5, 1], [600, 1200]):
        W = [('bp', 80, 2.5, gT), ('bp', 212, 9, gC), ('bp', 430, 2, gB), ('lp', fL, 0.7, gL)]; err = 0; out = {}
        for f0, T in TGT.items():
            H = harm(model(f0 * 0.5, d, W, secs=1.5), f0); e = H - np.array(T); err += float(np.mean(e[:20] ** 2)); out[f0] = H
        best.append((err / 3, d, gT, gC, gB, gL, fL, out))
    best.sort(key=lambda q: q[0])
    for b in best[:4]:
        print('rms err %.1f dB  d %.2f  tyre %.1f cav %.1f body %.1f lp %.2f@%d' % (np.sqrt(b[0]), *b[1:7]))
        for f0 in TGT: print('   %6.2f model ' % f0, ' '.join('%+.0f' % h for h in b[7][f0][:20])); print('          rec   ', ' '.join('%+.0f' % h for h in TGT[f0][:20]))
