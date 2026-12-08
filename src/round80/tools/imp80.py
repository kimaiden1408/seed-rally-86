# Round 80: measures of a crash sound (a recording or the game's render): how long it lasts (the 10 ms level falling
# 20 and 40 dB under its peak, for good), its spectrum's centroid early (0-0.1 s) and late (0.1-0.5 s), its share above
# 4 kHz, its strongest third, onsets a second
import sys, json, numpy as np
sys.path.insert(0, '/home/claude/sr86/tools')
from ana80 import load, thirds, THIRD
from ana78 import onsets
from scipy.signal import welch
def cen(x, sr):
    if len(x) < 256: return None
    f, P = welch(x, sr, nperseg=min(len(x), 2048)); m = (f > 30) & (f < 16000); return float((f[m] * P[m]).sum() / P[m].sum())
def hf(x, sr, fc=4000):
    f, P = welch(x, sr, nperseg=min(len(x), 2048)); return float(10 * np.log10(P[f > fc].sum() / P[(f > 30)].sum() + 1e-20))
def meas(x, sr, t0=None):
    h = int(0.01 * sr); n = len(x) // h; e = 20 * np.log10(np.sqrt((x[:n * h].reshape(n, h) ** 2).mean(1)) + 1e-12)
    i0 = int(np.argmax(e > e.max() - 30)) if t0 is None else int(t0 / 0.01); ipk = int(np.argmax(e)); pk = e.max()
    def last_above(db):
        k = np.where(e > pk - db)[0]; return (k[-1] - i0) * 0.01 if len(k) else None
    s0 = i0 * h; th = thirds(x[s0:s0 + int(0.5 * sr)], sr)
    o, _ = onsets(x[s0:], sr)
    return {'t20': round(last_above(20), 2), 't40': round(last_above(40), 2), 'cen0': round(cen(x[s0:s0 + int(0.1 * sr)], sr)), 'cen1': round(cen(x[s0 + int(0.1 * sr):s0 + int(0.5 * sr)], sr) or 0),
            'hf4k': round(hf(x[s0:s0 + int(0.5 * sr)], sr), 1), 'peak3': THIRD[int(np.argmax(th))], 'on_s': round(len(o) / max(0.1, (len(x) - s0) / sr), 1), 'thirds': [round(v, 1) for v in th]}
if __name__ == '__main__':
    for fn in sys.argv[1:]:
        x, sr = load(fn); d = meas(x, sr); d['file'] = fn.split('/')[-1][:-4]; print(json.dumps(d))
