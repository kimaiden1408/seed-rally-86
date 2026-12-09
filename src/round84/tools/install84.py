# Round 84: the highway packs (work/r84/built/<lay name>.json) into a page's real/ folder under their game ids, gzipped as
# the artifact keeps them (or plain JSON with --plain, as the website keeps them), and each one's length as built into
# notes/r84-km.json (the menu's km). usage: python3 tools/install84.py DEST_real_dir [--plain]
import sys, os, json, gzip, shutil
MAP = {'c1_out': 'shuto_c1_out', 'c1_in': 'shuto_c1_in', 'shuto_bay': 'shuto_bay', 'wangan': 'shuto_wangan', 'aqualine': 'aqualine', 'hanshin_loop': 'hanshin_loop',
       'a8_irschenberg': 'a8_irschenberg', 'a8_albaufstieg': 'a8_albaufstieg', 'a8_albabstieg': 'a8_albabstieg', 'a9_unlimited': 'a9_unlimited', 'a24_unlimited': 'a24_unlimited',
       'a75_millau': 'a75_millau', 'a13_brenner': 'a13_brenner', 'szr': 'szr'}
dest = sys.argv[1]; plain = '--plain' in sys.argv; os.makedirs(dest, exist_ok=True); kms = {}
for lay, gid in MAP.items():
    src = 'work/r84/built/%s.json' % lay
    if not os.path.exists(src): print('missing', lay); continue
    raw = open(src, 'rb').read(); K = json.loads(raw); kind = K.get('kind'); laps = K.get('laps') or 1
    # (the course's length as the menu gives it: a circuit's lap, a point-to-point stage's start to finish - K.len has the
    # run-up before the start and the stretch after the finish besides)
    R = K['r']; d = sum(((R['x'][k] - R['x'][k - 1]) ** 2 + (R['z'][k] - R['z'][k - 1]) ** 2) ** 0.5 for k in range(R['a'] + 1, R['b'] + 1))
    kms[gid] = round((2 if kind == 'rt' else 1) * d / 1000, 2)  # (as the game measures a course: rwKm, start to finish along its line)
    out = os.path.join(dest, gid + '.json')
    if os.path.islink(out): os.unlink(out)
    if plain: open(out, 'wb').write(raw)
    else: open(out, 'wb').write(gzip.compress(raw, 9, mtime=0))
    print(gid, kind, kms[gid], 'km', os.path.getsize(out), 'bytes')
json.dump(kms, open('notes/r84-km.json', 'w'), indent=1); print('km kept in notes/r84-km.json')
