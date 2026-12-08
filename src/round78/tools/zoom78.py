# Round 78: a closer look at a few recordings - a fine spectrogram up to fmax, the 1 ms level, and the envelope's spectrum
import sys, numpy as np, os
sys.path.insert(0, '/home/claude/sr86/tools'); from ana78 import load_any
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
from scipy.signal import spectrogram, welch
out, fmax = sys.argv[1], float(sys.argv[2]); files = sys.argv[3:]
fig, axs = plt.subplots(len(files), 3, figsize=(19, 3.2 * len(files)), gridspec_kw={'width_ratios': [3, 2, 1.3]}); axs = np.atleast_2d(axs)
for k, fn in enumerate(files):
    x, sr = load_any(fn); n = 4096 if fmax < 3000 else 1024
    f, t, S = spectrogram(x, sr, nperseg=n, noverlap=n - n // 16)
    a = axs[k, 0]; a.pcolormesh(t, f, 10 * np.log10(S + 1e-14), vmin=10 * np.log10(S.max()) - 70, shading='auto', cmap='magma'); a.set_ylim(0, fmax); a.set_title(os.path.basename(fn), fontsize=9)
    h = int(sr / 1000); m = len(x) // h; e = np.sqrt((x[:m * h].reshape(m, h) ** 2).mean(1)); a = axs[k, 1]; a.plot(np.arange(m) / 1000, 20 * np.log10(e + 1e-9), lw=0.5); a.set_ylim(-70, 0)
    ee = e - e.mean(); fm, P = welch(ee, 1000, nperseg=min(len(ee), 1024)); a = axs[k, 2]; a.semilogy(fm, P, lw=0.7); a.set_xlim(0, 250)
plt.tight_layout(); plt.savefig(out, dpi=58); print(out)
