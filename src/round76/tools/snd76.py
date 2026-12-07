# Round 76: measure a sound (a real clip or a render of the game's) the same way.
#   bands   third-octave levels (dB, relative to the loudest band) 25 Hz .. 16 kHz
#   tones   the strongest steady peaks of a stretch: frequency, how far above the spectrum around them (dB), and their
#           harmonics (a squeal is a tone and its multiples; a whistle mostly one tone)
#   track   a tone's pitch and level through time (frame by frame): its wander (vibrato, % of pitch) and steadiness
#   clicks  short events in a band (an envelope's sudden rises over its running median): how many a second, their
#           decay (ms to fall 20 dB) and spacing
#   burst   p99 / median of 5 ms RMS windows (dB): how bursty
#   envmod  the envelope's modulation spectrum (which rates the level beats at, 0.5-200 Hz)
import sys, json, numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 48000
TO = [25 * 2 ** (k / 3) for k in range(0, 30)]  # 25 Hz .. ~12.7 kHz centres
TO = [f for f in TO if f < 17000]


def load(path, t0=0.0, t1=None):
    sr, x = wavfile.read(path)
    x = x.astype(np.float64)
    if x.ndim > 1: x = x.mean(axis=1)
    if sr != SR: x = signal.resample_poly(x, SR, sr)
    a = int(t0 * SR); b = len(x) if t1 is None else int(t1 * SR)
    return x[a:b]


def psd(x, n=8192):
    f, p = signal.welch(x, SR, nperseg=min(n, len(x)), noverlap=min(n, len(x)) // 2, window='hann')
    return f, p


def bands(x):
    f, p = psd(x, 16384); out = []
    for c in TO:
        lo, hi = c / 2 ** (1 / 6), c * 2 ** (1 / 6); m = (f >= lo) & (f < hi)
        out.append(10 * np.log10(p[m].sum() + 1e-30) if m.any() else -300)
    out = np.array(out); return out - out.max()


def tones(x, fmin=150, fmax=16000, n=8192, top=6):
    f, p = psd(x, n); L = 10 * np.log10(p + 1e-30)
    # prominence over the median of +-1/3 octave around (not counting the peak's own 3 bins)
    res = []
    pk, _ = signal.find_peaks(L, distance=4)
    for i in pk:
        if f[i] < fmin or f[i] > fmax: continue
        lo, hi = np.searchsorted(f, f[i] / 1.26), np.searchsorted(f, f[i] * 1.26)
        ref = np.concatenate([L[lo:max(lo, i - 2)], L[i + 3:hi]])
        if len(ref) < 4: continue
        res.append((L[i] - np.median(ref), f[i], L[i]))
    res.sort(reverse=True); out = []
    for pr, fr, lv in res:
        if any(abs(fr - o[0]) < fr * 0.03 for o in out): continue
        out.append((round(float(fr), 1), round(float(pr), 1), round(float(lv - L.max()), 1)))
        if len(out) >= top: break
    return out


def track(x, fmin=300, fmax=16000, n=4096, hop=1024, prom=12):
    f, t, S = signal.stft(x, SR, nperseg=n, noverlap=n - hop, window='hann')
    P = 20 * np.log10(np.abs(S) + 1e-12); rows = []
    lo, hi = np.searchsorted(f, fmin), np.searchsorted(f, fmax)
    for k in range(P.shape[1]):
        col = P[lo:hi, k]; i = int(np.argmax(col)); med = np.median(col)
        if col[i] - med < prom: rows.append(None); continue
        # parabolic refinement
        if 0 < i < len(col) - 1:
            a, b, c = col[i - 1], col[i], col[i + 1]; d = 0.5 * (a - c) / (a - 2 * b + c + 1e-12)
        else: d = 0
        rows.append((float(t[k]), float(f[lo + i] + d * (f[1] - f[0])), float(col[i]), float(col[i] - med)))
    return rows


def env(x, ms=1.0, band=None):
    if band:
        sos = signal.butter(4, band, btype='band', fs=SR, output='sos'); x = signal.sosfilt(sos, x)
    w = max(1, int(SR * ms / 1000)); e = np.sqrt(np.convolve(x * x, np.ones(w) / w, mode='same') + 1e-20)
    return e


def clicks(x, band, thr_db=10, med_ms=60, min_gap_ms=8):
    e = env(x, 1.0, band); L = 20 * np.log10(e)
    k = int(SR * med_ms / 1000) | 1
    # running median on a decimated envelope (speed)
    D = 48; Ld = L[::D]; md = signal.medfilt(Ld, max(3, (k // D) | 1)); m = np.repeat(md, D)[:len(L)]
    over = L - m > thr_db; idx = np.flatnonzero(over[1:] & ~over[:-1]) + 1
    gap = int(SR * min_gap_ms / 1000); ev = []
    for i in idx:
        if ev and i - ev[-1] < gap: continue
        ev.append(i)
    dec = []
    for i in ev:
        seg = L[i:i + int(0.2 * SR)]
        if len(seg) < 10: continue
        j = int(np.argmax(seg[:int(0.01 * SR)])); pk = seg[j]; below = np.flatnonzero(seg[j:] < pk - 20)
        if len(below): dec.append(below[0] / SR * 1000)
    dur = len(x) / SR
    return dict(rate=round(len(ev) / dur, 2), n=len(ev), dec_ms=round(float(np.median(dec)), 1) if dec else None,
                gap_ms=round(float(np.median(np.diff(ev)) / SR * 1000), 1) if len(ev) > 2 else None)


def burst(x, band=None):
    e = env(x, 5.0, band)[::240]; e = e[e > 0]
    return round(float(20 * np.log10(np.percentile(e, 99) / np.median(e))), 1)


def envmod(x, band=None, top=4):
    e = env(x, 2.0, band); e = signal.resample_poly(e, 1, 48)  # 1 kHz
    e = e - e.mean(); f, p = signal.welch(e, 1000, nperseg=min(4096, len(e)))
    m = (f > 0.5) & (f < 200); f, p = f[m], p[m]; L = 10 * np.log10(p + 1e-30)
    pk, _ = signal.find_peaks(L, distance=3); pk = sorted(pk, key=lambda i: -L[i])[:top]
    return [(round(float(f[i]), 1), round(float(L[i] - np.median(L)), 1)) for i in pk]


def centroid(x):
    f, p = psd(x, 8192); m = f > 20
    return round(float((f[m] * p[m]).sum() / p[m].sum()), 0)


def report(path, t0=0, t1=None, what='all'):
    x = load(path, t0, t1); r = dict(file=path, t0=t0, t1=t1, dur=round(len(x) / SR, 2))
    r['rms_db'] = round(float(20 * np.log10(np.sqrt((x * x).mean()) + 1e-20)), 1)
    r['bands'] = [round(float(v), 1) for v in bands(x)]; r['cent'] = centroid(x)
    if what in ('all', 'tone'): r['tones'] = tones(x)
    if what in ('all', 'click'):
        r['clicks'] = {k: clicks(x, b) for k, b in (('lo', (60, 400)), ('mid', (400, 2500)), ('hi', (2500, 12000)))}
        r['burst'] = burst(x); r['burst_hi'] = burst(x, (2500, 12000))
    if what in ('all', 'mod'): r['envmod'] = envmod(x)
    return r


if __name__ == '__main__':
    a = sys.argv[1:]; path = a[0]; t0 = float(a[1]) if len(a) > 1 else 0; t1 = float(a[2]) if len(a) > 2 and a[2] != '-' else None
    what = a[3] if len(a) > 3 else 'all'
    r = report(path, t0, t1, what)
    print(json.dumps(r))
