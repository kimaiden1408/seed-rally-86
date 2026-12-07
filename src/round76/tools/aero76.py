# Round 76 (second pass): broadband (tone-free) noise against speed in an onboard recording with an on-screen speed.
# Speed: OCR readings cleaned (60-300 km/h, continuity, median of 5). Noise: per 0.5 s, the spectrum (Welch) with its
# tonal lines removed (median over a sliding 1/6 octave), summed into octave bands; level vs log speed fitted.
# usage: python3 -I aero76.py <wav> <ocr.txt> [vmin] [vmax]
import sys, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
w, oc = sys.argv[1], sys.argv[2]; vmin = float(sys.argv[3]) if len(sys.argv) > 3 else 60; vmax = float(sys.argv[4]) if len(sys.argv) > 4 else 300
sr, x = wf.read(w); _dt = x.dtype; x = x.astype(np.float64); x = x.mean(1) if x.ndim > 1 else x; x = x/32768 if not np.issubdtype(_dt, np.floating) else x
T, V = [], []
for line in open(oc):
    t, r = line.split(); T.append(float(t)); V.append(float(r) if r.isdigit() and vmin <= float(r) <= vmax else np.nan)
T, V = np.array(T), np.array(V)
# continuity: drop readings more than 20 km/h from the median of their neighbours (+-2 s)
Vc = V.copy()
for i in range(len(V)):
    nb = V[max(0, i-4):i+5]; nb = nb[~np.isnan(nb)]
    if np.isnan(V[i]) or len(nb) < 4 or abs(V[i]-np.median(nb)) > 20: Vc[i] = np.nan
ok = ~np.isnan(Vc)
print('speed readings kept %d of %d' % (ok.sum(), len(V)))
bands = [(125, 250), (250, 500), (500, 1000), (1000, 2000), (2000, 4000), (4000, 8000), (8000, 14000)]
rows = []
for t, v in zip(T[ok], Vc[ok]):
    a, b = int((t-0.25)*sr), int((t+0.25)*sr)
    if a < 0 or b > len(x): continue
    f, P = ss.welch(x[a:b], sr, nperseg=4096, noverlap=2048)
    Pd = 10*np.log10(P+1e-20)
    # remove tones: median over +-1/12 octave around each bin
    base = np.empty_like(Pd)
    for i in range(len(f)):
        lo, hi = np.searchsorted(f, f[i]/1.06), np.searchsorted(f, f[i]*1.06)+1
        base[i] = np.median(Pd[max(1, lo):max(lo+1, hi)])
    Pb = 10**(base/10)
    L = [10*np.log10(Pb[(f >= lo) & (f < hi)].sum()+1e-20) for lo, hi in bands]
    Lt = 10*np.log10(P[(f >= 125) & (f < 14000)].sum()+1e-20)
    rows.append([t, v] + L + [Lt])
R = np.array(rows)
np.savetxt(oc.replace('.txt', '_bands.txt'), R, fmt='%.2f')
lv = np.log10(R[:, 1])
print('n=%d, speed %.0f-%.0f km/h' % (len(R), R[:, 1].min(), R[:, 1].max()))
print('band          slope dB per doubling of speed (fit)   r     level at 100 / 200 km/h')
for k, (lo, hi) in enumerate(bands):
    y = R[:, 2+k]; A = np.vstack([lv, np.ones_like(lv)]).T; s, c = np.linalg.lstsq(A, y, rcond=None)[0]
    r = np.corrcoef(lv, y)[0, 1]
    print('%5d-%5d Hz   %6.1f                                  %5.2f   %6.1f / %6.1f' % (lo, hi, s*np.log10(2), r, s*2+c, s*np.log10(200)+c))
y = R[:, -1]; A = np.vstack([lv, np.ones_like(lv)]).T; s, c = np.linalg.lstsq(A, y, rcond=None)[0]
print('all (tones in) %6.1f dB per doubling, r %.2f' % (s*np.log10(2), np.corrcoef(lv, y)[0, 1]))
# shape by speed bin: band levels relative to the 1-2 kHz band
print('shape by speed (dB re 1-2 kHz):   125  250  500  1k   2k   4k   8k')
for v0 in range(80, 300, 40):
    m = (R[:, 1] >= v0) & (R[:, 1] < v0+40)
    if m.sum() < 5: continue
    S = R[m, 2:2+len(bands)].mean(0); print('  %3d-%3d km/h (n=%3d): ' % (v0, v0+40, m.sum()) + ' '.join('%5.1f' % (s-S[3]) for s in S))
