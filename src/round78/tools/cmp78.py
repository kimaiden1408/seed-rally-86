# Round 78: the game's renders beside the recordings: each blow's spectrum (thirds), its peak band, -10 dB span,
# centroid, and how long it takes to fall 20 and 40 dB; for running sounds the same plus burstiness and the envelope's beat
import sys, json, numpy as np
sys.path.insert(0, '/home/claude/sr86/tools'); from ana78 import load_any
from scipy.signal import welch
F = np.array([25,31.5,40,50,63,80,100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3150,4000,5000,6300,8000,10000,12500,16000])
def thirds(y, sr):
    f, P = welch(y, sr, nperseg=min(len(y), 8192)); o = []
    for fc in F: m = (f >= fc / 2 ** (1 / 6)) & (f < fc * 2 ** (1 / 6)); o.append(10 * np.log10(P[m].sum() + 1e-20))
    o = np.array(o); return o - o.max()
def desc(y, sr):
    T = thirds(y, sr); k = int(np.argmax(T)); sp = F[T > -10]; w = 10 ** (T / 10); cen = float(np.exp((np.log(F) * w).sum() / w.sum()))
    h = int(sr / 1000); m = len(y) // h; e = 20 * np.log10(np.sqrt((y[:m * h].reshape(m, h) ** 2).mean(1)) + 1e-10); i0 = int(np.argmax(e))
    t20 = next((j for j in range(i0, m) if e[j] < e[i0] - 20), None); t40 = next((j for j in range(i0, m) if e[j] < e[i0] - 40), None)
    return dict(pk=int(F[k]), lo=float(sp[0]), hi=float(sp[-1]), cen=round(cen), t20=None if t20 is None else t20 - i0, t40=None if t40 is None else t40 - i0, T=T)
def run(y, sr):
    d = desc(y, sr); h = int(sr * 0.005); m = len(y) // h; e = np.sqrt((y[:m * h].reshape(m, h) ** 2).mean(1)) + 1e-12
    d['burst'] = round(float(20 * np.log10(np.percentile(e, 99) / np.median(e))), 1); d['rms'] = round(float(20 * np.log10(np.sqrt((y ** 2).mean()) + 1e-12)), 1)
    h1 = int(sr / 1000); m1 = len(y) // h1; e1 = np.sqrt((y[:m1 * h1].reshape(m1, h1) ** 2).mean(1)); e1 = e1 - e1.mean(); f, P = welch(e1, 1000, nperseg=min(len(e1), 1024)); s = (f > 2) & (f < 200); d['env'] = round(float(f[s][np.argmax(P[s])]), 1); return d
def show(name, d, extra=''):
    print('%-30s pk %5d  span %5.0f-%-6.0f cen %5d  t20 %-4s t40 %-4s %s' % (name[:30], d['pk'], d['lo'], d['hi'], d['cen'], d['t20'], d['t40'], extra))
def blows(fn, starts, dur=1.4):
    x, sr = load_any(fn); return [(x[int(s * sr):int((s + dur) * sr)], sr) for s in starts]
if __name__ == '__main__':
    mode = sys.argv[1]
    if mode == 'imp':
        R = '/home/claude/fmod78/wav_'
        for nm in ['A/car_hit', 'A/car_hit_2', 'A/crash2', 'A/crash3', 'A/hit', 'A/hit2', 'B/crash_wall_p', 'B/crash_wall_p2', 'B/crash_wall_2unp', 'B/crash_hit_nascar', 'B/impact_2']:
            x, sr = load_any(R + nm + '.wav'); show('rec ' + nm, desc(x, sr))
        for fn in sys.argv[2:]:
            for i, (y, sr) in enumerate(blows(fn, [0.3, 1.8, 3.3])): show('game ' + fn.split('/')[-1][:-4] + ' %d' % [4, 8, 14][i], desc(y, sr))
    else:
        for fn in sys.argv[2:]:
            x, sr = load_any(fn); a = float(sys.argv[1]) if mode.replace('.', '').isdigit() else 0.5; y = x[int(a * sr):]; d = run(y, sr); show(fn.split('/')[-1][:-4], d, 'rms %s burst %s env %s' % (d['rms'], d['burst'], d['env']))
