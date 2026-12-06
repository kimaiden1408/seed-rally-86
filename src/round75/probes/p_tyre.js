// the tyres on a real circuit lap by the careful driver, the road's temperature counted and not
const out = [], name = arg || 'silverstone';
for (const [wx, h] of [['clear', 13.5], ['overcast', 13.5], ['clear', 23]]) { const res = {};
  for (const on of [false, true]) { RT75.on = on; const T = await LAY75(name), Rg = regionOf(T); dressRoad(T, { time: 'midday', wx, wet: 0 }, Rg, h); const S = CAR75(T), r = DRV75(T, S, { vmax: 170, ay: 6, tmax: 400, to: Math.min(T.finishIdx, T.startIdx + 2900) });
    let s = 0, n = 0; if (on) for (let i = T.startIdx; i < T.startIdx + 2900; i += 10) { s += r75RoadT(T, i); n++; }
    res[on ? 'on' : 'off'] = { air: +T.air.toFixed(1), road: on ? +(s / n).toFixed(1) : null, tyres: r.tyres, km: r.km, t: r.t, hits: r.hits }; }
  RT75.on = true; const S2 = CAR75(await LAY75(name)); out.push(`${name} ${wx} ${h}h (tyre ${S2.tyre}, best at ${(TYRE_C[S2.tyre] || {}).Topt} C): ` + JSON.stringify(res)); }
return out.join('\n');
