# Round 76 (second pass): several spectrograms in one picture, each with its 2-8 kHz and <300 Hz levels under it
# usage: python3 -I mspec76.py <out.png> <wav>:<start>:<end>:<title> [...]
import sys, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
out = sys.argv[1]; items = [a.split(':', 3) for a in sys.argv[2:]]
fig, axs = plt.subplots(2*len(items), 1, figsize=(14, 3.9*len(items)), gridspec_kw={'height_ratios': [3, 1]*len(items)})
for k, (w, t0, t1, title) in enumerate(items):
    t0, t1 = float(t0), float(t1)
    sr, x = wf.read(w); _dt = x.dtype; x = x.astype(np.float64)
    if x.ndim > 1: x = x.mean(1)
    x = x[int(t0*sr):int(t1*sr)]
    x = x/32768.0 if not np.issubdtype(_dt, np.floating) else x
    nfft = 2048; hop = max(128, int((t1-t0)*sr/1400))
    f, t, S = ss.stft(x, sr, nperseg=nfft, noverlap=nfft-min(hop, nfft//2), boundary=None, padded=False)
    P = 20*np.log10(np.abs(S)+1e-9); top = np.percentile(P[(f > 40) & (f < 16000)], 99.7)
    a1, a2 = axs[2*k], axs[2*k+1]
    a1.pcolormesh(t+t0, f, P, vmin=top-75, vmax=top, cmap='magma', shading='auto')
    a1.set_yscale('log'); a1.set_ylim(40, 16000)
    a1.set_yticks([50,100,200,500,1000,2000,5000,10000]); a1.set_yticklabels(['50','100','200','500','1k','2k','5k','10k'])
    a1.set_title(title + '  %.1f-%.1f s' % (t0, t1), fontsize=10); a1.set_xlim(t0, t1)
    win = int(0.02*sr)
    def env(y): e = np.sqrt(np.convolve(y*y, np.ones(win)/win, 'same')+1e-12); return 20*np.log10(e[::win//2])
    tt = t0 + np.arange(len(x))[::win//2]/sr
    for lo, hi, c, n in ((None, 300, 'tab:blue', '<300'), (2000, 8000, 'tab:red', '2-8k'), (None, None, 'k', 'all')):
        if lo is None and hi is None: y = x
        elif lo is None: b, a = ss.butter(4, hi, 'lowpass', fs=sr); y = ss.filtfilt(b, a, x)
        else: b, a = ss.butter(4, [lo, hi], 'bandpass', fs=sr); y = ss.filtfilt(b, a, x)
        a2.plot(tt, env(y), c, lw=0.5, label=n)
    a2.set_xlim(t0, t1); a2.grid(alpha=0.3); a2.legend(loc='lower left', fontsize=6, ncol=3)
    a2.set_xticks(np.arange(np.ceil(t0), t1+0.001, max(1, round((t1-t0)/25))))
plt.tight_layout(); plt.savefig(out, dpi=64); print(out)
