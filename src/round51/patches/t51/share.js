// (a car on a later pass's point: on the earlier road it lies on, within six of that road's points of where the mark says;
// on a crossing only while it is on that road's surface, the road's own as it was laid either side of it. Round 51: found
// on that road's stretches as locate finds a place on any road, its frame turned smoothly along each - see rwSegAt)
function rwShareLoc(T, res, x, z) {
  const P = T.pts, cN = T.cN || P.length; if (res.s < 0 || res.s + 1 >= cN) return; const A = P[res.s], B = P[res.s + 1], a = A.rwhide ? A : B.rwhide ? B : null; if (!a) return;
  let best = null; for (let k = Math.max(0, a.rwsh - 6); k <= Math.min(cN - 2, a.rwsh + 6); k++) { const Q = P[k], R = P[k + 1]; if (Q.rwhide && R.rwhide) continue;
    const o = rwSegAt(Q, R, x, z, _segO2), key = (o.t < -1e-7 || o.t > 1 + 1e-7 ? 1e12 : 0) + o.d; if (!best || key < best.key) best = { s: k, t: o.t < 0 ? 0 : o.t > 1 ? 1 : o.t, px: o.px, pz: o.pz, d: o.d, key }; }
  if (!best) return; const hw = (P[best.s].w + (P[best.s + 1].w - P[best.s].w) * best.t) / 2;
  if (a.rwshk !== 1 && best.d > (hw + 0.3) * (hw + 0.3)) return;
  res.s = best.s; res.t = best.t; res.px = best.px; res.pz = best.pz; res.d = best.d;
}
