# Round 78: a sheet of spectrograms (and the level over time) for a set of recordings, to look at
import sys, os, glob, numpy as np, wave
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
from scipy.signal import spectrogram
def load(fn):
    with wave.open(fn) as w:
        n, ch, sr = w.getnframes(), w.getnchannels(), w.getframerate(); x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float64) / 32768
    x = x.reshape(-1, ch).mean(1) if ch > 1 else x
    return x, sr
files = sys.argv[2:]; out = sys.argv[1]
n = len(files); cols = 3; rows = (n + cols - 1) // cols
fig, axs = plt.subplots(rows * 2, cols, figsize=(cols * 6.2, rows * 4.0), gridspec_kw={'height_ratios': [3, 1] * rows})
axs = np.array(axs).reshape(rows * 2, cols)
for k, fn in enumerate(files):
    r, c = divmod(k, cols); x, sr = load(fn)
    a1, a2 = axs[2 * r, c], axs[2 * r + 1, c]
    nper = 2048 if len(x) > 4 * sr else 1024
    f, t, S = spectrogram(x, sr, nperseg=nper, noverlap=nper * 3 // 4)
    a1.pcolormesh(t, f / 1000, 10 * np.log10(S + 1e-14), vmin=10 * np.log10(S.max() + 1e-14) - 80, shading='auto', cmap='magma')
    a1.set_ylim(0, 16); a1.set_title(os.path.basename(fn)[:-4], fontsize=9); a1.tick_params(labelsize=7)
    hop = int(sr * 0.005); env = np.sqrt(np.convolve(x * x, np.ones(hop) / hop, 'same'))[::hop]
    a2.plot(np.arange(len(env)) * hop / sr, 20 * np.log10(env + 1e-9), lw=0.6); a2.set_ylim(-80, 0); a2.set_xlim(0, len(x) / sr); a2.tick_params(labelsize=7)
for k in range(n, rows * cols):
    r, c = divmod(k, cols); axs[2 * r, c].axis('off'); axs[2 * r + 1, c].axis('off')
plt.tight_layout(); plt.savefig(out, dpi=62); print(out)
