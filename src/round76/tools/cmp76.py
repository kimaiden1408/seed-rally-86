# old against new for each scene: level, octave bands (re the whole), clicks a second in three bands, burstiness
import sys, numpy as np
sys.path.insert(0, 'tools'); import snd76 as S
from scipy import signal
OCT = [63, 125, 250, 500, 1000, 2000, 4000, 8000]
def ob(x):
    f, P = signal.welch(x, S.SR, nperseg=8192); tot = P.sum(); return [10 * np.log10(P[(f >= c / 1.414) & (f < c * 1.414)].sum() / tot + 1e-30) for c in OCT]
print('%-12s %-3s %6s | %s | %s | %s' % ('scene', '', 'rms', ' '.join('%5d' % c for c in OCT), 'clicks lo/mid/hi', 'burst'))
for sc in sys.argv[1:]:
    for b in ('old', 'new'):
        try: x = S.load('results/r76/renders/%s_%sm.wav' % (sc, b))
        except Exception: continue
        x = x[int(0.3 * S.SR):]; r = 20 * np.log10(np.sqrt((x * x).mean()) + 1e-20)
        c = [S.clicks(x, bb)['rate'] for bb in ((60, 400), (400, 2500), (2500, 12000))]
        print('%-12s %-3s %6.1f | %s | %5.1f %5.1f %5.1f | %5.1f' % (sc, b, r, ' '.join('%5.1f' % v for v in ob(x)), c[0], c[1], c[2], S.burst(x)))
