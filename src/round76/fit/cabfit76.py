# Round 76 second pass: fit the cabin wind's settings (its middle band's centre, its low band's share and growth) so
# the game's inside air noise against speed (smooth tarmac, tyres on) has the ID.R onboard's shape
import json, subprocess, numpy as np, itertools, sys
REAL = {100: [5.5, 3.9, 2.6, 0, -2.4, -10.1, -21.9], 140: [6.8, 4.2, 1.0, 0, 0.3, -7.5, -18.7], 180: [10.5, 8.1, 3.1, 0, 2.3, -5.9, -15.2], 220: [11.8, 10.1, 3.7, 0, -1.2, -8.5, -16.0], 260: [12.9, 10.8, 4.7, 0, -2.4, -9.5, -18.0]}
sc = json.load(open('results/r76b/scenes/air_in_all.json'))
def run(K):
    s = dict(sc); s['events'] = [{'t': 0, 'js': 'd.cabK = %s;' % json.dumps(K)}]
    json.dump(s, open('/tmp/cabfit.json', 'w'))
    subprocess.run(['node', 'harness/chs76.js', 'work/t76b/art.html', '/tmp/cabfit.json', '/tmp/cabfit.wav'], check=True, capture_output=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/cabfit.wav', '-ac', '1', '-c:a', 'pcm_f32le', '/tmp/cabfit_m.wav'], check=True)
    out = subprocess.run(['python3', '-I', 'tools/aero76.py', '/tmp/cabfit_m.wav', 'results/r76b/air_speed.txt', '60', '300'], capture_output=True, text=True).stdout.splitlines()
    G = {}
    for l in out:
        if 'km/h (n=' in l:
            v0 = int(l.split('-')[0]); vals = [float(x) for x in l.split(':')[1].split()]; G[v0 + 20] = vals
    return G
def err(G, w8=0.5):
    e = []
    for v, r in REAL.items():
        if v not in G: continue
        g = G[v]; e += [(g[k] - r[k]) * (w8 if k == 6 else 1) for k in range(7) if k != 3]
    return np.sqrt(np.mean(np.square(e))) if e else 99
best = None
grid = list(itertools.product([550, 650, 800], [20, 27, 40], [0.9, 1.15, 1.4]))
for K in grid:
    G = run(list(K)); e = err(G)
    if best is None or e < best[0]: best = (e, K, G)
    print('K %-20s rms %.2f' % (K, e), flush=True)
e, K, G = best
print('best', K, 'rms %.2f' % e)
for v in sorted(REAL):
    print('%3d km/h game ' % v + ' '.join('%5.1f' % x for x in G.get(v, [])) + ' | real ' + ' '.join('%5.1f' % x for x in REAL[v]))
