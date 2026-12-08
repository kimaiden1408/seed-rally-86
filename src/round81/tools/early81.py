#!/usr/bin/env python3
"""Round 81: an impulse response's first 300 ms as distinct arrivals: peaks of the envelope (2 ms) standing 6 dB or
more over their neighbourhood, with their time after the direct sound (ms), level against the direct (dB) and the
extra path they took (m)."""
import sys, numpy as np
sys.path.insert(0, '/home/claude/sr86/tools')
from ir81 import load, onset
from scipy import signal
def arrivals(path, t1=0.3, ch=0, thr=6):
    sr, x = load(path, ch); i0 = onset(x, sr)
    sos = signal.butter(2, [300, min(6000, sr * 0.45)], 'band', fs=sr, output='sos'); y = signal.sosfilt(sos, x)
    h = int(0.001 * sr); seg = y[max(0, i0 - h):i0 + int(t1 * sr)]; n = len(seg) // h
    e = 10 * np.log10((seg[:n * h] ** 2).reshape(n, h).sum(1) + 1e-20); d0 = e[:4].max()
    out = []
    for k in range(4, n - 6):
        loc = e[max(0, k - 12):k + 13]
        if e[k] == loc.max() and e[k] - np.median(loc) > thr: out.append(((k - 1) * 1.0, round(e[k] - d0, 1), round((k - 1) * 0.343, 1)))
    return out
if __name__ == '__main__':
    for p in sys.argv[1:]:
        a = arrivals(p); print(p.split('/')[-1][:50], len(a)); print('   ', ' '.join(f'{t:.0f}ms/{l:+.0f}' for t, l, _ in a[:28]))
