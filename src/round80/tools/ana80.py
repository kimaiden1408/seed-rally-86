# Round 80: closer measures of the tyre bank's clips - fine spectra and peaks, pitch tracks, modulation, pulses, decays
import sys, json, numpy as np
from scipy.io import wavfile
from scipy.signal import welch, find_peaks, stft, butter, sosfiltfilt, hilbert
THIRD = [25, 31.5, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150, 4000, 5000, 6300, 8000, 10000, 12500, 16000]
def load(fn, stereo=False):
    sr, x = wavfile.read(fn); x = x.astype(np.float64)
    if x.ndim == 1: x = x[:, None]
    return (x, sr) if stereo else (x.mean(1), sr)
def thirds(x, sr, ref=None):
    f, P = welch(x, sr, nperseg=min(len(x), 16384)); out = []
    for fc in THIRD:
        m = (f >= fc * 2 ** (-1 / 6)) & (f < fc * 2 ** (1 / 6)); out.append(10 * np.log10(P[m].sum() * (f[1] - f[0]) + 1e-20) if m.any() and fc * 2 ** (1/6) < sr / 2 else -200)
    out = np.array(out); return out - (out.max() if ref is None else ref)
def fine(x, sr, df=2.0):
    n = int(2 ** np.ceil(np.log2(sr / df))); f, P = welch(x, sr, nperseg=min(n, len(x))); return f, 10 * np.log10(P + 1e-20)
def peaks(f, PdB, fmin, fmax, prom=6, n=12):
    m = (f >= fmin) & (f <= fmax); ff, pp = f[m], PdB[m]
    k, pr = find_peaks(pp, prominence=prom); order = np.argsort(-pp[k])[:n]
    return sorted([(round(float(ff[k[i]]), 1), round(float(pp[k[i]] - pp.max()), 1), round(float(pr['prominences'][i]), 1)) for i in order])
def ptrack(x, sr, f0lo, f0hi, hop=0.01, win=0.08):
    # the strongest spectral peak in [f0lo, f0hi] each hop, refined by parabola: a tone's pitch over time, and its level
    h = int(hop * sr); w = int(win * sr); N = 1 << int(np.ceil(np.log2(w * 4))); win_ = np.hanning(w); out = []
    for s in range(0, len(x) - w, h):
        X = np.abs(np.fft.rfft(x[s:s + w] * win_, N)); f = np.arange(len(X)) * sr / N; m = np.where((f >= f0lo) & (f <= f0hi))[0]
        k = m[np.argmax(X[m])]; a, b, c = np.log(X[k - 1:k + 2] + 1e-20); d = 0.5 * (a - c) / (a - 2 * b + c + 1e-20)
        out.append(((k + d) * sr / N, 20 * np.log10(X[k] + 1e-20)))
    return np.array(out)
def envspec(x, sr, fmin=0.5, fmax=200, band=None):
    if band: x = sosfiltfilt(butter(4, band, 'bandpass', fs=sr, output='sos'), x)
    e = np.abs(hilbert(x)); d = int(sr / 1000); e = e[::d]; e = e - e.mean(); f, P = welch(e, 1000, nperseg=min(len(e), 8192)); m = (f >= fmin) & (f <= fmax)
    return f[m], 10 * np.log10(P[m] + 1e-20)
def modindex(x, sr, band):
    y = sosfiltfilt(butter(4, band, 'bandpass', fs=sr, output='sos'), x); e = np.abs(hilbert(y)); e = e[int(0.05 * sr):-int(0.05 * sr)]
    return float(np.std(e) / np.mean(e))
