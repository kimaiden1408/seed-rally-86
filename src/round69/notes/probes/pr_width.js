// width by section: runs where the width differs from the course's middle width by over 0.8 m, with the map's tags there
window.PROBE69 = (T, arg) => {
  const P = T.pts, a0 = T.startIdx, a1 = T.rwLoopM ? T.startIdx + T.rwLoopM : T.finishIdx, C = T.real, ways = C.ways, Rw = C.r.w;
  const ws = []; for (let i = a0; i <= a1 && i < P.length; i++) ws.push(P[i].w); const srt = ws.slice().sort((a, b) => a - b), med = srt[srt.length >> 1];
  const out = { med: +med.toFixed(2), p05: +srt[Math.floor(srt.length * 0.05)].toFixed(2), p95: +srt[Math.floor(srt.length * 0.95)].toFixed(2), runs: [] };
  let cur = null;
  for (let i = a0; i <= a1 && i < P.length; i++) { const p = P[i], off = Math.abs(p.w - med) > 0.8;
    if (off) { if (!cur) cur = { d0: (i - a0) * STEP, d1: 0, wMin: p.w, wMax: p.w, i0: i }; cur.d1 = (i - a0) * STEP; cur.wMin = Math.min(cur.wMin, p.w); cur.wMax = Math.max(cur.wMax, p.w); }
    else if (cur) { const q = P[Math.round((cur.i0 + i) / 2)], v = q.rwv != null ? q.rwv : 0, W = ways[Rw[Math.max(0, Math.min(Rw.length - 1, v))]] || { t: {} }, t = W.t || {};
      cur.tags = ['highway', 'lanes', 'oneway', 'width', 'junction', 'bridge', 'name'].filter(k => t[k]).map(k => k + '=' + String(t[k]).slice(0, 24)).join(' '); cur.wMin = +cur.wMin.toFixed(2); cur.wMax = +cur.wMax.toFixed(2); delete cur.i0; out.runs.push(cur); cur = null; } }
  out.runs = out.runs.filter(r => r.d1 - r.d0 >= 6).slice(0, 25); return out;
};
