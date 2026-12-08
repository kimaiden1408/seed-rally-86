#!/usr/bin/env python3
"""Round 81: impulsive events (a backfire's pop, a bang) in a clip, and how their sound dies away: per event, the band
level (dB against its peak) at set times after it, the floor it falls to (the level before it), and whether the frame
showed a tunnel (dark, orange sodium light). The tail's slope above the floor is the space's decay as heard there."""
import sys, subprocess, math, numpy as np
from scipy.io import wavfile
from scipy import signal
sys.path.insert(0, '/home/claude/sr86/tools')
from scene81 import frames
T = [0.01, 0.02, 0.04, 0.07, 0.1, 0.15, 0.2, 0.3, 0.45]
def env(x, sr, lo, hi, hop):
    sos = signal.butter(3, [lo, min(hi, sr * 0.45)], 'band', fs=sr, output='sos'); y = signal.sosfilt(sos, x)
    n = len(y) // hop; return 10 * np.log10((y[:n * hop] ** 2).reshape(n, hop).mean(1) + 1e-14)
def events(e, hop_s, rise=12, gap=0.25):
    out = []; pre = int(0.06 / hop_s); w = int(0.012 / hop_s); last = -1e9
    for i in range(pre + w, len(e) - int(0.5 / hop_s)):
        base = np.median(e[i - pre - w:i - w]); pk = e[i]
        if pk - base > rise and pk >= e[max(0, i - w):i + w + 1].max() and (i - last) * hop_s > gap: out.append((i, pk, base)); last = i
    return out
if __name__ == '__main__':
    mp4 = sys.argv[1]; wav = mp4.replace('.mp4', '.wav'); t0 = float(sys.argv[2]) if len(sys.argv) > 2 else 0; t1 = float(sys.argv[3]) if len(sys.argv) > 3 else 1e9
    lo, hi = (float(sys.argv[4]), float(sys.argv[5])) if len(sys.argv) > 5 else (500, 4000)
    sr, x = wavfile.read(wav); x = x.astype(np.float64); x = x.mean(1) if x.ndim > 1 else x; x /= 32768
    F = frames(mp4); hop = int(sr * 0.002); e = env(x, sr, lo, hi, hop); hs = hop / sr
    tun = lambda t: (lambda f: f.mean() < 75 and f[..., 0].mean() / (f[..., 2].mean() + 1) > 1.6)(F[min(len(F) - 1, int(t * 2))])
    print(f'band {lo:.0f}-{hi:.0f} Hz; dB against the peak at (s):', ' '.join(str(t) for t in T), '| floor (the level before)')
    rows = {True: [], False: []}
    for i, pk, base in events(e, hs):
        t = i * hs
        if t < t0 or t > t1: continue
        v = [e[i + int(tt / hs)] - pk for tt in T]; fl = base - pk; tn = tun(t)
        rows[tn].append((v, fl))
        print(f'{t:7.2f} {"TUN" if tn else "out"} pk {pk:6.1f} ' + ' '.join(f'{a:6.1f}' for a in v) + f' | {fl:6.1f}')
    for k, R in rows.items():
        if not R: continue
        V = np.array([r[0] for r in R]); FL = np.array([r[1] for r in R])
        print(('TUNNEL ' if k else 'OUTSIDE') + f' n={len(R)} median:', ' '.join(f'{a:6.1f}' for a in np.median(V, 0)), f'| floor {np.median(FL):6.1f}')
