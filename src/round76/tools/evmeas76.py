# Round 76 (second pass): impacts measured: found in a band's 1 ms envelope standing >= thr dB over its 200 ms running
# median; for each, how far it stands out, how fast it dies (to -10 and -20 dB, in that band), and its spectrum (third
# octaves, the first 30 ms after the onset less the 200 ms before, power); medians over all events printed.
# usage: python3 -I evmeas76.py <wav> <lo> <hi> <thr> <t0> <t1> [maxev] [--list]
import sys, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
w = sys.argv[1]; lo, hi, thr, t0, t1 = map(float, sys.argv[2:7]); maxev = int(sys.argv[7]) if len(sys.argv) > 7 and sys.argv[7].isdigit() else 400
lst = '--list' in sys.argv
EVW = 0.03
for a in sys.argv:
    if a.startswith('--win='): EVW = float(a[6:])
sr, x = wf.read(w); _dt = x.dtype; x = x.astype(np.float64); x = x.mean(1) if x.ndim > 1 else x; x = x/32768 if not np.issubdtype(_dt, np.floating) else x
x = x[int(t0*sr):int(t1*sr)]
sos = ss.butter(4, [lo, min(hi, sr/2*0.95)], 'bandpass', fs=sr, output='sos'); y = ss.sosfiltfilt(sos, x)
hop = int(0.001*sr); e = np.sqrt(np.convolve(y*y, np.ones(hop)/hop, 'same')[::hop]+1e-14); E = 20*np.log10(e)
med = ss.medfilt(E, 201)
pk, pr = ss.find_peaks(E-med, height=thr, distance=15)
pk = pk[(pk > 220) & (pk < len(E)-80)][:maxev]
fc = 1000*2**(np.arange(-15, 14)/3); fc = fc[(fc > 150) & (fc < 13000)]
def tob(seg):
    f, P = ss.periodogram(seg*np.hanning(len(seg)), sr, nfft=16384); return np.array([P[(f >= c/2**(1/6)) & (f < c*2**(1/6))].sum() for c in fc])
rows = []; specs = []
for p in pk:
    st = E[p]-med[p]
    d10 = d20 = None
    for k in range(p, min(len(E), p+400)):
        if d10 is None and E[k] <= E[p]-10: d10 = k-p
        if E[k] <= max(E[p]-20, med[p]+1): d20 = k-p; break
    on = p
    while on > p-10 and E[on-1] > E[p]-12: on -= 1          # onset: back to 12 dB below the peak
    a = on*hop; pre = x[a-int(0.2*sr):a-int(0.005*sr)]; ev = x[a-int(0.002*sr):a+int(EVW*sr)]
    Pe = tob(ev)/len(ev); Pp = tob(pre)/len(pre)
    specs.append(10*np.log10(np.maximum(Pe-Pp, Pe*1e-3)+1e-20)); rows.append((t0+p/1000, st, d10, d20))
if not rows: print('no events'); sys.exit()
S = np.array(specs); Sm = 10*np.log10(np.mean(10**(S/10), 0)); Sm -= Sm.max()
st = np.array([r[1] for r in rows]); d10 = np.array([r[2] for r in rows if r[2] is not None]); d20 = np.array([r[3] for r in rows if r[3] is not None])
dur = (t1-t0)
cen = np.sum(fc*10**(Sm/10))/np.sum(10**(Sm/10))
print('%d events in %.1f s (%.2f /s) in %g-%g Hz over %g dB; stand out median %.1f dB (p90 %.1f); die -10 dB in %s ms, -20 dB in %s ms (medians); centroid %.0f Hz' % (
    len(rows), dur, len(rows)/dur, lo, hi, thr, np.median(st), np.percentile(st, 90), int(np.median(d10)) if len(d10) else '-', int(np.median(d20)) if len(d20) else '-', cen))
print('event spectrum (dB re its strongest third octave):')
print('  ' + ' '.join('%6s' % ('%gk' % (c/1000) if c >= 1000 else '%d' % round(c)) for c in fc))
print('  ' + ' '.join('%6.1f' % v for v in Sm))
if lst:
    for r in rows: print('   %.3f  %5.1f dB  %s %s' % r)
