# Round 78: the game's kerb renders against the plain tarmac at the same speed (the kerb's own share: their difference),
# its harmonics beside the recorded kerbs', and the level in the low band (30-300 Hz) and overall
import sys, numpy as np
sys.path.insert(0, '/home/claude/sr86/tools'); from ana78 import load_any
from scipy.signal import welch, butter, sosfiltfilt
REC = {18: [-2, 0, -11, -16, -12, -19, -28, -23, -19, -23, -26, -33, -26, -33, -39, -41, -40, -37, -39, -38],
       36: [-3, -6, -7, -4, -5, 0, -10, -12, -18, -12, -19, -26, -23, -25, -24, -28, -29, -32, -30, -34],
       51: [-14, 0, -10, -11, -11, -17, -17, -24, -15, -27, -19, -23, -27, -27, -21, -22, -20, -23, -26, -25]}
F0 = {18: 18.3 / 0.5, 36: 36 / 0.5, 51: 50.6 / 0.5}
def lvl(y): return 20 * np.log10(np.sqrt(np.mean(y ** 2)) + 1e-12)
def band(y, sr, lo, hi): return sosfiltfilt(butter(4, [lo, hi], 'bandpass', fs=sr, output='sos'), y)
for v in (18, 36, 51):
    for vw in ('', '_in'):
        k, sr = load_any('results/r78/new/kerb%d%s.wav' % (v, vw)); t, _ = load_any('results/r78/new/tar%d%s.wav' % (v, vw)); k = k[int(0.5 * sr):]; t = t[int(0.5 * sr):]
        f, P = welch(k, sr, nperseg=32768); df = f[1]; f0 = F0[v]; H = []
        for n in range(1, 21): i = int(round(n * f0 / df)); w = max(1, int(0.06 * f0 / df)); H.append(10 * np.log10(P[i - w:i + w + 1].max() + 1e-30))
        H = np.array(H); H -= H[1:].max(); R = np.array(REC[v]) - max(REC[v][1:]); e = (H - R)[1:]
        print('kerb %2d m/s %-4s overall %+.1f dB over tarmac, 30-300 Hz %+.1f dB | harmonics vs recorded: rms %.1f dB' % (v * (1 if v != 51 else 1), vw or 'out', lvl(k) - lvl(t), lvl(band(k, sr, 30, 300)) - lvl(band(t, sr, 30, 300)), np.sqrt(np.mean(e ** 2))))
        print('     game', ' '.join('%+.0f' % h for h in H)); print('     rec ', ' '.join('%+.0f' % h for h in R))
