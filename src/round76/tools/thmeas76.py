# Round 76 (second pass): big low impacts (landings, bottoming, big knocks) measured at given times: per event the
# rise over the 350 ms before and the time to fall 10 and 20 dB in three bands (30-150, 150-600, 600-3000 Hz, 5 ms
# envelopes), and the spectrum (third octaves, the first 120 ms less the 350 ms before, power); the mean spectrum
# printed (dB re its strongest band) and the medians.
# usage: python3 -I thmeas76.py <wav> t1 t2 ... [--win=0.12]
import sys, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
w = sys.argv[1]; ts = [float(a) for a in sys.argv[2:] if not a.startswith('--')]
win = 0.12
for a in sys.argv:
    if a.startswith('--win='): win = float(a[6:])
sr, x = wf.read(w); _dt = x.dtype; x = x.astype(np.float64); x = x.mean(1) if x.ndim > 1 else x; x = x/32768 if not np.issubdtype(_dt, np.floating) else x
fc = 1000*2**(np.arange(-15, 14)/3); fc = fc[(fc > 28) & (fc < 9000)]
def tob(seg):
    f, P = ss.periodogram(seg*np.hanning(len(seg)), sr, nfft=65536); return np.array([P[(f >= c/2**(1/6)) & (f < c*2**(1/6))].sum() for c in fc])/len(seg)
B = [(30, 150), (150, 600), (600, 3000)]
sos = [ss.butter(4, b, 'bandpass', fs=sr, output='sos') for b in B]
hop = int(0.005*sr)
res = []; specs = []
for t in ts:
    a = max(0, int((t-0.6)*sr)); b = min(len(x), int((t+0.8)*sr)); seg = x[a:b]; lead = int((t*sr) - a)
    row = [t]
    on = None
    for k, s in enumerate(sos):
        y = ss.sosfiltfilt(s, seg); e = 10*np.log10(np.convolve(y*y, np.ones(2*hop)/(2*hop), 'same')[::hop]+1e-14)
        c = int(lead/hop); pre = np.median(e[max(0, c-70):max(1, c-6)]); j = c-10+int(np.argmax(e[c-10:c+20])); pk = e[j]
        if k == 0: on = j
        d10 = d20 = None
        for i in range(j, len(e)):
            if d10 is None and e[i] <= pk-10: d10 = (i-j)*5
            if e[i] <= max(pk-20, pre+1): d20 = (i-j)*5; break
        row += [pk-pre, d10, d20]
    o = a + on*hop - int(0.01*sr)
    ev = x[o:o+int(win*sr)]; pr = x[max(0, o-int(0.4*sr)):max(int(0.05*sr), o-int(0.05*sr))]
    Pe, Pp = tob(ev), tob(pr); specs.append(10*np.log10(np.maximum(Pe-Pp, Pe*1e-3)+1e-20)); res.append(row)
S = np.array(specs); Sm = 10*np.log10(np.mean(10**(S/10), 0)); Sm -= Sm.max()
print('event   ' + ''.join('| %4d-%4d Hz: rise  -10  -20 ms ' % b for b in B))
for r in res:
    print('%7.2f ' % r[0] + ''.join('|          %5.1f %4s %4s    ' % (r[1+3*k], r[2+3*k], r[3+3*k]) for k in range(3)))
def med(k):
    v = [r[k] for r in res if r[k] is not None]; return np.median(v) if v else float('nan')
print('median  ' + ''.join('|          %5.1f %4.0f %4.0f    ' % (med(1+3*k), med(2+3*k), med(3+3*k)) for k in range(3)))
cen = np.sum(fc*10**(Sm/10))/np.sum(10**(Sm/10))
print('mean spectrum of the first %d ms (dB re strongest band), centroid %.0f Hz:' % (win*1000, cen))
print('  ' + ' '.join('%5s' % ('%gk' % round(c/1000, 1) if c >= 1000 else '%d' % round(c)) for c in fc))
print('  ' + ' '.join('%5.1f' % v for v in Sm))
