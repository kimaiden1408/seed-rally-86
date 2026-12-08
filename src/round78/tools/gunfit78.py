# Round 78: the impact wrench's blow (an impulse into three rings, a crack of noise above 1.5 kHz): gains fitted to the
# recorded hammering's thirds (un2, un3 and s2 averaged, 100 Hz - 12.5 kHz)
import numpy as np, itertools
from scipy.signal import lfilter, welch
from kerbfit78 import bq, sr
F = np.array([100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3150,4000,5000,6300,8000,10000,12500])
REC = {'un2': [-6,-5,-5,-2,-1,-7,-5,-6,-5,-2,-2,-2,-5,-1,0,-5,-8,-11,-15,-15,-15,-17], 'un3': [-13,-11,-7,-5,0,-2,-5,-8,-9,-6,-6,-7,-8,-5,-7,-10,-11,-16,-20,-21,-21,-23],
       's2': [-7,-9,-8,-5,0,-6,-6,-10,-13,-15,-15,-17,-17,-22,-20,-22,-22,-28,-31,-33,-34,-33]}
TGT = np.mean([np.array(v) for v in REC.values()], axis=0); TGT -= TGT.max()
def thirds(y):
    f, P = welch(y, sr, nperseg=4096); o = []
    for fc in F: m = (f >= fc / 2 ** (1 / 6)) & (f < fc * 2 ** (1 / 6)); o.append(10 * np.log10(P[m].sum() + 1e-30))
    o = np.array(o); return o - o.max()
def blow_train(gS, gM, gH, gC, rate=40, secs=1.0, seed=3):
    r = np.random.default_rng(seed); n = int(secs * sr); x = np.zeros(n); c = np.zeros(n); t = 0.0; kd = np.exp(-1 / (0.0008 * sr)); nz = r.uniform(-1, 1, n)
    while t < n - 1: i = int(t); a = 0.8 + 0.4 * r.random(); x[i] = a; t += sr / rate * (1 + 0.15 * (r.random() - 0.5))
    e = 0.0
    for i in range(n):
        if x[i] > 0: e = x[i]
        c[i] = nz[i] * e; e *= kd
    y = np.zeros(n)
    for (typ, f, q, g, s) in [('bp', 250, 8, gS, x), ('bp', 900, 6, gM, x), ('bp', 2400, 5, gH, x)]:
        b, a = bq(typ, f, q); y += g * lfilter(b, a, s)
    w = 2 * np.pi * 1500 / sr; cs = np.cos(w); al = np.sin(w) / (2 * 0.7); a0 = 1 + al; b = np.array([(1 + cs) / 2, -(1 + cs), (1 + cs) / 2]) / a0; a = np.array([1, -2 * cs / a0, (1 - al) / a0])
    y += gC * lfilter(b, a, c); return y
best = []
for gS, gM, gH, gC in itertools.product([1], [0.3, 0.5, 0.8, 1.2], [0.2, 0.4, 0.7, 1.0], [0.002, 0.005, 0.01, 0.02, 0.04]):
    T = thirds(blow_train(gS, gM, gH, gC, secs=0.6)); e = T - TGT; best.append((float(np.sqrt(np.mean(e ** 2))), gS, gM, gH, gC, T))
best.sort(key=lambda q: q[0])
for b in best[:3]: print('rms %.1f dB  gS %.1f gM %.1f gH %.1f gC %.3f' % b[:5]); print('   model', ' '.join('%+.0f' % v for v in b[5])); print('   rec  ', ' '.join('%+.0f' % v for v in TGT))
y = blow_train(*best[0][1:5], secs=1.0); print('blow train rms %.4f peak %.4f' % (np.sqrt(np.mean(y ** 2)), np.abs(y).max()))
