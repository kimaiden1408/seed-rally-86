# Round 80: the game's tarmac rolls (renders) against the recorded rolls: third octaves, level, centroid
import sys, numpy as np
sys.path.insert(0, '/home/claude/sr86/tools')
from ana80 import load, thirds, THIRD
from scipy.signal import welch
def lv(x): return 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-12)
def cen(x, sr):
    f, P = welch(x, sr, nperseg=8192); m = (f > 20) & (f < 16000); return (f[m] * P[m]).sum() / P[m].sum()
def bandlv(x, sr, lo, hi):
    f, P = welch(x, sr, nperseg=8192); m = (f >= lo) & (f < hi); return 10 * np.log10(P[m].sum() * (f[1] - f[0]) + 1e-20)
def aw(f):
    f2 = f * f; ra = 12194 ** 2 * f2 * f2 / ((f2 + 20.6 ** 2) * np.sqrt((f2 + 107.7 ** 2) * (f2 + 737.9 ** 2)) * (f2 + 12194 ** 2)); return 20 * np.log10(ra + 1e-20) + 2.0
def lvA(x, sr):
    f, P = welch(x, sr, nperseg=8192); m = (f > 20) & (f < 20000); return 10 * np.log10((P[m] * 10 ** (aw(f[m]) / 10)).sum() * (f[1] - f[0]) + 1e-20)
if __name__ == '__main__':
    d = sys.argv[1]; names = sys.argv[2:]; idx = slice(5, 27)
    print('%-12s %6s %6s %6s %6s ' % ('', 'L', 'LA', 'cen', 'b6-12') + ' '.join('%5g' % f for f in THIRD[idx]))
    for n in names:
        x, sr = load(d + '/' + n + '.wav'); x = x[sr:]; th = thirds(x, sr)
        print('%-12s %6.1f %6.1f %6d %6.1f ' % (n, lv(x), lvA(x, sr), cen(x, sr), bandlv(x, sr, 630, 1250)) + ' '.join('%5.0f' % t for t in th[idx]))
