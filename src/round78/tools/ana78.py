# Round 78: measures for the recordings and the game's renders - third-octave spectrum, level, burstiness, envelope
# modulation, harmonic pitch, onsets (rate, intervals, each one's decay)
import numpy as np, wave, json, sys
from scipy.signal import butter, sosfiltfilt, welch, find_peaks
THIRD = [25, 31.5, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150, 4000, 5000, 6300, 8000, 10000, 12500, 16000]
def load(fn, stereo=False):
    with wave.open(fn) as w:
        n, ch, sr, sw = w.getnframes(), w.getnchannels(), w.getframerate(), w.getsampwidth(); raw = w.readframes(n)
    if sw == 2: x = np.frombuffer(raw, dtype=np.int16).astype(np.float64) / 32768
    elif sw == 4:
        try: x = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
        except Exception: x = np.frombuffer(raw, dtype=np.int32).astype(np.float64) / 2**31
    x = x.reshape(-1, ch)
    return (x, sr) if stereo else (x.mean(1), sr)
def load_any(fn, stereo=False):
    # float WAVs (the game's renders) have format tag 3, which the wave module refuses: read them by hand
    b = open(fn, 'rb').read()
    if b[20:22] == b'\x03\x00':
        ch = int.from_bytes(b[22:24], 'little'); sr = int.from_bytes(b[24:28], 'little'); i = b.find(b'data') + 8
        x = np.frombuffer(b[i:], dtype=np.float32).astype(np.float64); x = x[:len(x) // ch * ch].reshape(-1, ch)
        return (x, sr) if stereo else (x.mean(1), sr)
    return load(fn, stereo)
def thirds(x, sr, lo=25, hi=16000):
    f, P = welch(x, sr, nperseg=min(len(x), 8192))
    out = []
    for fc in THIRD:
        if fc < lo or fc > hi or fc * 2 ** (1 / 6) > sr / 2: out.append(None); continue
        m = (f >= fc * 2 ** (-1 / 6)) & (f < fc * 2 ** (1 / 6)); out.append(10 * np.log10(P[m].sum() * (f[1] - f[0]) + 1e-20) if m.any() else None)
    v = [o for o in out if o is not None]; mx = max(v)
    return [None if o is None else round(o - mx, 1) for o in out]
def level(x): return round(20 * np.log10(np.sqrt(np.mean(x * x)) + 1e-12), 1)
def bursts(x, sr, win=0.005):
    h = int(sr * win); n = len(x) // h; e = np.sqrt((x[:n * h].reshape(n, h) ** 2).mean(1)) + 1e-12
    return round(20 * np.log10(np.percentile(e, 99) / np.median(e)), 1)
def envmod(x, sr, fmax=200):
    # the envelope's own spectrum: which rates the loudness swings at (a kerb's ribs, a gun's blows)
    h = int(sr / 1000); n = len(x) // h; e = np.sqrt((x[:n * h].reshape(n, h) ** 2).mean(1)); e = e - e.mean()
    f, P = welch(e, 1000, nperseg=min(len(e), 2048)); m = (f > 2) & (f < fmax)
    k = np.argmax(P[m]); return round(float(f[m][k]), 2), round(float(10 * np.log10(P[m][k] / np.median(P[m]))), 1)
def pitch(x, sr, fmin=20, fmax=2000):
    # the strongest repetition (autocorrelation): a harmonic sound's fundamental, and how strong (0-1)
    y = x - x.mean(); n = min(len(y), sr * 2); y = y[:n]; c = np.correlate(y, y, 'full')[n - 1:]; c /= c[0] + 1e-20
    lo, hi = int(sr / fmax), int(sr / fmin); k = lo + np.argmax(c[lo:hi]); return round(sr / k, 1), round(float(c[k]), 2)
def onsets(x, sr, thr_db=9, min_gap=0.012):
    # onsets: the 1 ms envelope rising thr_db over its 20 ms running median
    h = int(sr / 1000); n = len(x) // h; e = 20 * np.log10(np.sqrt((x[:n * h].reshape(n, h) ** 2).mean(1)) + 1e-9)
    from scipy.ndimage import median_filter
    base = median_filter(e, size=41); d = e - base; pk, _ = find_peaks(d, height=thr_db, distance=int(min_gap * 1000))
    return pk / 1000.0, e
def decay_after(e, t, ms=1):
    # dB fall 10 and 20 below each onset's peak (ms)
    i = int(t * 1000 / ms); seg = e[i:i + 400]; pk = seg[:5].max(); r = []
    for dB in (10, 20):
        k = np.where(seg[5:] < pk - dB)[0]; r.append(float(k[0] + 5) if len(k) else None)
    return r
def band(x, sr, lo, hi):
    sos = butter(4, [lo, min(hi, sr / 2 * 0.99)], 'bandpass', fs=sr, output='sos'); return sosfiltfilt(sos, x)
def summary(fn):
    x, sr = load_any(fn); o, e = onsets(x, sr)
    dur = len(x) / sr; d = {'file': fn.split('/')[-1], 'secs': round(dur, 2), 'level': level(x), 'bursts': bursts(x, sr), 'envmod': envmod(x, sr), 'pitch': pitch(x, sr), 'onsets_per_s': round(len(o) / dur, 1), 'thirds': thirds(x, sr)}
    return d
if __name__ == '__main__':
    for fn in sys.argv[1:]: print(json.dumps(summary(fn)))
