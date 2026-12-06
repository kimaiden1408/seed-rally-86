// the loose gravel swept: a seeded gravel stage driven three times over its first 1.5 km by the careful driver; the
// loose cover and the bare base in the wheel tracks (the rows' B figures) and beside them after each pass, the time
const T0 = generateStage('1'), Rg = REGIONS[T0.type.id] || REGIONS.fast, T = dressRoad(T0, { time: 'midday', wx: 'clear', wet: 0 }, Rg, 12.5), S = CAR75(T), L = T.lay;
const a = T.startIdx + 10, b = Math.min(T.finishIdx, T.startIdx + 750), out = { surf: T.surface, passes: [] };
const stat = () => { let lo = 0, ba = 0, off = 0, n = 0; for (let k = 2 * a; k < 2 * b; k++) { lo += L.B[k * LAY_CH + L_LOOSE]; ba += L.B[k * LAY_CH + L_BARE]; let s = 0; for (let c2 = 0; c2 < LAY_NC; c2++) s += L.A[(k * LAY_NC + c2) * LAY_CH + L_LOOSE]; off += s / LAY_NC; n++; } return { trackLoose: +(lo / n / 255).toFixed(3), trackBare: +(ba / n / 255).toFixed(3), offLoose: +(off / n / 255).toFixed(3) }; };
out.before = stat();
for (let pass = 0; pass < (+arg || 3); pass++) { const r = DRV75(T, S, { vmax: 140, ay: 5, from: T.startIdx, to: b, tmax: 300 }); out.passes.push(Object.assign({ t: r.t, done: r.done, hits: r.hits }, stat(), { changed: L.sw75 ? L.sw75.size : 0 })); }
r75SweepReset(T); out.reset = stat(); return out;
