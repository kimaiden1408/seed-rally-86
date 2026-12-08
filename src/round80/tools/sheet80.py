# Round 80: spectrogram sheets (log-frequency) and level over time, any WAV (float or int, extensible headers)
import sys, os, numpy as np
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
from scipy.signal import spectrogram
from scipy.io import wavfile
def load(fn):
    sr, x = wavfile.read(fn); x = x.astype(np.float64)
    if x.dtype.kind == 'i' or np.abs(x).max() > 2: x = x / 32768
    return (x.mean(1) if x.ndim > 1 else x), sr
def sheet(out, files, fmin=20, fmax=16000, t0=0, t1=None, cols=3, dyn=80, nper=None):
    n = len(files); rows = (n + cols - 1) // cols
    fig, axs = plt.subplots(rows * 2, cols, figsize=(cols * 6.2, rows * 4.0), gridspec_kw={'height_ratios': [3, 1] * rows}); axs = np.array(axs).reshape(rows * 2, cols)
    for k, fn in enumerate(files):
        r, c = divmod(k, cols); x, sr = load(fn); a = int(t0 * sr); b = int(t1 * sr) if t1 else len(x); x = x[a:b]
        a1, a2 = axs[2 * r, c], axs[2 * r + 1, c]; npg = nper or (8192 if fmax <= 500 else 2048 if len(x) > 2 * sr else 1024)
        f, t, S = spectrogram(x, sr, nperseg=npg, noverlap=npg * 7 // 8); m = (f >= fmin) & (f <= fmax)
        a1.pcolormesh(t + t0, f[m], 10 * np.log10(S[m] + 1e-16), vmin=10 * np.log10(S[m].max() + 1e-16) - dyn, shading='auto', cmap='magma')
        a1.set_yscale('log'); a1.set_ylim(max(fmin, f[m][1]), fmax); a1.set_title(os.path.basename(fn)[:-4], fontsize=9); a1.tick_params(labelsize=7)
        hop = max(1, int(sr * 0.002)); env = np.sqrt(np.convolve(x * x, np.ones(hop) / hop, 'same'))[::hop]
        a2.plot(t0 + np.arange(len(env)) * hop / sr, 20 * np.log10(env + 1e-9), lw=0.5); a2.set_ylim(20 * np.log10(env.max() + 1e-9) - 60, 20 * np.log10(env.max() + 1e-9) + 3); a2.set_xlim(t0, t0 + len(x) / sr); a2.tick_params(labelsize=7)
    for k in range(n, rows * cols): r, c = divmod(k, cols); axs[2 * r, c].axis('off'); axs[2 * r + 1, c].axis('off')
    plt.tight_layout(); plt.savefig(out, dpi=60); plt.close(fig); return out
if __name__ == '__main__':
    import argparse; p = argparse.ArgumentParser(); p.add_argument('out'); p.add_argument('files', nargs='+'); p.add_argument('--fmin', type=float, default=20); p.add_argument('--fmax', type=float, default=16000)
    p.add_argument('--t0', type=float, default=0); p.add_argument('--t1', type=float, default=None); p.add_argument('--cols', type=int, default=3); p.add_argument('--dyn', type=float, default=80); p.add_argument('--nper', type=int, default=None)
    a = p.parse_args(); print(sheet(a.out, a.files, a.fmin, a.fmax, a.t0, a.t1, a.cols, a.dyn, a.nper))
