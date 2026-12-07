# Round 76 second pass: fit the loose parts' knock in the game itself: render rough tarmac (tyres off, so the knocks
# stand alone), measure the knocks' mean spectrum as on the footage, and move the template's shares by the error in
# each band (the knocks reach the cabin through the shell and the air, which colour them); repeat
import json, subprocess, numpy as np, re
REAL = [-6.0, -3.7, -6.9, -10.6, -5.7, -3.6, -3.4, -1.0, -3.3, -4.4, -7.7, -7.3, -8.4, -10.4, -13.3, -17.3, -18.3, -23.0, -29.8, -29.9]
FC = 1000 * 2 ** (np.arange(-15, 14) / 3); FC = FC[(FC > 150) & (FC < 13000)]
def measure(rat):
    sc = json.load(open('results/r76b/scenes/rough_tar_wrc.json'))
    sc['events'] = list(sc['events']) + [{'t': 0.05, 'js': 'd.B76.__rat = %s; d.B76.s = null;' % json.dumps(rat)}]
    json.dump(sc, open('/tmp/rl.json', 'w'))
    subprocess.run(['node', 'harness/chs76.js', 'work/t76b/art.html', '/tmp/rl.json', '/tmp/rl.wav'], check=True, capture_output=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/rl.wav', '-ac', '1', '-c:a', 'pcm_f32le', '/tmp/rl_m.wav'], check=True)
    out = subprocess.run(['python3', '-I', 'tools/evmeas76.py', '/tmp/rl_m.wav', '700', '2500', '12', '0.5', '10', '4000', '--win=0.05'], capture_output=True, text=True).stdout.splitlines()
    return np.array([float(v) for v in out[3].split()]), out[0]
src = open('patches/r76_dsp.js').read()
m = re.search(r"    rat: (\[\[.*?\]\])", src, re.S); rat = json.loads(m.group(1).replace("\n", ""))
for it in range(4):
    S, info = measure(rat)
    e = np.array(REAL) - S; e -= np.mean(e)   # (shape only: the overall level is set elsewhere)
    print('it %d rms %.1f dB | %s' % (it, np.sqrt(np.mean(e ** 2)), info[:60]))
    print('  game ' + ' '.join('%5.1f' % v for v in S)); print('  real ' + ' '.join('%5.1f' % v for v in REAL))
    for mm in rat:
        k = int(np.argmin(abs(np.log(FC / mm[0])))); mm[2] = mm[2] * 10 ** (0.7 * e[k] / 20)
    mx = max(mm[2] for mm in rat); rat = [[mm[0], mm[1], round(mm[2] / mx, 3)] for mm in rat]
print('rat =', json.dumps(rat))
