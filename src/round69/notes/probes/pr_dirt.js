window.PROBE69 = (T, arg) => {
  const P = T.pts, lay = T.lay, a0 = T.startIdx, a1 = T.rwLoopM ? T.startIdx + T.rwLoopM : T.finishIdx;
  let ro = 0, n = 0, dB = 0, dMax = 0, hi = 0, wall = 0, rail = 0; const hiAt = [];
  for (let i = a0; i < a1 && i < P.length - 1; i++) { const p = P[i]; n++; if (p.rwro) ro++; if (p.wall) wall++; if (p.rwrail) rail++;
    let m = 0; for (let c = 0; c < LAY_NC; c++) m = Math.max(m, lay.A[((2 * i) * LAY_NC + c) * LAY_CH + L_DIRT] / 255);
    const b = lay.B[(2 * i) * LAY_CH + L_DIRT] / 255; dB += b; dMax = Math.max(dMax, m); if (m > 0.5) { hi++; if (!hiAt.length || (i - a0) * STEP - hiAt[hiAt.length - 1] > 60) hiAt.push((i - a0) * STEP); } }
  return { n, ro, wall, rail, dBmean: +(dB / n).toFixed(3), dMax: +dMax.toFixed(2), hiShare: +(hi / n).toFixed(3), hiAt: hiAt.slice(0, 30), surf: T.surface, type: T.type && T.type.id, pass: T.pass };
};
