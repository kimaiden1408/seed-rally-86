# Round 66: the wake's constants fitted offline - a replica of ae66Near's deficit at each of a follower's parts (aligned,
# same speed) and of the parts' forces' answer to it, against the drafting figures gathered for the round.
import json, math, sys, itertools
SH = {o['id']: o for o in json.load(open('/home/claude/sr86/work/r66/results/sheet.json'))['rows']}
def wake(Ls, x, h, P):
    W, H, cdW, clA, Af = Ls['wake']['W'], Ls['wake']['H'], Ls['aero'][0], Ls['aero'][1], Ls['wake']['Af']
    gA = math.sqrt(1 + x / (P['xbA'] * H)); sy, sz = P['cy'] * W * gA, P['cz'] * H * gA
    dA = min(P['max'], cdW / (4 * math.pi * sy * sz) * (1 + P['nb'] * math.exp(-x / (P['xn'] * H))))
    hc = P['hc'] * H; shA = math.exp(-(h - hc) ** 2 / (2 * sz * sz)) + math.exp(-(h + hc) ** 2 / (2 * sz * sz))
    dA *= shA
    dB = 0
    if clA > 0 and P['kV'] > 0:
        gB = (1 + x / (P['xbB'] * H)) ** (1 / 3); syb, szb = P['cyB'] * W * gB, P['czB'] * H * gB
        up = min(0.05, P['up'] * clA / max(0.5, Af)); hb = min(3, hc + up * x)
        dB = P['kV'] * clA / (4 * math.pi * syb * szb) * (math.exp(-(h - hb) ** 2 / (2 * szb * szb)) + math.exp(-(h + hb) ** 2 / (2 * szb * szb)))
    return dA, dB
def follow(F, Ls, gap, P):
    zf = max(c['z'] for c in F['C']) if False else F['wake']['L'] / 2  # (placeholder)
    zfF = SH[F['id']]['wake']['L'] * 0 + F['_zf']
    D0 = D1 = L0 = L1 = 0
    for c in F['C']:
        x = gap + (zfF - c['z']); h = c['h0']; dA, dB = wake(Ls, x, h, P); d = dA + dB
        k = max(0, 1 - d) ** 2
        tur = (max(0.05, 1 - min(0.9, dA)) ** P['dev']) * (max(0.05, 1 - min(0.9, dB)) ** P['devB']) if c['k'] in (6, 7, 8) else 1
        D0 += c['cd']; D1 += c['cd'] * k * ((tur * tur) if c['k'] == 8 and c['cd'] > 0 and c['cdi'] > 0 and False else 1)
        if c['k'] in (2, 3, 4, 5, 6, 7, 8): L0 += c['cl']; L1 += c['cl'] * k * tur
    return D1 / D0, (L1 / L0 if abs(L0) > 0.05 else None)
for o in SH.values():
    o['_zf'] = max(c['z'] for c in o['C']) + 0.3
P0 = dict(cy=0.30, cz=0.32, xbA=1.5, nb=0.8, xn=0.9, hc=0.45, max=0.8, kV=0.0, xbB=3, cyB=0.4, czB=0.4, up=0.015, dev=1.2, devB=3)
def report(P, out=True):
    err = 0; rows = []
    T = {('ardent_5t', 'ardent_5t'): [(0.3, 0.65, None), (4.5, 0.78, None), (9, 0.86, None), (18, 0.92, None), (36, 0.955, None), (90, 0.985, None)],
         ('ballista_v10', 'ballista_v10'): [(2.2, 0.72, None), (9, None, 0.55), (18, None, 0.65), (36, 0.87, 0.82)]}
    for (f, l), pts in T.items():
        for g, td, tl in pts:
            dr, dl = follow(SH[f], SH[l], g, P)
            if td: err += ((dr - td) / (1 - td)) ** 2
            if tl and dl: err += ((dl - tl) / (1 - tl)) ** 2
            rows.append((f[:6], g, round(dr, 3), td, round(dl, 3) if dl else None, tl))
    if out:
        for r in rows: print('  ', r)
    return err
print('start', round(report(P0), 3))
best = (report(P0, False), dict(P0))
grid = dict(xbA=[0.8, 1.5, 3, 5], nb=[0.4, 0.8, 1.2], kV=[0, 0.1, 0.2, 0.35, 0.5], xbB=[2, 5, 10, 20], cyB=[0.35, 0.5], czB=[0.35, 0.5], devB=[1.5, 3, 5], cy=[0.25, 0.3, 0.4], cz=[0.25, 0.32, 0.4])
keys = list(grid)
for _ in range(3):
    for k in keys:
        for v in grid[k]:
            P = dict(best[1]); P[k] = v; e = report(P, False)
            if e < best[0]: best = (e, P)
print('best', round(best[0], 3), best[1]); report(best[1])
