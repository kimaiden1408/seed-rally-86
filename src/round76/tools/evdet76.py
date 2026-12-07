# Round 76 (second pass): find impacts in a recording.
#  thump: a low-band (30-300 Hz) jump of at least <thr> dB within 30 ms over the level in the 300 ms before (landings,
#         bottoming, big knocks)
#  tick : a high-band (2-10 kHz) peak of at least <thr> dB over its running median (stones, rattles, clicks)
# usage: python3 -I evdet76.py <wav> <thump|tick> [thr] [start] [end]
import sys, numpy as np, scipy.io.wavfile as wf, scipy.signal as ss
w, kind = sys.argv[1], sys.argv[2]
thr = float(sys.argv[3]) if len(sys.argv) > 3 else (10 if kind == 'thump' else 8)
sr, x = wf.read(w); _dt = x.dtype; x = x.astype(np.float64)
if x.ndim > 1: x = x.mean(1)
x = x/32768.0 if not np.issubdtype(_dt, np.floating) else x
t0 = float(sys.argv[4]) if len(sys.argv) > 4 else 0; t1 = float(sys.argv[5]) if len(sys.argv) > 5 else len(x)/sr
x = x[int(t0*sr):int(t1*sr)]
def bandenv(lo, hi, win_s):
    b, a = ss.butter(4, [lo, hi], 'bandpass', fs=sr); y = ss.sosfiltfilt(ss.butter(4, [lo, hi], 'bandpass', fs=sr, output='sos'), x)
    win = max(1, int(win_s*sr)); e = np.convolve(y*y, np.ones(win)/win, 'same')
    return 10*np.log10(e+1e-14)
if kind == 'thump':
    E = bandenv(30, 300, 0.01)[::int(0.005*sr)]           # 5 ms frames, 10 ms window
    ev = []; last = -1
    for i in range(60, len(E)-6):
        pre = np.median(E[i-60:i-2])                        # 300 ms before
        rise = E[i:i+6].max() - pre
        if rise >= thr and E[i] - pre > 3 and (last < 0 or i - last > 100):
            j = i + int(np.argmax(E[i:i+6]))
            # decay: time for the band to fall 10 and 20 dB below its peak (or back to the pre level)
            pk = E[j]; d10 = d20 = None
            for k in range(j, min(len(E), j+400)):
                if d10 is None and E[k] <= pk-10: d10 = (k-j)*5
                if E[k] <= max(pk-20, pre+1): d20 = (k-j)*5; break
            ev.append((t0 + j*0.005, rise, pk, d10, d20)); last = i
    print('# thump events: time  rise_dB  peak_dB  t-10dB_ms  t-20dB_ms')
    for e in ev: print('%8.2f %6.1f %7.1f %6s %6s' % e)
else:
    E = bandenv(2000, 10000, 0.001)[::int(0.0005*sr)]        # 0.5 ms frames, 1 ms window
    med = ss.medfilt(E, 401)                                  # 200 ms running median
    pk, pr = ss.find_peaks(E - med, height=thr, distance=10)   # at least 5 ms apart
    tt = t0 + pk*0.0005
    dur = (t1 - t0)
    print('# tick events: %d in %.1f s = %.1f /s; median height %.1f dB' % (len(pk), dur, len(pk)/max(dur, 1e-9), np.median(pr['peak_heights']) if len(pk) else 0))
    # rate per second over time
    for s in np.arange(np.floor(t0), t1, 1.0):
        n = np.sum((tt >= s) & (tt < s+1)); print('%7.1f %3d %s' % (s, n, '#'*int(n)))
