# Round 76 (second pass): find steady tones (squeal candidates) in a recording: narrow peaks standing >= <prom> dB over
# the median of the third-octave around them, between lo and hi, lasting >= <mindur> s with their pitch within 8%.
# usage: python3 -I tfind76.py <wav> [lo] [hi] [prom] [mindur] [start] [end]
import sys, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
w = sys.argv[1]; lo = float(sys.argv[2]) if len(sys.argv) > 2 else 500; hi = float(sys.argv[3]) if len(sys.argv) > 3 else 4000
prom = float(sys.argv[4]) if len(sys.argv) > 4 else 12; mindur = float(sys.argv[5]) if len(sys.argv) > 5 else 0.25
sr, x = wf.read(w); _dt = x.dtype; x = x.astype(np.float64)
if x.ndim > 1: x = x.mean(1)
t0 = float(sys.argv[6]) if len(sys.argv) > 6 else 0; t1 = float(sys.argv[7]) if len(sys.argv) > 7 else len(x)/sr
x = x[int(t0*sr):int(t1*sr)]
x = x/32768 if not np.issubdtype(_dt, np.floating) else x
n = 4096; hop = 480
f, t, Z = ss.stft(x, sr, nperseg=n, noverlap=n-hop); P = 20*np.log10(np.abs(Z)+1e-12)
df = f[1]-f[0]; a, b = np.searchsorted(f, lo), np.searchsorted(f, hi)
pk = []
for k in range(P.shape[1]):
    col = P[:, k]; best = None
    idx, _ = ss.find_peaks(col[a:b], distance=4)
    for i in idx + a:
        l2, h2 = np.searchsorted(f, f[i]/1.12), np.searchsorted(f, f[i]*1.12)
        ref = np.median(np.concatenate([col[l2:i-2], col[i+3:h2]]))
        pr = col[i] - ref
        if pr >= prom and (best is None or pr > best[1]): best = (f[i], pr, col[i])
    pk.append(best)
# chain frames with a peak within 8% of the previous one
segs = []; cur = None
for k, p in enumerate(pk):
    if p and cur and abs(p[0]/cur['f'][-1]-1) < 0.08: cur['f'].append(p[0]); cur['p'].append(p[1]); cur['k1'] = k
    else:
        if cur and (cur['k1']-cur['k0']+1)*hop/sr >= mindur: segs.append(cur)
        cur = {'k0': k, 'k1': k, 'f': [p[0]], 'p': [p[1]]} if p else None
if cur and (cur['k1']-cur['k0']+1)*hop/sr >= mindur: segs.append(cur)
print('# steady tones %g-%g Hz, prominence >= %g dB, >= %g s: start end f_median f_spread%% prominence' % (lo, hi, prom, mindur))
for s in segs:
    fm = np.median(s['f']); sp = 100*(np.percentile(s['f'], 90)-np.percentile(s['f'], 10))/fm
    print('%8.2f %8.2f %7.0f %6.1f %5.1f' % (t0 + t[s['k0']], t0 + t[s['k1']], fm, sp, np.median(s['p'])))
