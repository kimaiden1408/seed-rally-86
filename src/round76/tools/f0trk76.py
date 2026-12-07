# a tone's fundamental tracked frame by frame (the strongest peak between lo and hi), its level, its 2nd and 3rd
# harmonics' levels relative to it, and the fluctuations: pitch (std %, and of 50 ms steps), level (std dB), and
# the modulation rates of pitch and level (their spectra's peaks)
import sys, numpy as np
sys.path.insert(0, 'tools'); import snd76 as S
from scipy import signal
p, t0, t1, lo, hi = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4]), float(sys.argv[5])
x = S.load(p, t0, t1); n = 2048; hop = 240
f, t, Z = signal.stft(x, S.SR, nperseg=n, noverlap=n - hop, window='hann'); A = np.abs(Z); P = 20 * np.log10(A + 1e-12)
a, b = np.searchsorted(f, lo), np.searchsorted(f, hi); F0 = []; L0 = []; H2 = []; H3 = []; PR = []
df = f[1] - f[0]
for k in range(P.shape[1]):
    col = P[a:b, k]; i = int(np.argmax(col)); y0, y1, y2 = P[a + i - 1, k], P[a + i, k], P[a + i + 1, k]; d = 0.5 * (y0 - y2) / (y0 - 2 * y1 + y2 + 1e-12)
    fr = f[a + i] + d * df; F0.append(fr); L0.append(y1)
    def at(m):
        j = int(round(m * fr / df)); return P[max(0, j - 2):j + 3, k].max() if j + 3 < len(f) else -300
    H2.append(at(2) - y1); H3.append(at(3) - y1)
    lo2, hi2 = np.searchsorted(f, fr / 1.26), np.searchsorted(f, fr * 1.26); PR.append(y1 - np.median(np.concatenate([P[lo2:a + i - 2, k], P[a + i + 3:hi2, k]])))
F0 = np.array(F0); L0 = np.array(L0); fs = S.SR / hop
on = L0 > L0.max() - 15
print('frames %d (%.0f%% on); f0 median %.0f Hz, p10 %.0f p90 %.0f; pitch std %.1f%%; 2f %.1f dB 3f %.1f dB; prominence %.1f dB; level std %.1f dB' % (
    len(F0), 100 * on.mean(), np.median(F0[on]), np.percentile(F0[on], 10), np.percentile(F0[on], 90), 100 * np.std(F0[on]) / np.median(F0[on]), np.median(np.array(H2)[on]), np.median(np.array(H3)[on]), np.median(np.array(PR)[on]), np.std(L0[on])))
def modpk(v):
    v = v - np.mean(v); fq, pw = signal.welch(v, fs, nperseg=min(256, len(v))); m = (fq > 1) & (fq < 60); fq, pw = fq[m], pw[m]
    i = np.argsort(-pw)[:3]; return ', '.join('%.1f Hz' % fq[j] for j in sorted(i))
fon = F0.copy(); fon[~on] = np.median(F0[on])
print('pitch modulation peaks:', modpk(fon / np.median(F0[on])), '| level modulation peaks:', modpk(np.where(on, L0, L0[on].mean())))
