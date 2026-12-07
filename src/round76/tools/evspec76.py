# a clip's events: frames (frame s long) whose level stands well above the clip's quiet floor; the spectrum of the
# loud frames over the quiet ones' (third octaves, dB re the loudest band), how long events last, how often they
# come, and the sharpest tones inside the loud frames (with 1024-point spectra: short squeaks)
import sys, numpy as np
sys.path.insert(0, 'tools'); import snd76 as S
from scipy import signal
p = sys.argv[1]; t0 = float(sys.argv[2]) if len(sys.argv) > 2 else 0; t1 = float(sys.argv[3]) if len(sys.argv) > 3 and sys.argv[3] != '-' else None
band = (float(sys.argv[4]), float(sys.argv[5])) if len(sys.argv) > 5 else None; fr = 0.02
x = S.load(p, t0, t1); y = x
if band: y = signal.sosfilt(signal.butter(4, band, btype='band', fs=S.SR, output='sos'), x)
W = int(fr * S.SR); n = len(y) // W; L = np.array([20 * np.log10(np.sqrt((y[k * W:(k + 1) * W] ** 2).mean()) + 1e-20) for k in range(n)])
q = np.percentile(L, 20); on = L > q + 12
idx = np.flatnonzero(on); runs = np.split(idx, np.flatnonzero(np.diff(idx) > 1) + 1) if len(idx) else []
runs = [r for r in runs if len(r)]
print('frames %d, events %d (%.2f/s), event length median %.0f ms (p90 %.0f), floor %.1f dB, events peak median %.1f dB over floor' % (n, len(runs), len(runs) / (n * fr), np.median([len(r) for r in runs]) * fr * 1000 if runs else 0, np.percentile([len(r) for r in runs], 90) * fr * 1000 if runs else 0, q, np.median([L[r].max() - q for r in runs]) if runs else 0))
if runs:
    st = np.array([r[0] for r in runs]) * fr; d = np.diff(st); print('event spacing median %.2f s, p10 %.2f p90 %.2f' % (np.median(d), np.percentile(d, 10), np.percentile(d, 90)) if len(d) > 2 else '')
    loud = np.concatenate([np.arange(k * W, (k + 1) * W) for k in idx]); quiet = np.concatenate([np.arange(k * W, (k + 1) * W) for k in np.flatnonzero(L < q + 3)])
    nn = min(4096, len(loud), len(quiet)); f, Pl = signal.welch(x[loud], S.SR, nperseg=nn); f, Pq = signal.welch(x[quiet], S.SR, nperseg=nn)
    ex = 10 * np.log10(np.maximum(Pl - Pq, 1e-30)); out = []
    for c in S.TO:
        m = (f >= c / 2 ** (1 / 6)) & (f < c * 2 ** (1 / 6)); out.append(10 * np.log10(np.maximum(Pl[m] - Pq[m], 1e-30).sum() + 1e-30) if m.any() else -300)
    out = np.array(out); out -= out.max()
    print('event spectrum (3rd oct from 25 Hz, dB):', ' '.join('%d' % max(-60, round(v)) for v in out))
    pkb = int(np.argmax(out)); print('event spectrum peak band %.0f Hz; centroid of excess %.0f Hz' % (S.TO[pkb], (f * np.maximum(Pl - Pq, 0)).sum() / np.maximum(Pl - Pq, 0).sum()))
    # tones in the loudest events
    tl = []
    for r in sorted(runs, key=lambda r: -L[r].max())[:8]:
        seg = x[r[0] * W:(r[-1] + 1) * W]
        if len(seg) < 1024: seg = np.pad(seg, (0, 1024 - len(seg)))
        tl.append(S.tones(seg, 200, 12000, 1024, 3))
    print('tones in the loudest events (Hz, prominence dB, level re peak dB):'); [print('   ', t) for t in tl]
