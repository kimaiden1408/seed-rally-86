// the road's temperature through a day, by region and weather (the mean along the stage, and its coolest and warmest points)
const out = { day: [], tyres: [] }, ids = arg ? arg.split(',') : ['lanes', 'mountain', 'fast', 'forest'];
for (const id of ids) { const T0 = generateStage('31', { type: id }), Rg = REGIONS[id] || regionOf(T0);
  for (const wx of ['clear', 'overcast']) { const row = []; for (const h of [5, 9, 12.5, 15, 18, 23]) { const W = WEATHER[wx], T = dressRoad(T0, { time: 'midday', wx, wet: 0 }, Rg, h); let s = 0, n = 0, lo = 99, hi = -99; for (let i = T.startIdx; i <= T.finishIdx; i += 5) { const t = r75RoadT(T, i); s += t; n++; lo = Math.min(lo, t); hi = Math.max(hi, t); }
      row.push(`${h}h air ${T.air.toFixed(0)} road ${(s / n).toFixed(0)} (${lo.toFixed(0)} to ${hi.toFixed(0)})`); }
    out.day.push(`${id} ${T0.surface} ${Rg.month || ''} lat ${Rg.lat} ${wx}: ` + row.join(' | ')); } }
return out.day.join('\n');
