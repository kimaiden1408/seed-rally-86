// a rival crew's run (pace 0.9, damage on, seeds 1 and 2), with the survey and without
const out = { name: arg };
for (const on of [true, false]) { R75.on = on; const T = await LAY75(arg); if (!on && !T.real.hf) { out.off = 'no survey'; continue; } const rnd = Math.random, res = [];
  try { for (const seed of [1, 2]) { let sd = 12345 + seed; Math.random = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }; const r = runStageCrew(T, { seed, car: G.spec.id, D: { pace: 0.9, err: 0.05, aggr: 0.3 }, tMax: 2400, dmg: 'real' }); res.push(r.t ? +r.t.toFixed(1) : 'out@' + Math.round((r.out.at || 0) * STEP) + 'm:' + r.out.why); } } finally { Math.random = rnd; }
  out[on ? 'on' : 'off'] = res; }
R75.on = true; return out;
