# a steady tone's life in a clip: found as the strongest narrow peak between lo and hi; its level through time (20 ms
# steps, relative to its peak), its share of the whole while on, its rise (-20 to -3 dB), its pitch's spread, its 2nd
# harmonic, and how much its level fluctuates while on
import sys, numpy as np
sys.path.insert(0, 'tools'); import snd76 as S
from scipy import signal
p, lo, hi = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]); t0 = float(sys.argv[4]) if len(sys.argv) > 4 else 0; t1 = float(sys.argv[5]) if len(sys.argv) > 5 else None
x = S.load(p, t0, t1); f, P = signal.welch(x, S.SR, nperseg=16384); m = (f >= lo) & (f <= hi)
if not m.any() or P[m].max() <= 0: print('no tone'); sys.exit()
f0 = f[m][np.argmax(P[m])]
def band(fc, bw=0.03):
    sos = signal.butter(4, (fc * (1 - bw), fc * (1 + bw)), btype='band', fs=S.SR, output='sos'); return signal.sosfilt(sos, x)
y = band(f0); y2 = band(2 * f0) if 2 * f0 < 20000 else y * 0; w = int(0.02 * S.SR)
L = np.array([20 * np.log10(np.sqrt((y[a:a + w] ** 2).mean()) + 1e-20) for a in range(0, len(y) - w, w)]); T = np.array([20 * np.log10(np.sqrt((x[a:a + w] ** 2).mean()) + 1e-20) for a in range(0, len(x) - w, w)])
L2 = np.array([20 * np.log10(np.sqrt((y2[a:a + w] ** 2).mean()) + 1e-20) for a in range(0, len(y2) - w, w)])
mx = L.max(); on = np.flatnonzero(L > mx - 20)
if len(on) == 0 or mx < -90: print('f %.0f: silent' % f0); sys.exit()
zc = np.flatnonzero((y[1:] > 0) & (y[:-1] <= 0)); fz = []
for k in on:
    z = zc[(zc >= k * w) & (zc < (k + 1) * w)]
    if len(z) > 3: fz.append(S.SR * (len(z) - 1) / (z[-1] - z[0]))
fz = np.array(fz); i = on[0]; j = i
while j < len(L) and L[j] < mx - 3: j += 1
print('tone %.0f Hz: on %.2f-%.2f s, peak %.1f dB; share of the whole while on %.1f dB; rise %d ms; pitch spread p10-p90 %.2f%%; 2nd harmonic %.1f dB; level std while on %.1f dB' % (
    f0, t0 + on[0] * 0.02, t0 + on[-1] * 0.02, mx, np.median(L[on] - T[on]), (j - i) * 20, 100 * (np.percentile(fz, 90) - np.percentile(fz, 10)) / np.median(fz) if len(fz) > 3 else -1, np.median(L2[on] - L[on]), np.std(L[on])))
