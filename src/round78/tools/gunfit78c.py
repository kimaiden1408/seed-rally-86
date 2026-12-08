# Round 78: the blow's burst of noise made pink-ish (a one-pole low-pass at fP plus some of the white), a 250 Hz hump,
# a two-pole low-pass at fL for the top: fitted to the recorded hammering's thirds
import numpy as np, itertools
from scipy.signal import lfilter
from kerbfit78 import bq, sr
F = np.array([100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3150,4000,5000,6300,8000,10000,12500])
TGT = np.array([-8,-8,-6,-4,0,-5,-5,-8,-9,-7,-7,-8,-10,-9,-9,-12,-13,-18,-22,-23,-23,-24], float)
from scipy.signal import welch
def thirds(y):
    f, P = welch(y, sr, nperseg=4096); o = []
    for fc in F: m = (f >= fc / 2 ** (1 / 6)) & (f < fc * 2 ** (1 / 6)); o.append(10 * np.log10(P[m].sum() + 1e-30))
    o = np.array(o); return o - o.max()
def train(tau, fP, wW, gS, fL, rate=40, secs=0.6, seed=3):
    r = np.random.default_rng(seed); n = int(secs * sr); env = np.zeros(n); t = 0.0; kd = np.exp(-1 / (tau * sr)); e = 0.0; st = set()
    while t < n - 1: st.add(int(t)); t += sr / rate * (1 + 0.15 * (r.random() - 0.5))
    for i in range(n):
        if i in st: e = 0.8 + 0.4 * r.random()
        env[i] = e; e *= kd
    x = r.uniform(-1, 1, n) * env; al = 1 - np.exp(-2 * np.pi * fP / sr); p = lfilter([al], [1, al - 1], x) + wW * x
    b, a = bq('lp', fL, 0.7); y = lfilter(b, a, p); b, a = bq('bp', 250, 2); y += gS * lfilter(b, a, x); return y
best = []
for tau, fP, wW, gS, fL in itertools.product([0.006], [100, 200, 400], [0.02, 0.05, 0.1, 0.2], [0, 0.1, 0.2, 0.4], [2500, 3500, 5000]):
    T = thirds(train(tau, fP, wW, gS, fL)); e = T - TGT; best.append((float(np.sqrt(np.mean(e ** 2))), tau, fP, wW, gS, fL, T))
best.sort(key=lambda q: q[0])
for b in best[:3]: print('rms %.1f dB  tau %.3f fP %d wW %.2f gS %.1f fL %d' % b[:6]); print('   model', ' '.join('%+.0f' % v for v in b[6])); print('   rec  ', ' '.join('%+.0f' % v for v in TGT))
y = train(*best[0][1:6]); print('train rms %.4f peak %.4f' % (np.sqrt(np.mean(y ** 2)), np.abs(y).max()))
