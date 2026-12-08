#!/usr/bin/env python3
"""Round 81: the space model in the places the game put it (harness/scene81.js's settings), rendered offline: each
place's impulse response (decay times by band, early cloud and late field against the direct sound, distinct echoes)
and the level a steady, engine-like (pink) sound gains there (dB and dBA: dry plus space against dry; inside, the dry
taken through the shell as the cockpit's own sound is)."""
import sys, json, subprocess, math, os, numpy as np
from scipy.io import wavfile
from scipy import signal
sys.path.insert(0, '/home/claude/sr86/tools')
import ir81, parts81
def aweight(sr):
    f1, f2, f3, f4, A1k = 20.598997, 107.65265, 737.86223, 12194.217, 1.9997
    nums = [(2 * math.pi * f4) ** 2 * (10 ** (A1k / 20)), 0, 0, 0, 0]; dens = np.polymul([1, 4 * math.pi * f4, (2 * math.pi * f4) ** 2], [1, 4 * math.pi * f1, (2 * math.pi * f1) ** 2])
    dens = np.polymul(np.polymul(dens, [1, 2 * math.pi * f3]), [1, 2 * math.pi * f2]); b, a = signal.bilinear(nums, dens, sr); return b, a
def render(p, name, inp, inside, dur, wd):
    sc = {'sr': 48000, 'dur': dur, 'direct': 1, 'input': inp, 'p': dict(p, snap=1), 'dryShell': 1 if inside else 0}
    js = os.path.join(wd, name + '.json'); wv = os.path.join(wd, name + '.wav'); json.dump(sc, open(js, 'w'))
    subprocess.run(['node', '/home/claude/sr86/harness/space81.js', js, wv], check=True, capture_output=True); return wv
def gain(p, name, inside, wd):
    a = render(p, name + '_n', 'pink', inside, 4, wd); sc = dict(json.load(open(os.path.join(wd, name + '_n.json'))), wetOnly=1)
    sc['p']['snap'] = 1; js = os.path.join(wd, name + '_w.json'); json.dump(sc, open(js, 'w')); wv = os.path.join(wd, name + '_w.wav'); subprocess.run(['node', '/home/claude/sr86/harness/space81.js', js, wv], check=True, capture_output=True)
    sr, xa = wavfile.read(a); sr, xw = wavfile.read(wv); b, aa = aweight(sr); i0 = sr
    tot = xa[i0:, 0].astype(float); wet = xw[i0:, 0].astype(float); dry = tot - wet
    P = lambda v: float(np.mean(v ** 2)); PA = lambda v: float(np.mean(signal.lfilter(b, aa, v) ** 2))
    return 10 * math.log10(P(tot) / P(dry)), 10 * math.log10(PA(tot) / PA(dry))
if __name__ == '__main__':
    src = json.load(open(sys.argv[1])); wd = sys.argv[2]; os.makedirs(wd, exist_ok=True); only = sys.argv[3] if len(sys.argv) > 3 else ''
    for r in src['res']:
        if not r.get('p') or (only and only not in r['name']): continue
        inside = r['view'] == 2 and r['p'].get('ins'); nm = f"{r['name']}_v{r['view']}"
        g, gA = gain(r['p'], nm, inside, wd)
        wv = render(r['p'], nm + '_i', 'impulse', inside, 4.5, wd); a = ir81.analyse(wv); pr = parts81.parts(wv)
        B = a['bands']; f = lambda k: ' '.join(('  -  ' if B[fc][k] is None else f"{B[fc][k]:5.2f}") for fc in (250, 500, 1000, 2000, 4000, 8000))
        print(f"{nm:24s} +{g:4.1f} dB (+{gA:4.1f} dBA)  cloud/late bb {pr['bb'][0]:6.1f} {pr['bb'][1]:6.1f}  1k {pr['1k'][0]:6.1f} {pr['1k'][1]:6.1f}  | T30 {f('t30')} | Tlate {f('tlate')} | EDT {f('edt')}")
