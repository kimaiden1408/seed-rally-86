# Round 76 second pass: fit a set of modes' shares so that one knock's spectrum (as evmeas76 measures it: the first
# 30 ms, third octaves) matches a measured one; modes rung as Modes76 does (two-pole resonators, unit impulse -> share).
# usage: python3 modefit76.py <target.json> -> prints the fitted [f, T60, share] list and the comparison
import sys, json, numpy as np, scipy.signal as ss
SR = 48000
def ir(M, n=int(0.2*SR)):
    y = np.zeros(n); x = np.zeros(n); x[0] = 1
    for f, t60, sh in M:
        th = 2*np.pi*f/SR; r = np.exp(-6.9/max(8, t60*SR)); c = 2*r*np.cos(th); b = sh*np.sin(th)
        y += ss.lfilter([b], [1, -c, r*r], x)
    return y
FC = 1000*2**(np.arange(-15, 14)/3); FC = FC[(FC > 150) & (FC < 13000)]
def tob(seg):
    f, P = ss.periodogram(seg*np.hanning(len(seg)), SR, nfft=16384); return np.array([P[(f >= c/2**(1/6)) & (f < c*2**(1/6))].sum() for c in FC])
def spec(M, win=0.03):
    y = ir(M); seg = np.concatenate([np.zeros(int(0.002*SR)), y[:int(win*SR)]]); P = tob(seg); L = 10*np.log10(P+1e-30); return L - L.max()
def decay(M, lo=1000, hi=8000):
    y = ir(M); sos = ss.butter(4, [lo, hi], 'bandpass', fs=SR, output='sos'); z = ss.sosfilt(sos, np.concatenate([np.zeros(480), y]))
    h = int(0.001*SR); e = 20*np.log10(np.sqrt(np.convolve(z*z, np.ones(h)/h, 'same')[::h])+1e-20); p = int(np.argmax(e)); pk = e[p]
    d10 = next((k-p for k in range(p, len(e)) if e[k] <= pk-10), None); d20 = next((k-p for k in range(p, len(e)) if e[k] <= pk-20), None); return d10, d20
if __name__ == '__main__':
    T = json.load(open(sys.argv[1])); target = np.array(T['spec']); M = [list(m) for m in T['modes']]
    for it in range(60):
        S = spec(M)
        for m in M:   # each mode's share nudged by the error in its own band
            k = int(np.argmin(abs(np.log(FC/m[0])))); m[2] *= 10**(0.5*(target[k]-S[k])/20)
        mx = max(m[2] for m in M); [m.__setitem__(2, m[2]/mx) for m in M]
    S = spec(M); err = S - target
    print('modes =', json.dumps([[int(m[0]), m[1], round(m[2], 3)] for m in M]))
    print('band   ' + ' '.join('%6s' % ('%gk' % round(c/1000, 1) if c >= 1000 else '%d' % round(c)) for c in FC))
    print('real   ' + ' '.join('%6.1f' % v for v in target))
    print('fit    ' + ' '.join('%6.1f' % v for v in S))
    print('rms error %.1f dB, max %.1f dB; 1-8 kHz dies -10/-20 dB in %s / %s ms' % (np.sqrt(np.mean(err**2)), np.max(abs(err)), *decay(M)))
