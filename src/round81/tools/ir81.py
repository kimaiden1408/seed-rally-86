#!/usr/bin/env python3
"""Round 81: impulse-response analysis (measured references and the game's own renders).

Per octave band: EDT, T20, T30 (Schroeder backward integration, noise floor subtracted and the tail cut where it
meets the noise, as Lundeby), C50, C80, the direct-to-reverberant ratio (direct: the onset -1..+2.5 ms), the level
of the late field (50-300 ms) against the direct, the late field's spectrum, and the normalised echo density
(Abel & Huang). Also periodicity in the late envelope (flutter) by autocorrelation.

usage: ir81.py file.wav [file2.wav ...] [--ch N] [--json out.json]
"""
import sys, json, math
import numpy as np
from scipy.io import wavfile
from scipy import signal

BANDS = [63, 125, 250, 500, 1000, 2000, 4000, 8000]


def load(path, ch=0):
    sr, x = wavfile.read(path)
    if x.dtype.kind == 'i':
        x = x.astype(np.float64) / float(np.iinfo(x.dtype).max)
    elif x.dtype.kind == 'u':
        x = (x.astype(np.float64) - 128) / 128
    else:
        x = x.astype(np.float64)
    if x.ndim > 1:
        x = x[:, min(ch, x.shape[1] - 1)]
    return sr, x


def onset(x, sr):
    a = np.abs(x)
    pk = a.max()
    i = int(np.argmax(a > pk * 0.12))  # first arrival at -18 dB of the peak
    return i


def band(x, sr, fc):
    lo, hi = fc / math.sqrt(2), min(fc * math.sqrt(2), sr * 0.45)
    if lo >= hi:
        return None
    sos = signal.butter(3, [lo, hi], btype='band', fs=sr, output='sos')
    return signal.sosfilt(sos, x[::-1])[::-1]  # (time-reversed filtering: the filter's own ringing kept out of the decay)


def edc(x, sr, i0):
    """Schroeder curve (dB) from the onset, noise subtracted, cut where the decay meets the noise floor."""
    e = x[i0:] ** 2
    n = len(e)
    tail = e[int(n * 0.85):]
    noise = float(np.mean(tail)) if len(tail) else 0.0
    # (Lundeby, simplified: smooth the energy in 10 ms windows, find where it falls to noise + 5 dB)
    w = max(1, int(0.01 * sr))
    k = n // w
    env = e[:k * w].reshape(k, w).mean(1)
    cut = n
    for j in range(k):
        if env[j] < noise * 3.2 and j * w > 0.02 * sr:
            cut = j * w
            break
    ee = np.clip(e[:cut] - noise, 0, None)
    s = np.cumsum(ee[::-1])[::-1]
    s = s / (s[0] + 1e-30)
    return 10 * np.log10(s + 1e-30), cut, noise


def fit_time(d, sr, a, b):
    """Decay time from the EDC between a and b dB (both negative), as T60."""
    idx = np.where((d <= a) & (d >= b))[0]
    if len(idx) < 8:
        return None
    t = idx / sr
    p = np.polyfit(t, d[idx], 1)
    if p[0] >= 0:
        return None
    return -60.0 / p[0]


def late_decay(y, sr, i0, t0=0.04):
    """The tail's own decay (as T60): a line through the 10 ms-smoothed energy (dB) from t0 to where it comes within
    6 dB of the noise floor (the direct sound and early echoes left out, so a strong direct sound does not hide it)."""
    w = max(1, int(0.01 * sr)); e = y[i0:] ** 2; n = len(e) // w
    if n < 10: return None, 0
    env = 10 * np.log10(e[:n * w].reshape(n, w).mean(1) + 1e-30)
    noise = float(np.median(env[int(n * 0.85):]))
    a = int(t0 / 0.01); b = a
    while b < n and env[b] > noise + 6 and env[b] > env[a] - 40: b += 1
    if b - a < 4: return None, 0
    t = np.arange(a, b) * 0.01; p = np.polyfit(t, env[a:b], 1)
    if p[0] >= 0: return None, 0
    return -60.0 / p[0], round(float(env[a] - noise), 1)


