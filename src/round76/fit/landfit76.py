# Round 76 second pass: fit the landing's shell/cage slam (6 modes' shares, and its level) so the game's landing - the
# earlier rounds' landing plus the slam - has the shape of the Corolla WRC's landings (250 Hz - 4 kHz, re 630 Hz; the
# broadcast cut the lows and the top). Each try renders land_wrc_iso with the slam set through a poke.
import json, subprocess, numpy as np, sys
sys.path.insert(0, 'fit')
FCS = [250, 315, 397, 500, 630, 794, 1000, 1260, 1587, 2000, 2520, 3175, 4000]
REAL = {250: -9.3, 315: -2.6, 397: -9.6, 500: -9.2, 630: 0.0, 794: -0.8, 1000: -4.3, 1260: -3.9, 1587: -6.2, 2000: -3.5, 2520: -6.0, 3175: -7.3, 4000: -13.6}
sc = json.load(open('results/r76b/scenes/land_wrc_iso.json'))
def run(modes, k, tag):
    s = dict(sc); s['events'] = list(sc['events']) + [{'t': 0.2, 'js': 'd.B76.slam = new (d.B76.slam.constructor)(%d).set(%s, 48000); d.B76.slamK = %g;' % (len(modes), json.dumps(modes), k)}]
    json.dump(s, open('/tmp/landfit.json', 'w'))
    subprocess.run(['node', 'harness/chs76.js', 'work/t76b/art.html', '/tmp/landfit.json', '/tmp/landfit.wav'], check=True, capture_output=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/landfit.wav', '-ac', '1', '-c:a', 'pcm_f32le', '/tmp/landfit_m.wav'], check=True)
    out = subprocess.run(['python3', '-I', 'tools/thmeas76.py', '/tmp/landfit_m.wav', '1.5', '3.5', '5.5'], capture_output=True, text=True).stdout.splitlines()
    i = [j for j, l in enumerate(out) if l.startswith('mean spectrum')][0]; hdr = out[i + 1].split(); val = [float(v) for v in out[i + 2].split()]
    med = [l for l in out if l.startswith('median')][0]
    def fcv(h): return float(h[:-1]) * 1000 if h.endswith('k') else float(h)
    S = {round(fcv(h)): v for h, v in zip(hdr, val)}
    pick = {f: S[min(S, key=lambda c: abs(np.log(c / f)))] for f in FCS}
    ref = pick[630]; shape = {f: pick[f] - ref for f in FCS}
    return shape, med
modes = [[300, 0.12, 1], [620, 0.1, 1], [1100, 0.08, 1], [1700, 0.07, 1], [2500, 0.06, 1], [3400, 0.05, 1]]
for k in (0, 1, 3, 8):
    shape, med = run(modes, k, 'k%g' % k)
    err = np.array([shape[f] - REAL[f] for f in FCS])
    print('slamK %-4g rms err %.1f dB | ' % (k, np.sqrt(np.mean(err ** 2))) + ' '.join('%5.1f' % shape[f] for f in FCS))
    print('           ' + med)
print('real                    | ' + ' '.join('%5.1f' % REAL[f] for f in FCS))
