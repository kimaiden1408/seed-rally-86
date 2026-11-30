# Round 58 (harness/linecheck58.py): the game's white lines on T13's straight against the photo. rayprobe58.js was run on
# work/r58/probe/lines_pts.json: every 10 m from s 330 to 690, 21 places 4 cm apart across each side's line, centred on the
# survey's line there. Where the game's line ('lines' mesh) was hit, the middle of the run of hits nearest that centre is
# its middle; it is set against the photo's own detection at that place (work/r58/track_lines_raw.npy, t13lines58.py)
# and against the survey's smoothed line (the run's centre). Positive: the game's line lies further out than the photo's.
# Usage: python3 -I harness/linecheck58.py work/r58/probe/lines_final.json
import sys, json, collections
import numpy as np

res = json.load(open(sys.argv[1]))['res']; raw = np.load('work/r58/track_lines_raw.npy')
G = collections.OrderedDict()
for r in res: G.setdefault((r['s'], r['o'] > 0), []).append(r)
rows = []
for (s, sw), R in G.items():
    oo = [r['o'] for r in R]; centre = (min(oo) + max(oo)) / 2; hit = [any(h['rw'] == 'lines' for h in r['hits']) for r in R]
    runs, k = [], 0
    while k < len(R):
        if hit[k]:
            j = k
            while j + 1 < len(R) and hit[j + 1]: j += 1
            runs.append((oo[k] + oo[j]) / 2); k = j + 1
        else: k += 1
    if not runs: rows.append((s, sw, None, None, None)); continue
    mid = min(runs, key=lambda m: abs(m - centre)); sg = 1 if sw else -1
    ph = raw[int(s) - 320][2 if sw else 3]
    rows.append((s, sw, mid, (mid - ph) * sg if np.isfinite(ph) else None, (mid - centre) * sg))
def stats(nm, d):
    d = np.array(d); a = np.abs(d)
    print('  %s: %d places, mean %+.3f m, spread %.3f; within 3 cm %d, 5 cm %d, 10 cm %d; largest %.2f m' % (nm, len(d), d.mean(), d.std(), (a <= 0.03).sum(), (a <= 0.05).sum(), (a <= 0.10).sum(), a.max()))
print('places %d, the game\'s line found at %d' % (len(rows), sum(r[2] is not None for r in rows)))
print('not found:', ', '.join('s %d %s' % (r[0], 'SW' if r[1] else 'NE') for r in rows if r[2] is None) or 'none')
# the photo's own detection is not the line where it lies more than 0.5 m off the survey's line (a kerb, a shadow, the side
# road's line at the junction): those places are left out of the comparison with the photo
ok = lambda r: r[2] is not None and r[3] is not None and abs(r[3] - r[4]) <= 0.5
for nm, sel in (('all places', lambda r: True), ('s 340-670 (the survey in full; it eases in from s 320 to 332 and out from 680 to 700)', lambda r: 340 <= r[0] <= 670)):
    print(nm)
    stats('against the survey line', [r[4] for r in rows if r[2] is not None and sel(r)])
    stats('against the photo (where it found the line)', [r[3] for r in rows if ok(r) and sel(r)])
print('largest against the photo:', ', '.join('s %d %s %+.2f' % (r[0], 'SW' if r[1] else 'NE', r[3]) for r in sorted([r for r in rows if ok(r)], key=lambda r: -abs(r[3]))[:8]))