def echo_density(x, sr, i0, win=0.02):
    """Normalised echo density profile (Abel & Huang 2006): 1 for Gaussian (diffuse) reverb, near 0 for sparse echoes."""
    w = int(win * sr)
    y = x[i0:]
    out = []
    erfc = math.erfc(1 / math.sqrt(2))
    for s in range(0, len(y) - w, w // 2):
        seg = y[s:s + w]
        h = np.hanning(w)
        h = h / h.sum()
        sd = math.sqrt(float(np.sum(h * seg ** 2)))
        if sd <= 0:
            out.append(0.0)
            continue
        out.append(float(np.sum(h * (np.abs(seg) > sd))) / erfc)
    return out


def flutter(x, sr, i0, t0=0.03, t1=0.6):
    """The strongest period in the late envelope (an echo repeating between two parallel faces), with its strength."""
    a, b = i0 + int(t0 * sr), min(len(x), i0 + int(t1 * sr))
    if b - a < sr * 0.1:
        return None
    e = np.abs(signal.hilbert(x[a:b]))
    # (envelope, decay taken out)
    t = np.arange(len(e)) / sr
    le = np.log(e + 1e-12)
    p = np.polyfit(t, le, 1)
    r = np.exp(le - np.polyval(p, t))
    r = r - r.mean()
    ds = max(1, sr // 4000)
    r = signal.decimate(r, ds) if ds > 1 else r
    fs = sr / ds
    ac = np.correlate(r, r, 'full')[len(r) - 1:]
    ac = ac / (ac[0] + 1e-30)
    lo, hi = int(0.008 * fs), int(0.15 * fs)
    j = lo + int(np.argmax(ac[lo:hi]))
    return {'period_ms': round(1000 * j / fs, 1), 'strength': round(float(ac[j]), 3)}


def analyse(path, ch=0):
    sr, x = load(path, ch)
    i0 = onset(x, sr)
    res = {'file': path.split('/')[-1], 'sr': sr, 'len_s': round(len(x) / sr, 2)}
    dw0, dw1 = i0 - int(0.001 * sr), i0 + int(0.0025 * sr)
    E = x ** 2
    Ed = float(E[max(0, dw0):dw1].sum())
    Er = float(E[dw1:].sum())
    res['drr_db'] = round(10 * math.log10(Ed / (Er + 1e-30)), 1)
    d, cut, noise = edc(x, sr, max(0, dw0))
    res['bb'] = {'edt': fit_time(d, sr, 0, -10), 't20': fit_time(d, sr, -5, -25), 't30': fit_time(d, sr, -5, -35), 'range_db': round(float(d[min(len(d) - 1, cut - 1)]), 1)}
    res['bands'] = {}
    for fc in BANDS:
        y = band(x, sr, fc)
        if y is None:
            continue
        db, cutb, nb = edc(y, sr, max(0, dw0))
        e = y ** 2
        n50, n80 = int(0.05 * sr), int(0.08 * sr)
        j0 = max(0, dw0)
        c50 = 10 * math.log10(e[j0:j0 + n50].sum() / (e[j0 + n50:].sum() + 1e-30))
        c80 = 10 * math.log10(e[j0:j0 + n80].sum() / (e[j0 + n80:].sum() + 1e-30))
        late = float(e[i0 + int(0.05 * sr):i0 + int(0.3 * sr)].sum())
        direct = float(e[max(0, dw0):dw1 + int(0.002 * sr)].sum())
        res['bands'][fc] = {'edt': fit_time(db, sr, 0, -10), 't20': fit_time(db, sr, -5, -25), 't30': fit_time(db, sr, -5, -35),
                            'c50': round(c50, 1), 'c80': round(c80, 1), 'late_db': round(10 * math.log10(late + 1e-30), 1),
                            'late_vs_direct_db': round(10 * math.log10(late / (direct + 1e-30)), 1)}
        tl, rng = late_decay(y, sr, i0)
        res['bands'][fc]['tlate'] = round(tl, 3) if tl else None; res['bands'][fc]['tl_range'] = rng
    ed = echo_density(x, sr, i0)
    res['echo_density'] = {f'{int(1000 * k * 0.01)}ms': round(v, 2) for k, v in enumerate(ed[:60]) if k % 4 == 0}
    res['flutter'] = flutter(x, sr, i0)
    for k, v in list(res['bb'].items()):
        if isinstance(v, float):
            res['bb'][k] = round(v, 3)
    for fc, b in res['bands'].items():
        for k in ('edt', 't20', 't30'):
            if isinstance(b[k], float):
                b[k] = round(b[k], 3)
    return res


def short(r):
    b = r['bands']
    def g(fc, k):
        v = b.get(fc, {}).get(k)
        return '  -  ' if v is None else f'{v:5.2f}'
    t30 = ' '.join(g(fc, 't30') for fc in BANDS)
    edt = ' '.join(g(fc, 'edt') for fc in BANDS)
    lt = ' '.join(f"{b[fc]['late_vs_direct_db']:5.1f}" if fc in b else '   -  ' for fc in BANDS)
    tl = ' '.join(g(fc, 'tlate') for fc in BANDS)
    rg = ' '.join(f"{b[fc]['tl_range']:5.0f}" if fc in b else '   -  ' for fc in BANDS)
    fl = r['flutter']
    return (f"{r['file'][:58]:58s} drr {r['drr_db']:6.1f}  T30bb {r['bb']['t30']}  EDTbb {r['bb']['edt']}\n"
            f"   T30  {t30}\n   EDT  {edt}\n   Tlat {tl}\n   rng  {rg}\n   L/D  {lt}\n   flutter {fl}  density {list(r['echo_density'].values())[:8]}")


if __name__ == '__main__':
    args = sys.argv[1:]
    ch = 0
    js = None
    if '--ch' in args:
        k = args.index('--ch'); ch = int(args[k + 1]); del args[k:k + 2]
    if '--json' in args:
        k = args.index('--json'); js = args[k + 1]; del args[k:k + 2]
    out = []
    print('bands', BANDS)
    for p in args:
        try:
            r = analyse(p, ch)
        except Exception as e:
            print('!!', p, e)
            continue
        out.append(r)
        print(short(r))
    if js:
        json.dump(out, open(js, 'w'), indent=1)
