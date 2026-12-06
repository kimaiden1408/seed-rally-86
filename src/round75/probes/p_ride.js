// the careful driver down a whole course (40 km/h at most, 2 m/s2 across, damage on)
const out = { name: arg };
for (const on of [true]) { R75.on = on; const T = await LAY75(arg), S = CAR75(T); if (!on && !T.real.hf) { out.off = 'no survey'; continue; }
  const to = T.rwLoopM ? Math.min(T.finishIdx, T.startIdx + T.rwLoopM) : T.finishIdx, r = DRV75(T, S, { vmax: 40, ay: 2, tmax: 3700, to });
  out[on ? 'on' : 'off'] = { done: r.done, t: r.t, km: r.km, air: r.air, jumps: r.jumps, airLong: r.airLong, hits: r.hits, hard: r.hard.length, dead: r.dead, ldMax: r.ldMax }; }
R75.on = true; return out;
