// how steep the inside edge of each bend is: the grade along the middle times R / (R - half width); places over 25 %
window.PROBE69 = (T, arg) => { const P = T.pts, a0 = T.startIdx, a1 = T.rwLoopM ? T.startIdx + T.rwLoopM : T.finishIdx, out = []; let n = 0, mx = 0, at = 0;
  for (let i = Math.max(2, a0); i <= Math.min(P.length - 3, a1); i++) { const p = P[i], k = Math.abs(wrapAngle(P[i + 2].h - P[i - 2].h)) / (4 * STEP), R = 1 / Math.max(1e-6, k), hw = p.w / 2, g = Math.abs(P[i + 1].y - P[i - 1].y) / (2 * STEP);
    if (R <= hw + 0.2) continue; const gi = g * R / (R - hw); if (gi > mx) { mx = gi; at = (i - a0) * STEP; } if (gi > 0.25) { n++; if (!out.length || (i - a0) * STEP - out[out.length - 1][0] > 30) out.push([(i - a0) * STEP, +R.toFixed(1), +g.toFixed(3), +gi.toFixed(2)]); } }
  return { n, max: +mx.toFixed(2), at, places: out.slice(0, 12), nPlaces: out.length }; };
