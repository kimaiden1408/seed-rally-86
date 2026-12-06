// where the laid road stands off the survey's reading: runs of points more than 0.4 m off
const T = await LAY75(arg), C = T.real, cum = (p => C._al75 ? C._al75[Math.min(C._al75.length - 1, p.rwm)] : NaN), P = T.pts, runs = []; let cur = null;
for (let i = T.startIdx; i <= T.finishIdx; i++) { const f = r75HAt(C, cum(P[i]), [0, 0, 0]), d = f ? P[i].y - f[0] : NaN, br = P[i].tag === 'bridge' || P[i].rwtu;
  if (f && !br && Math.abs(d) > 0.4) { if (!cur) runs.push(cur = { a: i, b: i, mx: 0 }); cur.b = i; if (Math.abs(d) > Math.abs(cur.mx)) cur.mx = +d.toFixed(2); } else cur = null; }
// (round each: what lies either side - a bridge, a stretch with no survey)
for (const r of runs) { let nb = 0, nn = 0; for (let i = Math.max(0, r.a - 12); i <= Math.min(P.length - 1, r.b + 12); i++) { if (P[i].tag === 'bridge' || P[i].rwtu) nb++; if (!r75HAt(C, cum(P[i]), [0, 0, 0])) nn++; } r.bridgeNear = nb; r.noSurveyNear = nn; r.s = Math.round((r.a - T.startIdx) * STEP); r.len = (r.b - r.a + 1) * STEP; }
return { n: runs.length, runs: runs.slice(0, 40).map(r => `${r.s}m len ${r.len} max ${r.mx} bridge ${r.bridgeNear} none ${r.noSurveyNear}`) };
