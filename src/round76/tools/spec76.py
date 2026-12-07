# Round 76 (second pass): a spectrogram picture of part of a recording, log frequency, with its level over time
# usage: python3 -I spec76.py <wav> <start> <end> <out.png> [fmin] [fmax] [nfft] [title]
import sys, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
w, t0, t1, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
fmin = float(sys.argv[5]) if len(sys.argv) > 5 else 40
fmax = float(sys.argv[6]) if len(sys.argv) > 6 else 16000
nfft = int(sys.argv[7]) if len(sys.argv) > 7 else 2048
title = sys.argv[8] if len(sys.argv) > 8 else w.split('/')[-2] if '/' in w else w
sr, x = wf.read(w); _dt = x.dtype
x = x.astype(np.float64)
if x.ndim > 1: x = x.mean(1)
x = x/32768.0 if not np.issubdtype(_dt, np.floating) else x
x = x[int(t0*sr):int(t1*sr)]
hop = max(64, int((t1-t0)*sr/1400))
f, t, S = ss.stft(x, sr, nperseg=nfft, noverlap=nfft-min(hop, nfft//2), window='hann', boundary=None, padded=False)
P = 20*np.log10(np.abs(S)+1e-9)
top = np.percentile(P[(f > fmin) & (f < fmax)], 99.7)
fig, (a1, a2) = plt.subplots(2, 1, figsize=(14, 7.5), gridspec_kw={'height_ratios': [4, 1]}, sharex=True)
a1.pcolormesh(t+t0, f, P, vmin=top-75, vmax=top, cmap='magma', shading='auto')
a1.set_yscale('log'); a1.set_ylim(fmin, fmax)
a1.set_yticks([50,100,200,500,1000,2000,5000,10000]); a1.set_yticklabels(['50','100','200','500','1k','2k','5k','10k'])
a1.set_ylabel('Hz'); a1.set_title(title + '  %.1f-%.1f s' % (t0, t1))
a1.grid(axis='y', alpha=0.25)
# level over time: all, below 300 Hz, 300 Hz-2 kHz, 2-8 kHz
b, a = ss.butter(4, [2000, 8000], 'bandpass', fs=sr); hi = ss.filtfilt(b, a, x)
b, a = ss.butter(4, [300, 2000], 'bandpass', fs=sr); mid = ss.filtfilt(b, a, x)
b, a = ss.butter(4, 300, 'lowpass', fs=sr); lo = ss.filtfilt(b, a, x)
win = int(0.02*sr)
def env(y):
    e = np.sqrt(np.convolve(y*y, np.ones(win)/win, 'same')+1e-12)
    return 20*np.log10(e[::win//2])
tt = t0 + np.arange(len(x))[::win//2]/sr
for y, c, n in ((x, 'k', 'all'), (lo, 'tab:blue', '<300'), (mid, 'tab:green', '0.3-2k'), (hi, 'tab:red', '2-8k')):
    a2.plot(tt, env(y), c, lw=0.6, label=n)
a2.set_ylabel('dBFS'); a2.legend(loc='lower left', fontsize=7, ncol=4); a2.grid(alpha=0.3)
a2.set_xlabel('s')
a2.set_xticks(np.arange(np.ceil(t0), t1+0.001, max(0.5, round((t1-t0)/20, 1))))
plt.tight_layout(); plt.savefig(out, dpi=72); print(out)
