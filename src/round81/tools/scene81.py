#!/usr/bin/env python3
"""Round 81: per half-second, the frame's mean colour and brightness (a tunnel's sodium lamps: dark and orange) and
the audio's band levels (dB) and its impulsive events, for a clip; printed as a timeline."""
import sys, subprocess, math, numpy as np
from scipy.io import wavfile
from scipy import signal
def frames(mp4, fps=2, w=64, h=36):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-i', mp4, '-vf', f'fps={fps},scale={w}:{h}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True)
    a = np.frombuffer(p.stdout, np.uint8).reshape(-1, h, w, 3).astype(np.float32)
    return a
def bands(x, sr, hop):
    out = {}
    for fc in (125, 500, 2000, 8000):
        sos = signal.butter(3, [fc / 1.414, min(fc * 1.414, sr * 0.45)], 'band', fs=sr, output='sos'); y = signal.sosfilt(sos, x)
        n = len(y) // hop; e = (y[:n * hop] ** 2).reshape(n, hop).mean(1); out[fc] = 10 * np.log10(e + 1e-12)
    n = len(x) // hop; out['bb'] = 10 * np.log10((x[:n * hop] ** 2).reshape(n, hop).mean(1) + 1e-12)
    return out
if __name__ == '__main__':
    mp4 = sys.argv[1]; wav = mp4.replace('.mp4', '.wav'); t0 = float(sys.argv[2]) if len(sys.argv) > 2 else 0; t1 = float(sys.argv[3]) if len(sys.argv) > 3 else 1e9
    F = frames(mp4); sr, x = wavfile.read(wav); x = x.astype(np.float64); x = x.mean(1) if x.ndim > 1 else x; x /= 32768
    B = bands(x, sr, sr // 2)
    print(' t     bri  R/B   bb   125  500  2k   8k')
    for k in range(min(len(F), len(B['bb']))):
        t = k * 0.5
        if t < t0 or t > t1: continue
        f = F[k]; bri = f.mean(); rb = f[..., 0].mean() / (f[..., 2].mean() + 1)
        print(f'{t:5.1f} {bri:5.0f} {rb:4.2f} ' + ' '.join(f'{B[c][k]:5.1f}' for c in ('bb', 125, 500, 2000, 8000)) + ('  TUN?' if bri < 70 and rb > 1.6 else ''))
