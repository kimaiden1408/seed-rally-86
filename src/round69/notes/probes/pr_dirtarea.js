// the share of the road (every column across it, every row along the timed stretch) with dirt over 0.3
window.PROBE69 = (T, arg) => { const P = T.pts, lay = T.lay, a0 = T.startIdx, a1 = T.rwLoopM ? T.startIdx + T.rwLoopM : T.finishIdx; let a = 0, n = 0;
  for (let i = a0; i < a1 && i < P.length - 1; i++) for (let c = 0; c < LAY_NC; c++) { const v = lay.A[((2 * i) * LAY_NC + c) * LAY_CH + L_DIRT] / 255; n++; if (v > 0.3) a++; }
  return { area: +(a / Math.max(1, n)).toFixed(4) }; };
