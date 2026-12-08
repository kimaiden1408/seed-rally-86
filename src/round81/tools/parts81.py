#!/usr/bin/env python3
"""Round 81: an impulse response's energy in three parts against its direct sound (dB): the early cloud (3-50 ms: the
nearest scatterers and surfaces), the late field (50 ms on) and both, broadband and at 1 kHz; the direct sound taken as
its first 3 ms. For the space model's early scattering and late field levels."""
import sys, math, numpy as np
sys.path.insert(0, '/home/claude/sr86/tools')
from ir81 import load, onset, band
def parts(path, ch=0):
    sr, x = load(path, ch); i0 = onset(x, sr); out = {}
    for nm, y in (('bb', x), ('1k', band(x, sr, 1000)), ('250', band(x, sr, 250)), ('4k', band(x, sr, 4000))):
        e = y ** 2; a = max(0, i0 - int(0.001 * sr)); d = e[a:i0 + int(0.003 * sr)].sum()
        c = e[i0 + int(0.003 * sr):i0 + int(0.05 * sr)].sum(); l = e[i0 + int(0.05 * sr):].sum()
        out[nm] = (10 * math.log10(c / d + 1e-30), 10 * math.log10(l / d + 1e-30), 10 * math.log10((c + l) / d + 1e-30))
    return out
if __name__ == '__main__':
    print(f"{'file':44s} {'bb cloud/late/all':>22s} {'1k cloud/late/all':>22s} {'250':>16s} {'4k':>16s}")
    for p in sys.argv[1:]:
        try: r = parts(p)
        except Exception as e: print('!!', p, e); continue
        f = lambda v: f'{v[0]:6.1f}{v[1]:7.1f}{v[2]:7.1f}'
        print(f"{p.split('/')[-1][:44]:44s} {f(r['bb'])} {f(r['1k'])} {r['250'][0]:6.1f}{r['250'][1]:7.1f} {r['4k'][0]:6.1f}{r['4k'][1]:7.1f}")
