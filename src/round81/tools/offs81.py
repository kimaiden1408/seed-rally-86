#!/usr/bin/env python3
"""Round 81: sound offsets in a clip (the throttle cut, a shift: the source's level falls faster than the space can let
it), and the rate the level then falls at (dB/s, as a T60) in octave bands: in a reverberant space the fall slows to
the space's own decay once the source has gone quiet."""
import sys, math, numpy as np
from scipy.io import wavfile
from scipy import signal
def benv(x, sr, fc, hop):
    sos = signal.butter(3, [fc / 1.414, min(fc * 1.414, sr * 0.45)], 'band', fs=sr, output='sos'); y = signal.sosfilt(sos, x)
    n = len(y) // hop; return 10 * np.log10((y[:n * hop] ** 2).reshape(n, hop).mean(1) + 1e-14)
if __name__ == '__main__':
    wav = sys.argv[1]; t0, t1 = float(sys.argv[2]), float(sys.argv[3]); drop = float(sys.argv[4]) if len(sys.argv) > 4 else 15
    sr, x = wavfile.read(wav); x = x.astype(np.float64); x = x.mean(1) if x.ndim > 1 else x; x /= 32768
    x = x[int(t0 * sr):int(t1 * sr)]; hop = int(sr * 0.01); hs = 0.01
    E = {fc: benv(x, sr, fc, hop) for fc in (250, 500, 1000, 2000, 4000)}
    bb = benv(x, sr, 1000, hop)  # (offsets found in the 1 kHz band)
    sm = np.convolve(bb, np.ones(3) / 3, 'same'); i = 10; found = 0
    while i < len(sm) - 60:
        # (a fall of at least `drop` dB within 150 ms from a local peak)
        if sm[i] >= sm[i - 5:i + 1].max():
            j = i + 1; m = sm[i]
            while j < min(len(sm), i + 15) and sm[j] < m + 1: j += 1
            if sm[i] - sm[i:i + 15].min() > drop:
                k0 = i + int(np.argmax(sm[i:i + 15] < sm[i] - 6))  # (6 dB down: the source's own fall over)
                row = []
                for fc, e in E.items():
                    a, b = k0, k0 + 40  # (0.4 s after)
                    if b >= len(e): row.append('   -  '); continue
                    t = np.arange(a, b) * hs; p = np.polyfit(t, e[a:b], 1)
                    row.append(f'{-60 / p[0]:6.2f}' if p[0] < 0 else '  flat')
                print(f't {t0 + i * hs:7.2f} fall {sm[i] - sm[i:i + 15].min():5.1f} dB; T60 over 0.4 s after (250/500/1k/2k/4k):', ' '.join(row))
                found += 1; i += 40; continue
        i += 1
    print('offsets', found)
