#!/usr/bin/env python3
"""Round 81: an impulse response's energy against time, per octave band, relative to its direct sound (dB per ms of
window, so windows of different lengths compare): where the energy is, how it falls, a second slope, late echoes."""
import sys, math, numpy as np
sys.path.insert(0, '/home/claude/sr86/tools')
from ir81 import load, onset, band
W = [(0, 3), (3, 10), (10, 25), (25, 50), (50, 100), (100, 200), (200, 400), (400, 800), (800, 1600), (1600, 3200)]
def table(path, bands=(250, 1000, 4000), ch=0):
    sr, x = load(path, ch); i0 = onset(x, sr)
    print(path.split('/')[-1][:60], ' windows (ms):', ' '.join(f'{a}-{b}' for a, b in W))
    for fc in ('bb',) + tuple(bands):
        y = x if fc == 'bb' else band(x, sr, fc)
        e = y ** 2; d0 = e[max(0, i0 - int(0.001 * sr)):i0 + int(0.003 * sr)].sum() / 4.0  # (per ms)
        row = []
        for a, b in W:
            s, t = i0 + int(a * sr / 1000), i0 + int(b * sr / 1000)
            if t > len(e): row.append('    - '); continue
            row.append(f'{10 * math.log10(e[s:t].sum() / (b - a) / (d0 + 1e-30) + 1e-30):6.1f}')
        print(f'  {str(fc):>5s}', ' '.join(row))
if __name__ == '__main__':
    for p in sys.argv[1:]: table(p)
