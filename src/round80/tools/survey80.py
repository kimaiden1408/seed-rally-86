# Round 80: a first survey of the tyre bank's clips (ana78's measures): level, burstiness, envelope beat, pitch, onsets,
# third-octave spectrum, centroid; stereo: the channels' correlation
import sys, json, numpy as np
sys.path.insert(0, '/home/claude/sr86/tools')
from ana78 import load_any, thirds, level, bursts, envmod, pitch, onsets, THIRD
from scipy.signal import welch
from scipy.io import wavfile
import numpy as _np
def load_any(fn, stereo=False):
    sr, x = wavfile.read(fn); x = x.astype(_np.float64)
    if x.ndim == 1: x = x[:, None]
    return (x, sr) if stereo else (x.mean(1), sr)
def centroid(x, sr):
    f, P = welch(x, sr, nperseg=8192); m = (f > 20) & (f < 16000); return round(float((f[m] * P[m]).sum() / P[m].sum()), 0)
def summ(fn):
    X, sr = load_any(fn, stereo=True); x = X.mean(1); o, e = onsets(x, sr); dur = len(x) / sr
    corr = round(float(np.corrcoef(X[:, 0], X[:, 1])[0, 1]), 2) if X.shape[1] == 2 else None
    return {'file': fn.split('/')[-1][:-4], 'secs': round(dur, 2), 'ch': X.shape[1], 'corr': corr, 'level': level(x), 'bursts': bursts(x, sr), 'envmod': envmod(x, sr), 'pitch': pitch(x, sr), 'on/s': round(len(o) / dur, 1), 'centroid': centroid(x, sr), 'thirds': thirds(x, sr)}
if __name__ == '__main__':
    for fn in sys.argv[1:]: print(json.dumps(summ(fn)))
