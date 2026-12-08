# Round 78: the blow as a burst of noise (the many modes of socket, anvil, hub and wheel rung at once) through a 250 Hz
# hump, a broad middle band and a shelf to a few kHz, decaying over tau: fitted to the recorded hammering's thirds
import numpy as np, itertools
from scipy.signal import lfilter
from kerbfit78 import bq, sr
from gunfit78 import thirds, TGT
def train(tau, gS, gM, gL, fL, rate=40, secs=0.6, seed=3):
    r = np.random.default_rng(seed); n = int(secs * sr); env = np.zeros(n); t = 0.0; kd = np.exp(-1 / (tau * sr)); e = 0.0; starts = set()
    while t < n - 1: starts.add(int(t)); t += sr / rate * (1 + 0.15 * (r.random() - 0.5))
    for i in range(n):
        if i in starts: e = 0.8 + 0.4 * r.random()
        env[i] = e; e *= kd
    x = r.uniform(-1, 1, n) * env; y = np.zeros(n)
    for (typ, f, q, g) in [('bp', 250, 1.5, gS), ('bp', 1000, 0.7, gM), ('lp', fL, 0.7, gL)]:
        b, a = bq(typ, f, q); y += g * lfilter(b, a, x)
    return y
best = []
for tau, gS, gM, gL, fL in itertools.product([0.004, 0.008, 0.012], [1], [0.3, 0.6, 1.0], [0.05, 0.1, 0.2, 0.4], [2500, 4000, 6000]):
    T = thirds(train(tau, gS, gM, gL, fL)); e = T - TGT; best.append((float(np.sqrt(np.mean(e ** 2))), tau, gS, gM, gL, fL, T))
best.sort(key=lambda q: q[0])
for b in best[:3]: print('rms %.1f dB  tau %.3f gS %.1f gM %.1f gL %.2f fL %d' % b[:6]); print('   model', ' '.join('%+.0f' % v for v in b[6])); print('   rec  ', ' '.join('%+.0f' % v for v in TGT))
y = train(*best[0][1:6]); print('train rms %.4f peak %.4f' % (np.sqrt(np.mean(y ** 2)), np.abs(y).max()))
